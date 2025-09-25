# Alpha Vantage Dashboard

Simple React + Vite + TypeScript demo.

What it does:
- Simulated login (no backend)
- Protected `/dashboard`
- Fetch intraday OHLCV from Alpha Vantage and show the latest 50 rows

Quick start:
1) Install deps
```
npm install
```
2) Add your API key to `.env`
```
VITE_ALPHA_VANTAGE_KEY=your_key
```
3) Run dev server
```
npm run dev
```
4) Open and use
- Open http://localhost:5173/login
- Enter any email, then go to `/dashboard`
- Change symbol (e.g., SMCI, MSFT, AAPL)

Tech:
- React Router, Redux Toolkit + RTK Query + redux-persist, MUI

