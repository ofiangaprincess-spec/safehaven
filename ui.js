function openModal(html){document.getElementById('sheet').innerHTML=html; document.getElementById('modal').classList.add('open')}
function closeModal(){document.getElementById('modal').classList.remove('open')}
const _modal = document.getElementById('modal');
if(_modal){ _modal.addEventListener('click',e=>{if(e.target.id==='modal') closeModal()}); }

// MASK - HINDI PAKITA FULL NAME, NUMBER, BALANCE
var showBalance = false;
var showName = false;
var showMobile = false;
function maskName(name){
  if(!name) return '';
  if(showName) return name;
  var parts = name.split(' ');
  if(parts.length < 2) return parts[0] + ' ***';
  return parts[0] + ' ' + parts[1][0] + '***';
}
function maskMobile(mob){
  if(showMobile) return mob || 'Not set';
  if(!mob) return '****';
  return mob.slice(0,4) + '***' + mob.slice(-4);
}
function maskBalance(bal){
  if(showBalance) return fmt(bal);
  return '₱ ••••••';
}
function toggleBalance(){ showBalance = !showBalance; render(); }
function toggleName(){ showName = !showName; render(); }
function toggleMobile(){ showMobile = !showMobile; render(); }

function render(){
  var pmlo = document.querySelector('.logo-wrap');
  if(pmlo) pmlo.style.display = 'flex';
  const app=document.getElementById('app');
  if(!current){ app.innerHTML=authHTML(); return; }
  const u=getUser();
  if(!u){ current=null; save(); app.innerHTML=authHTML(); return; }
  let main='';
  if(view==='home') main=homeHTML(u);
  if(view==='history') main=historyHTML(u);
  if(view==='profile') main=profileHTML(u);
  if(view==='receive') main=receiveHTML(u);
  app.innerHTML=`
  <div class="top"><div style="display:flex;gap:10px;align-items:center"><div class="logo"><img src="logo.png" onerror="this.style.display='none';this.parentNode.textContent='SH'"></div><div><b style="font-size:17px">SafeHaven</b><div style="font-size:11px;color:#64748b">Where Security Meets Simplicity</div></div></div><div class="avatar" onclick="view='profile';render()" aria-label="Profile">${esc(u.name[0])}</div></div>
  ${main}
  <div class="bottom">
    <button class="navbtn ${view==='home'?'active':''}" onclick="view='home';render()"><i>🏠</i>Home</button>
    <button class="navbtn ${view==='history'?'active':''}" onclick="view='history';render()"><i>🧾</i>History</button>
    <button class="navbtn ${view==='receive'?'active':''}" onclick="view='receive';render()"><i>📥</i>Receive</button>
    <button class="navbtn ${view==='profile'?'active':''}" onclick="view='profile';render()"><i>👤</i>Profile</button>
  </div>`;
}

function authHTML(){
  return `<div class="auth" style="background:#eef3fb !important; width:100% !important; max-width:580px !important; margin:0 auto !important; height:100% !important; overflow:hidden !important; scrollbar-width:none !important; -ms-overflow-style:none !important; padding:16px 24px 20px 24px !important; display:flex !important; flex-direction:column !important; align-items:center !important; justify-content:center !important; position:relative !important; box-sizing:border-box !important;">
    <img src="logo.png" style="position:absolute; top:10px; left:10px; width:56px; height:56px; object-fit:contain; opacity:0.20; pointer-events:none;">
    <img src="logo.png" style="position:absolute; top:10px; right:10px; width:56px; height:56px; object-fit:contain; opacity:0.20; pointer-events:none; transform:rotate(20deg);">
    <img src="logo.png" style="position:absolute; top:42%; left:4px; width:50px; height:50px; object-fit:contain; opacity:0.15; pointer-events:none; transform:rotate(-15deg);">
    <img src="logo.png" style="position:absolute; top:42%; right:4px; width:50px; height:50px; object-fit:contain; opacity:0.15; pointer-events:none; transform:rotate(15deg);">
    <img src="logo.png" style="position:absolute; bottom:10px; left:12px; width:54px; height:54px; object-fit:contain; opacity:0.18; pointer-events:none; transform:rotate(10deg);">
    <img src="logo.png" style="position:absolute; bottom:10px; right:12px; width:54px; height:54px; object-fit:contain; opacity:0.18; pointer-events:none; transform:rotate(-10deg);">
    <img id="loginLogo" src="logo.png" onerror="this.style.display='none'" style="width:340px;height:340px;object-fit:contain;display:block;border:none;box-shadow:none;border-radius:0;margin:0 auto;position:relative;z-index:1;">
    <label style="display:block;width:100%;max-width:500px;text-align:center;font-weight:700;font-size:18px;color:#0f172a;margin:18px 0 10px 0;position:relative;z-index:1;">Email</label>
    <input id="email" placeholder="Enter your email" value="" style="display:block;width:100%;max-width:500px;height:60px;padding:0 22px;font-size:17px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;outline:none;position:relative;z-index:1;box-sizing:border-box;">
    <label style="display:block;width:100%;max-width:500px;text-align:center;font-weight:700;font-size:18px;color:#0f172a;margin:18px 0 10px 0;position:relative;z-index:1;">Password</label>
    <div style="display:flex; width:100%; max-width:500px; position:relative; z-index:1; box-sizing:border-box;">
      <input id="pass" type="password" placeholder="Enter your password" value="" style="display:block;width:100%;height:60px;padding:0 55px 0 22px;font-size:17px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;outline:none;box-sizing:border-box;">
      <span onclick="togglePass('pass', this)" style="position:absolute; right:16px; top:50%; transform:translateY(-50%); cursor:pointer; font-size:22px;">👁️</span>
    </div>
    <div class="error" id="authErr" style="text-align:center;"></div>
    <button onclick="doLogin()" style="display:block;width:100%;max-width:500px;height:64px;margin:22px 0 0 0;font-size:20px;font-weight:700;color:#fff;background:linear-gradient(90deg,#2b6def 0%,#1fb6d6 100%);border:none;border-radius:18px;cursor:pointer;box-shadow:0 8px 20px rgba(43,109,239,0.28);position:relative;z-index:1;box-sizing:border-box;">Log In</button>
    <div onclick="showRegister()" style="text-align:center;font-weight:700;font-size:18px;color:#0f172a;margin-top:22px;cursor:pointer;position:relative;z-index:1;">Create Account</div>
    <div onclick="resetPass()" style="text-align:center;font-weight:700;font-size:18px;color:#0f172a;margin-top:20px;cursor:pointer;position:relative;z-index:1;">Forgot Password</div>
  </div>`;
}

