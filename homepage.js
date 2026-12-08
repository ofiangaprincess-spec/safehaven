window.alert = function(){}; if(location.search.includes('reset=1')){ localStorage.removeItem('safehaven_db'); localStorage.removeItem('safehaven_session'); location.replace(location.pathname); } const fmt = n => '₱' + (n/100).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}); const uid = () => 'SH' + Date.now().toString().slice(-8) + Math.floor(Math.random()*90+10); let DB = null; try{ DB = JSON.parse(localStorage.getItem('safehaven_db')||'null'); }catch(e){ DB = null; } if(!DB || !DB.users){ DB={users:[{id:'SH1001',name:'Demo User',email:'demo@safehaven.ph',pass:'123456',handle:'@demo',mobile:'0917-123-4567',pin:'1234',verified:true,balance:1250000}], contacts:[{id:'SH2002',name:'Maria Santos',handle:'@maria',email:'maria@gmail.com'},{id:'SH2003',name:'Juan Dela Cruz',handle:'@juan',email:'juan@gmail.com'},{id:'SH2004',name:'Ana Reyes',handle:'@ana',email:'ana@gmail.com'}], txs:[{id:'SH-TX-88421',type:'Receive',from:'Maria Santos',amount:150000,fee:0,date:new Date().toISOString(),status:'Completed'},{id:'SH-TX-88420',type:'Cash In',from:'BPI Bank',amount:500000,fee:0,date:new Date(Date.now()-86400000).toISOString(),status:'Completed'},{id:'SH-TX-88419',type:'Send',from:'Juan Dela Cruz',amount:-25000,fee:500,date:new Date(Date.now()-172800000).toISOString(),status:'Completed'},{id:'SH-TX-88418',type:'Cash Out',from:'GCash / Bank',amount:-100000,fee:1500,date:new Date(Date.now()-259200000).toISOString(),status:'Pending'}]}; localStorage.setItem('safehaven_db',JSON.stringify(DB)); } let current = null; try{ current = JSON.parse(localStorage.getItem('safehaven_session')||'null'); }catch(e){ current = null; } let view='home', filterType='All', searchQ='';

let loginAttempts = 0;
let lockedAccounts = JSON.parse(localStorage.getItem('lockedAccounts') || '{}');
function save(){localStorage.setItem('safehaven_db',JSON.stringify(DB)); localStorage.setItem('safehaven_session',JSON.stringify(current));} function getUser(){return DB.users.find(u=>u.id===current?.id)} 
function addTx(type,from,amount,fee,status='Completed'){DB.txs.unshift({id:'SH-TX-'+Math.floor(10000+Math.random()*89999),type,from,amount,fee,date:new Date().toISOString(),status}); save();} 
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))} 
function showErr(id,msg){let e=document.getElementById(id); if(e) e.textContent=msg||'';} 
function openModal(html){document.getElementById('sheet').innerHTML=html; document.getElementById('modal').classList.add('open')}
function closeModal(){document.getElementById('modal').classList.remove('open')} const _modal = document.getElementById('modal'); if(_modal){ _modal.addEventListener('click',e=>{if(e.target.id==='modal') closeModal()}); }
function render(){ const app=document.getElementById('app'); if(!current){ app.innerHTML=authHTML(); return; } const u=getUser(); if(!u){ current=null; save(); app.innerHTML=authHTML(); return; } let main=''; if(view==='home') main=homeHTML(u); if(view==='history') main=historyHTML(u); if(view==='profile') main=profileHTML(u); if(view==='receive') main=receiveHTML(u); app.innerHTML=` <div class="top"><div style="display:flex;gap:10px;align-items:center"><div class="logo"><img src="logo.png" onerror="this.style.display='none';this.parentNode.textContent='SH'"></div><div><b style="font-size:17px">SafeHaven</b><div style="font-size:11px;color:#64748b">Where Security Meets Simplicity</div></div></div><div class="avatar" onclick="view='profile';render()" aria-label="Profile">${esc(u.name[0])}</div></div> ${main} <div class="bottom"> <button class="navbtn ${view==='home'?'active':''}" onclick="view='home';render()"><i>🏠</i>Home</button> <button class="navbtn ${view==='history'?'active':''}" onclick="view='history';render()"><i>🧾</i>History</button> <button class="navbtn ${view==='receive'?'active':''}" onclick="view='receive';render()"><i>📥</i>Receive</button> <button class="navbtn ${view==='profile'?'active':''}" onclick="view='profile';render()"><i>👤</i>Profile</button> </div>`; } 
function authHTML(){return `<div class="auth" style="background:transparent !important;box-shadow:none !important;border:none !important;padding:0 !important"><img id="loginLogo" src="logo.png"" onerror="this.style.display='none'" style="width:100%;height:350px;object-fit:cover;display:block;border:none;box-shadow:none;border-radius:0"><div style="padding:16px;background:transparent;box-shadow:none;border:none"><label>Email</label><input id="email" placeholder="Enter your email" value=""><label>Password</label><input id="pass" type="password" placeholder="Enter your password" value=""><div class="error" id="authErr"></div><button class="btn" onclick="doLogin()">Log In</button><button class="btn btn-ghost" onclick="showRegister()">Create Account</button><button class="btn btn-ghost" onclick="resetPass()" style="margin-top:8px">Forgot Password</button></div></div>`}
function resetPass(){ let e=document.getElementById('email').value.trim().toLowerCase(); let u=DB.users.find(x=>x.email.toLowerCase().trim()===e); if(!u){ showErr('authErr','That email does not exist! Please register first!'); return; } u.pass='123456'; save(); showErr('authErr','Your password has been restored!'); document.getElementById('pass').value='123456'; } 
function showRegister(){document.getElementById('app').innerHTML=`<div class="auth"><h1>Create Account</h1><p>Join SafeHaven in seconds</p><div style="text-align:left"><label>Full Name</label><input id="rname" placeholder="Juan Dela Cruz"><label>Email</label><input id="remail" placeholder="you@email.com"><label>Handle</label><input id="rhandle" placeholder="@juan"><label>Password</label><input id="rpass" type="password" placeholder="6+ characters"><label>4-digit PIN</label><input id="rpin" placeholder="1234" maxlength="4" inputmode="numeric"><div class="error" id="authErr"></div><button class="btn" onclick="doRegister()">Register & Log In</button><button class="btn btn-ghost" onclick="render()">Back to Login</button></div></div>`}

