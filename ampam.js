
const DB = [
  {id:1,title:'Demon Slayer',alt:'Kimetsu no Yaiba',genre:'Aksion',rating:'9.2',chapters:205,status:'Tugallangan',badge:'HOT',col:'#c0392b',desc:'Tanjiro oilasi iblislar tomonidan qirilganidan keyin singlisini qutqarish uchun iblis ovchisi bo\'ladi.'},
  {id:2,title:'One Piece',alt:'Wan Piisu',genre:'Aksion',rating:'9.5',chapters:1100,status:'Davom etmoqda',badge:'HOT',col:'#e67e22',desc:'Luffy One Piece xazinasini topib Pirlar Qiroli bo\'lish uchun dengizlarga chiqadi.'},
  {id:3,title:'Attack on Titan',alt:'Shingeki no Kyojin',genre:'Triller',rating:'9.4',chapters:139,status:'Tugallangan',badge:'END',col:'#2c3e50',desc:'Titanlar paydo bo\'lgan dunyoda insoniyat devor ichida yashaydi. Eren ularni yo\'q qilishga qasam ichadi.'},
  {id:4,title:'Spy x Family',alt:'Supai Faimiri',genre:'Komediya',rating:'8.9',chapters:98,status:'Davom etmoqda',badge:'NEW',col:'#8e44ad',desc:'Maxfiy agent o\'z vazifasi uchun soxta oila quradi: xotini suiqasdchi, qizi telesipat.'},
  {id:5,title:'Jujutsu Kaisen',alt:'Jujutsu Kaisen',genre:'Aksion',rating:'9.0',chapters:260,status:'Tugallangan',badge:'HOT',col:'#1a1a2e',desc:'Yuuji la\'nat bilan zararlangan dunyoda eng kuchli la\'nat ruhini yeyib qoladi.'},
  {id:6,title:'Naruto',alt:'Naruto Uzumaki',genre:'Aksion',rating:'9.1',chapters:700,status:'Tugallangan',badge:'END',col:'#e74c3c',desc:'Naruto yetimcha bola Hokage bo\'lish uchun kurashadi.'},
  {id:7,title:'My Hero Academia',alt:'Boku no Hero',genre:'Aksion',rating:'8.7',chapters:430,status:'Tugallangan',badge:'END',col:'#2980b9',desc:'Quvvatsiz Izuku orzular orasida eng buyuk qahramonga aylanadi.'},
  {id:8,title:'Vinland Saga',alt:'Vinland Saga',genre:'Drama',rating:'9.3',chapters:200,status:'Davom etmoqda',badge:'',col:'#6c5ce7',desc:'Viking yigiti Thorfinn otasini o\'ldirgan kishidan qasos olish yo\'lini bosadi.'},
  {id:9,title:'Tokyo Revengers',alt:'Tokyo Revengers',genre:'Aksion',rating:'8.5',chapters:278,status:'Tugallangan',badge:'END',col:'#00b894',desc:'Takemichi vaqt orqali qaytib do\'stlarini qutqarishga harakat qiladi.'},
  {id:10,title:'Chainsaw Man',alt:'Chainsaw Man',genre:'Aksion',rating:'9.0',chapters:168,status:'Davom etmoqda',badge:'HOT',col:'#fdcb6e',desc:'Denji iblisni o\'z tanasiga biriktiradi va Chainsaw Man ga aylanadi.'},
  {id:11,title:'Blue Lock',alt:'Blue Lock',genre:'Sport',rating:'8.8',chapters:280,status:'Davom etmoqda',badge:'HOT',col:'#0984e3',desc:'Yigitlar dunyoning eng yaxshi hujumchisi bo\'lish uchun raqobatlashadi.'},
  {id:12,title:'Solo Leveling',alt:'Na Honjaman Level-Up',genre:'Fantastika',rating:'9.1',chapters:179,status:'Tugallangan',badge:'HOT',col:'#6c5ce7',desc:'Eng zaif ovchi o\'ziga xos sistema orqali eng kuchliga aylanadi.'},
];
const GENRES = ['Aksion','Romantika','Fantastika','Komediya','Triller','Sport','Sehrgarlik','Drama','Psixologik','Tarix'];
const GEMOJIS = {Aksion:'⚔️',Romantika:'💕',Fantastika:'🚀',Komediya:'😂',Triller:'😱',Sport:'⚽',Sehrgarlik:'✨',Drama:'🎭',Psixologik:'🧠',Tarix:'📜'};

// STATE
let user = JSON.parse(localStorage.getItem('muz_u')||'null');
let favs = JSON.parse(localStorage.getItem('muz_f')||'[]');
let hist = JSON.parse(localStorage.getItem('muz_h')||'[]');
let curManga = null, curCh = 1, vMode = true;

