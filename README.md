# RETFound / SAE Research Website

A research presentation website for **Interpreting RETFound with Sparse Autoencoders**. It presents fixed reference metrics and illustrative visualizations; it does not run model inference or train an SAE.

## Run locally

Requires Node.js and npm. In the project root:

```powershell
cd client
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To run the optional Express API in a second terminal:

```powershell
cd server
npm install
npm start
```

The API listens on `http://localhost:5000`. MongoDB is optional; set `MONGODB_URI` in `server/.env` to connect one.

## Production build

```powershell
cd client
npm run build
```
