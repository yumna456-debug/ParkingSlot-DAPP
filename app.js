// ParkingSlotReservation Contract ABI
const parkingSlotABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "label",
        "type": "string"
      }
    ],
    "name": "SlotAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "occupant",
        "type": "address"
      }
    ],
    "name": "SlotReleased",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "occupant",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "reservedUntil",
        "type": "uint256"
      }
    ],
    "name": "SlotReserved",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [],
    "name": "slotCount",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "slots",
    "outputs": [
      {
        "internalType": "bool",
        "name": "exists",
        "type": "bool"
      },
      {
        "internalType": "address",
        "name": "occupant",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "reservedUntil",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "label",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "label",
        "type": "string"
      }
    ],
    "name": "addSlot",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "durationSeconds",
        "type": "uint256"
      }
    ],
    "name": "reserveSlot",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      }
    ],
    "name": "releaseSlot",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      }
    ],
    "name": "getSlot",
    "outputs": [
      {
        "internalType": "address",
        "name": "occupant",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "reservedUntil",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "label",
        "type": "string"
      },
      {
        "internalType": "bool",
        "name": "isAvailable",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [],
    "name": "getAvailableSlots",
    "outputs": [
      {
        "internalType": "uint256[]",
        "name": "",
        "type": "uint256[]"
      }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  }
];

// Contract address (replace with your actual deployed contract address)
const contractAddress = '0xa63b3268865C86cE2F95F2E27B96Eea31a203517';

// Global variables
let provider;
let signer;
let contract;
let currentAccount;

// Initialize Ethers.js
async function initEthers() {
    try {
        // Check if MetaMask is installed
        if (typeof window.ethereum !== 'undefined') {
            provider = new ethers.providers.Web3Provider(window.ethereum);
            console.log("Ethers.js initialized with MetaMask");
            
            // Listen for account changes
            window.ethereum.on('accountsChanged', (accounts) => {
                if (accounts.length > 0) {
                    currentAccount = accounts[0];
                    updateUI();
                } else {
                    // User disconnected their wallet
                    currentAccount = null;
                    updateUI();
                }
            });
            
            // Listen for chain changes
            window.ethereum.on('chainChanged', (chainId) => {
                window.location.reload();
            });
            
            return true;
        } else {
            console.error("MetaMask not found");
            document.getElementById('networkStatus').innerHTML = 
                '<div class="error">❌ MetaMask not detected. Please install MetaMask.</div>';
            return false;
        }
    } catch (error) {
        console.error("Error initializing Ethers.js:", error);
        return false;
    }
}

// Connect to MetaMask
async function connectWallet() {
    try {
        // Request account access
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        
        // Get signer
        signer = provider.getSigner();
        currentAccount = await signer.getAddress();
        
        // Initialize contract
        contract = new ethers.Contract(contractAddress, parkingSlotABI, signer);
        
        // Update UI
        updateUI();
        
        document.getElementById('networkStatus').innerHTML = 
            '<div class="connected">✅ Connected to MetaMask</div>';
        
        console.log("Connected to:", currentAccount);
        return true;
    } catch (error) {
        console.error("Error connecting wallet:", error);
        document.getElementById('networkStatus').innerHTML = 
            '<div class="error">❌ Failed to connect: ' + error.message + '</div>';
        return false;
    }
}

// Update UI with contract info
async function updateUI() {
    try {
        // Update wallet address
        if (currentAccount) {
            const shortAddress = currentAccount.substring(0, 6) + '...' + currentAccount.substring(38);
            document.getElementById('walletAddress').textContent = '👛 ' + shortAddress;
        }
        
        // Update contract info if connected
        if (contract && currentAccount) {
            document.getElementById('contractAddressDisplay').textContent = contractAddress;
            
            // Get network info
            const network = await provider.getNetwork();
            document.getElementById('networkInfo').textContent = `Chain ID: ${network.chainId}`;
            
            // Get slot count
            try {
                const slotCount = await contract.slotCount();
                document.getElementById('totalSlots').textContent = slotCount.toString();
            } catch (error) {
                console.error("Error getting slot count:", error);
            }
        }
    } catch (error) {
        console.error("Error updating UI:", error);
    }
}

// Contract interaction functions
async function addSlot() {
    const label = document.getElementById('slotLabel').value.trim();
    const resultElement = document.getElementById('addSlotResult');
    
    if (!label) {
        resultElement.innerHTML = '<div class="error">❌ Please enter a slot label</div>';
        return;
    }
    
    if (!contract) {
        resultElement.innerHTML = '<div class="error">❌ Please connect wallet first</div>';
        return;
    }
    
    try {
        resultElement.innerHTML = '<div class="pending">⏳ Adding slot...</div>';
        
        const tx = await contract.addSlot(label);
        resultElement.innerHTML = '<div class="pending">⏳ Transaction sent. Waiting for confirmation...</div>';
        
        await tx.wait();
        resultElement.innerHTML = '<div class="success">✅ Slot added successfully!</div>';
        
        // Refresh slot count
        updateUI();
        
    } catch (error) {
        console.error("Error adding slot:", error);
        resultElement.innerHTML = '<div class="error">❌ Error: ' + error.message + '</div>';
    }
}

async function reserveSlot() {
    const slotId = document.getElementById('reserveSlotId').value;
    const duration = document.getElementById('reserveDuration').value;
    const resultElement = document.getElementById('reserveResult');
    
    if (!slotId || !duration) {
        resultElement.innerHTML = '<div class="error">❌ Please enter both slot ID and duration</div>';
        return;
    }
    
    if (!contract) {
        resultElement.innerHTML = '<div class="error">❌ Please connect wallet first</div>';
        return;
    }
    
    try {
        resultElement.innerHTML = '<div class="pending">⏳ Reserving slot...</div>';
        
        const tx = await contract.reserveSlot(slotId, duration);
        resultElement.innerHTML = '<div class="pending">⏳ Transaction sent. Waiting for confirmation...</div>';
        
        await tx.wait();
        resultElement.innerHTML = '<div class="success">✅ Slot reserved successfully!</div>';
        
    } catch (error) {
        console.error("Error reserving slot:", error);
        resultElement.innerHTML = '<div class="error">❌ Error: ' + error.message + '</div>';
    }
}

async function releaseSlot() {
    const slotId = document.getElementById('releaseSlotId').value;
    const resultElement = document.getElementById('releaseResult');
    
    if (!slotId) {
        resultElement.innerHTML = '<div class="error">❌ Please enter slot ID</div>';
        return;
    }
    
    if (!contract) {
        resultElement.innerHTML = '<div class="error">❌ Please connect wallet first</div>';
        return;
    }
    
    try {
        resultElement.innerHTML = '<div class="pending">⏳ Releasing slot...</div>';
        
        const tx = await contract.releaseSlot(slotId);
        resultElement.innerHTML = '<div class="pending">⏳ Transaction sent. Waiting for confirmation...</div>';
        
        await tx.wait();
        resultElement.innerHTML = '<div class="success">✅ Slot released successfully!</div>';
        
    } catch (error) {
        console.error("Error releasing slot:", error);
        resultElement.innerHTML = '<div class="error">❌ Error: ' + error.message + '</div>';
    }
}

async function viewAvailableSlots() {
    const slotsListElement = document.getElementById('slotsList');
    
    if (!contract) {
        slotsListElement.innerHTML = '<div class="error">❌ Please connect wallet first</div>';
        return;
    }
    
    try {
        slotsListElement.innerHTML = '<div class="pending">⏳ Loading available slots...</div>';
        
        const availableSlots = await contract.getAvailableSlots();
        
        if (availableSlots.length === 0) {
            slotsListElement.innerHTML = '<div class="slot-item">No available slots found</div>';
            return;
        }
        
        let slotsHTML = '';
        for (const slotId of availableSlots) {
            const slotIdNum = parseInt(slotId);
            const slotInfo = await contract.getSlot(slotIdNum);
            
            slotsHTML += `
                <div class="slot-item">
                    <strong>Slot #${slotIdNum}</strong> - ${slotInfo.label}<br>
                    <small>Occupant: ${slotInfo.occupant === '0x0000000000000000000000000000000000000000' ? 'None' : slotInfo.occupant}</small><br>
                    <small>Available: ${slotInfo.isAvailable ? 'Yes' : 'No'}</small>
                </div>
            `;
        }
        
        slotsListElement.innerHTML = slotsHTML;
        
    } catch (error) {
        console.error("Error viewing slots:", error);
        slotsListElement.innerHTML = '<div class="error">❌ Error: ' + error.message + '</div>';
    }
}

async function checkSlotStatus() {
    const slotId = document.getElementById('checkSlotId').value;
    const slotStatusElement = document.getElementById('slotStatus');
    
    if (!slotId) {
        slotStatusElement.innerHTML = '<div class="error">❌ Please enter slot ID</div>';
        return;
    }
    
    if (!contract) {
        slotStatusElement.innerHTML = '<div class="error">❌ Please connect wallet first</div>';
        return;
    }
    
    try {
        slotStatusElement.innerHTML = '<div class="pending">⏳ Checking slot status...</div>';
        
        const slotInfo = await contract.getSlot(slotId);
        const slotDetails = await contract.slots(slotId);
        
        const currentTime = Math.floor(Date.now() / 1000);
        const reservedUntil = parseInt(slotInfo.reservedUntil);
        const isCurrentlyAvailable = reservedUntil <= currentTime;
        
        slotStatusElement.innerHTML = `
            <div class="slot-item ${isCurrentlyAvailable ? '' : 'occupied'}">
                <strong>Slot #${slotId} - ${slotInfo.label}</strong><br>
                <strong>Occupant:</strong> ${slotInfo.occupant === '0x0000000000000000000000000000000000000000' ? 'None' : slotInfo.occupant}<br>
                <strong>Reserved Until:</strong> ${new Date(reservedUntil * 1000).toLocaleString()}<br>
                <strong>Currently Available:</strong> ${isCurrentlyAvailable ? 'Yes ✅' : 'No ❌'}<br>
                <strong>Contract Available:</strong> ${slotInfo.isAvailable ? 'Yes ✅' : 'No ❌'}<br>
                <strong>Slot Exists:</strong> ${slotDetails.exists ? 'Yes ✅' : 'No ❌'}
            </div>
        `;
        
    } catch (error) {
        console.error("Error checking slot:", error);
        slotStatusElement.innerHTML = '<div class="error">❌ Error: ' + error.message + '</div>';
    }
}

// Event listeners setup
function setupEventListeners() {
    document.getElementById('connectButton').addEventListener('click', connectWallet);
    document.getElementById('addSlotBtn').addEventListener('click', addSlot);
    document.getElementById('reserveBtn').addEventListener('click', reserveSlot);
    document.getElementById('releaseSlotBtn').addEventListener('click', releaseSlot);
    document.getElementById('viewSlotsBtn').addEventListener('click', viewAvailableSlots);
    document.getElementById('checkSlotBtn').addEventListener('click', checkSlotStatus);
}

// Initialize application
async function initApp() {
    console.log("Initializing Parking dApp...");
    
    // Initialize Ethers.js
    const ethersInitialized = await initEthers();
    if (!ethersInitialized) {
        return;
    }
    
    // Setup event listeners
    setupEventListeners();
    
    // Check if already connected
    try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
            // Already connected, initialize contract
            await connectWallet();
        }
    } catch (error) {
        console.error("Error checking existing connection:", error);
    }
    
    console.log("Parking dApp initialized successfully!");
}

// Start the application when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Export for use in other modules (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        parkingSlotABI,
        initEthers,
        connectWallet,
        addSlot,
        reserveSlot,
        releaseSlot,
        viewAvailableSlots,
        checkSlotStatus
    };
}