import React, { useState, useEffect } from 'react';
import './App.css';

/**
 * Komponen utama aplikasi Zidan Token Web App
 * 
 * Fitur:
 * - Connect wallet dengan Sui (manual)
 * - Pilih jaringan (Testnet, Mainnet, Devnet)
 * - Tampilkan alamat wallet
 * - Cek balance token REAL dari blockchain
 * - Transfer token
 * - Lihat riwayat transfer
 */
function App() {
  const [selectedNetwork, setSelectedNetwork] = useState('testnet');
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [transferTo, setTransferTo] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [message, setMessage] = useState('');
  const [transferHistory, setTransferHistory] = useState([]);

  /**
   * Connect wallet ke Sui (manual prompt)
   * User harus copy-paste wallet address mereka
   */
  const handleConnectWallet = async () => {
    const address = prompt('Masukkan alamat Sui wallet kamu (0x...):\n\nKamu bisa copy dari wallet extension (OKX, Metamask, dll)');
    
    if (address && address.startsWith('0x')) {
      setWalletConnected(true);
      setWalletAddress(address);
      setMessage('✅ Wallet terhubung!');
      
      // Load transfer history otomatis
      fetchTransferHistory(address);
    } else {
      setMessage('❌ Alamat wallet tidak valid. Harus diawali dengan 0x');
    }
  };

  /**
   * Fetch balance dari backend API
   * Data saldo REAL dari blockchain Sui
   */
  const fetchBalance = async () => {
    if (!walletConnected) {
      setMessage('❌ Wallet belum terhubung');
      return;
    }

    try {
      setLoading(true);
      setMessage('⏳ Mengambil saldo dari blockchain...');

      const response = await fetch(
        `http://localhost:3001/api/balance/${walletAddress}?network=${selectedNetwork}`
      );
      const data = await response.json();

      if (data.success) {
        // Display balance dalam format SUI yang readable
        // data.balance = raw MIST value
        // data.balanceSUI = formatted SUI value (e.g., "1.5000")
        const displayBalance = data.balanceSUI || data.balance || '0';
        setBalance(displayBalance);
        setMessage(`✅ Saldo: ${displayBalance} SUI`);
      } else {
        setMessage(`❌ Error: ${data.error || data.message}`);
      }
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch transfer history dari backend API
   */
  const fetchTransferHistory = async (address) => {
    try {
      const response = await fetch(
        `http://localhost:3001/api/transfer-history/${address}?limit=50&network=${selectedNetwork}`
      );
      const data = await response.json();

      if (data.success) {
        setTransferHistory(data.history);
        if (data.history.length > 0) {
          console.log(`📜 Riwayat transfer dimuat: ${data.total} transaksi`);
        }
      } else {
        console.warn('Tidak ada riwayat transfer');
      }
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  // Re-fetch history when network or wallet changes
  useEffect(() => {
    if (walletConnected && walletAddress) {
      fetchTransferHistory(walletAddress);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedNetwork, walletAddress, walletConnected]);

  /**
   * Transfer token ke alamat tujuan
   */
  const handleTransfer = async () => {
    if (!walletConnected) {
      setMessage('❌ Wallet belum terhubung');
      return;
    }
    if (!transferTo || !transferAmount) {
      setMessage('❌ Isi alamat tujuan dan jumlah token');
      return;
    }

    try {
      setLoading(true);
      setMessage('⏳ Memproses transfer...');

      const response = await fetch('http://localhost:3001/api/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: walletAddress,
          to: transferTo,
          amount: transferAmount,
          network: selectedNetwork
        })
      });

      const data = await response.json();

      if (data.success) {
        // Simpan ke history
        const newTransfer = {
          id: Date.now(),
          timestamp: new Date().toLocaleString('id-ID'),
          from: walletAddress,
          to: transferTo,
          amount: transferAmount,
          network: selectedNetwork,
          transactionId: data.transactionId,
          status: 'success'
        };
        setTransferHistory([newTransfer, ...transferHistory]);
        
        setMessage(`✅ Transfer berhasil! Tx: ${data.transactionId}`);
        setTransferTo('');
        setTransferAmount('');
        setTimeout(fetchBalance, 2000);
        // Ensure backend-saved history is loaded
        setTimeout(() => fetchTransferHistory(walletAddress), 500);
      } else {
        // Simpan ke history dengan status failed
        const failedTransfer = {
          id: Date.now(),
          timestamp: new Date().toLocaleString('id-ID'),
          from: walletAddress,
          to: transferTo,
          amount: transferAmount,
          network: selectedNetwork,
          error: data.error,
          status: 'failed'
        };
        setTransferHistory([failedTransfer, ...transferHistory]);
        
        setMessage(`❌ Transfer gagal: ${data.error}`);
      }
    } catch (error) {
      // Simpan error ke history
      const errorTransfer = {
        id: Date.now(),
        timestamp: new Date().toLocaleString('id-ID'),
        from: walletAddress,
        to: transferTo,
        amount: transferAmount,
        network: selectedNetwork,
        error: error.message,
        status: 'error'
      };
      setTransferHistory([errorTransfer, ...transferHistory]);
      
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle disconnect wallet
   */
  const handleDisconnect = () => {
    setWalletConnected(false);
    setWalletAddress('');
    setBalance(null);
    setTransferHistory([]);
    setMessage('❌ Wallet terputus');
  };

  return (
    <div className="container">
      <header className="header">
        <h1>💰 Zidan Token Web App</h1>
        <p>Smart Contract Token on Sui Blockchain</p>
      </header>

      {/* Network Selection */}
      <div className="card">
        <h3>🌐 Pilih Jaringan</h3>
        <div className="network-select">
          {['testnet', 'mainnet', 'devnet'].map(net => (
            <button
              key={net}
              className={`network-btn ${selectedNetwork === net ? 'active' : ''}`}
              onClick={() => setSelectedNetwork(net)}
              disabled={loading}
            >
              {net.charAt(0).toUpperCase() + net.slice(1)}
            </button>
          ))}
        </div>
        <p className="info-text">Jaringan dipilih: <strong>{selectedNetwork}</strong></p>
      </div>

      {/* Wallet Connection */}
      <div className="card">
        <h3>🔐 Wallet Sui</h3>
        {!walletConnected ? (
          <div>
            <p className="info-text">Klik tombol untuk connect ke Sui wallet:</p>
            <button className="primary-btn" onClick={handleConnectWallet} disabled={loading}>
              🔗 Connect Wallet
            </button>
            <p className="info-text" style={{ marginTop: '15px', fontSize: '0.9em' }}>
              💡 Pastikan punya wallet Sui di browser (OKX Wallet, Metamask Snap, dll)
            </p>
          </div>
        ) : (
          <div>
            <p className="success-text">✅ Wallet Terhubung</p>
            <div className="address-box">
              <p><strong>Alamat:</strong> {walletAddress?.slice(0, 10)}...{walletAddress?.slice(-8)}</p>
              <p><strong>Jaringan:</strong> {selectedNetwork}</p>
            </div>
            <button className="primary-btn" onClick={fetchBalance} disabled={loading}>
              {loading ? 'Loading...' : '💵 Cek Saldo'}
            </button>
            <button className="disconnect-btn" onClick={handleDisconnect} disabled={loading}>
              Disconnect
            </button>
          </div>
        )}
      </div>

      {/* Balance Display */}
      {balance !== null && (
        <div className="card">
          <h3>💎 Saldo Token</h3>
          <div className="balance-display">
            <p className="balance-amount">{balance}</p>
            <p className="balance-label">SUI Coin</p>
            <p className="balance-info">Saldo real dari blockchain</p>
          </div>
        </div>
      )}

      {/* Transfer Form */}
      {walletConnected && (
        <div className="card">
          <h3>📤 Transfer Token</h3>
          <div className="form-group">
            <label>Alamat Tujuan:</label>
            <input
              type="text"
              placeholder="0x..."
              value={transferTo}
              onChange={e => setTransferTo(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>Jumlah Token:</label>
            <input
              type="number"
              placeholder="100"
              value={transferAmount}
              onChange={e => setTransferAmount(e.target.value)}
              disabled={loading}
            />
          </div>
          <button className="primary-btn" onClick={handleTransfer} disabled={loading}>
            {loading ? 'Processing...' : '🚀 Kirim Token'}
          </button>
        </div>
      )}

      {/* Message Display */}
      {message && (
        <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      {/* Transfer History */}
      {transferHistory.length > 0 && (
        <div className="card">
          <h3>📜 Riwayat Transfer</h3>
          <div className="history-list">
            {transferHistory.map(transfer => (
              <div key={transfer.id} className={`history-item status-${transfer.status}`}>
                <div className="history-header">
                  <span className={`status-badge ${transfer.status}`}>
                    {transfer.status === 'success' ? '✅' : transfer.status === 'failed' ? '❌' : '⚠️'} {transfer.status.toUpperCase()}
                  </span>
                  <span className="history-time">{transfer.timestamp}</span>
                </div>
                <div className="history-details">
                  <p><strong>Dari:</strong> {transfer.from?.slice(0, 10)}...{transfer.from?.slice(-8)}</p>
                  <p><strong>Ke:</strong> {transfer.to?.slice(0, 10)}...{transfer.to?.slice(-8)}</p>
                  <p><strong>Jumlah:</strong> {transfer.amount} Token</p>
                  <p><strong>Network:</strong> {transfer.network}</p>
                  {transfer.transactionId && (
                    <p><strong>Tx ID:</strong> <code>{transfer.transactionId?.slice(0, 20)}...</code></p>
                  )}
                  {transfer.error && (
                    <p className="error-text"><strong>Error:</strong> {transfer.error}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer Info */}
      <footer className="footer">
        <p>🚀 Aplikasi siap connect ke Sui wallet & query blockchain</p>
        <p>Backend API: localhost:3001 | Saldo: Real-time dari blockchain</p>
      </footer>
    </div>
  );
}

export default App;
