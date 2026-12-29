(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Pc=4;function rn(i){let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,t|1);return e=e+Math.imul(e^e>>>7,e|61)^e,((e^e>>>14)>>>0)/4294967296}}class Ul{constructor(t,e,n=.55){if(this.items=t,this.chance=n,new Set(t.map(r=>r.id)).size!==t.length)throw Error("Duplicate anomaly id");this.rng=rn(e)}items;chance;current=null;last=null;rng;elapsed=0;reseed(t){this.clear(),this.last=null,this.rng=rn(t)}clear(){this.current?.reset(),this.current=null,this.elapsed=0}activate(t){if(this.clear(),!t)return null;const e=this.items.find(n=>n.id===t);if(!e)throw Error("Unknown anomaly: "+t);return this.current=e,e.apply(),e.tick?.(0),this.last=e.id,e.id}next(t){if(this.clear(),t.round<1||this.rng()>=this.chance)return null;const e=this.items.filter(n=>n.id!==this.last&&(t.round>Pc||n.difficulty==="Dễ")&&n.condition(t));return this.activate(e[Math.floor(this.rng()*e.length)]?.id??null)}update(t){this.elapsed+=t,this.current?.tick?.(this.elapsed)}}const Yt=.11,nt=i=>(i-296.5)*Yt,Z=i=>(i-81)*Yt,Wa=(i,t)=>({x:nt(i),z:Z(t)}),Tn="02",Ae=3.05,Xa=1.62,Js=Wa(307.8,250),Ii=Wa(307.8,276),ns=Wa(695,81),Nl=[[307.8,250],[307.8,175.5],[296.5,175.5],[296.5,81],[512,81],[690,81]],Fl=[[26,19,697,140],[26,140,521,223],[297,223,426,285]],jr=[[26,19],[697,19],[697,140],[521,140],[521,223],[426,223],[426,285],[297,285],[297,223],[26,223],[26,19]],qa=[[319,181,404,257],[26,19,73,73],[26,184,115,223],[271,184,297,223],[677,19,697,73],[590,89,605,140],[605,116,655,140],[181,53,202,73],[350,53,371,73],[519,53,539,73]],Ya=[[434,19,434,73],[526,19,526,73],[608,19,608,73],[426,184,426,223],[474,184,474,223],[655,89,655,140],[522,89,522,140],[605,89,605,116],[630,89,630,116]],$a=[[434,73,677,73],[426,184,521,184],[522,89,590,89],[605,89,697,89]],ls=[[456,36,502,55],[554,36,601,55],[613,36,659,55],[442,194,458,216],[490,194,506,216],[668,100,685,132],[531,99,547,139],[565,103,577,123],[606,99,619,107],[641,99,654,107]],hs=[109,155,230,276,322,398],ja=[...[50.5,84,117.8,151.5,185,219,252.5].map(i=>({x:i,sides:[-1,1]})),{x:282.5,sides:[-1]},{x:310.5,sides:[1]},...[341,374.5,408.5,442,475.5].map(i=>({x:i,sides:[-1,1]}))],Dc=[99,114,129,144,159],us=[151.5,185,219,252.5],Lc=ja.map(({x:i,sides:t})=>{const e=t.length===2?7.6:3.8;return[i-e,91,i+e,167]}),Ol=[[300,276,316,285],[297,276,301,285],[315,276,426,285],[694.8,73,697,89],[314.2,192,319,204],[505,67,517,73],[510,95,521,108]],Bl=[...qa,...Ya,...$a,...ls,...Lc,...Ol,...hs.map(i=>[i-8,23,i+8,68]),...us.map(i=>[i-8,191,i+8,223])],xr=[];function li(i,t,e,n,r=""){xr.push({x:i,z:t,yaw:e,kind:n,key:r})}for(const[i,t]of ja.entries())for(const e of t.sides)for(const[n,r]of Dc.entries())li(t.x+e*(t.sides.length===1?10:13.6),r,e*Math.PI/2,"desk","desk-"+i+"-"+e+"-"+n);const Ic=xr.find(i=>i.key==="desk-7--1-4");Object.assign(Ic,{x:276.1,z:160.3,yaw:-1.42});const Uc=xr.find(i=>i.key==="desk-11-1-0");Object.assign(Uc,{x:418.88,z:98.3,yaw:1.286});const zl=[Ic,Uc];for(const i of us)for(const t of[-1,1])for(const e of[199,215])li(i+t*13.6,e,t*Math.PI/2,"desk");for(const[i,t]of hs.entries())for(const e of[-1,1])for(const[n,r]of[28,46,63].entries())li(t+e*14,r,e*Math.PI/2,"team","team-"+i+"-"+e+"-"+n);for(const[i,[t,e,n,r]]of ls.entries()){const s=i>=6?"lounge":"conference";if(i<=2){const a=i===0?5:6;for(const o of[-1,1])for(let l=0;l<a;l++)li(t+(l+.5)*(n-t)/a,o===1?r+5:e-5,o===1?0:Math.PI,s,"meet-"+i+"-"+o+"-"+l);if(!i)for(const o of[-1,1])for(const l of[41,50])li(o===1?n+5:t-5,l,o*Math.PI/2,s)}else if(i<8){const a=i<5?3:i===6?5:3;for(const o of[-1,1])for(let l=0;l<a;l++)li(o===1?n+5:t-5,e+(l+.5)*(r-e)/a,o*Math.PI/2,s)}else li((t+n)/2,111,0,s)}const kl={play:'<path fill="currentColor" stroke="none" d="M5.5 3.7A1 1 0 0 1 7 2.8l14 8.3a1 1 0 0 1 0 1.8L7 21.2a1 1 0 0 1-1.5-.9z"/>',manual:'<path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',settings:'<path d="M10 2h4l.7 2.4 2.1 1.2 2.4-.6 2 3.5-1.8 1.9v3.2l1.8 1.9-2 3.5-2.4-.6-2.1 1.2L14 22h-4l-.7-2.4-2.1-1.2-2.4.6-2-3.5 1.8-1.9v-3.2L2.8 8.5l2-3.5 2.4.6 2.1-1.2z"/><circle cx="12" cy="12" r="3.3"/>',audio:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8c2.5 2.4 2.5 5.6 0 8m3-11c4 4 4 10 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',full:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',reset:'<path d="M3 4v6h6M3.7 10A8.6 8.6 0 1 1 6 18"/>',headset:'<path d="M3 15v-3a9 9 0 0 1 18 0v3M4 13H7v8H5a2 2 0 0 1-2-2v-4q0-2 1-2ZM20 13h-3v8h2a2 2 0 0 0 2-2v-4q0-2-1-2Z"/>',enter:'<path d="M21 5v8H4m5-5-5 5 5 5"/>',run:'<path d="m4 13 3-5 5-1 4 5h4M13 7l-2 7 5 3-1 5M9 13l-2 4H2"/><circle cx="14" cy="3.5" r="1.7"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',home:'<path d="M3 10 12 3l9 7v11h-7v-7h-4v7H3z"/>',next:'<path d="M3 12h18m-7-7 7 7-7 7"/>',leave:'<path d="M11 21H4V3h7M9 12h13m-5-5 5 5-5 5"/>'};function Sn(i){return'<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+kl[i]+"</svg>"}function Vl(){const i=([e,n,r,s])=>'<rect x="'+e+'" y="'+n+'" width="'+(r-e)+'" height="'+(s-n)+'" rx="1"/>',t=([e,n,r,s])=>'<path d="M'+e+" "+n+"L"+r+" "+s+'"/>';return`<svg viewBox="5 0 716 301" class="plan" role="img" aria-label="Sơ đồ đi từ A, sang trái một đoạn, đi lên giữa hai cụm bàn, rẽ phải tới B">
  <polygon points="${jr.map(e=>e.join(",")).join(" ")}" fill="#1c3034" stroke="#6b8986" stroke-width="2"/>
  <g fill="#101c21">${qa.map(i).join("")}</g>
  <g fill="#496568">${[...ls,...Lc,...us.map(e=>[e-8,191,e+8,223]),...hs.map(e=>[e-8,22,e+8,67])].map(i).join("")}</g>
  <g stroke="#91a9a6" stroke-width="2">${[...$a,...Ya].map(t).join("")}</g>
  <polyline stroke="#91f2d6" stroke-width="5.5" fill="none" stroke-linejoin="round" points="${Nl.map(e=>e.join(",")).join(" ")}"/>
  <g fill="#92f2da"><path d="M285 134l11.5-22 11 22zM454 69l22 12-22 12z"/><circle cx="689" cy="81" r="19"/></g>
  <circle cx="308" cy="255" r="19" fill="#ffc28a"/>
  <g font-size="24" fill="#0d1c20" text-anchor="middle" font-weight="800"><text x="308" y="263">A</text><text x="689" y="89">B</text></g>
  <circle id="map-player" r="6" cx="308" cy="240" fill="white" visibility="hidden"/>
 </svg>`}const Nc="after-hours.office.v1.";function Fc(i){try{return JSON.parse(localStorage.getItem(Nc+i)||"null")}catch{return null}}function Oc(i,t){try{localStorage.setItem(Nc+i,JSON.stringify(t))}catch{}}function Gl(i){const t=Fc("settings");return{sensitivity:typeof t?.sensitivity=="number"?Math.max(.1,Math.min(t.sensitivity,2.5)):1,volume:typeof t?.volume=="number"?Math.max(0,Math.min(t.volume,1)):.58,quality:["low","medium","high"].includes(t?.quality)?t.quality:i?"medium":"high",bob:typeof t?.bob=="boolean"?t.bob:!0}}const Bc=()=>Math.trunc(Math.max(0,Math.min(8,Number(Fc("best"))||0)));function Hl(i){i>Bc()&&Oc("best",Math.min(8,Math.floor(i)))}const zt=i=>document.getElementById(i),an=(i,t,e,n=!1)=>`<button type="button" data-do="${i}" class="item ${n?"cta":""}">${Sn(t)}<span>${e}</span>${n?"<kbd>ENTER "+Sn("enter")+"</kbd>":""}</button>`,Wl=`<button type="button" id="sound" data-do="sound" title="Bật hoặc tắt âm thanh" aria-label="Âm thanh">${Sn("audio")}</button>`,vs=(i,t)=>`<button type="button" data-quality="${i}">${t}</button>`,Xl=`<div class="rules"><p><strong>Lượt đầu để ghi nhớ.</strong> Nhớ vị trí của 5 nhân viên và đồ vật trên đường đến B. Lượt này không tính điểm.</p>
 <p><b class="seal a">A</b><span>Thấy điều bất thường? Quay lại sảnh, đi qua cổng <strong>A</strong>.</span></p>
 <p><b class="seal b">B</b><span>Mọi thứ vẫn như cũ? Đi hết hành lang, qua cổng <strong>B</strong>.</span></p>
 <p>${Pc} lượt tính điểm đầu chỉ có thể gặp bất thường dễ. Đúng <strong>8 lượt liên tiếp</strong> để thoát. Sai, chuỗi về 0.</p></div>`;function ql(){document.body.insertAdjacentHTML("beforeend",`
 <div id="cover" aria-hidden="true"></div>
 <div id="shell" data-screen="main">
  <div id="hud" hidden>
   <div class="meter"><span id="score">00</span><i>/</i>08<div id="ticks">${"<b></b>".repeat(8)}</div></div>
   <div id="touch">
    <button type="button" id="mobile-pause" aria-label="Tạm dừng" data-do="pause">${Sn("pause")}</button>
    <div id="joystick"><i></i></div>
    <button type="button" id="run" aria-label="Chạy">${Sn("run")}</button>
   </div>
   <div id="notice" role="status"></div>
  </div>
  <section id="main" class="page">
   <div class="intro">
    <div class="time mono"><b></b><span>00:00:00</span><i></i><span>TẦNG ${Tn}</span></div>
    <h1><span>AFTER</span><span>HOURS</span></h1>
    <div class="subtitle">VĂN PHÒNG VÔ TẬN</div>
    <div class="choices">
     ${an("play","play","Bắt đầu",!0)}
     ${an("instructions","manual","Hướng dẫn")}
     ${an("settings","settings","Cài đặt")}
    </div>
   </div>
   <div class="tools">${Wl}<button type="button" id="full" aria-label="Toàn màn hình" data-do="full" title="Toàn màn hình">${Sn("full")}</button></div>
   <p class="phones">${Sn("headset")} Nên đeo tai nghe khi chơi</p>
   <div class="personal"><span>KỶ LỤC</span><strong id="best">00</strong><i>/</i>08</div>
  </section>
  <section id="pause" class="page overlay" hidden>
   <div class="intro">
    <div class="time mono"><b></b> AFTER HOURS <i></i> <span id="run-info"></span></div>
    <h2>Tạm dừng</h2>
    <div class="choices">
     ${an("continue","play","Tiếp tục",!0)}
     ${an("restart","reset","Chơi lại")}
     ${an("instructions","manual","Hướng dẫn")}
     ${an("settings","settings","Cài đặt")}
     ${an("quit","home","Menu chính")}
    </div>
   </div>
  </section>
  <section id="win" class="page overlay" hidden>
   <div class="intro">
    <div class="time mono"><b></b> 06:00:00 <i></i> 08 / 08</div>
    <h2>Đã thoát</h2>
    <p>Nắng sớm đã lên. Ca đêm kết thúc.</p>
    <div class="choices">${an("restart","reset","Chơi lại",!0)}${an("quit","home","Menu chính")}</div>
   </div>
  </section>
  <div id="veil"></div>
  <div id="shade" hidden>
   <section class="sheet" id="instructions" role="dialog" aria-modal="true" aria-labelledby="manual-title" hidden>
    <h3 id="manual-title">Hướng dẫn</h3>
    <div class="how"><div>${Vl()}<div class="legend"><span><b>A</b>Sảnh vào</span><span><b>B</b>Cuối hành lang</span></div></div>${Xl}</div>
    <footer class="desktop-tips"><span><kbd>W A S D</kbd>Di chuyển</span><span><kbd>Chuột</kbd>Nhìn</span><span><kbd>Shift</kbd>Chạy</span><span><kbd>Esc</kbd>Tạm dừng</span></footer>
    <footer class="touch-tips">Dùng cần trái để đi, vuốt bên phải để nhìn. Chạm nút chạy để bật hoặc tắt. Nên xoay ngang điện thoại.</footer>
   </section>
   <section class="sheet" id="settings" role="dialog" aria-modal="true" aria-labelledby="prefs-title" hidden>
    <h3 id="prefs-title">Cài đặt</h3>
    <label class="field" for="sensitivity"><span>Độ nhạy góc nhìn</span><output id="sens-value"></output></label>
    <input id="sensitivity" type="range" min="10" max="250" step="5"/>
    <label class="field" for="volume"><span>Âm lượng</span><output id="vol-value"></output></label>
    <input id="volume" type="range" min="0" max="100"/>
    <div class="field quality"><span>Chất lượng đồ họa</span><div>${vs("low","Thấp")}${vs("medium","Vừa")}${vs("high","Cao")}</div></div>
    <label class="field" for="bob"><span>Rung camera khi chạy</span><input id="bob" type="checkbox"/></label>
   </section>
   <button type="button" class="dismiss" aria-label="Đóng" data-do="close">${Sn("close")}</button>
  </div>
  <div id="problem" hidden role="alert"></div>
 </div>`),document.fullscreenEnabled||(zt("full").hidden=!0),Kr()}function Kr(){zt("best").textContent=String(Bc()).padStart(2,"0")}function _o(i){const t=zt("sensitivity"),e=zt("volume");t.value=String(i.sensitivity*100),e.value=String(Math.round(i.volume*100)),zt("sens-value").textContent=i.sensitivity.toFixed(2)+"×",zt("vol-value").textContent=e.value+"%";for(const n of[t,e])n.style.setProperty("--range",100*(+n.value-+n.min)/(+n.max-+n.min)+"%");zt("bob").checked=i.bob,zt("sound").innerHTML=Sn(i.volume===0?"mute":"audio"),zt("sound").setAttribute("aria-pressed",String(i.volume>0)),document.querySelectorAll("[data-quality]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.quality===i.quality)))}function vo(i){for(const t of["main","pause","win","hud"])zt(t).hidden=(i==="game"?"hud":i)!==t;zt("shell").dataset.screen=i,zt("cover").hidden=i!=="main",document.body.classList.toggle("playing",i==="game"),Qs()}function Yl(i){zt("shade").hidden=!i;for(const t of["settings","instructions"])zt(t).hidden=i!==t;zt("shade").className=i||"",i&&document.querySelector(".dismiss").focus({preventScroll:!0})}function Mr(i,t){zt("score").textContent=String(i).padStart(2,"0"),Array.from(zt("ticks").children).forEach((e,n)=>e.classList.toggle("done",n<i)),zt("run-info").textContent=t?"LƯỢT GHI NHỚ":String(i).padStart(2,"0")+" / 08"}let zc=0;function Qs(){clearTimeout(zc),zt("notice").classList.remove("visible")}function yr(i,t=3400){Qs(),zt("notice").textContent=i,zt("notice").classList.add("visible"),zc=window.setTimeout(Qs,t)}const Ka="181",$l=0,bo=1,jl=2,kc=1,Kl=2,Mn=3,Rn=0,Ie=1,hn=2,An=0,Ui=1,Mo=2,yo=3,So=4,Zl=5,oi=100,Jl=101,Ql=102,th=103,eh=104,nh=200,ih=201,rh=202,sh=203,ta=204,ea=205,ah=206,oh=207,ch=208,lh=209,hh=210,uh=211,fh=212,dh=213,ph=214,na=0,ia=1,ra=2,Fi=3,sa=4,aa=5,oa=6,ca=7,Vc=0,mh=1,xh=2,Wn=0,gh=1,_h=2,vh=3,bh=4,Mh=5,yh=6,Sh=7,Gc=300,Oi=301,Bi=302,la=303,ha=304,fs=306,is=1e3,En=1001,rs=1002,We=1003,Eh=1004,Sr=1005,Le=1006,bs=1007,Gn=1008,Cn=1009,Hc=1010,Wc=1011,cr=1012,Za=1013,ui=1014,un=1015,Gi=1016,Ja=1017,Qa=1018,lr=1020,Xc=35902,qc=35899,Yc=1021,$c=1022,Ke=1023,hr=1026,ur=1027,ds=1028,to=1029,eo=1030,no=1031,io=1033,Zr=33776,Jr=33777,Qr=33778,ts=33779,ua=35840,fa=35841,da=35842,pa=35843,ma=36196,xa=37492,ga=37496,_a=37808,va=37809,ba=37810,Ma=37811,ya=37812,Sa=37813,Ea=37814,Ta=37815,Aa=37816,wa=37817,Ra=37818,Ca=37819,Pa=37820,Da=37821,La=36492,Ia=36494,Ua=36495,Na=36283,Fa=36284,Oa=36285,Ba=36286,Th=3200,Ah=3201,wh=0,Rh=1,kn="",$e="srgb",zi="srgb-linear",ss="linear",ee="srgb",pi=7680,Eo=519,Ch=512,Ph=513,Dh=514,jc=515,Lh=516,Ih=517,Uh=518,Nh=519,To=35044,Fh=35048,Ao="300 es",fn=2e3,as=2001;function Kc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){const i=os("canvas");return i.style.display="block",i}const wo={};function Ro(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ft(...i){const t="THREE."+i.shift();console.warn(t,...i)}function me(...i){const t="THREE."+i.shift();console.error(t,...i)}function fr(...i){const t=i.join(" ");t in wo||(wo[t]=!0,Ft(...i))}function Bh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}class Hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Co=1234567;const rr=Math.PI/180,dr=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function ro(i,t){return(i%t+t)%t}function zh(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function kh(i,t,e){return i!==t?(e-i)/(t-i):0}function sr(i,t,e){return(1-e)*i+e*t}function Vh(i,t,e,n){return sr(i,t,1-Math.exp(-e*n))}function Gh(i,t=1){return t-Math.abs(ro(i,t*2)-t)}function Hh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qh(i,t){return i+Math.random()*(t-i)}function Yh(i){return i*(.5-Math.random())}function $h(i){i!==void 0&&(Co=i);let t=Co+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jh(i){return i*rr}function Kh(i){return i*dr}function Zh(i){return(i&i-1)===0&&i!==0}function Jh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function t0(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),p=s((n-t)/2),x=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*h,o*c);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:rr,RAD2DEG:dr,generateUUID:Wi,clamp:Xt,euclideanModulo:ro,mapLinear:zh,inverseLerp:kh,lerp:sr,damp:Vh,pingpong:Gh,smoothstep:Hh,smootherstep:Wh,randInt:Xh,randFloat:qh,randFloatSpread:Yh,seededRandom:$h,degToRad:jh,radToDeg:Kh,isPowerOfTwo:Zh,ceilPowerOfTwo:Jh,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:t0,normalize:Pe,denormalize:Pi};class Zt{constructor(t=0,e=0){Zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],p=s[a+1],x=s[a+2],g=s[a+3];if(o<=0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o>=1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==f||c!==p||h!==x){let m=l*f+c*p+h*x+u*g;m<0&&(f=-f,p=-p,x=-x,g=-g,m=-m);let d=1-o;if(m<.9995){const v=Math.acos(m),S=Math.sin(v);d=Math.sin(d*v)/S,o=Math.sin(o*v)/S,l=l*d+f*o,c=c*d+p*o,h=h*d+x*o,u=u*d+g*o}else{l=l*d+f*o,c=c*d+p*o,h=h*d+x*o,u=u*d+g*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],f=s[a+1],p=s[a+2],x=s[a+3];return t[e]=o*x+h*u+l*p-c*f,t[e+1]=l*x+h*f+c*u-o*p,t[e+2]=c*x+h*p+o*f-l*u,t[e+3]=h*x-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),f=l(n/2),p=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Po.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Po.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ms.copy(this).projectOnVector(t),this.sub(Ms)}reflect(t){return this.sub(Ms.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ms=new F,Po=new ze;class Ot{constructor(t,e,n,r,s,a,o,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],g=r[0],m=r[3],d=r[6],v=r[1],S=r[4],T=r[7],R=r[2],E=r[5],w=r[8];return s[0]=a*g+o*v+l*R,s[3]=a*m+o*S+l*E,s[6]=a*d+o*T+l*w,s[1]=c*g+h*v+u*R,s[4]=c*m+h*S+u*E,s[7]=c*d+h*T+u*w,s[2]=f*g+p*v+x*R,s[5]=f*m+p*S+x*E,s[8]=f*d+p*T+x*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,p=c*s-a*l,x=e*u+n*f+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=u*g,t[1]=(r*c-h*n)*g,t[2]=(o*n-r*a)*g,t[3]=f*g,t[4]=(h*e-r*l)*g,t[5]=(r*s-o*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ys.makeScale(t,e)),this}rotate(t){return this.premultiply(ys.makeRotation(-t)),this}translate(t,e){return this.premultiply(ys.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ys=new Ot,Do=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lo=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){const i={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ee&&(r.r=wn(r.r),r.g=wn(r.g),r.b=wn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kn?ss:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return fr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return fr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zi]:{primaries:t,whitePoint:n,transfer:ss,toXYZ:Do,fromXYZ:Lo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:Do,fromXYZ:Lo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const Kt=e0();function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let mi;class n0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mi===void 0&&(mi=os("canvas")),mi.width=t.width,mi.height=t.height;const r=mi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=os("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=wn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let i0=0;class so{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ss(r[a].image)):s.push(Ss(r[a]))}else s=Ss(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ss(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?n0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}let r0=0;const Es=new F;class Me extends Hi{constructor(t=Me.DEFAULT_IMAGE,e=Me.DEFAULT_MAPPING,n=En,r=En,s=Le,a=Gn,o=Ke,l=Cn,c=Me.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Wi(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Es).x}get height(){return this.source.getSize(Es).y}get depth(){return this.source.getSize(Es).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case rs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case rs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Gc;Me.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,r=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,T=(p+1)/2,R=(d+1)/2,E=(h+f)/4,w=(u+g)/4,L=(x+m)/4;return S>T&&S>R?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=E/n,s=w/n):T>R?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=E/r,s=L/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=w/s,r=L/s),this.set(n,r,s,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class s0 extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Me(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new so(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends s0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zc extends Me{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=We,this.minFilter=We,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class a0 extends Me{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=We,this.minFilter=We,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Je):Je.fromBufferAttribute(s,a),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yi),Tr.subVectors(this.max,Yi),xi.subVectors(t.a,Yi),gi.subVectors(t.b,Yi),_i.subVectors(t.c,Yi),Dn.subVectors(gi,xi),Ln.subVectors(_i,gi),Kn.subVectors(xi,_i);let e=[0,-Dn.z,Dn.y,0,-Ln.z,Ln.y,0,-Kn.z,Kn.y,Dn.z,0,-Dn.x,Ln.z,0,-Ln.x,Kn.z,0,-Kn.x,-Dn.y,Dn.x,0,-Ln.y,Ln.x,0,-Kn.y,Kn.x,0];return!Ts(e,xi,gi,_i,Tr)||(e=[1,0,0,0,1,0,0,0,1],!Ts(e,xi,gi,_i,Tr))?!1:(Ar.crossVectors(Dn,Ln),e=[Ar.x,Ar.y,Ar.z],Ts(e,xi,gi,_i,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const mn=[new F,new F,new F,new F,new F,new F,new F,new F],Je=new F,Er=new fi,xi=new F,gi=new F,_i=new F,Dn=new F,Ln=new F,Kn=new F,Yi=new F,Tr=new F,Ar=new F,Zn=new F;function Ts(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Zn.fromArray(i,s);const o=r.x*Math.abs(Zn.x)+r.y*Math.abs(Zn.y)+r.z*Math.abs(Zn.z),l=t.dot(Zn),c=e.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const o0=new fi,$i=new F,As=new F;class gr{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):o0.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$i.subVectors(t,this.center);const e=$i.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector($i,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(As.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($i.copy(t.center).add(As)),this.expandByPoint($i.copy(t.center).sub(As))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const xn=new F,ws=new F,wr=new F,In=new F,Rs=new F,Rr=new F,Cs=new F;class c0{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ws.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),In.copy(this.origin).sub(ws);const s=t.distanceTo(e)*.5,a=-this.direction.dot(wr),o=In.dot(this.direction),l=-In.dot(wr),c=In.lengthSq(),h=Math.abs(1-a*a);let u,f,p,x;if(h>0)if(u=a*l-o,f=a*o-l,x=s*h,u>=0)if(f>=-x)if(f<=x){const g=1/h;u*=g,f*=g,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ws).addScaledVector(wr,f),p}intersectSphere(t,e){xn.subVectors(t.center,this.origin);const n=xn.dot(this.direction),r=xn.dot(xn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,n,r,s){Rs.subVectors(e,t),Rr.subVectors(n,t),Cs.crossVectors(Rs,Rr);let a=this.direction.dot(Cs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,t);const l=o*this.direction.dot(Rr.crossVectors(In,Rr));if(l<0)return null;const c=o*this.direction.dot(Rs.cross(In));if(c<0||l+c>a)return null;const h=-o*In.dot(Cs);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,r,s,a,o,l,c,h,u,f,p,x,g,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,f,p,x,g,m)}set(t,e,n,r,s,a,o,l,c,h,u,f,p,x,g,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/vi.setFromMatrixColumn(t,0).length(),s=1/vi.setFromMatrixColumn(t,1).length(),a=1/vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,p=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,x=c*h,g=c*u;e[0]=f+g*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,x=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=x*c-p,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+x,e[10]=f-g*u}else if(t.order==="XZY"){const f=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,h0)}lookAt(t,e,n){const r=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Un.crossVectors(n,Ge),Un.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Un.crossVectors(n,Ge)),Un.normalize(),Cr.crossVectors(Ge,Un),r[0]=Un.x,r[4]=Cr.x,r[8]=Ge.x,r[1]=Un.y,r[5]=Cr.y,r[9]=Ge.y,r[2]=Un.z,r[6]=Cr.z,r[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],g=n[6],m=n[10],d=n[14],v=n[3],S=n[7],T=n[11],R=n[15],E=r[0],w=r[4],L=r[8],y=r[12],b=r[1],P=r[5],O=r[9],z=r[13],H=r[2],W=r[6],I=r[10],Y=r[14],k=r[3],Q=r[7],tt=r[11],ut=r[15];return s[0]=a*E+o*b+l*H+c*k,s[4]=a*w+o*P+l*W+c*Q,s[8]=a*L+o*O+l*I+c*tt,s[12]=a*y+o*z+l*Y+c*ut,s[1]=h*E+u*b+f*H+p*k,s[5]=h*w+u*P+f*W+p*Q,s[9]=h*L+u*O+f*I+p*tt,s[13]=h*y+u*z+f*Y+p*ut,s[2]=x*E+g*b+m*H+d*k,s[6]=x*w+g*P+m*W+d*Q,s[10]=x*L+g*O+m*I+d*tt,s[14]=x*y+g*z+m*Y+d*ut,s[3]=v*E+S*b+T*H+R*k,s[7]=v*w+S*P+T*W+R*Q,s[11]=v*L+S*O+T*I+R*tt,s[15]=v*y+S*z+T*Y+R*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],x=t[3],g=t[7],m=t[11],d=t[15];return x*(+s*l*u-r*c*u-s*o*f+n*c*f+r*o*p-n*l*p)+g*(+e*l*p-e*c*f+s*a*f-r*a*p+r*c*h-s*l*h)+m*(+e*c*u-e*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+d*(-r*o*h-e*l*u+e*o*f+r*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],x=t[12],g=t[13],m=t[14],d=t[15],v=u*m*c-g*f*c+g*l*p-o*m*p-u*l*d+o*f*d,S=x*f*c-h*m*c-x*l*p+a*m*p+h*l*d-a*f*d,T=h*g*c-x*u*c+x*o*p-a*g*p-h*o*d+a*u*d,R=x*u*l-h*g*l-x*o*f+a*g*f+h*o*m-a*u*m,E=e*v+n*S+r*T+s*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=v*w,t[1]=(g*f*s-u*m*s-g*r*p+n*m*p+u*r*d-n*f*d)*w,t[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*d+n*l*d)*w,t[3]=(u*l*s-o*f*s-u*r*c+n*f*c+o*r*p-n*l*p)*w,t[4]=S*w,t[5]=(h*m*s-x*f*s+x*r*p-e*m*p-h*r*d+e*f*d)*w,t[6]=(x*l*s-a*m*s-x*r*c+e*m*c+a*r*d-e*l*d)*w,t[7]=(a*f*s-h*l*s+h*r*c-e*f*c-a*r*p+e*l*p)*w,t[8]=T*w,t[9]=(x*u*s-h*g*s-x*n*p+e*g*p+h*n*d-e*u*d)*w,t[10]=(a*g*s-x*o*s+x*n*c-e*g*c-a*n*d+e*o*d)*w,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*p-e*o*p)*w,t[12]=R*w,t[13]=(h*g*r-x*u*r+x*n*f-e*g*f-h*n*m+e*u*m)*w,t[14]=(x*o*r-a*g*r-x*n*l+e*g*l+a*n*m-e*o*m)*w,t[15]=(a*u*r-h*o*r+h*n*l-e*u*l-a*n*f+e*o*f)*w,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,p=s*h,x=s*u,g=a*h,m=a*u,d=o*u,v=l*c,S=l*h,T=l*u,R=n.x,E=n.y,w=n.z;return r[0]=(1-(g+d))*R,r[1]=(p+T)*R,r[2]=(x-S)*R,r[3]=0,r[4]=(p-T)*E,r[5]=(1-(f+d))*E,r[6]=(m+v)*E,r[7]=0,r[8]=(x+S)*w,r[9]=(m-v)*w,r[10]=(1-(f+g))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=vi.set(r[0],r[1],r[2]).length();const a=vi.set(r[4],r[5],r[6]).length(),o=vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Qe.copy(this);const c=1/s,h=1/a,u=1/o;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=u,Qe.elements[9]*=u,Qe.elements[10]*=u,e.setFromRotationMatrix(Qe),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=fn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),p=(n+r)/(n-r);let x,g;if(l)x=s/(a-s),g=a*s/(a-s);else if(o===fn)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===as)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=fn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),p=-(n+r)/(n-r);let x,g;if(l)x=1/(a-s),g=a/(a-s);else if(o===fn)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===as)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const vi=new F,Qe=new re,l0=new F(0,0,0),h0=new F(1,1,1),Un=new F,Cr=new F,Ge=new F,Io=new re,Uo=new ze;class Ne{constructor(t=0,e=0,n=0,r=Ne.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Io.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Io,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uo.setFromEuler(this),this.setFromQuaternion(Uo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ne.DEFAULT_ORDER="XYZ";class Jc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let u0=0;const No=new F,bi=new ze,gn=new re,Pr=new F,ji=new F,f0=new F,d0=new ze,Fo=new F(1,0,0),Oo=new F(0,1,0),Bo=new F(0,0,1),zo={type:"added"},p0={type:"removed"},Mi={type:"childadded",child:null},Ps={type:"childremoved",child:null};class Be extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new F,e=new Ne,n=new ze,r=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new re},normalMatrix:{value:new Ot}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(Fo,t)}rotateY(t){return this.rotateOnAxis(Oo,t)}rotateZ(t){return this.rotateOnAxis(Bo,t)}translateOnAxis(t,e){return No.copy(t).applyQuaternion(this.quaternion),this.position.add(No.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fo,t)}translateY(t){return this.translateOnAxis(Oo,t)}translateZ(t){return this.translateOnAxis(Bo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(ji,Pr,this.up):gn.lookAt(Pr,ji,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),bi.setFromRotationMatrix(gn),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zo),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zo),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,f0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Be.DEFAULT_UP=new F(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new F,_n=new F,Ds=new F,vn=new F,yi=new F,Si=new F,ko=new F,Ls=new F,Is=new F,Us=new F,Ns=new fe,Fs=new fe,Os=new fe;class nn{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),tn.subVectors(t,e),r.cross(tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){tn.subVectors(r,e),_n.subVectors(n,e),Ds.subVectors(t,e);const a=tn.dot(tn),o=tn.dot(_n),l=tn.dot(Ds),c=_n.dot(_n),h=_n.dot(Ds),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,x=(a*h-o*l)*f;return s.set(1-p-x,x,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ns.setScalar(0),Fs.setScalar(0),Os.setScalar(0),Ns.fromBufferAttribute(t,e),Fs.fromBufferAttribute(t,n),Os.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ns,s.x),a.addScaledVector(Fs,s.y),a.addScaledVector(Os,s.z),a}static isFrontFacing(t,e,n,r){return tn.subVectors(n,e),_n.subVectors(t,e),tn.cross(_n).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),tn.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;yi.subVectors(r,n),Si.subVectors(s,n),Ls.subVectors(t,n);const l=yi.dot(Ls),c=Si.dot(Ls);if(l<=0&&c<=0)return e.copy(n);Is.subVectors(t,r);const h=yi.dot(Is),u=Si.dot(Is);if(h>=0&&u<=h)return e.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(yi,a);Us.subVectors(t,s);const p=yi.dot(Us),x=Si.dot(Us);if(x>=0&&p<=x)return e.copy(s);const g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Si,o);const m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return ko.subVectors(s,r),o=(u-h)/(u-h+(p-x)),e.copy(r).addScaledVector(ko,o);const d=1/(m+g+f);return a=g*d,o=f*d,e.copy(n).addScaledVector(yi,a).addScaledVector(Si,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Bs(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Kt.workingColorSpace){if(t=ro(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Bs(a,s,t+1/3),this.g=Bs(a,s,t),this.b=Bs(a,s,t-1/3)}return Kt.colorSpaceToWorking(this,r),this}setStyle(t,e=$e){function n(s){s!==void 0&&parseFloat(s)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=Qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Kt.workingToColorSpace(Te.copy(this),t),Math.round(Xt(Te.r*255,0,255))*65536+Math.round(Xt(Te.g*255,0,255))*256+Math.round(Xt(Te.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Te.copy(this),e);const n=Te.r,r=Te.g,s=Te.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=$e){Kt.workingToColorSpace(Te.copy(this),t);const e=Te.r,n=Te.g,r=Te.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Dr);const n=sr(Nn.h,Dr.h,e),r=sr(Nn.s,Dr.s,e),s=sr(Nn.l,Dr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Te=new Jt;Jt.NAMES=Qc;let m0=0;class ps extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Ui,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ao extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ne,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new F,Lr=new Zt;let x0=0;class Xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=To,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),r=Pe(r,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==To&&(t.usage=this.usage),t}}class tl extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class el extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let g0=0;const Ye=new re,zs=new Be,Ei=new F,He=new fi,Ki=new fi,be=new F;class Re extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kc(t)?el:tl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ot().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return zs.lookAt(t),zs.updateMatrix(),this.applyMatrix4(zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];He.setFromBufferAttribute(s),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(He.min,Ki.min),He.expandByPoint(be),be.addVectors(He.max,Ki.max),He.expandByPoint(be)):(He.expandByPoint(Ki.min),He.expandByPoint(Ki.max))}He.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)be.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(be));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)be.fromBufferAttribute(o,c),l&&(Ei.fromBufferAttribute(t,c),be.add(Ei)),r=Math.max(r,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new F,l[L]=new F;const c=new F,h=new F,u=new F,f=new Zt,p=new Zt,x=new Zt,g=new F,m=new F;function d(L,y,b){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,y),x.fromBufferAttribute(s,b),h.sub(c),u.sub(c),p.sub(f),x.sub(f);const P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),o[L].add(g),o[y].add(g),o[b].add(g),l[L].add(m),l[y].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,y=v.length;L<y;++L){const b=v[L],P=b.start,O=b.count;for(let z=P,H=P+O;z<H;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new F,T=new F,R=new F,E=new F;function w(L){R.fromBufferAttribute(r,L),E.copy(R);const y=o[L];S.copy(y),S.sub(R.multiplyScalar(R.dot(y))).normalize(),T.crossVectors(E,y);const P=T.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,P)}for(let L=0,y=v.length;L<y;++L){const b=v[L],P=b.start,O=b.count;for(let z=P,H=P+O;z<H;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){const x=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new Xe(f,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vo=new re,Jn=new c0,Ir=new gr,Go=new F,Ur=new F,Nr=new F,Fr=new F,ks=new F,Or=new F,Ho=new F,Br=new F;class ye extends Be{constructor(t=new Re,e=new ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Or.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(ks.fromBufferAttribute(u,t),a?Or.addScaledVector(ks,h):Or.addScaledVector(ks.sub(e),h))}e.add(Or)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(s),Jn.copy(t.ray).recast(t.near),!(Ir.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Ir,Go)===null||Jn.origin.distanceToSquared(Go)>(t.far-t.near)**2))&&(Vo.copy(s).invert(),Jn.copy(t.ray).applyMatrix4(Vo),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){const m=f[x],d=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let T=v,R=S;T<R;T+=3){const E=o.getX(T),w=o.getX(T+1),L=o.getX(T+2);r=zr(this,d,t,n,c,h,u,E,w,L),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){const v=o.getX(m),S=o.getX(m+1),T=o.getX(m+2);r=zr(this,a,t,n,c,h,u,v,S,T),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){const m=f[x],d=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let T=v,R=S;T<R;T+=3){const E=T,w=T+1,L=T+2;r=zr(this,d,t,n,c,h,u,E,w,L),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){const v=m,S=m+1,T=m+2;r=zr(this,a,t,n,c,h,u,v,S,T),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function _0(i,t,e,n,r,s,a,o){let l;if(t.side===Ie?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Rn,o),l===null)return null;Br.copy(o),Br.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:i}}function zr(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Ur),i.getVertexPosition(l,Nr),i.getVertexPosition(c,Fr);const h=_0(i,t,e,n,Ur,Nr,Fr,Ho);if(h){const u=new F;nn.getBarycoord(Ho,Ur,Nr,Fr,u),r&&(h.uv=nn.getInterpolatedAttribute(r,o,l,c,u,new Zt)),s&&(h.uv1=nn.getInterpolatedAttribute(s,o,l,c,u,new Zt)),a&&(h.normal=nn.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};nn.getNormal(Ur,Nr,Fr,f.normal),h.face=f,h.barycoord=u}return h}class Pn extends Re{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,p=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,r,a,2),x("x","z","y",1,-1,t,n,-e,r,a,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function x(g,m,d,v,S,T,R,E,w,L,y){const b=T/w,P=R/L,O=T/2,z=R/2,H=E/2,W=w+1,I=L+1;let Y=0,k=0;const Q=new F;for(let tt=0;tt<I;tt++){const ut=tt*P-z;for(let Lt=0;Lt<W;Lt++){const Pt=Lt*b-O;Q[g]=Pt*v,Q[m]=ut*S,Q[d]=H,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[d]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Lt/w),u.push(1-tt/L),Y+=1}}for(let tt=0;tt<L;tt++)for(let ut=0;ut<w;ut++){const Lt=f+ut+W*tt,Pt=f+ut+W*(tt+1),qt=f+(ut+1)+W*(tt+1),$t=f+(ut+1)+W*tt;l.push(Lt,Pt,$t),l.push(Pt,qt,$t),k+=6}o.addGroup(p,k,y),p+=k,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ki(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function De(i){const t={};for(let e=0;e<i.length;e++){const n=ki(i[e]);for(const r in n)t[r]=n[r]}return t}function v0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const b0={clone:ki,merge:De};var M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=v0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class il extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new F,Wo=new Zt,Xo=new Zt;class je extends il{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,Wo,Xo),e.subVectors(Xo,Wo)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(rr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ti=-90,Ai=1;class S0 extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new je(Ti,Ai,t,e);r.layers=this.layers,this.add(r);const s=new je(Ti,Ai,t,e);s.layers=this.layers,this.add(s);const a=new je(Ti,Ai,t,e);a.layers=this.layers,this.add(a);const o=new je(Ti,Ai,t,e);o.layers=this.layers,this.add(o);const l=new je(Ti,Ai,t,e);l.layers=this.layers,this.add(l);const c=new je(Ti,Ai,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===as)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class rl extends Me{constructor(t=[],e=Oi,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class E0 extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new rl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Pn(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:An});s.uniforms.tEquirect.value=e;const a=new ye(r,s),o=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Le),new S0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class dn extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T0={type:"move"};class Vs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class za extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ne,this.environmentIntensity=1,this.environmentRotation=new Ne,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class pr extends Me{constructor(t=null,e=1,n=1,r,s,a,o,l,c=We,h=We,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qo extends Xe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const wi=new re,Yo=new re,kr=[],$o=new fi,A0=new re,Zi=new ye,Ji=new gr;class sl extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,A0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),$o.copy(t.boundingBox).applyMatrix4(wi),this.boundingBox.union($o)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),Ji.copy(t.boundingSphere).applyMatrix4(wi),this.boundingSphere.union(Ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Zi.geometry=this.geometry,Zi.material=this.material,Zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(n),t.ray.intersectsSphere(Ji)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,wi),Yo.multiplyMatrices(n,wi),Zi.matrixWorld=Yo,Zi.raycast(t,kr);for(let a=0,o=kr.length;a<o;a++){const l=kr[a];l.instanceId=s,l.object=this,e.push(l)}kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(r*this.count),r,this.count,ds,un));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gs=new F,w0=new F,R0=new Ot;class ri{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Gs.subVectors(n,e).cross(w0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||R0.getNormalMatrix(t),r=this.coplanarPoint(Gs).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new gr,C0=new Zt(.5,.5),Vr=new F;class al{constructor(t=new ri,e=new ri,n=new ri,r=new ri,s=new ri,a=new ri){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],p=s[7],x=s[8],g=s[9],m=s[10],d=s[11],v=s[12],S=s[13],T=s[14],R=s[15];if(r[0].setComponents(c-a,p-h,d-x,R-v).normalize(),r[1].setComponents(c+a,p+h,d+x,R+v).normalize(),r[2].setComponents(c+o,p+u,d+g,R+S).normalize(),r[3].setComponents(c-o,p-u,d-g,R-S).normalize(),n)r[4].setComponents(l,f,m,T).normalize(),r[5].setComponents(c-l,p-f,d-m,R-T).normalize();else if(r[4].setComponents(c-l,p-f,d-m,R-T).normalize(),e===fn)r[5].setComponents(c+l,p+f,d+m,R+T).normalize();else if(e===as)r[5].setComponents(l,f,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){Qn.center.set(0,0,0);const e=C0.distanceTo(t.center);return Qn.radius=.7071067811865476+e,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Vr.x=r.normal.x>0?t.max.x:t.min.x,Vr.y=r.normal.y>0?t.max.y:t.min.y,Vr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class P0 extends Me{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ol extends Me{constructor(t,e,n=ui,r,s,a,o=We,l=We,c,h=hr,u=1){if(h!==hr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new so(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cl extends Me{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ar extends Re{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],p=[];let x=0;const g=[],m=n/2;let d=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(p,2));function v(){const T=new F,R=new F;let E=0;const w=(e-t)/n;for(let L=0;L<=s;L++){const y=[],b=L/s,P=b*(e-t)+t;for(let O=0;O<=r;O++){const z=O/r,H=z*l+o,W=Math.sin(H),I=Math.cos(H);R.x=P*W,R.y=-b*n+m,R.z=P*I,u.push(R.x,R.y,R.z),T.set(W,w,I).normalize(),f.push(T.x,T.y,T.z),p.push(z,1-b),y.push(x++)}g.push(y)}for(let L=0;L<r;L++)for(let y=0;y<s;y++){const b=g[y][L],P=g[y+1][L],O=g[y+1][L+1],z=g[y][L+1];(t>0||y!==0)&&(h.push(b,P,z),E+=3),(e>0||y!==s-1)&&(h.push(P,O,z),E+=3)}c.addGroup(d,E,0),d+=E}function S(T){const R=x,E=new Zt,w=new F;let L=0;const y=T===!0?t:e,b=T===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),x++;const P=x;for(let O=0;O<=r;O++){const H=O/r*l+o,W=Math.cos(H),I=Math.sin(H);w.x=y*I,w.y=m*b,w.z=y*W,u.push(w.x,w.y,w.z),f.push(0,b,0),E.x=W*.5+.5,E.y=I*.5*b+.5,p.push(E.x,E.y),x++}for(let O=0;O<r;O++){const z=R+O,H=P+O;T===!0?h.push(H,H+1,z):h.push(H+1,H,z),L+=3}c.addGroup(d,L,T===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yn extends Re{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,f=e/l,p=[],x=[],g=[],m=[];for(let d=0;d<h;d++){const v=d*f-a;for(let S=0;S<c;S++){const T=S*u-s;x.push(T,-v,0),g.push(0,0,1),m.push(S/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){const S=v+c*d,T=v+c*(d+1),R=v+1+c*(d+1),E=v+1+c*d;p.push(S,T,E),p.push(T,R,E)}this.setIndex(p),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vi extends Re{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,f=new F,p=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){const v=[],S=d/n;let T=0;d===0&&a===0?T=.5/e:d===n&&l===Math.PI&&(T=-.5/e);for(let R=0;R<=e;R++){const E=R/e;u.x=-t*Math.cos(r+E*s)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(r+E*s)*Math.sin(a+S*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(E+T,1-S),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){const S=h[d][v+1],T=h[d][v],R=h[d+1][v],E=h[d+1][v+1];(d!==0||a>0)&&p.push(S,T,E),(d!==n-1||l<Math.PI)&&p.push(T,R,E)}this.setIndex(p),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class oo extends Re{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],h=new F,u=new F,f=new F;for(let p=0;p<=n;p++)for(let x=0;x<=r;x++){const g=x/r*s,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=r;x++){const g=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,d=(r+1)*(p-1)+x,v=(r+1)*p+x;a.push(g,m,v),a.push(m,d,v)}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class D0 extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class L0 extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ll extends il{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class I0 extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function jo(i,t,e,n){const r=U0(n);switch(e){case Yc:return i*t;case ds:return i*t/r.components*r.byteLength;case to:return i*t/r.components*r.byteLength;case eo:return i*t*2/r.components*r.byteLength;case no:return i*t*2/r.components*r.byteLength;case $c:return i*t*3/r.components*r.byteLength;case Ke:return i*t*4/r.components*r.byteLength;case io:return i*t*4/r.components*r.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:case pa:return Math.max(i,16)*Math.max(t,8)/4;case ua:case da:return Math.max(i,8)*Math.max(t,8)/2;case ma:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case La:case Ia:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Na:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U0(i){switch(i){case Cn:case Hc:return{byteLength:1,components:1};case cr:case Wc:case Gi:return{byteLength:2,components:1};case Ja:case Qa:return{byteLength:2,components:4};case ui:case Za:case un:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ka}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ka);function hl(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function N0(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){const x=u[f],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){const g=u[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,j0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,K0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,su=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,au=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ou=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fu="gl_FragColor = linearToOutputTexel( gl_FragColor );",du=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_u=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Su=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Au=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ru=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Du=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Uu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ou=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ku=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$u=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ju=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ku=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ju=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_f=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Mf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Df=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Nf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Of=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,td=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ed=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,id=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ad=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,od=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ld=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ud=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,md=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bt={alphahash_fragment:F0,alphahash_pars_fragment:O0,alphamap_fragment:B0,alphamap_pars_fragment:z0,alphatest_fragment:k0,alphatest_pars_fragment:V0,aomap_fragment:G0,aomap_pars_fragment:H0,batching_pars_vertex:W0,batching_vertex:X0,begin_vertex:q0,beginnormal_vertex:Y0,bsdfs:$0,iridescence_fragment:j0,bumpmap_pars_fragment:K0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:tu,color_fragment:eu,color_pars_fragment:nu,color_pars_vertex:iu,color_vertex:ru,common:su,cube_uv_reflection_fragment:au,defaultnormal_vertex:ou,displacementmap_pars_vertex:cu,displacementmap_vertex:lu,emissivemap_fragment:hu,emissivemap_pars_fragment:uu,colorspace_fragment:fu,colorspace_pars_fragment:du,envmap_fragment:pu,envmap_common_pars_fragment:mu,envmap_pars_fragment:xu,envmap_pars_vertex:gu,envmap_physical_pars_fragment:Ru,envmap_vertex:_u,fog_vertex:vu,fog_pars_vertex:bu,fog_fragment:Mu,fog_pars_fragment:yu,gradientmap_pars_fragment:Su,lightmap_pars_fragment:Eu,lights_lambert_fragment:Tu,lights_lambert_pars_fragment:Au,lights_pars_begin:wu,lights_toon_fragment:Cu,lights_toon_pars_fragment:Pu,lights_phong_fragment:Du,lights_phong_pars_fragment:Lu,lights_physical_fragment:Iu,lights_physical_pars_fragment:Uu,lights_fragment_begin:Nu,lights_fragment_maps:Fu,lights_fragment_end:Ou,logdepthbuf_fragment:Bu,logdepthbuf_pars_fragment:zu,logdepthbuf_pars_vertex:ku,logdepthbuf_vertex:Vu,map_fragment:Gu,map_pars_fragment:Hu,map_particle_fragment:Wu,map_particle_pars_fragment:Xu,metalnessmap_fragment:qu,metalnessmap_pars_fragment:Yu,morphinstance_vertex:$u,morphcolor_vertex:ju,morphnormal_vertex:Ku,morphtarget_pars_vertex:Zu,morphtarget_vertex:Ju,normal_fragment_begin:Qu,normal_fragment_maps:tf,normal_pars_fragment:ef,normal_pars_vertex:nf,normal_vertex:rf,normalmap_pars_fragment:sf,clearcoat_normal_fragment_begin:af,clearcoat_normal_fragment_maps:of,clearcoat_pars_fragment:cf,iridescence_pars_fragment:lf,opaque_fragment:hf,packing:uf,premultiplied_alpha_fragment:ff,project_vertex:df,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:xf,roughnessmap_pars_fragment:gf,shadowmap_pars_fragment:_f,shadowmap_pars_vertex:vf,shadowmap_vertex:bf,shadowmask_pars_fragment:Mf,skinbase_vertex:yf,skinning_pars_vertex:Sf,skinning_vertex:Ef,skinnormal_vertex:Tf,specularmap_fragment:Af,specularmap_pars_fragment:wf,tonemapping_fragment:Rf,tonemapping_pars_fragment:Cf,transmission_fragment:Pf,transmission_pars_fragment:Df,uv_pars_fragment:Lf,uv_pars_vertex:If,uv_vertex:Uf,worldpos_vertex:Nf,background_vert:Ff,background_frag:Of,backgroundCube_vert:Bf,backgroundCube_frag:zf,cube_vert:kf,cube_frag:Vf,depth_vert:Gf,depth_frag:Hf,distanceRGBA_vert:Wf,distanceRGBA_frag:Xf,equirect_vert:qf,equirect_frag:Yf,linedashed_vert:$f,linedashed_frag:jf,meshbasic_vert:Kf,meshbasic_frag:Zf,meshlambert_vert:Jf,meshlambert_frag:Qf,meshmatcap_vert:td,meshmatcap_frag:ed,meshnormal_vert:nd,meshnormal_frag:id,meshphong_vert:rd,meshphong_frag:sd,meshphysical_vert:ad,meshphysical_frag:od,meshtoon_vert:cd,meshtoon_frag:ld,points_vert:hd,points_frag:ud,shadow_vert:fd,shadow_frag:dd,sprite_vert:pd,sprite_frag:md},ct={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ln={basic:{uniforms:De([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:De([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:De([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:De([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:De([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:De([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:De([ct.points,ct.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:De([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:De([ct.common,ct.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:De([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:De([ct.sprite,ct.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:De([ct.common,ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:De([ct.lights,ct.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};ln.physical={uniforms:De([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const Gr={r:0,b:0,g:0},ti=new Ne,xd=new re;function gd(i,t,e,n,r,s,a){const o=new Jt(0);let l=s===!0?0:1,c,h,u=null,f=0,p=null;function x(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?e:t).get(T)),T}function g(S){let T=!1;const R=x(S);R===null?d(o,l):R&&R.isColor&&(d(R,1),T=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,T){const R=x(T);R&&(R.isCubeTexture||R.mapping===fs)?(h===void 0&&(h=new ye(new Pn(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:ki(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ti.copy(T.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xd.makeRotationFromEuler(ti)),h.material.toneMapped=Kt.getTransfer(R.colorSpace)!==ee,(u!==R||f!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ye(new Yn(2,2),new Ue({name:"BackgroundMaterial",uniforms:ki(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(R.colorSpace)!==ee,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,T){S.getRGB(Gr,nl(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,T,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,T=1){o.set(S),l=T,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(o,l)},render:g,addToRenderList:m,dispose:v}}function _d(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(b,P,O,z,H){let W=!1;const I=u(z,O,P);s!==I&&(s=I,c(s.object)),W=p(b,z,O,H),W&&x(b,z,O,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,T(b,P,O,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,O){const z=O.wireframe===!0;let H=n[b.id];H===void 0&&(H={},n[b.id]=H);let W=H[P.id];W===void 0&&(W={},H[P.id]=W);let I=W[z];return I===void 0&&(I=f(l()),W[z]=I),I}function f(b){const P=[],O=[],z=[];for(let H=0;H<e;H++)P[H]=0,O[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:z,object:b,attributes:{},index:null}}function p(b,P,O,z){const H=s.attributes,W=P.attributes;let I=0;const Y=O.getAttributes();for(const k in Y)if(Y[k].location>=0){const tt=H[k];let ut=W[k];if(ut===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),tt===void 0||tt.attribute!==ut||ut&&tt.data!==ut.data)return!0;I++}return s.attributesNum!==I||s.index!==z}function x(b,P,O,z){const H={},W=P.attributes;let I=0;const Y=O.getAttributes();for(const k in Y)if(Y[k].location>=0){let tt=W[k];tt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));const ut={};ut.attribute=tt,tt&&tt.data&&(ut.data=tt.data),H[k]=ut,I++}s.attributes=H,s.attributesNum=I,s.index=z}function g(){const b=s.newAttributes;for(let P=0,O=b.length;P<O;P++)b[P]=0}function m(b){d(b,0)}function d(b,P){const O=s.newAttributes,z=s.enabledAttributes,H=s.attributeDivisors;O[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),H[b]!==P&&(i.vertexAttribDivisor(b,P),H[b]=P)}function v(){const b=s.newAttributes,P=s.enabledAttributes;for(let O=0,z=P.length;O<z;O++)P[O]!==b[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function S(b,P,O,z,H,W,I){I===!0?i.vertexAttribIPointer(b,P,O,H,W):i.vertexAttribPointer(b,P,O,z,H,W)}function T(b,P,O,z){g();const H=z.attributes,W=O.getAttributes(),I=P.defaultAttributeValues;for(const Y in W){const k=W[Y];if(k.location>=0){let Q=H[Y];if(Q===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){const tt=Q.normalized,ut=Q.itemSize,Lt=t.get(Q);if(Lt===void 0)continue;const Pt=Lt.buffer,qt=Lt.type,$t=Lt.bytesPerElement,q=qt===i.INT||qt===i.UNSIGNED_INT||Q.gpuType===Za;if(Q.isInterleavedBufferAttribute){const $=Q.data,dt=$.stride,It=Q.offset;if($.isInstancedInterleavedBuffer){for(let bt=0;bt<k.locationSize;bt++)d(k.location+bt,$.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let bt=0;bt<k.locationSize;bt++)m(k.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let bt=0;bt<k.locationSize;bt++)S(k.location+bt,ut/k.locationSize,qt,tt,dt*$t,(It+ut/k.locationSize*bt)*$t,q)}else{if(Q.isInstancedBufferAttribute){for(let $=0;$<k.locationSize;$++)d(k.location+$,Q.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let $=0;$<k.locationSize;$++)m(k.location+$);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let $=0;$<k.locationSize;$++)S(k.location+$,ut/k.locationSize,qt,tt,ut*$t,ut/k.locationSize*$*$t,q)}}else if(I!==void 0){const tt=I[Y];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(k.location,tt);break;case 3:i.vertexAttrib3fv(k.location,tt);break;case 4:i.vertexAttrib4fv(k.location,tt);break;default:i.vertexAttrib1fv(k.location,tt)}}}}v()}function R(){L();for(const b in n){const P=n[b];for(const O in P){const z=P[O];for(const H in z)h(z[H].object),delete z[H];delete P[O]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const O in P){const z=P[O];for(const H in z)h(z[H].object),delete z[H];delete P[O]}delete n[b.id]}function w(b){for(const P in n){const O=n[P];if(O[b.id]===void 0)continue;const z=O[b.id];for(const H in z)h(z[H].object),delete z[H];delete O[b.id]}}function L(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function vd(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bd(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==Ke&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const L=w===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Cn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==un&&!L)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:R,maxSamples:E}}function Md(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new ri,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||x===null||x.length===0||s&&!m)s?h(null):c();else{const v=s?0:n,S=v*4;let T=d.clippingState||null;l.value=T,T=h(x,f,S,p);for(let R=0;R!==S;++R)T[R]=e[R];d.clippingState=T,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,x!==!0||m===null){const d=p+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,T=p;S!==g;++S,T+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function yd(i){let t=new WeakMap;function e(a,o){return o===la?a.mapping=Oi:o===ha&&(a.mapping=Bi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===la||o===ha)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new E0(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Hn=4,Ko=[.125,.215,.35,.446,.526,.582],ci=20,Sd=256,Qi=new ll,Zo=new Jt;let Hs=null,Ws=0,Xs=0,qs=!1;const Ed=new F;class Jo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=Ed}=s;Hs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),Xs=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hs,Ws,Xs),this._renderer.xr.enabled=qs,t.scissorTest=!1,Ri(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oi||t.mapping===Bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),Xs=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:Gi,format:Ke,colorSpace:zi,depthBuffer:!1},r=Qo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qo(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Td(s)),this._blurMaterial=wd(s,t,e),this._ggxMaterial=Ad(s,t,e)}return r}_compileMaterial(t){const e=new ye(new Re,t);this._renderer.compile(e,Qi)}_sceneToCubeUV(t,e,n,r,s){const l=new je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Zo),u.toneMapping=Wn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ye(new Pn,new ao({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,m=g.material;let d=!1;const v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,d=!0):(m.color.copy(Zo),d=!0);for(let S=0;S<6;S++){const T=S%3;T===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):T===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));const R=this._cubeSize;Ri(r,T*R,S>2?R:0,R,R),u.setRenderTarget(r),d&&u.render(g,l),u.render(t,l)}u.toneMapping=p,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Oi||t.mapping===Bi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ri(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Qi)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=.05+c*.95,p=u*f,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-Hn?n-x+Hn:0),d=4*(this._cubeSize-g);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,Ri(s,m,d,3*g,2*g),r.setRenderTarget(s),r.render(o,Qi),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=x-n,Ri(t,m,d,3*g,2*g),r.setRenderTarget(t),r.render(o,Qi)}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&me("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[r];u.material=c;const f=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ci-1),g=s/x,m=isFinite(s)?1+Math.floor(h*g):ci;m>ci&&Ft(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const d=[];let v=0;for(let w=0;w<ci;++w){const L=w/g,y=Math.exp(-L*L/2);d.push(y),w===0?v+=y:w<m&&(v+=2*y)}for(let w=0;w<d.length;w++)d[w]=d[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=x,f.mipInt.value=S-n;const T=this._sizeLods[r],R=3*T*(r>S-Hn?r-S+Hn:0),E=4*(this._cubeSize-T);Ri(e,R,E,3*T,2*T),l.setRenderTarget(e),l.render(u,Qi)}}function Td(i){const t=[],e=[],n=[];let r=i;const s=i-Hn+1+Ko.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Hn?l=Ko[a-i+Hn-1]:a===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,d=1,v=new Float32Array(g*x*p),S=new Float32Array(m*x*p),T=new Float32Array(d*x*p);for(let E=0;E<p;E++){const w=E%3*2/3-1,L=E>2?0:-1,y=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];v.set(y,g*x*E),S.set(f,m*x*E);const b=[E,E,E,E,E,E];T.set(b,d*x*E)}const R=new Re;R.setAttribute("position",new Xe(v,g)),R.setAttribute("uv",new Xe(S,m)),R.setAttribute("faceIndex",new Xe(T,d)),n.push(new ye(R,null)),r>Hn&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Qo(i,t,e){const n=new pn(i,t,e);return n.texture.mapping=fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ri(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Ad(i,t,e){return new Ue({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Sd,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ms(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function wd(i,t,e){const n=new Float32Array(ci),r=new F(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ms(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function tc(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ms(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function ec(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ms(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function ms(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===la||l===ha,h=l===Oi||l===Bi;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Jo(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&r(p)?(e===null&&(e=new Jo(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Cd(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&fr("WebGLRenderer: "+n+" extension not supported."),r}}}function Pd(i,t,e,n){const r={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(t.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,x=u.attributes.position;let g=0;if(p!==null){const v=p.array;g=p.version;for(let S=0,T=v.length;S<T;S+=3){const R=v[S+0],E=v[S+1],w=v[S+2];f.push(R,E,E,w,w,R)}}else if(x!==void 0){const v=x.array;g=x.version;for(let S=0,T=v.length/3-1;S<T;S+=3){const R=S+0,E=S+1,w=S+2;f.push(R,E,E,w,w,R)}}else return;const m=new(Kc(f)?el:tl)(f,1);m.version=g;const d=s.get(u);d&&t.remove(d),s.set(u,m)}function h(u){const f=s.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Dd(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*a),e.update(p,n,1)}function c(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,f*a,x),e.update(p,n,x))}function h(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,n,1)}function u(f,p,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,g,0,x);let d=0;for(let v=0;v<x;v++)d+=p[v]*g[v];e.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ld(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Id(i,t,e){const n=new WeakMap,r=new fe;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let T=o.attributes.position.count*S,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*R*4*u),w=new Zc(E,T,R,u);w.type=un,w.needsUpdate=!0;const L=S*4;for(let b=0;b<u;b++){const P=m[b],O=d[b],z=v[b],H=T*R*4*b;for(let W=0;W<P.count;W++){const I=W*L;p===!0&&(r.fromBufferAttribute(P,W),E[H+I+0]=r.x,E[H+I+1]=r.y,E[H+I+2]=r.z,E[H+I+3]=0),x===!0&&(r.fromBufferAttribute(O,W),E[H+I+4]=r.x,E[H+I+5]=r.y,E[H+I+6]=r.z,E[H+I+7]=0),g===!0&&(r.fromBufferAttribute(z,W),E[H+I+8]=r.x,E[H+I+9]=r.y,E[H+I+10]=r.z,E[H+I+11]=z.itemSize===4?r.w:1)}}f={count:u,texture:w,size:new Zt(T,R)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Ud(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const ul=new Me,nc=new ol(1,1),fl=new Zc,dl=new a0,pl=new rl,ic=[],rc=[],sc=new Float32Array(16),ac=new Float32Array(9),oc=new Float32Array(4);function Xi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=ic[r];if(s===void 0&&(s=new Float32Array(r),ic[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xs(i,t){let e=rc[t];e===void 0&&(e=new Int32Array(t),rc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function Od(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function Bd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function zd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;oc.set(n),i.uniformMatrix2fv(this.addr,!1,oc),ve(e,n)}}function kd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;ac.set(n),i.uniformMatrix3fv(this.addr,!1,ac),ve(e,n)}}function Vd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;sc.set(n),i.uniformMatrix4fv(this.addr,!1,sc),ve(e,n)}}function Gd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function Wd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Xd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function qd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function $d(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function jd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function Kd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(nc.compareFunction=jc,s=nc):s=ul,e.setTexture2D(t||s,r)}function Zd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||dl,r)}function Jd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||pl,r)}function Qd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||fl,r)}function tp(i){switch(i){case 5126:return Nd;case 35664:return Fd;case 35665:return Od;case 35666:return Bd;case 35674:return zd;case 35675:return kd;case 35676:return Vd;case 5124:case 35670:return Gd;case 35667:case 35671:return Hd;case 35668:case 35672:return Wd;case 35669:case 35673:return Xd;case 5125:return qd;case 36294:return Yd;case 36295:return $d;case 36296:return jd;case 35678:case 36198:case 36298:case 36306:case 35682:return Kd;case 35679:case 36299:case 36307:return Zd;case 35680:case 36300:case 36308:case 36293:return Jd;case 36289:case 36303:case 36311:case 36292:return Qd}}function ep(i,t){i.uniform1fv(this.addr,t)}function np(i,t){const e=Xi(t,this.size,2);i.uniform2fv(this.addr,e)}function ip(i,t){const e=Xi(t,this.size,3);i.uniform3fv(this.addr,e)}function rp(i,t){const e=Xi(t,this.size,4);i.uniform4fv(this.addr,e)}function sp(i,t){const e=Xi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ap(i,t){const e=Xi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function op(i,t){const e=Xi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cp(i,t){i.uniform1iv(this.addr,t)}function lp(i,t){i.uniform2iv(this.addr,t)}function hp(i,t){i.uniform3iv(this.addr,t)}function up(i,t){i.uniform4iv(this.addr,t)}function fp(i,t){i.uniform1uiv(this.addr,t)}function dp(i,t){i.uniform2uiv(this.addr,t)}function pp(i,t){i.uniform3uiv(this.addr,t)}function mp(i,t){i.uniform4uiv(this.addr,t)}function xp(i,t,e){const n=this.cache,r=t.length,s=xs(e,r);_e(n,s)||(i.uniform1iv(this.addr,s),ve(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||ul,s[a])}function gp(i,t,e){const n=this.cache,r=t.length,s=xs(e,r);_e(n,s)||(i.uniform1iv(this.addr,s),ve(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||dl,s[a])}function _p(i,t,e){const n=this.cache,r=t.length,s=xs(e,r);_e(n,s)||(i.uniform1iv(this.addr,s),ve(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||pl,s[a])}function vp(i,t,e){const n=this.cache,r=t.length,s=xs(e,r);_e(n,s)||(i.uniform1iv(this.addr,s),ve(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||fl,s[a])}function bp(i){switch(i){case 5126:return ep;case 35664:return np;case 35665:return ip;case 35666:return rp;case 35674:return sp;case 35675:return ap;case 35676:return op;case 5124:case 35670:return cp;case 35667:case 35671:return lp;case 35668:case 35672:return hp;case 35669:case 35673:return up;case 5125:return fp;case 36294:return dp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return xp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return vp}}class Mp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tp(e.type)}}class yp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bp(e.type)}}class Sp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Ys=/(\w+)(\])?(\[|\.)?/g;function cc(i,t){i.seq.push(t),i.map[t.id]=t}function Ep(i,t,e){const n=i.name,r=n.length;for(Ys.lastIndex=0;;){const s=Ys.exec(n),a=Ys.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){cc(e,c===void 0?new Mp(o,i,t):new yp(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Sp(o),cc(e,u)),e=u}}}class es{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Ep(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function lc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Tp=37297;let Ap=0;function wp(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const hc=new Ot;function Rp(i){Kt._getMatrix(hc,Kt.workingColorSpace,i);const t=`mat3( ${hc.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case ss:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+wp(i.getShaderSource(t),o)}else return s}function Cp(i,t){const e=Rp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pp(i,t){let e;switch(t){case gh:e="Linear";break;case _h:e="Reinhard";break;case vh:e="Cineon";break;case bh:e="ACESFilmic";break;case yh:e="AgX";break;case Sh:e="Neutral";break;case Mh:e="Custom";break;default:Ft("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Hr=new F;function Dp(){Kt.getLuminanceCoefficients(Hr);const i=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Ip(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Up(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function er(i){return i!==""}function fc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Np=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(i){return i.replace(Np,Op)}const Fp=new Map;function Op(i,t){let e=Bt[t];if(e===void 0){const n=Fp.get(t);if(n!==void 0)e=Bt[n],Ft('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ka(e)}const Bp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(i){return i.replace(Bp,zp)}function zp(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function kp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Vp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Oi:case Bi:t="ENVMAP_TYPE_CUBE";break;case fs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gp(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bi&&(t="ENVMAP_MODE_REFRACTION"),t}function Hp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case mh:t="ENVMAP_BLENDING_MIX";break;case xh:t="ENVMAP_BLENDING_ADD";break}return t}function Wp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xp(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=kp(e),c=Vp(e),h=Gp(e),u=Hp(e),f=Wp(e),p=Lp(e),x=Ip(s),g=r.createProgram();let m,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(er).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(er).join(`
`),d.length>0&&(d+=`
`)):(m=[mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),d=[mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?Pp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Cp("linearToOutputTexel",e.outputColorSpace),Dp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=ka(a),a=fc(a,e),a=dc(a,e),o=ka(o),o=fc(o,e),o=dc(o,e),a=pc(a),o=pc(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=v+m+a,T=v+d+o,R=lc(r,r.VERTEX_SHADER,S),E=lc(r,r.FRAGMENT_SHADER,T);r.attachShader(g,R),r.attachShader(g,E),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(P){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(g)||"",z=r.getShaderInfoLog(R)||"",H=r.getShaderInfoLog(E)||"",W=O.trim(),I=z.trim(),Y=H.trim();let k=!0,Q=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,R,E);else{const tt=uc(r,R,"vertex"),ut=uc(r,E,"fragment");me("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+tt+`
`+ut)}else W!==""?Ft("WebGLProgram: Program Info Log:",W):(I===""||Y==="")&&(Q=!1);Q&&(P.diagnostics={runnable:k,programLog:W,vertexShader:{log:I,prefix:m},fragmentShader:{log:Y,prefix:d}})}r.deleteShader(R),r.deleteShader(E),L=new es(r,g),y=Up(r,g)}let L;this.getUniforms=function(){return L===void 0&&w(this),L};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,Tp)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ap++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=E,this}let qp=0;class Yp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $p(t),e.set(t,n)),n}}class $p{constructor(t){this.id=qp++,this.code=t,this.usedTimes=0}}function jp(i,t,e,n,r,s,a){const o=new Jc,l=new Yp,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,P,O,z){const H=O.fog,W=z.geometry,I=y.isMeshStandardMaterial?O.environment:null,Y=(y.isMeshStandardMaterial?e:t).get(y.envMap||I),k=Y&&Y.mapping===fs?Y.image.height:null,Q=x[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&Ft("WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=tt!==void 0?tt.length:0;let Lt=0;W.morphAttributes.position!==void 0&&(Lt=1),W.morphAttributes.normal!==void 0&&(Lt=2),W.morphAttributes.color!==void 0&&(Lt=3);let Pt,qt,$t,q;if(Q){const Qt=ln[Q];Pt=Qt.vertexShader,qt=Qt.fragmentShader}else Pt=y.vertexShader,qt=y.fragmentShader,l.update(y),$t=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);const $=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),It=z.isInstancedMesh===!0,bt=z.isBatchedMesh===!0,Vt=!!y.map,Se=!!y.matcap,kt=!!Y,ae=!!y.aoMap,C=!!y.lightMap,Gt=!!y.bumpMap,Ht=!!y.normalMap,ie=!!y.displacementMap,_t=!!y.emissiveMap,oe=!!y.metalnessMap,St=!!y.roughnessMap,Nt=y.anisotropy>0,A=y.clearcoat>0,_=y.dispersion>0,B=y.iridescence>0,j=y.sheen>0,J=y.transmission>0,X=Nt&&!!y.anisotropyMap,Mt=A&&!!y.clearcoatMap,lt=A&&!!y.clearcoatNormalMap,Et=A&&!!y.clearcoatRoughnessMap,vt=B&&!!y.iridescenceMap,et=B&&!!y.iridescenceThicknessMap,st=j&&!!y.sheenColorMap,Rt=j&&!!y.sheenRoughnessMap,At=!!y.specularMap,pt=!!y.specularColorMap,Dt=!!y.specularIntensityMap,D=J&&!!y.transmissionMap,ht=J&&!!y.thicknessMap,at=!!y.gradientMap,ot=!!y.alphaMap,it=y.alphaTest>0,K=!!y.alphaHash,xt=!!y.extensions;let Ut=Wn;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ut=i.toneMapping);const se={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Pt,fragmentShader:qt,defines:y.defines,customVertexShaderID:$t,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:bt,batchingColor:bt&&z._colorsTexture!==null,instancing:It,instancingColor:It&&z.instanceColor!==null,instancingMorph:It&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:zi,alphaToCoverage:!!y.alphaToCoverage,map:Vt,matcap:Se,envMap:kt,envMapMode:kt&&Y.mapping,envMapCubeUVHeight:k,aoMap:ae,lightMap:C,bumpMap:Gt,normalMap:Ht,displacementMap:f&&ie,emissiveMap:_t,normalMapObjectSpace:Ht&&y.normalMapType===Rh,normalMapTangentSpace:Ht&&y.normalMapType===wh,metalnessMap:oe,roughnessMap:St,anisotropy:Nt,anisotropyMap:X,clearcoat:A,clearcoatMap:Mt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Et,dispersion:_,iridescence:B,iridescenceMap:vt,iridescenceThicknessMap:et,sheen:j,sheenColorMap:st,sheenRoughnessMap:Rt,specularMap:At,specularColorMap:pt,specularIntensityMap:Dt,transmission:J,transmissionMap:D,thicknessMap:ht,gradientMap:at,opaque:y.transparent===!1&&y.blending===Ui&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:it,alphaHash:K,combine:y.combine,mapUv:Vt&&g(y.map.channel),aoMapUv:ae&&g(y.aoMap.channel),lightMapUv:C&&g(y.lightMap.channel),bumpMapUv:Gt&&g(y.bumpMap.channel),normalMapUv:Ht&&g(y.normalMap.channel),displacementMapUv:ie&&g(y.displacementMap.channel),emissiveMapUv:_t&&g(y.emissiveMap.channel),metalnessMapUv:oe&&g(y.metalnessMap.channel),roughnessMapUv:St&&g(y.roughnessMap.channel),anisotropyMapUv:X&&g(y.anisotropyMap.channel),clearcoatMapUv:Mt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:et&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:st&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&g(y.sheenRoughnessMap.channel),specularMapUv:At&&g(y.specularMap.channel),specularColorMapUv:pt&&g(y.specularColorMap.channel),specularIntensityMapUv:Dt&&g(y.specularIntensityMap.channel),transmissionMapUv:D&&g(y.transmissionMap.channel),thicknessMapUv:ht&&g(y.thicknessMap.channel),alphaMapUv:ot&&g(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ht||Nt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(Vt||ot),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Lt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Vt&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===ee,decodeVideoTextureEmissive:_t&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===Ie,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&y.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function d(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(v(b,y),S(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function S(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function T(y){const b=x[y.type];let P;if(b){const O=ln[b];P=b0.clone(O.uniforms)}else P=y.uniforms;return P}function R(y,b){let P;for(let O=0,z=h.length;O<z;O++){const H=h[O];if(H.cacheKey===b){P=H,++P.usedTimes;break}}return P===void 0&&(P=new Xp(i,b,y,s),h.push(P)),P}function E(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:T,acquireProgram:R,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:L}}function Kp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u,f,p,x,g,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=g,d.group=m),t++,d}function o(u,f,p,x,g,m){const d=a(u,f,p,x,g,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):e.push(d)}function l(u,f,p,x,g,m){const d=a(u,f,p,x,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||Zp),n.length>1&&n.sort(f||xc),r.length>1&&r.sort(f||xc)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function Jp(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new gc,i.set(n,[a])):r>=s.length?(a=new gc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Jt};break;case"SpotLight":e={position:new F,direction:new F,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function tm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let em=0;function nm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function im(i){const t=new Qp,e=tm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const r=new F,s=new re,a=new re;function o(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,v=0,S=0,T=0,R=0,E=0,w=0;c.sort(nm);for(let y=0,b=c.length;y<b;y++){const P=c[y],O=P.color,z=P.intensity,H=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*z,u+=O.g*z,f+=O.b*z;else if(P.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(P.sh.coefficients[I],z);w++}else if(P.isDirectionalLight){const I=t.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,k=e.get(P);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=P.shadow.matrix,v++}n.directional[p]=I,p++}else if(P.isSpotLight){const I=t.get(P);I.position.setFromMatrixPosition(P.matrixWorld),I.color.copy(O).multiplyScalar(z),I.distance=H,I.coneCos=Math.cos(P.angle),I.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),I.decay=P.decay,n.spot[g]=I;const Y=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,Y.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[g]=Y.matrix,P.castShadow){const k=e.get(P);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=W,T++}g++}else if(P.isRectAreaLight){const I=t.get(P);I.color.copy(O).multiplyScalar(z),I.halfWidth.set(P.width*.5,0,0),I.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=I,m++}else if(P.isPointLight){const I=t.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),I.distance=P.distance,I.decay=P.decay,P.castShadow){const Y=P.shadow,k=e.get(P);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=P.shadow.matrix,S++}n.point[x]=I,x++}else if(P.isHemisphereLight){const I=t.get(P);I.skyColor.copy(P.color).multiplyScalar(z),I.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[d]=I,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==x||L.spotLength!==g||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==v||L.numPointShadows!==S||L.numSpotShadows!==T||L.numSpotMaps!==R||L.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=T+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,L.directionalLength=p,L.pointLength=x,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=v,L.numPointShadows=S,L.numSpotShadows=T,L.numSpotMaps=R,L.numLightProbes=w,n.version=em++)}function l(c,h){let u=0,f=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){const S=c[d];if(S.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),u++}else if(S.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function _c(i){const t=new im(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function rm(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new _c(i),t.set(r,[o])):s>=a.length?(o=new _c(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,am=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function om(i,t,e){let n=new al;const r=new Zt,s=new Zt,a=new fe,o=new D0({depthPacking:Ah}),l=new L0,c={},h=e.maxTextureSize,u={[Rn]:Ie,[Ie]:Rn,[hn]:hn},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:sm,fragmentShader:am}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const x=new Re;x.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ye(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let d=this.type;this.render=function(E,w,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(An),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=d!==Mn&&this.type===Mn,H=d===Mn&&this.type!==Mn;for(let W=0,I=E.length;W<I;W++){const Y=E[W],k=Y.shadow;if(k===void 0){Ft("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const Q=k.getFrameExtents();if(r.multiply(Q),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,k.mapSize.y=s.y)),k.map===null||z===!0||H===!0){const ut=this.type!==Mn?{minFilter:We,magFilter:We}:{};k.map!==null&&k.map.dispose(),k.map=new pn(r.x,r.y,ut),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const tt=k.getViewportCount();for(let ut=0;ut<tt;ut++){const Lt=k.getViewport(ut);a.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),O.viewport(a),k.updateMatrices(Y,ut),n=k.getFrustum(),T(w,L,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===Mn&&v(k,L),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,P)};function v(E,w){const L=t.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pn(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,L,f,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,L,p,g,null)}function S(E,w,L,y){let b=null;const P=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=L.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const O=b.uuid,z=w.uuid;let H=c[O];H===void 0&&(H={},c[O]=H);let W=H[z];W===void 0&&(W=b.clone(),H[z]=W,w.addEventListener("dispose",R)),b=W}if(b.visible=w.visible,b.wireframe=w.wireframe,y===Mn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=i.properties.get(b);O.light=L}return b}function T(E,w,L,y,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Mn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const z=t.update(E),H=E.material;if(Array.isArray(H)){const W=z.groups;for(let I=0,Y=W.length;I<Y;I++){const k=W[I],Q=H[k.materialIndex];if(Q&&Q.visible){const tt=S(E,Q,y,b);E.onBeforeShadow(i,E,w,L,z,tt,k),i.renderBufferDirect(L,null,z,tt,E,k),E.onAfterShadow(i,E,w,L,z,tt,k)}}}else if(H.visible){const W=S(E,H,y,b);E.onBeforeShadow(i,E,w,L,z,W,null),i.renderBufferDirect(L,null,z,W,E,null),E.onAfterShadow(i,E,w,L,z,W,null)}}const O=E.children;for(let z=0,H=O.length;z<H;z++)T(O[z],w,L,y,b)}function R(E){E.target.removeEventListener("dispose",R);for(const L in c){const y=c[L],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const cm={[na]:ia,[ra]:oa,[sa]:ca,[Fi]:aa,[ia]:na,[oa]:ra,[ca]:sa,[aa]:Fi};function lm(i,t){function e(){let D=!1;const ht=new fe;let at=null;const ot=new fe(0,0,0,0);return{setMask:function(it){at!==it&&!D&&(i.colorMask(it,it,it,it),at=it)},setLocked:function(it){D=it},setClear:function(it,K,xt,Ut,se){se===!0&&(it*=Ut,K*=Ut,xt*=Ut),ht.set(it,K,xt,Ut),ot.equals(ht)===!1&&(i.clearColor(it,K,xt,Ut),ot.copy(ht))},reset:function(){D=!1,at=null,ot.set(-1,0,0,0)}}}function n(){let D=!1,ht=!1,at=null,ot=null,it=null;return{setReversed:function(K){if(ht!==K){const xt=t.get("EXT_clip_control");K?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),ht=K;const Ut=it;it=null,this.setClear(Ut)}},getReversed:function(){return ht},setTest:function(K){K?$(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(K){at!==K&&!D&&(i.depthMask(K),at=K)},setFunc:function(K){if(ht&&(K=cm[K]),ot!==K){switch(K){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case ra:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case sa:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=K}},setLocked:function(K){D=K},setClear:function(K){it!==K&&(ht&&(K=1-K),i.clearDepth(K),it=K)},reset:function(){D=!1,at=null,ot=null,it=null,ht=!1}}}function r(){let D=!1,ht=null,at=null,ot=null,it=null,K=null,xt=null,Ut=null,se=null;return{setTest:function(Qt){D||(Qt?$(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Qt){ht!==Qt&&!D&&(i.stencilMask(Qt),ht=Qt)},setFunc:function(Qt,sn,Ze){(at!==Qt||ot!==sn||it!==Ze)&&(i.stencilFunc(Qt,sn,Ze),at=Qt,ot=sn,it=Ze)},setOp:function(Qt,sn,Ze){(K!==Qt||xt!==sn||Ut!==Ze)&&(i.stencilOp(Qt,sn,Ze),K=Qt,xt=sn,Ut=Ze)},setLocked:function(Qt){D=Qt},setClear:function(Qt){se!==Qt&&(i.clearStencil(Qt),se=Qt)},reset:function(){D=!1,ht=null,at=null,ot=null,it=null,K=null,xt=null,Ut=null,se=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,v=null,S=null,T=null,R=null,E=null,w=new Jt(0,0,0),L=0,y=!1,b=null,P=null,O=null,z=null,H=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,Y=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),I=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),I=Y>=2);let Q=null,tt={};const ut=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Pt=new fe().fromArray(ut),qt=new fe().fromArray(Lt);function $t(D,ht,at,ot){const it=new Uint8Array(4),K=i.createTexture();i.bindTexture(D,K),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<at;xt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(ht+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return K}const q={};q[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Fi),Gt(!1),Ht(bo),$(i.CULL_FACE),ae(An);function $(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function dt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function It(D,ht){return u[D]!==ht?(i.bindFramebuffer(D,ht),u[D]=ht,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function bt(D,ht){let at=p,ot=!1;if(D){at=f.get(ht),at===void 0&&(at=[],f.set(ht,at));const it=D.textures;if(at.length!==it.length||at[0]!==i.COLOR_ATTACHMENT0){for(let K=0,xt=it.length;K<xt;K++)at[K]=i.COLOR_ATTACHMENT0+K;at.length=it.length,ot=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ot=!0);ot&&i.drawBuffers(at)}function Vt(D){return x!==D?(i.useProgram(D),x=D,!0):!1}const Se={[oi]:i.FUNC_ADD,[Jl]:i.FUNC_SUBTRACT,[Ql]:i.FUNC_REVERSE_SUBTRACT};Se[th]=i.MIN,Se[eh]=i.MAX;const kt={[nh]:i.ZERO,[ih]:i.ONE,[rh]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[hh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[ah]:i.DST_ALPHA,[sh]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[lh]:i.ONE_MINUS_DST_COLOR,[oh]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[dh]:i.CONSTANT_ALPHA,[ph]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(D,ht,at,ot,it,K,xt,Ut,se,Qt){if(D===An){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),D!==Zl){if(D!==m||Qt!==y){if((d!==oi||T!==oi)&&(i.blendEquation(i.FUNC_ADD),d=oi,T=oi),Qt)switch(D){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.ONE,i.ONE);break;case yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case So:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",D);break}else switch(D){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yo:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",D);break}v=null,S=null,R=null,E=null,w.set(0,0,0),L=0,m=D,y=Qt}return}it=it||ht,K=K||at,xt=xt||ot,(ht!==d||it!==T)&&(i.blendEquationSeparate(Se[ht],Se[it]),d=ht,T=it),(at!==v||ot!==S||K!==R||xt!==E)&&(i.blendFuncSeparate(kt[at],kt[ot],kt[K],kt[xt]),v=at,S=ot,R=K,E=xt),(Ut.equals(w)===!1||se!==L)&&(i.blendColor(Ut.r,Ut.g,Ut.b,se),w.copy(Ut),L=se),m=D,y=!1}function C(D,ht){D.side===hn?dt(i.CULL_FACE):$(i.CULL_FACE);let at=D.side===Ie;ht&&(at=!at),Gt(at),D.blending===Ui&&D.transparent===!1?ae(An):ae(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const ot=D.stencilWrite;o.setTest(ot),ot&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_t(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function Ht(D){D!==$l?($(i.CULL_FACE),D!==P&&(D===bo?i.cullFace(i.BACK):D===jl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),P=D}function ie(D){D!==O&&(I&&i.lineWidth(D),O=D)}function _t(D,ht,at){D?($(i.POLYGON_OFFSET_FILL),(z!==ht||H!==at)&&(i.polygonOffset(ht,at),z=ht,H=at)):dt(i.POLYGON_OFFSET_FILL)}function oe(D){D?$(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function St(D){D===void 0&&(D=i.TEXTURE0+W-1),Q!==D&&(i.activeTexture(D),Q=D)}function Nt(D,ht,at){at===void 0&&(Q===null?at=i.TEXTURE0+W-1:at=Q);let ot=tt[at];ot===void 0&&(ot={type:void 0,texture:void 0},tt[at]=ot),(ot.type!==D||ot.texture!==ht)&&(Q!==at&&(i.activeTexture(at),Q=at),i.bindTexture(D,ht||q[D]),ot.type=D,ot.texture=ht)}function A(){const D=tt[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function j(){try{i.texSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function J(){try{i.texSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function lt(){try{i.texStorage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Et(){try{i.texStorage3D(...arguments)}catch(D){D("WebGLState:",D)}}function vt(){try{i.texImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function st(D){Pt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Pt.copy(D))}function Rt(D){qt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),qt.copy(D))}function At(D,ht){let at=c.get(ht);at===void 0&&(at=new WeakMap,c.set(ht,at));let ot=at.get(D);ot===void 0&&(ot=i.getUniformBlockIndex(ht,D.name),at.set(D,ot))}function pt(D,ht){const ot=c.get(ht).get(D);l.get(ht)!==ot&&(i.uniformBlockBinding(ht,ot,D.__bindingPointIndex),l.set(ht,ot))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,tt={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,v=null,S=null,T=null,R=null,E=null,w=new Jt(0,0,0),L=0,y=!1,b=null,P=null,O=null,z=null,H=null,Pt.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:$,disable:dt,bindFramebuffer:It,drawBuffers:bt,useProgram:Vt,setBlending:ae,setMaterial:C,setFlipSided:Gt,setCullFace:Ht,setLineWidth:ie,setPolygonOffset:_t,setScissorTest:oe,activeTexture:St,bindTexture:Nt,unbindTexture:A,compressedTexImage2D:_,compressedTexImage3D:B,texImage2D:vt,texImage3D:et,updateUBOMapping:At,uniformBlockBinding:pt,texStorage2D:lt,texStorage3D:Et,texSubImage2D:j,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:Mt,scissor:st,viewport:Rt,reset:Dt}}function hm(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,_){return p?new OffscreenCanvas(A,_):os("canvas")}function g(A,_,B){let j=1;const J=Nt(A);if((J.width>B||J.height>B)&&(j=B/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const X=Math.floor(j*J.width),Mt=Math.floor(j*J.height);u===void 0&&(u=x(X,Mt));const lt=_?x(X,Mt):u;return lt.width=X,lt.height=Mt,lt.getContext("2d").drawImage(A,0,0,X,Mt),Ft("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+Mt+")."),lt}else return"data"in A&&Ft("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,_,B,j,J=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=_;if(_===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),_===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){const Mt=J?ss:Kt.getTransfer(j);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=Mt===ee?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function T(A,_){let B;return A?_===null||_===ui||_===lr?B=i.DEPTH24_STENCIL8:_===un?B=i.DEPTH32F_STENCIL8:_===cr&&(B=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ui||_===lr?B=i.DEPTH_COMPONENT24:_===un?B=i.DEPTH_COMPONENT32F:_===cr&&(B=i.DEPTH_COMPONENT16),B}function R(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==We&&A.minFilter!==Le?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function E(A){const _=A.target;_.removeEventListener("dispose",E),L(_),_.isVideoTexture&&h.delete(_)}function w(A){const _=A.target;_.removeEventListener("dispose",w),b(_)}function L(A){const _=n.get(A);if(_.__webglInit===void 0)return;const B=A.source,j=f.get(B);if(j){const J=j[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(A),Object.keys(j).length===0&&f.delete(B)}n.remove(A)}function y(A){const _=n.get(A);i.deleteTexture(_.__webglTexture);const B=A.source,j=f.get(B);delete j[_.__cacheKey],a.memory.textures--}function b(A){const _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let J=0;J<_.__webglFramebuffer[j].length;J++)i.deleteFramebuffer(_.__webglFramebuffer[j][J]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const B=A.textures;for(let j=0,J=B.length;j<J;j++){const X=n.get(B[j]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(B[j])}n.remove(A)}let P=0;function O(){P=0}function z(){const A=P;return A>=r.maxTextures&&Ft("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function H(A){const _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function W(A,_){const B=n.get(A);if(A.isVideoTexture&&oe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){const j=A.image;if(j===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,A,_);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function I(A,_){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){q(B,A,_);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function Y(A,_){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){q(B,A,_);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function k(A,_){const B=n.get(A);if(A.version>0&&B.__version!==A.version){$(B,A,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}const Q={[is]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[rs]:i.MIRRORED_REPEAT},tt={[We]:i.NEAREST,[Eh]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[bs]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},ut={[Ch]:i.NEVER,[Nh]:i.ALWAYS,[Ph]:i.LESS,[jc]:i.LEQUAL,[Dh]:i.EQUAL,[Uh]:i.GEQUAL,[Lh]:i.GREATER,[Ih]:i.NOTEQUAL};function Lt(A,_){if(_.type===un&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Le||_.magFilter===bs||_.magFilter===Sr||_.magFilter===Gn||_.minFilter===Le||_.minFilter===bs||_.minFilter===Sr||_.minFilter===Gn)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Q[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Q[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Q[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,tt[_.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,tt[_.minFilter]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ut[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===We||_.minFilter!==Sr&&_.minFilter!==Gn||_.type===un&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Pt(A,_){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",E));const j=_.source;let J=f.get(j);J===void 0&&(J={},f.set(j,J));const X=H(_);if(X!==A.__cacheKey){J[X]===void 0&&(J[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[X].usedTimes++;const Mt=J[A.__cacheKey];Mt!==void 0&&(J[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&y(_)),A.__cacheKey=X,A.__webglTexture=J[X].texture}return B}function qt(A,_,B){return Math.floor(Math.floor(A/B)/_)}function $t(A,_,B,j){const X=A.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,j,_.data);else{X.sort((et,st)=>et.start-st.start);let Mt=0;for(let et=1;et<X.length;et++){const st=X[Mt],Rt=X[et],At=st.start+st.count,pt=qt(Rt.start,_.width,4),Dt=qt(st.start,_.width,4);Rt.start<=At+1&&pt===Dt&&qt(Rt.start+Rt.count-1,_.width,4)===pt?st.count=Math.max(st.count,Rt.start+Rt.count-st.start):(++Mt,X[Mt]=Rt)}X.length=Mt+1;const lt=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),vt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let et=0,st=X.length;et<st;et++){const Rt=X[et],At=Math.floor(Rt.start/4),pt=Math.ceil(Rt.count/4),Dt=At%_.width,D=Math.floor(At/_.width),ht=pt,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,Dt,D,ht,at,B,j,_.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function q(A,_,B){let j=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=i.TEXTURE_3D);const J=Pt(A,_),X=_.source;e.bindTexture(j,A.__webglTexture,i.TEXTURE0+B);const Mt=n.get(X);if(X.version!==Mt.__version||J===!0){e.activeTexture(i.TEXTURE0+B);const lt=Kt.getPrimaries(Kt.workingColorSpace),Et=_.colorSpace===kn?null:Kt.getPrimaries(_.colorSpace),vt=_.colorSpace===kn||lt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let et=g(_.image,!1,r.maxTextureSize);et=St(_,et);const st=s.convert(_.format,_.colorSpace),Rt=s.convert(_.type);let At=S(_.internalFormat,st,Rt,_.colorSpace,_.isVideoTexture);Lt(j,_);let pt;const Dt=_.mipmaps,D=_.isVideoTexture!==!0,ht=Mt.__version===void 0||J===!0,at=X.dataReady,ot=R(_,et);if(_.isDepthTexture)At=T(_.format===ur,_.type),ht&&(D?e.texStorage2D(i.TEXTURE_2D,1,At,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,At,et.width,et.height,0,st,Rt,null));else if(_.isDataTexture)if(Dt.length>0){D&&ht&&e.texStorage2D(i.TEXTURE_2D,ot,At,Dt[0].width,Dt[0].height);for(let it=0,K=Dt.length;it<K;it++)pt=Dt[it],D?at&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,pt.width,pt.height,st,Rt,pt.data):e.texImage2D(i.TEXTURE_2D,it,At,pt.width,pt.height,0,st,Rt,pt.data);_.generateMipmaps=!1}else D?(ht&&e.texStorage2D(i.TEXTURE_2D,ot,At,et.width,et.height),at&&$t(_,et,st,Rt)):e.texImage2D(i.TEXTURE_2D,0,At,et.width,et.height,0,st,Rt,et.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,At,Dt[0].width,Dt[0].height,et.depth);for(let it=0,K=Dt.length;it<K;it++)if(pt=Dt[it],_.format!==Ke)if(st!==null)if(D){if(at)if(_.layerUpdates.size>0){const xt=jo(pt.width,pt.height,_.format,_.type);for(const Ut of _.layerUpdates){const se=pt.data.subarray(Ut*xt/pt.data.BYTES_PER_ELEMENT,(Ut+1)*xt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Ut,pt.width,pt.height,1,st,se)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,et.depth,st,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,At,pt.width,pt.height,et.depth,0,pt.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,et.depth,st,Rt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,At,pt.width,pt.height,et.depth,0,st,Rt,pt.data)}else{D&&ht&&e.texStorage2D(i.TEXTURE_2D,ot,At,Dt[0].width,Dt[0].height);for(let it=0,K=Dt.length;it<K;it++)pt=Dt[it],_.format!==Ke?st!==null?D?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,pt.width,pt.height,st,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,At,pt.width,pt.height,0,pt.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?at&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,pt.width,pt.height,st,Rt,pt.data):e.texImage2D(i.TEXTURE_2D,it,At,pt.width,pt.height,0,st,Rt,pt.data)}else if(_.isDataArrayTexture)if(D){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,At,et.width,et.height,et.depth),at)if(_.layerUpdates.size>0){const it=jo(et.width,et.height,_.format,_.type);for(const K of _.layerUpdates){const xt=et.data.subarray(K*it/et.data.BYTES_PER_ELEMENT,(K+1)*it/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,et.width,et.height,1,st,Rt,xt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,st,Rt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,et.width,et.height,et.depth,0,st,Rt,et.data);else if(_.isData3DTexture)D?(ht&&e.texStorage3D(i.TEXTURE_3D,ot,At,et.width,et.height,et.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,st,Rt,et.data)):e.texImage3D(i.TEXTURE_3D,0,At,et.width,et.height,et.depth,0,st,Rt,et.data);else if(_.isFramebufferTexture){if(ht)if(D)e.texStorage2D(i.TEXTURE_2D,ot,At,et.width,et.height);else{let it=et.width,K=et.height;for(let xt=0;xt<ot;xt++)e.texImage2D(i.TEXTURE_2D,xt,At,it,K,0,st,Rt,null),it>>=1,K>>=1}}else if(Dt.length>0){if(D&&ht){const it=Nt(Dt[0]);e.texStorage2D(i.TEXTURE_2D,ot,At,it.width,it.height)}for(let it=0,K=Dt.length;it<K;it++)pt=Dt[it],D?at&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,st,Rt,pt):e.texImage2D(i.TEXTURE_2D,it,At,st,Rt,pt);_.generateMipmaps=!1}else if(D){if(ht){const it=Nt(et);e.texStorage2D(i.TEXTURE_2D,ot,At,it.width,it.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,Rt,et)}else e.texImage2D(i.TEXTURE_2D,0,At,st,Rt,et);m(_)&&d(j),Mt.__version=X.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function $(A,_,B){if(_.image.length!==6)return;const j=Pt(A,_),J=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);const X=n.get(J);if(J.version!==X.__version||j===!0){e.activeTexture(i.TEXTURE0+B);const Mt=Kt.getPrimaries(Kt.workingColorSpace),lt=_.colorSpace===kn?null:Kt.getPrimaries(_.colorSpace),Et=_.colorSpace===kn||Mt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const vt=_.isCompressedTexture||_.image[0].isCompressedTexture,et=_.image[0]&&_.image[0].isDataTexture,st=[];for(let K=0;K<6;K++)!vt&&!et?st[K]=g(_.image[K],!0,r.maxCubemapSize):st[K]=et?_.image[K].image:_.image[K],st[K]=St(_,st[K]);const Rt=st[0],At=s.convert(_.format,_.colorSpace),pt=s.convert(_.type),Dt=S(_.internalFormat,At,pt,_.colorSpace),D=_.isVideoTexture!==!0,ht=X.__version===void 0||j===!0,at=J.dataReady;let ot=R(_,Rt);Lt(i.TEXTURE_CUBE_MAP,_);let it;if(vt){D&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Dt,Rt.width,Rt.height);for(let K=0;K<6;K++){it=st[K].mipmaps;for(let xt=0;xt<it.length;xt++){const Ut=it[xt];_.format!==Ke?At!==null?D?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,0,0,Ut.width,Ut.height,At,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,Dt,Ut.width,Ut.height,0,Ut.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,0,0,Ut.width,Ut.height,At,pt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,Dt,Ut.width,Ut.height,0,At,pt,Ut.data)}}}else{if(it=_.mipmaps,D&&ht){it.length>0&&ot++;const K=Nt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Dt,K.width,K.height)}for(let K=0;K<6;K++)if(et){D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,st[K].width,st[K].height,At,pt,st[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Dt,st[K].width,st[K].height,0,At,pt,st[K].data);for(let xt=0;xt<it.length;xt++){const se=it[xt].image[K].image;D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,0,0,se.width,se.height,At,pt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,Dt,se.width,se.height,0,At,pt,se.data)}}else{D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,At,pt,st[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Dt,At,pt,st[K]);for(let xt=0;xt<it.length;xt++){const Ut=it[xt];D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,0,0,At,pt,Ut.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,Dt,At,pt,Ut.image[K])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),X.__version=J.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function dt(A,_,B,j,J,X){const Mt=s.convert(B.format,B.colorSpace),lt=s.convert(B.type),Et=S(B.internalFormat,Mt,lt,B.colorSpace),vt=n.get(_),et=n.get(B);if(et.__renderTarget=_,!vt.__hasExternalTextures){const st=Math.max(1,_.width>>X),Rt=Math.max(1,_.height>>X);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,X,Et,st,Rt,_.depth,0,Mt,lt,null):e.texImage2D(J,X,Et,st,Rt,0,Mt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),_t(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,et.__webglTexture,0,ie(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,et.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(A,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){const j=_.depthTexture,J=j&&j.isDepthTexture?j.type:null,X=T(_.stencilBuffer,J),Mt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=ie(_);_t(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,X,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,A)}else{const j=_.textures;for(let J=0;J<j.length;J++){const X=j[J],Mt=s.convert(X.format,X.colorSpace),lt=s.convert(X.type),Et=S(X.internalFormat,Mt,lt,X.colorSpace),vt=ie(_);B&&_t(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,Et,_.width,_.height):_t(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,Et,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Et,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(_.depthTexture);j.__renderTarget=_,(!j.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W(_.depthTexture,0);const J=j.__webglTexture,X=ie(_);if(_.depthTexture.format===hr)_t(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===ur)_t(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Vt(A){const _=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){const J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=j}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const j=A.texture.mipmaps;j&&j.length>0?bt(_.__webglFramebuffer[0],A):bt(_.__webglFramebuffer,A)}else if(B){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=i.createRenderbuffer(),It(_.__webglDepthbuffer[j],A,!1);else{const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,X)}}else{const j=A.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),It(_.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(A,_,B){const j=n.get(A);_!==void 0&&dt(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Vt(A)}function kt(A){const _=A.texture,B=n.get(A),j=n.get(_);A.addEventListener("dispose",w);const J=A.textures,X=A.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=_.version,a.memory.textures++),X){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let Et=0;Et<_.mipmaps.length;Et++)B.__webglFramebuffer[lt][Et]=i.createFramebuffer()}else B.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<_.mipmaps.length;lt++)B.__webglFramebuffer[lt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let lt=0,Et=J.length;lt<Et;lt++){const vt=n.get(J[lt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&_t(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let lt=0;lt<J.length;lt++){const Et=J[lt];B.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[lt]);const vt=s.convert(Et.format,Et.colorSpace),et=s.convert(Et.type),st=S(Et.internalFormat,vt,et,Et.colorSpace,A.isXRRenderTarget===!0),Rt=ie(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,st,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,B.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),It(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,_);for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)dt(B.__webglFramebuffer[lt][Et],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et);else dt(B.__webglFramebuffer[lt],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let lt=0,Et=J.length;lt<Et;lt++){const vt=J[lt],et=n.get(vt);let st=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(st=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,et.__webglTexture),Lt(st,vt),dt(B.__webglFramebuffer,A,vt,i.COLOR_ATTACHMENT0+lt,st,0),m(vt)&&d(st)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,j.__webglTexture),Lt(lt,_),_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)dt(B.__webglFramebuffer[Et],A,_,i.COLOR_ATTACHMENT0,lt,Et);else dt(B.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,lt,0);m(_)&&d(lt),e.unbindTexture()}A.depthBuffer&&Vt(A)}function ae(A){const _=A.textures;for(let B=0,j=_.length;B<j;B++){const J=_[B];if(m(J)){const X=v(A),Mt=n.get(J).__webglTexture;e.bindTexture(X,Mt),d(X),e.unbindTexture()}}}const C=[],Gt=[];function Ht(A){if(A.samples>0){if(_t(A)===!1){const _=A.textures,B=A.width,j=A.height;let J=i.COLOR_BUFFER_BIT;const X=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(A),lt=_.length>1;if(lt)for(let vt=0;vt<_.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const Et=A.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<_.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);const et=n.get(_[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,B,j,0,0,B,j,J,i.NEAREST),l===!0&&(C.length=0,Gt.length=0,C.push(i.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(C.push(X),Gt.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Gt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,C))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let vt=0;vt<_.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);const et=n.get(_[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ie(A){return Math.min(r.maxSamples,A.samples)}function _t(A){const _=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function oe(A){const _=a.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function St(A,_){const B=A.colorSpace,j=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==zi&&B!==kn&&(Kt.getTransfer(B)===ee?(j!==Ke||J!==Cn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",B)),_}function Nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=I,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=Se,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=_t}function um(i,t){function e(n,r=kn){let s;const a=Kt.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===$c)return i.RGB;if(n===Ke)return i.RGBA;if(n===hr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===ds)return i.RED;if(n===to)return i.RED_INTEGER;if(n===eo)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===Qr||n===ts)if(a===ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ts)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===fa||n===da||n===pa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===xa||n===ga)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ma||n===xa)return a===ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ga)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_a||n===va||n===ba||n===Ma||n===ya||n===Sa||n===Ea||n===Ta||n===Aa||n===wa||n===Ra||n===Ca||n===Pa||n===Da)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_a)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ta)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wa)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pa)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===La||n===Ia||n===Ua)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===La)return a===ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ia)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Na||n===Fa||n===Oa||n===Ba)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Na)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const fm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class pm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new cl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:fm,fragmentShader:dm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mm extends Hi{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null;const g=typeof XRWebGLBinding<"u",m=new pm,d={},v=e.getContextAttributes();let S=null,T=null;const R=[],E=[],w=new Zt;let L=null;const y=new je;y.viewport=new fe;const b=new je;b.viewport=new fe;const P=[y,b],O=new I0;let z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=R[q];return $===void 0&&($=new Vs,R[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=R[q];return $===void 0&&($=new Vs,R[q]=$),$.getGripSpace()},this.getHand=function(q){let $=R[q];return $===void 0&&($=new Vs,R[q]=$),$.getHandSpace()};function W(q){const $=E.indexOf(q.inputSource);if($===-1)return;const dt=R[$];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||a),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",Y);for(let q=0;q<R.length;q++){const $=E[q];$!==null&&(E[q]=null,R[q].disconnect($))}z=null,H=null,m.reset();for(const q in d)delete d[q];t.setRenderTarget(S),p=null,f=null,u=null,r=null,T=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",I),r.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,It=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=v.stencil?ur:hr,It=v.stencil?lr:ui);const Vt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Vt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new pn(f.textureWidth,f.textureHeight,{format:Ke,type:Cn,depthTexture:new ol(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,dt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new pn(p.framebufferWidth,p.framebufferHeight,{format:Ke,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),$t.setContext(r),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(q){for(let $=0;$<q.removed.length;$++){const dt=q.removed[$],It=E.indexOf(dt);It>=0&&(E[It]=null,R[It].disconnect(dt))}for(let $=0;$<q.added.length;$++){const dt=q.added[$];let It=E.indexOf(dt);if(It===-1){for(let Vt=0;Vt<R.length;Vt++)if(Vt>=E.length){E.push(dt),It=Vt;break}else if(E[Vt]===null){E[Vt]=dt,It=Vt;break}if(It===-1)break}const bt=R[It];bt&&bt.connect(dt)}}const k=new F,Q=new F;function tt(q,$,dt){k.setFromMatrixPosition($.matrixWorld),Q.setFromMatrixPosition(dt.matrixWorld);const It=k.distanceTo(Q),bt=$.projectionMatrix.elements,Vt=dt.projectionMatrix.elements,Se=bt[14]/(bt[10]-1),kt=bt[14]/(bt[10]+1),ae=(bt[9]+1)/bt[5],C=(bt[9]-1)/bt[5],Gt=(bt[8]-1)/bt[0],Ht=(Vt[8]+1)/Vt[0],ie=Se*Gt,_t=Se*Ht,oe=It/(-Gt+Ht),St=oe*-Gt;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(St),q.translateZ(oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),bt[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Nt=Se+oe,A=kt+oe,_=ie-St,B=_t+(It-St),j=ae*kt/A*Nt,J=C*kt/A*Nt;q.projectionMatrix.makePerspective(_,B,j,J,Nt,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ut(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let $=q.near,dt=q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),O.near=b.near=y.near=$,O.far=b.far=y.far=dt,(z!==O.near||H!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,H=O.far),O.layers.mask=q.layers.mask|6,y.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;const It=q.parent,bt=O.cameras;ut(O,It);for(let Vt=0;Vt<bt.length;Vt++)ut(bt[Vt],It);bt.length===2?tt(O,y,b):O.projectionMatrix.copy(y.projectionMatrix),Lt(q,O,It)};function Lt(q,$,dt){dt===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=dr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(q){return d[q]};let Pt=null;function qt(q,$){if(h=$.getViewerPose(c||a),x=$,h!==null){const dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let It=!1;dt.length!==O.cameras.length&&(O.cameras.length=0,It=!0);for(let kt=0;kt<dt.length;kt++){const ae=dt[kt];let C=null;if(p!==null)C=p.getViewport(ae);else{const Ht=u.getViewSubImage(f,ae);C=Ht.viewport,kt===0&&(t.setRenderTargetTextures(T,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(T))}let Gt=P[kt];Gt===void 0&&(Gt=new je,Gt.layers.enable(kt),Gt.viewport=new fe,P[kt]=Gt),Gt.matrix.fromArray(ae.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(ae.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(C.x,C.y,C.width,C.height),kt===0&&(O.matrix.copy(Gt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),It===!0&&O.cameras.push(Gt)}const bt=r.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const kt=u.getDepthInformation(dt[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,r.renderState)}if(bt&&bt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<dt.length;kt++){const ae=dt[kt].camera;if(ae){let C=d[ae];C||(C=new cl,d[ae]=C);const Gt=u.getCameraImage(ae);C.sourceTexture=Gt}}}}for(let dt=0;dt<R.length;dt++){const It=E[dt],bt=R[dt];It!==null&&bt!==void 0&&bt.update(It,$,c||a)}Pt&&Pt(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}const $t=new hl;$t.setAnimationLoop(qt),this.setAnimationLoop=function(q){Pt=q},this.dispose=function(){}}}const ei=new Ne,xm=new re;function gm(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,nl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,S,T){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,T)):d.isMeshMatcapMaterial?(s(m,d),x(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),g(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ie&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ie&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const v=t.get(d),S=v.envMap,T=v.envMapRotation;S&&(m.envMap.value=S,ei.copy(T),ei.x*=-1,ei.y*=-1,ei.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),m.envMapRotation.value.setFromMatrix4(xm.makeRotationFromEuler(ei)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ie&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){const v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _m(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){const T=S.program;n.uniformBlockBinding(v,T)}function c(v,S){let T=r[v.id];T===void 0&&(x(v),T=h(v),r[v.id]=T,v.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(v,R);const E=t.render.frame;s[v.id]!==E&&(f(v),s[v.id]=E)}function h(v){const S=u();v.__bindingPointIndex=S;const T=i.createBuffer(),R=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,T),T}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return me("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const S=r[v.id],T=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,w=T.length;E<w;E++){const L=Array.isArray(T[E])?T[E]:[T[E]];for(let y=0,b=L.length;y<b;y++){const P=L[y];if(p(P,E,y,R)===!0){const O=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let W=0;W<z.length;W++){const I=z[W],Y=g(I);typeof I=="number"||typeof I=="boolean"?(P.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,O+H,P.__data)):I.isMatrix3?(P.__data[0]=I.elements[0],P.__data[1]=I.elements[1],P.__data[2]=I.elements[2],P.__data[3]=0,P.__data[4]=I.elements[3],P.__data[5]=I.elements[4],P.__data[6]=I.elements[5],P.__data[7]=0,P.__data[8]=I.elements[6],P.__data[9]=I.elements[7],P.__data[10]=I.elements[8],P.__data[11]=0):(I.toArray(P.__data,H),H+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,S,T,R){const E=v.value,w=S+"_"+T;if(R[w]===void 0)return typeof E=="number"||typeof E=="boolean"?R[w]=E:R[w]=E.clone(),!0;{const L=R[w];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return R[w]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function x(v){const S=v.uniforms;let T=0;const R=16;for(let w=0,L=S.length;w<L;w++){const y=Array.isArray(S[w])?S[w]:[S[w]];for(let b=0,P=y.length;b<P;b++){const O=y[b],z=Array.isArray(O.value)?O.value:[O.value];for(let H=0,W=z.length;H<W;H++){const I=z[H],Y=g(I),k=T%R,Q=k%Y.boundary,tt=k+Q;T+=Q,tt!==0&&R-tt<Y.storage&&(T+=R-tt),O.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=T,T+=Y.storage}}}const E=T%R;return E>0&&(T+=R-E),v.__size=T,v.__cache={},this}function g(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ft("WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){const S=v.target;S.removeEventListener("dispose",m);const T=a.indexOf(S.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const v in r)i.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}const vm=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let bn=null;function bm(){return bn===null&&(bn=new pr(vm,32,32,eo,Gi),bn.minFilter=Le,bn.magFilter=Le,bn.wrapS=En,bn.wrapT=En,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}class Mm{constructor(t={}){const{canvas:e=Oh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=new Set([io,no,to]),g=new Set([Cn,ui,cr,lr,Ja,Qa]),m=new Uint32Array(4),d=new Int32Array(4);let v=null,S=null;const T=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let w=!1;this._outputColorSpace=$e;let L=0,y=0,b=null,P=-1,O=null;const z=new fe,H=new fe;let W=null;const I=new Jt(0);let Y=0,k=e.width,Q=e.height,tt=1,ut=null,Lt=null;const Pt=new fe(0,0,k,Q),qt=new fe(0,0,k,Q);let $t=!1;const q=new al;let $=!1,dt=!1;const It=new re,bt=new F,Vt=new fe,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function ae(){return b===null?tt:1}let C=n;function Gt(M,U){return e.getContext(M,U)}try{const M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ka}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",xt,!1),C===null){const U="webgl2";if(C=Gt(U,M),C===null)throw Gt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw M("WebGLRenderer: "+M.message),M}let Ht,ie,_t,oe,St,Nt,A,_,B,j,J,X,Mt,lt,Et,vt,et,st,Rt,At,pt,Dt,D,ht;function at(){Ht=new Cd(C),Ht.init(),Dt=new um(C,Ht),ie=new bd(C,Ht,t,Dt),_t=new lm(C,Ht),ie.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),oe=new Ld(C),St=new Kp,Nt=new hm(C,Ht,_t,St,ie,Dt,oe),A=new yd(E),_=new Rd(E),B=new N0(C),D=new _d(C,B),j=new Pd(C,B,oe,D),J=new Ud(C,j,B,oe),Rt=new Id(C,ie,Nt),vt=new Md(St),X=new jp(E,A,_,Ht,ie,D,vt),Mt=new gm(E,St),lt=new Jp,Et=new rm(Ht),st=new gd(E,A,_,_t,J,p,l),et=new om(E,J,ie),ht=new _m(C,oe,ie,_t),At=new vd(C,Ht,oe),pt=new Dd(C,Ht,oe),oe.programs=X.programs,E.capabilities=ie,E.extensions=Ht,E.properties=St,E.renderLists=lt,E.shadowMap=et,E.state=_t,E.info=oe}at();const ot=new mm(E,C);this.xr=ot,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const M=Ht.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ht.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(M){M!==void 0&&(tt=M,this.setSize(k,Q,!1))},this.getSize=function(M){return M.set(k,Q)},this.setSize=function(M,U,V=!0){if(ot.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}k=M,Q=U,e.width=Math.floor(M*tt),e.height=Math.floor(U*tt),V===!0&&(e.style.width=M+"px",e.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(k*tt,Q*tt).floor()},this.setDrawingBufferSize=function(M,U,V){k=M,Q=U,tt=V,e.width=Math.floor(M*V),e.height=Math.floor(U*V),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(z)},this.getViewport=function(M){return M.copy(Pt)},this.setViewport=function(M,U,V,G){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,U,V,G),_t.viewport(z.copy(Pt).multiplyScalar(tt).round())},this.getScissor=function(M){return M.copy(qt)},this.setScissor=function(M,U,V,G){M.isVector4?qt.set(M.x,M.y,M.z,M.w):qt.set(M,U,V,G),_t.scissor(H.copy(qt).multiplyScalar(tt).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(M){_t.setScissorTest($t=M)},this.setOpaqueSort=function(M){ut=M},this.setTransparentSort=function(M){Lt=M},this.getClearColor=function(M){return M.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,V=!0){let G=0;if(M){let N=!1;if(b!==null){const rt=b.texture.format;N=x.has(rt)}if(N){const rt=b.texture.type,ft=g.has(rt),gt=st.getClearColor(),mt=st.getClearAlpha(),wt=gt.r,Ct=gt.g,yt=gt.b;ft?(m[0]=wt,m[1]=Ct,m[2]=yt,m[3]=mt,C.clearBufferuiv(C.COLOR,0,m)):(d[0]=wt,d[1]=Ct,d[2]=yt,d[3]=mt,C.clearBufferiv(C.COLOR,0,d))}else G|=C.COLOR_BUFFER_BIT}U&&(G|=C.DEPTH_BUFFER_BIT),V&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),st.dispose(),lt.dispose(),Et.dispose(),St.dispose(),A.dispose(),_.dispose(),J.dispose(),D.dispose(),ht.dispose(),X.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",ho),ot.removeEventListener("sessionend",uo),$n.stop()};function it(M){M.preventDefault(),Ro("WebGLRenderer: Context Lost."),w=!0}function K(){Ro("WebGLRenderer: Context Restored."),w=!1;const M=oe.autoReset,U=et.enabled,V=et.autoUpdate,G=et.needsUpdate,N=et.type;at(),oe.autoReset=M,et.enabled=U,et.autoUpdate=V,et.needsUpdate=G,et.type=N}function xt(M){me("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ut(M){const U=M.target;U.removeEventListener("dispose",Ut),se(U)}function se(M){Qt(M),St.remove(M)}function Qt(M){const U=St.get(M).programs;U!==void 0&&(U.forEach(function(V){X.releaseProgram(V)}),M.isShaderMaterial&&X.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,V,G,N,rt){U===null&&(U=Se);const ft=N.isMesh&&N.matrixWorld.determinant()<0,gt=Rl(M,U,V,G,N);_t.setMaterial(G,ft);let mt=V.index,wt=1;if(G.wireframe===!0){if(mt=j.getWireframeAttribute(V),mt===void 0)return;wt=2}const Ct=V.drawRange,yt=V.attributes.position;let Wt=Ct.start*wt,te=(Ct.start+Ct.count)*wt;rt!==null&&(Wt=Math.max(Wt,rt.start*wt),te=Math.min(te,(rt.start+rt.count)*wt)),mt!==null?(Wt=Math.max(Wt,0),te=Math.min(te,mt.count)):yt!=null&&(Wt=Math.max(Wt,0),te=Math.min(te,yt.count));const he=te-Wt;if(he<0||he===1/0)return;D.setup(N,G,gt,V,mt);let ue,ne=At;if(mt!==null&&(ue=B.get(mt),ne=pt,ne.setIndex(ue)),N.isMesh)G.wireframe===!0?(_t.setLineWidth(G.wireframeLinewidth*ae()),ne.setMode(C.LINES)):ne.setMode(C.TRIANGLES);else if(N.isLine){let Tt=G.linewidth;Tt===void 0&&(Tt=1),_t.setLineWidth(Tt*ae()),N.isLineSegments?ne.setMode(C.LINES):N.isLineLoop?ne.setMode(C.LINE_LOOP):ne.setMode(C.LINE_STRIP)}else N.isPoints?ne.setMode(C.POINTS):N.isSprite&&ne.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)fr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ne.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Tt=N._multiDrawStarts,ce=N._multiDrawCounts,jt=N._multiDrawCount,ke=mt?B.get(mt).bytesPerElement:1,di=St.get(G).currentProgram.getUniforms();for(let Ve=0;Ve<jt;Ve++)di.setValue(C,"_gl_DrawID",Ve),ne.render(Tt[Ve]/ke,ce[Ve])}else if(N.isInstancedMesh)ne.renderInstances(Wt,he,N.count);else if(V.isInstancedBufferGeometry){const Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ce=Math.min(V.instanceCount,Tt);ne.renderInstances(Wt,he,ce)}else ne.render(Wt,he)};function sn(M,U,V){M.transparent===!0&&M.side===hn&&M.forceSinglePass===!1?(M.side=Ie,M.needsUpdate=!0,br(M,U,V),M.side=Rn,M.needsUpdate=!0,br(M,U,V),M.side=hn):br(M,U,V)}this.compile=function(M,U,V=null){V===null&&(V=M),S=Et.get(V),S.init(U),R.push(S),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(S.pushLight(N),N.castShadow&&S.pushShadow(N))}),M!==V&&M.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(S.pushLight(N),N.castShadow&&S.pushShadow(N))}),S.setupLights();const G=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const rt=N.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){const gt=rt[ft];sn(gt,V,N),G.add(gt)}else sn(rt,V,N),G.add(rt)}),S=R.pop(),G},this.compileAsync=function(M,U,V=null){const G=this.compile(M,U,V);return new Promise(N=>{function rt(){if(G.forEach(function(ft){St.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){N(M);return}setTimeout(rt,10)}Ht.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Ze=null;function wl(M){Ze&&Ze(M)}function ho(){$n.stop()}function uo(){$n.start()}const $n=new hl;$n.setAnimationLoop(wl),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(M){Ze=M,ot.setAnimationLoop(M),M===null?$n.stop():$n.start()},ot.addEventListener("sessionstart",ho),ot.addEventListener("sessionend",uo),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,U,b),S=Et.get(M,R.length),S.init(U),R.push(S),It.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(It,fn,U.reversedDepth),dt=this.localClippingEnabled,$=vt.init(this.clippingPlanes,dt),v=lt.get(M,T.length),v.init(),T.push(v),ot.enabled===!0&&ot.isPresenting===!0){const rt=E.xr.getDepthSensingMesh();rt!==null&&gs(rt,U,-1/0,E.sortObjects)}gs(M,U,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(ut,Lt),kt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,kt&&st.addToRenderList(v,M),this.info.render.frame++,$===!0&&vt.beginShadows();const V=S.state.shadowsArray;et.render(V,M,U),$===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=v.opaque,N=v.transmissive;if(S.setupLights(),U.isArrayCamera){const rt=U.cameras;if(N.length>0)for(let ft=0,gt=rt.length;ft<gt;ft++){const mt=rt[ft];po(G,N,M,mt)}kt&&st.render(M);for(let ft=0,gt=rt.length;ft<gt;ft++){const mt=rt[ft];fo(v,M,mt,mt.viewport)}}else N.length>0&&po(G,N,M,U),kt&&st.render(M),fo(v,M,U);b!==null&&y===0&&(Nt.updateMultisampleRenderTarget(b),Nt.updateRenderTargetMipmap(b)),M.isScene===!0&&M.onAfterRender(E,M,U),D.resetDefaultState(),P=-1,O=null,R.pop(),R.length>0?(S=R[R.length-1],$===!0&&vt.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?v=T[T.length-1]:v=null};function gs(M,U,V,G){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||q.intersectsSprite(M)){G&&Vt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(It);const ft=J.update(M),gt=M.material;gt.visible&&v.push(M,ft,gt,V,Vt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||q.intersectsObject(M))){const ft=J.update(M),gt=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Vt.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Vt.copy(ft.boundingSphere.center)),Vt.applyMatrix4(M.matrixWorld).applyMatrix4(It)),Array.isArray(gt)){const mt=ft.groups;for(let wt=0,Ct=mt.length;wt<Ct;wt++){const yt=mt[wt],Wt=gt[yt.materialIndex];Wt&&Wt.visible&&v.push(M,ft,Wt,V,Vt.z,yt)}}else gt.visible&&v.push(M,ft,gt,V,Vt.z,null)}}const rt=M.children;for(let ft=0,gt=rt.length;ft<gt;ft++)gs(rt[ft],U,V,G)}function fo(M,U,V,G){const{opaque:N,transmissive:rt,transparent:ft}=M;S.setupLightsView(V),$===!0&&vt.setGlobalState(E.clippingPlanes,V),G&&_t.viewport(z.copy(G)),N.length>0&&vr(N,U,V),rt.length>0&&vr(rt,U,V),ft.length>0&&vr(ft,U,V),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function po(M,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[G.id]===void 0&&(S.state.transmissionRenderTarget[G.id]=new pn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Gi:Cn,minFilter:Gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const rt=S.state.transmissionRenderTarget[G.id],ft=G.viewport||z;rt.setSize(ft.z*E.transmissionResolutionScale,ft.w*E.transmissionResolutionScale);const gt=E.getRenderTarget(),mt=E.getActiveCubeFace(),wt=E.getActiveMipmapLevel();E.setRenderTarget(rt),E.getClearColor(I),Y=E.getClearAlpha(),Y<1&&E.setClearColor(16777215,.5),E.clear(),kt&&st.render(V);const Ct=E.toneMapping;E.toneMapping=Wn;const yt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),$===!0&&vt.setGlobalState(E.clippingPlanes,G),vr(M,V,G),Nt.updateMultisampleRenderTarget(rt),Nt.updateRenderTargetMipmap(rt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let te=0,he=U.length;te<he;te++){const ue=U[te],{object:ne,geometry:Tt,material:ce,group:jt}=ue;if(ce.side===hn&&ne.layers.test(G.layers)){const ke=ce.side;ce.side=Ie,ce.needsUpdate=!0,mo(ne,V,G,Tt,ce,jt),ce.side=ke,ce.needsUpdate=!0,Wt=!0}}Wt===!0&&(Nt.updateMultisampleRenderTarget(rt),Nt.updateRenderTargetMipmap(rt))}E.setRenderTarget(gt,mt,wt),E.setClearColor(I,Y),yt!==void 0&&(G.viewport=yt),E.toneMapping=Ct}function vr(M,U,V){const G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=M.length;N<rt;N++){const ft=M[N],{object:gt,geometry:mt,group:wt}=ft;let Ct=ft.material;Ct.allowOverride===!0&&G!==null&&(Ct=G),gt.layers.test(V.layers)&&mo(gt,U,V,mt,Ct,wt)}}function mo(M,U,V,G,N,rt){M.onBeforeRender(E,U,V,G,N,rt),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(E,U,V,G,M,rt),N.transparent===!0&&N.side===hn&&N.forceSinglePass===!1?(N.side=Ie,N.needsUpdate=!0,E.renderBufferDirect(V,U,G,N,M,rt),N.side=Rn,N.needsUpdate=!0,E.renderBufferDirect(V,U,G,N,M,rt),N.side=hn):E.renderBufferDirect(V,U,G,N,M,rt),M.onAfterRender(E,U,V,G,N,rt)}function br(M,U,V){U.isScene!==!0&&(U=Se);const G=St.get(M),N=S.state.lights,rt=S.state.shadowsArray,ft=N.state.version,gt=X.getParameters(M,N.state,rt,U,V),mt=X.getProgramCacheKey(gt);let wt=G.programs;G.environment=M.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(M.isMeshStandardMaterial?_:A).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,wt===void 0&&(M.addEventListener("dispose",Ut),wt=new Map,G.programs=wt);let Ct=wt.get(mt);if(Ct!==void 0){if(G.currentProgram===Ct&&G.lightsStateVersion===ft)return go(M,gt),Ct}else gt.uniforms=X.getUniforms(M),M.onBeforeCompile(gt,E),Ct=X.acquireProgram(gt,mt),wt.set(mt,Ct),G.uniforms=gt.uniforms;const yt=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(yt.clippingPlanes=vt.uniform),go(M,gt),G.needsLights=Pl(M),G.lightsStateVersion=ft,G.needsLights&&(yt.ambientLightColor.value=N.state.ambient,yt.lightProbe.value=N.state.probe,yt.directionalLights.value=N.state.directional,yt.directionalLightShadows.value=N.state.directionalShadow,yt.spotLights.value=N.state.spot,yt.spotLightShadows.value=N.state.spotShadow,yt.rectAreaLights.value=N.state.rectArea,yt.ltc_1.value=N.state.rectAreaLTC1,yt.ltc_2.value=N.state.rectAreaLTC2,yt.pointLights.value=N.state.point,yt.pointLightShadows.value=N.state.pointShadow,yt.hemisphereLights.value=N.state.hemi,yt.directionalShadowMap.value=N.state.directionalShadowMap,yt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,yt.spotShadowMap.value=N.state.spotShadowMap,yt.spotLightMatrix.value=N.state.spotLightMatrix,yt.spotLightMap.value=N.state.spotLightMap,yt.pointShadowMap.value=N.state.pointShadowMap,yt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Ct,G.uniformsList=null,Ct}function xo(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=es.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function go(M,U){const V=St.get(M);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Rl(M,U,V,G,N){U.isScene!==!0&&(U=Se),Nt.resetTextureUnits();const rt=U.fog,ft=G.isMeshStandardMaterial?U.environment:null,gt=b===null?E.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:zi,mt=(G.isMeshStandardMaterial?_:A).get(G.envMap||ft),wt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ct=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),yt=!!V.morphAttributes.position,Wt=!!V.morphAttributes.normal,te=!!V.morphAttributes.color;let he=Wn;G.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(he=E.toneMapping);const ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=ue!==void 0?ue.length:0,Tt=St.get(G),ce=S.state.lights;if($===!0&&(dt===!0||M!==O)){const Ce=M===O&&G.id===P;vt.setState(G,M,Ce)}let jt=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ce.state.version||Tt.outputColorSpace!==gt||N.isBatchedMesh&&Tt.batching===!1||!N.isBatchedMesh&&Tt.batching===!0||N.isBatchedMesh&&Tt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Tt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Tt.instancing===!1||!N.isInstancedMesh&&Tt.instancing===!0||N.isSkinnedMesh&&Tt.skinning===!1||!N.isSkinnedMesh&&Tt.skinning===!0||N.isInstancedMesh&&Tt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Tt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Tt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Tt.instancingMorph===!1&&N.morphTexture!==null||Tt.envMap!==mt||G.fog===!0&&Tt.fog!==rt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==vt.numPlanes||Tt.numIntersection!==vt.numIntersection)||Tt.vertexAlphas!==wt||Tt.vertexTangents!==Ct||Tt.morphTargets!==yt||Tt.morphNormals!==Wt||Tt.morphColors!==te||Tt.toneMapping!==he||Tt.morphTargetsCount!==ne)&&(jt=!0):(jt=!0,Tt.__version=G.version);let ke=Tt.currentProgram;jt===!0&&(ke=br(G,U,N));let di=!1,Ve=!1,qi=!1;const le=ke.getUniforms(),Fe=Tt.uniforms;if(_t.useProgram(ke.program)&&(di=!0,Ve=!0,qi=!0),G.id!==P&&(P=G.id,Ve=!0),di||O!==M){_t.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),le.setValue(C,"projectionMatrix",M.projectionMatrix),le.setValue(C,"viewMatrix",M.matrixWorldInverse);const Oe=le.map.cameraPosition;Oe!==void 0&&Oe.setValue(C,bt.setFromMatrixPosition(M.matrixWorld)),ie.logarithmicDepthBuffer&&le.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&le.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),O!==M&&(O=M,Ve=!0,qi=!0)}if(N.isSkinnedMesh){le.setOptional(C,N,"bindMatrix"),le.setOptional(C,N,"bindMatrixInverse");const Ce=N.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),le.setValue(C,"boneTexture",Ce.boneTexture,Nt))}N.isBatchedMesh&&(le.setOptional(C,N,"batchingTexture"),le.setValue(C,"batchingTexture",N._matricesTexture,Nt),le.setOptional(C,N,"batchingIdTexture"),le.setValue(C,"batchingIdTexture",N._indirectTexture,Nt),le.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&le.setValue(C,"batchingColorTexture",N._colorsTexture,Nt));const qe=V.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&Rt.update(N,V,ke),(Ve||Tt.receiveShadow!==N.receiveShadow)&&(Tt.receiveShadow=N.receiveShadow,le.setValue(C,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Fe.envMap.value=mt,Fe.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Fe.envMapIntensity.value=U.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=bm()),Ve&&(le.setValue(C,"toneMappingExposure",E.toneMappingExposure),Tt.needsLights&&Cl(Fe,qi),rt&&G.fog===!0&&Mt.refreshFogUniforms(Fe,rt),Mt.refreshMaterialUniforms(Fe,G,tt,Q,S.state.transmissionRenderTarget[M.id]),es.upload(C,xo(Tt),Fe,Nt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(es.upload(C,xo(Tt),Fe,Nt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&le.setValue(C,"center",N.center),le.setValue(C,"modelViewMatrix",N.modelViewMatrix),le.setValue(C,"normalMatrix",N.normalMatrix),le.setValue(C,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ce=G.uniformsGroups;for(let Oe=0,_s=Ce.length;Oe<_s;Oe++){const jn=Ce[Oe];ht.update(jn,ke),ht.bind(jn,ke)}}return ke}function Cl(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Pl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(M,U,V){const G=St.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),St.get(M.texture).__webglTexture=U,St.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const V=St.get(M);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};const Dl=C.createFramebuffer();this.setRenderTarget=function(M,U=0,V=0){b=M,L=U,y=V;let G=!0,N=null,rt=!1,ft=!1;if(M){const mt=St.get(M);if(mt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(mt.__webglFramebuffer===void 0)Nt.setupRenderTarget(M);else if(mt.__hasExternalTextures)Nt.rebindTextures(M,St.get(M.texture).__webglTexture,St.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const yt=M.depthTexture;if(mt.__boundDepthTexture!==yt){if(yt!==null&&St.has(yt)&&(M.width!==yt.image.width||M.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(M)}}const wt=M.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ft=!0);const Ct=St.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ct[U])?N=Ct[U][V]:N=Ct[U],rt=!0):M.samples>0&&Nt.useMultisampledRTT(M)===!1?N=St.get(M).__webglMultisampledFramebuffer:Array.isArray(Ct)?N=Ct[V]:N=Ct,z.copy(M.viewport),H.copy(M.scissor),W=M.scissorTest}else z.copy(Pt).multiplyScalar(tt).floor(),H.copy(qt).multiplyScalar(tt).floor(),W=$t;if(V!==0&&(N=Dl),_t.bindFramebuffer(C.FRAMEBUFFER,N)&&G&&_t.drawBuffers(M,N),_t.viewport(z),_t.scissor(H),_t.setScissorTest(W),rt){const mt=St.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,V)}else if(ft){const mt=U;for(let wt=0;wt<M.textures.length;wt++){const Ct=St.get(M.textures[wt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+wt,Ct.__webglTexture,V,mt)}}else if(M!==null&&V!==0){const mt=St.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,mt.__webglTexture,V)}P=-1},this.readRenderTargetPixels=function(M,U,V,G,N,rt,ft,gt=0){if(!(M&&M.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=St.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){_t.bindFramebuffer(C.FRAMEBUFFER,mt);try{const wt=M.textures[gt],Ct=wt.format,yt=wt.type;if(!ie.textureFormatReadable(Ct)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(yt)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-G&&V>=0&&V<=M.height-N&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+gt),C.readPixels(U,V,G,N,Dt.convert(Ct),Dt.convert(yt),rt))}finally{const wt=b!==null?St.get(b).__webglFramebuffer:null;_t.bindFramebuffer(C.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(M,U,V,G,N,rt,ft,gt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=St.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(U>=0&&U<=M.width-G&&V>=0&&V<=M.height-N){_t.bindFramebuffer(C.FRAMEBUFFER,mt);const wt=M.textures[gt],Ct=wt.format,yt=wt.type;if(!ie.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Wt),C.bufferData(C.PIXEL_PACK_BUFFER,rt.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+gt),C.readPixels(U,V,G,N,Dt.convert(Ct),Dt.convert(yt),0);const te=b!==null?St.get(b).__webglFramebuffer:null;_t.bindFramebuffer(C.FRAMEBUFFER,te);const he=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Bh(C,he,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Wt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,rt),C.deleteBuffer(Wt),C.deleteSync(he),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,V=0){const G=Math.pow(2,-V),N=Math.floor(M.image.width*G),rt=Math.floor(M.image.height*G),ft=U!==null?U.x:0,gt=U!==null?U.y:0;Nt.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,ft,gt,N,rt),_t.unbindTexture()};const Ll=C.createFramebuffer(),Il=C.createFramebuffer();this.copyTextureToTexture=function(M,U,V=null,G=null,N=0,rt=null){rt===null&&(N!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=N,N=0):rt=0);let ft,gt,mt,wt,Ct,yt,Wt,te,he;const ue=M.isCompressedTexture?M.mipmaps[rt]:M.image;if(V!==null)ft=V.max.x-V.min.x,gt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,wt=V.min.x,Ct=V.min.y,yt=V.isBox3?V.min.z:0;else{const qe=Math.pow(2,-N);ft=Math.floor(ue.width*qe),gt=Math.floor(ue.height*qe),M.isDataArrayTexture?mt=ue.depth:M.isData3DTexture?mt=Math.floor(ue.depth*qe):mt=1,wt=0,Ct=0,yt=0}G!==null?(Wt=G.x,te=G.y,he=G.z):(Wt=0,te=0,he=0);const ne=Dt.convert(U.format),Tt=Dt.convert(U.type);let ce;U.isData3DTexture?(Nt.setTexture3D(U,0),ce=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Nt.setTexture2DArray(U,0),ce=C.TEXTURE_2D_ARRAY):(Nt.setTexture2D(U,0),ce=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);const jt=C.getParameter(C.UNPACK_ROW_LENGTH),ke=C.getParameter(C.UNPACK_IMAGE_HEIGHT),di=C.getParameter(C.UNPACK_SKIP_PIXELS),Ve=C.getParameter(C.UNPACK_SKIP_ROWS),qi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ue.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ue.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ct),C.pixelStorei(C.UNPACK_SKIP_IMAGES,yt);const le=M.isDataArrayTexture||M.isData3DTexture,Fe=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const qe=St.get(M),Ce=St.get(U),Oe=St.get(qe.__renderTarget),_s=St.get(Ce.__renderTarget);_t.bindFramebuffer(C.READ_FRAMEBUFFER,Oe.__webglFramebuffer),_t.bindFramebuffer(C.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let jn=0;jn<mt;jn++)le&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,St.get(M).__webglTexture,N,yt+jn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,St.get(U).__webglTexture,rt,he+jn)),C.blitFramebuffer(wt,Ct,ft,gt,Wt,te,ft,gt,C.DEPTH_BUFFER_BIT,C.NEAREST);_t.bindFramebuffer(C.READ_FRAMEBUFFER,null),_t.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||St.has(M)){const qe=St.get(M),Ce=St.get(U);_t.bindFramebuffer(C.READ_FRAMEBUFFER,Ll),_t.bindFramebuffer(C.DRAW_FRAMEBUFFER,Il);for(let Oe=0;Oe<mt;Oe++)le?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qe.__webglTexture,N,yt+Oe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,qe.__webglTexture,N),Fe?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ce.__webglTexture,rt,he+Oe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ce.__webglTexture,rt),N!==0?C.blitFramebuffer(wt,Ct,ft,gt,Wt,te,ft,gt,C.COLOR_BUFFER_BIT,C.NEAREST):Fe?C.copyTexSubImage3D(ce,rt,Wt,te,he+Oe,wt,Ct,ft,gt):C.copyTexSubImage2D(ce,rt,Wt,te,wt,Ct,ft,gt);_t.bindFramebuffer(C.READ_FRAMEBUFFER,null),_t.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Fe?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(ce,rt,Wt,te,he,ft,gt,mt,ne,Tt,ue.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(ce,rt,Wt,te,he,ft,gt,mt,ne,ue.data):C.texSubImage3D(ce,rt,Wt,te,he,ft,gt,mt,ne,Tt,ue):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,rt,Wt,te,ft,gt,ne,Tt,ue.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,rt,Wt,te,ue.width,ue.height,ne,ue.data):C.texSubImage2D(C.TEXTURE_2D,rt,Wt,te,ft,gt,ne,Tt,ue);C.pixelStorei(C.UNPACK_ROW_LENGTH,jt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ke),C.pixelStorei(C.UNPACK_SKIP_PIXELS,di),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qi),rt===0&&U.generateMipmaps&&C.generateMipmap(ce),_t.unbindTexture()},this.initRenderTarget=function(M){St.get(M).__webglFramebuffer===void 0&&Nt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Nt.setTextureCube(M,0):M.isData3DTexture?Nt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Nt.setTexture2DArray(M,0):Nt.setTexture2D(M,0),_t.unbindTexture()},this.resetState=function(){L=0,y=0,b=null,_t.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const ym=""+new URL("polo-DY5At4N7.png",import.meta.url).href,Sm=""+new URL("shirt-BQ5IgNuC.png",import.meta.url).href,Em=""+new URL("developer-Dr33YFWX.png",import.meta.url).href,Tm=""+new URL("mentor-DV4hqvfE.png",import.meta.url).href,Am=""+new URL("analyst-8Yl2eial.png",import.meta.url).href,Va=[ym,Sm,Em,Tm,Am].map(i=>{const t=new Image;return t.src=i,t}),wm=Promise.all(Va.map(i=>i.decode())),Rm=[[0,6,69,32,80,103,7],[.043,35,89,4,80,100,13],[.116,61,96,-24,81,94,21],[.221,74,94,-51,81,84,27],[.336,84,91,-79,81,73,30.5],[.425,86,92,-101,81,65,30.5],[.505,85,88,-113,81.5,55,30],[.594,86,94,-118,82.3,46,30],[.742,87,92,-113,84,31,32],[.838,84,84,-103,85,21,30],[.906,76,73,-91,86,15,26],[.965,54,49,-65,87,10,19],[1,5,-6,-13,87,7,4]],Cm=[[0,6,71,38,3,66,7],[.051,36,96,3,3,63,14],[.113,52,99,-21,3,54,25],[.212,69,96,-56,2,41,34],[.32,79,91,-83,1,27,40],[.436,84,92,-102,1,11,41],[.502,83,89,-111,1,0,41],[.59,84,94,-117,2,-13,42],[.74,85,91,-113,3,-34,43],[.837,79,83,-103,6,-48,39],[.913,66,69,-92,7,-59,32],[.969,42,37,-66,9,-68,21],[1,4,-7,-14,10,-72,4]],Pm=[[0,4,65,40,253,549,26],[.05,36,91,12,254,522,84],[.115,59,97,-22,260,483,102],[.217,71,95,-51,271,410,137],[.33,81,93,-84,274,362,161],[.406,85,94,-102,275,307,175],[.505,84,89,-112,273,225,170],[.596,84,94,-117,272,162,168],[.71,87,98,-115,266,98,192],[.79,89,90,-111,262,52,194],[.908,74,71,-92,259,14,159],[.968,49,43,-60,256,6,93],[1,4,-6,-13,254,5,4]],Dm=[[0,4,69,42,136,176,7],[.043,36,90,4,136,170,21],[.119,57,95,-23,136,157,30],[.216,68,95,-57,134,138,40],[.34,80,94,-80,129,117,46],[.414,83,91,-99,127,107,48],[.505,84,88,-112,126,92,49],[.603,83,96,-118,127,74,47],[.74,85,95,-118,132,45,51],[.831,90,93,-114,137,30,53],[.906,77,72,-91,141,18,43],[.967,52,48,-68,142,9,30],[1,4,-4,-13,142,6,4]],Lm=[[0,5,68,39,89,102,3],[.064,34,90,-2,89,99,9],[.128,48,95,-24,89,95,13],[.214,63,93,-51,88.5,88,16],[.341,74,91,-80,87.8,80,18],[.424,79,91,-101,87.5,74,19.5],[.505,78,88,-108,87.6,68.8,19],[.594,79,92,-115,87,64,19.8],[.743,85,98,-116,87,54,22.7],[.847,83,91,-110,87.2,44.7,21],[.913,72,72,-86,86.7,39,17],[.963,46,46,-65,86,35,11],[1,4,-4,-14,84,33,2]];function Im(i,t){let e=1;for(;e<i.length-1&&i[e][0]<t;)e++;const n=i[e-1],r=i[e];return n.map((s,a)=>pe.lerp(s,r[a],(t-n[0])/(r[0]-n[0])))}const on=i=>i*i;function ml(i,t){const e=[Rm,Cm,Pm,Dm,Lm][t],n=new Me(Va[t]);n.anisotropy=4,n.needsUpdate=!0;const r=i.shader(n,t===3?.38:.285,0,{PORTRAIT:1});t===2&&r.uniforms.base.value.set(.758,.651,.574),t===3&&r.uniforms.base.value.set(1.18,1.15,1.13),t===4&&r.uniforms.base.value.set(1.11,1.019,.967);const s=new Re,a=[],o=[],l=[],c=[],h=72,u=52,f=[[.619,.423,.31],[.834,.574,.473],[.82,.618,.514],[.661,.438,.32],[.78,.585,.49]][t];for(let x=0;x<=u;x++){const g=x/u,[,m,d,v,S,T,R]=Im(e,g);for(let E=0;E<=h;E++){const w=2*Math.PI*(E/h-.5),L=Math.sin(w),y=Math.cos(w),b=L*m*.001,P=Math.max(0,y),O=.021*Math.exp(-on(b/.016)-on((g-.365)/.068))+.012*Math.exp(-on(b/.013)-on((g-.455)/.126)),z=-.006*Math.exp(-on((Math.abs(b)-.033)/.017)-on((g-.502)/.04)),H=.006*Math.exp(-on(b/.035)-on((g-.218)/.058)),W=.006*Math.exp(-on((Math.abs(b)-.044)/.021)-on((g-.39)/.081)),I=(d+v)*5e-4+(d-v)*5e-4*(y<0?y:Math.pow(y,.69))+P*(O+H+z+W);a.push(b,(g-.5)*[.254,.247,.251,.254,.237][t],I);const Y=S+L*R*(t&&L>0?1.081:1);if(t>=2){const $=t===2?1+.128*(1-L*L):t===3?L>0?1.264:.833:1.025,dt=L*R*$,It=t===3?-.169:t===4?-.095:.014,bt=Va[t];o.push((S+dt)/bt.naturalWidth,1-(T+dt*It)/bt.naturalHeight)}else if(t===1){const $=58.7+.929*Y+.37*T,dt=87.5+.929*T-.37*Y;o.push($/160,1-dt/188)}else o.push(Y/162,1-T/191);const Q=[.718,.778,.64,.744,.56][t]-(y<0?.38:.18)*Math.min(1,1-y),tt=pe.smoothstep(g,Q-.048,Q+.042),ut=t===1?pe.smoothstep(g,.914-.205*(1-P),.955-.195*(1-P))*.86:0,Lt=t===4?.86-.15*Math.abs(L):t===3?.831:.73-.124*Math.abs(L),Pt=t>=2?1-pe.smoothstep(g,Lt,Lt+.113):1,qt=t<2?1-pe.smoothstep(g,.14,.43):0,$t=pe.smoothstep(y,t>=2?.01:.04+qt*.32,t>=2?.55:.53+qt*.27)*(1-ut)*Pt,q=[[.095,.098,.097],[.17,.151,.129],[.075,.071,.076],[.078,.065,.062],[.051,.053,.08]][t];for(let $=0;$<3;$++)l.push(pe.lerp(f[$],q[$],tt));if(l.push($t),x<u&&E<h){const $=x*(h+1)+E;c.push($,$+1,$+h+1,$+1,$+h+2,$+h+1)}}}s.setAttribute("position",new de(a,3)),s.setAttribute("uv",new de(o,2)),s.setAttribute("pigment",new de(l,4)),s.setIndex(c),s.computeVertexNormals();const p=new ye(s,r);return p.name=["Áo polo","Áo sơ mi","Lập trình viên","Người hướng dẫn","Chuyên viên dữ liệu"][t]+" · đầu",p}const Um=""+new URL("night-city-B1MS-XV3.png",import.meta.url).href,cn=1424,ni=572,si=new fe(nt(0),Z(0),Yt*712,Yt*286);class Nm{pixels=new Float32Array(cn*ni*4);contact=new Uint8Array(cn*ni).fill(255);desk(t,e,n,r,s,a=.24){const o=(t-si.x)*2/Yt,l=(e-si.y)*2/Yt,c=n/Yt,h=r/Yt,u=a*2/Yt;for(let f=Math.max(0,Math.floor(l-h-u));f<Math.min(ni,l+h+u);f++)for(let p=Math.max(0,Math.floor(o-c-u));p<Math.min(cn,o+c+u);p++){const x=Math.max(0,Math.abs(p+.5-o)-c),g=Math.max(0,Math.abs(f+.5-l)-h),m=Math.max(0,1-Math.sqrt(x*x+g*g)/u);this.contact[f*cn+p]*=1-s*m*m}}contactMap(){const t=new pr(this.contact,cn,ni,ds);return t.magFilter=t.minFilter=Le,t.needsUpdate=!0,t}constructor(){for(let t=3;t<this.pixels.length;t+=4)this.pixels[t]=1}light(t,e,n,r,s=[.69,.88,1],a=1){const o=(t-si.x)*2/Yt,l=(e-si.y)*2/Yt,c=n*2/Yt,h=c*a,u=Math.max(0,Math.floor(o-c)),f=Math.min(cn,Math.ceil(o+c)),p=Math.max(0,Math.floor(l-h)),x=Math.min(ni,Math.ceil(l+h));for(let g=p;g<x;g++)for(let m=u;m<f;m++){const d=((m-o)/c)**2+((g-l)/h)**2;if(d>=1)continue;const v=r*(1-d)**3/(1+d*3),S=(g*cn+m)*4;this.pixels[S]+=v*s[0],this.pixels[S+1]+=v*s[1],this.pixels[S+2]+=v*s[2]}}shadow(t,e,n,r,s=.4,a=.65){const o=(t-si.x)*2/Yt,l=(e-si.y)*2/Yt,c=n/Yt,h=r/Yt,u=s*2/Yt,f=Math.max(0,Math.floor(o-c-u)),p=Math.min(cn,Math.ceil(o+c+u)),x=Math.max(0,Math.floor(l-h-u)),g=Math.min(ni,Math.ceil(l+h+u));for(let m=x;m<g;m++)for(let d=f;d<p;d++){const v=Math.max(0,Math.abs(d-o)-c),S=Math.max(0,Math.abs(m-l)-h),T=Math.min(1,Math.sqrt(v*v+S*S)/u);this.pixels[(m*cn+d)*4+3]*=1-a*(1-T*T*(3-2*T))}}finish(){const t=new Uint8Array(this.pixels.length);for(let n=0;n<t.length;n++)t[n]=Math.min(255,Math.max(0,this.pixels[n]*(n%4===3?255:140)));this.pixels=new Float32Array;const e=new pr(t,cn,ni,Ke);return e.magFilter=e.minFilter=Le,e.needsUpdate=!0,e}}const Fm=`
#ifdef TAILOR
 attribute vec3 tones;
#endif
#ifdef PORTRAIT
 attribute vec4 pigment;
 varying vec4 vPigment;
#endif
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec3 vC;
uniform vec3 base;
void main(){
 vec4 p=vec4(position,1.);
 vec3 n=normal;
 vC=base;
 #ifdef TAILOR
  vC=tones;
 #endif
 #ifdef PORTRAIT
  vPigment=pigment;
 #endif
 #ifdef USE_INSTANCING
   p=instanceMatrix*p;
   mat3 m=mat3(instanceMatrix);
   n=m*(n/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
 #endif
 #ifdef USE_INSTANCING_COLOR
   vC=instanceColor;
 #endif
 vec4 world=modelMatrix*p;
 vWorld=world.xyz;
 vN=normalize(mat3(modelMatrix)*n);
 vUv=uv;
 gl_Position=projectionMatrix*viewMatrix*world;
}
`,Om=`
#ifdef PORTRAIT
 varying vec4 vPigment;
#endif
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec3 vC;
uniform vec3 base;
uniform sampler2D atlas;
uniform sampler2D deskMap;
uniform sampler2D paint;
uniform sampler2D noiseMap;
uniform sampler2D mirror;
uniform vec4 extent;
uniform vec2 res;
uniform float reflection;
uniform float flash;
uniform float power;
uniform float opacity;
uniform float frequency;
uniform float high;
uniform vec3 glowPos;
uniform vec3 glowTint;
void main(){
 vec3 n=normalize(vN);
 vec3 ray=cameraPosition-vWorld;
 float dist=length(ray);
 vec3 v=normalize(ray);
 vec2 p=(vWorld.xz-extent.xy)/extent.zw;
 vec4 a=texture2D(atlas,p);
 vec3 c=vC;
 float alpha=opacity;
 float lum=power;
 if(c.r<0.){c.r=-c.r-.001;lum=1.;}
 #ifdef PAINT
  vec4 t=texture2D(paint,vUv);
  #ifdef PORTRAIT
    c=mix(vPigment.rgb,t.rgb*base,vPigment.a);
  #else
    c*=t.rgb;
  #endif
  alpha*=t.a;
  if(alpha<.018)discard;
 #endif
 #ifdef SURFACE
  vec2 uv=vWorld.xz/frequency;
  vec3 pixel=texture2D(paint,uv).rgb;
  c*=pixel;
 #endif
 float y=clamp(vWorld.y/3.05,0.,1.);
 float ao=mix(a.a,1.,smoothstep(0.,1.0,vWorld.y));
 if(abs(vWorld.y-.759)<.004 && n.y>.97){
  ao*=texture2D(deskMap,p).r;
 }
 float nd=clamp(.78+.29*n.y+.077*n.x-.043*n.z,.35,1.1);
 float nearLamp=1.-smoothstep(1.6,5.,length((vWorld.xz-vec2(20.,0.))*vec2(.73,1.)));
 float fade=1.+(flash-1.)*nearLamp;
 vec3 pool=a.rgb*vec3(1.34,1.67,1.48)*fade;
 vec3 ambient=vec3(.107,.159,.183);
 float edge=1.-.23*smoothstep(2.81,3.05,vWorld.y);
 vec3 light=(ambient+pool*(.78+.38*y))*nd*edge;
 float noise=texture2D(noiseMap,vec2(vWorld.x+vWorld.z,vWorld.y+vWorld.z*.25)*.49).r;
 float f=1.-abs(dot(v,n));
 vec3 col=c*light*ao;
 // Glancing response of the metal and laminate, with slight cool indirect light.
 float glint=pow(max(dot(reflect(-v,n),normalize(vec3(.1,1.,-.18))),0.),13.);
 col+=glint*vec3(.029,.045,.047)*pool.g*ao;
 if(vWorld.y<.78 && n.y<-.6)col*=.48;
 col+=vec3(.032,.052,.064)*(f*f*f)*(.4+pool.g)*ao;
 col*=.955+noise*.09;
 vec3 glowDelta=vWorld-glowPos;
 col+=glowTint*max(0.,1.-length(glowDelta*vec3(.7,1.,.7))*.44)*(.18+c*.75);
 #ifdef FLOOR
  if(reflection>.01){
   vec2 s=gl_FragCoord.xy/res;s.y=1.-s.y;
   float grain=texture2D(noiseMap,vWorld.xz*.085).r;
   float rough=(.002+.004*grain)*min(1.,dist*.33);
   s+=vec2(noise-.5,grain-.5)*rough;
   vec3 ref=texture2D(mirror,s).rgb;
   if(high>.5){
    vec2 a1=vec2(rough*.33,rough*1.21);
    vec2 a2=vec2(rough*.25,-rough*1.38);
    ref=.36*ref+.16*(texture2D(mirror,s+a1).rgb+texture2D(mirror,s-a1).rgb+texture2D(mirror,s+a2).rgb+texture2D(mirror,s-a2).rgb);
   }
   col*=.80;
   col+=ref*(.15+.48*f*f)*(.48+pixel.r)*reflection*ao;
  }
 #endif
 #ifdef GLASS
  float g=pow(f,2.);
  col=vec3(.245,.385,.43)+vec3(.17,.23,.26)*g;
  alpha=(.092+.30*g);
  float bands=mod(vWorld.y,.045);
  if(vWorld.y>1.07&&vWorld.y<1.32&&bands<.019)alpha+=.25;
  if(abs(vWorld.y-1.055)<.006||abs(vWorld.y-1.338)<.006)alpha+=.45;
  vec3 r=reflect(-v,n);
  float u=vWorld.x+vWorld.z+(3.05-vWorld.y)*dot(r.xz,vec2(1.))/max(r.y,.05);
  if(r.y>0.) {
   float spot=(1.-smoothstep(.09,.27,abs(fract(u/4.75)-.5)));
   alpha+=.08*spot*smoothstep(.01,.18,r.y);
  }
 #endif
 #ifdef PANEL
  float center=1.-smoothstep(.36,.53,max(abs(vUv.x-.5),abs(vUv.y-.5)));
  c*=.87+center*.13;
 #endif
 col=mix(col,c,lum);
 #if defined(PORTRAIT) || defined(TAILOR)
  // White fabric and faces should retain detail even under the bright fixture at D08.
  float peak=max(max(col.r,col.g),col.b);
  float excess=max(0.,peak-.43);
  if(excess>0.) col*=(.43+excess/(1.+3.8*excess))/peak;
 #endif
 float fog=1.-exp(-dist*(.017+.001*min(dist,30.)));
 fog*=1.-lum*.33;
 col=mix(col,vec3(.028,.084,.099),fog);
 gl_FragColor=vec4(col,alpha);
}
`;function Bm(i,t=!1){const e=new Jt().setRGB((i>>16&255)/255,(i>>8&255)/255,(i&255)/255);return t&&(e.r=-e.r-.001),e}function hi(i,t,e,n=!1){const r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);const s=new P0(r);return n&&(s.wrapS=s.wrapT=is),s.anisotropy=4,s}const vc={box:new Pn,cylinder:new ar(.5,.5,1,12),stem:new ar(.5,.5,1,6),round:new Vi(.5,12,9),card:new Yn,pot:new ar(.5,.37,1,16),leaf:new Vi(.5,6,4),tire:new oo(.4375,.0625,6,24)},xl=new re,zm=new F,gl=new re().makeScale(0,0,0).setPosition(0,-100,0);class $s{constructor(t,e=0,n=0,r=0,s=0,a=!1){this.studio=t,this.dynamic=a,this.obj.position.set(e,n,r),this.obj.rotation.y=s}studio;dynamic;obj=new Be;parts=[];get position(){return this.obj.position}get rotation(){return this.obj.rotation}get visible(){return this.obj.visible}set visible(t){this.obj.visible=t,this.sync()}sync(){this.obj.updateMatrix();for(const t of this.parts)t.batch&&(t.batch.setMatrixAt(t.i,this.obj.visible?xl.multiplyMatrices(this.obj.matrix,t.m):gl),t.batch.instanceMatrix.needsUpdate=!0)}part(t,e,n,r,s,a,o,l,c=0,h=0,u=0,f=!1,p){const x=new ze().setFromEuler(new Ne(c,h,u,"YXZ")),g=new re().compose(new F(e,n,r),x,zm.set(s,a,o)),m={who:this,m:g,c:Bm(l,f),i:0};return this.parts.push(m),this.studio.enqueue(t,m,p),this}box(t,e,n,r,s,a,o,l=0,c=0,h=0,u=!1){return this.part("box",t,e,n,r,s,a,o,c,l,h,u)}bulb(t,e,n,r,s,a,o,l=0,c=0){return this.box(t,e,n,r,s,a,o,l,c,0,!0)}ell(t,e,n,r,s,a,o,l=0,c=0,h=0){return this.part("round",t,e,n,r,s,a,o,c,l,h)}cyl(t,e,n,r,s,a,o,l=0,c=0){return this.part("cylinder",t,e,n,r,s,a,o,l,0,c)}card(t,e,n,r,s,a,o=0,l=0,c=16777215){return this.part("card",t,e,n,r,s,1,c,l,o,0,!1,a)}rod(t,e,n,r){const s=new F(e[0]-t[0],e[1]-t[1],e[2]-t[2]),a=s.length(),o=new Ne().setFromQuaternion(new ze().setFromUnitVectors(new F(0,1,0),s.normalize()),"YXZ");return this.part("stem",(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,n,a,n,r,o.x,o.y,o.z)}}class km{scene=new za;bake=new Nm;rnd=rn(1986);common={deskMap:{value:null},atlas:{value:null},extent:{value:si},flash:{value:1},mirror:{value:null},reflection:{value:0},res:{value:new Zt(1,1)},high:{value:1},glowPos:{value:new F(0,-10,0)},glowTint:{value:new F},noiseMap:{value:hi(256,256,(t,e,n)=>{const r=t.createImageData(e,n);for(let s=0;s<r.data.length;s+=4)r.data[s]=r.data[s+1]=r.data[s+2]=this.rnd()*255,r.data[s+3]=255;t.putImageData(r,0,0)},!0)}};floors=new dn;glass=this.shader(null,0,0,{GLASS:1},!0);standard=this.shader();base=new $s(this);buckets=new Map;textures=new Map;constructor(){this.scene.background=new Jt(725790),this.scene.add(this.floors)}shader(t=null,e=0,n=0,r={},s=!1){const a={...t?n?{SURFACE:1}:{PAINT:1}:{},...r};return new Ue({vertexShader:Fm,fragmentShader:Om,defines:a,transparent:s,depthWrite:!s,side:r.GLASS?hn:Rn,forceSinglePass:!0,uniforms:{...this.common,paint:{value:t},base:{value:new F(1,1,1)},power:{value:e},opacity:{value:1},frequency:{value:n||1}}})}label(t,e,n,r,s=.4,a=!1){return this.textures.has(t)||this.textures.set(t,this.shader(hi(e,n,r),s,0,{},a)),this.textures.get(t)}actor(t,e,n,r=0){return new $s(this,t,e,n,r,!0)}at(t,e,n,r=0){return new $s(this,t,e,n,r)}block([t,e,n,r],s,a,o,l=0){this.base.box(nt((t+n)/2),s,Z((e+r)/2),Math.max(.065,Yt*(n-t)+l),a,Math.max(.065,Yt*(r-e)+l),o)}ground(t,e,n=0,r=!1){const[s,a,o,l]=t,c=new ye(vc.card,e);c.position.set(nt((s+o)/2),r?Ae:n,Z((a+l)/2)),c.rotation.x=r?Math.PI/2:-Math.PI/2,c.scale.set(Yt*(o-s),Yt*(l-a),1),r?this.scene.add(c):this.floors.add(c)}shade([t,e,n,r],s=.48,a=.78){this.bake.shadow(nt((t+n)/2),Z((e+r)/2),Yt*(n-t),Yt*(r-e),s,a)}enqueue(t,e,n=this.standard){const r=e.who.position,s=e.m.elements,a=e.who.dynamic?"dyn":n===this.standard?Math.floor((r.x+s[12])/13)+","+Math.floor((r.z+s[14])/14):"labels",o=t+":"+n.uuid+":"+a;this.buckets.has(o)||this.buckets.set(o,{shape:t,mat:n,parts:[]}),this.buckets.get(o).parts.push(e)}finish(){this.common.atlas.value=this.bake.finish(),this.common.deskMap.value=this.bake.contactMap();for(const{shape:t,mat:e,parts:n}of this.buckets.values()){const r=new sl(vc[t],e,n.length),s=n[0].who.dynamic;s&&(r.frustumCulled=!1,r.instanceMatrix.setUsage(Fh)),n.forEach((a,o)=>{a.who.obj.updateMatrix(),r.setMatrixAt(o,a.who.visible?xl.multiplyMatrices(a.who.obj.matrix,a.m):gl),r.setColorAt(o,a.c),s&&(a.i=o,a.batch=r)}),s||r.computeBoundingSphere(),this.scene.add(r)}this.buckets.clear()}}const co=new Image;co.src=Um;const Vm=co.decode();function Gm(i){const t=new Me(co);t.wrapS=rs,t.anisotropy=4,t.needsUpdate=!0;const e=new ye(new Vi(2,32,18),new Ue({side:Ie,depthWrite:!1,uniforms:{photo:{value:t}},vertexShader:`
  varying vec3 direction;
  void main(){
   direction=position;
   vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
   gl_Position=clip.xyww;
  }`,fragmentShader:`
   varying vec3 direction;
   uniform sampler2D photo;
   void main(){
    vec3 dir=normalize(direction);
    vec2 uv=vec2(.474+atan(dir.x,-dir.z)*.478+cameraPosition.x*.0023,
       .502+asin(dir.y)*1.46+cameraPosition.y*.003);
    vec3 c=texture2D(photo,uv).rgb;
    c=mix(c,vec3(.018,.068,.138),smoothstep(.891,1.19,uv.y));
    c=mix(c,vec3(.021,.047,.074),1.-smoothstep(-.175,.075,uv.y));
    gl_FragColor=vec4(c*vec3(.81,.9,.97),1.);
   }`}));e.name="Bờ sông · lớp đường chân trời",e.frustumCulled=!1,e.renderOrder=200,i.scene.add(e);const n=rn(842),r=hi(768,1024,(h,u,f)=>{h.fillStyle="#08131f",h.fillRect(0,0,u,f);for(let p=0;p<f;p+=32)for(let x=0;x<u;x+=19.2){const g=n()<.18,m=g?["#deb681","#abc4dc","#718790","#77888d","#464c45"]:["#102334","#1b3043","#0c1b28","#0e1f2b"];h.fillStyle=m[Math.floor(n()*m.length)],h.fillRect(x+1,p+4,17,20),h.fillStyle=g?"#d7edf89c":"#6587a42a",h.fillRect(x+1,p+4,17,2),h.fillStyle="#08131fb5",h.fillRect(x+1,p+17,17,7),n()>.41&&h.fillRect(x+1,p+8,8,16),h.fillStyle="#4e62732f",h.fillRect(x,p+29,19.2,2)}},!0),s=[[-36,27,10,9,5.4],[-21,34,8,9,1.1],[-16,18,5.9,4.7,3.6],[-11,27,4.88,5.2,-1.57],[-3,19,8,3.8,-2.16],[6,29,5.1,8.3,-3.8],[15,32,5.4,4.2,2.64],[20,22,3.8,4.7,4.63],[29,23,5.9,8.7,-1.47],[36,30,9,6,2.42],[48,27,7,6,6.4],[57,24,8.2,7.6,1.4]],a=new sl(new Pn,new Ue({uniforms:{facade:{value:r}},vertexShader:`
    varying vec3 pt;varying vec3 nor;
    void main(){
     vec4 pos=instanceMatrix*vec4(position,1.);
     pt=pos.xyz;nor=normal;
     gl_Position=projectionMatrix*viewMatrix*pos;
    }`,fragmentShader:`
    varying vec3 pt;varying vec3 nor;uniform sampler2D facade;
    void main(){
     vec2 st=vec2(pt.x+pt.z,pt.y)*vec2(.032,.026);
     vec3 tint=texture2D(facade,st).rgb;
     tint=mix(tint,vec3(.031,.072,.102),.29+.26*abs(nor.x));
     if(nor.y>.8)tint=vec3(.069,.113,.143);
     gl_FragColor=vec4(tint,1.);
    }`}),s.length);a.name="Tháp văn phòng · lớp gần",s.forEach(([h,u,f,p,x],g)=>{const m=Z(19)-u;a.setMatrixAt(g,new re().makeScale(f,25,p).setPosition(h,x-12.5,m));const d=i.at(h,x,m);d.box(0,.081,0,f+.15,.162,p+.15,1254452),d.box(-f*.24,.61,.16,f*.275,1.12,p*.393,2372938),d.box(-f*.21,1.8,0,.049,2.31,.049,1252646),d.bulb(-f*.21,2.96,0,.115,.082,.115,16730935);for(const v of[-1,1])d.bulb(v*f*.47,.2,p*.465,.074,.087,.075,16270135),g%3===0&&d.bulb(v*(f*.5-.034),-6,p/2+.014,.067,12,.023,4813473)}),i.scene.add(a);const o=new Ue({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}",fragmentShader:`
    varying vec3 pos;
    void main(){
     vec3 r=normalize(pos-cameraPosition);
     float edge=pow(1.-abs(r.z),2.);
     vec3 col=vec3(.10,.21,.245);float a=.055+.28*edge;
     if(r.y>.035){
      vec2 hit=pos.xz+vec2(r.x,-r.z)*(3.02-pos.y)/r.y;
      vec2 grid=abs(fract(hit/vec2(5.,4.1))-.5);
      float strip=(1.-smoothstep(.098,.16,grid.x))*(1.-smoothstep(.047,.11,grid.y));
      col+=vec3(.49,.62,.63)*strip;a+=.12*strip;
     }
     gl_FragColor=vec4(col,a);
    }`}),l=new Yn(73.81,2.44);l.translate(nt(361.5),1.614,Z(19)-.012);const c=new ye(l,o);c.renderOrder=-2,c.name="Kính mặt bắc",i.scene.add(c)}class Hm{ctx;main;air;fan;room;printer;printerPan;active=!1;gain=.55;rng=rn(7789);footSide=!1;lastTap=-1;lastKey=[-1,-1];lastStep=0;get state(){return this.ctx?.state??"idle"}unlock(){try{if(!this.ctx){const t=this.ctx=new AudioContext,e=this.main=t.createGain();e.gain.value=0,e.connect(t.destination);const n=this.air=t.createBuffer(1,t.sampleRate*4,t.sampleRate),r=n.getChannelData(0);for(let u=0;u<r.length;u++)r[u]=this.rng()*2-1;const s=(u,f,p,x="bandpass")=>{const g=t.createBufferSource(),m=t.createBiquadFilter(),d=t.createGain();return g.buffer=n,g.loop=!0,m.type=x,m.frequency.value=u,m.Q.value=f,d.gain.value=p,g.connect(m).connect(d).connect(e),g.start(0,this.rng()*2),d};s(152,.81,.19,"lowpass"),s(675,.48,.014),this.fan=s(1170,7,.01),this.room=s(288,11,.006);const a=t.createOscillator();a.type="triangle",a.frequency.value=82;const o=t.createGain();o.gain.value=.008,a.connect(o).connect(e),a.start();const l=t.createOscillator();this.printer=t.createGain(),this.printer.gain.value=0,this.printerPan=t.createStereoPanner(),l.type="sawtooth",l.frequency.value=245;const c=t.createOscillator(),h=t.createGain();c.frequency.value=.81,h.gain.value=118,c.connect(h).connect(l.frequency),c.start(),l.connect(this.printer).connect(this.printerPan).connect(e),l.start()}this.ctx.resume().catch(()=>{}),this.volume(this.gain)}catch{}}volume(t){this.gain=t,this.ctx&&this.main.gain.setTargetAtTime(this.active?t:0,this.ctx.currentTime,.062)}play(t){this.active=t,t&&this.unlock(),this.volume(this.gain)}update(t,e,n){if(!this.ctx)return;const r=this.ctx.currentTime,s=Math.max(0,1-Math.abs(t.z-Z(129))/8),a=Math.min(1,Math.max(0,(t.x-nt(418))/5))*Math.max(0,1-Math.abs(t.z)/4);this.fan.gain.setTargetAtTime(.002+.072*s,r,.24),this.room.gain.setTargetAtTime(.002+.19*a,r,.35);const o=nt(316)-t.x,l=Z(198)-t.z,c=Math.hypot(o,l);this.printer.gain.setTargetAtTime(n?.023*Math.max(0,1-c/5)*(.62+.38*Math.cos(r*5.1)):0,r,.06),this.printerPan.pan.setTargetAtTime((Math.cos(e)*o-Math.sin(e)*l)/Math.max(c,1),r,.06)}activity(t,e,n,r){if(!this.ctx||!this.active)return;const s=(l,c,h)=>{const u=l.x-t.x,f=l.z-t.z,p=Math.hypot(u,f);if(p>=c)return;const x=.82*(Math.cos(e)*u-Math.sin(e)*f)/Math.max(1,p),g=(1-p/c)**1.42;h===2?(this.burst(133,.255*g,.204,x),this.burst(390,.058*g,.105,x,.031,1.27)):(this.burst((h?2350:1760)+180*this.rng(),.079*g,.037,x,0,2.3),this.burst(h?735:512,.096*g,.061,x,.009,1.43))};for(const[l,c]of r.keyboards.entries()){const h=Math.floor(n*(l?3.32:6.12)+.43*Math.sin(4*n+l));this.lastKey[l]!==h&&(this.lastKey[l]=h,c.typing&&h%11<8&&s(c.position,4.8,l))}const{position:a,stepIndex:o}=r.walker;o>this.lastStep&&o>0&&s(a,5,2),this.lastStep=o}knock(t,e,n){const r=Math.floor((n+.035)*3.92/(Math.PI*2));if(r===this.lastTap)return;this.lastTap=r;const s=nt(555.5)-t.x,a=Z(73)-t.z,o=Math.hypot(s,a);if(o>5.5)return;const l=(Math.cos(e)*s-Math.sin(e)*a)/Math.max(1,o),c=.92*Math.min(1,(5.5-o)*.26);this.burst(585,c,.166,l,0,7),this.burst(1460,c*.28,.11,l,.004,11)}burst(t,e,n,r,s=0,a=.82){if(!this.ctx)return;const o=this.ctx,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain(),u=o.currentTime+s,f=o.createStereoPanner();l.buffer=this.air,c.type="bandpass",c.frequency.value=t,c.Q.value=a,f.pan.value=r,h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(e,u+.006),h.gain.exponentialRampToValueAtTime(1e-4,u+n),l.connect(c).connect(h).connect(f).connect(this.main),l.start(u,this.rng()*2),l.stop(u+n+.04)}foot(t){this.footSide=!this.footSide;const e=this.footSide?.16:-.16;this.burst(127+this.rng()*37,t?.94:.74,.215,e),this.burst(620+this.rng()*250,.095,.159,e,.038),this.burst(2300,.022,.123,e,.065),this.burst(344,.045,.245,-e,.13)}transition(t=!1){this.burst(113,.87,.74,0),this.burst(t?1100:389,t?.235:.135,t?1.8:.53,0,.125),this.burst(1735,.069,.21,.13,.165)}}class Wm{constructor(t,e,n,r){this.canvas=t,this.player=e,this.active=n,this.pause=r;const s=()=>{this.mobile=!0,document.body.classList.add("mobile")};this.mobile&&s(),window.addEventListener("pointerdown",c=>{c.pointerType==="touch"&&s()},{capture:!0}),window.addEventListener("keydown",c=>{!n()||c.metaKey||c.ctrlKey||c.altKey||["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(c.code)&&(e.keys.add(c.code),c.preventDefault())}),window.addEventListener("keyup",c=>e.keys.delete(c.code)),window.addEventListener("blur",()=>{n()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&r()}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===t?(this.lockTime=performance.now(),this.dragging=!1,n()||document.exitPointerLock()):n()&&!this.mobile&&this.lockTime>0&&(this.lockTime=0,r())}),document.addEventListener("mousemove",c=>{n()&&document.pointerLockElement===t&&performance.now()-this.lockTime>65&&e.look(c.movementX,c.movementY)}),t.addEventListener("contextmenu",c=>c.preventDefault()),t.addEventListener("pointerdown",c=>{if(n()){if(c.preventDefault(),c.pointerType==="mouse")document.pointerLockElement!==t&&(this.dragging=!0,this.request());else{if(this.panId>=0||c.clientX<innerWidth*.36)return;this.panId=c.pointerId}this.last={x:c.clientX,y:c.clientY};try{t.setPointerCapture(c.pointerId)}catch{}}}),t.addEventListener("pointermove",c=>{!n()||document.pointerLockElement===t||(c.pointerType!=="mouse"?this.panId!==c.pointerId:!this.dragging)||(e.look(c.clientX-this.last.x,c.clientY-this.last.y,c.pointerType!=="mouse"),this.last={x:c.clientX,y:c.clientY})});const a=zt("joystick"),o=c=>{if(!n()||c.pointerId!==this.stickId)return;const h=a.getBoundingClientRect(),u=h.width*.37,f=c.clientX-h.left-h.width/2,p=c.clientY-h.top-h.height/2,x=Math.max(u,Math.hypot(f,p));e.joy.x=f/x,e.joy.y=p/x,a.querySelector("i").style.transform="translate("+f*u/x+"px,"+p*u/x+"px)"};a.addEventListener("pointerdown",c=>{this.stickId>=0||!n()||(c.preventDefault(),c.stopPropagation(),this.stickId=c.pointerId,a.setPointerCapture(c.pointerId),o(c))}),a.addEventListener("pointermove",o);const l=c=>{c.pointerId===this.stickId&&(this.stickId=-1,e.joy={x:0,y:0},a.querySelector("i").style.transform=""),c.pointerId===this.panId&&(this.panId=-1),c.pointerType==="mouse"&&(this.dragging=!1)};window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),zt("mobile-pause").addEventListener("pointerdown",c=>{n()&&(c.preventDefault(),c.stopPropagation(),this.pause())}),zt("run").addEventListener("pointerdown",c=>{n()&&(c.preventDefault(),e.sprint=!e.sprint,zt("run").classList.toggle("on",e.sprint))})}canvas;player;active;pause;mobile=matchMedia("(pointer:coarse)").matches;dragging=!1;last={x:0,y:0};stickId=-1;panId=-1;lockTime=0;lockTask=0;request(){if(this.mobile||!this.active()||document.pointerLockElement===this.canvas||!this.canvas.requestPointerLock)return;const t=++this.lockTask;try{const e=this.canvas.requestPointerLock();e&&e.catch(()=>{t===this.lockTask&&(this.lockTime=0)})}catch{this.lockTime=0}}release(t=!0){this.lockTask++,this.stickId=this.panId=-1,this.dragging=!1,this.player.release(),zt("joystick").querySelector("i").style.transform="",zt("run").classList.remove("on"),t&&(this.lockTime=0,document.pointerLockElement&&document.exitPointerLock())}}const ii=.265,Ga=(i,t,e)=>Math.max(t,Math.min(i,e));function Wr([i,t,e,n],r=0){return{l:nt(Math.min(i,e))-r,t:Z(Math.min(t,n))-r,r:nt(Math.max(i,e))+r,b:Z(Math.max(t,n))+r,active:!0}}class Xm{walls=[];chairs=new Map;cells=new Map;variable=[];constructor(){for(const t of Bl)this.insert(Wr(t,.028));for(let t=1;t<jr.length;t++){const[e,n]=jr[t-1],[r,s]=jr[t];this.insert(Wr([e,n,r,s],.04))}for(const t of xr){const e=Wr([t.x,t.z,t.x,t.z],.32);t.key&&this.chairs.set(t.key,e),t.key.startsWith("desk-7-")||t.key.startsWith("desk-8-")||t.key.startsWith("meet-")?this.variable.push(e):this.insert(e)}}insert(t){this.walls.push(t);for(let e=Math.floor((t.l-.6)/2);e<=Math.floor((t.r+.6)/2);e++)for(let n=Math.floor((t.t-.6)/2);n<=Math.floor((t.b+.6)/2);n++){const r=e*256+n;this.cells.has(r)||this.cells.set(r,[]),this.cells.get(r).push(t)}}dynamic(t,e,n,r){const s=Wr([t-n/Yt,e-r/Yt,t+n/Yt,e+r/Yt]);return this.variable.push(s),s}move(t,e,n){const r=Math.max(1,Math.ceil(Math.hypot(e,n)/.085));for(let s=0;s<r;s++){t.x+=e/r,t.z+=n/r;const a=this.cells.get(Math.floor(t.x/2)*256+Math.floor(t.z/2));for(let o=0;o<2;o++){if(a)for(const l of a)this.resolve(t,l);for(const l of this.variable)l.active&&this.resolve(t,l)}}}resolve(t,e){const n=t.x-Ga(t.x,e.l,e.r),r=t.z-Ga(t.z,e.t,e.b),s=n*n+r*r;if(!(s>=ii*ii))if(s>1e-12){const a=ii/Math.sqrt(s)-1;t.x+=n*a,t.z+=r*a}else{const a=Math.min(t.x-e.l,e.r-t.x,t.z-e.t,e.b-t.z);a===t.x-e.l?t.x=e.l-ii:a===e.r-t.x?t.x=e.r+ii:a===t.z-e.t?t.z=e.t-ii:t.z=e.b+ii}}}class qm{constructor(t,e){this.physics=t,this.prefs=e}physics;prefs;position={...Js};yaw=0;pitch=-.035;runPhase=0;stride=0;bounce=0;vx=0;vz=0;keys=new Set;joy={x:0,y:0};sprint=!1;release(){this.keys.clear(),this.sprint=!1,this.joy={x:0,y:0},this.vx=this.vz=this.bounce=0}reset(){this.release(),this.position={...Js},this.yaw=0,this.pitch=-.035,this.runPhase=this.stride=0}look(t,e,n=!1){const r=this.prefs.sensitivity*(n?.005:.00205);this.yaw-=t*r,this.pitch=Ga(this.pitch-e*r,-1.45,1.45)}update(t,e){const n=S=>+this.keys.has(S),r=this.joy.x+n("KeyD")-n("KeyA"),s=this.joy.y+n("KeyS")-n("KeyW"),a=this.sprint||n("ShiftLeft")+n("ShiftRight")>0,o=(a?5.1:2.75)/Math.max(Math.hypot(r,s),1),l=Math.cos(this.yaw),c=Math.sin(this.yaw),h=(l*r+c*s)*o,u=(-c*r+l*s)*o,f=Math.hypot(r,s)>.01?.082:.046,p=-Math.expm1(-t/f),x=h*t+(this.vx-h)*p*f,g=u*t+(this.vz-u)*p*f;this.vx+=(h-this.vx)*p,this.vz+=(u-this.vz)*p;const m={...this.position};this.physics.move(this.position,x,g),Math.abs(this.position.x-m.x)<1e-6&&(this.vx=0),Math.abs(this.position.z-m.z)<1e-6&&(this.vz=0);const d=Math.hypot(this.position.x-m.x,this.position.z-m.z);if(this.stride+=d/(a?1.08:.84),this.stride>=1&&(this.stride%=1,e(a)),a&&this.prefs.bob&&Math.hypot(r,s)>.05&&d>t*.15){const S=pe.smoothstep(d/Math.max(1e-4,t),.18,4.9);this.runPhase+=d/1.08*Math.PI,this.bounce+=(S-this.bounce)*-Math.expm1(-t/.092)}else this.runPhase=0,this.bounce=0;return m}sync(t){const e=this.prefs.bob?this.bounce:0;t.position.set(this.position.x,Xa+e*.021*Math.sin(2*this.runPhase),this.position.z),t.rotation.set(this.pitch,this.yaw,e*.0032*Math.sin(this.runPhase),"YXZ")}}const Ym=8;class $m{phase="intro";progress=0;round=0;locked=!1;anomaly=null;reset(){this.phase="intro",this.progress=0,this.round=0,this.anomaly=null,this.locked=!1}choose(t){if(this.locked||this.phase==="won")return null;if(this.locked=!0,this.phase==="intro")return t==="B"&&(this.phase="round"),t==="B"?"learned":"repeat";const e=t==="A"==(this.anomaly!==null);return this.progress=e?this.progress+1:0,this.progress===Ym?(this.phase="won","win"):e?"correct":"reset"}startRound(t){this.phase!=="won"&&(this.locked=!1,this.anomaly=this.phase==="intro"?null:t,this.phase==="round"&&this.round++)}}class jm{armed=!1;latched=!1;reset(){this.armed=!1,this.latched=!1}detect(t,e){if(this.latched)return null;e.z<Z(234)&&(this.armed=!0);const n=Ii.z-1.14,r=ns.x-1.16,s=this.armed&&Math.abs(e.x-Ii.x)<1.02&&t.z<n&&e.z>=n,a=Math.abs(e.z-ns.z)<.91&&t.x<r&&e.x>=r;return!s&&!a?null:(this.latched=!0,s?"A":"B")}}function Km(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Re;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=bc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][f]);const x=bc(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function bc(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new Xe(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,p=h.count;f<p;f++)for(let x=0;x<e;x++){const g=h.getComponent(f,x);o.setComponent(f+u,x,g)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}class we{pieces=[];add(t,e,n=[0,0,0],r=[0,0,0]){const s=t.index?t.toNonIndexed():t,a=new Jt().setRGB((e>>16&255)/255,(e>>8&255)/255,(e&255)/255),o=new Float32Array(s.getAttribute("position").count*3);for(let l=0;l<o.length;l+=3)o[l]=a.r,o[l+1]=a.g,o[l+2]=a.b;return s.setAttribute("tones",new Xe(o,3)),s.deleteAttribute("uv"),s.applyQuaternion(new ze().setFromEuler(new Ne(...r,"YXZ"))),s.translate(...n),this.pieces.push(s),this}orb(t,e,n,r){return this.add(new Vi(.5,14,10).scale(...n),t,e,r)}box(t,e,n,r){return this.add(new Pn(...n),t,e,r)}strip(t,e,n,r){const s=new F(...n).sub(new F(...e)),a=s.length(),o=new F(...e).lerp(new F(...n),.5),l=new ze().setFromUnitVectors(new F(0,1,0),s.normalize());return this.add(new Pn(r,a+.004,.005).applyQuaternion(l),t,o.toArray())}patch(t,e,n,r){const s=new Re;return s.setAttribute("position",new de([...e,...n,...r,...e,...r,...n],3)),s.computeVertexNormals(),this.add(s,t)}form(t,e,n=0,r=0){const s=new Re,a=[],o=[],l=30;return e.forEach(([c,h,u,f],p)=>{for(let x=0;x<l;x++){const g=x/l*2*Math.PI,m=(Math.sin(11*g+4*c)+.4*Math.sin(17*g-13*c))*r;if(a.push(n+Math.sin(g)*(h*.5+m),c,(f||0)+Math.cos(g)*(u*.5+m)),p>0){const d=(p-1)*l+x,v=(p-1)*l+(x+1)%l;o.push(d,v,d+l,d+l,v,v+l)}}}),s.setAttribute("position",new de(a,3)),s.setIndex(o),s.computeVertexNormals(),this.add(s,t)}join(t,e,n=[0,0,0]){const r=Km(this.pieces,!1),s=new ye(r,e);return s.position.set(...n),t.add(s),s}}class Zm{constructor(t,e,n,r){this.anchor=t,this.localEyeHeight=n,this.range=r,this.c=Math.cos(e),this.s=Math.sin(e)}anchor;localEyeHeight;range;armed=!1;state=null;lastTime=0;c;s;get engaged(){return this.state!==null}arm(){this.reset(),this.armed=!0}reset(){this.armed=!1,this.state=null,this.lastTime=0}sample(t,e){if(!this.armed)return null;const n=e.x-this.anchor.x,r=e.z-this.anchor.z,s=Math.hypot(n,r);if(!this.state&&s>this.range)return null;const a=n*this.c-r*this.s,o=n*this.s+r*this.c,l=Math.atan2(a,o),c=Xa-this.anchor.y,h=pe.clamp(Math.atan2(this.localEyeHeight-c,s),-.55,.14);this.state||(this.lastTime=t,this.state={elapsed:0,workTime:t,yaw:l,pitch:h,eye:new F});const u=this.state,f=Math.max(0,t-this.lastTime);this.lastTime=t,u.elapsed=Math.max(0,t-u.workTime);const p=-Math.expm1(-f*18);return u.yaw+=pe.clamp((l-u.yaw)*p,-f*4.7,f*4.7),u.pitch=pe.lerp(u.pitch,h,p),u.eye.set(a,c,o),u}}const{lerp:Jm,clamp:Mc,smoothstep:Qm}=pe;function _l(i,t,e,n){const r=Qm(e.elapsed,n==="developer"?.055:.025,n==="analyst"?.54:.39);if(!r)return;const s=n==="developer"?.24:.43,a=Mc(e.yaw*s,n==="developer"?-.34:-.82,n==="developer"?.34:.82),o=Mc(e.yaw,a-1.225,a+1.225),l=n==="developer"?-.128:n==="analyst"?.058:-.043,c=new ze().setFromEuler(new Ne(e.pitch,o,l,"YXZ")),h=i.quaternion.clone().multiply(t.quaternion);i.rotation.set(Jm(i.rotation.x,n==="mentor"?-.047:-.054,r),a*r,0,"YXZ"),t.quaternion.copy(i.quaternion).invert().multiply(h.slerp(c,r))}function tx(i,t){const e=t.clone().sub(i),n=Math.max(.001,e.length());e.divideScalar(n);const r=.266,s=.25,a=(r*r-s*s+n*n)/(2*n),o=Math.sqrt(Math.max(0,r*r-a*a)),l=new F(-.61,-1,.49);return l.addScaledVector(e,-l.dot(e)).normalize(),i.clone().addScaledVector(e,a).addScaledVector(l,o)}function lo(i,t){return i.label("work/"+t,960,540,(e,n,r)=>{const s=rn(120),a=(x,g,m,d,v)=>{e.fillStyle=v,e.fillRect(x,g,m,d)},o=(x,g,m,d,v="#b0c3d8",S=!1)=>{e.fillStyle=v,e.font=(S?"500 ":"600 ")+d+"px "+(S?"Consolas,monospace":'"Manrope Variable",Arial'),e.textBaseline="middle",e.fillText(x,g,m)},l=(x,g,m,d)=>{e.fillStyle=d,e.beginPath(),e.arc(x,g,m,0,7),e.fill()},c="#314458",h="#68d8c4",u="#65aaff",f="#e5b378",p="#bc91ef";a(0,0,n,r,"#101c2b"),a(0,0,n,32,"#1d3045");for(const[x,g]of[h,"#ebaf73","#818cac"].entries())l(17+x*20,16,5,g);if(o({editor:"nightshift   /   workspace",metrics:"North Studio    /    Hoạt động",sheets:"Kế hoạch công việc   •   Tháng 12",layout:`Mặt bằng văn phòng   /   Tầng ${Tn}`}[t],365,16,14),t==="editor"){a(0,32,191,484,"#142235"),a(191,32,769,36,"#182736"),o("PROJECT",21,54,14,"#e7eff9",!0);const x=["▾  nightshift","   ▾  app","      ◇  timeline.ts","      ◆  office.ts","      ◇  colors.ts","      ◇  board.ts","   ▸  assets","   ▸  ui","   ▸  reports","   ◆  index.html","   ◆  notes.md"];a(0,124,190,22,"#29455d"),x.forEach((m,d)=>o(m,13,75+20*d,14,d===3?h:"#99b3ca",!0)),a(191,32,152,2,h),o("TS    office.ts   ×",211,49,14,h,!0),o("TS    colors.ts",357,49,14,"#97adbb",!0);const g=["import { schedule } from './timeline'","import { palette } from './colors'","","const shifts = schedule.active","const today = new Date()","","export function renderOffice(rooms) {","  return rooms.map((room, index) => {","    const status = shifts.get(room.id)","    return {","      id: index + 1,","      title: room.name,","      color: palette[status],","      date: today.toLocaleDateString(),","    }","  })","}"];a(191,220,705,20,"#1c3149"),g.forEach((m,d)=>{o(String(14+d),211,79+d*19,15,"#58728d",!0);let v=253;for(const S of m.split(/(\s+|[{}().,:=])/)){const T=/^(import|from|export|return|function|const|new)$/.test(S)?p:S.startsWith("'")?f:/^[{}().,:=]$/.test(S)?"#9cb0c7":/^(map|get|renderOffice|Date|schedule)$/.test(S)?h:u;o(S,v,79+d*19,16,T,!0),v+=e.measureText(S).width}});for(let m=0;m<76;m++)a(887,79+m*4,9+s()*52,2,m%5?c:h);a(192,401,768,2,c),o("TERMINAL   OUTPUT   TASKS",211,421,13,"#9badbd",!0),o("›  workspace  /  npm run build",211,451,15,"#cddce5",!0),o("✓  compiled successfully   •   1.82s",211,478,15,h,!0),a(0,r-23,n,23,"#155e80"),o("main        0 errors       0 warnings",19,529,12,"#d8f9fc",!0)}else if(t==="metrics"){a(0,32,152,508,"#182a3c"),o("NORTH",21,68,23,h),a(9,107,134,40,"#254557"),["Tổng quan","Thống kê","Báo cáo","Lịch sử","Thiết lập"].forEach((g,m)=>o(g,25,128+m*44,16,m?"#a9c3d9":h)),o("Báo cáo vận hành",180,74,30,"#ecfaf8");const x=["8.452","93,6%","2.187"];for(let g=0;g<3;g++){const m=182+g*251;a(m,111,235,95,"#1b3349"),o(["Lượt xử lý","Hoàn thành","Đã kiểm tra"][g],m+15,134,15),o(x[g],m+15,174,31,"#e5f1ff");for(let d=0;d<12;d++){const v=8+Math.sin(d*.6+g)*7+d*1.7+s()*15;a(m+134+d*7,188-v,4,v,[u,h,f][g])}}a(182,225,476,285,"#182c3f"),o("Lưu lượng trong ngày",202,251,17,"#dfe8f0");for(let g=0;g<7;g++)a(204,284+g*29,433,1,c);for(let g=0;g<2;g++){e.beginPath();for(let m=0;m<22;m++){const d=204+m*20.4,v=425+Math.cos(m*.57+g)*21+22*s()-m*(g?3:5.2);e.lineTo(d,v)}e.strokeStyle=g?u:h,e.lineWidth=4,e.stroke()}["00:00","06:00","12:00","18:00","24:00"].forEach((g,m)=>o(g,204+97*m,485,12)),a(676,225,244,285,"#182c3f"),o("Phân bổ",698,251,17);for(let g=0;g<3;g++)e.beginPath(),e.arc(799,357,73,[0,3.58,5.27][g]+.04,[3.58,5.27,6.28][g]),e.strokeStyle=[h,u,f][g],e.lineWidth=22,e.stroke();o("100%",761,357,28,"#e8fbf9");for(let g=0;g<3;g++)l(714+67*g,474,5,[h,u,f][g]),o(["57%","27%","16%"][g],724+67*g,474,13)}else if(t==="sheets"){a(0,32,n,43,"#25655a"),o("Tệp       Sửa       Xem       Chèn       Định dạng       Dữ liệu       Công cụ",18,54,16,"#d2f1ed"),a(0,75,n,452,"#96b8ba"),a(23,106,915,42,"#295a68"),["Dự án","Nhóm","Đã xử lý","Trạng thái","Tiến độ","Ngày cập nhật"].forEach((x,g)=>o(x,34+g*151,127,15,"#d6efee"));for(let x=0;x<13;x++){const g=149+27*x;a(23,g,915,26,x%2?"#8caeb3":"#b3c8ca"),["VP-"+(281+x),["Thiết kế","Dữ liệu","Vận hành"][x%3],String(30+Math.trunc(s()*91)),x%4?"Đang làm":"Đã xong","",""+(12+x)+"/12"].forEach((d,v)=>{o(d,35+151*v,g+13,14,"#173746"),a(23+v*151,g,1,26,"#719aa4")}),a(639,g+8,32+s()*95,11,x%3?"#27637f":"#268666")}e.lineWidth=3,e.strokeStyle="#0c7059",e.strokeRect(323,257,152,27)}else{a(0,33,147,507,"#142437"),o("LAYERS",16,62,16,h,!0),["Lối đi","Vách kính","Bàn ghế","Đèn trần","Cửa sổ"].forEach((x,g)=>{a(17,96+g*40,9,9,g%2?h:u),o(x,43,100+g*40,15)});for(let x=0;x<35;x++)a(148+x*24,32,1,510,"#1c3247");for(let x=0;x<22;x++)a(148,33+x*24,812,1,"#1c3247");e.save(),e.translate(177,112),e.strokeStyle="#93d5ea",e.lineWidth=4,e.stroke(new Path2D("M26 19H697V140H521V223H426V285H297V223H26Z"));for(let x=0;x<14;x++){const g=x*33+51;a(g,94,15,72,"#5596a1");for(let m=0;m<5;m++)a(g-7,95+m*15,5,8,"#82cfc5"),a(g+17,95+m*15,5,8,"#82cfc5")}e.lineWidth=2;for(let x=72;x<428;x+=48)e.strokeRect(x,27,24,43);for(let x=435;x<678;x+=81)e.strokeRect(x,19,81,55);e.strokeRect(319,181,82,76),e.strokeRect(522,89,175,51),e.restore(),o(`MẶT BẰNG    /    ${Tn}`,200,72,18,h),o("1 : 100",812,500,16)}},t==="sheets"?.79:.91)}function mr(i){const t=zl[i],e=t.yaw+Math.PI,n=i?.79:.739,r=nt(t.x)+Math.sin(e)*n,s=Z(t.z)+Math.cos(e)*n,a=r+(i?-.041:-.044),o=s+(i?.182:-.21);return{x:nt(t.x),z:Z(t.z),yaw:e,keyX:r,keyZ:s,monitorX:a,monitorZ:o,distance:n,monitorYaw:i?1.602:-1.133}}function ex(i,t,e){return i===9&&t===0&&e===1?"metrics":i===12&&t===0&&e===1?"editor":i===13&&t===0&&e===1?"layout":i===8&&t===2?"sheets":i===7&&t===1?"metrics":i===13&&t===2&&e===-1||i===7&&t===4?"editor":i===11&&t===0&&e===1?"metrics":i===9&&t===1&&e===-1?"sheets":i===6&&t===4&&e===1?"metrics":i===6&&t===2&&e===1?"editor":i===10&&t===0&&e===1?"layout":i===12&&t===0&&e===-1?"sheets":i===13&&t===0&&e===-1?"editor":i===12&&t===2&&e===1?"metrics":i===3&&t===1&&e===1?"layout":i===2&&t===4&&e===-1?"editor":i===9&&t===3&&e===-1?"metrics":null}function tr(i,t,e,n,r){const s=i.at(nt(t),.763,Z(e),n);s.box(0,.011,0,.364,.019,.237,6977917).box(0,.022,-.033,.328,.007,.113,1318950).box(0,.021,.071,.119,.003,.067,4675681).box(0,.128,-.139,.358,.222,.013,1450025,0,-.201).card(0,.129,-.131,.339,.192,lo(i,r),0,-.201);for(let a=0;a<5;a++)s.box(0,.026,-.075+a*.021,.312,.004,.014,4543330);i.bake.desk(nt(t),Z(e),.33,.2,.66,.16),i.bake.light(nt(t),Z(e),.92,.29,[.33,.73,1])}const cs=Math.PI,_r={2:{skin:13473920,shirt:3097935,trim:1779763,pants:2567478},3:{skin:11236182,shirt:10840392,trim:7357232,pants:3421755},4:{skin:15052439,shirt:2372694,trim:1581883,pants:3224638}},Xn=(i,t,e)=>{const n=new dn;return n.name=t,n.position.set(...e),i.add(n),n};function vl(i,t,e,n){const{skin:r}=_r[t],s=t===4,a=Xn(e,"Đầu",[0,t===3?.69:s?.666:.697,.031]);a.add(ml(i,t));const o=new we;for(const l of[-1,1])o.orb(r,[.081*l,-.016,.001],[.028,.057,.037],[0,0,-.146*l]),o.orb(t===3?8670778:11762537,[.087*l,-.017,.012],[.016,.033,.018]);if(s){o.form(1448234,[[-.226,.18,.036,-.068],[-.202,.222,.069,-.064],[-.125,.23,.091,-.062],[-.041,.201,.108,-.064],[.045,.192,.117,-.056],[.092,.165,.099,-.043],[.119,.105,.059,-.029],[.129,.032,.017,-.021]]);for(const l of[-1,1]){for(let c=0;c<6;c++){const h=c*.006,u=l*(.08+h*.49);o.orb([1250852,1975096,1711409][c%3],[u,-.069+c*.003,.016-c*.014],[.035,.297+.013*Math.cos(c*1.8207),.095],[.17-c*.05,.16*l,.09*l])}o.orb(1250601,[l*.072,.039,.02],[.051,.136,.108],[0,0,l*.33])}o.orb(1711147,[.02,.085,.063],[.158,.055,.066],[.18,.02,-.396])}else if(t===3){for(const l of[-1,1])o.strip(1579292,[l*.069,.008,.071],[l*.084,.011,-.019],.006),o.orb(4667190,[l*.072,.007,.059],[.011,.008,.009]);o.orb(2103317,[.003,.097,-.012],[.159,.071,.159],[0,.1,-.109]);for(let l=0;l<6;l++)o.orb(2038039,[-.035+l*.013,.103,.031+l*.003],[.112,.051,.043],[.025,0,-.19+l*.044])}else{o.orb(1645086,[0,.093,0],[.186,.092,.185]);for(let l=0;l<9;l++)o.orb(l%2?1776157:1513243,[-.068+l*.017,.089,.057-.016*Math.abs(l-4)],[.053,.085,.087],[.22,.14,.31])}return o.join(a,n),a}function bl(i,t,e){const{shirt:n,skin:r,trim:s}=_r[t],a=t===4,o=new we,l=a?.885:1;if(o.form(n,[[0,.353*l,.228],[.046,.365*l,.234],[.119,.361*l,.239],[.175,.349*l,.223],[.271,.38*l,.24],[.334,.403*l,.254],[.428,.428*l,.227],[.478,.406*l,.199],[.514,.306*l,.165],[.544,.148,.125],[.547,.086,.087]],0,.0023),o.form(r,[[.439,.15,.133],[.512,.133,.137,.006],[.59,.118,.121,.01],[.67,.114,.107,.021]]),t===2){o.form(1582640,[[.519,.192,.166],[.538,.187,.155],[.55,.15,.147]]);for(const c of[-1,1])o.strip(5795703,[c*.156,.486,.063],[c*.203,.415,.055],.008);o.box(2110273,[.094,.347,.12],[.103,.119,.013],[0,.25,0]),o.box(6718590,[.1,.386,.129],[.071,.007,.002],[0,.25,0])}else{o.patch(a?8472373:r,[-.072,.508,.102],[.072,.508,.102],[0,a?.243:.423,.152]);for(const c of[-1,1]){const h=[0,a?.2:.413,.141],u=[c*.081,.552,.034],f=[c*.12,.433,.114];o.patch(s,h,u,f),a||o.patch(11892046,u,f,[c*.114,.509,.033]),a&&o.strip(5726587,[c*.092,.477,.101],[c*.021,.214,.131],.008)}if(t===3){o.strip(s,[0,.425,.135],[0,.051,.13],.021);for(let c=0;c<4;c++)o.orb(15451037,[0,.406-c*.072,.135],[.01,.01,.008])}else o.patch(8931380,[-.062,.41,.151],[.062,.41,.151],[0,.196,.148]),o.orb(13021842,[.115,.399,.112],[.021,.021,.008])}o.join(i,e)}function Vn(i,t,e,n,r,s){const a=new we;a.form(e,[[-.056,.009,.009],[0,n*.77,n*.75],[.078,n,n],[.27,n*.988,n],[.66,r*1.097,r*1.064],[.91,r,r],[1,r*.78,r*.76],[1.047,.02,.02]]);const o=a.join(i,t);o.name=s;const l=new F(0,1,0),c=new F;return function(u,f){o.position.fromArray(u),c.fromArray(f).sub(o.position),o.scale.y=c.length(),o.quaternion.setFromUnitVectors(l,c.normalize())}}function Ha(i,t,e,n,r=!1){const s=Xn(i,r?"Chỉ vào màn hình":"Bàn tay",[0,0,0]),a=new we;a.orb(e,[0,.002,.045],[.083,.039,.105]),a.orb(e,[-n*.036,.001,.067],[.026,.027,.072],[0,-n*.46,0]);const o=[];for(let l=0;l<4;l++){const c=n*(l-1.5)*.0187,h=r&&l>0,u=Xn(s,"Ngón "+l,[c,.004,.078]),f=new we;f.orb(e,[0,0,.019],[.018,.02,.052]),f.orb(e,[0,h?-.014:-.006,.054],[.016,.018,l===3?.029:.047],[h?.975:r?.01:.21,0,0]),f.join(u,t),u.rotation.x=h?1.325:r?.016:.21,o.push(u)}return a.join(s,t),{palm:s,digits:o}}function Ml(i,t,e,n){const r=new we,s=_r[t].pants,a=1712425,o=n?.599:.905;r.orb(s,[0,o,.011],[.383,.215,.267]);for(const l of[-1,1]){const c=.104*l;n?(r.orb(s,[c,.591,.185],[.178,.178,.529],[.048,.033*l,0]),r.form(s,[[.074,.136,.146,.441],[.148,.127,.141,.454],[.293,.152,.166,.425],[.465,.15,.17,.395],[.56,.165,.166,.391],[.611,.144,.128,.385]],c,.0023)):r.form(s,[[.101,.154,.161,.012],[.122,.16,.15,.011],[.226,.139,.162],[.424,.154,.183,.02],[.527,.152,.158],[.727,.174,.197],[.862,.186,.206],[.934,.163,.19]],c,.003);const h=n?.478:.041;r.orb(a,[c,.075,h],[.138,.129,.272],[0,l*.144,0]),r.orb(t===2?9148831:1119254,[c,.03,h+.006],[.139,.048,.285],[0,l*.144,0])}r.join(i,e)}function yc(i,t,e){const n=t===0?2:4,r=mr(t),{x:s,z:a,yaw:o}=r;let l=r.distance;const c=Xn(i.scene,t?"D 12 · Phân tích dữ liệu":"D 08 · Lập trình",[s,.009,a]);c.rotation.y=o;const h=Xn(c,"Thân",[0,.601,0]);bl(h,n,e);const u=vl(i,n,h,e);Ml(c,n,e,!0);const{skin:f,shirt:p,trim:x}=_r[n],g=[];for(const d of[-1,1]){const v=n===4&&d===-1,S=[d*(n===4?.183:.203),1.04,.051],T=[d*(n===4?.205:.213),.791,.128],R=Vn(c,e,p,.135,n===2?.12:.1,"Tay áo"),E=Vn(c,e,n===2?f:p,.103,.074,"Cẳng tay"),w=Vn(c,e,x,.125,.116,"Viền tay áo"),{palm:L,digits:y}=Ha(c,e,f,d),b=[d*.211,.845,.107];v&&(L.name="Ra hiệu im lặng");const P=new F,O=new F,z=new ze,H=new ze().setFromEuler(new Ne(-cs/2-.235,.12,-.165,"YXZ")),W=new F,I=new F,Y=new F(...S),k=new F(0,1,0);n===2?(R(S,b),w([d*.211,.859,.101],b)):(R(S,T),w(T,[d*.206,.793,.146])),g.push((Q,tt)=>{const ut=Q*3.35+t+d,Lt=[v?-.243+.012*Math.sin(ut):d*.085+.044+.019*Math.sin(ut),.816+.003*Math.sin(ut*1.12),l-(v?.431:.442)+.009*Math.cos(ut*.86)];L.position.fromArray(Lt),L.rotation.set(v?-.07:.005,v?0:-.172*d,0,"YXZ");const Pt=v&&tt?pe.smoothstep(tt.elapsed,.13,.78):0;P.copy(Y).applyAxisAngle(k,h.rotation.y),O.fromArray(n===2?b:T),Pt>0&&(z.copy(h.quaternion).multiply(u.quaternion),W.set(0,-.057,.111).applyQuaternion(z),W.add(I.copy(u.position).applyQuaternion(h.quaternion)).add(h.position),z.multiply(H),I.set(.028,.001,.118).applyQuaternion(z),L.position.lerp(W.sub(I),Pt),L.position.z+=.087*Math.sin(Pt*cs),L.quaternion.slerp(z,Pt),O.lerp(tx(P,L.position),Pt));const qt=P.toArray(),$t=O.toArray();R(qt,$t),w(P.lerp(O,.928).toArray(),$t),E($t,L.position.toArray());for(let q=0;q<y.length;q++)y[q].rotation.x=v?pe.lerp(.161,q===0?.025:1.55+.09*q,Pt):.122+.113*Math.sin(Q*(10.4+q*.746)+q*1.79+d)})}i.bake.light(s,a,1.68,t?.477:.265,n===2?[.76,.82,1]:[.96,.85,.79]),i.bake.shadow(s,a,.44,.44,.416,.44);function m(d,v=null){d=v?.workTime??d;const S=d*(t?.84:1.07)+t;h.rotation.set(.049+.009*Math.sin(S*1.27),0,0,"YXZ"),u.rotation.set(.105+.047*Math.sin(S*1.118),t?-.242+.178*Math.sin(S):-.124+.248*Math.sin(S*.746),.013*Math.sin(S),"YXZ"),v&&_l(h,u,v,t?"analyst":"developer"),g.forEach(T=>T(d,v))}return m(0),{root:c,animate:m,takeSeat(d){const v=mr(d);c.position.set(v.x,.009,v.z),c.rotation.y=v.yaw,l=v.distance,m(0)}}}function nx(i,t,e){const s=Xn(i.scene,"D 08 · Hướng dẫn",[nt(273.9),.011,Z(153.68)]);s.rotation.y=1.127;const a=Xn(s,"Thân",[0,.922,0]);bl(a,3,e);const o=vl(i,3,a,e);Ml(s,3,e,!1);const{skin:l,shirt:c,trim:h}=_r[3],u=Xn(s,"Cánh tay nghỉ",[0,0,0]),f=Vn(u,e,c,.155,.133,"Tay áo trái"),p=Vn(u,e,l,.112,.078,"Tay trái");f([.19,1.342,.135],[.239,1.08,.151]),p([.239,1.126,.149],[.269,.865,.177]);const x=Ha(u,e,l,1);x.palm.position.set(.269,.865,.177),x.palm.rotation.set(cs/2,.08,1.04);const g=Vn(s,e,c,.146,.114,"Vai phải"),m=Vn(s,e,h,.123,.116,"Viền áo"),d=Vn(s,e,l,.118,.07,"Cánh tay chỉ"),v=Ha(s,e,l,-1,!0),S=mr(0),T=new F(S.monitorX-.093,1.082,S.monitorZ-.151);s.updateMatrixWorld(!0),s.worldToLocal(T);const R=new F(0,0,1),E=new F,w=new F,L=new F;t.physics.dynamic(273.9,153.68,.244,.23),i.bake.shadow(nt(273.9),Z(153.68),.344,.315,.39,.78),i.bake.light(nt(273.9),Z(153.68),1.85,.38,[1,.83,.648]);let y=!1;const b=new F,P=new F;function O(z,H=null){if(y){a.rotation.set(.043,0,0,"YXZ"),o.rotation.set(.054,.085*Math.sin(z),-.034,"YXZ"),u.rotation.y=0,g([-.19,1.342,.046],[-.24,1.102,.069]),m([-.233,1.139,.066],[-.24,1.102,.069]),d([-.24,1.102,.069],[-.269,.865,.166]),v.palm.position.set(-.269,.865,.166),v.palm.rotation.set(cs/2,-.08,-1.04);return}const W=(H?.workTime??z)*1.129;if(a.rotation.set(.329+.023*Math.sin(W),0,0,"YXZ"),o.rotation.set(.106+.022*Math.cos(W),-.091+.1*Math.sin(W*.65),-.034,"YXZ"),w.set(-.176,1.343,.163+.012*Math.sin(W)),E.copy(T),E.y+=.064*Math.sin(W),E.x+=.061*Math.cos(W*.8),E.sub(w).normalize(),u.rotation.y=0,H){_l(a,o,H,"mentor"),u.rotation.y=a.rotation.y;const ut=pe.smoothstep(H.elapsed,.07,.5);P.set(-.186,.421,.031).applyQuaternion(a.quaternion).add(a.position),w.lerp(P,ut),b.copy(H.eye).sub(w).normalize();const Lt=pe.clamp(Math.atan2(b.x,b.z)-a.rotation.y,-1.23,1.23)+a.rotation.y,Pt=Math.hypot(b.x,b.z);b.set(Math.sin(Lt)*Pt,b.y,Math.cos(Lt)*Pt),E.lerp(b,ut).normalize()}L.copy(w).addScaledVector(E,.586);const I=w.toArray(),Y=L.toArray(),k=[I[0]+E.x*.311-.032,I[1]+E.y*.311-.081,I[2]+E.z*.311],Q=[I[0]*.29+k[0]*.71,I[1]*.29+k[1]*.71,I[2]*.29+k[2]*.71],tt=[I[0]*.345+k[0]*.655,I[1]*.345+k[1]*.655,I[2]*.345+k[2]*.655];g(I,Q),m(tt,Q),d(Q,Y),v.palm.position.copy(L),v.palm.quaternion.setFromUnitVectors(R,E),v.palm.rotateZ(-.81)}return O(0),{root:s,animate:O,leaveMonitor(z){y=z,v.digits[0].rotation.x=z?1.06:.016,O(0)}}}function ix(i,t,e){const n=i.shader(null,.145,0,{TAILOR:1}),r=yc(i,0,n),s=nx(i,t,n),a=yc(i,1,n),o=[r,s,a];function l(v){r.takeSeat(v?1:0),a.takeSeat(v?0:1)}t.add(["seat-swap","Dãy D 08 và D 12","Khó","Người gõ phím và người xem báo cáo đổi ghế giữa D 08 và D 12.",[292,175.5,276.1,160.3,1.235]],()=>l(!0),()=>l(!1));const c=e.position.clone(),h=s.root.position.clone(),u=e.rotation.y,f=s.root.rotation.y;function p(v){e.position.copy(v?h:c),e.rotation.y=v?f:u,s.root.position.copy(v?c:h),s.root.rotation.y=v?u:f,s.leaveMonitor(v)}t.add(["guide-swap","Hai đầu dãy D 08","Vừa","Người áo đen cầm điện thoại đứng sau ghế lập trình viên. Người đeo kính đứng ở cuối dãy D 08.",[296.5,155,273.9,153.68,1.39]],()=>p(!0),()=>p(!1));const x=[["stare","Đầu dãy D 08","Vừa","Người đang gõ phím đột ngột dừng tay, ngẩng đầu và nhìn theo bạn.",[293,175.5,276.1,160.3,1.245]],["point","Đầu dãy D 08","Dễ","Người đeo kính ngừng chỉ vào màn hình, đứng thẳng và chỉ tay theo bạn.",[296.5,155,273.9,153.68,1.41]],["hush","Dãy D 12","Vừa","Người xem báo cáo quay sang bạn và đưa ngón tay lên môi ra hiệu im lặng.",[411,81,418.88,98.3,1.204]]],g=o.map((v,S)=>{const T=new Zm(v.root.position,v.root.rotation.y,[1.3,1.613,1.27][S],[3.7,4.15,4.5][S]);t.add(x[S],()=>T.arm(),()=>{T.reset(),v.animate(0)});const R=v.root.getObjectByName("Đầu"),E=v.root.getObjectByName(["Bàn tay","Chỉ vào màn hình","Ra hiệu im lặng"][S]);return t.checks.push(()=>[...v.root.position,v.root.rotation.y,+T.armed,...R.quaternion,...E.position,...E.quaternion]),T}),m=(v,S=Js)=>o.forEach((T,R)=>T.animate(v,g[R].sample(v,S))),d=[0,2].map(v=>({position:o[v].root.position,get typing(){return!g[v].engaged}}));return{roots:o.map(v=>v.root),animate:m,keyboards:d}}const rx=[0,1.577,.013],sx=[0,.057,.018],Sc=[[1.371,.077,.117,-.066,.83],[1.395,.08,.121,-.068,.91],[1.41,.08,.12,-.068,.92],[1.414,.081,.119,-.069,.93],[1.419,.081,.118,-.069,.94],[1.427,.081,.116,-.069,.94],[1.433,.081,.114,-.071,.95],[1.442,.081,.11,-.071,.95],[1.451,.079,.106,-.07,.94],[1.46,.077,.1,-.069,.93],[1.474,.073,.093,-.066,.93],[1.48,.071,.088,-.065,.91],[1.502,.063,.079,-.055,.81],[1.521,.059,.076,-.049,.735],[1.543,.058,.076,-.047,.68],[1.568,.059,.079,-.046,.69],[1.599,.06,.082,-.041,.75]];function ax(i,t,e){const n=[],r=[];for(const[l,[c,h,u,f]]of Sc.entries())for(let p=0;p<72;p++){const x=p*Math.PI*2/72,g=Math.cos(x),m=Math.sin(x)*h,d=.0024*Math.exp(-(((Math.abs(m)-(.024+(c-1.43)*.205))/.009)**2))*Math.max(g,0),v=.0027*Math.exp(-((m/.016)**2)-((c-1.49)/.022)**2)*Math.max(g,0);let S=(u+f)/2+(u-f)*g/2+d+v;if(c<1.48&&g>0){const T=(c-e)/(1.48-e)*.053,R=Math.max(0,Math.abs(m)-T+.004),E=Math.min(.035,R*.92)*pe.smoothstep(g,.15,.8);S-=E}if(n.push(m,c,S),l){const T=(l-1)*72+p,R=(l-1)*72+(p+1)%72;r.push(T,R,T+72,T+72,R,R+72)}}const a=new Re;a.setAttribute("position",new de(n,3)),a.setIndex(r),a.computeVertexNormals(),i.add(a,t);const o=i.pieces[i.pieces.length-1].getAttribute("tones");r.forEach((l,c)=>{const h=Sc[Math.floor(l/72)][4],u=pe.lerp(h,1,.8*pe.smoothstep(-Math.cos(l/72*Math.PI*2),0,1));o.setXYZ(c,o.getX(c)*u,o.getY(c)*u*.94,o.getZ(c)*u*.95)})}function ox(i,t,e,n,r){const s=t?1.412:1.428;ax(i,r,s);const a=t?3159356:15133679,o=t?1317153:10137272;for(const l of[-1,1]){const c=(R,E,w)=>[R*l,E,w],h=(R,E,w,L,y)=>i.patch(R,E,w,L).patch(R,E,L,y),u=[[c(0,1.518,-.066),c(0,1.476,-.084)],[c(.051,1.516,-.052),c(.067,1.473,-.069)],[c(.072,1.505,-.011),c(.102,1.472,-.026)],[c(.073,1.491,.031),c(.122,1.462,.039)],[c(.061,1.476,.066),c(.117,1.439,.091)]];for(let R=1;R<u.length;R++){const[E,w]=u[R-1],[L,y]=u[R];h(e,E,w,y,L)}const f=u[3][0],p=u[3][1],x=c(.049,1.478,.085),g=c(.028,1.45,.109),m=c(0,s,t?.124:.116),d=c(.116,1.451,.081),v=c(t?.095:.091,t?1.411:1.404,.121);h(n,f,p,d,x),i.patch(e,x,d,v),i.patch(a,x,v,g),h(e,g,v,c(.056,s-.008,t?.118:.113),m),h(e,m,c(.056,s-.008,t?.118:.113),c(.061,1.379,.117),c(0,1.38,.122));const S=c(.057,1.479,.086),T=c(.035,1.45,.11);if(h(o,x,S,T,g),h(o,T,g,m,c(.006,s,t?.123:.116)),i.strip(t?11833674:13556449,x,g,.0025),i.strip(t?11833674:13556449,g,m,.0025),t){const R=[c(.09,1.439,.087),c(.097,1.417,.108),c(.088,1.392,.118),c(.067,1.333,.129),c(.037,1.264,.137),c(.017,1.203,.14),c(.004,1.165,.145)],E=(w,L)=>[w[0]+l*L,w[1],w[2]-.24*L];for(let w=1;w<R.length;w++){const L=R[w-1],y=R[w];h(w<3?11873089:12856906,E(L,-.009),E(L,.009),E(y,.009),E(y,-.009)),h(8528440,E(L,.009),E(L,.01),E(y,.01),E(y,.009))}}}i.strip(t?1843753:13884383,[0,s-.002,t?.123:.117],[0,1.316,.134],.023),i.orb(t?9476510:11781064,[0,s-.022,t?.13:.126],[.011,.011,.005])}const{smoothstep:js,clamp:Xr,lerp:Ec}=pe,cx=nt(571.8)-nt(550),lx=cx/6,yl=.825,hx=.086,ai=.388,Di=.367;function Sl(i){const e=i%5.6,n=Math.floor(i/5.6)%2===0?1:-1,r=Xr((e-.91)/3.36,0,1),s=.133,o=6*(r<s?r*r/(2*s):r>1-s?1-s-(1-r)*(1-r)/(2*s):r-s/2)/(1-s),l=js(e,.13,.91)-js(e,4.27,5.1),c=n*l*Math.PI/2,h=-.026*Math.sin(o*Math.PI)**2,u=Math.sin(o*Math.PI),f=Ec(nt(550),nt(571.8),n>0?o/6:1-o/6),p=x=>{let g=0,m=0;for(let w=x===1?0:1;w<=6;w+=2){const L=Math.max(0,w-.5),y=Math.min(6,w+.5);if(o<L)break;const b=js(o,L,y);g=Ec(Math.max(0,w-1),Math.min(6,w+1),b),m=.049*Math.sin(Math.PI*b)*(w===0||w===6?.67:1)}const d=(g-o)*lx,v=(e<.91?e-.13:e-4.27)/(.91-.13);v>0&&v<1&&(m+=.027*Math.sin(Math.PI*Xr(v*2-(x===n?0:1),0,1))**2);const S=yl+h-hx-m,T=Math.hypot(d,S),R=-Math.atan2(d,S)-Math.acos(Xr((T*T+ai*ai-Di*Di)/(2*T*ai),-1,1)),E=Math.PI-Math.acos(Xr((ai*ai+Di*Di-T*T)/(2*Di*ai),-1,1));return{thighAngle:R,kneeAngle:E,footAngle:-R-E,lift:m,localZ:d}};return{x:f,yaw:c,bob:h,swing:u,legs:[p(-1),p(1)],direction:n,stepIndex:Math.floor(i/5.6)*6+Math.floor(o+.5)}}function ux(i,t,e,n){const r=[-1,1].map(c=>{const h=new we().form(e,[[-.421,.144,.135],[-.38,.157,.185],[-.25,.17,.188],[-.06,.184,.212],[.058,.181,.179]],0,.0025).join(i,t,[c*.097,yl,0]),u=new we().form(e,[[-.365,.143,.145],[-.325,.158,.16],[-.289,.147,.149],[-.174,.152,.167,-.008],[-.04,.158,.167],[.018,.154,.17],[.047,.105,.125]],0,.0026).join(h,t,[0,-ai,0]),f=new we;f.orb(n,[0,-.006,.036],[.133,.132,.267]).orb(1185307,[0,-.054,.04],[.139,.056,.286]);for(let x=0;x<4;x++)f.box(5658454,[0,.048-x*.004,.036+x*.015],[.068,.006,.007]);const p=f.join(u,t,[0,-Di,0]);return h.name=c<0?"Đùi phải":"Đùi trái",u.name="Đầu gối",p.name=c<0?"Giày phải":"Giày trái",p.rotation.y=.075*c,{upper:h,lower:u,foot:p}}),s=new Uint8Array(1024*4);for(let c=0;c<1024;c++){const h=Math.hypot(c%32-15.5,Math.floor(c/32)-15.5)/16;s[c*4+3]=Math.round(157*Math.max(0,1-h*h)**3)}const a=new pr(s,32,32);a.needsUpdate=!0,a.magFilter=Le;const o=new ye(new Yn(1.01,1.26),new ao({map:a,transparent:!0,depthWrite:!1}));o.rotation.x=-Math.PI/2,i.add(o);const l=Sl(0);return(c=l)=>{o.position.y=.009-c.bob,r.forEach(({upper:h,lower:u,foot:f},p)=>{const x=c.legs[p];h.rotation.x=x.thighAngle,u.rotation.x=x.kneeAngle,f.rotation.x=x.footAngle})}}const fx=1843237;function Tc(i,t,e){const n=e===0,r=n?286.3:555.5,s=n?84.35:67.15,a=n?2566962:13950178,o=n?1448737:11583433,l=n?11040085:13997950,c=2303014,h=n?3291458:3687765,u=i.shader(null,.085,0,{TAILOR:1}),f=new dn;f.name=n?"Ca đêm · D08":"Ca đêm · Vân",f.position.set(nt(r),.012,Z(s)),f.rotation.y=n?.481:-.45,i.scene.add(f);const p=new we;if(p.form(a,[[.925,.374,.242],[.946,.401,.252],[.982,.392,.244],[1.014,.403,.246],[1.07,.381,.253],[1.19,.398,.254],[1.306,.428,.259],[1.369,.441,.244],[1.424,.435,.216],[1.468,.34,.165],[1.492,.166,.125],[1.499,.057,.062]],0,.0013),ox(p,n,a,o,l),p.form(h,[[.76,.267,.168],[.808,.366,.206],[.93,.363,.241],[.967,.376,.228]]),p.form(fx,[[.907,.375,.244],[.944,.381,.248]]),p.box(9344150,[0,.924,.127],[.066,.033,.009]),n){p.box(10332591,[0,1.15,.149],[.021,.041,.012]).box(1120283,[0,1.092,.153],[.11,.087,.012]).box(14935264,[0,1.093,.161],[.099,.074,.005]).box(3424856,[-.026,1.095,.165],[.032,.046,.006]);for(let I=0;I<3;I++)p.box(5726308,[.017,1.11-I*.012,.166],[.041,.005,.005])}else p.strip(13884383,[0,1.371,.135],[0,.953,.129],.028),p.box(12832212,[.111,1.302,.117],[.108,.018,.016],[0,.305,0]);for(let I=0;I<(n?1:6);I++)p.orb(n?10922669:12700366,[0,1.355-I*.071,.14],[.012,.012,.008]);p.join(f,u);const x=ux(f,u,h,c);let g=!n;const m=t.physics.dynamic(r,s,.24,.24),d=new dn;d.name="Khớp gáy",d.position.set(...rx),f.add(d);const v=new dn;v.name="Đầu",v.position.set(...sx),d.add(v),v.add(ml(i,e));const S=new we;for(const I of[-1,1])S.orb(l,[I*.085,-.016,-.001],[.027,.064,.039],[.08,0,-I*.098]).orb(n?8868930:12021080,[I*.093,-.015,.009],[.013,.044,.018]);S.join(v,u);const T=[];for(const I of[-1,1]){const Y=new we;Y.form(a,[[n?-.222:-.315,.129,.135],[-.199,.14,.147],[-.084,.157,.164],[-.012,.151,.164],[.031,.132,.133],[.061,.093,.102],[.074,.015,.018],[.075,.001,.001]],0,.002),Y.form(o,[[n?-.217:-.295,.134,.144],[n?-.2:-.272,.142,.148]],0,.002),n&&Y.form(l,[[-.315,.076,.098],[-.263,.104,.109],[-.191,.115,.128]]),Y.orb(n?l:a,[0,-.303,0],[.11,.107,.12]);const k=Y.join(f,u,[I*.219,1.371,0]),Q=new we;Q.form(n?l:a,[[-.276,.078,.063],[-.204,.081,.084],[-.056,.115,.113],[0,.104,.107]],0,n?0:.003),n||Q.form(o,[[-.269,.091,.087],[-.213,.091,.082]]),n&&I===1&&Q.form(1055005,[[-.257,.092,.089],[-.228,.094,.093]]);const tt=Q.join(k,u,[0,-.301,0]),ut=new we;ut.orb(l,[0,-.044,0],[.088,.125,.047]);for(let Pt=0;Pt<4;Pt++){const qt=[.084,.094,.089,.073][Pt];ut.orb(l,[(Pt-1.5)*.022,-.079-qt*.44,-.006],[.019,qt,.022],[.11,0,(Pt-1.5)*.08])}ut.orb(l,[-I*.043,-.05,.005],[.026,.079,.032],[0,0,-I*.491]);const Lt=ut.join(tt,u,[0,-.264,0]);T.push({side:I,arm:k,fore:tt,hand:Lt})}const R=new we;n&&(R.box(1186081,[0,-.074,.018],[.083,.166,.014]).box(5134942,[0,-.074,.026],[.073,.157,.005]).orb(1186074,[-.021,-.126,.031],[.024,.025,.012]),R.join(T[1].hand,u));const E=new dn;if(!n){const I=new we;I.box(1588035,[0,0,0],[.327,.239,.021]).box(11648193,[0,0,.015],[.302,.213,.008]),I.box(2831161,[0,.106,.029],[.123,.047,.015]);for(let Y=0;Y<7;Y++)I.box(7635336,[-.015,.054-Y*.017,.019],[.193-Y*.007,.003,.008]);I.join(E,u),E.position.set(.015,1.2,.196),E.rotation.set(-.15,.05,.13),f.add(E)}const w=()=>{d.rotation.set(n?.119:.045,n?.042:.117,n?0:.081,"YXZ");for(const{side:I,arm:Y,fore:k,hand:Q}of T){const tt=n?I===1:I===-1;Y.rotation.set(tt?-.37:.063,tt?-I*.31:0,I*(tt?.116:.125),"YXZ"),k.rotation.set(tt?n?-1.701:-1.889:-.162,0,tt?-I*.36:0),Q.rotation.set(tt?-.52:.055,tt?-.152:I*.94,tt&&!n?.359:0)}};w();let L=!1;const y={position:f.position,stepIndex:0};function b(I,Y,k){f.position.x=I,f.position.y=.012+Y,f.rotation.y=k,m.l=I-.24,m.r=I+.24}function P(I){if(!g||L)return;w();const Y=Sl(I);b(Y.x,Y.bob,Y.yaw),x(Y),y.stepIndex=Y.stepIndex;const k=T[n?0:1];k.arm.rotation.x+=(n?-1:1)*.285*Y.swing,k.fore.rotation.x-=.055*Math.abs(Y.swing),d.rotation.set(.024+.042*Math.cos(1.45*I),-.35*Y.yaw+.105*Math.sin(I*1.63),.033,"YXZ")}function O(I){g=I,f.position.z=Z(I?67.15:84.35),m.t=f.position.z-.24,m.b=f.position.z+.24,w(),I?P(0):(b(nt(286.3),0,.481),x(),y.stepIndex=-1)}function z(){L=!1,w(),P(0)}O(!n);const H=I=>{w();const{arm:Y,fore:k,hand:Q,side:tt}=T[n?0:1];if(n)Y.rotation.set(-.859,-.181,-.76),k.rotation.set(-2.14,.035,-.45+.34*Math.cos(3.1*I)),Q.rotation.set(-.192,.018,.296*Math.cos(3.1*I+.38)),d.rotation.set(-.043,.137,.28+.086*Math.sin(1.6*I),"YXZ");else{const ut=.5+.5*Math.cos(I*3.92);Y.rotation.set(-1.076-.21*ut,-.162,.36),k.rotation.set(-1.048+.26*ut,.066,-.1),Q.rotation.set(-.87,0,.05*tt),d.rotation.set(.064*ut,.262,-.156,"YXZ")}},W=n?["wave","Cuối dãy D 08","Người mặc áo đen nghiêng đầu và vẫy tay chậm, lặp đi lặp lại."]:["knock","Kính phòng Vân","Người áo trắng dừng đi lại và gõ liên tục lên kính phòng Vân."];if(t.add([W[0],W[1],"Dễ",W[2],n?[296.5,100,r,s,1.41]:[549,81,r,s,1.45]],()=>{L=!0,y.stepIndex=-1,g&&(b(nt(r),0,-.45),x()),H(0)},z,H),t.checks.push(()=>[...f.position,f.rotation.y,m.l,m.r,m.t,m.b,+g,+L,d.rotation.x,d.rotation.y,d.rotation.z,...T.flatMap(({arm:I,fore:Y,hand:k})=>[...I.quaternion,...Y.quaternion,...k.quaternion])]),i.bake.light(nt(r),Z(s),2.2,n?.134:.402,[1,.815,.765]),n){i.bake.shadow(nt(r),Z(s),.38,.24,.47,.71);for(const I of[-1,1])i.bake.shadow(nt(r)+I*.087,Z(s),.092,.18,.134,.78)}else i.bake.light(nt(568),Z(s),2.13,.39,[.96,.89,.82]);return{root:f,animate:P,walker:y,assignPatrol:O}}function dx(i,t){const e=Tc(i,t,0),n=Tc(i,t,1);let r=n;function s(a){e.assignPatrol(a),n.assignPatrol(!a),r=a?e:n}return t.add(["patrol-swap","Cuối dãy D 08 và phòng Vân","Vừa","Áo trắng đứng ở cuối dãy D 08. Người áo đen cầm điện thoại đi sau kính phòng Vân thay anh ấy.",[296.5,101,286.3,84.35,1.38]],()=>s(!0),()=>s(!1)),{people:[e.root,n.root],animate:a=>r.animate(a),get walker(){return r.walker}}}function nr(i,t,e,n,r=0){const s=rn(t+n),a=i.getImageData(0,0,t,e);for(let o=0;o<a.data.length;o+=4){const l=(s()+s()-1)*n+(s()<r?-s()*75:0);for(let c=0;c<3;c++)a.data[o+c]+=l}i.putImageData(a,0,0)}function px(i){const t=hi(1024,1024,(a,o,l)=>{const c=rn(713);a.fillStyle="#909ba0",a.fillRect(0,0,o,l);for(let h=0;h<2600;h++){const u=c()*255;a.fillStyle="rgba("+u+","+u+","+u+",.017)",a.beginPath(),a.ellipse(o*c(),l*c(),c()*50,c()*19,c()*3,0,7),a.fill()}nr(a,o,l,30,.026);for(let h=0;h<o;h+=256)a.fillStyle="#53626a",a.fillRect(h,0,1.5,l),a.fillRect(0,h,o,1.5),a.fillStyle="#aebabe",a.fillRect(h+2,0,.8,l),a.fillRect(0,h+2,o,.8)},!0),e=hi(512,512,(a,o,l)=>{const c=rn(44);for(let h=0;h<4;h++)for(let u=0;u<4;u++){a.save(),a.translate(h*128+64,u*128+64),a.rotate((h+u)%2*Math.PI/2);for(let f=-64;f<64;f++){const p=62+c()*18+(f%3?0:-7);a.fillStyle="rgb("+p+","+(p+12)+","+(p+19)+")",a.fillRect(f,-64,1,128)}a.restore()}nr(a,o,l,45)},!0),n=hi(512,512,(a,o,l)=>{a.fillStyle="#bfc4c4",a.fillRect(0,0,o,l),nr(a,o,l,17,.042);for(let c=0;c<o;c+=128)a.fillStyle="#444b53",a.fillRect(c,0,5,l),a.fillRect(0,c,o,5),a.fillStyle="#a2a8a8",a.fillRect(c+1.2,0,2.8,l),a.fillRect(0,c+1.2,o,2.8)},!0),r=hi(512,512,(a,o,l)=>{const c=rn(51);for(let h=0;h<8;h++){const u=90+c()*36;for(let f=0;f<64;f++){const p=u+c()*15;a.fillStyle="rgb("+p+","+p*.82+","+p*.67+")",a.fillRect(h*64+f,0,1,l)}a.fillStyle="#553930",a.fillRect(h*64,0,1,l),a.fillRect(h*64,c()*l,64,1)}nr(a,o,l,14)},!0),s=(a,o,l)=>i.shader(a,0,o,l?{FLOOR:1}:{});return{stone:s(t,4.8,!0),carpet:s(e,2.4,!1),timber:s(r,2.8,!1),ceiling:s(n,2.4,!1)}}function ge(i,t,e,n,r,s,a="center",o="Manrope Variable",l=700){i.fillStyle=s,i.textAlign=a,i.textBaseline="middle",i.font=l+" "+r+'px "'+o+'", Arial, sans-serif',i.fillText(t,e,n)}function qn(i,t,e,n,r,s,a="center"){ge(i,t,e,n,r,s,a,"Anton",400)}function El(i,t,e,n,r,s){i.save(),i.translate(t,e),i.rotate(r),i.scale(n/100,n/100),i.strokeStyle=s,i.lineWidth=11,i.beginPath(),i.moveTo(-48,0),i.lineTo(45,0),i.moveTo(5,-40),i.lineTo(45,0),i.lineTo(5,40),i.stroke(),i.restore()}function Ci(i,t,e,n="LỐI RA"){const r=t==="B"?"#abffeb":"#ffd4a2";return i.label("gate"+t+e+n,768,248,(s,a,o)=>{s.fillStyle="#0b1920",s.fillRect(0,0,a,o),s.fillStyle=r,s.fillRect(14,14,218,o-28),qn(s,t,123,132,171,"#102329"),ge(s,n,270,96,47,r,"left"),ge(s,t==="B"?"EXIT":"RETURN",270,160,30,r,"left"),El(s,655,122,124,e,r)},.87)}function mx(i,t,e){return i.label("room"+t+e,512,304,(n,r,s)=>{n.fillStyle="#19262c",n.fillRect(0,0,r,s),qn(n,"0"+t,28,155,165,"#def2e8","left"),n.fillStyle="#809e9d",n.fillRect(224,38,2,227),ge(n,"PHÒNG HỌP",250,84,30,"#b1c6c7","left"),ge(n,e,250,155,51,"#f2fcf8","left"),n.fillStyle="#6ef5bf",n.fillRect(253,216,73,7)},.68)}function qr(i,t=Tn,e="VĂN PHÒNG"){return i.label("level"+t+e,512,680,(n,r,s)=>{n.fillStyle="#243b40",n.fillRect(0,0,r,s),n.fillStyle="#9dc6bf",n.fillRect(45,40,80,9),ge(n,"T Ầ N G",45,105,31,"#aec6c9","left"),qn(n,t,r/2,347,392,"#e3f4f1"),ge(n,e,r/2,615,41,"#b4cfd3")},.26)}function Tl(i,t){return i.label("pc"+t,512,288,(e,n,r)=>{const s=e.createLinearGradient(0,0,n*.25,r);if(s.addColorStop(0,t==="off"?"#1c2830":t==="alert"?"#e13139":"#177078"),s.addColorStop(1,t==="off"?"#05090d":t==="alert"?"#57020e":"#071637"),e.fillStyle=s,e.fillRect(0,0,n,r),t==="desktop"){for(let a=0;a<4;a++)e.strokeStyle="rgba(100,248,226,.56)",e.lineWidth=2,e.beginPath(),e.arc(395,200,110+a*16,0,Math.PI*2),e.stroke();ge(e,"00:00",29,203,69,"#f2ffff","left",void 0,500),ge(e,"THỨ HAI   /   01.01",35,256,16,"white","left")}else if(t==="alert")qn(e,"QUAY LẠI",n/2,144,92,"#ffe8ce");else if(t==="face"){e.fillStyle="#081118",e.fillRect(0,0,n,r);for(const a of[156,356])e.fillStyle="#bfd1c5",e.beginPath(),e.ellipse(a,127,60,16,0,0,7),e.fill(),e.fillStyle="#101515",e.beginPath(),e.arc(a,127,15,0,7),e.fill()}else t==="count"&&qn(e,"08:08",256,143,138,"#ffd5b4");for(let a=0;a<r;a+=4)e.fillStyle="#0002",e.fillRect(0,a,n,1)},t==="off"?.1:.96)}function ir(i,t){return i.label("art"+t,512,750,(e,n,r)=>{const s=t%2?["#d8dbcb","#26535c","#d97250"]:["#172e3e","#76bcb0","#ffe0b8"];e.fillStyle=s[0],e.fillRect(0,0,n,r);for(let a=0;a<21;a++)e.lineWidth=6,e.strokeStyle=s[1],e.beginPath(),e.arc(245,347,98+9*a,.19+a*.11,5.64+a*.06),e.stroke();e.fillStyle=s[2],e.beginPath(),e.arc(241,346,78,0,7),e.fill(),ge(e,"N O R T H     /     0 "+(t+1),255,700,25,s[1]),nr(e,n,r,18)},.13)}const en=Math.PI,Li=1778473;function xx(i,t){const e=nt(316.45),n=Z(198.5),r=-en/2,s=i.at(e,0,n,r);s.box(0,.43,0,.827,.774,.49,10528423).box(0,.09,0,.8,.109,.487,3225662).box(0,.803,0,.81,.038,.54,Li).box(0,.93,-.163,.84,.26,.236,Li).box(0,1.082,0,.91,.132,.55,11384761).box(0,1.159,0,.905,.031,.553,Li).box(0,1.197,0,.881,.068,.517,14013901).box(.236,1.245,.027,.346,.087,.471,12830146).box(.243,1.31,.014,.316,.033,.425,Li,0,.09).box(-.183,1.232,.017,.48,.032,.374,5331291).box(-.239,1.05,.306,.325,.147,.096,Li,0,-.251).box(-.234,1.052,.358,.231,.109,.014,2634043,0,-.251).bulb(-.079,1.077,.349,.013,.013,.018,4766598);for(const l of[0,1,2])s.box(0,.244+l*.228,.255,.804,.22,.029,12502212).box(0,.319+l*.228,.27,.237,.032,.013,2238251);for(const l of[-1,1])s.box(l*.388,.957,-.014,.062,.268,.46,11383472);s.card(0,1.753,-.207,.69,.242,i.label("copy",512,184,(l,c,h)=>{l.fillStyle="#233137",l.fillRect(0,0,c,h),ge(l,"KHU IN ẤN",c/2,h/2,64,"#d0dbde")},.4)),i.bake.shadow(e,n,.53,.87,.42,.86);const a=i.actor(e,0,n,r),o=i.actor(e,0,n,r);a.box(0,.895,.299,.23,.008,.38,16777215,0,.303),o.bulb(0,1.278,-.13,.718,.017,.013,8191999).bulb(-.23,1.054,.366,.212,.093,.014,4575722,0,-.251);for(let l=0;l<7;l++)o.box((i.rnd()-.5)*.36,.018+l*.003,.59+l*.064,.231,.002,.337,16249571,i.rnd());t.swap(["print-job","Khu in ấn","Dễ","Máy in trong sảnh tự quét, nhả giấy liên tục, giấy vương trên sàn.",[308,209,316,198,.83]],[],[a,o],l=>{a.position.x=e-.19-l*.36%.44,a.sync(),t.glow(314,1.13,198,[.033,.27+.095*Math.cos(l*6),.32])})}function gx(i,t){const e=nt(350)-.093,n=Z(64),r=-en/2;i.at(e,1.805,n,r).cyl(0,0,-.002,1.062,.132,1.062,2303530,en/2).cyl(0,0,.051,1,.07,1,12830654,en/2).card(0,0,.089,1,1,i.label("dial",512,512,(c,h,u)=>{c.translate(256,256),c.fillStyle="#e8e6dd",c.beginPath(),c.arc(0,0,256,0,en*2),c.fill();for(let f=0;f<60;f++){const p=f*en/30;c.save(),c.rotate(p),c.fillStyle="#122432",c.fillRect(-2,-238,f%5?3:6,f%5?9:22),c.restore(),f%5===0&&ge(c,String(f===0?12:f/5),Math.sin(p)*189,-Math.cos(p)*189,43,"#142329")}ge(c,"N O R T H",0,92,16,"#304048")},.5,!0));const a=[0,1,2].map(c=>{const h=i.actor(e,1.805,n,r),u=[.225,.31,.409][c];return h.box(0,u*.425,.106+c*.014,c===2?.019:.024,u*1.15,.01,c===2?16726318:Li,0,0,0,c===2),c===2&&h.cyl(0,0,.143,.048,.028,.048,10167329,en/2),h.obj.rotation.order="YXZ",h});let o=!1;function l(c){const h=o?-c*.078:0,u=o?-c*5-15:c;a[0].rotation.z=-(h/60)*en/6,a[1].rotation.z=-h*en/30,a[2].rotation.z=-u*en/30;for(const f of a)f.sync()}return t.add(["counterclock","Cột cạnh lối rẽ","Vừa","Kim giây đỏ của đồng hồ ở chỗ rẽ phải chạy ngược rất nhanh.",[332,81,350,64,1.82]],()=>{o=!0,l(0)},()=>{o=!1,l(0)},l),l}function _x(i,t){const e=i.actor(nt(575),1.622,Z(21)+.097);e.card(0,0,0,3.59,1.89,Tl(i,"face")),t.swap(["eyes","Phòng Vân","Dễ","Một đôi mắt mở to trên màn hình phòng Vân.",[566,81,575,21,1.6]],[],[e])}function vx(i,t){const e=i.actor(nt(310),.764,Z(121));for(let a=0;a<17;a++){const o=(i.rnd()-.5)*.08,l=i.rnd()*.42;e.box(o,a*.086+.044,0,.359,.083,.379,[3956840,11171419,14472893][a%3],l).box(o-.177*Math.cos(l),a*.086+.044,.177*Math.sin(l),.009,.048,.23,Ac,l)}t.swap(["archive","Dãy D 09","Dễ","Chồng bìa hồ sơ cao quá đầu người giữa lối bàn.",[296.5,142,310,121,1.57]],[],[e]);const n=i.actor(nt(282.5),1.406,Z(106.5));n.cyl(0,0,0,.124,.157,.124,16180159).cyl(0,.08,0,.106,.006,.106,3351057).part("tire",0,0,.078,.087,.086,.072,Ac,0,en/2,0);for(let a=0;a<4;a++)n.ell(.019,-.13-a*.09,.016,.02,.044,.02,5383960);t.swap(["coffee","Dãy D 08","Vừa","Cốc cà phê lơ lửng trên mặt bàn, những giọt nước đứng yên.",[296.5,125,282,106,1.46]],[],[n],a=>{n.position.y=1.48+Math.sin(1.6*a)*.104,n.sync()});const r=i.actor(nt(282.3),.766,Z(151),.11);for(let a=0;a<4;a++)r.box(a*.05-.09,.131,0,.042,.26,.235,[5598328,7825498,10004899,6382697][a]).box(a*.05-.09,.131,.118,.024,.151,.005,14474444);i.at(nt(310.7),.77,Z(137)).cyl(0,.015,0,.189,.023,.189,3159093).rod([0,0,0],[0,.265,-.116],.026,4870228).rod([0,.265,-.116],[0,.58,.063],.025,4278089).part("pot",0,.535,.111,.168,.146,.168,2242363,2.6,0,0).bulb(0,.483,.141,.108,.021,.092,16769716,0,-.5),i.bake.light(nt(310.7),Z(137),1.23,.67,[1,.76,.44])}const Ac=13949653;function bx(i,t){return xx(i,t),_x(i,t),vx(i,t),gx(i,t)}const zn=Math.PI;function Yr(i,t,e=!1,n=1){const r=rn(t);i.part("pot",0,.29,0,.545,.562,.545,9477017).cyl(0,.56,0,.56,.05,.56,13357254).cyl(0,.588,0,.498,.014,.498,4339507);const s=e?[15414570,10751240,14818577,16406849]:[5867342,4621666,3504467,7905373];for(let a=0;a<7;a++){const o=a*2.4,l=.086+r()*.134,c=Math.cos(o)*l,h=Math.sin(o)*l,u=.6+(.42+1.05*r())*n;i.rod([c*.3,.58,h*.3],[c,u,h],.024,e?10037781:5398585);for(let f=0;f<8;f++){const p=o+f*2.37,x=(.31+r()*.264)*n,g=u-f/9*.267,m=.57-f/7*1.04,d=Math.cos(p),v=Math.sin(p),S=s[Math.floor(r()*4)],T=c+d*x*.417,R=h+v*x*.417;i.part("leaf",T,g+m*x*.375,R,x,.032,.128,S,0,-p,m);const E=c+d*x*.968,w=h+v*x*.968;i.part("leaf",E,g+(m*.82-.11)*x,w,x*.458,.022,.106,S,0,-p,m-.56)}}}function Mx(i,t){i.at(nt(522)-.043,0,Z(112),-zn/2).box(0,1.65,0,2.38,1.25,.05,1451816).card(0,1.65,.026,2.36,1.24,i.label("zoneGreen",768,404,(h,u,f)=>{h.fillStyle="#1f4646",h.fillRect(0,0,u,f),qn(h,Tn,42,181,224,"#cbf7e8","left"),ge(h,"GÓC XANH",314,135,59,"#d6ebe3","left"),ge(h,"T H Ư    G I Ã N",317,227,35,"#c7d7c6","left"),h.fillStyle="#82d3a9",h.fillRect(44,344,677,6)},.38));for(const h of[541,564,584])i.at(nt(h),0,Z(119)).cyl(0,2.731,0,.017,.673,.017,3420979).part("pot",0,2.323,0,.425,.29,.425,4610387,zn,0,0).bulb(0,2.178,0,.32,.018,.315,16768168),i.bake.light(nt(h),Z(119),3.5,.38,[1,.75,.44]);const n=i.actor(nt(515.1),0,Z(98.5)),r=i.actor(nt(515.1),0,Z(98.5));Yr(n,512),Yr(r,512,!0),t.swap(["scarlet","Góc xanh","Dễ","Cây lớn trước vách kính chuyển thành màu đỏ thẫm.",[490,81,515,99,1.29]],[n],[r],()=>t.glow(515,1.52,98.5,[.31,.013,.006]));const s=i.actor(nt(546.3),.014,Z(94.7));Yr(s,487,!1,.82),t.track(s),t.add(["roots","Góc xanh","Vừa","Chậu cây sát mặt kính mọc ngược từ trần.",[533,81,546,95,1.7]],()=>{s.rotation.z=zn,s.position.y=Ae,s.sync()},()=>{s.rotation.z=0,s.position.y=.014,s.sync()});for(const[h,[u,f]]of[[516.7,104],[535,94],[554,130],[453,28],[508,29],[602,26],[652,108],[328,263],[425,60],[184,39]].entries()){const p=i.at(nt(u),0,Z(f));Yr(p,35+h,!1,h===1?.66:h===7?.93:.81),i.bake.shadow(nt(u),Z(f),.396,.396,.6,.87),t.physics.dynamic(u,f,.238,.238)}i.bake.light(nt(516),Z(98),3.8,.77,[.57,.98,.71]),i.bake.shadow(nt(515),Z(98.5),.5,.5,.55,.79);const a=i.at(nt(511),0,Z(71));for(let h=0;h<4;h++)a.box((h-1.5)*.328,.49,0,.32,.94,.345,8226187).box((h-1.5)*.328,.826,.178,.103,.025,.024,3159098);const o=i.actor(nt(590),0,Z(89)-.057,zn),l=i.actor(nt(590),0,Z(89)-.057,zn),c=i.label("suite",416,624,(h,u,f)=>{h.fillStyle="#194444",h.fillRect(0,0,u,f),qn(h,Tn,u/2,260,339,"#c9eae9"),ge(h,"KHU   /   ĐÔNG",u/2,534,38,"#a5e0d7")},.54);for(const h of[o,l])h.box(-.804,1.54,0,1.65,3.04,.11,9871260);o.card(-.804,1.6,.062,1.14,1.71,c),l.part("card",-.804,1.6,.062,1.14,1.71,1,16777215,0,0,zn,!1,c),t.swap(["inverted","Khu phía đông","Vừa",`Biển tầng ${Tn} ở khu phía đông bị treo ngược.`,[576,81,598,89,1.6]],[o],[l]);for(const h of[616,642,675])i.base.card(nt(h),1.58,Z(116)-.046,1.08,1.52,ir(i,3),zn)}function yx(i,t){i.at(nt(677)-.188,0,Z(73)+.125,-zn*.37).cyl(0,2.687,0,.186,.124,.186,13291207).box(0,2.543,.068,.185,.134,.352,12110527,0,.297).cyl(0,2.475,.248,.115,.08,.115,1648946,1.855).bulb(.068,2.442,.24,.023,.019,.018,14895926);const n=i.actor(nt(680),0,Z(81));for(let r=0;r<3;r++)n.box(0,2.96,-.44+r*.44,.32,.076,.32,5063745).bulb(0,2.867,-.44+r*.44,.204,.148,.194,16725553);t.swap(["lockdown","Cổng B","Dễ","Cụm đèn báo đỏ xuất hiện ngay trước lối B.",[651,81,680,81,2]],[],[n],r=>{t.glow(680,2.32,81,[.82+.18*Math.cos(r*2),.008,.005])})}function Sx(i,t){Mx(i,t),yx(i,t)}const On=4609121,Bn=1581354,Ks=10858413;function Ex(i,t){const e=px(i);Fl.forEach(u=>{i.ground(u,e.stone),i.ground(u,e.ceiling,0,!0)});for(const u of[[29,89,286.7,167.5],[306.3,89,504,167.5],[73,20,433,72],[116,185,270,223],[426,184,521,223]])i.ground(u,e.carpet,.009);for(const u of[[434,19,677,73],[522,89,697,140]])i.ground(u,e.timber,.009);for(const u of qa)i.block(u,Ae/2,Ae,Ks),i.block(u,.075,.15,On,.03),i.block(u,Ae-.06,.12,On,.025),i.shade(u,.74,.84);const n=(u,f,p,x,g=Ks)=>{const m=[u,f,p,x];i.block(m,Ae/2,Ae,g),i.block(m,.075,.15,Bn,.109),i.block(m,Ae-.1,.2,On,.101),i.shade(m,.45,.72)};n(26,19,26,223),n(26,223,297,223),n(297,223,297,285),n(426,223,426,285),n(426,223,521,223),n(521,140,521,223),n(521,140,697,140),n(697,19,697,73),n(697,89,697,140),n(297,276,426,276),n(694.95,73,694.95,89);for(const u of Ya)n(...u,9148829);Gm(i);for(let u=26,f=0;u<697;u+=67,f++){const p=Math.min(697-u,67)*Yt,x=i.at(nt(u)+p/2,0,Z(19));x.box(0,.21,0,p,.42,.19,Ks).box(0,.43,.04,p,.04,.28,On).box(0,2.93,.04,p,.24,.25,On);for(let g=0;g<4;g++){const m=(g-2)*p/4;x.box(m,1.67,.071,.064,2.6,.085,Bn);for(let d=0;d<(f+g)%3+2;d++)x.box(m+p/8,2.79-d*.062,.147,p/4-.01,.052,.066,7832721,0,-.54)}i.bake.light(nt(u)+p/2,Z(19),5,.47,[.32,.56,1],.7)}for(const u of[297,319]){const f=u===297,p=nt(u)+(f?.045:-.025),x=f?223:181,g=f?276:257;for(let m=x;m<g;m+=10)i.base.box(p,1.53,Z(m),.018,3.04,.012,On);i.base.box(p,1.01,Z((x+g)/2),.02,.035,Yt*(g-x),3557710)}for(let u=319;u<404;u+=3)i.base.box(nt(u),1.54,Z(181)-.022,.105,3,.042,5920080);for(let u=319;u<404;u+=4)i.base.box(nt(u),1.54,Z(257)+.022,.135,3,.042,7824212);const r=i.actor(nt(297)+.077,1.68,Z(234),Math.PI/2);r.card(0,0,0,1.15,1.53,qr(i));const s=i.actor(r.position.x,1.68,r.position.z,Math.PI/2);s.card(0,0,0,1.15,1.53,qr(i,"00","TẦNG TRỐNG")),t.swap(["floor-zero","Sảnh A","Vừa",`Biển tầng ${Tn} bên trái sảnh đổi thành tầng 00.`,[308,248,297,234,1.66]],[r],[s]);const a=i.actor(nt(319)-.055,1.55,Z(219),-Math.PI/2),o=i.actor(nt(319)-.055,1.55,Z(219),-Math.PI/2);a.card(0,0,0,1.05,1.54,ir(i,1)),o.card(0,0,0,1.05,1.54,i.label("poster-ghost",512,750,(u,f,p)=>{u.fillStyle="#181d20",u.fillRect(0,0,f,p);for(let x=0;x<6;x++)ge(u,"ĐỪNG ĐI",f/2,70+x*120,78,x===3?"#ff522c":"#c9d9d3")},.55)),t.swap(["stay","Sảnh A","Dễ","Áp phích thứ hai bên phải chỉ còn dòng chữ ĐỪNG ĐI.",[308,231,319,219,1.6]],[a],[o]),i.base.card(nt(319)-.055,1.55,Z(238),1.05,1.54,ir(i,0),-Math.PI/2),i.base.card(nt(349),1.52,Z(181)-.063,1.12,1.49,qr(i),Math.PI),i.base.card(nt(352),1.5,Z(257)+.06,1,1.38,qr(i));for(let u=86;u<183;u+=25)i.base.card(nt(26)+.055,1.62,Z(u),1.35,1.96,ir(i,u%4),Math.PI/2);for(const[u,f,p]of $a){const x=(p-u)*Yt,g=nt((u+p)/2),m=f===73?0:Math.PI;i.base.card(g,1.53,Z(f),x,3.04,i.glass,m);for(const v of[.06,2.93,2.72])i.base.box(g,v,Z(f),x,v===2.93?.24:.058,.093,Bn);const d=Math.ceil(x/1.83);for(let v=0;v<=d;v++)i.base.box(nt(u)+x*v/d,1.5,Z(f),.055,3,.106,Bn);i.bake.shadow(g,Z(f),x,.07,.35,.68)}for(const[u,f]of[437.5,543.2,611.5,658.7].entries()){const p=u===3?Math.PI:0,x=u===3?89:73,g=i.at(nt(f),0,Z(x),p);g.box(0,1.52,.02,.76,3.04,.14,2832190).box(0,1.73,.105,.717,.435,.042,Bn),g.card(0,1.73,.13,.695,.413,mx(i,u+1,["MỘC","VÂN","LAM","HẢI"][u])),g.box(.44,1.31,0,.058,2.62,.11,Bn).box(1.54,1.31,0,.058,2.62,.11,Bn).box(.56,1.17,.119,.032,.53,.041,12634567);for(const m of[.94,1.4])g.box(.56,m,.07,.033,.033,.09,12108739);g.bulb(.002,2.09,.12,.38,.013,.02,7602138)}for(const u of[181,350,519]){i.base.card(nt(u+10),1.57,Z(73)+.02,.88,1.33,ir(i,u%4));for(let f=0;f<9;f++)i.base.box(nt(u+1+f*2.3),1.54,Z(73)+.006,.09,3.02,.012,6314838)}for(const u of[477,575,637])i.base.box(nt(u),1.62,Z(21),3.6+.07,1.97,.11,1645860),i.base.box(nt(u),1.62,Z(21)+.072,3.6,1.9,.035,1055007),i.base.bulb(nt(u),.658,Z(21)+.075,.039,.012,.01,16744282);function l(u,f,p,x,g=1.5){const m=i.at(nt(u),0,Z(f),p);m.box(0,2.52,0,g,.48,.101,1384741).card(0,2.52,.053,g-.033,.45,x).card(0,2.52,-.053,g-.033,.45,Ci(i,"A",-Math.PI/2,"TRỞ VỀ"),Math.PI);for(const d of[-1,1])m.cyl(.42*g*d,2.89,0,.018,.38,.018,On)}l(307.7,184,0,Ci(i,"B",-2.36,"ĐI TIẾP")),l(296.5,77,0,Ci(i,"B",0,"ĐI TIẾP"),1.9),l(432,81,-Math.PI/2,Ci(i,"B",-Math.PI/2,"ĐI TIẾP"));const c=i.at(nt(296.5),0,Z(166),Math.PI);c.box(0,2.51,0,1.45,.46,.12,Bn).card(0,2.51,.063,1.425,.438,Ci(i,"A",-2.35,"TRỞ VỀ")).card(0,2.51,-.063,1.425,.438,Ci(i,"B",-Math.PI/2,"ĐI TIẾP"),Math.PI);for(const u of[-.6,.6])c.cyl(u,2.9,0,.021,.32,.021,On);const h=i.label("mark",256,256,(u,f,p)=>{u.fillStyle="#427f79",u.beginPath(),u.arc(128,128,120,0,7),u.fill(),El(u,128,128,125,-Math.PI/2,"#d9fff6")},.18,!0);for(const[u,f,p]of[[308,202,0],[308,175,Math.PI/4],[296.5,151,0],[296.5,81,-Math.PI/2],[506,81,-Math.PI/2]])i.base.card(nt(u),.012,Z(f),.55,.55,h,p,-Math.PI/2)}function wc(i,t){const e=t==="A",n=e?Ii:ns,r=e?Math.PI:-Math.PI/2,s=e?16760706:7864285,a=e?"#ffd7ac":"#a5ffe7",o=i.at(n.x,0,n.z,r);o.box(0,1.43,-.06,1.81,2.86,.113,3095108).box(0,2.53,.13,1.64,.21,.31,2107437).bulb(0,2.425,.167,1.46,.024,.062,s).bulb(0,1.21,0,1.55,2.42,.026,16774355).box(0,.029,.14,1.7,.04,.34,5463906).card(0,2.767,.098,1.32,.303,i.label("doorHeader"+t,768,172,(c,h,u)=>{c.fillStyle=e?"#532e1d":"#0e4735",c.fillRect(0,0,h,u),ge(c,e?"CỔNG A   /   TRỞ VỀ":"CỔNG B   /   ĐI TIẾP",h/2,u/2,61,a)},1));const l=[];for(const c of[-1,1]){o.box(c*.796,1.22,.11,.11,2.42,.26,3490634).bulb(c*.742,1.22,.227,.014,2.39,.011,s).box(c*.83,1.13,.255,.09,.28,.039,1054235).bulb(c*.83,1.16,.278,.033,.038,.008,s);const h=i.actor(n.x,0,n.z,r);h.box(c*.374,1.22,.052,.742,2.42,.064,6450290).box(c*.39,.15,.095,.704,.182,.029,3622478).card(c*.374,1.34,.088,.742,1.885,i.label("door"+t+c,384,976,(u,f,p)=>{u.translate(c<0?0:-f,0),u.fillStyle="#44555d",u.fillRect(0,0,f*2,p),qn(u,t,f,421,510,a),u.fillStyle=a,u.fillRect(154,755,460,8),ge(u,e?"R E T U R N":"E X I T",f,851,48,"#e0eae9")},.43)),l.push(h)}return i.bake.light(n.x,n.z,3.9,1.2,e?[1,.59,.32]:[.31,.99,.83]),{left:l[0],right:l[1],open(c){l.forEach((h,u)=>{const f=(u?1:-1)*c*.75;h.position.x=n.x+Math.cos(r)*f,h.position.z=n.z-Math.sin(r)*f,h.sync()})}}}function Tx(i,t){const e=[],n=(s,a,o,l=1,c=0,h=!1)=>{const u=nt(s),f=Z(a),p=i.at(u,0,f,o);if(p.box(0,Ae-.045,0,1.27,.09,.61,3753035).box(0,Ae-.089,0,1.205,.012,.548,9674142),!l)return;const x=h?i.actor(u,0,f,o):p;h&&e.push(x),x.bulb(0,Ae-.098,0,1.165,.014,.507,c?7771810:13500410);for(const g of[-.21,.21])x.bulb(0,Ae-.108,g,1.152,.013,.04,c?9677746:16515067);i.bake.light(u,f,5.35,l,c?[.45,.59,.74]:[.715,.884,.96],o?1.11:.86)};for(const s of[46,95,146,195,248,295,340,392,438,478,527,573,616,659,688])n(s,81,0,s===295?1.25:s===438?.78:s===478?1.03:s===527?.64:.74,s===392?1:0,s===438||s===478||s===527);for(const[s,a]of[48,100,150,202,252,296.5,341,396,447,493].entries())n(a,108,Math.PI/2,s===5?1.02:s%3?.56:.23,s%3?0:1),n(a,145,Math.PI/2,s===5?.85:s%3?.21:.65,s%3?1:0),n(a,175,0,s===5?1:.65);for(const s of[308,415])n(s,200,Math.PI/2,1.02),n(s,237,Math.PI/2,.83);for(const s of[309,352,401])n(s,266,0,.63);for(const s of[105,154,230,278,323,397,479,570,637])n(s,44,0,s>430?.79:.44);for(const s of[153,202,244,451,493])n(s,202,0,.52);for(const s of[537,572,631,675])n(s,113,0,.83);const r=i.label("vent",256,256,(s,a,o)=>{s.fillStyle="#313b43",s.fillRect(0,0,a,o);for(let l=0;l<12;l++)s.strokeStyle=l<2?"#97a5a8":"#748287",s.lineWidth=5,s.strokeRect(5+l*10,5+l*10,a-10-20*l,o-10-20*l)},.08);for(let s=0;s<12;s++){const a=46+s*53;for(const o of[64,124,...a<509?[158]:[]])i.base.card(nt(a),Ae-.023,Z(o),.57,.57,r,0,Math.PI/2),i.base.cyl(nt(a+12),Ae-.045,Z(o+6),.125,.088,.125,12896972),i.base.bulb(nt(a+12),Ae-.09,Z(o+6),.01,.008,.01,14115914)}i.base.card(nt(308),Ae-.024,Z(218),.61,.61,r,0,Math.PI/2),t.track(...e),t.add(["pulse","Hành lang trên","Dễ","Ba đèn phía phòng Mộc đồng loạt tắt rồi sáng theo nhịp chậm.",[390,81,472,81,2.85]],()=>{},()=>{e.forEach(s=>s.visible=!0),i.common.flash.value=1},s=>{const a=s%3.3>1.95;e.forEach(o=>{o.visible!==a&&(o.visible=a)}),i.common.flash.value=a?1:.055})}const yn=1449252,or=6582650,Al=3490641,Rc=13947592;function Ax(i,t=Al,e=!0,n=!0){if(i.box(0,.459,0,.49,.096,.475,t).box(0,.405,.025,.38,.042,.35,yn),i.box(0,.776,.236,.453,.55,.065,yn,0,.134),i.box(0,.773,.207,.417,.499,.047,t,0,.134),i.box(0,.837,.276,.392,.346,.018,t,0,.134),i.box(0,.549,.249,.081,.31,.044,or,0,.06),e)for(const r of[-1,1])i.box(r*.266,.554,.063,.028,.205,.062,yn).box(r*.266,.66,.031,.058,.037,.254,yn);if(i.cyl(0,.25,0,.076,.33,.076,yn),n)for(let r=0;r<5;r++){const s=r*Math.PI*.4,a=Math.cos(s)*.274,o=Math.sin(s)*.274;i.box(a/2,.1,o/2,.289,.04,.033,or,-s,0,-.09).box(a,.055,o,.06,.079,.055,yn,-s)}else for(const r of[0,Math.PI/2])i.box(0,.06,0,.553,.073,.034,or,r)}function wx(i,t){const e="desk-8-1-0";let n;for(const c of xr){const h=c.x>=260&&c.x<510&&c.z<=168&&(c.z<115||c.x<353||c.z>153),u=c.key===e,f=c.yaw+(i.rnd()-.5)*(["desk-7--1-4","desk-11-1-0"].includes(c.key)?0:.14),p=u?i.actor(nt(c.x),0,Z(c.z),f):i.at(nt(c.x),0,Z(c.z),f);u&&(n=p);const x=c.kind==="lounge"?c.x<558?6325831:4023694:c.kind==="conference"?4281186:c.kind==="team"?8747631:Al;Ax(p,c.key==="desk-8-1-4"?9548715:x,c.kind!=="team",h),u||i.bake.shadow(nt(c.x),Z(c.z),.34,.36,.41,.74)}const r=n.position.x,s=n.position.z,a=n.rotation.y,o=t.physics.chairs.get(e),l=()=>{o.l=r-.32,o.r=r+.32,o.t=s-.32,o.b=s+.32};t.track(n),t.add(["restless","Cuối lối giữa","Dễ","Một ghế bên phải tự trượt ra sát hành lang rồi lùi vào.",[296.5,81,320.5,94,.69]],()=>{},()=>{l(),n.position.z=s,n.rotation.y=a,n.sync()},c=>{const h=.5+.5*Math.cos(c*1.66);n.position.z=s-1.34*h,n.rotation.y=a+1.7*h,n.sync(),o.t=n.position.z-.32,o.b=n.position.z+.32})}function $r(i,t,e=!1,n=!1){const[r,s,a,o]=t,l=(a-r)*Yt,c=(o-s)*Yt,h=nt((a+r)/2),u=Z((o+s)/2),f=i.at(h,0,u);f.box(0,.732,0,l,.058,c,e?13020039:13027003).box(0,.693,0,l-.04,.021,c-.04,e?8742474:7174523);const p=c>l?c:l;for(let x=0,g=Math.max(1,Math.ceil(p/2.6));x<=g;x++){const m=(x/g-.5)*(p-.29);if(n)(x===0||x===g)&&f.box(l>c?m:0,.35,c>=l?m:0,l>c?.175:l*.52,.695,c>=l?.175:c*.53,5132622);else{for(const d of[-1,1])f.box(d*(l/2-.088),.347,m,.06,.7,.082,10069414);f.box(0,.612,m,l-.13,.14,.063,or)}}return n&&f.box(0,.762,0,l>c?l*.61:.155,.019,l>c?.155:c*.61,or),i.shade(t,.46,.54),f}function Zs(i,t,e,n=!0,r=!1){if(r&&(t.obj.scale.set(.888,.821,.888),t.position.y=.761*(1-.821)),t.box(0,.772,0,.246,.024,.176,yn).box(0,.933,-.036,.053,.326,.05,3160386).box(0,1.135,0,.623,.372,.041,1317408).card(0,1.14,.021,.596,.337,e==="editor"||e==="metrics"||e==="sheets"||e==="layout"?lo(i,e):Tl(i,e)),n){t.box(0,1.13,-.033,.333,.206,.048,2436659),t.box(0,1.125,-.063,.098,.136,.021,4278350);for(let s=0;s<5;s++)t.box(0,1.204-s*.012,-.058,.286,.005,.006,1119769);t.bulb(.276,.963,.023,.009,.006,.002,e==="off"?15177282:11861965),t.rod([-.08,.996,-.037],[-.12,.771,-.11],.009,1120024)}}function Rx(i,t,e){if(t.box(-.045,.776,.33,.397,.027,.144,2370611),t.box(.242,.781,.34,.077,.043,.116,yn),e){for(let n=0;n<5;n++)t.box(-.046,.792,.281+n*.024,.376,.01,.017,5002585);t.box(.24,.764,.331,.239,.006,.23,6910838),i.rnd()<.44&&(t.cyl(-.416,.824,.244,.092,.126,.092,i.rnd()>.27?Rc:4152935),t.cyl(-.416,.887,.244,.078,.002,.078,3155231),t.part("tire",-.472,.818,.244,.062,.069,.049,Rc)),i.rnd()<.58&&t.box(.53,.778,.261,.212,.032,.28,i.rnd()>.5?4617075:10980193,.12)}}function Cc(i,t,e,n){n.box(0,.6,0,.57,.22,.032,2700344).card(0,.6,.017,.546,.197,i.label("bank"+e,448,160,(r,s,a)=>{r.fillStyle="#1b3036",r.fillRect(0,0,s,a),ge(r,e,225,85,99,"#c6e1dc")},.5))}function Cx(i,t){wx(i,t);for(const[e,n]of ja.entries()){const r=nt(n.x),s=n.sides.length===1?.418:.836,a=s*2;$r(i,[n.x-s/Yt,91,n.x+s/Yt,167]);const o=i.at(r,0,Z(129));n.sides.length>1&&i.bake.desk(r,Z(129),.043,8.32,.6,.31);for(let h=1;h<5;h++)o.box(0,.761,(h-2.5)*1.65,a,.003,.009,6910584);n.sides.length===2&&o.box(0,.953,0,.035,.389,8.302,6322051),o.box(0,.44,4.103,a-.094,.52,.079,6518140).box(0,.44,-4.103,a-.094,.52,.079,6518140);const l="D "+String(e+1).padStart(2,"0"),c=i.actor(r,0,Z(166.75));if(Cc(i,e,l,c),e===8){const h=i.actor(r,0,Z(166.75));Cc(i,e,"D 99",h),t.swap(["wrong-desk","Đầu dãy bên phải","Khó","Mã bàn D 09 trên mặt trước đổi thành D 99.",[304,175.5,310.5,166.75,.62]],[c],[h])}for(const h of n.sides)for(const[u,f]of Dc.entries()){const p=e>5&&e<11||u===0||u===4,x=e===8&&u===4?.115:h*Math.PI/2+(i.rnd()-.5)*.11,g=e===8&&u===4?r:r+h*(n.sides.length===1?-.164:.237),m=ex(e,u,h),d=e===7&&u===4?mr(0):e===11&&u===0&&h===1?mr(1):null,v=d?i.at(d.monitorX,0,d.monitorZ,d.yaw-Math.PI):i.at(g,0,Z(f),x),S=d?i.at(d.keyX,0,d.keyZ,d.yaw-Math.PI):v;d&&(v.obj.rotation.y=d.monitorYaw),m&&i.bake.light(v.position.x,v.position.z,1.68,.395,m==="sheets"?[.41,.69,.66]:[.3,.64,1]),d&&i.bake.desk(d.monitorX,d.monitorZ,.148,.215,.87,.22);const T=e===8&&u===4;d||i.bake.desk(g,Z(f),T?.197:.132,T?.13:.2,.81,.23),d||i.bake.desk(g+Math.sin(x)*.33,Z(f)+Math.cos(x)*.33,T?.37:.116,T?.116:.37,.48,.085),d||i.bake.desk(g,Z(f),T?.51:.08,T?.08:.51,.25,.34);const R=e===8&&u===4||e===9&&u===0&&h===-1,E=R?i.actor(g,0,Z(f),x):v;if(Zs(i,E,m??(e===9&&R||p&&i.rnd()<.042&&!R?"desktop":"off"),p,!!d),Rx(i,S,p&&!d&&!(e===8&&u===4)),d){for(let b=0;b<5;b++)for(let P=0;P<15;P++)S.box(-.213+P*.024,.792,.278+b*.026,.021,.009,.021,(b+P)%6?3556171:5399147);S.box(.242,.764,.335,.221,.004,.222,4413020);const w=i.at(d.keyX,0,Z(f)+(e===7?.453:.78));w.cyl(0,.836,0,.105,.149,.105,14077365).cyl(0,.912,0,.096,.007,.096,4534826).part("tire",-.065,.848,.007,.07,.069,.037,15261641),i.bake.desk(w.position.x,w.position.z,.095,.092,.69,.114),i.bake.desk(S.position.x+(e===7?-.314:.311),Z(f),.15,.41,.48,.08);const L=e===7?2390395:9659959;i.at(nt(e===7?284.5:410.19),0,Z(f)+(e===7?.4:.71),.172).box(0,.784,0,.169,.044,.243,L).box(0,.785,.006,.154,.028,.24,15721935).box(.017,.811,0,.009,.009,.135,2369064,.28)}if(R){const w=i.actor(g,0,Z(f),x);Zs(i,w,e===8?"desktop":"alert",!0);const L=e===8?159:99;e===8?t.swap(["overtime","Đầu dãy bên phải","Vừa","Máy ở đầu dãy D 09 tự sáng, hiện màn hình khóa.",[308,175.5,310.5,159,1.1]],[E],[w],()=>t.glow(314,1.11,L,[.06,.36,.47])):t.swap(["warning","Hành lang trên","Dễ","Màn hình khóa bên cạnh lối giữa đổi sang thông báo đỏ QUAY LẠI.",[319,81,336,99,1.1]],[E],[w],()=>t.glow(336,1.14,99,[.69,.025,.01]))}(u+e)%2===0&&!d&&!(e===8&&u===4)&&v.box(-.512,.357,.226,.318,.652,.482,9017241)}}for(const[e,n,r,s]of[[0,310.2,145,-.91],[1,282.9,129,.89]]){const a=i.at(nt(n),0,Z(r),s),o=e?"layout":"editor";a.box(0,1.526,0,.587,.347,.042,725273).box(0,1.448,-.037,.104,.09,.059,2239281).card(0,1.53,.022,.561,.316,lo(i,o)).rod([.112,.767,.011],[.112,1.376,.011],.037,3292485).rod([.112,1.376,.011],[0,1.448,-.045],.034,3687760),i.bake.light(nt(n),Z(r),1.53,.351,[.21,.523,.82])}tr(i,310.2,151.9,-.79,"metrics"),tr(i,282.5,113,.86,"editor"),tr(i,276.3,63.1,-.23,"layout"),tr(i,404.14,63,1.31,"metrics"),tr(i,328.14,63,1.35,"sheets");for(const e of us){$r(i,[e-8,191,e+8,223]);for(const n of[-1,1])for(const r of[199,215])Zs(i,i.at(nt(e)+n*.205,0,Z(r),n*Math.PI/2),"off",!1)}for(const e of hs){const n=$r(i,[e-8,23,e+8,68],!0,!0);n.box(-.382,.781,.54,.222,.04,.287,7966608,-.23).box(.393,.779,-.77,.244,.038,.26,9008228,-.33);for(const r of[-1,1])n.box(r*.364,.782,-r*1.011,.354,.037,.238,3752008),n.cyl(r*.493,.856,r*.99,.077,.19,.077,12248295)}for(const[e,n]of ls.entries()){const r=$r(i,n,!0,!0);if(e===0||e===1){r.cyl(0,.814,0,.215,.096,.215,yn);for(const s of[-1,1])r.box(s*1.38,.782,-.543,.286,.039,.237,5593954),r.cyl(s*1.82,.86,.455,.075,.2,.075,11389642)}}}class Px{constructor(t,e){this.s=t,this.physics=e}s;physics;list=[];views=new Map;models=new Set;checks=[];add([t,e,n,r,s],a,o,l){this.views.set(t,s),this.list.push({id:t,zone:e,difficulty:n,description:r,condition:({round:c})=>c>0,apply:a,reset:o,tick:l})}track(...t){t.forEach(e=>this.models.add(e))}swap(t,e,n,r){this.track(...e,...n),n.forEach(a=>a.visible=!1);const s=n.map(a=>({p:a.position.clone(),q:a.obj.quaternion.clone()}));this.add(t,()=>{e.forEach(a=>a.visible=!1),n.forEach(a=>a.visible=!0)},()=>{e.forEach(a=>a.visible=!0),n.forEach((a,o)=>{a.position.copy(s[o].p),a.obj.quaternion.copy(s[o].q),a.visible=!1}),this.s.common.glowTint.value.set(0,0,0),this.s.common.glowPos.value.set(0,-10,0)},r)}glow(t,e,n,r){this.s.common.glowPos.value.set(nt(t),e,Z(n)),this.s.common.glowTint.value.fromArray(r)}signature(){return JSON.stringify({pose:this.checks.map(t=>t()),actors:[...this.models].map(t=>[t.visible,...t.position,...t.obj.quaternion]),light:this.s.common.flash.value,glow:this.s.common.glowTint.value.toArray()})}}function Dx(){const i=new km,t=new Xm,e=new Px(i,t);Ex(i,e);const n={A:wc(i,"A"),B:wc(i,"B")};Tx(i,e),Cx(i,e);const r=bx(i,e);Sx(i,e);const s=dx(i,e),a=ix(i,e,s.people[0]),o=[...s.people,...a.roots];return i.finish(),{s:i,physics:t,events:e,doors:n,people:o,activity:{keyboards:a.keyboards,get walker(){return s.walker}},clock:(l,c)=>{r(l),s.animate(l),a.animate(l,c)}}}class Lx{constructor(t,e){this.canvas=t,this.studio=e,this.gpu=new Mm({canvas:t,powerPreference:"high-performance",alpha:!1,antialias:!1}),this.gpu.info.autoReset=!1;const n=new Yn(2,2);this.overlay.add(new ye(n,this.quad)),this.downsample.add(new ye(n,this.selectLights));const r=this.gpu.getContext(),s=r.getExtension("WEBGL_debug_renderer_info");this.lowPower=!!(s&&/swiftshader|llvmpipe/i.test(r.getParameter(s.UNMASKED_RENDERER_WEBGL)))}canvas;studio;gpu;camera=new je(68,1,.035,102);mirrored=this.camera.clone();reflection=new pn(1,1,{depthBuffer:!0});target=new pn(1,1,{depthBuffer:!0});orthographic=new ll(-1,1,1,-1,0,1);overlay=new za;highlights=new pn(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:Gn});downsample=new za;selectLights=new Ue({depthWrite:!1,depthTest:!1,uniforms:{frame:{value:this.target.texture},texel:{value:new Zt}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D frame;uniform vec2 texel;
   vec3 bright(vec2 p){
    vec3 col=texture2D(frame,p).rgb;
    return col*smoothstep(.43,.93,max(max(col.r,col.g),col.b));
   }
   void main(){
    vec2 d=texel*1.04;
    gl_FragColor=vec4(.25*(bright(u-d)+bright(u+d)+bright(u+vec2(d.x,-d.y))+bright(u+vec2(-d.x,d.y))),1.);
   }`});quad=new Ue({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:this.target.texture},glow:{value:this.highlights.texture},clock:{value:0},shape:{value:new Zt},intensity:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform sampler2D frame;
   uniform sampler2D glow;
   uniform float clock;
   uniform vec2 shape;
   uniform float intensity;
   varying vec2 u;
   float rand(vec2 p){return fract(52.982 * fract(dot(p,vec2(.06711056,.00583715))));}
   void main(){
    vec3 c=texture2D(frame,u).rgb;
    vec2 frag=u-.5;
    float d=dot(frag,frag);
    if(intensity>.45){
     vec3 b=textureLod(glow,u,1.25).rgb*.175+textureLod(glow,u,2.87).rgb*.31
        +textureLod(glow,u,4.29).rgb*.52+textureLod(glow,u,5.4).rgb*.62;
     c+=b*vec3(.61,.91,.95);
    }
    c=max(c-.019,0.)*1.062+vec3(.004,.011,.015);
    c*=1.018-.75*d;
    c+=.022*(rand(gl_FragCoord.xy+fract(clock)*234.)-.5);
    gl_FragColor=vec4(c,1.);
   }`});frames=0;lastCam="";quality="high";lowPower=!1;stats={triangles:0,calls:0,width:0,height:0};resize(t){this.quality=t;const e=innerWidth,n=innerHeight,r=t==="high"?1:t==="medium"?.82:.62,s=t==="high"?2073600:t==="medium"?1152e3:58e4,a=Math.min(devicePixelRatio*r,Math.sqrt(s/(e*n)),1.5);this.camera.aspect=e/n,this.camera.fov=this.camera.aspect<1?79:68,this.camera.updateProjectionMatrix(),this.gpu.setSize(e*a,n*a,!1);const o=this.canvas.width,l=this.canvas.height;this.highlights.setSize(Math.max(32,Math.floor(o/4)),Math.max(32,Math.floor(l/4))),this.selectLights.uniforms.texel.value.set(1/o,1/l),this.target.setSize(o,l),this.target.samples=t==="high"&&!this.lowPower?2:0,this.reflection.setSize(Math.max(16,Math.floor(o*.39)),Math.max(16,Math.floor(l*.39))),this.studio.common.res.value.set(o,l),this.studio.common.high.value=+(t==="high"),this.quad.uniforms.shape.value.set(o,l),this.quad.uniforms.intensity.value=t==="low"?0:1,this.lastCam="",this.frames=0,this.stats.width=o,this.stats.height=l}draw(t,e=this.studio.scene){const{camera:n,gpu:r,studio:s}=this;r.info.reset();const a=e===s.scene&&this.quality!=="low"&&n.rotation.x<.47,o=a?[...n.position,...n.quaternion].map(l=>l.toFixed(3)).join("|"):"";a&&(o!==this.lastCam||this.frames%12===0)&&(this.mirrored.copy(n),this.mirrored.position.y=-n.position.y,this.mirrored.rotation.set(-n.rotation.x,n.rotation.y,-n.rotation.z,"YXZ"),s.floors.visible=!1,s.common.mirror.value=null,s.common.reflection.value=0,r.setRenderTarget(this.reflection),r.render(e,this.mirrored),s.floors.visible=!0,this.lastCam=o),s.common.reflection.value=a?1:0,s.common.mirror.value=this.reflection.texture,r.setRenderTarget(this.target),r.render(e,n),this.quality!=="low"&&(r.setRenderTarget(this.highlights),r.render(this.downsample,this.orthographic)),this.quad.uniforms.clock.value=t,r.setRenderTarget(null),r.render(this.overlay,this.orthographic),this.stats.calls=r.info.render.calls,this.stats.triangles=r.info.render.triangles,this.frames++}}class Ix{office=Dx();renderer=new Lx(zt("world"),this.office.s);prefs=Gl(matchMedia("(pointer:coarse)").matches);player=new qm(this.office.physics,this.prefs);engine=new Ul(this.office.events.list,Math.floor(Math.random()*2**32));sound=new Hm;run=new $m;gates=new jm;screen="main";modal;controls;last=0;advised=!1;lastVolume=.58;fade=null;target=new ze;source=new ze;origin=new F;painted=!1;sampleStart=0;rendered=0;fps=0;debugScene;debugOpen=!1;debugHold=!1;debugUpdate;get active(){return this.screen==="game"&&!this.modal&&!this.debugOpen}get transition(){return this.fade?.kind??null}constructor(){this.controls=new Wm(this.renderer.canvas,this.player,()=>this.active,()=>this.pause()),_o(this.prefs),this.sound.volume(this.prefs.volume),vo("main"),this.resize(),window.addEventListener("resize",this.resize),document.addEventListener("click",t=>{const e=t.target.closest("[data-do],[data-quality]");e?.dataset.do&&this.command(e.dataset.do),e?.dataset.quality&&this.change({quality:e.dataset.quality}),t.target===zt("shade")&&this.dialog()}),window.addEventListener("keydown",t=>{if(!(t.repeat||t.defaultPrevented)){if(t.key==="Escape"){if(this.debugOpen)return;this.modal?this.dialog():this.screen==="game"?this.pause():this.screen==="pause"&&this.resume()}t.key==="Enter"&&!this.modal&&!this.debugOpen&&!(t.target instanceof HTMLButtonElement||t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement)&&(this.screen==="main"||this.screen==="win"?this.start():this.screen==="pause"&&this.resume())}});for(const t of["volume","sensitivity","bob"])zt(t).addEventListener("input",()=>{const e=zt(t);this.change({[t]:t==="bob"?e.checked:Number(e.value)/100})});this.renderer.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.pause(),zt("problem").hidden=!1,zt("problem").textContent="Đang khôi phục đồ họa…"}),this.renderer.canvas.addEventListener("webglcontextrestored",()=>{zt("problem").hidden=!0,this.resize()}),requestAnimationFrame(this.frame)}change(t){Object.assign(this.prefs,t),this.sound.volume(this.prefs.volume),Oc("settings",this.prefs),_o(this.prefs),t.quality&&this.resize()}resize=()=>{this.renderer.resize(this.prefs.quality),this.painted&&this.screen==="pause"&&this.draw()};dialog(t){this.modal=t,Yl(t)}command(t){switch(t){case"instructions":case"settings":this.dialog(t);break;case"close":this.dialog();break;case"play":case"restart":this.start();break;case"pause":this.pause();break;case"continue":this.resume();break;case"quit":this.home();break;case"sound":this.prefs.volume>0?(this.lastVolume=this.prefs.volume,this.change({volume:0})):this.change({volume:this.lastVolume});break;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{});break}}setScreen(t){this.screen=t,this.modal&&this.dialog(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),vo(t),t==="game"&&!this.debugOpen?(this.controls.request(),this.sound.play(!0)):(this.controls.release(),this.sound.play(!1))}setFade(t,e=!1){const n=zt("veil");n.style.opacity=String(Math.max(0,Math.min(1,t))),n.style.backgroundColor=e?"#fff5d9":"#020609"}prepare(){this.advised=!1,this.fade=null,this.setFade(0),this.office.doors.A.open(0),this.office.doors.B.open(0),this.engine.clear(),this.engine.last=null,this.office.clock(0),this.run.reset(),this.controls.release(!1),this.gates.reset(),this.player.reset(),this.player.sync(this.renderer.camera),this.debugHold=!1,Mr(0,!0)}start(){this.prepare(),this.setScreen("game"),yr(`Lượt ghi nhớ   ·   Văn phòng bình thường
Nhớ vị trí của 5 người và đồ vật trên đường tới B. Lượt này không tính điểm.`,6600),this.draw()}pause(){this.active&&(this.setScreen("pause"),this.fade&&this.setFade(0))}resume(){this.screen==="pause"&&this.setScreen("game")}home(){this.prepare(),this.setScreen("main"),Kr()}scenario(t,e=0){this.prepare(),this.run.phase="round",this.run.progress=Math.min(7,Math.max(0,e)),this.run.startRound(t===void 0?this.engine.next({round:1,progress:this.run.progress}):this.engine.activate(t)),Mr(this.run.progress,!1),this.setScreen("game")}decide(t){const e=this.run.choose(t);e&&(this.controls.release(!1),this.debugUpdate||(Hl(this.run.progress),Kr()),this.fade={kind:e,gate:t,time:0,swapped:!1},this.origin.copy(this.renderer.camera.position),this.source.copy(this.renderer.camera.quaternion),this.target.setFromEuler(new Ne(0,t==="A"?Math.PI:-Math.PI/2,0,"YXZ")),this.sound.transition(e==="win"),e==="win"&&Mr(8,!1))}transitionFrame(t){const e=this.fade,n=this.renderer.camera;e.time+=t;const r=e.time,s=e.kind==="win",a=o=>pe.smoothstep(o,0,1);if(!e.swapped){const o=e.gate==="A"?Ii:ns,l=a(r/(s?.83:.47));n.quaternion.slerpQuaternions(this.source,this.target,l),n.position.copy(this.origin).lerp(new F(o.x,Xa,o.z),l*(s?.84:.53)),this.office.doors[e.gate].open(a((r-.08)/(s?1.02:.44))),this.setFade(a(s?(r-.63)/1.15:(r-.12)/.36),s)}if(s){r>2.07&&(this.setScreen("win"),this.fade=null,this.setFade(0),Kr());return}if(!e.swapped&&r>=.51){e.swapped=!0,this.advised=!1,this.office.doors[e.gate].open(0),this.engine.clear();const o=this.run.phase==="intro"?null:this.engine.next({progress:this.run.progress,round:this.run.round+1});this.run.startRound(o),this.office.clock(0),this.gates.reset(),this.player.reset(),this.player.sync(n),Mr(this.run.progress,this.run.phase==="intro")}e.swapped&&this.setFade(1-a((r-.61)/.45)),r>=1.08&&(this.fade=null,this.setFade(0),e.kind==="learned"&&yr("Thấy bất thường, quay về A. Nếu bình thường, đi tới B.",5500),e.kind==="repeat"&&yr("Lượt ghi nhớ   ·   Đi theo biển chỉ dẫn đến B để bắt đầu.",4800))}update(t){if(this.fade){this.transitionFrame(t);return}const e=this.player,n=e.update(t,s=>this.sound.foot(s));this.engine.update(t),this.office.clock(this.engine.elapsed,e.position),this.sound.update(e.position,e.yaw,this.engine.current?.id==="print-job"),this.sound.activity(e.position,e.yaw,this.engine.elapsed,this.office.activity),this.engine.current?.id==="knock"&&this.sound.knock(e.position,e.yaw,this.engine.elapsed),e.sync(this.renderer.camera);const r=this.gates.detect(n,e.position);r?this.decide(r):!this.gates.armed&&!this.advised&&e.position.z>Ii.z-.91&&Math.abs(e.position.x-Ii.x)<1&&(this.advised=!0,yr(`Cổng A chưa kích hoạt. Hãy đi qua biển tầng ${Tn} rồi quay lại.`,4200))}draw(){this.renderer.draw(this.engine.elapsed,this.debugScene),this.painted=!0}frame=t=>{const e=Math.min(Math.max(0,(t-this.last)/1e3),.15);this.last=t,this.active&&!this.debugHold&&(this.update(e),this.draw(),this.rendered++),t-this.sampleStart>950&&(this.fps=1e3*this.rendered/(t-this.sampleStart),this.rendered=0,this.sampleStart=t),this.debugUpdate?.(),requestAnimationFrame(this.frame)}}async function Ux(){document.getElementById("startup")?.remove(),ql();const i=zt("main").querySelector("[data-do=play]");i.disabled=!0;const[t]=await Promise.allSettled([wm,Vm,document.fonts.load("400 80px Anton","AFTER VĂN THOÁT"),document.fonts.load('700 32px "Manrope Variable"',"THỨ HAI PHÒNG HỌP MỘC")]);if(t.status==="rejected"){zt("problem").hidden=!1,zt("problem").textContent="Chưa tải đủ ảnh của 5 nhân viên. Hãy tải lại trang để thử lại.";return}try{const e=new Ix;i.disabled=!1,document.body.dataset.ready="true"}catch(e){console.error(e),zt("problem").hidden=!1,zt("problem").textContent="Không thể mở cảnh 3D. Hãy dùng trình duyệt có WebGL 2 và bật tăng tốc đồ họa."}}Ux();
