# SafeHaven - Where Security Meets Simplicity

SafeHaven is a mobile-first digital wallet demo. Users can register, log in, check balance, cash in, send money P2P, receive money, cash out, and view transaction history with accurate balances.

Note: This is a front-end school project demo. No real backend, no real money. All data is simulated and stored in the browser's localStorage.


Live Demo: https://ofiangaprincess-spec.github.io/safehaven/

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
- HTML - index.html (app shell, modal)
- CSS - homepage.css (mobile-first, responsive to desktop)
- JavaScript - homepage.js (all wallet logic)
- Storage: Browser localStorage - simulates server persistence for demo
- No build step, no backend, no dependencies

## Project Structure
safehaven/
├── index.html
├── homepage.css
├── homepage.js
├── logo.png
└── README.md
## Data Schema (localStorage)

**User Object:**
- name, email, password, pin, mobile, handle
- walletId (e.g. SH-123456), balance (in cents), verified

**Transaction Object:**
- id (e.g. TXN-001), type (Send / Receive / Cash In / Cash Out)
- from, amount (in cents), fee (in cents), status (Completed / Pending), date

**Storage Key:** `safehaven_db` in localStorage
## Setup - How To Run

### Option 1: Live Demo
1. Open: https://ofiangaprincess-spec.github.io/safehaven/
2. Use a test account below.
3. Hard refresh if you see old code: Ctrl + Shift + R

### Option 2: Run Locally
1. Clone:
   ```bash
   git clone https://github.com/ofiangaprincess-spec/safehaven.git
``` cd safehaven
## Test Accounts

Email: demo@safehaven.ph
Password: 123456
PIN: 1234
## Test Flows (Use demo@safehaven.ph / 123456 / PIN 1234)
1. Cash In - Log in > Cash In > ₱500 via BPI Bank (Free) > Check balance +₱500
2. Send - Send > Send ₱100 to Maria Santos > Review > PIN 1234 > Check balance -₱100
3. Receive - History > Check +₱1,500 from Maria Santos
4. Cash Out - Cash Out > ₱100 to GCash > PIN 1234 > Status: Pending
5. History Filter - History > Try Filter: Type (Cash Out), Status (Pending), Date (Today)
6. Receipt - Click any transaction > View full receipt
7. Profile - Edit display name / handle
