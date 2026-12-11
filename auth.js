function getUser(){ if(!current) return null; return DB.users.find(u=>u.id===current) || null; }
function getUsername(u){ if(!u) return ''; if(u.username) return u.username; if(u.handle) return u.handle.replace('@',''); return u.name.toLowerCase().replace(/\s+/g,''); }
function showErr(id,msg){ var el=document.getElementById(id); if(el){ el.textContent=msg; el.style.color='#ef4444'; el.style.textAlign='center'; el.style.fontSize='13px'; } }

// EYE ICON - SHOW / HIDE PASSWORD
function togglePass(id, btn){
  var el = document.getElementById(id);
  if(!el) return;
  if(el.type === 'password'){ el.type = 'text'; btn.textContent = '🙈'; }
  else { el.type = 'password'; btn.textContent = '👁️'; }
}

function doLogin(){
  var emEl=document.getElementById('email') || document.getElementById('username');
  var pwEl=document.getElementById('pass');
  if(!emEl || !pwEl) return;
  var em=emEl.value.trim().toLowerCase();
  var pw=pwEl.value;
  if(!em || !pw){ showErr('authErr','Please enter Email and Password!'); return; }
  var u=DB.users.find(function(x){ return (x.email||'').toLowerCase()===em || (x.username||'').toLowerCase()===em || (x.handle||'').toLowerCase()==='@'+em || (x.name||'').toLowerCase()===em; });
  if(!u){ showErr('authErr','Account not found! Please create an account.'); return; }
  if(u.password!==pw){ showErr('authErr','Wrong password!'); return; }
  current=u.id; save(); render();
}
function doLogout(){ current=null; save(); render(); }
function resetPass(){
  var un=prompt('Enter your Email / Username:'); if(!un) return; un=un.trim().toLowerCase();
  var u=DB.users.find(function(x){ return (x.email||'').toLowerCase()===un || (x.username||'').toLowerCase()===un; });
  if(!u){ alert('Account not found!'); return; }
  var np=prompt('Enter new password (min 6 characters):'); if(!np || np.length<6){ alert('Password must be at least 6 characters!'); return; }
  u.password=np; save(); alert('Password reset! You can now log in.'); render();
}

