/**
 * Backend API Server untuk Zidan Token Smart Contract
 * 
 * Port: 3001
 * 
 * Endpoints:
 * - GET  /api/balance/:address           - Ambil saldo token dari alamat
 * - POST /api/transfer                    - Execute transfer token ke alamat lain
 * - GET  /api/transfer-history/:address   - Ambil riwayat transfer
 * - GET  /api/health                      - Status kesehatan server
 * 
 * Integrasi:
 * - Menggunakan Sui.js SDK untuk call smart contract
 * - Support multiple networks (testnet, mainnet, devnet)
 */

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { SuiClient, getFullnodeUrl } from '@mysten/sui.js/client';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

/**
 * Konstanta: Smart Contract Package ID
 * Update dengan Package ID hasil deploy smart contract ke blockchain
 * Format: 0x... (hex address)
 */
const PACKAGE_ID = '0xYOUR_PACKAGE_ID_HERE'; // TODO: Ganti dengan Package ID hasil deploy

/**
 * In-memory storage untuk transfer history
 * Format: Map dengan key = address, value = array of transfers
 */
const transferHistoryStore = new Map();

// File persistence
const HISTORY_FILE = path.join(process.cwd(), 'backend', 'transfer_history.json');

function loadHistoryFromFile() {
  try {
    if (fs.existsSync(HISTORY_FILE)) {
      const raw = fs.readFileSync(HISTORY_FILE, 'utf8');
      const obj = JSON.parse(raw || '{}');
      for (const addr of Object.keys(obj)) {
        transferHistoryStore.set(addr, obj[addr]);
      }
      console.log(`✅ Loaded transfer history from ${HISTORY_FILE}`);
    }
  } catch (e) {
    console.warn('⚠️ Failed to load transfer history file:', e.message);
  }
}

function saveHistoryToFile() {
  try {
    const obj = {};
    for (const [k, v] of transferHistoryStore.entries()) {
      obj[k] = v;
    }
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(obj, null, 2), 'utf8');
  } catch (e) {
    console.warn('⚠️ Failed to save transfer history file:', e.message);
  }
}

/**
 * Fungsi untuk mendapatkan Sui Client berdasarkan jaringan
 * @param {string} network - 'testnet', 'mainnet', atau 'devnet'
 * @returns {SuiClient} Instance Sui Client
 */
function getSuiClient(network = 'testnet') {
  const endpoint = getFullnodeUrl(network);
  return new SuiClient({ url: endpoint });
}

/**
 * Helper function untuk simpan transfer ke history
 */
function saveTransferHistory(from, to, amount, network, transactionId, status, error = null) {
  const timestamp = new Date().toISOString();
  
  const transferRecord = {
    id: Date.now(),
    timestamp: timestamp,
    from: from,
    to: to,
    amount: amount,
    network: network,
    transactionId: transactionId,
    status: status,
    error: error
  };

  // Simpan di sender's history
  if (!transferHistoryStore.has(from)) {
    transferHistoryStore.set(from, []);
  }
  transferHistoryStore.get(from).unshift(transferRecord);

  // Simpan di receiver's history
  if (!transferHistoryStore.has(to)) {
    transferHistoryStore.set(to, []);
  }
  const receiverRecord = { ...transferRecord, type: 'received' };
  transferHistoryStore.get(to).unshift(receiverRecord);

  // Keep hanya 100 transfer terakhir per address untuk save memory
  if (transferHistoryStore.get(from).length > 100) {
    transferHistoryStore.get(from).pop();
  }
  if (transferHistoryStore.get(to).length > 100) {
    transferHistoryStore.get(to).pop();
  }
  // Persist to file after change
  try {
    saveHistoryToFile();
  } catch (e) {
    console.warn('⚠️ Failed to persist history after save:', e.message);
  }
}

/**
 * GET /api/health
 * Endpoint untuk cek status kesehatan server
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    features: ['balance-check', 'transfer', 'history']
  });
});

/**
 * GET /api/balance/:address
 * 
 * Fungsi: Ambil saldo token Zidan dari alamat wallet
 * Query saldo REAL dari Sui blockchain
 * 
 * Query params:
 * - network: 'testnet' (default), 'mainnet', atau 'devnet'
 * - coinType: 'SUI' (default) atau custom coin type `${PACKAGE_ID}::zidan_token::ZidanToken`
 * 
 * Request example:
 * GET http://localhost:3001/api/balance/0x1234...abcd?network=testnet
 * GET http://localhost:3001/api/balance/0x1234...abcd?network=testnet&coinType=0x123::token::TOKEN
 * 
 * Response:
 * {
 *   "success": true,
 *   "address": "0x1234...abcd",
 *   "balance": "1000000000",  // Dalam MIST (1 SUI = 10^9 MIST)
 *   "balanceSUI": "1.0",      // Dalam SUI (human-readable)
 *   "network": "testnet",
 *   "coinType": "0x2::sui::SUI",
 *   "timestamp": "2025-11-23T13:00:00.000Z"
 * }
 */