function doLogin(){
  let e=document.getElementById('email').value.trim().toLowerCase(), p=document.getElementById('pass').value.trim();
  let now = Date.now();
  let unlockTime = lockedAccounts[e] || 0;
  if(now < unlockTime){
    let left = Math.ceil((unlockTime - now)/1000);
    showErr('authErr','Your account is still locked! Please wait ' + left + ' seconds and try again!');
    return;
  }
  let u=DB.users.find(x=>x.email.toLowerCase().trim()===e && String(x.pass).trim()===p);
  if(!u){
    loginAttempts++;
    if(loginAttempts >= 3){
      lockedAccounts[e] = Date.now() + 30000;
      localStorage.setItem('lockedAccounts', JSON.stringify(lockedAccounts));
      loginAttempts = 0;
      showErr('authErr','You entered the wrong password 3 times! Your account is locked for 30 seconds! Please try again after 30 seconds!');
    } else {
      showErr('authErr',"That email doesn't exist! Please register first!");
    }
    return;
  }
  loginAttempts = 0;
  delete lockedAccounts[e];
  localStorage.setItem('lockedAccounts', JSON.stringify(lockedAccounts));

  let logo = document.getElementById('loginLogo');
  if(logo){
    logo.style.cssText = 'width:100%;height:350px;object-fit:cover;display:block;border:none;outline:none;box-shadow:none;filter:drop-shadow(0 0 12px #a855f7) drop-shadow(0 0 35px #3b82f6);animation:logoFlickerDramatic 2.8s ease-in-out infinite';
    let st = document.createElement('style');
    st.textContent = '@keyframes logoFlickerDramatic{0%{opacity:1;filter:drop-shadow(0 0 12px #a855f7) drop-shadow(0 0 35px #3b82f6)}15%{opacity:1;filter:drop-shadow(0 0 18px #a855f7) drop-shadow(0 0 50px #3b82f6)}25%{opacity:0.35;filter:drop-shadow(0 0 3px #a855f7) drop-shadow(0 0 8px #3b82f6)}35%{opacity:1;filter:drop-shadow(0 0 20px #a855f7) drop-shadow(0 0 55px #3b82f6)}45%{opacity:0.6;filter:drop-shadow(0 0 6px #a855f7) drop-shadow(0 0 15px #3b82f6)}55%{opacity:1;filter:drop-shadow(0 0 22px #a855f7) drop-shadow(0 0 65px #3b82f6)}68%{opacity:0.25;filter:drop-shadow(0 0 2px #a855f7) drop-shadow(0 0 6px #3b82f6)}78%{opacity:1;filter:drop-shadow(0 0 25px #a855f7) drop-shadow(0 0 70px #3b82f6)}88%{opacity:0.75;filter:drop-shadow(0 0 10px #a855f7) drop-shadow(0 0 25px #3b82f6)}100%{opacity:1;filter:drop-shadow(0 0 12px #a855f7) drop-shadow(0 0 35px #3b82f6)}}';
    document.head.appendChild(st);
  }
  document.body.classList.add('login-done');

  current={id:u.id}; save(); view='home';
  setTimeout(() => { render(); document.body.classList.remove('login-done'); }, 1500);
}
function doRegister(){let n=document.getElementById('rname').value.trim(), e=document.getElementById('remail').value.trim().toLowerCase(), h=document.getElementById('rhandle').value.trim(), p=document.getElementById('rpass').value.trim(), pin=document.getElementById('rpin').value.trim(); if(!n||!e||!p||p.length<6){showErr('authErr','Please fill name, valid email and 6+ char password.');return;} if(!/^\d{4,6}$/.test(pin)){showErr('authErr','PIN must be 4-6 digits.');return;} if(DB.users.find(x=>x.email.toLowerCase().trim()===e)){ showErr('authErr','You already have an account. Please log in instead. Your email: '+e); return; }let u={id:uid(),name:n,email:e,handle:h||'@'+n.split(' ')[0].toLowerCase(),mobile:'',pin,verified:false,balance:0}; DB.users.push(u); DB.txs.unshift({id:'SH-TX-WELCOME',type:'Receive',from:'SafeHaven Welcome',amount:0,fee:0,date:new Date().toISOString(),status:'Completed'}); current={id:u.id}; save(); view='home'; render(); } function homeHTML(u){let recent=DB.txs.slice(0,4); return `<div class="balance-card"><small>Available Balance • ${u.verified?'✅ Verified':'⚠️ Unverified'}</small><div class="balance">${fmt(u.balance)}</div><span class="wallet-id">Wallet ID: ${u.id} • ${u.handle}</span></div><div class="quick"><button class="qbtn" onclick="openSend()"><span>💸</span><b>Send</b></button><button class="qbtn" onclick="openCashIn()"><span>💰</span><b>Cash In</b></button><button class="qbtn" onclick="openCashOut()"><span>🏧</span><b>Cash Out</b></button><button class="qbtn" onclick="view='receive';render()"><span>📥</span><b>Receive</b></button></div><div class="section"><div class="sec-title"><h3>Recent Activity</h3><button class="link" onclick="view='history';render()">See All →</button></div>${recent.length?recent.map(txHTML).join(''):'<p style="color:#64748b;padding:14px 0">No transactions yet. Cash in to get started.</p>'}</div>`} function txHTML(t){let ic=t.type==='Send'?'💸':t.type==='Receive'?'📥':t.type==='Cash In'?'💰':'🏧'; let sign=t.amount>=0?'+':'-'; return `<div class="tx" onclick="openReceipt('${t.id}')"><div class="tx-left"><div class="tx-ic">${ic}</div><div><b>${t.type} • ${esc(t.from)}</b><small>${new Date(t.date).toLocaleString()}</small></div></div><div style="text-align:right"><div class="amt ${t.amount>=0?'pos':'neg'}">${sign}${fmt(Math.abs(t.amount))}</div><span class="badge ${t.status==='Pending'?'pend':t.status==='Failed'?'fail':''}">${t.status}</span></div></div>`} function historyHTML(u){let list=DB.txs.filter(t=>(filterType==='All'||t.type===filterType)&&(t.from.toLowerCase().includes(searchQ.toLowerCase())||t.id.toLowerCase().includes(searchQ.toLowerCase()))); return `<div class="section"><h2 style="margin:12px 0 4px">Transaction History</h2><input placeholder="🔍 Search by name, ID..." value="${esc(searchQ)}" oninput="searchQ=this.value;render()"><div class="filterbar">${['All','Send','Receive','Cash In','Cash Out'].map(f=>`<button class="${filterType===f?'active':''}" onclick="filterType='${f}';render()">${f}</button>`).join('')}</div>${list.length?list.map(txHTML).join(''):'<div style="text-align:center;padding:30px;color:#64748b">No transactions found.<br>Try another filter.</div>'}</div>`} 
function profileHTML(u){return `<div class="card"><div style="display:flex;gap:12px;align-items:center"><div class="avatar" style="width:56px;height:56px;font-size:22px">${esc(u.name[0])}</div><div><b style="font-size:18px">${esc(u.name)}</b><div style="color:#64748b;font-size:13px">${u.handle} • ${u.id}</div><span class="badge">${u.verified?'Verified':'Unverified'}</span></div></div><label>Display Name</label><input id="pname" value="${esc(u.name)}"><label>Mobile / Contact</label><input id="pmobile" value="${esc(u.mobile)}" placeholder="0917-xxx-xxxx"><label>Handle</label><input id="phandle" value="${esc(u.handle)}"><button class="btn" onclick="saveProfile()">Save Profile</button><button class="btn btn-ghost" onclick="logout()">Log Out</button></div>`} function saveProfile(){let u=getUser(); u.name=document.getElementById('pname').value.trim()||u.name; u.mobile=document.getElementById('pmobile').value.trim(); u.handle=document.getElementById('phandle').value.trim()||u.handle; save(); alert('Profile saved!'); render();} function logout(){ save(); current = null; localStorage.setItem('safehaven_session', JSON.stringify(null)); location.reload(); } function receiveHTML(u){return `<div class="card" style="text-align:center"><h2>Receive Money</h2><p style="color:#64748b;font-size:14px">Share this QR or Wallet ID</p><div class="qr">📷 QR CODE<br><b>${u.id}</b><br>${u.handle}<br><small>Scan to send to ${esc(u.name)}</small></div><b>${u.handle}</b><div style="color:#64748b">${u.id} • ${esc(u.name)}</div><button class="btn" onclick="navigator.clipboard?.writeText('${u.id}');alert('Wallet ID copied!')">Copy Wallet ID</button><button class="btn btn-ghost" onclick="navigator.clipboard?.writeText('Send to ${u.handle} (${u.id}) via SafeHaven');alert('Payment link copied!')">Copy Payment Link</button></div>`} function openSend(){openModal(`<h2>Send Money</h2><label>Recipient (Wallet ID / Email / Handle)</label><input id="rcpt" placeholder="Search @maria, SH2002, maria@gmail.com" oninput="searchRcpt(this.value)"><div id="rcptList"></div><label>Amount (PHP)</label><input id="amt" type="number" inputmode="decimal" placeholder="0.00"><div style="margin-top:8px">${[100,500,1000].map(v=>`<span class="chip" onclick="document.getElementById('amt').value=${v}">₱${v}</span>`).join('')}</div><label>Note (optional)</label><input id="note" placeholder="For lunch..."><div class="error" id="sendErr"></div><button class="btn" id="sendBtn" onclick="reviewSend()">Review Transfer →</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`); searchRcpt('');} function searchRcpt(q){let list=DB.contacts.filter(c=>(c.name+c.handle+c.email+c.id).toLowerCase().includes((q||'').toLowerCase())); document.getElementById('rcptList').innerHTML=list.map(c=>`<div style="padding:11px;border:1px solid #e2e8f0;border-radius:12px;margin-top:8px;cursor:pointer" onclick="document.getElementById('rcpt').value='${c.id}';document.getElementById('rcptList').innerHTML=''"><b>${c.name}</b> <span style="color:#64748b">${c.handle} • ${c.id}</span></div>`).join('')||'<div style="color:#ef4444;font-size:13px;margin-top:8px">No recipient found. Try @maria, @juan, @ana</div>';} function reviewSend(){let u=getUser(); let rc=document.getElementById('rcpt').value.trim(); let amt=parseFloat(document.getElementById('amt').value); let contact=DB.contacts.find(c=>c.id===rc||c.handle===rc||c.email===rc); if(!contact){showErr('sendErr','Recipient not found.');return;} if(!amt||isNaN(amt)||amt<=0){showErr('sendErr','Enter a positive amount.');return;} if(amt>50000){showErr('sendErr','Exceeds per-transaction limit ₱50,000.');return;} let cents=Math.round(amt*100); let fee= amt<1000?500:1000; if(cents+fee>u.balance){showErr('sendErr','Insufficient balance. Available: '+fmt(u.balance));return;} openModal(`<h2>Review Transfer</h2><div class="row"><span>To</span><b>${contact.name} (${contact.handle})</b></div><div class="row"><span>Amount</span><b>${fmt(cents)}</b></div><div class="row"><span>Fee</span><b>${fmt(fee)}</b></div><div class="row"><span>Total</span><b>${fmt(cents+fee)}</b></div><label>Enter Transaction PIN (Demo: 1234)</label><input id="pin" type="password" maxlength="6" inputmode="numeric" placeholder="••••"><div class="error" id="sendErr"></div><button class="btn" id="confirmBtn" onclick="confirmSend('${contact.id}','${contact.name}',${cents},${fee})">Confirm & Send</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`);}

