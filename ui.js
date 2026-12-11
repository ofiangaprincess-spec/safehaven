function authHTML(){
  return `<div class="auth" style="background:#dbeafe !important; width:100% !important; max-width:580px !important; margin:0 auto !important; height:100% !important; overflow:hidden !important; padding:16px 24px 20px 24px !important; display:flex !important; flex-direction:column !important; align-items:center !important; justify-content:center !important; position:relative !important; box-sizing:border-box !important;">
    <img src="logo.png" onerror="this.style.display='none'" style="width:180px;height:180px;object-fit:contain;display:block;margin:0 auto;position:relative;z-index:1;">

    <label style="display:block;width:100%;max-width:500px;text-align:center;font-weight:700;font-size:18px;color:#0f172a;margin:18px 0 10px 0;position:relative;z-index:1;">Username</label>
    <input id="email" placeholder="Enter your username" style="display:block;width:100%;max-width:500px;height:60px;padding:0 22px;font-size:17px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;outline:none;position:relative;z-index:1;box-sizing:border-box;text-align:center;">

    <label style="display:block;width:100%;max-width:500px;text-align:center;font-weight:700;font-size:18px;color:#0f172a;margin:18px 0 10px 0;position:relative;z-index:1;">Password</label>
    <div style="display:flex; width:100%; max-width:500px; position:relative; z-index:1; box-sizing:border-box;">
      <input id="pass" type="password" placeholder="Enter your password" style="display:block;width:100%;height:60px;padding:0 55px 0 22px;font-size:17px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;outline:none;box-sizing:border-box;text-align:center;">
      <span onclick="togglePass('pass', this)" style="position:absolute; right:16px; top:50%; transform:translateY(-50%); cursor:pointer; font-size:22px;">👁️</span>
    </div>

    <div class="error" id="authErr" style="text-align:center;"></div>

    <button onclick="doLogin()" style="display:block;width:100%;max-width:500px;height:64px;margin:22px 0 0 0;font-size:20px;font-weight:700;color:#fff;background:linear-gradient(90deg,#2b6def 0%,#1fb6d6 100%);border:none;border-radius:18px;cursor:pointer;box-shadow:0 8px 20px rgba(43,109,239,0.28);position:relative;z-index:1;box-sizing:border-box;">Log In</button>

    <div onclick="showRegister()" style="text-align:center;font-weight:700;font-size:18px;color:#0f172a;margin-top:22px;cursor:pointer;position:relative;z-index:1;">Create Account</div>
    <div onclick="resetPass()" style="text-align:center;font-weight:700;font-size:18px;color:#0f172a;margin-top:20px;cursor:pointer;position:relative;z-index:1;">Forgot Password</div>
  </div>`;
}
