# Themis

This project is built using a Next.js frontend, a FastAPI backend, and Hardhat for Ethereum smart contracts. The application requires three independent processes to run simultaneously.

## Prerequisites
- Node.js (v18 or higher recommended)
- Python (v3.9 or higher recommended)
- `npm`

---

## Running the Application

To start the application locally, follow these four steps:

### 1. Start the Hardhat Local Node
The backend relies on a local local blockchain network via Hardhat.
```bash
# Terminal 1
cd backend
npm install
npx hardhat node
```

### 2. Deploy Smart Contracts
Once the node is running, open a **new terminal** to deploy your contracts to the local network:
```bash
# Terminal 2
cd backend
npx hardhat run scripts/deploy.ts --network localhost
```

### 3. Start the FastAPI Backend
The backend utilizes Python and requires a virtual environment to manage dependencies.
```bash
# Terminal 3
cd backend

# Create a virtual environment (only needed the first time)
python -m venv .venv

# Activate the virtual environment
# On Windows:
.venv\Scripts\activate
# On Mac/Linux:
# source .venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Run the backend server
uvicorn app:app --reload
```
The FastAPI backend logic (Swagger UI) is available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

### 4. Start the Next.js Frontend
The frontend interface is a React application built with Next.js.
```bash
# Terminal 4
cd frontend
npm install
npm run dev
```

The frontend application will be running at [http://localhost:3000](http://localhost:3000).
