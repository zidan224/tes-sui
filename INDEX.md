# 📚 Dokumentasi - Zidan Token Web App

Selamat datang! Panduan lengkap untuk memahami, setup, dan menggunakan Zidan Token Web Application.

## 🗺️ Navigation Guide

Baca dokumentasi dalam urutan ini untuk pemahaman optimal:

### 1. **PROJECT_SUMMARY.md** (Mulai di sini!)
   - Overview singkat project
   - File structure
   - Status checklist
   - Waktu baca: ~5 menit

### 2. **SETUP_GUIDE.md** (Setup pertama kali)
   - Prerequisites
   - Step-by-step installation
   - Smart contract deployment
   - Troubleshooting
   - Waktu baca: ~10 menit

### 3. **README.md** (Dokumentasi utama)
   - Feature overview
   - Usage guide
   - API documentation
   - Security notes
   - Waktu baca: ~15 menit

### 4. **ARCHITECTURE.md** (Pahami sistemnya)
   - System diagram
   - Data flow
   - File dependencies
   - Security flow
   - Waktu baca: ~10 menit

### 5. **CHECKLIST.md** (Track progress)
   - Setup checklist
   - Testing checklist
   - Deployment checklist
   - Waktu baca: ~5 menit

## 🎯 Quick Links

| Tujuan | File | Baca |
|--------|------|------|
| Cepat paham project | PROJECT_SUMMARY.md | 5m |
| Setup awal | SETUP_GUIDE.md | 10m |
| Usage & API | README.md | 15m |
| Pahami arsitektur | ARCHITECTURE.md | 10m |
| Track progress | CHECKLIST.md | 5m |
| Jika ada error | README.md #Troubleshooting | 10m |

## 💡 By Role

### 👨‍💻 Developer (Ingin edit code)
1. PROJECT_SUMMARY.md - Paham overview
2. SETUP_GUIDE.md - Setup local dev
3. README.md - API & feature details
4. Explore code dengan comments

### 🚀 DevOps (Ingin deploy)
1. SETUP_GUIDE.md - Setup dulu
2. ARCHITECTURE.md - Pahami sistem
3. CHECKLIST.md - Deployment checklist
4. README.md - Production notes

### 🎓 Pelajar (Ingin belajar)
1. PROJECT_SUMMARY.md - Introduksi
2. ARCHITECTURE.md - Cara kerja
3. Code comments - Detail implementasi
4. README.md - Deep dive

### 👤 Non-Tech (Ingin pakai)
1. PROJECT_SUMMARY.md - Apa ini?
2. SETUP_GUIDE.md - Bagaimana jalankan?
3. README.md - Usage guide
4. Contact developer jika ada error

## 📂 File Organization

```
/home/zidant/zidan_token/

DOKUMENTASI:
├── 📄 README.md              ← Main documentation
├── 📄 PROJECT_SUMMARY.md     ← Quick overview
├── 📄 SETUP_GUIDE.md         ← Step-by-step setup
├── 📄 ARCHITECTURE.md        ← System design
├── 📄 CHECKLIST.md           ← Progress tracking
└── 📄 INDEX.md               ← File ini

SOURCE CODE:
├── 📂 backend/
│   ├── index.js              ← Backend API (baca comments!)
│   └── package.json
├── 📂 frontend/
│   ├── App.js                ← Frontend React (baca comments!)
│   ├── App.css
│   └── package.json
├── 📂 sources/
│   └── zidan_token.move      ← Smart contract (baca comments!)
└── 📂 tests/
    └── zidan_token_tests.move

CONFIGURATION:
├── 📄 Move.toml
├── 📄 quick-start.sh         ← Auto setup (Linux/Mac)
└── 📄 quick-start.bat        ← Auto setup (Windows)
```

## 🚀 Quick Start (1 menit)

```bash
# 1. Setup otomatis
./quick-start.sh            # Linux/Mac
atau
quick-start.bat             # Windows

# 2. Buka terminal 1
cd backend && npm start

# 3. Buka terminal 2
cd frontend && npm start

# 4. Buka browser
http://localhost:3000
```

Lihat SETUP_GUIDE.md untuk detail lengkap.

## 📚 Key Concepts

### Smart Contract (Move)
- Language: Move (dari Sui)
- Location: `sources/zidan_token.move`
- Status: Ready, belum deployed
- Fitur: Token operations (transfer, balance, etc)

**Baca lebih lanjut:** README.md → Smart Contract Deployment

### Backend API (Node.js/Express)
- Port: 3001
- Role: Bridge antara frontend & blockchain
- Status: Ready, dengan dummy data sementara
- Endpoints: 3 main endpoints

**Baca lebih lanjut:** README.md → API Documentation

