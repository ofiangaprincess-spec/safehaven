// 3-wallet.js - PERA LANG BES DITO BES! SEND / CASH IN / CASH OUT BES!

function openSend(){
  let me=getUser();
  closeModal(); openModal(`<h3>Send Money</h3><label>To</label><select id="sendTo"><option value="">Select contact</option>${DB.contacts.map(c=>`<option value="${c.id}">${esc(c.name)} (${esc(c.handle)}) - ${esc(c.id)}</option>`).join('')}<option value="new">+ New contact / email</option></select><div id="sendNew" style="display:none"><input id="sendNewEmail" placeholder="Enter new contact email"><input id="sendNewName" placeholder="Enter new contact name"></div><label>Amount</label><input id="sendAmt" type="number" placeholder="0.00" min="1" inputmode="decimal"><label>4-digit PIN</label><input id="sendPin" type="password" placeholder="Enter PIN" maxlength="4" inputmode="numeric"><div class="error" id="sendErr"></div><div style="font-size:13px;color:#888;margin:8px 0">Fee: ₱5.00 • Balance: ${fmt(me.balance)}</div><button class="btn" onclick="reviewSend()">Continue</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`);
  let sel=document.getElementById('sendTo');
  sel.addEventListener('change',()=>{
    document.getElementById('sendNew').style.display = sel.value==='new' ? 'block' : 'none';
  });
}

function reviewSend(){
  let me=getUser();
  let amt=parseFloat(document.getElementById('sendAmt').value);
  let toSel=document.getElementById('sendTo').value;
  let pin=document.getElementById('sendPin').value.trim();
  if(!toSel){showErr('sendErr','Please choose a recipient.');return;}
  if(!amt || amt<=0){showErr('sendErr','Enter a valid amount.');return;}
  let fee=500;
  let amtCents=Math.round(amt*100);
  if(amtCents+fee > me.balance){showErr('sendErr','Not enough balance bes!');return;}
  if(pin!==String(me.pin)){showErr('sendErr','Wrong PIN bes!');return;}
  let rec = toSel==='new' ? {id:'SH-NEW', name:document.getElementById('sendNewName').value.trim()||'New Contact', handle:'@new'} : DB.contacts.find(c=>c.id===toSel);
  if(toSel==='new' && !rec.name){showErr('sendErr','Enter new contact name.');return;}
  openModal(`<h3>Confirm Send</h3><div style="background:#f8f9fa;padding:14px;border-radius:12px;text-align:left"><div>To: <b>${esc(rec.name)}</b></div><div>Wallet ID: ${esc(rec.id)}</div><div>Amount: <b>${fmt(amtCents)}</b></div><div>Fee: ${fmt(fee)}</div><div>Total: <b>${fmt(amtCents+fee)}</b></div></div><button class="btn" id="confirmSendBtn" onclick="confirmSend('${esc(rec.id)}','${esc(rec.name)}',${amtCents})">Confirm & Send</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`);
}

function confirmSend(id, name, amtCents){
  let btn = document.getElementById('confirmSendBtn');
  if(btn){ btn.disabled = true; btn.textContent = 'Sending...'; }
  let me=getUser();
  let fee=500;
  me.balance -= (amtCents+fee);
  let contact = DB.contacts.find(c=>c.id===id);
  if(contact){
    let userAsContact = DB.users.find(u=>u.id===id);
    if(userAsContact){ userAsContact.balance = (userAsContact.balance||0) + amtCents; }
  }
  addTx('Send', name, -amtCents, fee);
  closeModal();
  openReceipt(name, amtCents, fee, 'Send');
}

function openCashIn(){
  closeModal(); openModal(`<h3>Cash In</h3><label>Amount</label><input id="inAmt" type="number" placeholder="0.00" min="1" inputmode="decimal"><label>Source</label><select id="inSrc"><option>BPI Bank</option><option>BDO Bank</option><option>7-Eleven</option><option>GCash</option></select><label>4-digit PIN</label><input id="inPin" type="password" placeholder="Enter PIN" maxlength="4" inputmode="numeric"><div class="error" id="inErr"></div><button class="btn" onclick="doCashIn()">Cash In</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`);
}

function doCashIn(){
  let amt=parseFloat(document.getElementById('inAmt').value);
  let pin=document.getElementById('inPin').value.trim();
  let src=document.getElementById('inSrc').value;
  let me=getUser();
  if(!amt || amt<=0){showErr('inErr','Enter a valid amount.');return;}
  if(pin!==String(me.pin)){showErr('inErr','Wrong PIN bes!');return;}
  let amtCents=Math.round(amt*100);
  me.balance += amtCents;
  addTx('Cash In', src, amtCents, 0);
  closeModal();
  openReceipt(src, amtCents, 0, 'Cash In');
}

function openCashOut(){
  let me=getUser();
  closeModal(); openModal(`<h3>Cash Out</h3><div style="font-size:13px;color:#888">Balance: ${fmt(me.balance)}</div><label>Amount</label><input id="outAmt" type="number" placeholder="0.00" min="1" inputmode="decimal"><label>Destination</label><select id="outDst"><option>GCash</option><option>BPI Bank</option><option>BDO Bank</option></select><label>4-digit PIN</label><input id="outPin" type="password" placeholder="Enter PIN" maxlength="4" inputmode="numeric"><div class="error" id="outErr"></div><button class="btn" onclick="reviewCashOut()">Continue</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`);
}

function reviewCashOut(){
  let me=getUser();
  let amt=parseFloat(document.getElementById('outAmt').value);
  let pin=document.getElementById('outPin').value.trim();
  let dst=document.getElementById('outDst').value;
  if(!amt || amt<=0){showErr('outErr','Enter a valid amount.');return;}
  let fee=1500;
  let amtCents=Math.round(amt*100);
  if(amtCents+fee > me.balance){showErr('outErr','Not enough balance bes!');return;}
  if(pin!==String(me.pin)){showErr('outErr','Wrong PIN bes!');return;}
  openModal(`<h3>Confirm Cash Out</h3><div style="background:#f8f9fa;padding:14px;border-radius:12px;text-align:left"><div>To: <b>${esc(dst)}</b></div><div>Amount: <b>${fmt(amtCents)}</b></div><div>Fee: ${fmt(fee)}</div><div>Total: <b>${fmt(amtCents+fee)}</b></div></div><button class="btn" onclick="doCashOut(${amtCents},'${esc(dst)}')">Confirm Cash Out</button><button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`);
}

function doCashOut(amtCents, dst){
  let me=getUser();
  let fee=1500;
  me.balance -= (amtCents+fee);
  addTx('Cash Out', dst, -amtCents, fee, 'Pending');
  closeModal();
  openReceipt(dst, amtCents, fee, 'Cash Out');
}