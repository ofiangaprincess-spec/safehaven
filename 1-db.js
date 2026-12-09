window.alert = function(){};
if(location.search.includes('reset=1')){
  localStorage.removeItem('safehaven_db');
  localStorage.removeItem('safehaven_session');
  location.replace(location.pathname);
}

const fmt = n => '₱' + (n/100).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
const uid = () => 'SH' + Date.now().toString().slice(-8) + Math.floor(Math.random()*90+10);

let DB = null;
try{ DB = JSON.parse(localStorage.getItem('safehaven_db')||'null'); }catch(e){ DB = null; }
if(!DB || !DB.users){
  DB={users:[{id:'SH1001',name:'Demo User',email:'demo@safehaven.ph',pass:'123456',handle:'@demo',mobile:'0917-123-4567',pin:'1234',verified:true,balance:1250000}], contacts:[{id:'SH2002',name:'Maria Santos',handle:'@maria',email:'maria@gmail.com'},{id:'SH2003',name:'Juan Dela Cruz',handle:'@juan',email:'juan@gmail.com'},{id:'SH2004',name:'Ana Reyes',handle:'@ana',email:'ana@gmail.com'}], txs:[{id:'SH-TX-88421',type:'Receive',from:'Maria Santos',amount:150000,fee:0,date:new Date().toISOString(),status:'Completed'},{id:'SH-TX-88420',type:'Cash In',from:'BPI Bank',amount:500000,fee:0,date:new Date(Date.now()-86400000).toISOString(),status:'Completed'},{id:'SH-TX-88419',type:'Send',from:'Juan Dela Cruz',amount:-25000,fee:500,date:new Date(Date.now()-172800000).toISOString(),status:'Completed'},{id:'SH-TX-88418',type:'Cash Out',from:'GCash / Bank',amount:-100000,fee:1500,date:new Date(Date.now()-259200000).toISOString(),status:'Pending'}]};
  localStorage.setItem('safehaven_db',JSON.stringify(DB));
}

let current = null;
try{ current = JSON.parse(localStorage.getItem('safehaven_session')||'null'); }catch(e){ current = null; }

let view='home', filterType='All', searchQ='';
let loginAttempts = 0;
let readyToShower = false;
let lockedAccounts = JSON.parse(localStorage.getItem('lockedAccounts') || '{}');

function save(){localStorage.setItem('safehaven_db',JSON.stringify(DB)); localStorage.setItem('safehaven_session',JSON.stringify(current));}
function getUser(){return DB.users.find(u=>u.id===current?.id)}
function addTx(type,from,amount,fee,status='Completed'){DB.txs.unshift({id:'SH-TX-'+Math.floor(10000+Math.random()*89999),type,from,amount,fee,date:new Date().toISOString(),status}); save();}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function showErr(id,msg){let e=document.getElementById(id); if(e) e.textContent=msg||'';}
function openModal(html){document.getElementById('sheet').innerHTML=html; document.getElementById('modal').classList.add('open')}
function closeModal(){document.getElementById('modal').classList.remove('open')}
const _modal = document.getElementById('modal');
if(_modal){ _modal.addEventListener('click',e=>{if(e.target.id==='modal') closeModal()}); }