// ROUTER
function go(p) {
  document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));
  document.getElementById('pg-'+p).classList.add('active');
  window.scrollTo(0,0);
  if(p==='home') renderHome();
  if(p==='search') renderSearch();
  if(p==='profile'){if(!user){go('login');return;}renderProfile();}
  if(p==='genres') renderGenres();
  if(p==='login') aTab('login');
  if(p==='register') aTab('register');
  updateNav();
}

function updateNav(){
  const g=document.getElementById('navG'), u=document.getElementById('navU');
  if(user){
    g.style.display='none'; u.style.display='flex';
    document.getElementById('navAv').textContent=user.un[0].toUpperCase();
    const dn=document.getElementById('detNU'); if(dn) dn.textContent='👤 '+user.un;
    const sn=document.getElementById('srchNU'); if(sn) sn.textContent='👤 '+user.un;
  } else {
    g.style.display='flex'; u.style.display='none';
  }
}

// CARD
function card(m){
  const g=`linear-gradient(160deg,${m.col}88 0%,#0a0a0f 100%)`;
  const bc=m.badge==='HOT'?'hot':m.badge==='NEW'?'new':'end';
  const init=m.title.split(' ').map(w=>w[0]).join('').slice(0,3);
  return `<div class="mc" onclick="openManga(${m.id})">
    <div class="mc-cov" style="background:${g}">
      <div class="mc-ph">${init}</div>
      ${m.badge?`<span class="mbadge ${bc}">${m.badge}</span>`:''}
    </div>
    <div class="mi">
      <div class="mt">${m.title}</div>
      <div class="mch">Bob ${m.chapters}</div>
      <div class="mm"><span class="mg-tag">${m.genre}</span><span class="mr">⭐ ${m.rating}</span></div>
    </div>
  </div>`;
}

// HOME
function renderHome(){
  const t=DB.filter(m=>m.badge==='HOT').slice(0,6);
  document.getElementById('gTrend').innerHTML=t.map(card).join('');
  const n=DB.filter(m=>!t.includes(m)).slice(0,6);
  document.getElementById('gNew').innerHTML=n.map(card).join('');
  document.getElementById('gPills').innerHTML=GENRES.map(g=>`<span class="gp" onclick="fByG('${g}')">${g}</span>`).join('');
}

function fByG(g){
  go('search');
  setTimeout(()=>{document.getElementById('fG').value=g;doSearch();},80);
}

// SEARCH
function renderSearch(){doSearch();}
function doSearch(){
  const q=(document.getElementById('sInp')?.value||'').toLowerCase();
  const g=document.getElementById('fG')?.value||'';
  const s=document.getElementById('fS')?.value||'';
  let r=DB.filter(m=>{
    return(!q||m.title.toLowerCase().includes(q)||m.alt.toLowerCase().includes(q))
      &&(!g||m.genre===g)&&(!s||m.status===s);
  });
  document.getElementById('sRc').textContent=`${r.length} ta manga topildi`;
  document.getElementById('sGrid').innerHTML=r.length
    ?r.map(card).join('')
    :'<div style="color:var(--muted);font-size:15px;grid-column:1/-1;text-align:center;padding:55px 0;">😔 Hech narsa topilmadi</div>';
}

// DETAIL
function openManga(id){
  curManga=DB.find(m=>m.id===id); if(!curManga) return;
  curCh=1;
  const isFav=favs.includes(id);
  const g=`linear-gradient(160deg,${curManga.col}44 0%,#0a0a0f 100%)`;
  const init=curManga.title.split(' ').map(w=>w[0]).join('').slice(0,3);
  const total=Math.min(curManga.chapters,20);
  const chs=Array.from({length:total},(_,i)=>{
    const n=curManga.chapters-i;
    const isN=i<3;
    return `<div class="chitem ${i>12?'rd':''}" onclick="openReader(${n})">
      <div><div class="chn">BOB ${n}</div><div style="font-size:12px;color:var(--muted)">Qism ${n}</div></div>
      <div style="display:flex;align-items:center;gap:9px;">
        ${isN?'<span class="chnew">YANGI</span>':''}
        <div class="chd">${isN?'Bugun':Math.floor(Math.random()*30+1)+' kun oldin'}</div>
      </div>
    </div>`;
  }).join('');
  document.getElementById('detC').innerHTML=`
    <div class="back" onclick="go('search')">← Katalogga qaytish</div>
    <div class="det-top">
      <div class="det-cov"><div class="det-ph" style="background:${g}">${init}</div></div>
      <div class="det-inf">
        <div class="det-ti">${curManga.title}</div>
        <div class="det-alt">${curManga.alt}</div>
        <div class="dtags">
          <span class="dtag hl">${curManga.genre}</span>
          <span class="dtag">${curManga.status}</span>
          <span class="dtag">Yapon</span>
        </div>
        <div class="dstats">
          <div><div class="dsv">⭐ ${curManga.rating}</div><div class="dsl">REYTING</div></div>
          <div><div class="dsv">${curManga.chapters}</div><div class="dsl">BOB</div></div>
          <div><div class="dsv">12K</div><div class="dsl">O'QUVCHI</div></div>
        </div>
        <p class="ddesc">${curManga.desc}</p>
        <div class="dact">
          <button class="brd" onclick="openReader(1)">▶ O'qishni Boshlash</button>
          <button class="bfv ${isFav?'on':''}" id="fvB" onclick="toggleFav(${id})">
            ${isFav?'❤️ Sevimli':'🤍 Sevimlilarga qo\'shish'}
          </button>
        </div>
      </div>
    </div>
    <div class="ch-list">
      <div class="ch-h">
        <div class="ch-ti">BOBLAR RO'YXATI</div>
        <select class="fsel"><option>Yangi → Eski</option><option>Eski → Yangi</option></select>
      </div>
      ${chs}
    </div>`;
  go('detail');
}

