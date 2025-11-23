# 🚀 Setup Guide - Zidan Token Web App

Panduan lengkap untuk setup & menjalankan Zidan Token Web Application.

## ✅ Checklist Persiapan

- [ ] Node.js v16+ terinstall
- [ ] npm terinstall
- [ ] Sui CLI terinstall
- [ ] Git terinstall (optional)
- [ ] Sui Wallet extension terinstall di browser

## 📦 Step 1: Install Dependencies

### 1.1 Backend Dependencies

```bash
cd /home/zidant/zidan_token/backend
npm install
```

**Output yang diharapkan:**
```
added XX packages, and audited XX packages
```

### 1.2 Frontend Dependencies

```bash
cd /home/zidant/zidan_token/frontend
npm install
```

**Output yang diharapkan:**
```
added XX packages, and audited XX packages
```

> 💡 Catatan: Installation mungkin butuh beberapa menit. Tunggu sampai selesai.

## 🔧 Step 2: Setup Smart Contract

### 2.1 Build Smart Contract

```bash
cd /home/zidant/zidan_token
sui move build
```

**Jika berhasil:**
```
BUILDING zidan_token
```

> ⚠️ Jika error "Segmentation fault", lihat troubleshooting di section 5.

### 2.2 Publish ke Testnet

```bash
sui client publish --gas-budget 100000000 sources/
```

**Proses:**
1. CLI akan tanya jaringan → Pilih "Testnet"
2. CLI akan tanya key scheme → Ketik `0` (ed25519)
3. Tunggu proses selesai

**Output yang diharapkan:**
```
FETCHING GIT DEPENDENCY...
...
The package was published at: 0x1234abcd5678efgh...
```

**Copy Package ID** dari output (angka hex setelah "published at:")

### 2.3 Update Package ID di Aplikasi

**Backend** - Edit `/home/zidant/zidan_token/backend/index.js`:
```javascript
// Baris ~15, ganti:
const PACKAGE_ID = '0xYOUR_PACKAGE_ID_HERE';
// Menjadi:
const PACKAGE_ID = '0x1234abcd5678efgh'; // Dengan Package ID kamu
```

**Frontend** - Edit `/home/zidant/zidan_token/frontend/App.js`:
```javascript
// Baris ~26, ganti:
const PACKAGE_ID = '0xYOUR_PACKAGE_ID_HERE';
// Menjadi:
const PACKAGE_ID = '0x1234abcd5678efgh'; // Dengan Package ID kamu
```

## 🚀 Step 3: Run Application

### 3.1 Terminal 1 - Backend Server

```bash
cd /home/zidant/zidan_token/backend
npm start
```

**Expected output:**
```
============================================================
✅ Backend API berjalan di http://localhost:3001
============================================================
```

Jangan tutup terminal ini.

### 3.2 Terminal 2 - Frontend App

Buka terminal baru, jalankan:

```bash
cd /home/zidant/zidan_token/frontend
npm start
```

**Expected output:**
```
Compiled successfully!

You can now view zidan_token_frontend in the browser.

  Local:            http://localhost:3000
```

Browser akan otomatis membuka `http://localhost:3000`.

## 🎮 Step 4: Test Aplikasi

### 4.1 Koneksi Wallet

1. Halaman aplikasi sudah terbuka di `http://localhost:3000`
2. Scroll ke section "🔐 Wallet Sui"
3. Klik tombol wallet yang ingin digunakan (misal: OKX Wallet)
4. Approve request di popup wallet

### 4.2 Select Network

1. Scroll ke section "🌐 Pilih Jaringan"
2. Klik tombol "Testnet" (atau pilihan lain)

### 4.3 Check Balance

1. Klik tombol "💵 Cek Saldo"
2. Saldo akan ditampilkan (sementara dummy data, akan update setelah smart contract fully integrated)

### 4.4 Transfer Token (Optional)