function confirmSend() {
 let amountEl =window.pendingAmount= Number document.getElementById("sendAmount").value;
let amount = amountEl ? Number(amountEl.value) : Number(window.pendingAmount || 0);
let sendBtn = document.getElementById("confirmSendBtn");
let errorEl = document.getElementById("sendError");

  if (!amount || isNaN(amount) || amount <= 0) {
    if (errorEl) errorEl.textContent = "Please enter a valid amount. Amount must be greater than 0.";
    if (errorEl) errorEl.style.display = "block";
    return;
  }

  if (amount > balance) {
    if (errorEl) errorEl.textContent = "Insufficient balance. You don't have enough funds.";
    if (errorEl) errorEl.style.display = "block";
    return;
  }

  if (errorEl) errorEl.style.display = "none";

  if (sendBtn) {
    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
  }

  balance -= amount;

  if (typeof saveData === "function") saveData();
  if (typeof renderApp === "function") renderApp();
  if (typeof closeModal === "function") closeModal();

  if (sendBtn) {
    sendBtn.disabled = false;
    sendBtn.textContent = "Confirm Send";
  }
}
function openCashIn(){openModal(`<h2>Cash In / Top-Up</h2><label>Channel</label><select id="ciCh"><option>BPI Bank Transfer - Free</option><option>Card - 1% fee</option><option>7-Eleven OTC - ₱15 fee</option></select><label>Amount</label><input id="ciAmt" type="number" placeholder="500"><div class="error" id="ciErr"></div><button class="btn" onclick="doCashIn()">Cash In</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`)} 
function cashIn() {
  let amount = Number(document.getElementById("cashInAmount").value);
  let cashInBtn = document.getElementById("cashInBtn");
  let errorEl = document.getElementById("cashInError");

  if (!amount || isNaN(amount) || amount <= 0) {
    if (errorEl) errorEl.textContent = "Please enter a valid amount. Amount must be greater than 0.";
    if (errorEl) errorEl.style.display = "block";
    return;
  }

  if (errorEl) errorEl.style.display = "none";

  cashInBtn.disabled = true;
  cashInBtn.textContent = "Processing...";

  setTimeout(() => {
    cashInBtn.disabled = false;
    cashInBtn.textContent = "Cash In";
  }, 1000);
}
function openCashOut(){openModal(`<h2>Cash Out</h2><label>Withdraw To</label><select id="coCh"><option>BPI Bank</option><option>GCash</option></select><label>Amount</label><input id="coAmt" type="number" placeholder="500"><div class="error" id="coErr"></div><button class="btn" onclick="reviewCashOut()">Review Withdrawal</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`)} function reviewCashOut(){let u=getUser(); let amt=parseFloat(document.getElementById('coAmt').value); let ch=document.getElementById('coCh').value; if(!amt||amt<=0){showErr('coErr','Enter positive amount.');return;} let cents=Math.round(amt*100); let fee=1500; if(cents+fee>u.balance){showErr('coErr','Insufficient balance.');return;} openModal(`<h2>Confirm Cash Out</h2><div class="row"><span>To</span><b>${ch}</b></div><div class="row"><span>Amount</span><b>${fmt(cents)}</b></div><div class="row"><span>Fee</span><b>${fmt(fee)}</b></div><div class="row"><span>Total Debit</span><b>${fmt(cents+fee)}</b></div><label>PIN</label><input id="pin2" type="password" placeholder="••••"><div class="error" id="coErr"></div><button class="btn" onclick="doCashOut(${cents},${fee},'${ch}')">Confirm Cash Out</button>`)}
function cashOut() {
  let amount = Number(document.getElementById("cashOutAmount").value);
  let cashOutBtn = document.getElementById("cashOutBtn");
  let errorEl = document.getElementById("cashOutError");

  if (!amount || isNaN(amount) || amount <= 0) {
    if (errorEl) errorEl.textContent = "Please enter a valid amount. Amount must be greater than 0.";
    if (errorEl) errorEl.style.display = "block";
    return;
  }

  if (amount > balance) {
    if (errorEl) errorEl.textContent = "Insufficient balance. You don't have enough funds.";
    if (errorEl) errorEl.style.display = "block";
    return;
  }

  if (errorEl) errorEl.style.display = "none";

  cashOutBtn.disabled = true;
  cashOutBtn.textContent = "Processing...";

  setTimeout(() => {
    cashOutBtn.disabled = false;
    cashOutBtn.textContent = "Cash Out";
  }, 1000);
}function openReceipt(id){let t=DB.txs.find(x=>x.id===id); if(!t) return; openModal(`<h2>🧾 Receipt</h2><div class="row"><span>Reference ID</span><b>${t.id}</b></div><div class="row"><span>Type</span><b>${t.type}</b></div><div class="row"><span>Counterparty</span><b>${esc(t.from)}</b></div><div class="row"><span>Date</span><b>${new Date(t.date).toLocaleString()}</b></div><div class="row"><span>Amount</span><b>${fmt(Math.abs(t.amount))}</b></div><div class="row"><span>Fee</span><b>${fmt(t.fee)}</b></div><div class="row"><span>Net</span><b>${fmt(Math.abs(t.amount)-t.fee)}</b></div><div class="row"><span>Status</span><span class="badge">${t.status}</span></div><button class="btn" onclick="closeModal()">Done</button><button class="btn btn-ghost" onclick="alert('Receipt downloaded (simulated)')">Download Receipt</button>`)} render(); const snowWrap = document.getElementById('snowWrap'); if(snowWrap){ const snowChars = ['❄','❅','❆','•','*']; for(let i=0;i<60;i++){ const s = document.createElement('span'); s.className = 'snowflake'; s.textContent = snowChars[Math.floor(Math.random()*snowChars.length)]; s.style.left = Math.random()*100 + 'vw'; s.style.fontSize = (10 + Math.random()*16) + 'px'; s.style.animationDuration = (4 + Math.random()*6) + 's'; s.style.animationDelay = (Math.random()*5) + 's'; s.style.opacity = (0.6 + Math.random()*0.4); snowWrap.appendChild(s); } }