### Frontend Web (React)
- Port: 3000
- Role: User interface
- Status: Ready, production quality
- Features: Wallet login, network select, token ops

**Baca lebih lanjut:** README.md → Usage Guide

### Blockchain (Sui)
- Network: Testnet/Mainnet/Devnet
- Role: Immutable ledger untuk token
- Status: Connected via API
- Features: Transaction processing

**Baca lebih lanjut:** ARCHITECTURE.md → Blockchain Overview

## 🔄 Typical User Journey

```
1. Read PROJECT_SUMMARY.md
   ↓
2. Follow SETUP_GUIDE.md
   ↓
3. Run quick-start script
   ↓
4. Open http://localhost:3000
   ↓
5. Connect wallet
   ↓
6. Select network
   ↓
7. Check balance / Transfer token
   ↓
8. Deploy smart contract (when ready)
   ↓
9. Update Package ID in code
   ↓
10. Full integration complete! 🎉
```

## 🆘 Need Help?

### Error atau Bug
1. Check console (F12 → Console tab)
2. Read error message carefully
3. Search in README.md → Troubleshooting
4. Check related code comments
5. Google error message

### Feature tidak bekerja
1. Verify setup dengan CHECKLIST.md
2. Check backend logs (terminal 1)
3. Check frontend logs (DevTools → Console)
4. Read related code documentation
5. Restart both servers

### Mau belajar lebih dalam
1. Read ARCHITECTURE.md untuk flow
2. Explore code dengan IDE
3. Read code comments
4. Follow links di README.md
5. Check Sui/Move/React documentation

## 📖 Resource Links

### Official Documentation
- [Sui Docs](https://docs.sui.io/) - Blockchain documentation
- [Move Language](https://move-language.github.io/) - Smart contract language
- [React Docs](https://react.dev/) - Frontend framework
- [Express.js](https://expressjs.com/) - Backend framework

### Wallet & Integration
- [Sui Wallet Adapter](https://sdk.mysten.labs/dapp-kit/wallet-adapter)
- [Sui.js SDK](https://sdk.mysten.labs/)
- [Sui Mainnet](https://explorer.sui.io/)

### Development Tools
- [Node.js](https://nodejs.org/) - Runtime
- [npm](https://www.npmjs.com/) - Package manager
- [VS Code](https://code.visualstudio.com/) - Editor

## 🎯 Common Tasks

### "Gimana caranya connect wallet?"
→ README.md → Usage Guide → Step 1

### "Bagaimana deploy smart contract?"
→ SETUP_GUIDE.md → Step 2

### "API tidak respond, gimana?"
→ README.md → Troubleshooting → Backend Health Check

### "Mau menambah feature baru"
→ ARCHITECTURE.md → memahami flow, then explore code

### "Mau deploy ke production"
→ CHECKLIST.md → Phase 10 & 11

## 📊 Project Status

| Component | Status | Notes |
|-----------|--------|-------|
| Documentation | ✅ Complete | Lengkap & terstruktur |
| Frontend Code | ✅ Ready | Production quality |
| Backend Code | ✅ Ready | Dengan dummy data |
| Smart Contract | ✅ Ready | Belum deployed |
| Setup Guide | ✅ Complete | Step-by-step lengkap |
| Architecture Doc | ✅ Complete | Diagram lengkap |

## 🎓 Learning Path

```
Beginner
├── PROJECT_SUMMARY.md
├── SETUP_GUIDE.md
└── README.md (Usage section)

Intermediate
├── ARCHITECTURE.md
├── Code exploration
└── README.md (full)

Advanced
├── Smart contract development
├── Backend API expansion
├── Frontend customization
└── Deployment & scaling
```

## ✨ Next Steps

1. **Sekarang:** Pilih dokumentasi sesuai kebutuhan (lihat table di atas)
2. **Lalu:** Follow step-by-step sesuai dokumentasi
3. **Kemudian:** Run aplikasi & test
4. **Akhirnya:** Deploy ke production (atau lanjut develop)

## 📅 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Nov 23, 2025 | Initial release |

## 💬 Feedback

Documentasi ini dibuat untuk membantu. Jika:
- Ada yang kurang jelas → cek code comments
- Ada yang error → cek Troubleshooting section
- Ada yang salah → report ke developer

## 📝 Author Notes

Dokumentasi ini dibuat dengan detail untuk memudahkan:
- Setup awal
- Pemahaman sistem
- Debugging issues
- Future development

Semua fitur sudah dijelaskan dengan comments di code. Gunakan IDE yang baik (VS Code) untuk navigate code dengan mudah.

---

**Created:** November 23, 2025  
**Last Updated:** November 23, 2025  
**Version:** 1.0.0

🚀 Happy Coding! Semoga project ini bermanfaat dan sukses!