1. Isi "Alamat Tujuan" dengan alamat Sui lain (format 0x...)
2. Isi "Jumlah Token"
3. Klik "🚀 Kirim Token"
4. Confirm di wallet popup

## 📊 Verify Setup

Jika ingin verify bahwa semuanya sudah benar:

### Backend Health Check

```bash
curl http://localhost:3001/api/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2025-11-23T10:30:45.123Z"
}
```

### Check Balance via API

```bash
curl "http://localhost:3001/api/balance/0x1234...abcd?network=testnet"
```

Expected response:
```json
{
  "success": true,
  "address": "0x1234...abcd",
  "balance": 1000,
  "network": "testnet"
}
```

## 🧹 Stop Application

### Stop Backend
Di terminal backend, tekan `Ctrl + C`

### Stop Frontend
Di terminal frontend, tekan `Ctrl + C`

## 📝 Configuration Files

### Backend Config
File: `/home/zidant/zidan_token/backend/.env.example`

Isi:
```env
BACKEND_PORT=3001
NODE_ENV=development
PACKAGE_ID=0x...
NETWORK=testnet
```

### Frontend Config
File: `/home/zidant/zidan_token/frontend/.env.example`

Isi:
```env
REACT_APP_BACKEND_URL=http://localhost:3001
REACT_APP_PACKAGE_ID=0x...
REACT_APP_DEFAULT_NETWORK=testnet
```

## 🐛 Troubleshooting

### Error: "Module not found"
**Solusi:**
```bash
cd backend
npm install
# atau
cd frontend
npm install
```

### Error: "EADDRINUSE: address already in use"
**Artinya:** Port 3001 atau 3000 sudah digunakan
**Solusi:**
```bash
# Cari proses yang menggunakan port
lsof -i :3001  # untuk backend
lsof -i :3000  # untuk frontend

# Kill process (misal PID=1234)
kill -9 1234
```

### Smart Contract: "Segmentation fault"
**Solusi:**
1. Update Sui CLI:
   ```bash
   cargo install --locked --version 1.29.0 sui
   ```
2. Atau gunakan Docker untuk build

### Wallet tidak terdeteksi
**Solusi:**
1. Pastikan extension wallet terinstall
2. Refresh halaman (Ctrl + R)
3. Check console (F12) untuk error
4. Coba wallet yang berbeda

### Balance masih dummy data
**Kemungkinan:**
- Smart contract belum di-deploy
- Package ID belum di-update di kode
- Smart contract call belum di-implement

**Solusi:**
1. Pastikan smart contract sudah published (step 2.2)
2. Update Package ID di kode (step 2.3)
3. Implement smart contract calls di backend/frontend

### CORS Error
**Error message:** "Access to XMLHttpRequest... blocked by CORS"
**Solusi:**
- Backend sudah support CORS (middleware sudah ada)
- Verify backend running di `http://localhost:3001`
- Check frontend code: URL harus `http://localhost:3001` (tidak https)

## 📞 Bantuan

Jika ada error atau pertanyaan:

1. **Check logs** - Lihat console output
2. **Check code comments** - Setiap function sudah di-comment
3. **Check README.md** - Dokumentasi lengkap ada di `README.md`
4. **Google error message** - Copy paste error ke Google

## 🎓 Next Steps

Setelah setup berhasil:

1. **Explore smart contract** - Lihat `sources/zidan_token.move`
2. **Add more features** - Mint token, burn token, dsb
3. **Deploy ke mainnet** - Setelah testing di testnet berhasil
4. **Share aplikasi** - Deploy frontend ke hosting (Vercel, Netlify, dsb)

## 📚 Resources

- [Sui Docs](https://docs.sui.io/)
- [Move Book](https://move-language.github.io/)
- [Sui.js SDK](https://sdk.mysten.labs/)
- [Express.js](https://expressjs.com/)
- [React](https://react.dev/)

---

**Last Updated:** November 23, 2025