function homeHTML(u){
  let recent=DB.txs.slice(0,4);
  let status = u.verified ? '✅ Verified' : (u.verificationStatus==='pending' ? '⏳ Pending Verification' : '⚠️ Unverified');
  return `<div class="balance-card"><small>Available Balance • ${status}</small><div class="balance" style="display:flex; align-items:center; gap:10px; justify-content:center;">${maskBalance(u.balance)} <span onclick="toggleBalance()" style="cursor:pointer; font-size:22px;">${showBalance?'🙈':'👁️'}</span></div><span class="wallet-id">Wallet ID: ${u.id} • ${u.handle}</span></div><div class="quick"><button class="qbtn" onclick="openSend()"><span>💸</span><b>Send</b></button><button class="qbtn" onclick="openCashIn()"><span>💰</span><b>Cash In</b></button><button class="qbtn" onclick="openCashOut()"><span>🏧</span><b>Cash Out</b></button><button class="qbtn" onclick="view='receive';render()"><span>📥</span><b>Receive</b></button></div><div class="section"><div class="sec-title"><h3>Recent Activity</h3><button class="link" onclick="view='history';render()">See All →</button></div>${recent.length?recent.map(txHTML).join(''):'<p style="color:#64748b;padding:14px 0">No transactions yet. Cash in to get started.</p>'}</div>`
}
function txHTML(t){let ic=t.type==='Send'?'💸':t.type==='Receive'?'📥':t.type==='Cash In'?'💰':'🏧'; let sign=t.amount>=0?'+':'-'; return `<div class="tx" onclick="openReceipt('${t.id}')"><div class="tx-left"><div class="tx-ic">${ic}</div><div><b>${t.type} • ${esc(t.from)}</b><small>${new Date(t.date).toLocaleString()}</small></div></div><div style="text-align:right"><div class="amt ${t.amount>=0?'pos':'neg'}">${sign}${fmt(Math.abs(t.amount))}</div><span class="badge ${t.status==='Pending'?'pend':t.status==='Failed'?'fail':''}">${t.status}</span></div></div>`}
function historyHTML(u){
  let now=new Date();let todayStart=new Date(now.getFullYear(),now.getMonth(),now.getDate());let weekStart=new Date(now.getTime()-7*86400000);let monthStart=new Date(now.getFullYear(),now.getMonth(),1);
  let list=DB.txs.filter(t=>(filterType==='All'||t.type===filterType)&&(filterStatus==='All'||t.status===filterStatus)&&(filterDate==='All'||(filterDate==='Today'&&new Date(t.date)>=todayStart)||(filterDate==='This Week'&&new Date(t.date)>=weekStart)||(filterDate==='This Month'&&new Date(t.date)>=monthStart))&&(t.from.toLowerCase().includes(searchQ.toLowerCase())||t.id.toLowerCase().includes(searchQ.toLowerCase())));
  return `<div class="section"><h2 style="margin:12px 0 4px">Transaction History</h2><input placeholder="🔍 Search by name, ID..." value="${esc(searchQ)}" oninput="searchQ=this.value;render()"><div class="filterbar">${['All','Send','Receive','Cash In','Cash Out'].map(f=>`<button class="${filterType===f?'active':''}" onclick="filterType='${f}';render()">${f}</button>`).join('')}</div><div class="filterbar" style="margin-top:6px"><span style="font-size:12px;color:#64748b;margin-right:6px">Status:</span>${['All','Completed','Pending'].map(f=>`<button class="${filterStatus===f?'active':''}" onclick="filterStatus='${f}';render()">${f==='All'?'All Status':f}</button>`).join('')}</div><div class="filterbar" style="margin-top:6px"><span style="font-size:12px;color:#64748b;margin-right:6px">Date:</span>${['All','Today','This Week','This Month'].map(f=>`<button class="${filterDate===f?'active':''}" onclick="filterDate='${f}';render()">${f==='All'?'All Time':f}</button>`).join('')}</div>${list.length?list.map(txHTML).join(''):'<div style="text-align:center;padding:30px;color:#64748b">No transactions found.<br>Try another filter.</div>'}</div>`
}
function receiveHTML(u){
  return `<div class="section"><h2 style="margin:12px 0 4px">Receive Money</h2><p style="color:#64748b">Share your Wallet ID or handle so others can send you money.</p><div class="row"><span>Wallet ID</span><b>${u.id}</b></div><div class="row"><span>Handle</span><b>${esc(u.handle)}</b></div><div class="row"><span>Name</span><b>${esc(maskName(u.name))} <span onclick="toggleName()" style="cursor:pointer;">${showName?'🙈':'👁️'}</span></b></div><div style="text-align:center;padding:16px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;margin:12px 0"><img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent('SafeHaven:'+u.handle+':'+u.id)}" alt="QR for ${esc(u.handle)}" style="width:180px;height:180px;display:block;margin:0 auto" onerror="this.style.display='none';this.parentNode.innerHTML='📥'"><div style="font-size:12px;color:#64748b;margin-top:8px">Scan to send to ${esc(u.handle)}</div></div><p style="text-align:center;color:#64748b;font-size:13px">Show this to the sender</p><button class="btn" onclick="alert('Copied: ${u.handle}')">Copy Handle</button><button class="btn btn-ghost" onclick="view='home';render()">Back to Home</button></div>`
}
function profileHTML(u){
  let status = u.verified ? '✅ Verified' : (u.verificationStatus==='pending' ? '⏳ Pending' : '⚠️ Unverified');
  return `<div class="section"><h2 style="margin:12px 0 4px">My Profile</h2><div class="row"><span>Name</span><b>${esc(maskName(u.name))} <span onclick="toggleName()" style="cursor:pointer;">${showName?'🙈':'👁️'}</span></b></div><div class="row"><span>Email</span><b>${esc(u.email)}</b></div><div class="row"><span>Handle</span><b>${esc(u.handle)}</b></div><div class="row"><span>Wallet ID</span><b>${u.id}</b></div><div class="row"><span>Mobile</span><b>${esc(maskMobile(u.mobile))} <span onclick="toggleMobile()" style="cursor:pointer;">${showMobile?'🙈':'👁️'}</span></b></div><div class="row"><span>Status</span><b>${status}</b></div><div class="row"><span>Balance</span><b>${maskBalance(u.balance)} <span onclick="toggleBalance()" style="cursor:pointer;">${showBalance?'🙈':'👁️'}</span></b></div><div class="row"><span>PIN</span><b>••••</b></div>${!u.verified?`<button class="btn" onclick="showVerificationPage()" style="background:#FFEB3B;color:#000;">${u.verificationStatus==='pending' ? 'Verification Pending...' : 'Verify My Account Now'}</button>`:''}<button class="btn" onclick="editProfile()">Edit Profile</button><button class="btn btn-ghost" onclick="doLogout()">Log Out</button></div>`
}
function editProfile(){let u=getUser(); openModal(`<h2>Edit Profile</h2><label>Full Name</label><input id="eName" value="${esc(u.name)}"><label>Handle</label><input id="eHandle" value="${esc(u.handle)}"><label>Mobile</label><input id="eMobile" value="${esc(u.mobile||'')}" placeholder="0917-123-4567"><div class="error" id="eErr"></div><button class="btn" onclick="saveProfile()">Save Changes</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`)}
function saveProfile(){let u=getUser(); let n=document.getElementById('eName').value.trim(); let h=document.getElementById('eHandle').value.trim(); let m=document.getElementById('eMobile').value.trim(); if(!n){showErr('eErr','Name cannot be empty!');return;} if(!h){showErr('eErr','Handle cannot be empty!');return;} u.name=n; u.handle=h.startsWith('@')?h:'@'+h; u.mobile=m; save(); closeModal(); render();}
render();
