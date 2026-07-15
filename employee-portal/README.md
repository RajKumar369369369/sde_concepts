# Employee Portal

This workspace is intentionally kept minimal for learning.

## Project structure

- frontend/: React + TypeScript client app
- backend/: Node.js + Express + TypeScript API server

## Install commands

### Frontend
```bash
cd employee-portal/frontend
npm create vite@latest . -- --template react-ts
npm install
```

### Backend
```bash
cd employee-portal/backend
npm init -y #what it will do
npm install express cors dotenv 
npm install -D typescript @types/node @types/express ts-node nodemon
# "Invoke-RestMethod http://localhost:5000/hello" for cleaner responses
# npm run build
# node dist/index.js for running server
# npm create vite@latest . -- --template react-ts whats this?
# Set-Location 'D:\nexsus_workspace\mono_repo\employee-portal\frontend'; npm create vite@latest . -- --template react-ts; npm install Need to install the following packages: create-vite@9.1.
```
