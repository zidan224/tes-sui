#!/bin/bash

# Quick Start Script untuk Zidan Token Web App
# Menginstall dependencies & menjalankan aplikasi

set -e

echo "🚀 Zidan Token Web App - Quick Start"
echo "===================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check Node.js
echo -e "${BLUE}📦 Checking Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js not found. Please install Node.js v16+${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Node.js $(node -v)${NC}"
echo ""

# Check npm
echo -e "${BLUE}📦 Checking npm...${NC}"
if ! command -v npm &> /dev/null; then
    echo -e "${YELLOW}⚠️  npm not found. Please install npm${NC}"
    exit 1
fi
echo -e "${GREEN}✅ npm $(npm -v)${NC}"
echo ""

# Install Backend Dependencies
echo -e "${BLUE}📥 Installing Backend Dependencies...${NC}"
cd backend
npm install
echo -e "${GREEN}✅ Backend dependencies installed${NC}"
cd ..
echo ""

# Install Frontend Dependencies
echo -e "${BLUE}📥 Installing Frontend Dependencies...${NC}"
cd frontend
npm install
echo -e "${GREEN}✅ Frontend dependencies installed${NC}"
cd ..
echo ""

# Instructions
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo ""
echo -e "${BLUE}🚀 Next Steps:${NC}"
echo ""
echo "1. Open Terminal 1, run:"
echo -e "   ${YELLOW}cd backend && npm start${NC}"
echo ""
echo "2. Open Terminal 2, run:"
echo -e "   ${YELLOW}cd frontend && npm start${NC}"
echo ""
echo "3. Open browser: ${YELLOW}http://localhost:3000${NC}"
echo ""
echo -e "${BLUE}📚 Dokumentasi:${NC}"
echo "  - README.md - Dokumentasi lengkap"
echo "  - SETUP_GUIDE.md - Panduan setup"
echo "  - PROJECT_SUMMARY.md - Ringkasan project"
echo ""