function showRegister(){
  var pmlo = document.querySelector('.logo-wrap');
  if(pmlo) pmlo.style.display = 'none';
  document.getElementById('app').innerHTML=`
  <div style="background:#eef3fb; width:100%; max-width:580px; margin:0 auto; height:100%; overflow:hidden; padding:16px 24px 20px 24px; display:flex; flex-direction:column; align-items:center; justify-content:center; position:relative; box-sizing:border-box;">
    <img src="logo.png" style="position:absolute; top:10px; left:10px; width:56px; height:56px; object-fit:contain; opacity:0.20; pointer-events:none;">
    <img src="logo.png" style="position:absolute; top:10px; right:10px; width:56px; height:56px; object-fit:contain; opacity:0.20; pointer-events:none; transform:rotate(20deg);">
    <img src="logo.png" style="position:absolute; bottom:10px; left:12px; width:54px; height:54px; object-fit:contain; opacity:0.18; pointer-events:none; transform:rotate(10deg);">
    <img src="logo.png" style="position:absolute; bottom:10px; right:12px; width:54px; height:54px; object-fit:contain; opacity:0.18; pointer-events:none; transform:rotate(-10deg);">
    <h2 style="text-align:center; font-size:28px; font-weight:800; color:#0f172a; margin:0 0 4px 0; position:relative; z-index:1; width:100%; max-width:500px;">Create Account</h2>
    <p style="text-align:center; font-size:15px; color:#64748b; margin:0 0 8px 0; position:relative; z-index:1; width:100%; max-width:500px;">Join SafeHaven in less than 1 minute.</p>
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:16px; color:#0f172a; margin:8px 0 6px 0; position:relative; z-index:1; box-sizing:border-box;">Full Name *</label>
    <input id="rName" placeholder="Juan Dela Cruz" style="display:block; width:100%; max-width:500px; height:48px; padding:0 22px; font-size:16px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; outline:none; position:relative; z-index:1; box-sizing:border-box;">
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:16px; color:#0f172a; margin:8px 0 6px 0; position:relative; z-index:1; box-sizing:border-box;">Email *</label>
    <input id="rEmail" placeholder="juan@email.com" style="display:block; width:100%; max-width:500px; height:48px; padding:0 22px; font-size:16px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; outline:none; position:relative; z-index:1; box-sizing:border-box;">
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:16px; color:#0f172a; margin:8px 0 6px 0; position:relative; z-index:1; box-sizing:border-box;">Username *</label>
    <input id="rUser" placeholder="juan123 - no spaces" style="display:block; width:100%; max-width:500px; height:48px; padding:0 22px; font-size:16px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; outline:none; position:relative; z-index:1; box-sizing:border-box;">
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:16px; color:#0f172a; margin:8px 0 6px 0; position:relative; z-index:1; box-sizing:border-box;">Mobile Number *</label>
    <input id="rMobile" placeholder="0917-123-4567" style="display:block; width:100%; max-width:500px; height:48px; padding:0 22px; font-size:16px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; outline:none; position:relative; z-index:1; box-sizing:border-box;">
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:16px; color:#0f172a; margin:8px 0 6px 0; position:relative; z-index:1; box-sizing:border-box;">Password *</label>
    <div style="display:flex; width:100%; max-width:500px; position:relative; z-index:1; box-sizing:border-box;">
      <input id="rPass" type="password" placeholder="Minimum 6 characters" style="display:block; width:100%; height:48px; padding:0 55px 0 22px; font-size:16px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; outline:none; box-sizing:border-box;">
      <span onclick="togglePass('rPass', this)" style="position:absolute; right:14px; top:50%; transform:translateY(-50%); cursor:pointer; font-size:20px;">👁️</span>
    </div>
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:16px; color:#0f172a; margin:8px 0 6px 0; position:relative; z-index:1; box-sizing:border-box;">Confirm Password *</label>
    <div style="display:flex; width:100%; max-width:500px; position:relative; z-index:1; box-sizing:border-box;">
      <input id="rPass2" type="password" placeholder="Repeat password" style="display:block; width:100%; height:48px; padding:0 55px 0 22px; font-size:16px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; outline:none; box-sizing:border-box;">
      <span onclick="togglePass('rPass2', this)" style="position:absolute; right:14px; top:50%; transform:translateY(-50%); cursor:pointer; font-size:20px;">👁️</span>
    </div>
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:16px; color:#0f172a; margin:8px 0 6px 0; position:relative; z-index:1; box-sizing:border-box;">PIN *</label>
    <input id="rPin" type="password" placeholder="4-digit PIN" maxlength="4" inputmode="numeric" style="display:block; width:100%; max-width:500px; height:48px; padding:0 22px; font-size:16px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; outline:none; position:relative; z-index:1; box-sizing:border-box;">
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:16px; color:#0f172a; margin:8px 0 6px 0; position:relative; z-index:1; box-sizing:border-box;">Confirm PIN *</label>
    <input id="rPin2" type="password" placeholder="Repeat PIN" maxlength="4" inputmode="numeric" style="display:block; width:100%; max-width:500px; height:48px; padding:0 22px; font-size:16px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; outline:none; position:relative; z-index:1; box-sizing:border-box;">
    <div class="error" id="regErr" style="text-align:center; margin-top:6px; position:relative; z-index:1;"></div>
    <button onclick="doRegister()" style="display:block; width:100%; max-width:500px; height:56px; margin:12px 0 0 0; font-size:19px; font-weight:700; color:#fff; background:linear-gradient(90deg,#2b6def 0%,#1fb6d6 100%); border:none; border-radius:16px; cursor:pointer; box-shadow:0 8px 20px rgba(43,109,239,0.28); position:relative; z-index:1; box-sizing:border-box;">Create Account</button>
    <div onclick="render()" style="text-align:center; font-weight:700; font-size:17px; color:#0f172a; margin-top:12px; cursor:pointer; position:relative; z-index:1;">Back to Log In</div>
  </div>`;
}

