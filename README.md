# 💰 Zidan Token - Web Application

Aplikasi web untuk interaksi smart contract Move (Zidan Token) di blockchain Sui.

## 🎯 Fitur

✅ **Wallet Connection**
- Login dengan Sui Wallet (OKX Wallet, Metamask, dsb)
- Tampilkan alamat wallet yang terhubung
- Disconnect wallet

✅ **Network Selection**
- Pilih jaringan: Testnet, Mainnet, Devnet
- Auto-switch Sui RPC endpoint sesuai jaringan

✅ **Token Operations**
- Cek saldo token dari smart contract
- Transfer token ke alamat lain
- Lihat transaction ID hasil transfer

✅ **User Interface**
- Modern & responsive design
- Support mobile devices
- Real-time status messages

## 📁 Project Structure

```
zidan_token/
├── backend/                 # Backend API Server (Node.js/Express)
│   ├── index.js            # Main server & endpoints
│   └── package.json        # Dependencies
│
├── frontend/               # Frontend Web App (React)
│   ├── App.js             # Main component dengan Sui integration
│   ├── App.css            # Styling
│   ├── index.js           # Entry point + Wallet Provider setup
│   ├── index.html         # HTML template
│   └── package.json       # Dependencies
│
├── sources/               # Smart Contract Move
│   └── zidan_token.move   # Smart contract code
│
├── Move.toml              # Move project config
└── README.md              # Dokumentasi (file ini)
```

## 🚀 Quick Start

### Prerequisites
- Node.js & npm (v16+)
- Sui CLI (untuk deploy smart contract)
- Sui Wallet browser extension (OKX Wallet, Metamask dengan Sui support)

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Run Backend Server

```bash
cd backend
npm start
```

Server akan berjalan di `http://localhost:3001`

Expected output:
```
============================================================
✅ Backend API berjalan di http://localhost:3001
============================================================

Endpoints:
  GET  http://localhost:3001/api/health
  GET  http://localhost:3001/api/balance/<address>?network=testnet
  POST http://localhost:3001/api/transfer

Package ID Smart Contract: 0xYOUR_PACKAGE_ID_HERE

TODO: Update PACKAGE_ID dengan hasil deploy smart contract
============================================================
```

### 3. Run Frontend Application

```bash
cd frontend
npm start
```

Frontend akan berjalan di `http://localhost:3000`

Browser akan otomatis membuka aplikasi. Jika tidak:
```
http://localhost:3000
```

## 📋 Usage Guide

### 1. Connect Wallet
- Klik tab "Wallet Sui"
- Pilih wallet yang ingin digunakan (pastikan sudah terinstall sebagai browser extension)
- Approve connection di wallet popup

### 2. Select Network
- Klik tombol network (Testnet, Mainnet, atau Devnet)
- Aplikasi akan auto-switch RPC endpoint

### 3. Check Balance
- Klik "💵 Cek Saldo"
- Saldo akan ditampilkan (sementara: dummy data, akan update setelah deploy smart contract)

### 4. Transfer Token
- Isi "Alamat Tujuan" (format 0x...)
- Isi "Jumlah Token"
- Klik "🚀 Kirim Token"
- Confirm transaction di wallet popup
- Tunggu transaction diproses (biasanya 1-3 detik)

## 🔗 Smart Contract Deployment

### Step 1: Build Smart Contract
```bash
cd /home/zidant/zidan_token
sui move build
```

### Step 2: Deploy to Testnet
```bash
sui client publish --gas-budget 100000000 sources/
```

### Step 3: Copy Package ID
Dari output terminal, cari baris:
```
The package was published at: 0x1234abcd...
```

Copy `0x1234abcd...` (Package ID)

### Step 4: Update Package ID di Aplikasi

**Di Backend** (`backend/index.js`):
```javascript
const PACKAGE_ID = '0x1234abcd...'; // Ganti dengan Package ID
```

