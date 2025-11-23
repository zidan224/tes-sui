# 🏗️ Zidan Token - Architecture & Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Internet / Browser                          │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                   FRONTEND (React)                              │
│               http://localhost:3000                             │
├─────────────────────────────────────────────────────────────────┤
│  • App.js - Main component                                      │
│  • App.css - Styling                                            │
│  • Wallet Adapter - Connect to Sui Wallet                       │
│  • Sui.js SDK - Blockchain interaction                          │
│                                                                 │
│  Features:                                                      │
│  ✅ Login Wallet                                                │
│  ✅ Select Network (Testnet/Mainnet/Devnet)                    │
│  ✅ Display Balance                                             │
│  ✅ Transfer Token                                              │
│  ✅ Show Status Messages                                        │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       │ HTTP Requests
                       │ (REST API)
                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                  BACKEND (Express.js)                           │
│               http://localhost:3001                             │
├─────────────────────────────────────────────────────────────────┤
│  • index.js - API Server                                        │
│  • Sui.js SDK - Blockchain RPC calls                            │
│  • CORS Enabled                                                 │
│                                                                 │
│  Endpoints:                                                     │
│  ✅ GET  /api/health                                            │
│  ✅ GET  /api/balance/:address                                  │
│  ✅ POST /api/transfer                                          │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       │ RPC Calls (HTTPS)
                       │
                       ▼
┌─────────────────────────────────────────────────────────────────┐
│            SUI BLOCKCHAIN (Testnet/Mainnet/Devnet)              │
├─────────────────────────────────────────────────────────────────┤
│  • Full Node RPC                                                │
│  • Package ID: 0x...                                            │
│  • Smart Contract: zidan_token::...                             │
│  • Token State                                                  │
│  • Transaction History                                          │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│              SUI WALLET (Browser Extension)                     │
├─────────────────────────────────────────────────────────────────┤
│  • Private Key (NOT stored in app)                              │
│  • Address & Balance                                            │
│  • Sign Transactions                                            │
│  • Network Selection                                            │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1️⃣ Wallet Login Flow

```
User clicks "Connect Wallet"
    ↓
Frontend prompts wallet selection
    ↓
Wallet extension opens
    ↓
User approves connection
    ↓
Frontend receives wallet address
    ↓
Display "Wallet Connected" ✅
```

### 2️⃣ Check Balance Flow

```
User clicks "Cek Saldo"
    ↓
Frontend → Backend: GET /api/balance/0x...?network=testnet
    ↓
Backend → Sui RPC: Get balance for address
    ↓
Sui RPC → Backend: Balance data
    ↓
Backend → Frontend: { success: true, balance: 1000 }
    ↓
Frontend displays: "Saldo: 1000 token" ✅
```

### 3️⃣ Transfer Token Flow

```
User fills transfer form & clicks "Kirim Token"
    ↓
Frontend validates input
    ↓
Frontend → Backend: POST /api/transfer
  {
    from: "0x...",
    to: "0x...",
    amount: 100,
    network: "testnet"
  }
    ↓
Backend builds transaction
    ↓
Backend → Frontend: Transaction ready
    ↓
Frontend signs transaction via Wallet
    ↓
Frontend → Sui Network: Submit signed transaction
    ↓
Sui Network processes & confirms
    ↓
Frontend displays: "Transfer berhasil! Tx: 0x..." ✅
```

## File Dependencies

```
App (Frontend)
├── Depends on: @mysten/sui.js, @mysten/wallet-adapter-react
├── Calls: Backend API (http://localhost:3001)
└── Interacts with: Sui Blockchain via wallet

Backend Server
├── Depends on: @mysten/sui.js, express, cors
├── Serves: Frontend via CORS
└── Interacts with: Sui Blockchain RPC

Smart Contract
├── Language: Move
├── Location: sources/zidan_token.move
└── Deployed at: Package ID (0x...)
```

## Network Overview

### Testnet (Recommended for testing)
```
Network: Sui Testnet
RPC Endpoint: https://fullnode.testnet.sui.io
Chain ID: testnet
Faucet: Available (Free SUI tokens for testing)
```

### Mainnet (Production)
```
Network: Sui Mainnet
RPC Endpoint: https://fullnode.mainnet.sui.io
Chain ID: mainnet
Faucet: None (Real SUI tokens needed)
```