app.get('/api/balance/:address', async (req, res) => {
  try {
    const { address } = req.params;
    const { network = 'testnet', coinType = '0x2::sui::SUI' } = req.query;

    // Validasi address format
    if (!address.startsWith('0x')) {
      return res.status(400).json({
        success: false,
        error: 'Invalid address format. Must start with 0x'
      });
    }

    const suiClient = getSuiClient(network);

    try {
      // Query balance dari blockchain Sui - INI ADALAH DATA REAL
      const balance = await suiClient.getBalance({
        owner: address,
        coinType: coinType
      });

      // Convert dari MIST ke SUI (1 SUI = 10^9 MIST)
      const balanceMist = BigInt(balance.totalBalance);
      const balanceSUI = (Number(balanceMist) / 1e9).toFixed(4);

      res.json({
        success: true,
        address: address,
        balance: balance.totalBalance, // Raw MIST value
        balanceSUI: balanceSUI,         // Human-readable SUI value
        network: network,
        coinType: coinType,
        timestamp: new Date().toISOString()
      });

    } catch (chainError) {
      // Jika query coin type tidak ditemukan, return 0 balance
      console.warn(`Coin type ${coinType} not found for address ${address}`);
      res.json({
        success: true,
        address: address,
        balance: '0',
        balanceSUI: '0.0000',
        network: network,
        coinType: coinType,
        message: 'No balance found for this coin type',
        timestamp: new Date().toISOString()
      });
    }

  } catch (error) {
    console.error('Error fetching balance:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/transfer
 * 
 * Fungsi: Execute transfer token dari satu alamat ke alamat lain
 * Menyimpan riwayat transfer di in-memory store
 * 
 * Request body:
 * {
 *   "from": "0x1234...abcd",      // Alamat pengirim
 *   "to": "0x5678...efgh",        // Alamat penerima
 *   "amount": 100,                 // Jumlah token
 *   "network": "testnet",          // Jaringan (testnet, mainnet, devnet)
 *   "packageId": "0x..."           // Package ID smart contract (optional)
 * }
 * 
 * Response Success:
 * {
 *   "success": true,
 *   "transactionId": "0xabc...",
 *   "from": "0x1234...abcd",
 *   "to": "0x5678...efgh",
 *   "amount": 100,
 *   "network": "testnet",
 *   "message": "Transfer recorded in history"
 * }
 * 
 * Response Error:
 * {
 *   "success": false,
 *   "error": "Error message here"
 * }
 */
app.post('/api/transfer', async (req, res) => {
  try {
    const { from, to, amount, network = 'testnet', packageId = PACKAGE_ID } = req.body;

    // Validasi input
    if (!from || !to || !amount) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: from, to, amount'
      });
    }

    if (!from.startsWith('0x') || !to.startsWith('0x')) {
      return res.status(400).json({
        success: false,
        error: 'Invalid address format. Harus diawali dengan 0x'
      });
    }

    if (from === to) {
      return res.status(400).json({
        success: false,
        error: 'Cannot transfer to the same address'
      });
    }

    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Amount must be greater than 0'
      });
    }

    // Generate transaction ID (mock, sebelum smart contract di-deploy)
    const transactionId = '0x' + Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2);

    // Simpan ke history
    saveTransferHistory(from, to, amount, network, transactionId, 'success', null);

    res.json({
      success: true,
      transactionId: transactionId,
      from: from,
      to: to,
      amount: amount,
      network: network,
      timestamp: new Date().toISOString(),
      message: 'Transfer recorded in history'
    });

  } catch (error) {
    console.error('Error executing transfer:', error);
    
    // Simpan error ke history juga
    const { from, to, amount, network = 'testnet' } = req.body;
    if (from && to && amount) {
      saveTransferHistory(from, to, amount, network, null, 'error', error.message);
    }

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/transfer-history/:address
 * 
 * Fungsi: Ambil riwayat transfer (sent & received) dari alamat wallet
 * 
 * Query params:
 * - network: Filter by network (optional)
 * - limit: Maksimal jumlah history (default: 50)
 * 
 * Request example:
 * GET http://localhost:3001/api/transfer-history/0x1234...abcd
 * GET http://localhost:3001/api/transfer-history/0x1234...abcd?limit=20
 * GET http://localhost:3001/api/transfer-history/0x1234...abcd?network=testnet
 * 
 * Response:
 * {
 *   "success": true,
 *   "address": "0x1234...abcd",
 *   "total": 5,
 *   "history": [
 *     {
 *       "id": 1700000000000,
 *       "timestamp": "2025-11-23T13:00:00.000Z",
 *       "from": "0x1234...abcd",
 *       "to": "0x5678...efgh",
 *       "amount": 100,
 *       "network": "testnet",
 *       "transactionId": "0xabc...",
 *       "status": "success",
 *       "error": null
 *     }
 *   ]
 * }
 */
app.get('/api/transfer-history/:address', (req, res) => {
  try {
    const { address } = req.params;
    const { network = null, limit = 50 } = req.query;

    // Validasi address
    if (!address.startsWith('0x')) {
      return res.status(400).json({
        success: false,
        error: 'Invalid address format. Must start with 0x'
      });
    }

    // Ambil history dari store
    let history = transferHistoryStore.get(address) || [];

    // Filter by network jika specified
    if (network) {
      history = history.filter(h => h.network === network);
    }

    // Limit hasil
    history = history.slice(0, parseInt(limit));

    res.json({
      success: true,
      address: address,
      total: history.length,
      history: history,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error fetching transfer history:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Error handling middleware
 */
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`✅ Backend API berjalan di http://localhost:${PORT}`);
  console.log(`${'='.repeat(60)}`);
  console.log(`\nEndpoints tersedia:`);
  console.log(`  GET  http://localhost:${PORT}/api/health`);
  console.log(`  GET  http://localhost:${PORT}/api/balance/<address>?network=testnet`);
  console.log(`  POST http://localhost:${PORT}/api/transfer`);
  console.log(`  GET  http://localhost:${PORT}/api/transfer-history/<address>`);
  console.log(`\nPackage ID Smart Contract: ${PACKAGE_ID}`);
  console.log(`TODO: Update PACKAGE_ID dengan hasil deploy smart contract`);
  console.log(`${'='.repeat(60)}\n`);
});

// Load persisted history at startup (best effort)
try {
  loadHistoryFromFile();
} catch (e) {
  console.warn('⚠️ Failed to load persisted transfer history at startup:', e.message || e);
}

export default app;
