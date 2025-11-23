# 💰 Saldo Token Real dari Sui Blockchain

## Cara Kerja

Aplikasi sekarang menampilkan **saldo real** langsung dari Sui blockchain:

### 1. **Koneksi Wallet**
- User input alamat Sui wallet (0x...)
- Aplikasi validate format address

### 2. **Query Balance**
Ketika user klik "Cek Saldo", aplikasi:
1. Kirim request ke backend: `GET /api/balance/{address}?network={network}`
2. Backend query blockchain Sui menggunakan `suiClient.getBalance()`
3. Backend return saldo dalam format:
   - `balance`: Raw value dalam MIST (1 SUI = 10^9 MIST)
   - `balanceSUI`: Formatted value dalam SUI (human-readable)
4. Frontend tampilkan saldo di UI

### 3. **Network Support**
Saldo bisa dicek di network apapun:
- **Testnet** (untuk testing)
- **Mainnet** (production, pake coin real)
- **Devnet** (local development)

## Contoh Test

### Test via cURL
```bash
# Testnet
curl -X GET "http://localhost:3001/api/balance/0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef?network=testnet"

# Mainnet
curl -X GET "http://localhost:3001/api/balance/0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef?network=mainnet"

# Custom coin type (untuk token custom)
curl -X GET "http://localhost:3001/api/balance/0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef?network=testnet&coinType=0xABC123::token::MyToken"
```

### Response Success
```json
{
  "success": true,
  "address": "0x0123456789abcdef...",
  "balance": "1500000000",     // MIST (raw)
  "balanceSUI": "1.5000",      // SUI (readable)
  "network": "testnet",
  "coinType": "0x2::sui::SUI",
  "timestamp": "2025-11-23T13:00:00.000Z"
}
```

### Response Jika Tidak Ada Coin
```json
{
  "success": true,
  "address": "0x0123456789abcdef...",
  "balance": "0",
  "balanceSUI": "0.0000",
  "network": "testnet",
  "coinType": "0x2::sui::SUI",
  "message": "No balance found for this coin type",
  "timestamp": "2025-11-23T13:00:00.000Z"
}
```

## Cara Dapat Alamat Sui Wallet

### 1. **OKX Wallet** (Recommended)
- Download dari: https://www.okx.com/wallet
- Install extension di browser
- Create/import wallet Sui
- Copy address dari UI

### 2. **Metamask Snap** (Sui Support)
- Install Metamask
- Add Sui snap
- View address di extension

### 3. **Sui CLI** (Development)
```bash
# List local wallets
sui keytool list

# Copy address dari output
```

## Cara Test di Web App

### Step 1: Buka Aplikasi
```
http://localhost:3000
```

### Step 2: Pilih Network
Klik tombol **Testnet**, **Mainnet**, atau **Devnet**

### Step 3: Connect Wallet
Klik tombol **🔗 Connect Wallet**
Paste alamat Sui wallet Anda (copy dari wallet extension atau `sui keytool list`)

### Step 4: Cek Saldo
Klik tombol **💵 Cek Saldo**
Aplikasi akan query blockchain dan tampilkan saldo real

## Info MIST vs SUI

| Unit | Value | Contoh |
|------|-------|--------|
| MIST | 1 | 1 MIST = 0.000000001 SUI |
| SUI  | 1,000,000,000 | 1 SUI = 1,000,000,000 MIST |

**Contoh Konversi:**
- `1500000000` MIST = `1.5` SUI
- `0` MIST = `0.0` SUI
- `50000000000` MIST = `50.0` SUI

## Troubleshooting

### ❌ "Error: Invalid address format"
**Penyebab**: Address tidak diawali dengan `0x`
**Solusi**: Copy address lagi, pastikan format `0x...` (64 hex characters)

### ❌ "Error: Network not found"
**Penyebab**: Network name salah (harus lowercase)
**Solusi**: Gunakan: `testnet`, `mainnet`, atau `devnet`

### ❌ "No balance found for this coin type"
**Penyebab**: Address tidak punya coin tersebut di network yang dipilih
**Solusi**: 
- Pastikan address punya SUI coin di network tersebut
- Untuk custom token, pastikan coin type benar: `0x{PACKAGE_ID}::module::TokenName`

### ❌ "Cannot reach backend"
**Penyebab**: Backend tidak jalan
**Solusi**: 
```bash
# Check apakah backend running
curl http://localhost:3001/api/health

# Jika tidak, start backend:
cd /home/zidant/zidan_token
node backend/index.js
```

## Next Steps

Setelah smart contract di-deploy:

1. **Update Package ID** di `backend/index.js`:
   ```javascript
   const PACKAGE_ID = '0xABCD1234...'; // Hasil deploy
   ```

2. **Query custom token** menggunakan coin type baru:
   ```
   ?coinType=0xABCD1234::zidan_token::ZidanToken
   ```

3. **Implement transfer** menggunakan transaction builder

## Dokumentasi Sui SDK

- Sui Client: https://sdk.mystenlabs.com/
- getBalance(): https://sdk.mystenlabs.com/typescript/sui-client#get-balance
- Transaction Builder: https://sdk.mystenlabs.com/typescript/transaction-building