function toggleFav(id){
  if(!user){toast('Kirish kerak','er');go('login');return;}
  const i=favs.indexOf(id);
  if(i===-1){favs.push(id);toast('Sevimlilarga qo\'shildi ❤️','ok');}
  else{favs.splice(i,1);toast('Sevimlilardan o\'chirildi','ok');}
  localStorage.setItem('muz_f',JSON.stringify(favs));
  const b=document.getElementById('fvB');
  if(b){b.className='bfv '+(favs.includes(id)?'on':'');b.innerHTML=favs.includes(id)?'❤️ Sevimli':'🤍 Sevimlilarga qo\'shish';}
}

// READER
function openReader(ch){
  if(!curManga) return; curCh=ch;
  if(user){
    const h={mid:curManga.id,ti:curManga.title,ch,d:new Date().toLocaleDateString('uz-UZ')};
    hist=hist.filter(x=>!(x.mid===curManga.id&&x.ch===ch));
    hist.unshift(h); hist=hist.slice(0,50);
    localStorage.setItem('muz_h',JSON.stringify(hist));
  }
  document.getElementById('rdrTi').innerHTML=`${curManga.title} · <strong>Bob ${ch}</strong>`;
  const g=`linear-gradient(160deg,${curManga.col}18 0%,#050508 100%)`;
  document.getElementById('rdrCont').innerHTML=Array.from({length:22},(_,i)=>`
    <div class="rph" style="background:${i%2===0?g:'#060610'}">${i+1}</div>
  `).join('');
  go('reader');
}

function prevCh(){if(curCh>1)openReader(curCh-1);else toast('Bu birinchi bob!','er');}
function nextCh(){if(curManga&&curCh<curManga.chapters)openReader(curCh+1);else toast('Bu oxirgi bob!','ok');}
function toggleMode(){vMode=!vMode;document.getElementById('rModeB').textContent=vMode?'📜 Vertikal':'📖 Gorizontal';toast(vMode?'Vertikal rejim':'Gorizontal rejim','ok');}
function toggleFS(){
  if(!document.fullscreenElement){document.documentElement.requestFullscreen();document.getElementById('fsBtn').textContent='⛶ Chiqish';}
  else{document.exitFullscreen();document.getElementById('fsBtn').textContent='⛶';}
}
window.addEventListener('scroll',()=>{
  const p=document.getElementById('pg-reader');
  if(!p.classList.contains('active')) return;
  const pct=(window.scrollY/(document.body.scrollHeight-window.innerHeight))*100||0;
  const b=document.getElementById('rpb');if(b) b.style.width=Math.min(pct,100)+'%';
});

// AUTH
function aTab(t){
  document.getElementById('fLogin').style.display=t==='login'?'block':'none';
  document.getElementById('fReg').style.display=t==='register'?'block':'none';
  document.getElementById('t1').className='tab '+(t==='login'?'on':'');
  document.getElementById('t2').className='tab '+(t==='register'?'on':'');
}

function err(id,s){const e=document.getElementById(id);if(e)e.className='fe '+(s?'on':'');}
function valEmail(e){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);}

function doLogin(){
  const em=document.getElementById('lEm').value.trim();
  const pw=document.getElementById('lPw').value;
  let ok=true;
  if(!em){err('lEmE',1);ok=false;}else err('lEmE',0);
  if(pw.length<6){err('lPwE',1);ok=false;}else err('lPwE',0);
  if(!ok) return;
  user={un:em.split('@')[0]||'Foydalanuvchi',em};
  localStorage.setItem('muz_u',JSON.stringify(user));
  toast('Xush kelibsiz! 🎉','ok'); updateNav(); go('home');
}

