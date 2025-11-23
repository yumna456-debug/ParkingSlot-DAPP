🅿️ Blockchain Parking dApp
A decentralized parking slot reservation system built on Ethereum blockchain using Truffle Framework and Ganache.

🚀 Quick Start
1. Install Dependencies
bash
npm install -g truffle ganache-cli
2. Start Blockchain
bash
ganache-cli -p 7545 -d
3. Deploy Contract
bash
truffle migrate --reset
4. Configure MetaMask
Network: Localhost 7545

Chain ID: 1337

Import accounts from Ganache

5. Open dApp
Open index.html in your browser and connect MetaMask.

🛠️ Features
🔐 MetaMask Integration - Secure wallet connection

🅿️ Slot Management - Add, reserve, and release parking slots

📊 Real-time Status - View available slots

🎨 Beautiful UI - Modern design with emojis

📁 Project Structure
text
blockchain-parking-dapp/
├── contracts/ParkingSlotReservation.sol
├── migrations/2_deploy_contracts.js
├── index.html
├── style.css
├── app.js
└── truffle-config.js
🎮 How to Use
Connect Wallet - Click "Connect MetaMask"

Add Slots - Enter label and click "Add Slot" (Owner only)

Reserve Slot - Enter Slot ID and duration

View Slots - Click "Refresh Available Slots"

Release Slot - Enter your reserved Slot ID

🔧 Smart Contract
View Functions (No gas):

slotCount() - Total slots

getSlot(slotId) - Slot details

getAvailableSlots() - Available slots

Transaction Functions (Gas required):

addSlot(label) - Add new slot

reserveSlot(slotId, duration) - Reserve slot

releaseSlot(slotId) - Release slot

🐛 Troubleshooting
Contract not detected: Run truffle migrate --reset

MetaMask issues: Check network configuration

Transaction failures: Ensure enough ETH for gas

