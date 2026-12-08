# SafeHaven - Where Security Meets Simplicity

SafeHaven is a mobile-first digital wallet demo. Users can register, log in, check balance, cash in, send money P2P, receive money, cash out, and view transaction history with accurate balances.

> Note: This is a front-end school project demo. No real backend, no real money. All data is simulated and stored in the browser's `localStorage`.

**Live Demo:** https://ofiangaprincess-spec.github.io/safehaven/

## Features
- Auth: Register, Log In, Log Out, Forgot Password (verified by PIN)
- Dashboard: Balance, Verified status, Wallet ID, handle, Recent Activity
- Cash In: BPI Bank (Free), Card (1% fee), 7-Eleven OTC (₱15 fee)
- P2P Send: Send to contacts by Wallet ID / Email / Handle, with Review + PIN confirmation
- Receive: QR placeholder, Wallet ID, handle, Copy Wallet ID / Copy Payment Link
- Cash Out: Withdraw to BPI / GCash, ₱15 fee, PIN confirmation, Pending status
- History: Search by name / ID, filter by All / Send / Receive / Cash In / Cash Out
- Receipt: Click any transaction to view full receipt
- Profile: Edit display name, mobile, handle

## Tech Stack
- HTML - `index.html` (app shell, modal)
- CSS - `homepage.css` (mobile-first, responsive to desktop)
- JavaScript - `homepage.js` (all wallet logic)
- Storage: Browser `localStorage` - simulates server persistence for demo
- No build step, no backend, no dependencies

## Project Structure
