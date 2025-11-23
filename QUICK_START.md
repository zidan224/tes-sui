# 🎯 QUICK GUIDE - Mulai dari Sini!

Jika kamu BARU pertama kali, baca guide ini dulu (5 menit).

## 🤔 Apa itu Zidan Token Web App?

Aplikasi web untuk:
- 💰 **Manage token** di blockchain Sui
- 🔐 **Connect wallet** (OKX, Metamask, dll)
- 📱 **Akses dari browser** (desktop, tablet, mobile)
- 🌐 **Switch network** (testnet/mainnet)

## 🚀 Mulai Sekarang (3 Langkah)

### Langkah 1: Jalankan Setup
```bash
cd /home/zidant/zidan_token
./quick-start.sh
```
*Atau untuk Windows: klik `quick-start.bat`*

### Langkah 2: Buka 2 Terminal Baru

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend App:**
```bash
cd frontend
npm start
```

### Langkah 3: Buka Browser
```
http://localhost:3000
```

Aplikasi siap digunakan! ✅

## 🎮 Cara Pakai Aplikasi

1. **Connect Wallet**
   - Klik tombol wallet yang tersedia
   - Approve di popup wallet

2. **Pilih Network**
   - Klik Testnet, Mainnet, atau Devnet
   - App akan auto-switch

3. **Cek Saldo**
   - Klik "Cek Saldo"
   - Lihat balance token

4. **Transfer Token**
   - Isi alamat tujuan
   - Isi jumlah
   - Klik "Kirim"

## 📚 Dokumentasi

Jika butuh info lebih, baca:

| File | Untuk Apa | Waktu |
|------|-----------|-------|
| **README.md** | Features & usage | 15m |
| **SETUP_GUIDE.md** | Setup detail | 10m |
| **ARCHITECTURE.md** | Cara kerja sistem | 10m |
| **CHECKLIST.md** | Progress tracking | 5m |

## ⚡ Paling Penting!

Smart contract belum di-deploy. Untuk deploy:

1. Baca: `SETUP_GUIDE.md` → Step 2
2. Jalankan: `sui client publish --gas-budget 100000000 sources/`
3. Copy Package ID dari output
4. Update di kode:
   - `backend/index.js` (baris ~15)
   - `frontend/App.js` (baris ~26)

## 🆘 Ada Error?

Cek:
1. **Backend running?** → Lihat terminal 1
2. **Frontend running?** → Lihat terminal 2
3. **URL benar?** → `http://localhost:3000`
4. **Wallet terinstall?** → Install OKX atau Metamask
5. **Refresh page** → Ctrl+R atau Cmd+R

Lebih detail: `README.md` → Troubleshooting

## 🎓 Pengen Belajar?

Baca dalam urutan ini:

1. **Project Overview** → `PROJECT_SUMMARY.md` (5m)
2. **Setup Guide** → `SETUP_GUIDE.md` (10m)
3. **System Design** → `ARCHITECTURE.md` (10m)
4. **Code Exploration** → Buka files & baca comments
5. **API Documentation** → `README.md` (15m)

## 💡 Tips

- 📖 Setiap function di code sudah dikomentar
- 🔍 Gunakan VS Code untuk navigate code
- 🖥️ Buka DevTools (F12) jika ada error
- 📱 Buka di mobile untuk test responsive
- 🌐 Deploy smart contract sebelum production

## ✨ Status Aplikasi

| Item | Status |
|------|--------|
| Backend Server | ✅ Ready |
| Frontend UI | ✅ Ready |
| Wallet Login | ✅ Ready |
| Network Switch | ✅ Ready |
| Documentation | ✅ Complete |
| Smart Contract | ⏳ Ready, belum deploy |

## 🎯 Apa Selanjutnya?

**Immediate (Sekarang):**
- [ ] Jalankan aplikasi
- [ ] Test wallet login
- [ ] Test network switch

**Short Term (Hari ini):**
- [ ] Deploy smart contract
- [ ] Update Package ID
- [ ] Test semua fitur

**Long Term (Minggu depan):**
- [ ] Add more features
- [ ] Deploy ke production
- [ ] Get user feedback

## 📞 Need Help?

| Masalah | Solusi |
|---------|--------|
| Setup error | Baca `SETUP_GUIDE.md` |
| Feature tidak jalan | Check `README.md` → Troubleshooting |
| Mau paham system | Baca `ARCHITECTURE.md` |
| Mau track progress | Gunakan `CHECKLIST.md` |
| Tidak tahu mulai dari mana | Baca `INDEX.md` |

---

**Oke, ready? Jalankan `quick-start.sh` sekarang! 🚀**

Pertanyaan? Baca dokumentasi atau cek code comments.