**Di Frontend** (`frontend/App.js`):
```javascript
const PACKAGE_ID = '0x1234abcd...'; // Ganti dengan Package ID
const TOKEN_TYPE = `${PACKAGE_ID}::zidan_token::ZidanToken`;
```

### Step 5: Update Smart Contract Calls
Backend & frontend masih menggunakan dummy data. Update `api/balance` dan `api/transfer` endpoints dengan actual smart contract calls:

**Backend (`backend/index.js`):**
```javascript
// Dalam function balance endpoint:
const balance = await suiClient.getBalance({
  owner: address,
  coinType: `${PACKAGE_ID}::zidan_token::ZidanToken`
});

// Dalam function transfer endpoint:
const tx = new Transaction();
tx.moveCall({
  target: `${PACKAGE_ID}::zidan_token::transfer`,
  arguments: [tx.pure(to), tx.pure(amount)]
});
```

## 📚 API Documentation

### GET /api/health
Check server status.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-11-23T10:30:45.123Z"
}
```

### GET /api/balance/:address
Get token balance dari alamat.

**Query Params:**
- `network` (optional): 'testnet' (default), 'mainnet', 'devnet'

**Example:**
```
GET http://localhost:3001/api/balance/0x1234...abcd?network=testnet
```

**Response:**
```json
{
  "success": true,
  "address": "0x1234...abcd",
  "balance": 1000,
  "network": "testnet"
}
```

### POST /api/transfer
Execute transfer token.

**Request Body:**
```json
{
  "from": "0x1234...abcd",
  "to": "0x5678...efgh",
  "amount": 100,
  "network": "testnet",
  "packageId": "0x..."
}
```

**Response:**
```json
{
  "success": true,
  "transactionId": "0xabc...",
  "from": "0x1234...abcd",
  "to": "0x5678...efgh",
  "amount": 100,
  "network": "testnet"
}
```

## 🔐 Security Notes

⚠️ **Important:**
- Private keys & wallet signing HARUS dilakukan di FRONTEND (browser)
- Backend HANYA membantu build & broadcast transactions
- Jangan pernah share private key atau seed phrase
- Selalu gunakan testnet untuk testing sebelum mainnet

## 🛠️ Development

### Hot Reload Backend
```bash
npm install -g nodemon
cd backend
nodemon index.js
```

### Debug Frontend
- Buka DevTools di browser (F12)
- Lihat Console untuk error messages
- Check Network tab untuk API calls

### Troubleshooting

**Wallet tidak terdeteksi:**
- Pastikan Sui Wallet browser extension sudah terinstall
- Refresh halaman browser
- Coba wallet yang berbeda

**Balance selalu dummy data:**
- Pastikan Package ID sudah di-update di kode
- Smart contract belum di-deploy? Deploy dulu dengan `sui client publish`
- Check backend logs untuk error messages

**Transfer gagal:**
- Cek network & wallet address
- Pastikan wallet punya Sui coin untuk gas fee
- Cek smart contract function signature di sources/zidan_token.move

## 📖 Dokumentasi Kode

Setiap function di kode sudah memiliki dokumentasi inline:
- **Frontend** (`frontend/App.js`): JSDoc comments untuk setiap function
- **Backend** (`backend/index.js`): Detailed comments untuk setiap endpoint
- **Smart Contract** (`sources/zidan_token.move`): Penjelasan struct & function

## 🔗 Resources

- [Sui Documentation](https://docs.sui.io/)
- [Sui.js SDK](https://sdk.mysten.labs/dapp-kit/wallet-adapter)
- [Move Language](https://move-language.github.io/)

## 📝 TODO

- [ ] Deploy smart contract ke testnet/mainnet
- [ ] Update Package ID di kode
- [ ] Implement actual smart contract calls (replace dummy data)
- [ ] Add transaction history/list
- [ ] Add token mint/burn functions
- [ ] Add multi-token support
- [ ] Add transaction fee estimation
- [ ] Add dark mode theme

## 📄 License

MIT

---

**Last Updated:** November 23, 2025
**Version:** 1.0.0