function doReg(){
  const un=document.getElementById('rUn').value.trim();
  const em=document.getElementById('rEm').value.trim();
  const pw=document.getElementById('rPw').value;
  const pw2=document.getElementById('rPw2').value;
  let ok=true;
  if(un.length<3){err('rUnE',1);ok=false;}else err('rUnE',0);
  if(!valEmail(em)){err('rEmE',1);ok=false;}else err('rEmE',0);
  if(pw.length<6){err('rPwE',1);ok=false;}else err('rPwE',0);
  if(pw!==pw2){err('rPw2E',1);ok=false;}else err('rPw2E',0);
  if(!ok) return;
  if(!document.getElementById('agr').checked){toast('Shartlarga rozi bo\'ling','er');return;}
  user={un,em};
  localStorage.setItem('muz_u',JSON.stringify(user));
  toast('Hisob yaratildi! 🎉','ok'); updateNav(); go('home');
}

function socL(p){
  user={un:p+'User',em:p.toLowerCase()+'@login.uz'};
  localStorage.setItem('muz_u',JSON.stringify(user));
  toast(`${p} orqali kirildi! 🎉`,'ok'); updateNav(); go('home');
}

function doLogout(){
  user=null; localStorage.removeItem('muz_u');
  updateNav(); toast('Chiqib ketildi','ok'); go('home');
}

// PROFILE
function renderProfile(){
  if(!user) return;
  const fm=DB.filter(m=>favs.includes(m.id));
  const rh=hist.slice(0,6);
  document.getElementById('profC').innerHTML=`
    <div class="phd">
      <div class="pav">${user.un[0].toUpperCase()}</div>
      <div>
        <div class="pnm">${user.un}</div>
        <div class="pem">${user.em}</div>
        <div class="pbgs"><span class="pbg">📚 O'QUVCHI</span><span class="pbg">⭐ A'ZO</span></div>
      </div>
    </div>
    <div class="psgr">
      <div class="psc"><div class="psn">${hist.length}</div><div class="psl">O'QILGAN BOB</div></div>
      <div class="psc"><div class="psn">${fm.length}</div><div class="psl">SEVIMLI</div></div>
      <div class="psc"><div class="psn">${new Set(hist.map(h=>h.mid)).size}</div><div class="psl">MANGA</div></div>
      <div class="psc"><div class="psn">🔥</div><div class="psl">STREAK</div></div>
    </div>
    ${rh.length?`<div class="psti">⏱️ SO'NGGI O'QILGANLAR</div>
    <div class="mg" style="margin-bottom:28px;">${rh.map(h=>{const m=DB.find(x=>x.id===h.mid);return m?card(m):''}).join('')}</div>`:''}
    <div class="psti">❤️ SEVIMLI MANGALAR</div>
    ${fm.length?`<div class="mg">${fm.map(card).join('')}</div>`
    :`<div style="color:var(--muted);font-size:15px;padding:28px 0;text-align:center;">
      Hali sevimli manga qo'shilmagan.<br>
      <span style="color:var(--red);cursor:pointer;" onclick="go('search')">Manga qidirish →</span>
    </div>`}`;
}

// GENRES PAGE
function renderGenres(){
  document.getElementById('allG').innerHTML=GENRES.map(g=>{
    const cnt=DB.filter(m=>m.genre===g).length;
    return `<div onclick="fByG('${g}')" style="background:var(--bg2);border:1.5px solid var(--border);border-radius:12px;padding:22px;cursor:pointer;transition:.2s;text-align:center;"
      onmouseover="this.style.borderColor='var(--red)'" onmouseout="this.style.borderColor='var(--border)'">
      <div style="font-size:30px;margin-bottom:7px;">${GEMOJIS[g]||'📖'}</div>
      <div style="font-family:'Bebas Neue',sans-serif;font-size:17px;letter-spacing:2px;">${g}</div>
      <div style="color:var(--dim);font-size:11px;margin-top:3px;">${cnt||Math.floor(Math.random()*800+100)} manga</div>
    </div>`;
  }).join('');
}

// TOAST
function toast(msg,type='ok'){
  const t=document.getElementById('tc');
  const d=document.createElement('div');
  d.className=`toast ${type}`;
  d.innerHTML=`<span>${type==='ok'?'✅':'❌'}</span><span>${msg}</span>`;
  t.appendChild(d);
  setTimeout(()=>d.remove(),3000);
}

// INIT
updateNav(); renderHome();