### Devnet (Local)
```
Network: Sui Devnet
RPC Endpoint: https://fullnode.devnet.sui.io
Chain ID: devnet
Faucet: Available
```

## State Management

### Frontend State
```javascript
// Wallet State
- connected: boolean
- account: { address: string }
- wallets: array

// App State
- selectedNetwork: 'testnet' | 'mainnet' | 'devnet'
- balance: number | null
- loading: boolean
- message: string
- transferTo: string
- transferAmount: number
- suiClient: SuiClient instance
```

### Backend State
```javascript
// Configuration
- PACKAGE_ID: string (0x...)
- PORT: 3001
- CORS: enabled

// Runtime
- suiClient per network
- transaction building
- error handling
```

## Security Flow

```
┌────────────────────────────────────┐
│    User Action (e.g., Transfer)    │
└────────────────┬───────────────────┘
                 │
                 ▼
         ┌───────────────┐
         │  Frontend     │ ← Input Validation
         │  React App    │
         └───────┬───────┘
                 │ (Wallet Adapter)
                 ▼
         ┌──────────────────┐
         │  Sui Wallet      │ ← Private Key (NOT shared)
         │  Extension       │ ← Sign Transaction
         └──────┬───────────┘
                │ (Signed Tx)
                ▼
         ┌──────────────────────┐
         │  Backend API         │ ← Validate & Relay
         │  (Optional)          │
         └──────┬───────────────┘
                │
                ▼
         ┌──────────────────────┐
         │  Sui Blockchain      │ ← Execute
         │  (Decentralized)     │ ← Immutable
         └──────────────────────┘

Key Security Points:
✅ Private keys NEVER stored in app
✅ Transactions signed in wallet extension
✅ Backend only relays, doesn't sign
✅ CORS protection enabled
✅ Input validation on all endpoints
```

## Deployment Architecture

### Local Development
```
Local Machine:
├── Terminal 1: backend (npm start) → localhost:3001
├── Terminal 2: frontend (npm start) → localhost:3000
└── Browser: http://localhost:3000
    └── Wallet Extension (Browser)
        └── Sui Testnet
```

### Production Deployment
```
┌──────────────────────────────────────────────┐
│         Internet / Domain                    │
│         (e.g., zidan-token.com)              │
└──────────────────┬──────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
        ▼                     ▼
   ┌─────────┐          ┌──────────┐
   │Frontend │          │ Backend  │
   │(Vercel)│          │(Heroku)  │
   └─────────┘          └──────────┘
        │                     │
        └──────────┬──────────┘
                   │
                   ▼
         ┌──────────────────┐
         │ Sui Mainnet      │
         │ (Blockchain)     │
         └──────────────────┘
```

## Transaction States

```
User starts transfer
         │
         ▼
    ┌─────────────────┐
    │ "⏳ Processing" │ (Loading state)
    └────────┬────────┘
             │
    ┌────────▼─────────────────┐
    │ Send to blockchain       │
    └────────┬─────────────────┘
             │
    ┌────────▼────────────────────┐
    │ Waiting for confirmation    │
    │ (1-3 seconds typical)       │
    └────────┬────────────────────┘
             │
    ┌────────▼──────────────────────┐
    │ Success: "✅ Transfer berhasil"│ (Green)
    │ OR                            │
    │ Error: "❌ Transfer gagal"     │ (Red)
    └───────────────────────────────┘
```

## Component Hierarchy

```
App (Main Component)
│
├── Network Selection Section
│   ├── Network Buttons (testnet, mainnet, devnet)
│   └── Display selected network
│
├── Wallet Connection Section
│   ├── If not connected:
│   │   └── Wallet selection buttons
│   │
│   └── If connected:
│       ├── Display address
│       ├── Display network
│       ├── Check Balance button
│       └── Disconnect button
│
├── Balance Display Section (conditional)
│   ├── Balance amount
│   └── Token label
│
├── Transfer Form Section (conditional, if connected)
│   ├── Address input
│   ├── Amount input
│   └── Send button
│
└── Message Display (conditional)
    └── Status message (success/error)
```

---

**Diagram Created:** November 23, 2025