function doRegister(){
  var n=document.getElementById('rName').value.trim();
  var em=document.getElementById('rEmail').value.trim().toLowerCase();
  var un=document.getElementById('rUser').value.trim().toLowerCase();
  var mob=document.getElementById('rMobile').value.trim();
  var p1=document.getElementById('rPass').value;
  var p2=document.getElementById('rPass2').value;
  var pin1=document.getElementById('rPin').value;
  var pin2=document.getElementById('rPin2').value;
  if(!n || !em || !un || !mob || !p1 || !p2 || !pin1 || !pin2){ showErr('regErr','Please fill in all fields!'); return; }
  if(un.includes(' ')){ showErr('regErr','Username cannot have spaces!'); return; }
  if(DB.users.find(function(x){ return (x.email||'').toLowerCase()===em || (x.username||'').toLowerCase()===un; })){ showErr('regErr','Email or Username already taken!'); return; }
  if(p1.length<6){ showErr('regErr','Password must be at least 6 characters!'); return; }
  if(p1!==p2){ showErr('regErr','Passwords do not match!'); return; }
  if(pin1.length!==4 || !/^\d{4}$/.test(pin1)){ showErr('regErr','PIN must be exactly 4 digits!'); return; }
  if(pin1!==pin2){ showErr('regErr','PINs do not match!'); return; }
  var id='SH'+Math.floor(100000+Math.random()*900000);
  DB.users.push({ id:id, name:n, email:em, username:un, handle:'@'+un, mobile:mob, password:p1, pin:pin1, balance:0, verified:false, verificationStatus:'unverified' });
  save(); alert('Account created! Please log in and verify your account.'); render();
}

function showVerificationPage(){
  var u=getUser();
  var pmlo = document.querySelector('.logo-wrap'); if(pmlo) pmlo.style.display='none';
  document.getElementById('app').innerHTML=`
  <div style="background:#eef3fb; height:100%; overflow:hidden; width:100%; max-width:580px; margin:0 auto; padding:12px 24px 10px 24px; display:flex; flex-direction:column; align-items:center; justify-content:center; box-sizing:border-box;">
    <h2 style="text-align:center; font-size:28px; font-weight:800; color:#0f172a; margin:10px 0 6px 0;">Verify My Account</h2>
    <p style="text-align:center; font-size:16px; color:#64748b; margin:0 0 16px 0;">Hi ${u?esc(u.name.split(' ')[0]):''}, upload a valid ID to verify.</p>
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:18px; margin:10px 0 8px 0;">ID Type</label>
    <select id="vType" style="display:block; width:100%; max-width:500px; height:60px; padding:0 18px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:16px; font-size:17px;"><option>National ID</option><option>Driver's License</option><option>Passport</option><option>Student ID</option></select>
    <label style="display:block; width:100%; max-width:500px; text-align:center; font-weight:700; font-size:18px; margin:14px 0 8px 0;">ID Number</label>
    <input id="vNum" placeholder="Enter ID number" style="display:block; width:100%; max-width:500px; height:60px; padding:0 22px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:16px; font-size:17px;">
    <div class="error" id="verErr" style="text-align:center;"></div>
    <button onclick="doVerify()" style="display:block; width:100%; max-width:500px; height:64px; margin:18px 0 0 0; font-size:20px; font-weight:700; color:#fff; background:linear-gradient(90deg,#2b6def 0%,#1fb6d6 100%); border:none; border-radius:18px;">Submit Verification</button>
    <div onclick="render()" style="text-align:center; font-weight:700; font-size:18px; margin-top:18px; cursor:pointer;">Back</div>
  </div>`;
}
function doVerify(){
  var num=document.getElementById('vNum').value.trim();
  if(!num){ showErr('verErr','Please enter ID number!'); return; }
  var u=getUser();
  if(u){ u.verificationStatus='pending'; u.verified=false; save(); }
  alert('Verification submitted! Waiting for approval. You are not verified yet.'); render();
}