function moneyShower(){
  let box = document.createElement('div');
  box.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;overflow:hidden;z-index:999999';
  document.body.appendChild(box);
  for(let i=0;i<70;i++){
    let s = document.createElement('div');
    s.textContent = ['💸','💵','💰'][i % 3];
    s.style.cssText = 'position:absolute;top:-60px;left:' + (Math.random()*100) + '%;font-size:30px;animation:moneyFall 3s linear ' + (Math.random()*1) + 's forwards';
    box.appendChild(s);
  }
  let st = document.createElement('style');
  st.textContent = '@keyframes moneyFall{to{transform:translateY(110vh) rotate(360deg)}}';
  document.head.appendChild(st);
  setTimeout(()=>{ box.remove(); }, 6000);
}
let readyToShower = false;
document.addEventListener('click', function(e){
  let btn = e.target.closest('button, a');
  if(!btn) return;
  let txt = btn.textContent.trim().toLowerCase();
  console.log("PININDOT MO:", txt);
  if(txt.length > 30) return;

  if(txt === 'send' || txt === 'send money'){
    readyToShower = true;
    console.log("READY NA BES!");
    return;
  }

  if(txt.includes('confirm') && txt.includes('send')){
    console.log("CONFIRM NA BES! ready =", readyToShower);
    if(readyToShower){
      readyToShower = false;
      moneyShower();
    }
    return;
  }
});
document.addEventListener('click', function(e){
  let btn = e.target.closest('button');
  if(!btn) return;
  let t = btn.textContent.toLowerCase();
  if(t.includes('confirm') && t.includes('send')){
    alert('GUMANA BES! NAPINDOT MO BES!');
    moneyShower();
  }
});
