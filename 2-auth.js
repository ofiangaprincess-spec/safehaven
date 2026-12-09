// 2-auth.js - AUTH LANG BES DITO BES! LOGIN / REGISTER / PROFILE BES!

function authHTML(){return `<div class="auth" style="background:transparent !important;box-shadow:none !important;border:none !important;padding:0 !important"><img id="loginLogo" src="logo.png"" onerror="this.style.display='none'" style="width:100%;height:350px;object-fit:cover;display:block;border:none;box-shadow:none;border-radius:0"><div style="padding:16px;background:transparent;box-shadow:none;border:none"><label>Email</label><input id="email" placeholder="Enter your email" value=""><label>Password</label><input id="pass" type="password" placeholder="Enter your password" value=""><div class="error" id="authErr"></div><button class="btn" onclick="doLogin()">Log In</button><button class="btn btn-ghost" onclick="showRegister()">Create Account</button><button class="btn btn-ghost" onclick="resetPass()" style="margin-top:8px">Forgot Password</button></div></div>`}

function resetPass(){
  let e=document.getElementById('email').value.trim().toLowerCase();
  let u=DB.users.find(x=>x.email.toLowerCase().trim()===e);
  if(!u){ showErr('authErr','That email does not exist! Please register first!'); return; }
  u.pass='123456'; save();
  showErr('authErr','Ayos na bes! Password mo bes, 123456 na bes ulit bes! Mag-Log In ka bes na bes!');
  document.getElementById('pass').value='123456';
}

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
      showErr('authErr',"Wrong password bes! Try again bes!");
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

function doRegister(){
  let n=document.getElementById('rname').value.trim(), e=document.getElementById('remail').value.trim().toLowerCase(), h=document.getElementById('rhandle').value.trim(), p=document.getElementById('rpass').value.trim(), pin=document.getElementById('rpin').value.trim();
  if(!n||!e||!p||p.length<6){showErr('authErr','Please fill name, valid email and 6+ char password.');return;}
  if(!/^\d{4,6}$/.test(pin)){showErr('authErr','PIN must be 4-6 digits.');return;}
  if(DB.users.find(x=>x.email.toLowerCase().trim()===e)){ showErr('authErr','You already have an account. Please log in instead. Your email: '+e); return; }
  let u={id:uid(),name:n,email:e,handle:h||'@'+n.split(' ')[0].toLowerCase(),mobile:'',pin,verified:false,balance:0};
  DB.users.push(u);
  DB.txs.unshift({id:'SH-TX-WELCOME',type:'Receive',from:'SafeHaven Welcome',amount:0,fee:0,date:new Date().toISOString(),status:'Completed'});
  current={id:u.id}; save(); view='home'; render();
}

function saveProfile(){
  let u=getUser();
  u.name=document.getElementById('pname').value.trim()||u.name;
  u.mobile=document.getElementById('pmobile').value.trim();
  u.handle=document.getElementById('phandle').value.trim()||u.handle;
  save(); alert('Profile saved!'); render();
}

function logout(){
  save(); current = null;
  localStorage.setItem('safehaven_session', JSON.stringify(null));
  location.reload();
}