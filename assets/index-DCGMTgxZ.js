(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const qt=.11,Q=i=>(i-296.5)*qt,$=i=>(i-81)*qt,Ya=(i,t)=>({x:Q(i),z:$(t)}),Tn="02",Ae=3.05,$a=1.62,Qs=Ya(307.8,250),Ui=Ya(307.8,276),es=Ya(695,81),Ol=[[307.8,250],[307.8,175.5],[296.5,175.5],[296.5,81],[512,81],[690,81]],Bl=[[26,19,697,140],[26,140,521,223],[297,223,426,285]],$r=[[26,19],[697,19],[697,140],[521,140],[521,223],[426,223],[426,285],[297,285],[297,223],[26,223],[26,19]],Ka=[[319,181,404,257],[26,19,73,73],[26,184,115,223],[271,184,297,223],[677,19,697,73],[590,89,605,140],[605,116,655,140],[181,53,202,73],[350,53,371,73],[519,53,539,73]],ja=[[434,19,434,73],[526,19,526,73],[608,19,608,73],[426,184,426,223],[474,184,474,223],[655,89,655,140],[522,89,522,140],[605,89,605,116],[630,89,630,116]],Za=[[434,73,677,73],[426,184,521,184],[522,89,590,89],[605,89,697,89]],ls=[[456,36,502,55],[554,36,601,55],[613,36,659,55],[442,194,458,216],[490,194,506,216],[668,100,685,132],[531,99,547,139],[565,103,577,123],[606,99,619,107],[641,99,654,107]],hs=[109,155,230,276,322,398],Ja=[...[50.5,84,117.8,151.5,185,219,252.5].map(i=>({x:i,sides:[-1,1]})),{x:282.5,sides:[-1]},{x:310.5,sides:[1]},...[341,374.5,408.5,442,475.5].map(i=>({x:i,sides:[-1,1]}))],Dc=[99,114,129,144,159],us=[151.5,185,219,252.5],Lc=Ja.map(({x:i,sides:t})=>{const e=t.length===2?7.6:3.8;return[i-e,91,i+e,167]}),zl=[[300,276,316,285],[297,276,301,285],[315,276,426,285],[694.8,73,697,89],[314.2,192,319,204],[505,67,517,73],[510,95,521,108]],kl=[...Ka,...ja,...Za,...ls,...Lc,...zl,...hs.map(i=>[i-8,23,i+8,68]),...us.map(i=>[i-8,191,i+8,223])],di=[];function li(i,t,e,n,r=""){di.push({x:i,z:t,yaw:e,kind:n,key:r})}for(const[i,t]of Ja.entries())for(const e of t.sides)for(const[n,r]of Dc.entries())li(t.x+e*(t.sides.length===1?10:13.6),r,e*Math.PI/2,"desk","desk-"+i+"-"+e+"-"+n);const Ic=di.find(i=>i.key==="desk-7--1-4");Object.assign(Ic,{x:276.1,z:160.3,yaw:-1.42});const Uc=di.find(i=>i.key==="desk-11-1-0");Object.assign(Uc,{x:418.88,z:98.3,yaw:1.286});const Vl=[Ic,Uc];for(const i of us)for(const t of[-1,1])for(const e of[199,215])li(i+t*13.6,e,t*Math.PI/2,"desk");for(const[i,t]of hs.entries())for(const e of[-1,1])for(const[n,r]of[28,46,63].entries())li(t+e*14,r,e*Math.PI/2,"team","team-"+i+"-"+e+"-"+n);const ns=["desk-9-1-0","desk-10-1-0","desk-12-1-0","team-4-1-2","team-5-1-2","desk-8-1-2","desk-7--1-1","desk-6-1-4","team-3--1-1","desk-13--1-2"],ta="desk-13-1-0";for(const i of[...ns,ta]){const t=di.find(n=>n.key===i),e=i.startsWith("desk-8-")||i.startsWith("desk-7-");t.x-=Math.sign(t.yaw)*(t.kind==="team"?2.8:e?3.35:3.05)}for(const[i,[t,e,n,r]]of ls.entries()){const s=i>=6?"lounge":"conference";if(i<=2){const a=i===0?5:6;for(const o of[-1,1])for(let l=0;l<a;l++)li(t+(l+.5)*(n-t)/a,o===1?r+5:e-5,o===1?0:Math.PI,s,"meet-"+i+"-"+o+"-"+l);if(!i)for(const o of[-1,1])for(const l of[41,50])li(o===1?n+5:t-5,l,o*Math.PI/2,s)}else if(i<8){const a=i<5?3:i===6?5:3;for(const o of[-1,1])for(let l=0;l<a;l++)li(o===1?n+5:t-5,e+(l+.5)*(r-e)/a,o*Math.PI/2,s)}else li((t+n)/2,111,0,s)}const Gl={play:'<path fill="currentColor" stroke="none" d="M5.5 3.7A1 1 0 0 1 7 2.8l14 8.3a1 1 0 0 1 0 1.8L7 21.2a1 1 0 0 1-1.5-.9z"/>',manual:'<path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',settings:'<path d="M10 2h4l.7 2.4 2.1 1.2 2.4-.6 2 3.5-1.8 1.9v3.2l1.8 1.9-2 3.5-2.4-.6-2.1 1.2L14 22h-4l-.7-2.4-2.1-1.2-2.4.6-2-3.5 1.8-1.9v-3.2L2.8 8.5l2-3.5 2.4.6 2.1-1.2z"/><circle cx="12" cy="12" r="3.3"/>',audio:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8c2.5 2.4 2.5 5.6 0 8m3-11c4 4 4 10 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',full:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',reset:'<path d="M3 4v6h6M3.7 10A8.6 8.6 0 1 1 6 18"/>',headset:'<path d="M3 15v-3a9 9 0 0 1 18 0v3M4 13H7v8H5a2 2 0 0 1-2-2v-4q0-2 1-2ZM20 13h-3v8h2a2 2 0 0 0 2-2v-4q0-2-1-2Z"/>',enter:'<path d="M21 5v8H4m5-5-5 5 5 5"/>',run:'<path d="m4 13 3-5 5-1 4 5h4M13 7l-2 7 5 3-1 5M9 13l-2 4H2"/><circle cx="14" cy="3.5" r="1.7"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',home:'<path d="M3 10 12 3l9 7v11h-7v-7h-4v7H3z"/>',next:'<path d="M3 12h18m-7-7 7 7-7 7"/>',leave:'<path d="M11 21H4V3h7M9 12h13m-5-5 5 5-5 5"/>'};function yn(i){return'<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+Gl[i]+"</svg>"}function Hl(){const i=([e,n,r,s])=>'<rect x="'+e+'" y="'+n+'" width="'+(r-e)+'" height="'+(s-n)+'" rx="1"/>',t=([e,n,r,s])=>'<path d="M'+e+" "+n+"L"+r+" "+s+'"/>';return`<svg viewBox="5 0 716 301" class="plan" role="img" aria-label="Sơ đồ đi từ A, sang trái một đoạn, đi lên giữa hai cụm bàn, rẽ phải tới B">
  <polygon points="${$r.map(e=>e.join(",")).join(" ")}" fill="#1c3034" stroke="#6b8986" stroke-width="2"/>
  <g fill="#101c21">${Ka.map(i).join("")}</g>
  <g fill="#496568">${[...ls,...Lc,...us.map(e=>[e-8,191,e+8,223]),...hs.map(e=>[e-8,22,e+8,67])].map(i).join("")}</g>
  <g stroke="#91a9a6" stroke-width="2">${[...Za,...ja].map(t).join("")}</g>
  <polyline stroke="#91f2d6" stroke-width="5.5" fill="none" stroke-linejoin="round" points="${Ol.map(e=>e.join(",")).join(" ")}"/>
  <g fill="#92f2da"><path d="M285 134l11.5-22 11 22zM454 69l22 12-22 12z"/><circle cx="689" cy="81" r="19"/></g>
  <circle cx="308" cy="255" r="19" fill="#ffc28a"/>
  <g font-size="24" fill="#0d1c20" text-anchor="middle" font-weight="800"><text x="308" y="263">A</text><text x="689" y="89">B</text></g>
  <circle id="map-player" r="6" cx="308" cy="240" fill="white" visibility="hidden"/>
 </svg>`}const Nc="after-hours.office.v1.";function Fc(i){try{return JSON.parse(localStorage.getItem(Nc+i)||"null")}catch{return null}}function Oc(i,t){try{localStorage.setItem(Nc+i,JSON.stringify(t))}catch{}}function Wl(i){const t=Fc("settings");return{sensitivity:typeof t?.sensitivity=="number"?Math.max(.1,Math.min(t.sensitivity,2.5)):1,volume:typeof t?.volume=="number"?Math.max(0,Math.min(t.volume,1)):.58,quality:["low","medium","high"].includes(t?.quality)?t.quality:i?"medium":"high",bob:typeof t?.bob=="boolean"?t.bob:!0}}const Bc=()=>Math.trunc(Math.max(0,Math.min(8,Number(Fc("best"))||0)));function Xl(i){i>Bc()&&Oc("best",Math.min(8,Math.floor(i)))}const Bt=i=>document.getElementById(i),on=(i,t,e,n=!1)=>`<button type="button" data-do="${i}" class="item ${n?"cta":""}">${yn(t)}<span>${e}</span>${n?"<kbd>ENTER "+yn("enter")+"</kbd>":""}</button>`,ql=`<button type="button" id="sound" data-do="sound" title="Bật hoặc tắt âm thanh" aria-label="Âm thanh">${yn("audio")}</button>`,vs=(i,t)=>`<button type="button" data-quality="${i}">${t}</button>`,Yl=`<div class="rules"><p><strong>Lượt đầu để ghi nhớ.</strong> Văn phòng hoàn toàn bình thường. Đi theo biển chỉ dẫn đến B. Lượt này không tính điểm.</p>
 <p><b class="seal a">A</b><span>Thấy điều bất thường? Quay lại sảnh, đi qua cổng <strong>A</strong>.</span></p>
 <p><b class="seal b">B</b><span>Mọi thứ vẫn như cũ? Đi hết hành lang, qua cổng <strong>B</strong>.</span></p>
 <p>Đúng <strong>8 lượt liên tiếp</strong> để thoát. Chọn sai, chuỗi trở về 0.</p></div>`;function $l(){document.body.insertAdjacentHTML("beforeend",`
 <div id="cover" aria-hidden="true"></div>
 <div id="shell" data-screen="main">
  <div id="hud" hidden>
   <div class="meter"><span id="score">00</span><i>/</i>08<div id="ticks">${"<b></b>".repeat(8)}</div></div>
   <div id="touch">
    <button type="button" id="mobile-pause" aria-label="Tạm dừng" data-do="pause">${yn("pause")}</button>
    <div id="joystick"><i></i></div>
    <button type="button" id="run" aria-label="Chạy">${yn("run")}</button>
   </div>
   <div id="notice" role="status"></div>
  </div>
  <section id="main" class="page">
   <div class="intro">
    <div class="time mono"><b></b><span>00:00:00</span><i></i><span>TẦNG ${Tn}</span></div>
    <h1><span>AFTER</span><span>HOURS</span></h1>
    <div class="subtitle">VĂN PHÒNG VÔ TẬN</div>
    <div class="choices">
     ${on("play","play","Bắt đầu",!0)}
     ${on("instructions","manual","Hướng dẫn")}
     ${on("settings","settings","Cài đặt")}
    </div>
   </div>
   <div class="tools">${ql}<button type="button" id="full" aria-label="Toàn màn hình" data-do="full" title="Toàn màn hình">${yn("full")}</button></div>
   <p class="phones">${yn("headset")} Nên đeo tai nghe khi chơi</p>
   <div class="personal"><span>KỶ LỤC</span><strong id="best">00</strong><i>/</i>08</div>
  </section>
  <section id="pause" class="page overlay" hidden>
   <div class="intro">
    <div class="time mono"><b></b> AFTER HOURS <i></i> <span id="run-info"></span></div>
    <h2>Tạm dừng</h2>
    <div class="choices">
     ${on("continue","play","Tiếp tục",!0)}
     ${on("restart","reset","Chơi lại")}
     ${on("instructions","manual","Hướng dẫn")}
     ${on("settings","settings","Cài đặt")}
     ${on("quit","home","Menu chính")}
    </div>
   </div>
  </section>
  <section id="win" class="page overlay" hidden>
   <div class="intro">
    <div class="time mono"><b></b> 06:00:00 <i></i> 08 / 08</div>
    <h2>Đã thoát</h2>
    <p>Nắng sớm đã lên. Ca đêm kết thúc.</p>
    <div class="choices">${on("restart","reset","Chơi lại",!0)}${on("quit","home","Menu chính")}</div>
   </div>
  </section>
  <div id="veil"></div>
  <div id="shade" hidden>
   <section class="sheet" id="instructions" role="dialog" aria-modal="true" aria-labelledby="manual-title" hidden>
    <h3 id="manual-title">Hướng dẫn</h3>
    <div class="how"><div>${Hl()}<div class="legend"><span><b>A</b>Sảnh vào</span><span><b>B</b>Cuối hành lang</span></div></div>${Yl}</div>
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
   <button type="button" class="dismiss" aria-label="Đóng" data-do="close">${yn("close")}</button>
  </div>
  <div id="problem" hidden role="alert"></div>
 </div>`),document.fullscreenEnabled||(Bt("full").hidden=!0),Kr()}function Kr(){Bt("best").textContent=String(Bc()).padStart(2,"0")}function bo(i){const t=Bt("sensitivity"),e=Bt("volume");t.value=String(i.sensitivity*100),e.value=String(Math.round(i.volume*100)),Bt("sens-value").textContent=i.sensitivity.toFixed(2)+"×",Bt("vol-value").textContent=e.value+"%";for(const n of[t,e])n.style.setProperty("--range",100*(+n.value-+n.min)/(+n.max-+n.min)+"%");Bt("bob").checked=i.bob,Bt("sound").innerHTML=yn(i.volume===0?"mute":"audio"),Bt("sound").setAttribute("aria-pressed",String(i.volume>0)),document.querySelectorAll("[data-quality]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.quality===i.quality)))}function Mo(i){for(const t of["main","pause","win","hud"])Bt(t).hidden=(i==="game"?"hud":i)!==t;Bt("shell").dataset.screen=i,Bt("cover").hidden=i!=="main",document.body.classList.toggle("playing",i==="game"),ea()}function Kl(i){Bt("shade").hidden=!i;for(const t of["settings","instructions"])Bt(t).hidden=i!==t;Bt("shade").className=i||"",i&&document.querySelector(".dismiss").focus({preventScroll:!0})}function br(i,t){Bt("score").textContent=String(i).padStart(2,"0"),Array.from(Bt("ticks").children).forEach((e,n)=>e.classList.toggle("done",n<i)),Bt("run-info").textContent=t?"LƯỢT GHI NHỚ":String(i).padStart(2,"0")+" / 08"}let zc=0;function ea(){clearTimeout(zc),Bt("notice").classList.remove("visible")}function Mr(i,t=3400){ea(),Bt("notice").textContent=i,Bt("notice").classList.add("visible"),zc=window.setTimeout(ea,t)}const Qa="181",jl=0,So=1,Zl=2,kc=1,Jl=2,Mn=3,Rn=0,De=1,un=2,An=0,Ni=1,yo=2,Eo=3,To=4,Ql=5,ai=100,t0=101,e0=102,n0=103,i0=104,r0=200,s0=201,a0=202,o0=203,na=204,ia=205,c0=206,l0=207,h0=208,u0=209,f0=210,d0=211,p0=212,m0=213,x0=214,ra=0,sa=1,aa=2,Bi=3,oa=4,ca=5,la=6,ha=7,Vc=0,g0=1,_0=2,Hn=0,v0=1,b0=2,M0=3,S0=4,y0=5,E0=6,T0=7,Gc=300,zi=301,ki=302,ua=303,fa=304,fs=306,is=1e3,En=1001,rs=1002,We=1003,A0=1004,Sr=1005,Pe=1006,bs=1007,Vn=1008,Cn=1009,Hc=1010,Wc=1011,cr=1012,to=1013,ui=1014,fn=1015,Hi=1016,eo=1017,no=1018,lr=1020,Xc=35902,qc=35899,Yc=1021,$c=1022,je=1023,hr=1026,ur=1027,ds=1028,io=1029,ro=1030,so=1031,ao=1033,jr=33776,Zr=33777,Jr=33778,Qr=33779,da=35840,pa=35841,ma=35842,xa=35843,ga=36196,_a=37492,va=37496,ba=37808,Ma=37809,Sa=37810,ya=37811,Ea=37812,Ta=37813,Aa=37814,wa=37815,Ra=37816,Ca=37817,Pa=37818,Da=37819,La=37820,Ia=37821,Ua=36492,Na=36494,Fa=36495,Oa=36283,Ba=36284,za=36285,ka=36286,w0=3200,R0=3201,C0=0,P0=1,zn="",$e="srgb",Vi="srgb-linear",ss="linear",ee="srgb",xi=7680,Ao=519,D0=512,L0=513,I0=514,Kc=515,U0=516,N0=517,F0=518,O0=519,wo=35044,B0=35048,Ro="300 es",dn=2e3,as=2001;function jc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function z0(){const i=os("canvas");return i.style.display="block",i}const Co={};function Po(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ut(...i){const t="THREE."+i.shift();console.warn(t,...i)}function de(...i){const t="THREE."+i.shift();console.error(t,...i)}function fr(...i){const t=i.join(" ");t in Co||(Co[t]=!0,Ut(...i))}function k0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}class Wi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Do=1234567;const sr=Math.PI/180,dr=180/Math.PI;function Xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function oo(i,t){return(i%t+t)%t}function V0(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function G0(i,t,e){return i!==t?(e-i)/(t-i):0}function ar(i,t,e){return(1-e)*i+e*t}function H0(i,t,e,n){return ar(i,t,1-Math.exp(-e*n))}function W0(i,t=1){return t-Math.abs(oo(i,t*2)-t)}function X0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Y0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $0(i,t){return i+Math.random()*(t-i)}function K0(i){return i*(.5-Math.random())}function j0(i){i!==void 0&&(Do=i);let t=Do+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Z0(i){return i*sr}function J0(i){return i*dr}function Q0(i){return(i&i-1)===0&&i!==0}function th(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nh(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),p=s((n-t)/2),x=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*h,o*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const sn={DEG2RAD:sr,RAD2DEG:dr,generateUUID:Xi,clamp:Wt,euclideanModulo:oo,mapLinear:V0,inverseLerp:G0,lerp:ar,damp:H0,pingpong:W0,smoothstep:X0,smootherstep:q0,randInt:Y0,randFloat:$0,randFloatSpread:K0,seededRandom:j0,degToRad:Z0,radToDeg:J0,isPowerOfTwo:Q0,ceilPowerOfTwo:th,floorPowerOfTwo:eh,setQuaternionFromProperEuler:nh,normalize:Re,denormalize:Li};class Kt{constructor(t=0,e=0){Kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ie{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],p=s[a+1],x=s[a+2],g=s[a+3];if(o<=0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o>=1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==f||c!==p||h!==x){let m=l*f+c*p+h*x+u*g;m<0&&(f=-f,p=-p,x=-x,g=-g,m=-m);let d=1-o;if(m<.9995){const M=Math.acos(m),y=Math.sin(M);d=Math.sin(d*M)/y,o=Math.sin(o*M)/y,l=l*d+f*o,c=c*d+p*o,h=h*d+x*o,u=u*d+g*o}else{l=l*d+f*o,c=c*d+p*o,h=h*d+x*o,u=u*d+g*o;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],f=s[a+1],p=s[a+2],x=s[a+3];return t[e]=o*x+h*u+l*p-c*f,t[e+1]=l*x+h*f+c*u-o*p,t[e+2]=c*x+h*p+o*f-l*u,t[e+3]=h*x-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),f=l(n/2),p=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ms.copy(this).projectOnVector(t),this.sub(Ms)}reflect(t){return this.sub(Ms.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ms=new U,Lo=new Ie;class Ft{constructor(t,e,n,r,s,a,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],g=r[0],m=r[3],d=r[6],M=r[1],y=r[4],A=r[7],R=r[2],E=r[5],w=r[8];return s[0]=a*g+o*M+l*R,s[3]=a*m+o*y+l*E,s[6]=a*d+o*A+l*w,s[1]=c*g+h*M+u*R,s[4]=c*m+h*y+u*E,s[7]=c*d+h*A+u*w,s[2]=f*g+p*M+x*R,s[5]=f*m+p*y+x*E,s[8]=f*d+p*A+x*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,p=c*s-a*l,x=e*u+n*f+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=u*g,t[1]=(r*c-h*n)*g,t[2]=(o*n-r*a)*g,t[3]=f*g,t[4]=(h*e-r*l)*g,t[5]=(r*s-o*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ss.makeScale(t,e)),this}rotate(t){return this.premultiply(Ss.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ss.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ss=new Ft,Io=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uo=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ih(){const i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ee&&(r.r=wn(r.r),r.g=wn(r.g),r.b=wn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?ss:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return fr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return fr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:t,whitePoint:n,transfer:ss,toXYZ:Io,fromXYZ:Uo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:Io,fromXYZ:Uo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const $t=ih();function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gi;class rh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gi===void 0&&(gi=os("canvas")),gi.width=t.width,gi.height=t.height;const r=gi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=gi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=os("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=wn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sh=0;class co{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ys(r[a].image)):s.push(ys(r[a]))}else s=ys(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function ys(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}let ah=0;const Es=new U;class Se extends Wi{constructor(t=Se.DEFAULT_IMAGE,e=Se.DEFAULT_MAPPING,n=En,r=En,s=Pe,a=Vn,o=je,l=Cn,c=Se.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Xi(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Es).x}get height(){return this.source.getSize(Es).y}get depth(){return this.source.getSize(Es).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case rs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case rs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Se.DEFAULT_IMAGE=null;Se.DEFAULT_MAPPING=Gc;Se.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,r=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,A=(p+1)/2,R=(d+1)/2,E=(h+f)/4,w=(u+g)/4,B=(x+m)/4;return y>A&&y>R?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=E/n,s=w/n):A>R?A<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),n=E/r,s=B/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=w/s,r=B/s),this.set(n,r,s,e),this}let M=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-g)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oh extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Se(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new co(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends oh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zc extends Se{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=We,this.minFilter=We,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ch extends Se{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=We,this.minFilter=We,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qe):Qe.fromBufferAttribute(s,a),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($i),Er.subVectors(this.max,$i),_i.subVectors(t.a,$i),vi.subVectors(t.b,$i),bi.subVectors(t.c,$i),Dn.subVectors(vi,_i),Ln.subVectors(bi,vi),Kn.subVectors(_i,bi);let e=[0,-Dn.z,Dn.y,0,-Ln.z,Ln.y,0,-Kn.z,Kn.y,Dn.z,0,-Dn.x,Ln.z,0,-Ln.x,Kn.z,0,-Kn.x,-Dn.y,Dn.x,0,-Ln.y,Ln.x,0,-Kn.y,Kn.x,0];return!Ts(e,_i,vi,bi,Er)||(e=[1,0,0,0,1,0,0,0,1],!Ts(e,_i,vi,bi,Er))?!1:(Tr.crossVectors(Dn,Ln),e=[Tr.x,Tr.y,Tr.z],Ts(e,_i,vi,bi,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const mn=[new U,new U,new U,new U,new U,new U,new U,new U],Qe=new U,yr=new pi,_i=new U,vi=new U,bi=new U,Dn=new U,Ln=new U,Kn=new U,$i=new U,Er=new U,Tr=new U,jn=new U;function Ts(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){jn.fromArray(i,s);const o=r.x*Math.abs(jn.x)+r.y*Math.abs(jn.y)+r.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const lh=new pi,Ki=new U,As=new U;class xr{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):lh.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ki.subVectors(t,this.center);const e=Ki.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ki,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(As.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ki.copy(t.center).add(As)),this.expandByPoint(Ki.copy(t.center).sub(As))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const xn=new U,ws=new U,Ar=new U,In=new U,Rs=new U,wr=new U,Cs=new U;class hh{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ws.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),In.copy(this.origin).sub(ws);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ar),o=In.dot(this.direction),l=-In.dot(Ar),c=In.lengthSq(),h=Math.abs(1-a*a);let u,f,p,x;if(h>0)if(u=a*l-o,f=a*o-l,x=s*h,u>=0)if(f>=-x)if(f<=x){const g=1/h;u*=g,f*=g,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ws).addScaledVector(Ar,f),p}intersectSphere(t,e){xn.subVectors(t.center,this.origin);const n=xn.dot(this.direction),r=xn.dot(xn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,n,r,s){Rs.subVectors(e,t),wr.subVectors(n,t),Cs.crossVectors(Rs,wr);let a=this.direction.dot(Cs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,t);const l=o*this.direction.dot(wr.crossVectors(In,wr));if(l<0)return null;const c=o*this.direction.dot(Rs.cross(In));if(c<0||l+c>a)return null;const h=-o*In.dot(Cs);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,r,s,a,o,l,c,h,u,f,p,x,g,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,f,p,x,g,m)}set(t,e,n,r,s,a,o,l,c,h,u,f,p,x,g,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Mi.setFromMatrixColumn(t,0).length(),s=1/Mi.setFromMatrixColumn(t,1).length(),a=1/Mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,p=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,x=c*h,g=c*u;e[0]=f+g*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,x=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=x*c-p,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+x,e[10]=f-g*u}else if(t.order==="XZY"){const f=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uh,t,fh)}lookAt(t,e,n){const r=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Un.crossVectors(n,Ve),Un.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Un.crossVectors(n,Ve)),Un.normalize(),Rr.crossVectors(Ve,Un),r[0]=Un.x,r[4]=Rr.x,r[8]=Ve.x,r[1]=Un.y,r[5]=Rr.y,r[9]=Ve.y,r[2]=Un.z,r[6]=Rr.z,r[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],g=n[6],m=n[10],d=n[14],M=n[3],y=n[7],A=n[11],R=n[15],E=r[0],w=r[4],B=r[8],S=r[12],v=r[1],D=r[5],O=r[9],L=r[13],N=r[2],k=r[6],W=r[10],j=r[14],G=r[3],et=r[7],nt=r[11],_t=r[15];return s[0]=a*E+o*v+l*N+c*G,s[4]=a*w+o*D+l*k+c*et,s[8]=a*B+o*O+l*W+c*nt,s[12]=a*S+o*L+l*j+c*_t,s[1]=h*E+u*v+f*N+p*G,s[5]=h*w+u*D+f*k+p*et,s[9]=h*B+u*O+f*W+p*nt,s[13]=h*S+u*L+f*j+p*_t,s[2]=x*E+g*v+m*N+d*G,s[6]=x*w+g*D+m*k+d*et,s[10]=x*B+g*O+m*W+d*nt,s[14]=x*S+g*L+m*j+d*_t,s[3]=M*E+y*v+A*N+R*G,s[7]=M*w+y*D+A*k+R*et,s[11]=M*B+y*O+A*W+R*nt,s[15]=M*S+y*L+A*j+R*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],x=t[3],g=t[7],m=t[11],d=t[15];return x*(+s*l*u-r*c*u-s*o*f+n*c*f+r*o*p-n*l*p)+g*(+e*l*p-e*c*f+s*a*f-r*a*p+r*c*h-s*l*h)+m*(+e*c*u-e*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+d*(-r*o*h-e*l*u+e*o*f+r*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],x=t[12],g=t[13],m=t[14],d=t[15],M=u*m*c-g*f*c+g*l*p-o*m*p-u*l*d+o*f*d,y=x*f*c-h*m*c-x*l*p+a*m*p+h*l*d-a*f*d,A=h*g*c-x*u*c+x*o*p-a*g*p-h*o*d+a*u*d,R=x*u*l-h*g*l-x*o*f+a*g*f+h*o*m-a*u*m,E=e*M+n*y+r*A+s*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=M*w,t[1]=(g*f*s-u*m*s-g*r*p+n*m*p+u*r*d-n*f*d)*w,t[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*d+n*l*d)*w,t[3]=(u*l*s-o*f*s-u*r*c+n*f*c+o*r*p-n*l*p)*w,t[4]=y*w,t[5]=(h*m*s-x*f*s+x*r*p-e*m*p-h*r*d+e*f*d)*w,t[6]=(x*l*s-a*m*s-x*r*c+e*m*c+a*r*d-e*l*d)*w,t[7]=(a*f*s-h*l*s+h*r*c-e*f*c-a*r*p+e*l*p)*w,t[8]=A*w,t[9]=(x*u*s-h*g*s-x*n*p+e*g*p+h*n*d-e*u*d)*w,t[10]=(a*g*s-x*o*s+x*n*c-e*g*c-a*n*d+e*o*d)*w,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*p-e*o*p)*w,t[12]=R*w,t[13]=(h*g*r-x*u*r+x*n*f-e*g*f-h*n*m+e*u*m)*w,t[14]=(x*o*r-a*g*r-x*n*l+e*g*l+a*n*m-e*o*m)*w,t[15]=(a*u*r-h*o*r+h*n*l-e*u*l-a*n*f+e*o*f)*w,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,p=s*h,x=s*u,g=a*h,m=a*u,d=o*u,M=l*c,y=l*h,A=l*u,R=n.x,E=n.y,w=n.z;return r[0]=(1-(g+d))*R,r[1]=(p+A)*R,r[2]=(x-y)*R,r[3]=0,r[4]=(p-A)*E,r[5]=(1-(f+d))*E,r[6]=(m+M)*E,r[7]=0,r[8]=(x+y)*w,r[9]=(m-M)*w,r[10]=(1-(f+g))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Mi.set(r[0],r[1],r[2]).length();const a=Mi.set(r[4],r[5],r[6]).length(),o=Mi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],tn.copy(this);const c=1/s,h=1/a,u=1/o;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,e.setFromRotationMatrix(tn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=dn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),p=(n+r)/(n-r);let x,g;if(l)x=s/(a-s),g=a*s/(a-s);else if(o===dn)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===as)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=dn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),p=-(n+r)/(n-r);let x,g;if(l)x=1/(a-s),g=a/(a-s);else if(o===dn)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===as)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mi=new U,tn=new re,uh=new U(0,0,0),fh=new U(1,1,1),Un=new U,Rr=new U,Ve=new U,No=new re,Fo=new Ie;class Ue{constructor(t=0,e=0,n=0,r=Ue.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return No.makeRotationFromQuaternion(t),this.setFromRotationMatrix(No,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fo.setFromEuler(this),this.setFromQuaternion(Fo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ue.DEFAULT_ORDER="XYZ";class Jc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let dh=0;const Oo=new U,Si=new Ie,gn=new re,Cr=new U,ji=new U,ph=new U,mh=new Ie,Bo=new U(1,0,0),zo=new U(0,1,0),ko=new U(0,0,1),Vo={type:"added"},xh={type:"removed"},yi={type:"childadded",child:null},Ps={type:"childremoved",child:null};class Oe extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new U,e=new Ue,n=new Ie,r=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new re},normalMatrix:{value:new Ft}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.multiply(Si),this}rotateOnWorldAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.premultiply(Si),this}rotateX(t){return this.rotateOnAxis(Bo,t)}rotateY(t){return this.rotateOnAxis(zo,t)}rotateZ(t){return this.rotateOnAxis(ko,t)}translateOnAxis(t,e){return Oo.copy(t).applyQuaternion(this.quaternion),this.position.add(Oo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bo,t)}translateY(t){return this.translateOnAxis(zo,t)}translateZ(t){return this.translateOnAxis(ko,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(ji,Cr,this.up):gn.lookAt(Cr,ji,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),Si.setFromRotationMatrix(gn),this.quaternion.premultiply(Si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vo),yi.child=t,this.dispatchEvent(yi),yi.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xh),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vo),yi.child=t,this.dispatchEvent(yi),yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,ph),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,mh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Oe.DEFAULT_UP=new U(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const en=new U,_n=new U,Ds=new U,vn=new U,Ei=new U,Ti=new U,Go=new U,Ls=new U,Is=new U,Us=new U,Ns=new fe,Fs=new fe,Os=new fe;class nn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),en.subVectors(t,e),r.cross(en);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){en.subVectors(r,e),_n.subVectors(n,e),Ds.subVectors(t,e);const a=en.dot(en),o=en.dot(_n),l=en.dot(Ds),c=_n.dot(_n),h=_n.dot(Ds),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,x=(a*h-o*l)*f;return s.set(1-p-x,x,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ns.setScalar(0),Fs.setScalar(0),Os.setScalar(0),Ns.fromBufferAttribute(t,e),Fs.fromBufferAttribute(t,n),Os.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ns,s.x),a.addScaledVector(Fs,s.y),a.addScaledVector(Os,s.z),a}static isFrontFacing(t,e,n,r){return en.subVectors(n,e),_n.subVectors(t,e),en.cross(_n).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),en.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Ei.subVectors(r,n),Ti.subVectors(s,n),Ls.subVectors(t,n);const l=Ei.dot(Ls),c=Ti.dot(Ls);if(l<=0&&c<=0)return e.copy(n);Is.subVectors(t,r);const h=Ei.dot(Is),u=Ti.dot(Is);if(h>=0&&u<=h)return e.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ei,a);Us.subVectors(t,s);const p=Ei.dot(Us),x=Ti.dot(Us);if(x>=0&&p<=x)return e.copy(s);const g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ti,o);const m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Go.subVectors(s,r),o=(u-h)/(u-h+(p-x)),e.copy(r).addScaledVector(Go,o);const d=1/(m+g+f);return a=g*d,o=f*d,e.copy(n).addScaledVector(Ei,a).addScaledVector(Ti,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Bs(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=$t.workingColorSpace){if(t=oo(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Bs(a,s,t+1/3),this.g=Bs(a,s,t),this.b=Bs(a,s,t-1/3)}return $t.colorSpaceToWorking(this,r),this}setStyle(t,e=$e){function n(s){s!==void 0&&parseFloat(s)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=Qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return $t.workingToColorSpace(Te.copy(this),t),Math.round(Wt(Te.r*255,0,255))*65536+Math.round(Wt(Te.g*255,0,255))*256+Math.round(Wt(Te.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Te.copy(this),e);const n=Te.r,r=Te.g,s=Te.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=$e){$t.workingToColorSpace(Te.copy(this),t);const e=Te.r,n=Te.g,r=Te.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Pr);const n=ar(Nn.h,Pr.h,e),r=ar(Nn.s,Pr.s,e),s=ar(Nn.l,Pr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Te=new jt;jt.NAMES=Qc;let gh=0;class ps extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Ni,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ao&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class lo extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new U,Dr=new Kt;let _h=0;class Xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_h++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wo,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),r=Re(r,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wo&&(t.usage=this.usage),t}}class tl extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class el extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let vh=0;const Ye=new re,zs=new Oe,Ai=new U,Ge=new pi,Zi=new pi,_e=new U;class Be extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jc(t)?el:tl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return zs.lookAt(t),zs.updateMatrix(),this.applyMatrix4(zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Ge.setFromBufferAttribute(s),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(_e.addVectors(Ge.min,Zi.min),Ge.expandByPoint(_e),_e.addVectors(Ge.max,Zi.max),Ge.expandByPoint(_e)):(Ge.expandByPoint(Zi.min),Ge.expandByPoint(Zi.max))}Ge.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)_e.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(_e));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_e.fromBufferAttribute(o,c),l&&(Ai.fromBufferAttribute(t,c),_e.add(Ai)),r=Math.max(r,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new U,l[B]=new U;const c=new U,h=new U,u=new U,f=new Kt,p=new Kt,x=new Kt,g=new U,m=new U;function d(B,S,v){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),f.fromBufferAttribute(s,B),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,v),h.sub(c),u.sub(c),p.sub(f),x.sub(f);const D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(D),o[B].add(g),o[S].add(g),o[v].add(g),l[B].add(m),l[S].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let B=0,S=M.length;B<S;++B){const v=M[B],D=v.start,O=v.count;for(let L=D,N=D+O;L<N;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new U,A=new U,R=new U,E=new U;function w(B){R.fromBufferAttribute(r,B),E.copy(R);const S=o[B];y.copy(S),y.sub(R.multiplyScalar(R.dot(S))).normalize(),A.crossVectors(E,S);const D=A.dot(l[B])<0?-1:1;a.setXYZW(B,y.x,y.y,y.z,D)}for(let B=0,S=M.length;B<S;++B){const v=M[B],D=v.start,O=v.count;for(let L=D,N=D+O;L<N;L+=3)w(t.getX(L+0)),w(t.getX(L+1)),w(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){const x=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new Xe(f,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ho=new re,Zn=new hh,Lr=new xr,Wo=new U,Ir=new U,Ur=new U,Nr=new U,ks=new U,Fr=new U,Xo=new U,Or=new U;class ye extends Oe{constructor(t=new Be,e=new lo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Fr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(ks.fromBufferAttribute(u,t),a?Fr.addScaledVector(ks,h):Fr.addScaledVector(ks.sub(e),h))}e.add(Fr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Zn.copy(t.ray).recast(t.near),!(Lr.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Lr,Wo)===null||Zn.origin.distanceToSquared(Wo)>(t.far-t.near)**2))&&(Ho.copy(s).invert(),Zn.copy(t.ray).applyMatrix4(Ho),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){const m=f[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let A=M,R=y;A<R;A+=3){const E=o.getX(A),w=o.getX(A+1),B=o.getX(A+2);r=Br(this,d,t,n,c,h,u,E,w,B),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){const M=o.getX(m),y=o.getX(m+1),A=o.getX(m+2);r=Br(this,a,t,n,c,h,u,M,y,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){const m=f[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let A=M,R=y;A<R;A+=3){const E=A,w=A+1,B=A+2;r=Br(this,d,t,n,c,h,u,E,w,B),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){const M=m,y=m+1,A=m+2;r=Br(this,a,t,n,c,h,u,M,y,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function bh(i,t,e,n,r,s,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Rn,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Or);return c<e.near||c>e.far?null:{distance:c,point:Or.clone(),object:i}}function Br(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Ir),i.getVertexPosition(l,Ur),i.getVertexPosition(c,Nr);const h=bh(i,t,e,n,Ir,Ur,Nr,Xo);if(h){const u=new U;nn.getBarycoord(Xo,Ir,Ur,Nr,u),r&&(h.uv=nn.getInterpolatedAttribute(r,o,l,c,u,new Kt)),s&&(h.uv1=nn.getInterpolatedAttribute(s,o,l,c,u,new Kt)),a&&(h.normal=nn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};nn.getNormal(Ir,Ur,Nr,f.normal),h.face=f,h.barycoord=u}return h}class Pn extends Be{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,p=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,r,a,2),x("x","z","y",1,-1,t,n,-e,r,a,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function x(g,m,d,M,y,A,R,E,w,B,S){const v=A/w,D=R/B,O=A/2,L=R/2,N=E/2,k=w+1,W=B+1;let j=0,G=0;const et=new U;for(let nt=0;nt<W;nt++){const _t=nt*D-L;for(let Dt=0;Dt<k;Dt++){const Zt=Dt*v-O;et[g]=Zt*M,et[m]=_t*y,et[d]=N,c.push(et.x,et.y,et.z),et[g]=0,et[m]=0,et[d]=E>0?1:-1,h.push(et.x,et.y,et.z),u.push(Dt/w),u.push(1-nt/B),j+=1}}for(let nt=0;nt<B;nt++)for(let _t=0;_t<w;_t++){const Dt=f+_t+k*nt,Zt=f+_t+k*(nt+1),Jt=f+(_t+1)+k*(nt+1),Xt=f+(_t+1)+k*nt;l.push(Dt,Zt,Xt),l.push(Zt,Jt,Xt),G+=6}o.addGroup(p,G,S),p+=G,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ce(i){const t={};for(let e=0;e<i.length;e++){const n=Gi(i[e]);for(const r in n)t[r]=n[r]}return t}function Mh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Sh={clone:Gi,merge:Ce};var yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yh,this.fragmentShader=Eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Mh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class il extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new U,qo=new Kt,Yo=new Kt;class Ke extends il{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,qo,Yo),e.subVectors(Yo,qo)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const wi=-90,Ri=1;class Th extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ke(wi,Ri,t,e);r.layers=this.layers,this.add(r);const s=new Ke(wi,Ri,t,e);s.layers=this.layers,this.add(s);const a=new Ke(wi,Ri,t,e);a.layers=this.layers,this.add(a);const o=new Ke(wi,Ri,t,e);o.layers=this.layers,this.add(o);const l=new Ke(wi,Ri,t,e);l.layers=this.layers,this.add(l);const c=new Ke(wi,Ri,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===as)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class rl extends Se{constructor(t=[],e=zi,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ah extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new rl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pn(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:An});s.uniforms.tEquirect.value=e;const a=new ye(r,s),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=Pe),new Th(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class rn extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wh={type:"move"};class Vs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Va extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ue,this.environmentIntensity=1,this.environmentRotation=new Ue,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class pr extends Se{constructor(t=null,e=1,n=1,r,s,a,o,l,c=We,h=We,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $o extends Xe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ci=new re,Ko=new re,zr=[],jo=new pi,Rh=new re,Ji=new ye,Qi=new xr;class sl extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Rh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ci),jo.copy(t.boundingBox).applyMatrix4(Ci),this.boundingBox.union(jo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ci),Qi.copy(t.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(Qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qi.copy(this.boundingSphere),Qi.applyMatrix4(n),t.ray.intersectsSphere(Qi)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ci),Ko.multiplyMatrices(n,Ci),Ji.matrixWorld=Ko,Ji.raycast(t,zr);for(let a=0,o=zr.length;a<o;a++){const l=zr[a];l.instanceId=s,l.object=this,e.push(l)}zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(r*this.count),r,this.count,ds,fn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gs=new U,Ch=new U,Ph=new Ft;class ii{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Gs.subVectors(n,e).cross(Ch.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ph.getNormalMatrix(t),r=this.coplanarPoint(Gs).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new xr,Dh=new Kt(.5,.5),kr=new U;class al{constructor(t=new ii,e=new ii,n=new ii,r=new ii,s=new ii,a=new ii){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],p=s[7],x=s[8],g=s[9],m=s[10],d=s[11],M=s[12],y=s[13],A=s[14],R=s[15];if(r[0].setComponents(c-a,p-h,d-x,R-M).normalize(),r[1].setComponents(c+a,p+h,d+x,R+M).normalize(),r[2].setComponents(c+o,p+u,d+g,R+y).normalize(),r[3].setComponents(c-o,p-u,d-g,R-y).normalize(),n)r[4].setComponents(l,f,m,A).normalize(),r[5].setComponents(c-l,p-f,d-m,R-A).normalize();else if(r[4].setComponents(c-l,p-f,d-m,R-A).normalize(),e===dn)r[5].setComponents(c+l,p+f,d+m,R+A).normalize();else if(e===as)r[5].setComponents(l,f,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);const e=Dh.distanceTo(t.center);return Jn.radius=.7071067811865476+e,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(kr.x=r.normal.x>0?t.max.x:t.min.x,kr.y=r.normal.y>0?t.max.y:t.min.y,kr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lh extends Se{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ol extends Se{constructor(t,e,n=ui,r,s,a,o=We,l=We,c,h=hr,u=1){if(h!==hr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cl extends Se{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oi extends Be{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],p=[];let x=0;const g=[],m=n/2;let d=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(p,2));function M(){const A=new U,R=new U;let E=0;const w=(e-t)/n;for(let B=0;B<=s;B++){const S=[],v=B/s,D=v*(e-t)+t;for(let O=0;O<=r;O++){const L=O/r,N=L*l+o,k=Math.sin(N),W=Math.cos(N);R.x=D*k,R.y=-v*n+m,R.z=D*W,u.push(R.x,R.y,R.z),A.set(k,w,W).normalize(),f.push(A.x,A.y,A.z),p.push(L,1-v),S.push(x++)}g.push(S)}for(let B=0;B<r;B++)for(let S=0;S<s;S++){const v=g[S][B],D=g[S+1][B],O=g[S+1][B+1],L=g[S][B+1];(t>0||S!==0)&&(h.push(v,D,L),E+=3),(e>0||S!==s-1)&&(h.push(D,O,L),E+=3)}c.addGroup(d,E,0),d+=E}function y(A){const R=x,E=new Kt,w=new U;let B=0;const S=A===!0?t:e,v=A===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),x++;const D=x;for(let O=0;O<=r;O++){const N=O/r*l+o,k=Math.cos(N),W=Math.sin(N);w.x=S*W,w.y=m*v,w.z=S*k,u.push(w.x,w.y,w.z),f.push(0,v,0),E.x=k*.5+.5,E.y=W*.5*v+.5,p.push(E.x,E.y),x++}for(let O=0;O<r;O++){const L=R+O,N=D+O;A===!0?h.push(N,N+1,L):h.push(N+1,N,L),B+=3}c.addGroup(d,B,A===!0?1:2),d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qn extends Be{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,f=e/l,p=[],x=[],g=[],m=[];for(let d=0;d<h;d++){const M=d*f-a;for(let y=0;y<c;y++){const A=y*u-s;x.push(A,-M,0),g.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){const y=M+c*d,A=M+c*(d+1),R=M+1+c*(d+1),E=M+1+c*d;p.push(y,A,E),p.push(A,R,E)}this.setIndex(p),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(g,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.widthSegments,t.heightSegments)}}class fi extends Be{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new U,f=new U,p=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){const M=[],y=d/n;let A=0;d===0&&a===0?A=.5/e:d===n&&l===Math.PI&&(A=-.5/e);for(let R=0;R<=e;R++){const E=R/e;u.x=-t*Math.cos(r+E*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(r+E*s)*Math.sin(a+y*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(E+A,1-y),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const y=h[d][M+1],A=h[d][M],R=h[d+1][M],E=h[d+1][M+1];(d!==0||a>0)&&p.push(y,A,E),(d!==n-1||l<Math.PI)&&p.push(A,R,E)}this.setIndex(p),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(g,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mr extends Be{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],h=new U,u=new U,f=new U;for(let p=0;p<=n;p++)for(let x=0;x<=r;x++){const g=x/r*s,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=r;x++){const g=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,d=(r+1)*(p-1)+x,M=(r+1)*p+x;a.push(g,m,M),a.push(m,d,M)}this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ih extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Uh extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ll extends il{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Nh extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Zo(i,t,e,n){const r=Fh(n);switch(e){case Yc:return i*t;case ds:return i*t/r.components*r.byteLength;case io:return i*t/r.components*r.byteLength;case ro:return i*t*2/r.components*r.byteLength;case so:return i*t*2/r.components*r.byteLength;case $c:return i*t*3/r.components*r.byteLength;case je:return i*t*4/r.components*r.byteLength;case ao:return i*t*4/r.components*r.byteLength;case jr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:case xa:return Math.max(i,16)*Math.max(t,8)/4;case da:case ma:return Math.max(i,8)*Math.max(t,8)/2;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ua:case Na:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fh(i){switch(i){case Cn:case Hc:return{byteLength:1,components:1};case cr:case Wc:case Hi:return{byteLength:2,components:1};case eo:case no:return{byteLength:2,components:4};case ui:case to:case fn:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qa}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qa);function hl(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Oh(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){const x=u[f],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){const g=u[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zh=`#ifdef USE_ALPHAHASH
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
#endif`,kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wh=`#ifdef USE_AOMAP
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
#endif`,Xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qh=`#ifdef USE_BATCHING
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
#endif`,Yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$h=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zh=`#ifdef USE_IRIDESCENCE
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
#endif`,Jh=`#ifdef USE_BUMPMAP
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
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ou=`#define PI 3.141592653589793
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
} // validated`,cu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lu=`vec3 transformedNormal = objectNormal;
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
#endif`,hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,du=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",mu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xu=`#ifdef USE_ENVMAP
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
#endif`,gu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_u=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Su=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tu=`#ifdef USE_GRADIENTMAP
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
}`,Au=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cu=`uniform bool receiveShadow;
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
#endif`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Du=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nu=`PhysicalMaterial material;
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
#endif`,Fu=`uniform sampler2D dfgLUT;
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
}`,Ou=`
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
#endif`,Bu=`#if defined( RE_IndirectDiffuse )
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
#endif`,zu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ku=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yu=`#if defined( USE_POINTS_UV )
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
#endif`,$u=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ku=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ju=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ju=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qu=`#ifdef USE_MORPHTARGETS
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
#endif`,tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,of=`#ifdef USE_NORMALMAP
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
#endif`,cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,df=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_f=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yf=`float getShadowMask() {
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
}`,Ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tf=`#ifdef USE_SKINNING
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
#endif`,Af=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lf=`#ifdef USE_TRANSMISSION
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
#endif`,If=`#ifdef USE_TRANSMISSION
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zf=`uniform sampler2D t2D;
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`#include <common>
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
}`,Xf=`#if DEPTH_PACKING == 3200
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
}`,qf=`#define DISTANCE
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
}`,Yf=`#define DISTANCE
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,Jf=`#include <common>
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
}`,Qf=`uniform vec3 diffuse;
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
}`,td=`#define LAMBERT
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
}`,ed=`#define LAMBERT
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
}`,nd=`#define MATCAP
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
}`,id=`#define MATCAP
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
}`,rd=`#define NORMAL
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
}`,sd=`#define NORMAL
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
}`,ad=`#define PHONG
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
}`,od=`#define PHONG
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
}`,cd=`#define STANDARD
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
}`,ld=`#define STANDARD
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
}`,hd=`#define TOON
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
}`,ud=`#define TOON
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
}`,fd=`uniform float size;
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
}`,dd=`uniform vec3 diffuse;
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
}`,pd=`#include <common>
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
}`,md=`uniform vec3 color;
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
}`,xd=`uniform float rotation;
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
}`,gd=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Bh,alphahash_pars_fragment:zh,alphamap_fragment:kh,alphamap_pars_fragment:Vh,alphatest_fragment:Gh,alphatest_pars_fragment:Hh,aomap_fragment:Wh,aomap_pars_fragment:Xh,batching_pars_vertex:qh,batching_vertex:Yh,begin_vertex:$h,beginnormal_vertex:Kh,bsdfs:jh,iridescence_fragment:Zh,bumpmap_pars_fragment:Jh,clipping_planes_fragment:Qh,clipping_planes_pars_fragment:tu,clipping_planes_pars_vertex:eu,clipping_planes_vertex:nu,color_fragment:iu,color_pars_fragment:ru,color_pars_vertex:su,color_vertex:au,common:ou,cube_uv_reflection_fragment:cu,defaultnormal_vertex:lu,displacementmap_pars_vertex:hu,displacementmap_vertex:uu,emissivemap_fragment:fu,emissivemap_pars_fragment:du,colorspace_fragment:pu,colorspace_pars_fragment:mu,envmap_fragment:xu,envmap_common_pars_fragment:gu,envmap_pars_fragment:_u,envmap_pars_vertex:vu,envmap_physical_pars_fragment:Pu,envmap_vertex:bu,fog_vertex:Mu,fog_pars_vertex:Su,fog_fragment:yu,fog_pars_fragment:Eu,gradientmap_pars_fragment:Tu,lightmap_pars_fragment:Au,lights_lambert_fragment:wu,lights_lambert_pars_fragment:Ru,lights_pars_begin:Cu,lights_toon_fragment:Du,lights_toon_pars_fragment:Lu,lights_phong_fragment:Iu,lights_phong_pars_fragment:Uu,lights_physical_fragment:Nu,lights_physical_pars_fragment:Fu,lights_fragment_begin:Ou,lights_fragment_maps:Bu,lights_fragment_end:zu,logdepthbuf_fragment:ku,logdepthbuf_pars_fragment:Vu,logdepthbuf_pars_vertex:Gu,logdepthbuf_vertex:Hu,map_fragment:Wu,map_pars_fragment:Xu,map_particle_fragment:qu,map_particle_pars_fragment:Yu,metalnessmap_fragment:$u,metalnessmap_pars_fragment:Ku,morphinstance_vertex:ju,morphcolor_vertex:Zu,morphnormal_vertex:Ju,morphtarget_pars_vertex:Qu,morphtarget_vertex:tf,normal_fragment_begin:ef,normal_fragment_maps:nf,normal_pars_fragment:rf,normal_pars_vertex:sf,normal_vertex:af,normalmap_pars_fragment:of,clearcoat_normal_fragment_begin:cf,clearcoat_normal_fragment_maps:lf,clearcoat_pars_fragment:hf,iridescence_pars_fragment:uf,opaque_fragment:ff,packing:df,premultiplied_alpha_fragment:pf,project_vertex:mf,dithering_fragment:xf,dithering_pars_fragment:gf,roughnessmap_fragment:_f,roughnessmap_pars_fragment:vf,shadowmap_pars_fragment:bf,shadowmap_pars_vertex:Mf,shadowmap_vertex:Sf,shadowmask_pars_fragment:yf,skinbase_vertex:Ef,skinning_pars_vertex:Tf,skinning_vertex:Af,skinnormal_vertex:wf,specularmap_fragment:Rf,specularmap_pars_fragment:Cf,tonemapping_fragment:Pf,tonemapping_pars_fragment:Df,transmission_fragment:Lf,transmission_pars_fragment:If,uv_pars_fragment:Uf,uv_pars_vertex:Nf,uv_vertex:Ff,worldpos_vertex:Of,background_vert:Bf,background_frag:zf,backgroundCube_vert:kf,backgroundCube_frag:Vf,cube_vert:Gf,cube_frag:Hf,depth_vert:Wf,depth_frag:Xf,distanceRGBA_vert:qf,distanceRGBA_frag:Yf,equirect_vert:$f,equirect_frag:Kf,linedashed_vert:jf,linedashed_frag:Zf,meshbasic_vert:Jf,meshbasic_frag:Qf,meshlambert_vert:td,meshlambert_frag:ed,meshmatcap_vert:nd,meshmatcap_frag:id,meshnormal_vert:rd,meshnormal_frag:sd,meshphong_vert:ad,meshphong_frag:od,meshphysical_vert:cd,meshphysical_frag:ld,meshtoon_vert:hd,meshtoon_frag:ud,points_vert:fd,points_frag:dd,shadow_vert:pd,shadow_frag:md,sprite_vert:xd,sprite_frag:gd},ct={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},hn={basic:{uniforms:Ce([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ce([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ce([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ce([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ce([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ce([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ce([ct.points,ct.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ce([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ce([ct.common,ct.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ce([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ce([ct.sprite,ct.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Ce([ct.common,ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Ce([ct.lights,ct.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};hn.physical={uniforms:Ce([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const Vr={r:0,b:0,g:0},Qn=new Ue,_d=new re;function vd(i,t,e,n,r,s,a){const o=new jt(0);let l=s===!0?0:1,c,h,u=null,f=0,p=null;function x(y){let A=y.isScene===!0?y.background:null;return A&&A.isTexture&&(A=(y.backgroundBlurriness>0?e:t).get(A)),A}function g(y){let A=!1;const R=x(y);R===null?d(o,l):R&&R.isColor&&(d(R,1),A=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,A){const R=x(A);R&&(R.isCubeTexture||R.mapping===fs)?(h===void 0&&(h=new ye(new Pn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Gi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Qn.copy(A.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_d.makeRotationFromEuler(Qn)),h.material.toneMapped=$t.getTransfer(R.colorSpace)!==ee,(u!==R||f!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ye(new qn(2,2),new Le({name:"BackgroundMaterial",uniforms:Gi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=$t.getTransfer(R.colorSpace)!==ee,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,A){y.getRGB(Vr,nl(i)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,A,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,A=1){o.set(y),l=A,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:g,addToRenderList:m,dispose:M}}function bd(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(v,D,O,L,N){let k=!1;const W=u(L,O,D);s!==W&&(s=W,c(s.object)),k=p(v,L,O,N),k&&x(v,L,O,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,A(v,D,O,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,D,O){const L=O.wireframe===!0;let N=n[v.id];N===void 0&&(N={},n[v.id]=N);let k=N[D.id];k===void 0&&(k={},N[D.id]=k);let W=k[L];return W===void 0&&(W=f(l()),k[L]=W),W}function f(v){const D=[],O=[],L=[];for(let N=0;N<e;N++)D[N]=0,O[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:L,object:v,attributes:{},index:null}}function p(v,D,O,L){const N=s.attributes,k=D.attributes;let W=0;const j=O.getAttributes();for(const G in j)if(j[G].location>=0){const nt=N[G];let _t=k[G];if(_t===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(_t=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(_t=v.instanceColor)),nt===void 0||nt.attribute!==_t||_t&&nt.data!==_t.data)return!0;W++}return s.attributesNum!==W||s.index!==L}function x(v,D,O,L){const N={},k=D.attributes;let W=0;const j=O.getAttributes();for(const G in j)if(j[G].location>=0){let nt=k[G];nt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor));const _t={};_t.attribute=nt,nt&&nt.data&&(_t.data=nt.data),N[G]=_t,W++}s.attributes=N,s.attributesNum=W,s.index=L}function g(){const v=s.newAttributes;for(let D=0,O=v.length;D<O;D++)v[D]=0}function m(v){d(v,0)}function d(v,D){const O=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;O[v]=1,L[v]===0&&(i.enableVertexAttribArray(v),L[v]=1),N[v]!==D&&(i.vertexAttribDivisor(v,D),N[v]=D)}function M(){const v=s.newAttributes,D=s.enabledAttributes;for(let O=0,L=D.length;O<L;O++)D[O]!==v[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function y(v,D,O,L,N,k,W){W===!0?i.vertexAttribIPointer(v,D,O,N,k):i.vertexAttribPointer(v,D,O,L,N,k)}function A(v,D,O,L){g();const N=L.attributes,k=O.getAttributes(),W=D.defaultAttributeValues;for(const j in k){const G=k[j];if(G.location>=0){let et=N[j];if(et===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(et=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(et=v.instanceColor)),et!==void 0){const nt=et.normalized,_t=et.itemSize,Dt=t.get(et);if(Dt===void 0)continue;const Zt=Dt.buffer,Jt=Dt.type,Xt=Dt.bytesPerElement,Y=Jt===i.INT||Jt===i.UNSIGNED_INT||et.gpuType===to;if(et.isInterleavedBufferAttribute){const J=et.data,pt=J.stride,Nt=et.offset;if(J.isInstancedInterleavedBuffer){for(let Mt=0;Mt<G.locationSize;Mt++)d(G.location+Mt,J.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)m(G.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Mt=0;Mt<G.locationSize;Mt++)y(G.location+Mt,_t/G.locationSize,Jt,nt,pt*Xt,(Nt+_t/G.locationSize*Mt)*Xt,Y)}else{if(et.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)d(G.location+J,et.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let J=0;J<G.locationSize;J++)m(G.location+J);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let J=0;J<G.locationSize;J++)y(G.location+J,_t/G.locationSize,Jt,nt,_t*Xt,_t/G.locationSize*J*Xt,Y)}}else if(W!==void 0){const nt=W[j];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(G.location,nt);break;case 3:i.vertexAttrib3fv(G.location,nt);break;case 4:i.vertexAttrib4fv(G.location,nt);break;default:i.vertexAttrib1fv(G.location,nt)}}}}M()}function R(){B();for(const v in n){const D=n[v];for(const O in D){const L=D[O];for(const N in L)h(L[N].object),delete L[N];delete D[O]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;const D=n[v.id];for(const O in D){const L=D[O];for(const N in L)h(L[N].object),delete L[N];delete D[O]}delete n[v.id]}function w(v){for(const D in n){const O=n[D];if(O[v.id]===void 0)continue;const L=O[v.id];for(const N in L)h(L[N].object),delete L[N];delete O[v.id]}}function B(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Md(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Sd(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==je&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const B=w===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Cn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==fn&&!B)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:A,vertexTextures:R,maxSamples:E}}function yd(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new ii,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||x===null||x.length===0||s&&!m)s?h(null):c();else{const M=s?0:n,y=M*4;let A=d.clippingState||null;l.value=A,A=h(x,f,y,p);for(let R=0;R!==y;++R)A[R]=e[R];d.clippingState=A,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,x!==!0||m===null){const d=p+g*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,A=p;y!==g;++y,A+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ed(i){let t=new WeakMap;function e(a,o){return o===ua?a.mapping=zi:o===fa&&(a.mapping=ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ua||o===fa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ah(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Gn=4,Jo=[.125,.215,.35,.446,.526,.582],oi=20,Td=256,tr=new ll,Qo=new jt;let Hs=null,Ws=0,Xs=0,qs=!1;const Ad=new U;class tc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=Ad}=s;Hs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),Xs=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hs,Ws,Xs),this._renderer.xr.enabled=qs,t.scissorTest=!1,Pi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zi||t.mapping===ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),Xs=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:Hi,format:je,colorSpace:Vi,depthBuffer:!1},r=ec(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ec(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=wd(s)),this._blurMaterial=Cd(s,t,e),this._ggxMaterial=Rd(s,t,e)}return r}_compileMaterial(t){const e=new ye(new Be,t);this._renderer.compile(e,tr)}_sceneToCubeUV(t,e,n,r,s){const l=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Qo),u.toneMapping=Hn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ye(new Pn,new lo({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,m=g.material;let d=!1;const M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,d=!0):(m.color.copy(Qo),d=!0);for(let y=0;y<6;y++){const A=y%3;A===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):A===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const R=this._cubeSize;Pi(r,A*R,y>2?R:0,R,R),u.setRenderTarget(r),d&&u.render(g,l),u.render(t,l)}u.toneMapping=p,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===zi||t.mapping===ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Pi(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,tr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=.05+c*.95,p=u*f,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-Gn?n-x+Gn:0),d=4*(this._cubeSize-g);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,Pi(s,m,d,3*g,2*g),r.setRenderTarget(s),r.render(o,tr),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=x-n,Pi(t,m,d,3*g,2*g),r.setRenderTarget(t),r.render(o,tr)}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&de("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[r];u.material=c;const f=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*oi-1),g=s/x,m=isFinite(s)?1+Math.floor(h*g):oi;m>oi&&Ut(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);const d=[];let M=0;for(let w=0;w<oi;++w){const B=w/g,S=Math.exp(-B*B/2);d.push(S),w===0?M+=S:w<m&&(M+=2*S)}for(let w=0;w<d.length;w++)d[w]=d[w]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-n;const A=this._sizeLods[r],R=3*A*(r>y-Gn?r-y+Gn:0),E=4*(this._cubeSize-A);Pi(e,R,E,3*A,2*A),l.setRenderTarget(e),l.render(u,tr)}}function wd(i){const t=[],e=[],n=[];let r=i;const s=i-Gn+1+Jo.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Gn?l=Jo[a-i+Gn-1]:a===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,d=1,M=new Float32Array(g*x*p),y=new Float32Array(m*x*p),A=new Float32Array(d*x*p);for(let E=0;E<p;E++){const w=E%3*2/3-1,B=E>2?0:-1,S=[w,B,0,w+2/3,B,0,w+2/3,B+1,0,w,B,0,w+2/3,B+1,0,w,B+1,0];M.set(S,g*x*E),y.set(f,m*x*E);const v=[E,E,E,E,E,E];A.set(v,d*x*E)}const R=new Be;R.setAttribute("position",new Xe(M,g)),R.setAttribute("uv",new Xe(y,m)),R.setAttribute("faceIndex",new Xe(A,d)),n.push(new ye(R,null)),r>Gn&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function ec(i,t,e){const n=new pn(i,t,e);return n.texture.mapping=fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pi(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Rd(i,t,e){return new Le({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Td,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ms(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Cd(i,t,e){const n=new Float32Array(oi),r=new U(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ms(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function nc(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ms(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function ic(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ms(),fragmentShader:`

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
	`}function Pd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ua||l===fa,h=l===zi||l===ki;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new tc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&r(p)?(e===null&&(e=new tc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Dd(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&fr("WebGLRenderer: "+n+" extension not supported."),r}}}function Ld(i,t,e,n){const r={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(t.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,x=u.attributes.position;let g=0;if(p!==null){const M=p.array;g=p.version;for(let y=0,A=M.length;y<A;y+=3){const R=M[y+0],E=M[y+1],w=M[y+2];f.push(R,E,E,w,w,R)}}else if(x!==void 0){const M=x.array;g=x.version;for(let y=0,A=M.length/3-1;y<A;y+=3){const R=y+0,E=y+1,w=y+2;f.push(R,E,E,w,w,R)}}else return;const m=new(jc(f)?el:tl)(f,1);m.version=g;const d=s.get(u);d&&t.remove(d),s.set(u,m)}function h(u){const f=s.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Id(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*a),e.update(p,n,1)}function c(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,f*a,x),e.update(p,n,x))}function h(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,n,1)}function u(f,p,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,g,0,x);let d=0;for(let M=0;M<x;M++)d+=p[M]*g[M];e.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ud(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:de("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Nd(i,t,e){const n=new WeakMap,r=new fe;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let S=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let A=o.attributes.position.count*y,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*R*4*u),w=new Zc(E,A,R,u);w.type=fn,w.needsUpdate=!0;const B=y*4;for(let v=0;v<u;v++){const D=m[v],O=d[v],L=M[v],N=A*R*4*v;for(let k=0;k<D.count;k++){const W=k*B;p===!0&&(r.fromBufferAttribute(D,k),E[N+W+0]=r.x,E[N+W+1]=r.y,E[N+W+2]=r.z,E[N+W+3]=0),x===!0&&(r.fromBufferAttribute(O,k),E[N+W+4]=r.x,E[N+W+5]=r.y,E[N+W+6]=r.z,E[N+W+7]=0),g===!0&&(r.fromBufferAttribute(L,k),E[N+W+8]=r.x,E[N+W+9]=r.y,E[N+W+10]=r.z,E[N+W+11]=L.itemSize===4?r.w:1)}}f={count:u,texture:w,size:new Kt(A,R)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Fd(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const ul=new Se,rc=new ol(1,1),fl=new Zc,dl=new ch,pl=new rl,sc=[],ac=[],oc=new Float32Array(16),cc=new Float32Array(9),lc=new Float32Array(4);function qi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=sc[r];if(s===void 0&&(s=new Float32Array(r),sc[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xs(i,t){let e=ac[t];e===void 0&&(e=new Int32Array(t),ac[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Od(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function zd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function kd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function Vd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(xe(e,n))return;lc.set(n),i.uniformMatrix2fv(this.addr,!1,lc),ge(e,n)}}function Gd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(xe(e,n))return;cc.set(n),i.uniformMatrix3fv(this.addr,!1,cc),ge(e,n)}}function Hd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(xe(e,n))return;oc.set(n),i.uniformMatrix4fv(this.addr,!1,oc),ge(e,n)}}function Wd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function qd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function Yd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function $d(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function jd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function Zd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function Jd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(rc.compareFunction=Kc,s=rc):s=ul,e.setTexture2D(t||s,r)}function Qd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||dl,r)}function tp(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||pl,r)}function ep(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||fl,r)}function np(i){switch(i){case 5126:return Od;case 35664:return Bd;case 35665:return zd;case 35666:return kd;case 35674:return Vd;case 35675:return Gd;case 35676:return Hd;case 5124:case 35670:return Wd;case 35667:case 35671:return Xd;case 35668:case 35672:return qd;case 35669:case 35673:return Yd;case 5125:return $d;case 36294:return Kd;case 36295:return jd;case 36296:return Zd;case 35678:case 36198:case 36298:case 36306:case 35682:return Jd;case 35679:case 36299:case 36307:return Qd;case 35680:case 36300:case 36308:case 36293:return tp;case 36289:case 36303:case 36311:case 36292:return ep}}function ip(i,t){i.uniform1fv(this.addr,t)}function rp(i,t){const e=qi(t,this.size,2);i.uniform2fv(this.addr,e)}function sp(i,t){const e=qi(t,this.size,3);i.uniform3fv(this.addr,e)}function ap(i,t){const e=qi(t,this.size,4);i.uniform4fv(this.addr,e)}function op(i,t){const e=qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cp(i,t){const e=qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lp(i,t){const e=qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hp(i,t){i.uniform1iv(this.addr,t)}function up(i,t){i.uniform2iv(this.addr,t)}function fp(i,t){i.uniform3iv(this.addr,t)}function dp(i,t){i.uniform4iv(this.addr,t)}function pp(i,t){i.uniform1uiv(this.addr,t)}function mp(i,t){i.uniform2uiv(this.addr,t)}function xp(i,t){i.uniform3uiv(this.addr,t)}function gp(i,t){i.uniform4uiv(this.addr,t)}function _p(i,t,e){const n=this.cache,r=t.length,s=xs(e,r);xe(n,s)||(i.uniform1iv(this.addr,s),ge(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||ul,s[a])}function vp(i,t,e){const n=this.cache,r=t.length,s=xs(e,r);xe(n,s)||(i.uniform1iv(this.addr,s),ge(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||dl,s[a])}function bp(i,t,e){const n=this.cache,r=t.length,s=xs(e,r);xe(n,s)||(i.uniform1iv(this.addr,s),ge(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||pl,s[a])}function Mp(i,t,e){const n=this.cache,r=t.length,s=xs(e,r);xe(n,s)||(i.uniform1iv(this.addr,s),ge(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||fl,s[a])}function Sp(i){switch(i){case 5126:return ip;case 35664:return rp;case 35665:return sp;case 35666:return ap;case 35674:return op;case 35675:return cp;case 35676:return lp;case 5124:case 35670:return hp;case 35667:case 35671:return up;case 35668:case 35672:return fp;case 35669:case 35673:return dp;case 5125:return pp;case 36294:return mp;case 36295:return xp;case 36296:return gp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return vp;case 35680:case 36300:case 36308:case 36293:return bp;case 36289:case 36303:case 36311:case 36292:return Mp}}class yp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=np(e.type)}}class Ep{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sp(e.type)}}class Tp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Ys=/(\w+)(\])?(\[|\.)?/g;function hc(i,t){i.seq.push(t),i.map[t.id]=t}function Ap(i,t,e){const n=i.name,r=n.length;for(Ys.lastIndex=0;;){const s=Ys.exec(n),a=Ys.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){hc(e,c===void 0?new yp(o,i,t):new Ep(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Tp(o),hc(e,u)),e=u}}}class ts{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Ap(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function uc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const wp=37297;let Rp=0;function Cp(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const fc=new Ft;function Pp(i){$t._getMatrix(fc,$t.workingColorSpace,i);const t=`mat3( ${fc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case ss:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Cp(i.getShaderSource(t),o)}else return s}function Dp(i,t){const e=Pp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lp(i,t){let e;switch(t){case v0:e="Linear";break;case b0:e="Reinhard";break;case M0:e="Cineon";break;case S0:e="ACESFilmic";break;case E0:e="AgX";break;case T0:e="Neutral";break;case y0:e="Custom";break;default:Ut("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Gr=new U;function Ip(){$t.getLuminanceCoefficients(Gr);const i=Gr.x.toFixed(4),t=Gr.y.toFixed(4),e=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Up(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function Np(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function nr(i){return i!==""}function pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Op=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(i){return i.replace(Op,zp)}const Bp=new Map;function zp(i,t){let e=Ot[t];if(e===void 0){const n=Bp.get(t);if(n!==void 0)e=Ot[n],Ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ga(e)}const kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xc(i){return i.replace(kp,Vp)}function Vp(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Gp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case ki:t="ENVMAP_TYPE_CUBE";break;case fs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wp(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ki&&(t="ENVMAP_MODE_REFRACTION"),t}function Xp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case g0:t="ENVMAP_BLENDING_MIX";break;case _0:t="ENVMAP_BLENDING_ADD";break}return t}function qp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Yp(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Gp(e),c=Hp(e),h=Wp(e),u=Xp(e),f=qp(e),p=Up(e),x=Np(s),g=r.createProgram();let m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(nr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(nr).join(`
`),d.length>0&&(d+=`
`)):(m=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),d=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Hn?Lp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Dp("linearToOutputTexel",e.outputColorSpace),Ip(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),a=Ga(a),a=pc(a,e),a=mc(a,e),o=Ga(o),o=pc(o,e),o=mc(o,e),a=xc(a),o=xc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ro?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ro?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=M+m+a,A=M+d+o,R=uc(r,r.VERTEX_SHADER,y),E=uc(r,r.FRAGMENT_SHADER,A);r.attachShader(g,R),r.attachShader(g,E),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(D){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(g)||"",L=r.getShaderInfoLog(R)||"",N=r.getShaderInfoLog(E)||"",k=O.trim(),W=L.trim(),j=N.trim();let G=!0,et=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,R,E);else{const nt=dc(r,R,"vertex"),_t=dc(r,E,"fragment");de("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+nt+`
`+_t)}else k!==""?Ut("WebGLProgram: Program Info Log:",k):(W===""||j==="")&&(et=!1);et&&(D.diagnostics={runnable:G,programLog:k,vertexShader:{log:W,prefix:m},fragmentShader:{log:j,prefix:d}})}r.deleteShader(R),r.deleteShader(E),B=new ts(r,g),S=Fp(r,g)}let B;this.getUniforms=function(){return B===void 0&&w(this),B};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,wp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rp++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=E,this}let $p=0;class Kp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jp(t),e.set(t,n)),n}}class jp{constructor(t){this.id=$p++,this.code=t,this.usedTimes=0}}function Zp(i,t,e,n,r,s,a){const o=new Jc,l=new Kp,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,D,O,L){const N=O.fog,k=L.geometry,W=S.isMeshStandardMaterial?O.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),G=j&&j.mapping===fs?j.image.height:null,et=x[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&Ut("WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_t=nt!==void 0?nt.length:0;let Dt=0;k.morphAttributes.position!==void 0&&(Dt=1),k.morphAttributes.normal!==void 0&&(Dt=2),k.morphAttributes.color!==void 0&&(Dt=3);let Zt,Jt,Xt,Y;if(et){const Qt=hn[et];Zt=Qt.vertexShader,Jt=Qt.fragmentShader}else Zt=S.vertexShader,Jt=S.fragmentShader,l.update(S),Xt=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);const J=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=L.isInstancedMesh===!0,Mt=L.isBatchedMesh===!0,kt=!!S.map,be=!!S.matcap,zt=!!j,ae=!!S.aoMap,C=!!S.lightMap,Vt=!!S.bumpMap,Gt=!!S.normalMap,ie=!!S.displacementMap,gt=!!S.emissiveMap,oe=!!S.metalnessMap,yt=!!S.roughnessMap,It=S.anisotropy>0,T=S.clearcoat>0,_=S.dispersion>0,z=S.iridescence>0,q=S.sheen>0,Z=S.transmission>0,X=It&&!!S.anisotropyMap,bt=T&&!!S.clearcoatMap,lt=T&&!!S.clearcoatNormalMap,Et=T&&!!S.clearcoatRoughnessMap,vt=z&&!!S.iridescenceMap,tt=z&&!!S.iridescenceThicknessMap,st=q&&!!S.sheenColorMap,Rt=q&&!!S.sheenRoughnessMap,At=!!S.specularMap,ft=!!S.specularColorMap,Pt=!!S.specularIntensityMap,P=Z&&!!S.transmissionMap,ht=Z&&!!S.thicknessMap,at=!!S.gradientMap,ot=!!S.alphaMap,it=S.alphaTest>0,K=!!S.alphaHash,mt=!!S.extensions;let Lt=Hn;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Lt=i.toneMapping);const se={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Zt,fragmentShader:Jt,defines:S.defines,customVertexShaderID:Xt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Mt,batchingColor:Mt&&L._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&L.instanceColor!==null,instancingMorph:Nt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Vi,alphaToCoverage:!!S.alphaToCoverage,map:kt,matcap:be,envMap:zt,envMapMode:zt&&j.mapping,envMapCubeUVHeight:G,aoMap:ae,lightMap:C,bumpMap:Vt,normalMap:Gt,displacementMap:f&&ie,emissiveMap:gt,normalMapObjectSpace:Gt&&S.normalMapType===P0,normalMapTangentSpace:Gt&&S.normalMapType===C0,metalnessMap:oe,roughnessMap:yt,anisotropy:It,anisotropyMap:X,clearcoat:T,clearcoatMap:bt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Et,dispersion:_,iridescence:z,iridescenceMap:vt,iridescenceThicknessMap:tt,sheen:q,sheenColorMap:st,sheenRoughnessMap:Rt,specularMap:At,specularColorMap:ft,specularIntensityMap:Pt,transmission:Z,transmissionMap:P,thicknessMap:ht,gradientMap:at,opaque:S.transparent===!1&&S.blending===Ni&&S.alphaToCoverage===!1,alphaMap:ot,alphaTest:it,alphaHash:K,combine:S.combine,mapUv:kt&&g(S.map.channel),aoMapUv:ae&&g(S.aoMap.channel),lightMapUv:C&&g(S.lightMap.channel),bumpMapUv:Vt&&g(S.bumpMap.channel),normalMapUv:Gt&&g(S.normalMap.channel),displacementMapUv:ie&&g(S.displacementMap.channel),emissiveMapUv:gt&&g(S.emissiveMap.channel),metalnessMapUv:oe&&g(S.metalnessMap.channel),roughnessMapUv:yt&&g(S.roughnessMap.channel),anisotropyMapUv:X&&g(S.anisotropyMap.channel),clearcoatMapUv:bt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:st&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&g(S.sheenRoughnessMap.channel),specularMapUv:At&&g(S.specularMap.channel),specularColorMapUv:ft&&g(S.specularColorMap.channel),specularIntensityMapUv:Pt&&g(S.specularIntensityMap.channel),transmissionMapUv:P&&g(S.transmissionMap.channel),thicknessMapUv:ht&&g(S.thicknessMap.channel),alphaMapUv:ot&&g(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Gt||It),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(kt||ot),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Dt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:kt&&S.map.isVideoTexture===!0&&$t.getTransfer(S.map.colorSpace)===ee,decodeVideoTextureEmissive:gt&&S.emissiveMap.isVideoTexture===!0&&$t.getTransfer(S.emissiveMap.colorSpace)===ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===un,flipSided:S.side===De,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:mt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&S.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function d(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)v.push(D),v.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(M(v,S),y(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function M(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function y(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function A(S){const v=x[S.type];let D;if(v){const O=hn[v];D=Sh.clone(O.uniforms)}else D=S.uniforms;return D}function R(S,v){let D;for(let O=0,L=h.length;O<L;O++){const N=h[O];if(N.cacheKey===v){D=N,++D.usedTimes;break}}return D===void 0&&(D=new Yp(i,v,S,s),h.push(D)),D}function E(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:A,acquireProgram:R,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:B}}function Jp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _c(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u,f,p,x,g,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=g,d.group=m),t++,d}function o(u,f,p,x,g,m){const d=a(u,f,p,x,g,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):e.push(d)}function l(u,f,p,x,g,m){const d=a(u,f,p,x,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||Qp),n.length>1&&n.sort(f||_c),r.length>1&&r.sort(f||_c)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function tm(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new vc,i.set(n,[a])):r>=s.length?(a=new vc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function em(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new jt};break;case"SpotLight":e={position:new U,direction:new U,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function nm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let im=0;function rm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sm(i){const t=new em,e=nm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const r=new U,s=new re,a=new re;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,M=0,y=0,A=0,R=0,E=0,w=0;c.sort(rm);for(let S=0,v=c.length;S<v;S++){const D=c[S],O=D.color,L=D.intensity,N=D.distance,k=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*L,u+=O.g*L,f+=O.b*L;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],L);w++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,G=e.get(D);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=W,p++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(O).multiplyScalar(L),W.distance=N,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[g]=W;const j=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,j.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[g]=j.matrix,D.castShadow){const G=e.get(D);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=k,A++}g++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(O).multiplyScalar(L),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=W,m++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const j=D.shadow,G=e.get(D);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=D.shadow.matrix,y++}n.point[x]=W,x++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(L),W.groundColor.copy(D.groundColor).multiplyScalar(L),n.hemi[d]=W,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const B=n.hash;(B.directionalLength!==p||B.pointLength!==x||B.spotLength!==g||B.rectAreaLength!==m||B.hemiLength!==d||B.numDirectionalShadows!==M||B.numPointShadows!==y||B.numSpotShadows!==A||B.numSpotMaps!==R||B.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=A+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,B.directionalLength=p,B.pointLength=x,B.spotLength=g,B.rectAreaLength=m,B.hemiLength=d,B.numDirectionalShadows=M,B.numPointShadows=y,B.numSpotShadows=A,B.numSpotMaps=R,B.numLightProbes=w,n.version=im++)}function l(c,h){let u=0,f=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const y=c[d];if(y.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),u++}else if(y.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function bc(i){const t=new sm(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function am(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new bc(i),t.set(r,[o])):s>=a.length?(o=new bc(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cm=`uniform sampler2D shadow_pass;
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
}`;function lm(i,t,e){let n=new al;const r=new Kt,s=new Kt,a=new fe,o=new Ih({depthPacking:R0}),l=new Uh,c={},h=e.maxTextureSize,u={[Rn]:De,[De]:Rn,[un]:un},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:om,fragmentShader:cm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const x=new Be;x.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ye(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let d=this.type;this.render=function(E,w,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(An),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const L=d!==Mn&&this.type===Mn,N=d===Mn&&this.type!==Mn;for(let k=0,W=E.length;k<W;k++){const j=E[k],G=j.shadow;if(G===void 0){Ut("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const et=G.getFrameExtents();if(r.multiply(et),s.copy(G.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/et.x),r.x=s.x*et.x,G.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/et.y),r.y=s.y*et.y,G.mapSize.y=s.y)),G.map===null||L===!0||N===!0){const _t=this.type!==Mn?{minFilter:We,magFilter:We}:{};G.map!==null&&G.map.dispose(),G.map=new pn(r.x,r.y,_t),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const nt=G.getViewportCount();for(let _t=0;_t<nt;_t++){const Dt=G.getViewport(_t);a.set(s.x*Dt.x,s.y*Dt.y,s.x*Dt.z,s.y*Dt.w),O.viewport(a),G.updateMatrices(j,_t),n=G.getFrustum(),A(w,B,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===Mn&&M(G,B),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,D)};function M(E,w){const B=t.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pn(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,B,f,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,B,p,g,null)}function y(E,w,B,S){let v=null;const D=B.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)v=D;else if(v=B.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const O=v.uuid,L=w.uuid;let N=c[O];N===void 0&&(N={},c[O]=N);let k=N[L];k===void 0&&(k=v.clone(),N[L]=k,w.addEventListener("dispose",R)),v=k}if(v.visible=w.visible,v.wireframe=w.wireframe,S===Mn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,B.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const O=i.properties.get(v);O.light=B}return v}function A(E,w,B,S,v){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Mn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld);const L=t.update(E),N=E.material;if(Array.isArray(N)){const k=L.groups;for(let W=0,j=k.length;W<j;W++){const G=k[W],et=N[G.materialIndex];if(et&&et.visible){const nt=y(E,et,S,v);E.onBeforeShadow(i,E,w,B,L,nt,G),i.renderBufferDirect(B,null,L,nt,E,G),E.onAfterShadow(i,E,w,B,L,nt,G)}}}else if(N.visible){const k=y(E,N,S,v);E.onBeforeShadow(i,E,w,B,L,k,null),i.renderBufferDirect(B,null,L,k,E,null),E.onAfterShadow(i,E,w,B,L,k,null)}}const O=E.children;for(let L=0,N=O.length;L<N;L++)A(O[L],w,B,S,v)}function R(E){E.target.removeEventListener("dispose",R);for(const B in c){const S=c[B],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const hm={[ra]:sa,[aa]:la,[oa]:ha,[Bi]:ca,[sa]:ra,[la]:aa,[ha]:oa,[ca]:Bi};function um(i,t){function e(){let P=!1;const ht=new fe;let at=null;const ot=new fe(0,0,0,0);return{setMask:function(it){at!==it&&!P&&(i.colorMask(it,it,it,it),at=it)},setLocked:function(it){P=it},setClear:function(it,K,mt,Lt,se){se===!0&&(it*=Lt,K*=Lt,mt*=Lt),ht.set(it,K,mt,Lt),ot.equals(ht)===!1&&(i.clearColor(it,K,mt,Lt),ot.copy(ht))},reset:function(){P=!1,at=null,ot.set(-1,0,0,0)}}}function n(){let P=!1,ht=!1,at=null,ot=null,it=null;return{setReversed:function(K){if(ht!==K){const mt=t.get("EXT_clip_control");K?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),ht=K;const Lt=it;it=null,this.setClear(Lt)}},getReversed:function(){return ht},setTest:function(K){K?J(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(K){at!==K&&!P&&(i.depthMask(K),at=K)},setFunc:function(K){if(ht&&(K=hm[K]),ot!==K){switch(K){case ra:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case la:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=K}},setLocked:function(K){P=K},setClear:function(K){it!==K&&(ht&&(K=1-K),i.clearDepth(K),it=K)},reset:function(){P=!1,at=null,ot=null,it=null,ht=!1}}}function r(){let P=!1,ht=null,at=null,ot=null,it=null,K=null,mt=null,Lt=null,se=null;return{setTest:function(Qt){P||(Qt?J(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Qt){ht!==Qt&&!P&&(i.stencilMask(Qt),ht=Qt)},setFunc:function(Qt,an,Je){(at!==Qt||ot!==an||it!==Je)&&(i.stencilFunc(Qt,an,Je),at=Qt,ot=an,it=Je)},setOp:function(Qt,an,Je){(K!==Qt||mt!==an||Lt!==Je)&&(i.stencilOp(Qt,an,Je),K=Qt,mt=an,Lt=Je)},setLocked:function(Qt){P=Qt},setClear:function(Qt){se!==Qt&&(i.clearStencil(Qt),se=Qt)},reset:function(){P=!1,ht=null,at=null,ot=null,it=null,K=null,mt=null,Lt=null,se=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,y=null,A=null,R=null,E=null,w=new jt(0,0,0),B=0,S=!1,v=null,D=null,O=null,L=null,N=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=j>=2);let et=null,nt={};const _t=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Zt=new fe().fromArray(_t),Jt=new fe().fromArray(Dt);function Xt(P,ht,at,ot){const it=new Uint8Array(4),K=i.createTexture();i.bindTexture(P,K),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<at;mt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(ht+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return K}const Y={};Y[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Bi),Vt(!1),Gt(So),J(i.CULL_FACE),ae(An);function J(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function pt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Nt(P,ht){return u[P]!==ht?(i.bindFramebuffer(P,ht),u[P]=ht,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Mt(P,ht){let at=p,ot=!1;if(P){at=f.get(ht),at===void 0&&(at=[],f.set(ht,at));const it=P.textures;if(at.length!==it.length||at[0]!==i.COLOR_ATTACHMENT0){for(let K=0,mt=it.length;K<mt;K++)at[K]=i.COLOR_ATTACHMENT0+K;at.length=it.length,ot=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ot=!0);ot&&i.drawBuffers(at)}function kt(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const be={[ai]:i.FUNC_ADD,[t0]:i.FUNC_SUBTRACT,[e0]:i.FUNC_REVERSE_SUBTRACT};be[n0]=i.MIN,be[i0]=i.MAX;const zt={[r0]:i.ZERO,[s0]:i.ONE,[a0]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[f0]:i.SRC_ALPHA_SATURATE,[h0]:i.DST_COLOR,[c0]:i.DST_ALPHA,[o0]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[u0]:i.ONE_MINUS_DST_COLOR,[l0]:i.ONE_MINUS_DST_ALPHA,[d0]:i.CONSTANT_COLOR,[p0]:i.ONE_MINUS_CONSTANT_COLOR,[m0]:i.CONSTANT_ALPHA,[x0]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(P,ht,at,ot,it,K,mt,Lt,se,Qt){if(P===An){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),P!==Ql){if(P!==m||Qt!==S){if((d!==ai||A!==ai)&&(i.blendEquation(i.FUNC_ADD),d=ai,A=ai),Qt)switch(P){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFunc(i.ONE,i.ONE);break;case Eo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case To:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",P);break}else switch(P){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eo:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case To:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",P);break}M=null,y=null,R=null,E=null,w.set(0,0,0),B=0,m=P,S=Qt}return}it=it||ht,K=K||at,mt=mt||ot,(ht!==d||it!==A)&&(i.blendEquationSeparate(be[ht],be[it]),d=ht,A=it),(at!==M||ot!==y||K!==R||mt!==E)&&(i.blendFuncSeparate(zt[at],zt[ot],zt[K],zt[mt]),M=at,y=ot,R=K,E=mt),(Lt.equals(w)===!1||se!==B)&&(i.blendColor(Lt.r,Lt.g,Lt.b,se),w.copy(Lt),B=se),m=P,S=!1}function C(P,ht){P.side===un?pt(i.CULL_FACE):J(i.CULL_FACE);let at=P.side===De;ht&&(at=!at),Vt(at),P.blending===Ni&&P.transparent===!1?ae(An):ae(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);const ot=P.stencilWrite;o.setTest(ot),ot&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),gt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(P){v!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),v=P)}function Gt(P){P!==jl?(J(i.CULL_FACE),P!==D&&(P===So?i.cullFace(i.BACK):P===Zl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),D=P}function ie(P){P!==O&&(W&&i.lineWidth(P),O=P)}function gt(P,ht,at){P?(J(i.POLYGON_OFFSET_FILL),(L!==ht||N!==at)&&(i.polygonOffset(ht,at),L=ht,N=at)):pt(i.POLYGON_OFFSET_FILL)}function oe(P){P?J(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function yt(P){P===void 0&&(P=i.TEXTURE0+k-1),et!==P&&(i.activeTexture(P),et=P)}function It(P,ht,at){at===void 0&&(et===null?at=i.TEXTURE0+k-1:at=et);let ot=nt[at];ot===void 0&&(ot={type:void 0,texture:void 0},nt[at]=ot),(ot.type!==P||ot.texture!==ht)&&(et!==at&&(i.activeTexture(at),et=at),i.bindTexture(P,ht||Y[P]),ot.type=P,ot.texture=ht)}function T(){const P=nt[et];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function q(){try{i.texSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function Z(){try{i.texSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function lt(){try{i.texStorage2D(...arguments)}catch(P){P("WebGLState:",P)}}function Et(){try{i.texStorage3D(...arguments)}catch(P){P("WebGLState:",P)}}function vt(){try{i.texImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function tt(){try{i.texImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function st(P){Zt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Zt.copy(P))}function Rt(P){Jt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Jt.copy(P))}function At(P,ht){let at=c.get(ht);at===void 0&&(at=new WeakMap,c.set(ht,at));let ot=at.get(P);ot===void 0&&(ot=i.getUniformBlockIndex(ht,P.name),at.set(P,ot))}function ft(P,ht){const ot=c.get(ht).get(P);l.get(ht)!==ot&&(i.uniformBlockBinding(ht,ot,P.__bindingPointIndex),l.set(ht,ot))}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,nt={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,y=null,A=null,R=null,E=null,w=new jt(0,0,0),B=0,S=!1,v=null,D=null,O=null,L=null,N=null,Zt.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:pt,bindFramebuffer:Nt,drawBuffers:Mt,useProgram:kt,setBlending:ae,setMaterial:C,setFlipSided:Vt,setCullFace:Gt,setLineWidth:ie,setPolygonOffset:gt,setScissorTest:oe,activeTexture:yt,bindTexture:It,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:vt,texImage3D:tt,updateUBOMapping:At,uniformBlockBinding:ft,texStorage2D:lt,texStorage3D:Et,texSubImage2D:q,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:bt,scissor:st,viewport:Rt,reset:Pt}}function fm(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,_){return p?new OffscreenCanvas(T,_):os("canvas")}function g(T,_,z){let q=1;const Z=It(T);if((Z.width>z||Z.height>z)&&(q=z/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const X=Math.floor(q*Z.width),bt=Math.floor(q*Z.height);u===void 0&&(u=x(X,bt));const lt=_?x(X,bt):u;return lt.width=X,lt.height=bt,lt.getContext("2d").drawImage(T,0,0,X,bt),Ut("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+bt+")."),lt}else return"data"in T&&Ut("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,_,z,q,Z=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=_;if(_===i.RED&&(z===i.FLOAT&&(X=i.R32F),z===i.HALF_FLOAT&&(X=i.R16F),z===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.R8UI),z===i.UNSIGNED_SHORT&&(X=i.R16UI),z===i.UNSIGNED_INT&&(X=i.R32UI),z===i.BYTE&&(X=i.R8I),z===i.SHORT&&(X=i.R16I),z===i.INT&&(X=i.R32I)),_===i.RG&&(z===i.FLOAT&&(X=i.RG32F),z===i.HALF_FLOAT&&(X=i.RG16F),z===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RG8UI),z===i.UNSIGNED_SHORT&&(X=i.RG16UI),z===i.UNSIGNED_INT&&(X=i.RG32UI),z===i.BYTE&&(X=i.RG8I),z===i.SHORT&&(X=i.RG16I),z===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGB8UI),z===i.UNSIGNED_SHORT&&(X=i.RGB16UI),z===i.UNSIGNED_INT&&(X=i.RGB32UI),z===i.BYTE&&(X=i.RGB8I),z===i.SHORT&&(X=i.RGB16I),z===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),z===i.UNSIGNED_INT&&(X=i.RGBA32UI),z===i.BYTE&&(X=i.RGBA8I),z===i.SHORT&&(X=i.RGBA16I),z===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){const bt=Z?ss:$t.getTransfer(q);z===i.FLOAT&&(X=i.RGBA32F),z===i.HALF_FLOAT&&(X=i.RGBA16F),z===i.UNSIGNED_BYTE&&(X=bt===ee?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function A(T,_){let z;return T?_===null||_===ui||_===lr?z=i.DEPTH24_STENCIL8:_===fn?z=i.DEPTH32F_STENCIL8:_===cr&&(z=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ui||_===lr?z=i.DEPTH_COMPONENT24:_===fn?z=i.DEPTH_COMPONENT32F:_===cr&&(z=i.DEPTH_COMPONENT16),z}function R(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==We&&T.minFilter!==Pe?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){const _=T.target;_.removeEventListener("dispose",E),B(_),_.isVideoTexture&&h.delete(_)}function w(T){const _=T.target;_.removeEventListener("dispose",w),v(_)}function B(T){const _=n.get(T);if(_.__webglInit===void 0)return;const z=T.source,q=f.get(z);if(q){const Z=q[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(T),Object.keys(q).length===0&&f.delete(z)}n.remove(T)}function S(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const z=T.source,q=f.get(z);delete q[_.__cacheKey],a.memory.textures--}function v(T){const _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let Z=0;Z<_.__webglFramebuffer[q].length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[q][Z]);else i.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)i.deleteFramebuffer(_.__webglFramebuffer[q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const z=T.textures;for(let q=0,Z=z.length;q<Z;q++){const X=n.get(z[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(z[q])}n.remove(T)}let D=0;function O(){D=0}function L(){const T=D;return T>=r.maxTextures&&Ut("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),D+=1,T}function N(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function k(T,_){const z=n.get(T);if(T.isVideoTexture&&oe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){const q=T.image;if(q===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,T,_);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function W(T,_){const z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Y(z,T,_);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function j(T,_){const z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Y(z,T,_);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function G(T,_){const z=n.get(T);if(T.version>0&&z.__version!==T.version){J(z,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}const et={[is]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[rs]:i.MIRRORED_REPEAT},nt={[We]:i.NEAREST,[A0]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[bs]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},_t={[D0]:i.NEVER,[O0]:i.ALWAYS,[L0]:i.LESS,[Kc]:i.LEQUAL,[I0]:i.EQUAL,[F0]:i.GEQUAL,[U0]:i.GREATER,[N0]:i.NOTEQUAL};function Dt(T,_){if(_.type===fn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Pe||_.magFilter===bs||_.magFilter===Sr||_.magFilter===Vn||_.minFilter===Pe||_.minFilter===bs||_.minFilter===Sr||_.minFilter===Vn)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,et[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,et[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,et[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,nt[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,nt[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,_t[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===We||_.minFilter!==Sr&&_.minFilter!==Vn||_.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Zt(T,_){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));const q=_.source;let Z=f.get(q);Z===void 0&&(Z={},f.set(q,Z));const X=N(_);if(X!==T.__cacheKey){Z[X]===void 0&&(Z[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[X].usedTimes++;const bt=Z[T.__cacheKey];bt!==void 0&&(Z[T.__cacheKey].usedTimes--,bt.usedTimes===0&&S(_)),T.__cacheKey=X,T.__webglTexture=Z[X].texture}return z}function Jt(T,_,z){return Math.floor(Math.floor(T/z)/_)}function Xt(T,_,z,q){const X=T.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,q,_.data);else{X.sort((tt,st)=>tt.start-st.start);let bt=0;for(let tt=1;tt<X.length;tt++){const st=X[bt],Rt=X[tt],At=st.start+st.count,ft=Jt(Rt.start,_.width,4),Pt=Jt(st.start,_.width,4);Rt.start<=At+1&&ft===Pt&&Jt(Rt.start+Rt.count-1,_.width,4)===ft?st.count=Math.max(st.count,Rt.start+Rt.count-st.start):(++bt,X[bt]=Rt)}X.length=bt+1;const lt=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),vt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let tt=0,st=X.length;tt<st;tt++){const Rt=X[tt],At=Math.floor(Rt.start/4),ft=Math.ceil(Rt.count/4),Pt=At%_.width,P=Math.floor(At/_.width),ht=ft,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),e.texSubImage2D(i.TEXTURE_2D,0,Pt,P,ht,at,z,q,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Y(T,_,z){let q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=i.TEXTURE_3D);const Z=Zt(T,_),X=_.source;e.bindTexture(q,T.__webglTexture,i.TEXTURE0+z);const bt=n.get(X);if(X.version!==bt.__version||Z===!0){e.activeTexture(i.TEXTURE0+z);const lt=$t.getPrimaries($t.workingColorSpace),Et=_.colorSpace===zn?null:$t.getPrimaries(_.colorSpace),vt=_.colorSpace===zn||lt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let tt=g(_.image,!1,r.maxTextureSize);tt=yt(_,tt);const st=s.convert(_.format,_.colorSpace),Rt=s.convert(_.type);let At=y(_.internalFormat,st,Rt,_.colorSpace,_.isVideoTexture);Dt(q,_);let ft;const Pt=_.mipmaps,P=_.isVideoTexture!==!0,ht=bt.__version===void 0||Z===!0,at=X.dataReady,ot=R(_,tt);if(_.isDepthTexture)At=A(_.format===ur,_.type),ht&&(P?e.texStorage2D(i.TEXTURE_2D,1,At,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,At,tt.width,tt.height,0,st,Rt,null));else if(_.isDataTexture)if(Pt.length>0){P&&ht&&e.texStorage2D(i.TEXTURE_2D,ot,At,Pt[0].width,Pt[0].height);for(let it=0,K=Pt.length;it<K;it++)ft=Pt[it],P?at&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft.width,ft.height,st,Rt,ft.data):e.texImage2D(i.TEXTURE_2D,it,At,ft.width,ft.height,0,st,Rt,ft.data);_.generateMipmaps=!1}else P?(ht&&e.texStorage2D(i.TEXTURE_2D,ot,At,tt.width,tt.height),at&&Xt(_,tt,st,Rt)):e.texImage2D(i.TEXTURE_2D,0,At,tt.width,tt.height,0,st,Rt,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,At,Pt[0].width,Pt[0].height,tt.depth);for(let it=0,K=Pt.length;it<K;it++)if(ft=Pt[it],_.format!==je)if(st!==null)if(P){if(at)if(_.layerUpdates.size>0){const mt=Zo(ft.width,ft.height,_.format,_.type);for(const Lt of _.layerUpdates){const se=ft.data.subarray(Lt*mt/ft.data.BYTES_PER_ELEMENT,(Lt+1)*mt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Lt,ft.width,ft.height,1,st,se)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,ft.width,ft.height,tt.depth,st,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,At,ft.width,ft.height,tt.depth,0,ft.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,ft.width,ft.height,tt.depth,st,Rt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,At,ft.width,ft.height,tt.depth,0,st,Rt,ft.data)}else{P&&ht&&e.texStorage2D(i.TEXTURE_2D,ot,At,Pt[0].width,Pt[0].height);for(let it=0,K=Pt.length;it<K;it++)ft=Pt[it],_.format!==je?st!==null?P?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,ft.width,ft.height,st,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,it,At,ft.width,ft.height,0,ft.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?at&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft.width,ft.height,st,Rt,ft.data):e.texImage2D(i.TEXTURE_2D,it,At,ft.width,ft.height,0,st,Rt,ft.data)}else if(_.isDataArrayTexture)if(P){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,At,tt.width,tt.height,tt.depth),at)if(_.layerUpdates.size>0){const it=Zo(tt.width,tt.height,_.format,_.type);for(const K of _.layerUpdates){const mt=tt.data.subarray(K*it/tt.data.BYTES_PER_ELEMENT,(K+1)*it/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,tt.width,tt.height,1,st,Rt,mt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,st,Rt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,tt.width,tt.height,tt.depth,0,st,Rt,tt.data);else if(_.isData3DTexture)P?(ht&&e.texStorage3D(i.TEXTURE_3D,ot,At,tt.width,tt.height,tt.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,st,Rt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,At,tt.width,tt.height,tt.depth,0,st,Rt,tt.data);else if(_.isFramebufferTexture){if(ht)if(P)e.texStorage2D(i.TEXTURE_2D,ot,At,tt.width,tt.height);else{let it=tt.width,K=tt.height;for(let mt=0;mt<ot;mt++)e.texImage2D(i.TEXTURE_2D,mt,At,it,K,0,st,Rt,null),it>>=1,K>>=1}}else if(Pt.length>0){if(P&&ht){const it=It(Pt[0]);e.texStorage2D(i.TEXTURE_2D,ot,At,it.width,it.height)}for(let it=0,K=Pt.length;it<K;it++)ft=Pt[it],P?at&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,st,Rt,ft):e.texImage2D(i.TEXTURE_2D,it,At,st,Rt,ft);_.generateMipmaps=!1}else if(P){if(ht){const it=It(tt);e.texStorage2D(i.TEXTURE_2D,ot,At,it.width,it.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,Rt,tt)}else e.texImage2D(i.TEXTURE_2D,0,At,st,Rt,tt);m(_)&&d(q),bt.__version=X.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function J(T,_,z){if(_.image.length!==6)return;const q=Zt(T,_),Z=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);const X=n.get(Z);if(Z.version!==X.__version||q===!0){e.activeTexture(i.TEXTURE0+z);const bt=$t.getPrimaries($t.workingColorSpace),lt=_.colorSpace===zn?null:$t.getPrimaries(_.colorSpace),Et=_.colorSpace===zn||bt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const vt=_.isCompressedTexture||_.image[0].isCompressedTexture,tt=_.image[0]&&_.image[0].isDataTexture,st=[];for(let K=0;K<6;K++)!vt&&!tt?st[K]=g(_.image[K],!0,r.maxCubemapSize):st[K]=tt?_.image[K].image:_.image[K],st[K]=yt(_,st[K]);const Rt=st[0],At=s.convert(_.format,_.colorSpace),ft=s.convert(_.type),Pt=y(_.internalFormat,At,ft,_.colorSpace),P=_.isVideoTexture!==!0,ht=X.__version===void 0||q===!0,at=Z.dataReady;let ot=R(_,Rt);Dt(i.TEXTURE_CUBE_MAP,_);let it;if(vt){P&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Pt,Rt.width,Rt.height);for(let K=0;K<6;K++){it=st[K].mipmaps;for(let mt=0;mt<it.length;mt++){const Lt=it[mt];_.format!==je?At!==null?P?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,Lt.width,Lt.height,At,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Pt,Lt.width,Lt.height,0,Lt.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,Lt.width,Lt.height,At,ft,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Pt,Lt.width,Lt.height,0,At,ft,Lt.data)}}}else{if(it=_.mipmaps,P&&ht){it.length>0&&ot++;const K=It(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Pt,K.width,K.height)}for(let K=0;K<6;K++)if(tt){P?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,st[K].width,st[K].height,At,ft,st[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Pt,st[K].width,st[K].height,0,At,ft,st[K].data);for(let mt=0;mt<it.length;mt++){const se=it[mt].image[K].image;P?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,se.width,se.height,At,ft,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Pt,se.width,se.height,0,At,ft,se.data)}}else{P?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,At,ft,st[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Pt,At,ft,st[K]);for(let mt=0;mt<it.length;mt++){const Lt=it[mt];P?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,At,ft,Lt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Pt,At,ft,Lt.image[K])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),X.__version=Z.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function pt(T,_,z,q,Z,X){const bt=s.convert(z.format,z.colorSpace),lt=s.convert(z.type),Et=y(z.internalFormat,bt,lt,z.colorSpace),vt=n.get(_),tt=n.get(z);if(tt.__renderTarget=_,!vt.__hasExternalTextures){const st=Math.max(1,_.width>>X),Rt=Math.max(1,_.height>>X);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,Et,st,Rt,_.depth,0,bt,lt,null):e.texImage2D(Z,X,Et,st,Rt,0,bt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),gt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Z,tt.__webglTexture,0,ie(_)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Z,tt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(T,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const q=_.depthTexture,Z=q&&q.isDepthTexture?q.type:null,X=A(_.stencilBuffer,Z),bt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=ie(_);gt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,X,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,T)}else{const q=_.textures;for(let Z=0;Z<q.length;Z++){const X=q[Z],bt=s.convert(X.format,X.colorSpace),lt=s.convert(X.type),Et=y(X.internalFormat,bt,lt,X.colorSpace),vt=ie(_);z&&gt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,Et,_.width,_.height):gt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,Et,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Et,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),k(_.depthTexture,0);const Z=q.__webglTexture,X=ie(_);if(_.depthTexture.format===hr)gt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(_.depthTexture.format===ur)gt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function kt(T){const _=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){const Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=q}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const q=T.texture.mipmaps;q&&q.length>0?Mt(_.__webglFramebuffer[0],T):Mt(_.__webglFramebuffer,T)}else if(z){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=i.createRenderbuffer(),Nt(_.__webglDepthbuffer[q],T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}else{const q=T.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Nt(_.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(T,_,z){const q=n.get(T);_!==void 0&&pt(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&kt(T)}function zt(T){const _=T.texture,z=n.get(T),q=n.get(_);T.addEventListener("dispose",w);const Z=T.textures,X=T.isWebGLCubeRenderTarget===!0,bt=Z.length>1;if(bt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=_.version,a.memory.textures++),X){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let Et=0;Et<_.mipmaps.length;Et++)z.__webglFramebuffer[lt][Et]=i.createFramebuffer()}else z.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<_.mipmaps.length;lt++)z.__webglFramebuffer[lt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(bt)for(let lt=0,Et=Z.length;lt<Et;lt++){const vt=n.get(Z[lt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&gt(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<Z.length;lt++){const Et=Z[lt];z.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);const vt=s.convert(Et.format,Et.colorSpace),tt=s.convert(Et.type),st=y(Et.internalFormat,vt,tt,Et.colorSpace,T.isXRRenderTarget===!0),Rt=ie(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,st,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,_);for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)pt(z.__webglFramebuffer[lt][Et],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et);else pt(z.__webglFramebuffer[lt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let lt=0,Et=Z.length;lt<Et;lt++){const vt=Z[lt],tt=n.get(vt);let st=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(st=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,tt.__webglTexture),Dt(st,vt),pt(z.__webglFramebuffer,T,vt,i.COLOR_ATTACHMENT0+lt,st,0),m(vt)&&d(st)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(lt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,q.__webglTexture),Dt(lt,_),_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)pt(z.__webglFramebuffer[Et],T,_,i.COLOR_ATTACHMENT0,lt,Et);else pt(z.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,lt,0);m(_)&&d(lt),e.unbindTexture()}T.depthBuffer&&kt(T)}function ae(T){const _=T.textures;for(let z=0,q=_.length;z<q;z++){const Z=_[z];if(m(Z)){const X=M(T),bt=n.get(Z).__webglTexture;e.bindTexture(X,bt),d(X),e.unbindTexture()}}}const C=[],Vt=[];function Gt(T){if(T.samples>0){if(gt(T)===!1){const _=T.textures,z=T.width,q=T.height;let Z=i.COLOR_BUFFER_BIT;const X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(T),lt=_.length>1;if(lt)for(let vt=0;vt<_.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const Et=T.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<_.length;vt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const tt=n.get(_[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,z,q,0,0,z,q,Z,i.NEAREST),l===!0&&(C.length=0,Vt.length=0,C.push(i.COLOR_ATTACHMENT0+vt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(C.push(X),Vt.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,C))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let vt=0;vt<_.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const tt=n.get(_[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ie(T){return Math.min(r.maxSamples,T.samples)}function gt(T){const _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function oe(T){const _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function yt(T,_){const z=T.colorSpace,q=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Vi&&z!==zn&&($t.getTransfer(z)===ee?(q!==je||Z!==Cn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",z)),_}function It(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=O,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=be,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=gt}function dm(i,t){function e(n,r=zn){let s;const a=$t.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===$c)return i.RGB;if(n===je)return i.RGBA;if(n===hr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===ds)return i.RED;if(n===io)return i.RED_INTEGER;if(n===ro)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ao)return i.RGBA_INTEGER;if(n===jr||n===Zr||n===Jr||n===Qr)if(a===ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===jr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===jr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===pa||n===ma||n===xa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===da)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===_a||n===va)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ga||n===_a)return a===ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===va)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Ma||n===Sa||n===ya||n===Ea||n===Ta||n===Aa||n===wa||n===Ra||n===Ca||n===Pa||n===Da||n===La||n===Ia)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ba)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ya)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ea)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wa)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ra)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Na||n===Fa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ua)return a===ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oa||n===Ba||n===za||n===ka)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Oa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mm=`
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

}`;class xm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new cl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:pm,fragmentShader:mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gm extends Wi{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null;const g=typeof XRWebGLBinding<"u",m=new xm,d={},M=e.getContextAttributes();let y=null,A=null;const R=[],E=[],w=new Kt;let B=null;const S=new Ke;S.viewport=new fe;const v=new Ke;v.viewport=new fe;const D=[S,v],O=new Nh;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=R[Y];return J===void 0&&(J=new Vs,R[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=R[Y];return J===void 0&&(J=new Vs,R[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=R[Y];return J===void 0&&(J=new Vs,R[Y]=J),J.getHandSpace()};function k(Y){const J=E.indexOf(Y.inputSource);if(J===-1)return;const pt=R[J];pt!==void 0&&(pt.update(Y.inputSource,Y.frame,c||a),pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",j);for(let Y=0;Y<R.length;Y++){const J=E[Y];J!==null&&(E[Y]=null,R[Y].disconnect(J))}L=null,N=null,m.reset();for(const Y in d)delete d[Y];t.setRenderTarget(y),p=null,f=null,u=null,r=null,A=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",W),r.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Nt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=M.stencil?ur:hr,Nt=M.stencil?lr:ui);const kt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(kt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new pn(f.textureWidth,f.textureHeight,{format:je,type:Cn,depthTexture:new ol(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,pt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new pn(p.framebufferWidth,p.framebufferHeight,{format:je,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Xt.setContext(r),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Y){for(let J=0;J<Y.removed.length;J++){const pt=Y.removed[J],Nt=E.indexOf(pt);Nt>=0&&(E[Nt]=null,R[Nt].disconnect(pt))}for(let J=0;J<Y.added.length;J++){const pt=Y.added[J];let Nt=E.indexOf(pt);if(Nt===-1){for(let kt=0;kt<R.length;kt++)if(kt>=E.length){E.push(pt),Nt=kt;break}else if(E[kt]===null){E[kt]=pt,Nt=kt;break}if(Nt===-1)break}const Mt=R[Nt];Mt&&Mt.connect(pt)}}const G=new U,et=new U;function nt(Y,J,pt){G.setFromMatrixPosition(J.matrixWorld),et.setFromMatrixPosition(pt.matrixWorld);const Nt=G.distanceTo(et),Mt=J.projectionMatrix.elements,kt=pt.projectionMatrix.elements,be=Mt[14]/(Mt[10]-1),zt=Mt[14]/(Mt[10]+1),ae=(Mt[9]+1)/Mt[5],C=(Mt[9]-1)/Mt[5],Vt=(Mt[8]-1)/Mt[0],Gt=(kt[8]+1)/kt[0],ie=be*Vt,gt=be*Gt,oe=Nt/(-Vt+Gt),yt=oe*-Vt;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(yt),Y.translateZ(oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Mt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const It=be+oe,T=zt+oe,_=ie-yt,z=gt+(Nt-yt),q=ae*zt/T*It,Z=C*zt/T*It;Y.projectionMatrix.makePerspective(_,z,q,Z,It,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function _t(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let J=Y.near,pt=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),O.near=v.near=S.near=J,O.far=v.far=S.far=pt,(L!==O.near||N!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,N=O.far),O.layers.mask=Y.layers.mask|6,S.layers.mask=O.layers.mask&3,v.layers.mask=O.layers.mask&5;const Nt=Y.parent,Mt=O.cameras;_t(O,Nt);for(let kt=0;kt<Mt.length;kt++)_t(Mt[kt],Nt);Mt.length===2?nt(O,S,v):O.projectionMatrix.copy(S.projectionMatrix),Dt(Y,O,Nt)};function Dt(Y,J,pt){pt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=dr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return d[Y]};let Zt=null;function Jt(Y,J){if(h=J.getViewerPose(c||a),x=J,h!==null){const pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let Nt=!1;pt.length!==O.cameras.length&&(O.cameras.length=0,Nt=!0);for(let zt=0;zt<pt.length;zt++){const ae=pt[zt];let C=null;if(p!==null)C=p.getViewport(ae);else{const Gt=u.getViewSubImage(f,ae);C=Gt.viewport,zt===0&&(t.setRenderTargetTextures(A,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(A))}let Vt=D[zt];Vt===void 0&&(Vt=new Ke,Vt.layers.enable(zt),Vt.viewport=new fe,D[zt]=Vt),Vt.matrix.fromArray(ae.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(ae.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(C.x,C.y,C.width,C.height),zt===0&&(O.matrix.copy(Vt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Nt===!0&&O.cameras.push(Vt)}const Mt=r.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const zt=u.getDepthInformation(pt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,r.renderState)}if(Mt&&Mt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<pt.length;zt++){const ae=pt[zt].camera;if(ae){let C=d[ae];C||(C=new cl,d[ae]=C);const Vt=u.getCameraImage(ae);C.sourceTexture=Vt}}}}for(let pt=0;pt<R.length;pt++){const Nt=E[pt],Mt=R[pt];Nt!==null&&Mt!==void 0&&Mt.update(Nt,J,c||a)}Zt&&Zt(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}const Xt=new hl;Xt.setAnimationLoop(Jt),this.setAnimationLoop=function(Y){Zt=Y},this.dispose=function(){}}}const ti=new Ue,_m=new re;function vm(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,nl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,M,y,A){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,A)):d.isMeshMatcapMaterial?(s(m,d),x(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),g(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===De&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===De&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=t.get(d),y=M.envMap,A=M.envMapRotation;y&&(m.envMap.value=y,ti.copy(A),ti.x*=-1,ti.y*=-1,ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),m.envMapRotation.value.setFromMatrix4(_m.makeRotationFromEuler(ti)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===De&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){const M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function bm(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const A=y.program;n.uniformBlockBinding(M,A)}function c(M,y){let A=r[M.id];A===void 0&&(x(M),A=h(M),r[M.id]=A,M.addEventListener("dispose",m));const R=y.program;n.updateUBOMapping(M,R);const E=t.render.frame;s[M.id]!==E&&(f(M),s[M.id]=E)}function h(M){const y=u();M.__bindingPointIndex=y;const A=i.createBuffer(),R=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,A),A}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return de("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=r[M.id],A=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,w=A.length;E<w;E++){const B=Array.isArray(A[E])?A[E]:[A[E]];for(let S=0,v=B.length;S<v;S++){const D=B[S];if(p(D,E,S,R)===!0){const O=D.__offset,L=Array.isArray(D.value)?D.value:[D.value];let N=0;for(let k=0;k<L.length;k++){const W=L[k],j=g(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,O+N,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,y,A,R){const E=M.value,w=y+"_"+A;if(R[w]===void 0)return typeof E=="number"||typeof E=="boolean"?R[w]=E:R[w]=E.clone(),!0;{const B=R[w];if(typeof E=="number"||typeof E=="boolean"){if(B!==E)return R[w]=E,!0}else if(B.equals(E)===!1)return B.copy(E),!0}return!1}function x(M){const y=M.uniforms;let A=0;const R=16;for(let w=0,B=y.length;w<B;w++){const S=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,D=S.length;v<D;v++){const O=S[v],L=Array.isArray(O.value)?O.value:[O.value];for(let N=0,k=L.length;N<k;N++){const W=L[N],j=g(W),G=A%R,et=G%j.boundary,nt=G+et;A+=et,nt!==0&&R-nt<j.storage&&(A+=R-nt),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=A,A+=j.storage}}}const E=A%R;return E>0&&(A+=R-E),M.__size=A,M.__cache={},this}function g(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ut("WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const A=a.indexOf(y.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}const Mm=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let bn=null;function Sm(){return bn===null&&(bn=new pr(Mm,32,32,ro,Hi),bn.minFilter=Pe,bn.magFilter=Pe,bn.wrapS=En,bn.wrapT=En,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}class ym{constructor(t={}){const{canvas:e=z0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=new Set([ao,so,io]),g=new Set([Cn,ui,cr,lr,eo,no]),m=new Uint32Array(4),d=new Int32Array(4);let M=null,y=null;const A=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let w=!1;this._outputColorSpace=$e;let B=0,S=0,v=null,D=-1,O=null;const L=new fe,N=new fe;let k=null;const W=new jt(0);let j=0,G=e.width,et=e.height,nt=1,_t=null,Dt=null;const Zt=new fe(0,0,G,et),Jt=new fe(0,0,G,et);let Xt=!1;const Y=new al;let J=!1,pt=!1;const Nt=new re,Mt=new U,kt=new fe,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function ae(){return v===null?nt:1}let C=n;function Vt(b,I){return e.getContext(b,I)}try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qa}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",mt,!1),C===null){const I="webgl2";if(C=Vt(I,b),C===null)throw Vt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw b("WebGLRenderer: "+b.message),b}let Gt,ie,gt,oe,yt,It,T,_,z,q,Z,X,bt,lt,Et,vt,tt,st,Rt,At,ft,Pt,P,ht;function at(){Gt=new Dd(C),Gt.init(),Pt=new dm(C,Gt),ie=new Sd(C,Gt,t,Pt),gt=new um(C,Gt),ie.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),oe=new Ud(C),yt=new Jp,It=new fm(C,Gt,gt,yt,ie,Pt,oe),T=new Ed(E),_=new Pd(E),z=new Oh(C),P=new bd(C,z),q=new Ld(C,z,oe,P),Z=new Fd(C,q,z,oe),Rt=new Nd(C,ie,It),vt=new yd(yt),X=new Zp(E,T,_,Gt,ie,P,vt),bt=new vm(E,yt),lt=new tm,Et=new am(Gt),st=new vd(E,T,_,gt,Z,p,l),tt=new lm(E,Z,ie),ht=new bm(C,oe,ie,gt),At=new Md(C,Gt,oe),ft=new Id(C,Gt,oe),oe.programs=X.programs,E.capabilities=ie,E.extensions=Gt,E.properties=yt,E.renderLists=lt,E.shadowMap=tt,E.state=gt,E.info=oe}at();const ot=new gm(E,C);this.xr=ot,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(b){b!==void 0&&(nt=b,this.setSize(G,et,!1))},this.getSize=function(b){return b.set(G,et)},this.setSize=function(b,I,V=!0){if(ot.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,et=I,e.width=Math.floor(b*nt),e.height=Math.floor(I*nt),V===!0&&(e.style.width=b+"px",e.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(G*nt,et*nt).floor()},this.setDrawingBufferSize=function(b,I,V){G=b,et=I,nt=V,e.width=Math.floor(b*V),e.height=Math.floor(I*V),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Zt)},this.setViewport=function(b,I,V,H){b.isVector4?Zt.set(b.x,b.y,b.z,b.w):Zt.set(b,I,V,H),gt.viewport(L.copy(Zt).multiplyScalar(nt).round())},this.getScissor=function(b){return b.copy(Jt)},this.setScissor=function(b,I,V,H){b.isVector4?Jt.set(b.x,b.y,b.z,b.w):Jt.set(b,I,V,H),gt.scissor(N.copy(Jt).multiplyScalar(nt).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(b){gt.setScissorTest(Xt=b)},this.setOpaqueSort=function(b){_t=b},this.setTransparentSort=function(b){Dt=b},this.getClearColor=function(b){return b.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,V=!0){let H=0;if(b){let F=!1;if(v!==null){const rt=v.texture.format;F=x.has(rt)}if(F){const rt=v.texture.type,ut=g.has(rt),xt=st.getClearColor(),dt=st.getClearAlpha(),wt=xt.r,Ct=xt.g,St=xt.b;ut?(m[0]=wt,m[1]=Ct,m[2]=St,m[3]=dt,C.clearBufferuiv(C.COLOR,0,m)):(d[0]=wt,d[1]=Ct,d[2]=St,d[3]=dt,C.clearBufferiv(C.COLOR,0,d))}else H|=C.COLOR_BUFFER_BIT}I&&(H|=C.DEPTH_BUFFER_BIT),V&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),st.dispose(),lt.dispose(),Et.dispose(),yt.dispose(),T.dispose(),_.dispose(),Z.dispose(),P.dispose(),ht.dispose(),X.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",fo),ot.removeEventListener("sessionend",po),Yn.stop()};function it(b){b.preventDefault(),Po("WebGLRenderer: Context Lost."),w=!0}function K(){Po("WebGLRenderer: Context Restored."),w=!1;const b=oe.autoReset,I=tt.enabled,V=tt.autoUpdate,H=tt.needsUpdate,F=tt.type;at(),oe.autoReset=b,tt.enabled=I,tt.autoUpdate=V,tt.needsUpdate=H,tt.type=F}function mt(b){de("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Lt(b){const I=b.target;I.removeEventListener("dispose",Lt),se(I)}function se(b){Qt(b),yt.remove(b)}function Qt(b){const I=yt.get(b).programs;I!==void 0&&(I.forEach(function(V){X.releaseProgram(V)}),b.isShaderMaterial&&X.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,V,H,F,rt){I===null&&(I=be);const ut=F.isMesh&&F.matrixWorld.determinant()<0,xt=Dl(b,I,V,H,F);gt.setMaterial(H,ut);let dt=V.index,wt=1;if(H.wireframe===!0){if(dt=q.getWireframeAttribute(V),dt===void 0)return;wt=2}const Ct=V.drawRange,St=V.attributes.position;let Ht=Ct.start*wt,te=(Ct.start+Ct.count)*wt;rt!==null&&(Ht=Math.max(Ht,rt.start*wt),te=Math.min(te,(rt.start+rt.count)*wt)),dt!==null?(Ht=Math.max(Ht,0),te=Math.min(te,dt.count)):St!=null&&(Ht=Math.max(Ht,0),te=Math.min(te,St.count));const he=te-Ht;if(he<0||he===1/0)return;P.setup(F,H,xt,V,dt);let ue,ne=At;if(dt!==null&&(ue=z.get(dt),ne=ft,ne.setIndex(ue)),F.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*ae()),ne.setMode(C.LINES)):ne.setMode(C.TRIANGLES);else if(F.isLine){let Tt=H.linewidth;Tt===void 0&&(Tt=1),gt.setLineWidth(Tt*ae()),F.isLineSegments?ne.setMode(C.LINES):F.isLineLoop?ne.setMode(C.LINE_LOOP):ne.setMode(C.LINE_STRIP)}else F.isPoints?ne.setMode(C.POINTS):F.isSprite&&ne.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)fr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ne.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Tt=F._multiDrawStarts,ce=F._multiDrawCounts,Yt=F._multiDrawCount,ze=dt?z.get(dt).bytesPerElement:1,mi=yt.get(H).currentProgram.getUniforms();for(let ke=0;ke<Yt;ke++)mi.setValue(C,"_gl_DrawID",ke),ne.render(Tt[ke]/ze,ce[ke])}else if(F.isInstancedMesh)ne.renderInstances(Ht,he,F.count);else if(V.isInstancedBufferGeometry){const Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ce=Math.min(V.instanceCount,Tt);ne.renderInstances(Ht,he,ce)}else ne.render(Ht,he)};function an(b,I,V){b.transparent===!0&&b.side===un&&b.forceSinglePass===!1?(b.side=De,b.needsUpdate=!0,vr(b,I,V),b.side=Rn,b.needsUpdate=!0,vr(b,I,V),b.side=un):vr(b,I,V)}this.compile=function(b,I,V=null){V===null&&(V=b),y=Et.get(V),y.init(I),R.push(y),V.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(y.pushLight(F),F.castShadow&&y.pushShadow(F))}),b!==V&&b.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(y.pushLight(F),F.castShadow&&y.pushShadow(F))}),y.setupLights();const H=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const rt=F.material;if(rt)if(Array.isArray(rt))for(let ut=0;ut<rt.length;ut++){const xt=rt[ut];an(xt,V,F),H.add(xt)}else an(rt,V,F),H.add(rt)}),y=R.pop(),H},this.compileAsync=function(b,I,V=null){const H=this.compile(b,I,V);return new Promise(F=>{function rt(){if(H.forEach(function(ut){yt.get(ut).currentProgram.isReady()&&H.delete(ut)}),H.size===0){F(b);return}setTimeout(rt,10)}Gt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Je=null;function Pl(b){Je&&Je(b)}function fo(){Yn.stop()}function po(){Yn.start()}const Yn=new hl;Yn.setAnimationLoop(Pl),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(b){Je=b,ot.setAnimationLoop(b),b===null?Yn.stop():Yn.start()},ot.addEventListener("sessionstart",fo),ot.addEventListener("sessionend",po),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(I),I=ot.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,I,v),y=Et.get(b,R.length),y.init(I),R.push(y),Nt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Y.setFromProjectionMatrix(Nt,dn,I.reversedDepth),pt=this.localClippingEnabled,J=vt.init(this.clippingPlanes,pt),M=lt.get(b,A.length),M.init(),A.push(M),ot.enabled===!0&&ot.isPresenting===!0){const rt=E.xr.getDepthSensingMesh();rt!==null&&gs(rt,I,-1/0,E.sortObjects)}gs(b,I,0,E.sortObjects),M.finish(),E.sortObjects===!0&&M.sort(_t,Dt),zt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,zt&&st.addToRenderList(M,b),this.info.render.frame++,J===!0&&vt.beginShadows();const V=y.state.shadowsArray;tt.render(V,b,I),J===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=M.opaque,F=M.transmissive;if(y.setupLights(),I.isArrayCamera){const rt=I.cameras;if(F.length>0)for(let ut=0,xt=rt.length;ut<xt;ut++){const dt=rt[ut];xo(H,F,b,dt)}zt&&st.render(b);for(let ut=0,xt=rt.length;ut<xt;ut++){const dt=rt[ut];mo(M,b,dt,dt.viewport)}}else F.length>0&&xo(H,F,b,I),zt&&st.render(b),mo(M,b,I);v!==null&&S===0&&(It.updateMultisampleRenderTarget(v),It.updateRenderTargetMipmap(v)),b.isScene===!0&&b.onAfterRender(E,b,I),P.resetDefaultState(),D=-1,O=null,R.pop(),R.length>0?(y=R[R.length-1],J===!0&&vt.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?M=A[A.length-1]:M=null};function gs(b,I,V,H){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)y.pushLight(b),b.castShadow&&y.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){H&&kt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Nt);const ut=Z.update(b),xt=b.material;xt.visible&&M.push(b,ut,xt,V,kt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const ut=Z.update(b),xt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),kt.copy(b.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),kt.copy(ut.boundingSphere.center)),kt.applyMatrix4(b.matrixWorld).applyMatrix4(Nt)),Array.isArray(xt)){const dt=ut.groups;for(let wt=0,Ct=dt.length;wt<Ct;wt++){const St=dt[wt],Ht=xt[St.materialIndex];Ht&&Ht.visible&&M.push(b,ut,Ht,V,kt.z,St)}}else xt.visible&&M.push(b,ut,xt,V,kt.z,null)}}const rt=b.children;for(let ut=0,xt=rt.length;ut<xt;ut++)gs(rt[ut],I,V,H)}function mo(b,I,V,H){const{opaque:F,transmissive:rt,transparent:ut}=b;y.setupLightsView(V),J===!0&&vt.setGlobalState(E.clippingPlanes,V),H&&gt.viewport(L.copy(H)),F.length>0&&_r(F,I,V),rt.length>0&&_r(rt,I,V),ut.length>0&&_r(ut,I,V),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function xo(b,I,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[H.id]===void 0&&(y.state.transmissionRenderTarget[H.id]=new pn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Hi:Cn,minFilter:Vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const rt=y.state.transmissionRenderTarget[H.id],ut=H.viewport||L;rt.setSize(ut.z*E.transmissionResolutionScale,ut.w*E.transmissionResolutionScale);const xt=E.getRenderTarget(),dt=E.getActiveCubeFace(),wt=E.getActiveMipmapLevel();E.setRenderTarget(rt),E.getClearColor(W),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),zt&&st.render(V);const Ct=E.toneMapping;E.toneMapping=Hn;const St=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),J===!0&&vt.setGlobalState(E.clippingPlanes,H),_r(b,V,H),It.updateMultisampleRenderTarget(rt),It.updateRenderTargetMipmap(rt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let te=0,he=I.length;te<he;te++){const ue=I[te],{object:ne,geometry:Tt,material:ce,group:Yt}=ue;if(ce.side===un&&ne.layers.test(H.layers)){const ze=ce.side;ce.side=De,ce.needsUpdate=!0,go(ne,V,H,Tt,ce,Yt),ce.side=ze,ce.needsUpdate=!0,Ht=!0}}Ht===!0&&(It.updateMultisampleRenderTarget(rt),It.updateRenderTargetMipmap(rt))}E.setRenderTarget(xt,dt,wt),E.setClearColor(W,j),St!==void 0&&(H.viewport=St),E.toneMapping=Ct}function _r(b,I,V){const H=I.isScene===!0?I.overrideMaterial:null;for(let F=0,rt=b.length;F<rt;F++){const ut=b[F],{object:xt,geometry:dt,group:wt}=ut;let Ct=ut.material;Ct.allowOverride===!0&&H!==null&&(Ct=H),xt.layers.test(V.layers)&&go(xt,I,V,dt,Ct,wt)}}function go(b,I,V,H,F,rt){b.onBeforeRender(E,I,V,H,F,rt),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(E,I,V,H,b,rt),F.transparent===!0&&F.side===un&&F.forceSinglePass===!1?(F.side=De,F.needsUpdate=!0,E.renderBufferDirect(V,I,H,F,b,rt),F.side=Rn,F.needsUpdate=!0,E.renderBufferDirect(V,I,H,F,b,rt),F.side=un):E.renderBufferDirect(V,I,H,F,b,rt),b.onAfterRender(E,I,V,H,F,rt)}function vr(b,I,V){I.isScene!==!0&&(I=be);const H=yt.get(b),F=y.state.lights,rt=y.state.shadowsArray,ut=F.state.version,xt=X.getParameters(b,F.state,rt,I,V),dt=X.getProgramCacheKey(xt);let wt=H.programs;H.environment=b.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(b.isMeshStandardMaterial?_:T).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,wt===void 0&&(b.addEventListener("dispose",Lt),wt=new Map,H.programs=wt);let Ct=wt.get(dt);if(Ct!==void 0){if(H.currentProgram===Ct&&H.lightsStateVersion===ut)return vo(b,xt),Ct}else xt.uniforms=X.getUniforms(b),b.onBeforeCompile(xt,E),Ct=X.acquireProgram(xt,dt),wt.set(dt,Ct),H.uniforms=xt.uniforms;const St=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(St.clippingPlanes=vt.uniform),vo(b,xt),H.needsLights=Il(b),H.lightsStateVersion=ut,H.needsLights&&(St.ambientLightColor.value=F.state.ambient,St.lightProbe.value=F.state.probe,St.directionalLights.value=F.state.directional,St.directionalLightShadows.value=F.state.directionalShadow,St.spotLights.value=F.state.spot,St.spotLightShadows.value=F.state.spotShadow,St.rectAreaLights.value=F.state.rectArea,St.ltc_1.value=F.state.rectAreaLTC1,St.ltc_2.value=F.state.rectAreaLTC2,St.pointLights.value=F.state.point,St.pointLightShadows.value=F.state.pointShadow,St.hemisphereLights.value=F.state.hemi,St.directionalShadowMap.value=F.state.directionalShadowMap,St.directionalShadowMatrix.value=F.state.directionalShadowMatrix,St.spotShadowMap.value=F.state.spotShadowMap,St.spotLightMatrix.value=F.state.spotLightMatrix,St.spotLightMap.value=F.state.spotLightMap,St.pointShadowMap.value=F.state.pointShadowMap,St.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ct,H.uniformsList=null,Ct}function _o(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=ts.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function vo(b,I){const V=yt.get(b);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function Dl(b,I,V,H,F){I.isScene!==!0&&(I=be),It.resetTextureUnits();const rt=I.fog,ut=H.isMeshStandardMaterial?I.environment:null,xt=v===null?E.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Vi,dt=(H.isMeshStandardMaterial?_:T).get(H.envMap||ut),wt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ct=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),St=!!V.morphAttributes.position,Ht=!!V.morphAttributes.normal,te=!!V.morphAttributes.color;let he=Hn;H.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(he=E.toneMapping);const ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=ue!==void 0?ue.length:0,Tt=yt.get(H),ce=y.state.lights;if(J===!0&&(pt===!0||b!==O)){const we=b===O&&H.id===D;vt.setState(H,b,we)}let Yt=!1;H.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ce.state.version||Tt.outputColorSpace!==xt||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==dt||H.fog===!0&&Tt.fog!==rt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==vt.numPlanes||Tt.numIntersection!==vt.numIntersection)||Tt.vertexAlphas!==wt||Tt.vertexTangents!==Ct||Tt.morphTargets!==St||Tt.morphNormals!==Ht||Tt.morphColors!==te||Tt.toneMapping!==he||Tt.morphTargetsCount!==ne)&&(Yt=!0):(Yt=!0,Tt.__version=H.version);let ze=Tt.currentProgram;Yt===!0&&(ze=vr(H,I,F));let mi=!1,ke=!1,Yi=!1;const le=ze.getUniforms(),Ne=Tt.uniforms;if(gt.useProgram(ze.program)&&(mi=!0,ke=!0,Yi=!0),H.id!==D&&(D=H.id,ke=!0),mi||O!==b){gt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),le.setValue(C,"projectionMatrix",b.projectionMatrix),le.setValue(C,"viewMatrix",b.matrixWorldInverse);const Fe=le.map.cameraPosition;Fe!==void 0&&Fe.setValue(C,Mt.setFromMatrixPosition(b.matrixWorld)),ie.logarithmicDepthBuffer&&le.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&le.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),O!==b&&(O=b,ke=!0,Yi=!0)}if(F.isSkinnedMesh){le.setOptional(C,F,"bindMatrix"),le.setOptional(C,F,"bindMatrixInverse");const we=F.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),le.setValue(C,"boneTexture",we.boneTexture,It))}F.isBatchedMesh&&(le.setOptional(C,F,"batchingTexture"),le.setValue(C,"batchingTexture",F._matricesTexture,It),le.setOptional(C,F,"batchingIdTexture"),le.setValue(C,"batchingIdTexture",F._indirectTexture,It),le.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&le.setValue(C,"batchingColorTexture",F._colorsTexture,It));const qe=V.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&Rt.update(F,V,ze),(ke||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,le.setValue(C,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ne.envMap.value=dt,Ne.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&I.environment!==null&&(Ne.envMapIntensity.value=I.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=Sm()),ke&&(le.setValue(C,"toneMappingExposure",E.toneMappingExposure),Tt.needsLights&&Ll(Ne,Yi),rt&&H.fog===!0&&bt.refreshFogUniforms(Ne,rt),bt.refreshMaterialUniforms(Ne,H,nt,et,y.state.transmissionRenderTarget[b.id]),ts.upload(C,_o(Tt),Ne,It)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ts.upload(C,_o(Tt),Ne,It),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&le.setValue(C,"center",F.center),le.setValue(C,"modelViewMatrix",F.modelViewMatrix),le.setValue(C,"normalMatrix",F.normalMatrix),le.setValue(C,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const we=H.uniformsGroups;for(let Fe=0,_s=we.length;Fe<_s;Fe++){const $n=we[Fe];ht.update($n,ze),ht.bind($n,ze)}}return ze}function Ll(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Il(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(b,I,V){const H=yt.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),yt.get(b.texture).__webglTexture=I,yt.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){const V=yt.get(b);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0};const Ul=C.createFramebuffer();this.setRenderTarget=function(b,I=0,V=0){v=b,B=I,S=V;let H=!0,F=null,rt=!1,ut=!1;if(b){const dt=yt.get(b);if(dt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(C.FRAMEBUFFER,null),H=!1;else if(dt.__webglFramebuffer===void 0)It.setupRenderTarget(b);else if(dt.__hasExternalTextures)It.rebindTextures(b,yt.get(b.texture).__webglTexture,yt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const St=b.depthTexture;if(dt.__boundDepthTexture!==St){if(St!==null&&yt.has(St)&&(b.width!==St.image.width||b.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(b)}}const wt=b.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ut=!0);const Ct=yt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ct[I])?F=Ct[I][V]:F=Ct[I],rt=!0):b.samples>0&&It.useMultisampledRTT(b)===!1?F=yt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ct)?F=Ct[V]:F=Ct,L.copy(b.viewport),N.copy(b.scissor),k=b.scissorTest}else L.copy(Zt).multiplyScalar(nt).floor(),N.copy(Jt).multiplyScalar(nt).floor(),k=Xt;if(V!==0&&(F=Ul),gt.bindFramebuffer(C.FRAMEBUFFER,F)&&H&&gt.drawBuffers(b,F),gt.viewport(L),gt.scissor(N),gt.setScissorTest(k),rt){const dt=yt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,V)}else if(ut){const dt=I;for(let wt=0;wt<b.textures.length;wt++){const Ct=yt.get(b.textures[wt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+wt,Ct.__webglTexture,V,dt)}}else if(b!==null&&V!==0){const dt=yt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,dt.__webglTexture,V)}D=-1},this.readRenderTargetPixels=function(b,I,V,H,F,rt,ut,xt=0){if(!(b&&b.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt){gt.bindFramebuffer(C.FRAMEBUFFER,dt);try{const wt=b.textures[xt],Ct=wt.format,St=wt.type;if(!ie.textureFormatReadable(Ct)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(St)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-H&&V>=0&&V<=b.height-F&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+xt),C.readPixels(I,V,H,F,Pt.convert(Ct),Pt.convert(St),rt))}finally{const wt=v!==null?yt.get(v).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(b,I,V,H,F,rt,ut,xt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt)if(I>=0&&I<=b.width-H&&V>=0&&V<=b.height-F){gt.bindFramebuffer(C.FRAMEBUFFER,dt);const wt=b.textures[xt],Ct=wt.format,St=wt.type;if(!ie.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.bufferData(C.PIXEL_PACK_BUFFER,rt.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+xt),C.readPixels(I,V,H,F,Pt.convert(Ct),Pt.convert(St),0);const te=v!==null?yt.get(v).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,te);const he=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await k0(C,he,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,rt),C.deleteBuffer(Ht),C.deleteSync(he),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,V=0){const H=Math.pow(2,-V),F=Math.floor(b.image.width*H),rt=Math.floor(b.image.height*H),ut=I!==null?I.x:0,xt=I!==null?I.y:0;It.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,ut,xt,F,rt),gt.unbindTexture()};const Nl=C.createFramebuffer(),Fl=C.createFramebuffer();this.copyTextureToTexture=function(b,I,V=null,H=null,F=0,rt=null){rt===null&&(F!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=F,F=0):rt=0);let ut,xt,dt,wt,Ct,St,Ht,te,he;const ue=b.isCompressedTexture?b.mipmaps[rt]:b.image;if(V!==null)ut=V.max.x-V.min.x,xt=V.max.y-V.min.y,dt=V.isBox3?V.max.z-V.min.z:1,wt=V.min.x,Ct=V.min.y,St=V.isBox3?V.min.z:0;else{const qe=Math.pow(2,-F);ut=Math.floor(ue.width*qe),xt=Math.floor(ue.height*qe),b.isDataArrayTexture?dt=ue.depth:b.isData3DTexture?dt=Math.floor(ue.depth*qe):dt=1,wt=0,Ct=0,St=0}H!==null?(Ht=H.x,te=H.y,he=H.z):(Ht=0,te=0,he=0);const ne=Pt.convert(I.format),Tt=Pt.convert(I.type);let ce;I.isData3DTexture?(It.setTexture3D(I,0),ce=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(It.setTexture2DArray(I,0),ce=C.TEXTURE_2D_ARRAY):(It.setTexture2D(I,0),ce=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);const Yt=C.getParameter(C.UNPACK_ROW_LENGTH),ze=C.getParameter(C.UNPACK_IMAGE_HEIGHT),mi=C.getParameter(C.UNPACK_SKIP_PIXELS),ke=C.getParameter(C.UNPACK_SKIP_ROWS),Yi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ue.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ue.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ct),C.pixelStorei(C.UNPACK_SKIP_IMAGES,St);const le=b.isDataArrayTexture||b.isData3DTexture,Ne=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){const qe=yt.get(b),we=yt.get(I),Fe=yt.get(qe.__renderTarget),_s=yt.get(we.__renderTarget);gt.bindFramebuffer(C.READ_FRAMEBUFFER,Fe.__webglFramebuffer),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let $n=0;$n<dt;$n++)le&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.get(b).__webglTexture,F,St+$n),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.get(I).__webglTexture,rt,he+$n)),C.blitFramebuffer(wt,Ct,ut,xt,Ht,te,ut,xt,C.DEPTH_BUFFER_BIT,C.NEAREST);gt.bindFramebuffer(C.READ_FRAMEBUFFER,null),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||yt.has(b)){const qe=yt.get(b),we=yt.get(I);gt.bindFramebuffer(C.READ_FRAMEBUFFER,Nl),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Fl);for(let Fe=0;Fe<dt;Fe++)le?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qe.__webglTexture,F,St+Fe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,qe.__webglTexture,F),Ne?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.__webglTexture,rt,he+Fe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,we.__webglTexture,rt),F!==0?C.blitFramebuffer(wt,Ct,ut,xt,Ht,te,ut,xt,C.COLOR_BUFFER_BIT,C.NEAREST):Ne?C.copyTexSubImage3D(ce,rt,Ht,te,he+Fe,wt,Ct,ut,xt):C.copyTexSubImage2D(ce,rt,Ht,te,wt,Ct,ut,xt);gt.bindFramebuffer(C.READ_FRAMEBUFFER,null),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ne?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(ce,rt,Ht,te,he,ut,xt,dt,ne,Tt,ue.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(ce,rt,Ht,te,he,ut,xt,dt,ne,ue.data):C.texSubImage3D(ce,rt,Ht,te,he,ut,xt,dt,ne,Tt,ue):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,rt,Ht,te,ut,xt,ne,Tt,ue.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,rt,Ht,te,ue.width,ue.height,ne,ue.data):C.texSubImage2D(C.TEXTURE_2D,rt,Ht,te,ut,xt,ne,Tt,ue);C.pixelStorei(C.UNPACK_ROW_LENGTH,Yt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ze),C.pixelStorei(C.UNPACK_SKIP_PIXELS,mi),C.pixelStorei(C.UNPACK_SKIP_ROWS,ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Yi),rt===0&&I.generateMipmaps&&C.generateMipmap(ce),gt.unbindTexture()},this.initRenderTarget=function(b){yt.get(b).__webglFramebuffer===void 0&&It.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?It.setTextureCube(b,0):b.isData3DTexture?It.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?It.setTexture2DArray(b,0):It.setTexture2D(b,0),gt.unbindTexture()},this.resetState=function(){B=0,S=0,v=null,gt.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}function Em(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Be;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Mc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][f]);const x=Mc(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Mc(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new Xe(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,p=h.count;f<p;f++)for(let x=0;x<e;x++){const g=h.getComponent(f,x);o.setComponent(f+u,x,g)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}class Me{pieces=[];add(t,e,n=[0,0,0],r=[0,0,0]){const s=t.index?t.toNonIndexed():t,a=new jt().setRGB((e>>16&255)/255,(e>>8&255)/255,(e&255)/255),o=new Float32Array(s.getAttribute("position").count*3);for(let l=0;l<o.length;l+=3)o[l]=a.r,o[l+1]=a.g,o[l+2]=a.b;return s.setAttribute("tones",new Xe(o,3)),s.deleteAttribute("uv"),s.applyQuaternion(new Ie().setFromEuler(new Ue(...r,"YXZ"))),s.translate(...n),this.pieces.push(s),this}orb(t,e,n,r){return this.add(new fi(.5,14,10).scale(...n),t,e,r)}box(t,e,n,r){return this.add(new Pn(...n),t,e,r)}strip(t,e,n,r){const s=new U(...n).sub(new U(...e)),a=s.length(),o=new U(...e).lerp(new U(...n),.5),l=new Ie().setFromUnitVectors(new U(0,1,0),s.normalize());return this.add(new Pn(r,a+.004,.005).applyQuaternion(l),t,o.toArray())}patch(t,e,n,r){const s=new Be;return s.setAttribute("position",new ve([...e,...n,...r,...e,...r,...n],3)),s.computeVertexNormals(),this.add(s,t)}form(t,e,n=0,r=0){const s=new Be,a=[],o=[],l=30;return e.forEach(([c,h,u,f],p)=>{for(let x=0;x<l;x++){const g=x/l*2*Math.PI,m=(Math.sin(11*g+4*c)+.4*Math.sin(17*g-13*c))*r;if(a.push(n+Math.sin(g)*(h*.5+m),c,(f||0)+Math.cos(g)*(u*.5+m)),p>0){const d=(p-1)*l+x,M=(p-1)*l+(x+1)%l;o.push(d,M,d+l,d+l,M,M+l)}}}),s.setAttribute("position",new ve(a,3)),s.setIndex(o),s.computeVertexNormals(),this.add(s,t)}join(t,e,n=[0,0,0]){const r=Em(this.pieces,!1),s=new ye(r,e);return s.position.set(...n),t.add(s),s}}const ml=[{name:"Áo vàng",top:15114806,trim:16768422,skin:13472881,hair:2694173,cut:"bun"},{name:"Áo xanh ngọc",top:2136983,trim:1332049,skin:12090202,hair:1776418,cut:"part",glasses:!0},{name:"Tai nghe đỏ",top:10044235,trim:5708070,skin:15053457,hair:2235427,cut:"bob",phones:16660787},{name:"Áo tím",top:11175637,trim:14866687,skin:14132609,hair:3613483,cut:"part",glasses:!0},{name:"Áo xanh lá",top:6655306,trim:12701847,skin:11365456,hair:2431003,cut:"bun"},{name:"Kế hoạch",top:5732520,trim:14807039,skin:13735285,hair:1513251,cut:"short",phones:3160131},{name:"Kiểm thử",top:12223587,trim:7362383,skin:15119513,hair:3748411,cut:"bob",glasses:!0},{name:"Thiết kế",top:6519671,trim:10662588,skin:11499094,hair:1840662,cut:"short"},{name:"Tài liệu",top:14079420,trim:7100759,skin:14260603,hair:3415062,cut:"bun",glasses:!0},{name:"Vận hành",top:4677789,trim:2636648,skin:13670516,hair:1447452,cut:"part"}],xl=i=>{const t=di.find(e=>e.key===i);if(!t)throw Error("Unknown night shift seat: "+i);return t};class Ha extends Me{orb(t,e,n,r){return this.add(new fi(.5,10,7).scale(...n),t,e,r)}between(t,e,n,r,s){const a=new U(...e),o=new U(...n),l=o.clone().sub(a),c=new Oi(s,r,l.length(),12,1);return c.applyQuaternion(new Ie().setFromUnitVectors(new U(0,1,0),l.normalize())),this.add(c,t,a.lerp(o,.5).toArray())}}function gl(i,t){const{skin:e,hair:n,cut:r,glasses:s,phones:a}=i,o=new Ha,l=r==="bob"||r==="bun";o.form(e,[[-.119,.039,.07,.045],[-.109,l?.085:.109,.118,.026],[-.085,.13,.148,.015],[-.046,.155,.174,.005],[-.012,.166,.178,-.002],[.048,.168,.177,-.009],[.086,.135,.149,-.016],[.115,.083,.094,-.02],[.121,.017,.027,-.018]]),o.orb(n,[0,.067,-.028],[.191,.142,.203]),o.orb(n,[0,-.008,-.062],[.174,.199,.115]),o.orb(e,[0,-.024,.087],[.023,.05,.024],[.22,0,0]),o.orb(8735554,[0,-.064,.089],[.052,.008,.005]),o.orb(12286058,[0,-.069,.087],[.042,.007,.006]);const c=(t%3-1)*.11;for(const h of[-1,1])o.orb(e,[h*.084,-.021,-.002],[.03,.058,.031]),o.orb(15851471,[h*.033,-.005,.081],[.037,.011,.006],[0,h*.32,0]),o.orb(3352104,[h*.033,-.006,.084],[.013,.012,.006]),o.orb(n,[h*.033,.013,.08],[.045,.008,.008],[0,h*.27,h*c]),o.orb(n,[h*.076,.034,-.007],[.028,.109,.092]),s&&(o.add(new mr(.026,.0027,5,18).scale(1.19,.841,1),2304312,[h*.035,-.004,.094],[0,h*.11,0]),o.strip(2632757,[h*.068,0,.092],[h*.09,0,.001],.006)),r==="bob"&&(o.orb(n,[0,-.074,-.078],[.205,.242,.106]),o.orb(n,[h*.086,-.065,-.013],[.046,.258,.144],[.049,h*.12,-h*.08])),a&&(o.orb(2369582,[h*.099,-.012,0],[.05,.112,.107]),o.orb(a,[h*.118,-.012,.002],[.034,.088,.085]),o.orb(3158333,[h*.134,-.012,.002],[.006,.044,.045]));if(s&&o.box(2238769,[0,-.001,.097],[.018,.005,.005]),a&&o.add(new mr(.106,.012,7,22,Math.PI).scale(1,1.37,1),a),r==="bun"&&o.orb(n,[0,.079,-.118],[.108,.124,.116]),(r==="part"||r==="bob")&&o.orb(n,[.022,.072,.049],[.142,.067,.081],[.022,.13,-.307]),r==="short")for(let h=-3;h<=3;h++)o.orb(n,[h*.021,.085,.034],[.049,.088,.083],[.31,0,-.17]);return o}function Tm(i,t,e){const n=ml[e],{top:r,trim:s,skin:a}=n,o=new rn;o.name="Ca trực · "+n.name,i.scene.add(o);const l=ns[e],c=g=>{const m=xl(g);o.userData.seat=g,o.position.set(Q(m.x),.006,$(m.z)),o.rotation.y=Math.PI+m.yaw};c(l);const h=new Ha,u=2370619;h.orb(u,[0,.596,.006],[.37,.212,.273]),h.form(r,[[.579,.34,.219],[.639,.365,.248],[.747,.34,.227,.013],[.913,.392,.25,.023],[1.042,.424,.227,.034],[1.073,.392,.195,.038],[1.112,.254,.173,.042],[1.136,.12,.096,.045]],0,.002),h.form(a,[[1.055,.139,.128,.048],[1.161,.124,.107,.058],[1.22,.11,.088,.062]]),h.patch(s,[-.075,1.095,.141],[.075,1.095,.141],[0,.986,.164]),h.box(2371127,[.115,.943,.14],[.08,.07,.012],[0,.37,0]),h.box(12043466,[.12,.94,.149],[.057,.025,.006],[0,.37,0]);const f=[];for(const g of[-1,1]){const m=g*.107;h.orb(u,[m,.589,.198],[.18,.181,.56],[.066,0,0]),h.between(u,[m,.565,.409],[m,.113,.443],.085,.067),h.orb(1448737,[m,.074,.493],[.151,.139,.267],[0,g*.085,0]);const d=[g*.192,1.023,.059],M=[g*.209,.806,.252];h.between(r,d,M,.08,.056).orb(r,d,[.14,.132,.136]),h.orb(s,M,[.119,.112,.105]);const y=new Ha;y.between(a,[0,0,0],[-g*.092,.006,.213],.047,.032),y.orb(a,[-g*.111,.005,.251],[.086,.049,.109],[0,-g*.274,0]);for(let R=0;R<4;R++)y.orb(a,[-g*.127+(R-1.5)*.017,-.001,.298],[.015,.016,.066],[.14,-g*.172,0]);const A=y.join(o,t,M);A.name="Cổ tay",f.push(A)}h.join(o,t);const p=gl(n,e).join(o,t,[0,1.29+.009*(e%3-1),.078]);p.name="Đầu";function x(g){const m=g+1.12*e,d=o.userData.seat.startsWith("team-")||o.userData.seat.startsWith("meet-");p.rotation.set((d?.196:.106)+.036*Math.sin(1.13*m),.178*Math.sin(.613*m)+.034*Math.cos(2*m),.034*Math.sin(m*.82),"YXZ"),f.forEach((M,y)=>{M.rotation.set(-.022+.017*Math.sin(m*(d?1.83:8.11)+y*1.4),.054*Math.sin(1.7*m+3*y),0)})}return x(0),{root:o,home:l,setSeat:c,animate:x}}function Am(i,t){const e=i.shader(null,.148,0,{TAILOR:1}),n=ns.map((a,o)=>Tm(i,e,o)),r=new Set([...ns,ta,"meet-0-1-1","meet-0--1-3"]);for(const a of r){const o=xl(a);i.bake.light(Q(o.x),$(o.z),1.77,.212,[.83,.882,1])}const s=(a,o)=>{const l=n.map(c=>c.home);for(const[c,h]of o)l[c]=h;if(new Set(l).size!==l.length)throw Error("Overlapping night shift seats");t.add(a,()=>{for(const[c,h]of o)n[c].setSeat(h)},()=>{for(const[c]of o)n[c].setSeat(n[c].home)})};return s(["seat-swap","Dãy D 10 và D 11","Khó","Người áo vàng và người áo xanh ngọc đổi ghế cho nhau ở hai đầu dãy.",[368.3,78,368.3,99,1.19]],[[0,n[1].home],[1,n[0].home]]),s(["one-row-over","Dãy D 13 và D 14","Vừa","Người đeo tai nghe đỏ chuyển từ D 13 sang đầu dãy D 14.",[469.3,78,469.3,99,1.16]],[[2,ta]]),s(["late-meeting","Phòng Mộc","Dễ","Hai người áo tím và áo xanh lá rời khu bàn nhóm để họp trong phòng Mộc.",[481,81,479,49,1.19]],[[3,"meet-0-1-1"],[4,"meet-0--1-3"]]),t.checks.push(()=>n.flatMap(a=>[...a.root.position,a.root.rotation.y])),{roots:n.map(a=>a.root),animate:a=>n.forEach(o=>o.animate(a))}}function wm(i,t){const e={...ml[[7,3,5,1,2][t]],skin:[11040085,13997950,13473920,11236182,15052439][t],phones:void 0,glasses:t===3},n=new rn;return gl(e,t).join(n,i.shader(null,.145,0,{TAILOR:1})),n}const Rm=Promise.resolve(),_l=wm;function Ze(i){let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,t|1);return e=e+Math.imul(e^e>>>7,e|61)^e,((e^e>>>14)>>>0)/4294967296}}class Cm{constructor(t,e,n=.55){if(this.items=t,this.chance=n,new Set(t.map(r=>r.id)).size!==t.length)throw Error("Duplicate anomaly id");this.rng=Ze(e)}items;chance;current=null;last=null;rng;elapsed=0;reseed(t){this.clear(),this.last=null,this.rng=Ze(t)}clear(){this.current?.reset(),this.current=null,this.elapsed=0}activate(t){if(this.clear(),!t)return null;const e=this.items.find(n=>n.id===t);if(!e)throw Error("Unknown anomaly: "+t);return this.current=e,e.apply(),e.tick?.(0),this.last=e.id,e.id}next(t){if(this.clear(),this.rng()>=this.chance)return null;const e=this.items.filter(n=>n.id!==this.last&&n.condition(t));return this.activate(e[Math.floor(this.rng()*e.length)]?.id??null)}update(t){this.elapsed+=t,this.current?.tick?.(this.elapsed)}}const Pm=""+new URL("night-city-B1MS-XV3.png",import.meta.url).href,cn=1424,ei=572,ri=new fe(Q(0),$(0),qt*712,qt*286);class Dm{pixels=new Float32Array(cn*ei*4);contact=new Uint8Array(cn*ei).fill(255);desk(t,e,n,r,s,a=.24){const o=(t-ri.x)*2/qt,l=(e-ri.y)*2/qt,c=n/qt,h=r/qt,u=a*2/qt;for(let f=Math.max(0,Math.floor(l-h-u));f<Math.min(ei,l+h+u);f++)for(let p=Math.max(0,Math.floor(o-c-u));p<Math.min(cn,o+c+u);p++){const x=Math.max(0,Math.abs(p+.5-o)-c),g=Math.max(0,Math.abs(f+.5-l)-h),m=Math.max(0,1-Math.sqrt(x*x+g*g)/u);this.contact[f*cn+p]*=1-s*m*m}}contactMap(){const t=new pr(this.contact,cn,ei,ds);return t.magFilter=t.minFilter=Pe,t.needsUpdate=!0,t}constructor(){for(let t=3;t<this.pixels.length;t+=4)this.pixels[t]=1}light(t,e,n,r,s=[.69,.88,1],a=1){const o=(t-ri.x)*2/qt,l=(e-ri.y)*2/qt,c=n*2/qt,h=c*a,u=Math.max(0,Math.floor(o-c)),f=Math.min(cn,Math.ceil(o+c)),p=Math.max(0,Math.floor(l-h)),x=Math.min(ei,Math.ceil(l+h));for(let g=p;g<x;g++)for(let m=u;m<f;m++){const d=((m-o)/c)**2+((g-l)/h)**2;if(d>=1)continue;const M=r*(1-d)**3/(1+d*3),y=(g*cn+m)*4;this.pixels[y]+=M*s[0],this.pixels[y+1]+=M*s[1],this.pixels[y+2]+=M*s[2]}}shadow(t,e,n,r,s=.4,a=.65){const o=(t-ri.x)*2/qt,l=(e-ri.y)*2/qt,c=n/qt,h=r/qt,u=s*2/qt,f=Math.max(0,Math.floor(o-c-u)),p=Math.min(cn,Math.ceil(o+c+u)),x=Math.max(0,Math.floor(l-h-u)),g=Math.min(ei,Math.ceil(l+h+u));for(let m=x;m<g;m++)for(let d=f;d<p;d++){const M=Math.max(0,Math.abs(d-o)-c),y=Math.max(0,Math.abs(m-l)-h),A=Math.min(1,Math.sqrt(M*M+y*y)/u);this.pixels[(m*cn+d)*4+3]*=1-a*(1-A*A*(3-2*A))}}finish(){const t=new Uint8Array(this.pixels.length);for(let n=0;n<t.length;n++)t[n]=Math.min(255,Math.max(0,this.pixels[n]*(n%4===3?255:140)));this.pixels=new Float32Array;const e=new pr(t,cn,ei,je);return e.magFilter=e.minFilter=Pe,e.needsUpdate=!0,e}}const Lm=`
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
`,Im=`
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
 float fog=1.-exp(-dist*(.017+.001*min(dist,30.)));
 fog*=1.-lum*.33;
 col=mix(col,vec3(.028,.084,.099),fog);
 gl_FragColor=vec4(col,alpha);
}
`;function Um(i,t=!1){const e=new jt().setRGB((i>>16&255)/255,(i>>8&255)/255,(i&255)/255);return t&&(e.r=-e.r-.001),e}function hi(i,t,e,n=!1){const r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);const s=new Lh(r);return n&&(s.wrapS=s.wrapT=is),s.anisotropy=4,s}const Sc={box:new Pn,cylinder:new Oi(.5,.5,1,12),stem:new Oi(.5,.5,1,6),round:new fi(.5,12,9),card:new qn,pot:new Oi(.5,.37,1,16),leaf:new fi(.5,6,4),tire:new mr(.4375,.0625,6,24)},vl=new re,Nm=new U,bl=new re().makeScale(0,0,0).setPosition(0,-100,0);class $s{constructor(t,e=0,n=0,r=0,s=0,a=!1){this.studio=t,this.dynamic=a,this.obj.position.set(e,n,r),this.obj.rotation.y=s}studio;dynamic;obj=new Oe;parts=[];get position(){return this.obj.position}get rotation(){return this.obj.rotation}get visible(){return this.obj.visible}set visible(t){this.obj.visible=t,this.sync()}sync(){this.obj.updateMatrix();for(const t of this.parts)t.batch&&(t.batch.setMatrixAt(t.i,this.obj.visible?vl.multiplyMatrices(this.obj.matrix,t.m):bl),t.batch.instanceMatrix.needsUpdate=!0)}part(t,e,n,r,s,a,o,l,c=0,h=0,u=0,f=!1,p){const x=new Ie().setFromEuler(new Ue(c,h,u,"YXZ")),g=new re().compose(new U(e,n,r),x,Nm.set(s,a,o)),m={who:this,m:g,c:Um(l,f),i:0};return this.parts.push(m),this.studio.enqueue(t,m,p),this}box(t,e,n,r,s,a,o,l=0,c=0,h=0,u=!1){return this.part("box",t,e,n,r,s,a,o,c,l,h,u)}bulb(t,e,n,r,s,a,o,l=0,c=0){return this.box(t,e,n,r,s,a,o,l,c,0,!0)}ell(t,e,n,r,s,a,o,l=0,c=0,h=0){return this.part("round",t,e,n,r,s,a,o,c,l,h)}cyl(t,e,n,r,s,a,o,l=0,c=0){return this.part("cylinder",t,e,n,r,s,a,o,l,0,c)}card(t,e,n,r,s,a,o=0,l=0,c=16777215){return this.part("card",t,e,n,r,s,1,c,l,o,0,!1,a)}rod(t,e,n,r){const s=new U(e[0]-t[0],e[1]-t[1],e[2]-t[2]),a=s.length(),o=new Ue().setFromQuaternion(new Ie().setFromUnitVectors(new U(0,1,0),s.normalize()),"YXZ");return this.part("stem",(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,n,a,n,r,o.x,o.y,o.z)}}class Fm{scene=new Va;bake=new Dm;rnd=Ze(1986);common={deskMap:{value:null},atlas:{value:null},extent:{value:ri},flash:{value:1},mirror:{value:null},reflection:{value:0},res:{value:new Kt(1,1)},high:{value:1},glowPos:{value:new U(0,-10,0)},glowTint:{value:new U},noiseMap:{value:hi(256,256,(t,e,n)=>{const r=t.createImageData(e,n);for(let s=0;s<r.data.length;s+=4)r.data[s]=r.data[s+1]=r.data[s+2]=this.rnd()*255,r.data[s+3]=255;t.putImageData(r,0,0)},!0)}};floors=new rn;glass=this.shader(null,0,0,{GLASS:1},!0);standard=this.shader();base=new $s(this);buckets=new Map;textures=new Map;constructor(){this.scene.background=new jt(725790),this.scene.add(this.floors)}shader(t=null,e=0,n=0,r={},s=!1){const a={...t?n?{SURFACE:1}:{PAINT:1}:{},...r};return new Le({vertexShader:Lm,fragmentShader:Im,defines:a,transparent:s,depthWrite:!s,side:r.GLASS?un:Rn,forceSinglePass:!0,uniforms:{...this.common,paint:{value:t},base:{value:new U(1,1,1)},power:{value:e},opacity:{value:1},frequency:{value:n||1}}})}label(t,e,n,r,s=.4,a=!1){return this.textures.has(t)||this.textures.set(t,this.shader(hi(e,n,r),s,0,{},a)),this.textures.get(t)}actor(t,e,n,r=0){return new $s(this,t,e,n,r,!0)}at(t,e,n,r=0){return new $s(this,t,e,n,r)}block([t,e,n,r],s,a,o,l=0){this.base.box(Q((t+n)/2),s,$((e+r)/2),Math.max(.065,qt*(n-t)+l),a,Math.max(.065,qt*(r-e)+l),o)}ground(t,e,n=0,r=!1){const[s,a,o,l]=t,c=new ye(Sc.card,e);c.position.set(Q((s+o)/2),r?Ae:n,$((a+l)/2)),c.rotation.x=r?Math.PI/2:-Math.PI/2,c.scale.set(qt*(o-s),qt*(l-a),1),r?this.scene.add(c):this.floors.add(c)}shade([t,e,n,r],s=.48,a=.78){this.bake.shadow(Q((t+n)/2),$((e+r)/2),qt*(n-t),qt*(r-e),s,a)}enqueue(t,e,n=this.standard){const r=e.who.position,s=e.m.elements,a=e.who.dynamic?"dyn":n===this.standard?Math.floor((r.x+s[12])/13)+","+Math.floor((r.z+s[14])/14):"labels",o=t+":"+n.uuid+":"+a;this.buckets.has(o)||this.buckets.set(o,{shape:t,mat:n,parts:[]}),this.buckets.get(o).parts.push(e)}finish(){this.common.atlas.value=this.bake.finish(),this.common.deskMap.value=this.bake.contactMap();for(const{shape:t,mat:e,parts:n}of this.buckets.values()){const r=new sl(Sc[t],e,n.length),s=n[0].who.dynamic;s&&(r.frustumCulled=!1,r.instanceMatrix.setUsage(B0)),n.forEach((a,o)=>{a.who.obj.updateMatrix(),r.setMatrixAt(o,a.who.visible?vl.multiplyMatrices(a.who.obj.matrix,a.m):bl),r.setColorAt(o,a.c),s&&(a.i=o,a.batch=r)}),s||r.computeBoundingSphere(),this.scene.add(r)}this.buckets.clear()}}const ho=new Image;ho.src=Pm;const Om=ho.decode();function Bm(i){const t=new Se(ho);t.wrapS=rs,t.anisotropy=4,t.needsUpdate=!0;const e=new ye(new fi(2,32,18),new Le({side:De,depthWrite:!1,uniforms:{photo:{value:t}},vertexShader:`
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
   }`}));e.name="Bờ sông · lớp đường chân trời",e.frustumCulled=!1,e.renderOrder=200,i.scene.add(e);const n=Ze(842),r=hi(768,1024,(h,u,f)=>{h.fillStyle="#08131f",h.fillRect(0,0,u,f);for(let p=0;p<f;p+=32)for(let x=0;x<u;x+=19.2){const g=n()<.18,m=g?["#deb681","#abc4dc","#718790","#77888d","#464c45"]:["#102334","#1b3043","#0c1b28","#0e1f2b"];h.fillStyle=m[Math.floor(n()*m.length)],h.fillRect(x+1,p+4,17,20),h.fillStyle=g?"#d7edf89c":"#6587a42a",h.fillRect(x+1,p+4,17,2),h.fillStyle="#08131fb5",h.fillRect(x+1,p+17,17,7),n()>.41&&h.fillRect(x+1,p+8,8,16),h.fillStyle="#4e62732f",h.fillRect(x,p+29,19.2,2)}},!0),s=[[-36,27,10,9,5.4],[-21,34,8,9,1.1],[-16,18,5.9,4.7,3.6],[-11,27,4.88,5.2,-1.57],[-3,19,8,3.8,-2.16],[6,29,5.1,8.3,-3.8],[15,32,5.4,4.2,2.64],[20,22,3.8,4.7,4.63],[29,23,5.9,8.7,-1.47],[36,30,9,6,2.42],[48,27,7,6,6.4],[57,24,8.2,7.6,1.4]],a=new sl(new Pn,new Le({uniforms:{facade:{value:r}},vertexShader:`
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
    }`}),s.length);a.name="Tháp văn phòng · lớp gần",s.forEach(([h,u,f,p,x],g)=>{const m=$(19)-u;a.setMatrixAt(g,new re().makeScale(f,25,p).setPosition(h,x-12.5,m));const d=i.at(h,x,m);d.box(0,.081,0,f+.15,.162,p+.15,1254452),d.box(-f*.24,.61,.16,f*.275,1.12,p*.393,2372938),d.box(-f*.21,1.8,0,.049,2.31,.049,1252646),d.bulb(-f*.21,2.96,0,.115,.082,.115,16730935);for(const M of[-1,1])d.bulb(M*f*.47,.2,p*.465,.074,.087,.075,16270135),g%3===0&&d.bulb(M*(f*.5-.034),-6,p/2+.014,.067,12,.023,4813473)}),i.scene.add(a);const o=new Le({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}",fragmentShader:`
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
    }`}),l=new qn(73.81,2.44);l.translate(Q(361.5),1.614,$(19)-.012);const c=new ye(l,o);c.renderOrder=-2,c.name="Kính mặt bắc",i.scene.add(c)}class zm{ctx;main;air;fan;room;printer;printerPan;active=!1;gain=.55;rng=Ze(7789);footSide=!1;lastTap=-1;lastKey=[-1,-1];lastStep=0;get state(){return this.ctx?.state??"idle"}unlock(){try{if(!this.ctx){const t=this.ctx=new AudioContext,e=this.main=t.createGain();e.gain.value=0,e.connect(t.destination);const n=this.air=t.createBuffer(1,t.sampleRate*4,t.sampleRate),r=n.getChannelData(0);for(let u=0;u<r.length;u++)r[u]=this.rng()*2-1;const s=(u,f,p,x="bandpass")=>{const g=t.createBufferSource(),m=t.createBiquadFilter(),d=t.createGain();return g.buffer=n,g.loop=!0,m.type=x,m.frequency.value=u,m.Q.value=f,d.gain.value=p,g.connect(m).connect(d).connect(e),g.start(0,this.rng()*2),d};s(152,.81,.19,"lowpass"),s(675,.48,.014),this.fan=s(1170,7,.01),this.room=s(288,11,.006);const a=t.createOscillator();a.type="triangle",a.frequency.value=82;const o=t.createGain();o.gain.value=.008,a.connect(o).connect(e),a.start();const l=t.createOscillator();this.printer=t.createGain(),this.printer.gain.value=0,this.printerPan=t.createStereoPanner(),l.type="sawtooth",l.frequency.value=245;const c=t.createOscillator(),h=t.createGain();c.frequency.value=.81,h.gain.value=118,c.connect(h).connect(l.frequency),c.start(),l.connect(this.printer).connect(this.printerPan).connect(e),l.start()}this.ctx.resume().catch(()=>{}),this.volume(this.gain)}catch{}}volume(t){this.gain=t,this.ctx&&this.main.gain.setTargetAtTime(this.active?t:0,this.ctx.currentTime,.062)}play(t){this.active=t,t&&this.unlock(),this.volume(this.gain)}update(t,e,n){if(!this.ctx)return;const r=this.ctx.currentTime,s=Math.max(0,1-Math.abs(t.z-$(129))/8),a=Math.min(1,Math.max(0,(t.x-Q(418))/5))*Math.max(0,1-Math.abs(t.z)/4);this.fan.gain.setTargetAtTime(.002+.072*s,r,.24),this.room.gain.setTargetAtTime(.002+.19*a,r,.35);const o=Q(316)-t.x,l=$(198)-t.z,c=Math.hypot(o,l);this.printer.gain.setTargetAtTime(n?.023*Math.max(0,1-c/5)*(.62+.38*Math.cos(r*5.1)):0,r,.06),this.printerPan.pan.setTargetAtTime((Math.cos(e)*o-Math.sin(e)*l)/Math.max(c,1),r,.06)}activity(t,e,n,r){if(!this.ctx||!this.active)return;const s=(l,c,h)=>{const u=l.x-t.x,f=l.z-t.z,p=Math.hypot(u,f);if(p>=c)return;const x=.82*(Math.cos(e)*u-Math.sin(e)*f)/Math.max(1,p),g=(1-p/c)**1.42;h===2?(this.burst(133,.255*g,.204,x),this.burst(390,.058*g,.105,x,.031,1.27)):(this.burst((h?2350:1760)+180*this.rng(),.079*g,.037,x,0,2.3),this.burst(h?735:512,.096*g,.061,x,.009,1.43))};for(const[l,c]of r.keyboards.entries()){const h=Math.floor(n*(l?3.32:6.12)+.43*Math.sin(4*n+l));this.lastKey[l]!==h&&(this.lastKey[l]=h,c.typing&&h%11<8&&s(c.position,4.8,l))}const{position:a,stepIndex:o}=r.walker;o>this.lastStep&&o>0&&s(a,5,2),this.lastStep=o}knock(t,e,n){const r=Math.floor((n+.035)*3.92/(Math.PI*2));if(r===this.lastTap)return;this.lastTap=r;const s=Q(555.5)-t.x,a=$(73)-t.z,o=Math.hypot(s,a);if(o>5.5)return;const l=(Math.cos(e)*s-Math.sin(e)*a)/Math.max(1,o),c=.92*Math.min(1,(5.5-o)*.26);this.burst(585,c,.166,l,0,7),this.burst(1460,c*.28,.11,l,.004,11)}burst(t,e,n,r,s=0,a=.82){if(!this.ctx)return;const o=this.ctx,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain(),u=o.currentTime+s,f=o.createStereoPanner();l.buffer=this.air,c.type="bandpass",c.frequency.value=t,c.Q.value=a,f.pan.value=r,h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(e,u+.006),h.gain.exponentialRampToValueAtTime(1e-4,u+n),l.connect(c).connect(h).connect(f).connect(this.main),l.start(u,this.rng()*2),l.stop(u+n+.04)}foot(t){this.footSide=!this.footSide;const e=this.footSide?.16:-.16;this.burst(127+this.rng()*37,t?.94:.74,.215,e),this.burst(620+this.rng()*250,.095,.159,e,.038),this.burst(2300,.022,.123,e,.065),this.burst(344,.045,.245,-e,.13)}transition(t=!1){this.burst(113,.87,.74,0),this.burst(t?1100:389,t?.235:.135,t?1.8:.53,0,.125),this.burst(1735,.069,.21,.13,.165)}}class km{constructor(t,e,n,r){this.canvas=t,this.player=e,this.active=n,this.pause=r;const s=()=>{this.mobile=!0,document.body.classList.add("mobile")};this.mobile&&s(),window.addEventListener("pointerdown",c=>{c.pointerType==="touch"&&s()},{capture:!0}),window.addEventListener("keydown",c=>{!n()||c.metaKey||c.ctrlKey||c.altKey||["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(c.code)&&(e.keys.add(c.code),c.preventDefault())}),window.addEventListener("keyup",c=>e.keys.delete(c.code)),window.addEventListener("blur",()=>{n()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&r()}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===t?(this.lockTime=performance.now(),this.dragging=!1,n()||document.exitPointerLock()):n()&&!this.mobile&&this.lockTime>0&&(this.lockTime=0,r())}),document.addEventListener("mousemove",c=>{n()&&document.pointerLockElement===t&&performance.now()-this.lockTime>65&&e.look(c.movementX,c.movementY)}),t.addEventListener("contextmenu",c=>c.preventDefault()),t.addEventListener("pointerdown",c=>{if(n()){if(c.preventDefault(),c.pointerType==="mouse")document.pointerLockElement!==t&&(this.dragging=!0,this.request());else{if(this.panId>=0||c.clientX<innerWidth*.36)return;this.panId=c.pointerId}this.last={x:c.clientX,y:c.clientY};try{t.setPointerCapture(c.pointerId)}catch{}}}),t.addEventListener("pointermove",c=>{!n()||document.pointerLockElement===t||(c.pointerType!=="mouse"?this.panId!==c.pointerId:!this.dragging)||(e.look(c.clientX-this.last.x,c.clientY-this.last.y,c.pointerType!=="mouse"),this.last={x:c.clientX,y:c.clientY})});const a=Bt("joystick"),o=c=>{if(!n()||c.pointerId!==this.stickId)return;const h=a.getBoundingClientRect(),u=h.width*.37,f=c.clientX-h.left-h.width/2,p=c.clientY-h.top-h.height/2,x=Math.max(u,Math.hypot(f,p));e.joy.x=f/x,e.joy.y=p/x,a.querySelector("i").style.transform="translate("+f*u/x+"px,"+p*u/x+"px)"};a.addEventListener("pointerdown",c=>{this.stickId>=0||!n()||(c.preventDefault(),c.stopPropagation(),this.stickId=c.pointerId,a.setPointerCapture(c.pointerId),o(c))}),a.addEventListener("pointermove",o);const l=c=>{c.pointerId===this.stickId&&(this.stickId=-1,e.joy={x:0,y:0},a.querySelector("i").style.transform=""),c.pointerId===this.panId&&(this.panId=-1),c.pointerType==="mouse"&&(this.dragging=!1)};window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),Bt("mobile-pause").addEventListener("pointerdown",c=>{n()&&(c.preventDefault(),c.stopPropagation(),this.pause())}),Bt("run").addEventListener("pointerdown",c=>{n()&&(c.preventDefault(),e.sprint=!e.sprint,Bt("run").classList.toggle("on",e.sprint))})}canvas;player;active;pause;mobile=matchMedia("(pointer:coarse)").matches;dragging=!1;last={x:0,y:0};stickId=-1;panId=-1;lockTime=0;lockTask=0;request(){if(this.mobile||!this.active()||document.pointerLockElement===this.canvas||!this.canvas.requestPointerLock)return;const t=++this.lockTask;try{const e=this.canvas.requestPointerLock();e&&e.catch(()=>{t===this.lockTask&&(this.lockTime=0)})}catch{this.lockTime=0}}release(t=!0){this.lockTask++,this.stickId=this.panId=-1,this.dragging=!1,this.player.release(),Bt("joystick").querySelector("i").style.transform="",Bt("run").classList.remove("on"),t&&(this.lockTime=0,document.pointerLockElement&&document.exitPointerLock())}}const ni=.265,Wa=(i,t,e)=>Math.max(t,Math.min(i,e));function Hr([i,t,e,n],r=0){return{l:Q(Math.min(i,e))-r,t:$(Math.min(t,n))-r,r:Q(Math.max(i,e))+r,b:$(Math.max(t,n))+r,active:!0}}class Vm{walls=[];chairs=new Map;cells=new Map;variable=[];constructor(){for(const t of kl)this.insert(Hr(t,.028));for(let t=1;t<$r.length;t++){const[e,n]=$r[t-1],[r,s]=$r[t];this.insert(Hr([e,n,r,s],.04))}for(const t of di){const e=Hr([t.x,t.z,t.x,t.z],.32);t.key&&this.chairs.set(t.key,e),t.key.startsWith("desk-7-")||t.key.startsWith("desk-8-")||t.key.startsWith("meet-")?this.variable.push(e):this.insert(e)}}insert(t){this.walls.push(t);for(let e=Math.floor((t.l-.6)/2);e<=Math.floor((t.r+.6)/2);e++)for(let n=Math.floor((t.t-.6)/2);n<=Math.floor((t.b+.6)/2);n++){const r=e*256+n;this.cells.has(r)||this.cells.set(r,[]),this.cells.get(r).push(t)}}dynamic(t,e,n,r){const s=Hr([t-n/qt,e-r/qt,t+n/qt,e+r/qt]);return this.variable.push(s),s}move(t,e,n){const r=Math.max(1,Math.ceil(Math.hypot(e,n)/.085));for(let s=0;s<r;s++){t.x+=e/r,t.z+=n/r;const a=this.cells.get(Math.floor(t.x/2)*256+Math.floor(t.z/2));for(let o=0;o<2;o++){if(a)for(const l of a)this.resolve(t,l);for(const l of this.variable)l.active&&this.resolve(t,l)}}}resolve(t,e){const n=t.x-Wa(t.x,e.l,e.r),r=t.z-Wa(t.z,e.t,e.b),s=n*n+r*r;if(!(s>=ni*ni))if(s>1e-12){const a=ni/Math.sqrt(s)-1;t.x+=n*a,t.z+=r*a}else{const a=Math.min(t.x-e.l,e.r-t.x,t.z-e.t,e.b-t.z);a===t.x-e.l?t.x=e.l-ni:a===e.r-t.x?t.x=e.r+ni:a===t.z-e.t?t.z=e.t-ni:t.z=e.b+ni}}}class Gm{constructor(t,e){this.physics=t,this.prefs=e}physics;prefs;position={...Qs};yaw=0;pitch=-.035;runPhase=0;stride=0;bounce=0;vx=0;vz=0;keys=new Set;joy={x:0,y:0};sprint=!1;release(){this.keys.clear(),this.sprint=!1,this.joy={x:0,y:0},this.vx=this.vz=this.bounce=0}reset(){this.release(),this.position={...Qs},this.yaw=0,this.pitch=-.035,this.runPhase=this.stride=0}look(t,e,n=!1){const r=this.prefs.sensitivity*(n?.005:.00205);this.yaw-=t*r,this.pitch=Wa(this.pitch-e*r,-1.45,1.45)}update(t,e){const n=y=>+this.keys.has(y),r=this.joy.x+n("KeyD")-n("KeyA"),s=this.joy.y+n("KeyS")-n("KeyW"),a=this.sprint||n("ShiftLeft")+n("ShiftRight")>0,o=(a?5.1:2.75)/Math.max(Math.hypot(r,s),1),l=Math.cos(this.yaw),c=Math.sin(this.yaw),h=(l*r+c*s)*o,u=(-c*r+l*s)*o,f=Math.hypot(r,s)>.01?.082:.046,p=-Math.expm1(-t/f),x=h*t+(this.vx-h)*p*f,g=u*t+(this.vz-u)*p*f;this.vx+=(h-this.vx)*p,this.vz+=(u-this.vz)*p;const m={...this.position};this.physics.move(this.position,x,g),Math.abs(this.position.x-m.x)<1e-6&&(this.vx=0),Math.abs(this.position.z-m.z)<1e-6&&(this.vz=0);const d=Math.hypot(this.position.x-m.x,this.position.z-m.z);if(this.stride+=d/(a?1.08:.84),this.stride>=1&&(this.stride%=1,e(a)),a&&this.prefs.bob&&Math.hypot(r,s)>.05&&d>t*.15){const y=sn.smoothstep(d/Math.max(1e-4,t),.18,4.9);this.runPhase+=d/1.08*Math.PI,this.bounce+=(y-this.bounce)*-Math.expm1(-t/.092)}else this.runPhase=0,this.bounce=0;return m}sync(t){const e=this.prefs.bob?this.bounce:0;t.position.set(this.position.x,$a+e*.021*Math.sin(2*this.runPhase),this.position.z),t.rotation.set(this.pitch,this.yaw,e*.0032*Math.sin(this.runPhase),"YXZ")}}const Hm=8;class Wm{phase="intro";progress=0;round=0;locked=!1;anomaly=null;reset(){this.phase="intro",this.progress=0,this.round=0,this.anomaly=null,this.locked=!1}choose(t){if(this.locked||this.phase==="won")return null;if(this.locked=!0,this.phase==="intro")return t==="B"&&(this.phase="round"),t==="B"?"learned":"repeat";const e=t==="A"==(this.anomaly!==null);return this.progress=e?this.progress+1:0,this.progress===Hm?(this.phase="won","win"):e?"correct":"reset"}startRound(t){this.phase!=="won"&&(this.locked=!1,this.anomaly=this.phase==="intro"?null:t,this.phase==="round"&&this.round++)}}class Xm{armed=!1;latched=!1;reset(){this.armed=!1,this.latched=!1}detect(t,e){if(this.latched)return null;e.z<$(234)&&(this.armed=!0);const n=Ui.z-1.14,r=es.x-1.16,s=this.armed&&Math.abs(e.x-Ui.x)<1.02&&t.z<n&&e.z>=n,a=Math.abs(e.z-es.z)<.91&&t.x<r&&e.x>=r;return!s&&!a?null:(this.latched=!0,s?"A":"B")}}class qm{constructor(t,e,n,r){this.anchor=t,this.localEyeHeight=n,this.range=r,this.c=Math.cos(e),this.s=Math.sin(e)}anchor;localEyeHeight;range;armed=!1;state=null;lastTime=0;c;s;get engaged(){return this.state!==null}arm(){this.reset(),this.armed=!0}reset(){this.armed=!1,this.state=null,this.lastTime=0}sample(t,e){if(!this.armed)return null;const n=e.x-this.anchor.x,r=e.z-this.anchor.z,s=Math.hypot(n,r);if(!this.state&&s>this.range)return null;const a=n*this.c-r*this.s,o=n*this.s+r*this.c,l=Math.atan2(a,o),c=$a-this.anchor.y,h=sn.clamp(Math.atan2(this.localEyeHeight-c,s),-.55,.14);this.state||(this.lastTime=t,this.state={elapsed:0,workTime:t,yaw:l,pitch:h,eye:new U});const u=this.state,f=Math.max(0,t-this.lastTime);this.lastTime=t,u.elapsed=Math.max(0,t-u.workTime);const p=-Math.expm1(-f*18);return u.yaw+=sn.clamp((l-u.yaw)*p,-f*4.7,f*4.7),u.pitch=sn.lerp(u.pitch,h,p),u.eye.set(a,c,o),u}}const{lerp:Ym,clamp:yc,smoothstep:$m}=sn;function Ml(i,t,e,n){const r=$m(e.elapsed,n==="developer"?.055:.025,n==="analyst"?.54:.39);if(!r)return;const s=n==="developer"?.24:.43,a=yc(e.yaw*s,n==="developer"?-.34:-.82,n==="developer"?.34:.82),o=yc(e.yaw,a-1.225,a+1.225),l=n==="developer"?-.128:n==="analyst"?.058:-.043,c=new Ie().setFromEuler(new Ue(e.pitch,o,l,"YXZ")),h=i.quaternion.clone().multiply(t.quaternion);i.rotation.set(Ym(i.rotation.x,n==="mentor"?-.047:-.054,r),a*r,0,"YXZ"),t.quaternion.copy(i.quaternion).invert().multiply(h.slerp(c,r))}function Km(i,t){const e=t.clone().sub(i),n=Math.max(.001,e.length());e.divideScalar(n);const r=.266,s=.25,a=(r*r-s*s+n*n)/(2*n),o=Math.sqrt(Math.max(0,r*r-a*a)),l=new U(-.61,-1,.49);return l.addScaledVector(e,-l.dot(e)).normalize(),i.clone().addScaledVector(e,a).addScaledVector(l,o)}function uo(i,t){return i.label("work/"+t,960,540,(e,n,r)=>{const s=Ze(120),a=(x,g,m,d,M)=>{e.fillStyle=M,e.fillRect(x,g,m,d)},o=(x,g,m,d,M="#b0c3d8",y=!1)=>{e.fillStyle=M,e.font=(y?"500 ":"600 ")+d+"px "+(y?"Consolas,monospace":'"Manrope Variable",Arial'),e.textBaseline="middle",e.fillText(x,g,m)},l=(x,g,m,d)=>{e.fillStyle=d,e.beginPath(),e.arc(x,g,m,0,7),e.fill()},c="#314458",h="#68d8c4",u="#65aaff",f="#e5b378",p="#bc91ef";a(0,0,n,r,"#101c2b"),a(0,0,n,32,"#1d3045");for(const[x,g]of[h,"#ebaf73","#818cac"].entries())l(17+x*20,16,5,g);if(o({editor:"nightshift   /   workspace",metrics:"North Studio    /    Hoạt động",sheets:"Kế hoạch công việc   •   Tháng 12",layout:`Mặt bằng văn phòng   /   Tầng ${Tn}`}[t],365,16,14),t==="editor"){a(0,32,191,484,"#142235"),a(191,32,769,36,"#182736"),o("PROJECT",21,54,14,"#e7eff9",!0);const x=["▾  nightshift","   ▾  app","      ◇  timeline.ts","      ◆  office.ts","      ◇  colors.ts","      ◇  board.ts","   ▸  assets","   ▸  ui","   ▸  reports","   ◆  index.html","   ◆  notes.md"];a(0,124,190,22,"#29455d"),x.forEach((m,d)=>o(m,13,75+20*d,14,d===3?h:"#99b3ca",!0)),a(191,32,152,2,h),o("TS    office.ts   ×",211,49,14,h,!0),o("TS    colors.ts",357,49,14,"#97adbb",!0);const g=["import { schedule } from './timeline'","import { palette } from './colors'","","const shifts = schedule.active","const today = new Date()","","export function renderOffice(rooms) {","  return rooms.map((room, index) => {","    const status = shifts.get(room.id)","    return {","      id: index + 1,","      title: room.name,","      color: palette[status],","      date: today.toLocaleDateString(),","    }","  })","}"];a(191,220,705,20,"#1c3149"),g.forEach((m,d)=>{o(String(14+d),211,79+d*19,15,"#58728d",!0);let M=253;for(const y of m.split(/(\s+|[{}().,:=])/)){const A=/^(import|from|export|return|function|const|new)$/.test(y)?p:y.startsWith("'")?f:/^[{}().,:=]$/.test(y)?"#9cb0c7":/^(map|get|renderOffice|Date|schedule)$/.test(y)?h:u;o(y,M,79+d*19,16,A,!0),M+=e.measureText(y).width}});for(let m=0;m<76;m++)a(887,79+m*4,9+s()*52,2,m%5?c:h);a(192,401,768,2,c),o("TERMINAL   OUTPUT   TASKS",211,421,13,"#9badbd",!0),o("›  workspace  /  npm run build",211,451,15,"#cddce5",!0),o("✓  compiled successfully   •   1.82s",211,478,15,h,!0),a(0,r-23,n,23,"#155e80"),o("main        0 errors       0 warnings",19,529,12,"#d8f9fc",!0)}else if(t==="metrics"){a(0,32,152,508,"#182a3c"),o("NORTH",21,68,23,h),a(9,107,134,40,"#254557"),["Tổng quan","Thống kê","Báo cáo","Lịch sử","Thiết lập"].forEach((g,m)=>o(g,25,128+m*44,16,m?"#a9c3d9":h)),o("Báo cáo vận hành",180,74,30,"#ecfaf8");const x=["8.452","93,6%","2.187"];for(let g=0;g<3;g++){const m=182+g*251;a(m,111,235,95,"#1b3349"),o(["Lượt xử lý","Hoàn thành","Đã kiểm tra"][g],m+15,134,15),o(x[g],m+15,174,31,"#e5f1ff");for(let d=0;d<12;d++){const M=8+Math.sin(d*.6+g)*7+d*1.7+s()*15;a(m+134+d*7,188-M,4,M,[u,h,f][g])}}a(182,225,476,285,"#182c3f"),o("Lưu lượng trong ngày",202,251,17,"#dfe8f0");for(let g=0;g<7;g++)a(204,284+g*29,433,1,c);for(let g=0;g<2;g++){e.beginPath();for(let m=0;m<22;m++){const d=204+m*20.4,M=425+Math.cos(m*.57+g)*21+22*s()-m*(g?3:5.2);e.lineTo(d,M)}e.strokeStyle=g?u:h,e.lineWidth=4,e.stroke()}["00:00","06:00","12:00","18:00","24:00"].forEach((g,m)=>o(g,204+97*m,485,12)),a(676,225,244,285,"#182c3f"),o("Phân bổ",698,251,17);for(let g=0;g<3;g++)e.beginPath(),e.arc(799,357,73,[0,3.58,5.27][g]+.04,[3.58,5.27,6.28][g]),e.strokeStyle=[h,u,f][g],e.lineWidth=22,e.stroke();o("100%",761,357,28,"#e8fbf9");for(let g=0;g<3;g++)l(714+67*g,474,5,[h,u,f][g]),o(["57%","27%","16%"][g],724+67*g,474,13)}else if(t==="sheets"){a(0,32,n,43,"#25655a"),o("Tệp       Sửa       Xem       Chèn       Định dạng       Dữ liệu       Công cụ",18,54,16,"#d2f1ed"),a(0,75,n,452,"#96b8ba"),a(23,106,915,42,"#295a68"),["Dự án","Nhóm","Đã xử lý","Trạng thái","Tiến độ","Ngày cập nhật"].forEach((x,g)=>o(x,34+g*151,127,15,"#d6efee"));for(let x=0;x<13;x++){const g=149+27*x;a(23,g,915,26,x%2?"#8caeb3":"#b3c8ca"),["VP-"+(281+x),["Thiết kế","Dữ liệu","Vận hành"][x%3],String(30+Math.trunc(s()*91)),x%4?"Đang làm":"Đã xong","",""+(12+x)+"/12"].forEach((d,M)=>{o(d,35+151*M,g+13,14,"#173746"),a(23+M*151,g,1,26,"#719aa4")}),a(639,g+8,32+s()*95,11,x%3?"#27637f":"#268666")}e.lineWidth=3,e.strokeStyle="#0c7059",e.strokeRect(323,257,152,27)}else{a(0,33,147,507,"#142437"),o("LAYERS",16,62,16,h,!0),["Lối đi","Vách kính","Bàn ghế","Đèn trần","Cửa sổ"].forEach((x,g)=>{a(17,96+g*40,9,9,g%2?h:u),o(x,43,100+g*40,15)});for(let x=0;x<35;x++)a(148+x*24,32,1,510,"#1c3247");for(let x=0;x<22;x++)a(148,33+x*24,812,1,"#1c3247");e.save(),e.translate(177,112),e.strokeStyle="#93d5ea",e.lineWidth=4,e.stroke(new Path2D("M26 19H697V140H521V223H426V285H297V223H26Z"));for(let x=0;x<14;x++){const g=x*33+51;a(g,94,15,72,"#5596a1");for(let m=0;m<5;m++)a(g-7,95+m*15,5,8,"#82cfc5"),a(g+17,95+m*15,5,8,"#82cfc5")}e.lineWidth=2;for(let x=72;x<428;x+=48)e.strokeRect(x,27,24,43);for(let x=435;x<678;x+=81)e.strokeRect(x,19,81,55);e.strokeRect(319,181,82,76),e.strokeRect(522,89,175,51),e.restore(),o(`MẶT BẰNG    /    ${Tn}`,200,72,18,h),o("1 : 100",812,500,16)}},t==="sheets"?.79:.91)}function cs(i){const t=Vl[i],e=t.yaw+Math.PI,n=i?.79:.739,r=Q(t.x)+Math.sin(e)*n,s=$(t.z)+Math.cos(e)*n,a=r+(i?-.041:-.044),o=s+(i?.182:-.21);return{x:Q(t.x),z:$(t.z),yaw:e,keyX:r,keyZ:s,monitorX:a,monitorZ:o,distance:n,monitorYaw:i?1.602:-1.133}}function jm(i,t,e){return i===9&&t===0&&e===1?"metrics":i===12&&t===0&&e===1?"editor":i===13&&t===0&&e===1?"layout":i===8&&t===2?"sheets":i===7&&t===1?"metrics":i===13&&t===2&&e===-1||i===7&&t===4?"editor":i===11&&t===0&&e===1?"metrics":i===9&&t===1&&e===-1?"sheets":i===6&&t===4&&e===1?"metrics":i===6&&t===2&&e===1?"editor":i===10&&t===0&&e===1?"layout":i===12&&t===0&&e===-1?"sheets":i===13&&t===0&&e===-1?"editor":i===12&&t===2&&e===1?"metrics":i===3&&t===1&&e===1?"layout":i===2&&t===4&&e===-1?"editor":i===9&&t===3&&e===-1?"metrics":null}function er(i,t,e,n,r){const s=i.at(Q(t),.763,$(e),n);s.box(0,.011,0,.364,.019,.237,6977917).box(0,.022,-.033,.328,.007,.113,1318950).box(0,.021,.071,.119,.003,.067,4675681).box(0,.128,-.139,.358,.222,.013,1450025,0,-.201).card(0,.129,-.131,.339,.192,uo(i,r),0,-.201);for(let a=0;a<5;a++)s.box(0,.026,-.075+a*.021,.312,.004,.014,4543330);i.bake.desk(Q(t),$(e),.33,.2,.66,.16),i.bake.light(Q(t),$(e),.92,.29,[.33,.73,1])}const Xa=Math.PI,gr={2:{skin:13473920,shirt:3097935,trim:1779763,pants:2567478},3:{skin:11236182,shirt:10840392,trim:7357232,pants:3421755},4:{skin:15052439,shirt:2372694,trim:1581883,pants:3224638}},Wn=(i,t,e)=>{const n=new rn;return n.name=t,n.position.set(...e),i.add(n),n};function Sl(i,t,e,n){const{skin:r}=gr[t],s=t===4,a=Wn(e,"Đầu",[0,t===3?.69:s?.666:.697,.031]);a.add(_l(i,t));const o=new Me;for(const l of[-1,1])o.orb(r,[.081*l,-.016,.001],[.028,.057,.037],[0,0,-.146*l]),o.orb(t===3?8670778:11762537,[.087*l,-.017,.012],[.016,.033,.018]);if(s){o.form(1448234,[[-.226,.18,.036,-.068],[-.202,.222,.069,-.064],[-.125,.23,.091,-.062],[-.041,.201,.108,-.064],[.045,.192,.117,-.056],[.092,.165,.099,-.043],[.119,.105,.059,-.029],[.129,.032,.017,-.021]]);for(const l of[-1,1]){for(let c=0;c<6;c++){const h=c*.006,u=l*(.08+h*.49);o.orb([1250852,1975096,1711409][c%3],[u,-.069+c*.003,.016-c*.014],[.035,.297+.013*Math.cos(c*1.8207),.095],[.17-c*.05,.16*l,.09*l])}o.orb(1250601,[l*.072,.039,.02],[.051,.136,.108],[0,0,l*.33])}o.orb(1711147,[.02,.085,.063],[.158,.055,.066],[.18,.02,-.396])}else if(t===3){for(const l of[-1,1])o.strip(1579292,[l*.069,.008,.071],[l*.084,.011,-.019],.006),o.orb(4667190,[l*.072,.007,.059],[.011,.008,.009]);o.orb(2103317,[.003,.097,-.012],[.159,.071,.159],[0,.1,-.109]);for(let l=0;l<6;l++)o.orb(2038039,[-.035+l*.013,.103,.031+l*.003],[.112,.051,.043],[.025,0,-.19+l*.044])}else{o.orb(1645086,[0,.093,0],[.186,.092,.185]);for(let l=0;l<9;l++)o.orb(l%2?1776157:1513243,[-.068+l*.017,.089,.057-.016*Math.abs(l-4)],[.053,.085,.087],[.22,.14,.31])}return o.join(a,n),a}function yl(i,t,e){const{shirt:n,skin:r,trim:s}=gr[t],a=t===4,o=new Me,l=a?.885:1;if(o.form(n,[[0,.353*l,.228],[.046,.365*l,.234],[.119,.361*l,.239],[.175,.349*l,.223],[.271,.38*l,.24],[.334,.403*l,.254],[.428,.428*l,.227],[.478,.406*l,.199],[.514,.306*l,.165],[.544,.148,.125],[.547,.086,.087]],0,.0023),o.form(r,[[.439,.15,.133],[.512,.133,.137,.006],[.59,.118,.121,.01],[.67,.114,.107,.021]]),t===2){o.form(1582640,[[.519,.192,.166],[.538,.187,.155],[.55,.15,.147]]);for(const c of[-1,1])o.strip(5795703,[c*.156,.486,.063],[c*.203,.415,.055],.008);o.box(2110273,[.094,.347,.12],[.103,.119,.013],[0,.25,0]),o.box(6718590,[.1,.386,.129],[.071,.007,.002],[0,.25,0])}else{o.patch(a?8472373:r,[-.072,.508,.102],[.072,.508,.102],[0,a?.243:.423,.152]);for(const c of[-1,1]){const h=[0,a?.2:.413,.141],u=[c*.081,.552,.034],f=[c*.12,.433,.114];o.patch(s,h,u,f),a||o.patch(11892046,u,f,[c*.114,.509,.033]),a&&o.strip(5726587,[c*.092,.477,.101],[c*.021,.214,.131],.008)}if(t===3){o.strip(s,[0,.425,.135],[0,.051,.13],.021);for(let c=0;c<4;c++)o.orb(15451037,[0,.406-c*.072,.135],[.01,.01,.008])}else o.patch(8931380,[-.062,.41,.151],[.062,.41,.151],[0,.196,.148]),o.orb(13021842,[.115,.399,.112],[.021,.021,.008])}o.join(i,e)}function kn(i,t,e,n,r,s){const a=new Me;a.form(e,[[-.056,.009,.009],[0,n*.77,n*.75],[.078,n,n],[.27,n*.988,n],[.66,r*1.097,r*1.064],[.91,r,r],[1,r*.78,r*.76],[1.047,.02,.02]]);const o=a.join(i,t);o.name=s;const l=new U(0,1,0),c=new U;return function(u,f){o.position.fromArray(u),c.fromArray(f).sub(o.position),o.scale.y=c.length(),o.quaternion.setFromUnitVectors(l,c.normalize())}}function qa(i,t,e,n,r=!1){const s=Wn(i,r?"Chỉ vào màn hình":"Bàn tay",[0,0,0]),a=new Me;a.orb(e,[0,.002,.045],[.083,.039,.105]),a.orb(e,[-n*.036,.001,.067],[.026,.027,.072],[0,-n*.46,0]);const o=[];for(let l=0;l<4;l++){const c=n*(l-1.5)*.0187,h=r&&l>0,u=Wn(s,"Ngón "+l,[c,.004,.078]),f=new Me;f.orb(e,[0,0,.019],[.018,.02,.052]),f.orb(e,[0,h?-.014:-.006,.054],[.016,.018,l===3?.029:.047],[h?.975:r?.01:.21,0,0]),f.join(u,t),u.rotation.x=h?1.325:r?.016:.21,o.push(u)}return a.join(s,t),{palm:s,digits:o}}function El(i,t,e,n){const r=new Me,s=gr[t].pants,a=1712425,o=n?.599:.905;r.orb(s,[0,o,.011],[.383,.215,.267]);for(const l of[-1,1]){const c=.104*l;n?(r.orb(s,[c,.591,.185],[.178,.178,.529],[.048,.033*l,0]),r.form(s,[[.074,.136,.146,.441],[.148,.127,.141,.454],[.293,.152,.166,.425],[.465,.15,.17,.395],[.56,.165,.166,.391],[.611,.144,.128,.385]],c,.0023)):r.form(s,[[.101,.154,.161,.012],[.122,.16,.15,.011],[.226,.139,.162],[.424,.154,.183,.02],[.527,.152,.158],[.727,.174,.197],[.862,.186,.206],[.934,.163,.19]],c,.003);const h=n?.478:.041;r.orb(a,[c,.075,h],[.138,.129,.272],[0,l*.144,0]),r.orb(t===2?9148831:1119254,[c,.03,h+.006],[.139,.048,.285],[0,l*.144,0])}r.join(i,e)}function Ec(i,t,e){const n=t===0?2:4,{x:r,z:s,yaw:a,distance:o}=cs(t),l=Wn(i.scene,t?"D 12 · Phân tích dữ liệu":"D 08 · Lập trình",[r,.009,s]);l.rotation.y=a;const c=Wn(l,"Thân",[0,.601,0]);yl(c,n,e);const h=Sl(i,n,c,e);El(l,n,e,!0);const{skin:u,shirt:f,trim:p}=gr[n],x=[];for(const m of[-1,1]){const d=n===4&&m===-1,M=[m*(n===4?.183:.203),1.04,.051],y=[m*(n===4?.205:.213),.791,.128],A=kn(l,e,f,.135,n===2?.12:.1,"Tay áo"),R=kn(l,e,n===2?u:f,.103,.074,"Cẳng tay"),E=kn(l,e,p,.125,.116,"Viền tay áo"),{palm:w,digits:B}=qa(l,e,u,m),S=[m*.211,.845,.107];d&&(w.name="Ra hiệu im lặng");const v=new U,D=new U,O=new Ie,L=new Ie().setFromEuler(new Ue(-Xa/2-.235,.12,-.165,"YXZ")),N=new U,k=new U,W=new U(...M),j=new U(0,1,0);n===2?(A(M,S),E([m*.211,.859,.101],S)):(A(M,y),E(y,[m*.206,.793,.146])),x.push((G,et)=>{const nt=G*3.35+t+m,_t=[d?-.243+.012*Math.sin(nt):m*.085+.044+.019*Math.sin(nt),.816+.003*Math.sin(nt*1.12),o-(d?.431:.442)+.009*Math.cos(nt*.86)];w.position.fromArray(_t),w.rotation.set(d?-.07:.005,d?0:-.172*m,0,"YXZ");const Dt=d&&et?sn.smoothstep(et.elapsed,.13,.78):0;v.copy(W).applyAxisAngle(j,c.rotation.y),D.fromArray(n===2?S:y),Dt>0&&(O.copy(c.quaternion).multiply(h.quaternion),N.set(0,-.057,.111).applyQuaternion(O),N.add(k.copy(h.position).applyQuaternion(c.quaternion)).add(c.position),O.multiply(L),k.set(.028,.001,.118).applyQuaternion(O),w.position.lerp(N.sub(k),Dt),w.position.z+=.087*Math.sin(Dt*Xa),w.quaternion.slerp(O,Dt),D.lerp(Km(v,w.position),Dt));const Zt=v.toArray(),Jt=D.toArray();A(Zt,Jt),E(v.lerp(D,.928).toArray(),Jt),R(Jt,w.position.toArray());for(let Xt=0;Xt<B.length;Xt++)B[Xt].rotation.x=d?sn.lerp(.161,Xt===0?.025:1.55+.09*Xt,Dt):.122+.113*Math.sin(G*(10.4+Xt*.746)+Xt*1.79+m)})}i.bake.light(r,s,1.68,t?.477:.265,n===2?[.76,.82,1]:[.96,.85,.79]),i.bake.shadow(r,s,.44,.44,.416,.44);function g(m,d=null){m=d?.workTime??m;const M=m*(t?.84:1.07)+t;c.rotation.set(.049+.009*Math.sin(M*1.27),0,0,"YXZ"),h.rotation.set(.105+.047*Math.sin(M*1.118),t?-.242+.178*Math.sin(M):-.124+.248*Math.sin(M*.746),.013*Math.sin(M),"YXZ"),d&&Ml(c,h,d,t?"analyst":"developer"),x.forEach(y=>y(m,d))}return g(0),{root:l,animate:g}}function Zm(i,t,e){const s=Wn(i.scene,"D 08 · Hướng dẫn",[Q(273.9),.011,$(153.68)]);s.rotation.y=1.127;const a=Wn(s,"Thân",[0,.922,0]);yl(a,3,e);const o=Sl(i,3,a,e);El(s,3,e,!1);const{skin:l,shirt:c,trim:h}=gr[3],u=Wn(s,"Cánh tay nghỉ",[0,0,0]),f=kn(u,e,c,.155,.133,"Tay áo trái"),p=kn(u,e,l,.112,.078,"Tay trái");f([.19,1.342,.135],[.239,1.08,.151]),p([.239,1.126,.149],[.269,.865,.177]);const x=qa(u,e,l,1);x.palm.position.set(.269,.865,.177),x.palm.rotation.set(Xa/2,.08,1.04);const g=kn(s,e,c,.146,.114,"Vai phải"),m=kn(s,e,h,.123,.116,"Viền áo"),d=kn(s,e,l,.118,.07,"Cánh tay chỉ"),M=qa(s,e,l,-1,!0),y=cs(0),A=new U(y.monitorX-.093,1.082,y.monitorZ-.151);s.updateMatrixWorld(!0),s.worldToLocal(A);const R=new U(0,0,1),E=new U,w=new U,B=new U;t.physics.dynamic(273.9,153.68,.244,.23),i.bake.shadow(Q(273.9),$(153.68),.344,.315,.39,.78),i.bake.light(Q(273.9),$(153.68),1.85,.38,[1,.83,.648]);const S=new U,v=new U;function D(O,L=null){const N=(L?.workTime??O)*1.129;if(a.rotation.set(.329+.023*Math.sin(N),0,0,"YXZ"),o.rotation.set(.106+.022*Math.cos(N),-.091+.1*Math.sin(N*.65),-.034,"YXZ"),w.set(-.176,1.343,.163+.012*Math.sin(N)),E.copy(A),E.y+=.064*Math.sin(N),E.x+=.061*Math.cos(N*.8),E.sub(w).normalize(),u.rotation.y=0,L){Ml(a,o,L,"mentor"),u.rotation.y=a.rotation.y;const nt=sn.smoothstep(L.elapsed,.07,.5);v.set(-.186,.421,.031).applyQuaternion(a.quaternion).add(a.position),w.lerp(v,nt),S.copy(L.eye).sub(w).normalize();const _t=sn.clamp(Math.atan2(S.x,S.z)-a.rotation.y,-1.23,1.23)+a.rotation.y,Dt=Math.hypot(S.x,S.z);S.set(Math.sin(_t)*Dt,S.y,Math.cos(_t)*Dt),E.lerp(S,nt).normalize()}B.copy(w).addScaledVector(E,.586);const k=w.toArray(),W=B.toArray(),j=[k[0]+E.x*.311-.032,k[1]+E.y*.311-.081,k[2]+E.z*.311],G=[k[0]*.29+j[0]*.71,k[1]*.29+j[1]*.71,k[2]*.29+j[2]*.71],et=[k[0]*.345+j[0]*.655,k[1]*.345+j[1]*.655,k[2]*.345+j[2]*.655];g(k,G),m(et,G),d(G,W),M.palm.position.copy(B),M.palm.quaternion.setFromUnitVectors(R,E),M.palm.rotateZ(-.81)}return D(0),{root:s,animate:D}}function Jm(i,t){const e=i.shader(null,.145,0,{TAILOR:1}),n=[Ec(i,0,e),Zm(i,t,e),Ec(i,1,e)],r=[["stare","Đầu dãy D 08","Vừa","Người đang gõ phím đột ngột dừng tay, ngẩng đầu và nhìn theo bạn.",[293,175.5,276.1,160.3,1.245]],["point","Đầu dãy D 08","Dễ","Người đeo kính ngừng chỉ vào màn hình, đứng thẳng và chỉ tay theo bạn.",[296.5,155,273.9,153.68,1.41]],["hush","Dãy D 12","Vừa","Người xem báo cáo quay sang bạn và đưa ngón tay lên môi ra hiệu im lặng.",[411,81,418.88,98.3,1.204]]],s=n.map((l,c)=>{const h=new qm(l.root.position,l.root.rotation.y,[1.3,1.613,1.27][c],[3.7,4.15,4.5][c]);t.add(r[c],()=>h.arm(),()=>{h.reset(),l.animate(0)});const u=l.root.getObjectByName("Đầu"),f=l.root.getObjectByName(["Bàn tay","Chỉ vào màn hình","Ra hiệu im lặng"][c]);return t.checks.push(()=>[+h.armed,...u.quaternion,...f.position,...f.quaternion]),h}),a=(l,c=Qs)=>n.forEach((h,u)=>h.animate(l,s[u].sample(l,c))),o=[0,2].map(l=>({position:n[l].root.position,get typing(){return!s[l].engaged}}));return{roots:n.map(l=>l.root),animate:a,keyboards:o}}const{smoothstep:Ks,clamp:Wr,lerp:Tc}=sn,Qm=Q(571.8)-Q(550),tx=Qm/6,Tl=.825,ex=.086,si=.388,Ii=.367;function Al(i){const e=i%5.6,n=Math.floor(i/5.6)%2===0?1:-1,r=Wr((e-.91)/3.36,0,1),s=.133,o=6*(r<s?r*r/(2*s):r>1-s?1-s-(1-r)*(1-r)/(2*s):r-s/2)/(1-s),l=Ks(e,.13,.91)-Ks(e,4.27,5.1),c=n*l*Math.PI/2,h=-.026*Math.sin(o*Math.PI)**2,u=Math.sin(o*Math.PI),f=Tc(Q(550),Q(571.8),n>0?o/6:1-o/6),p=x=>{let g=0,m=0;for(let w=x===1?0:1;w<=6;w+=2){const B=Math.max(0,w-.5),S=Math.min(6,w+.5);if(o<B)break;const v=Ks(o,B,S);g=Tc(Math.max(0,w-1),Math.min(6,w+1),v),m=.049*Math.sin(Math.PI*v)*(w===0||w===6?.67:1)}const d=(g-o)*tx,M=(e<.91?e-.13:e-4.27)/(.91-.13);M>0&&M<1&&(m+=.027*Math.sin(Math.PI*Wr(M*2-(x===n?0:1),0,1))**2);const y=Tl+h-ex-m,A=Math.hypot(d,y),R=-Math.atan2(d,y)-Math.acos(Wr((A*A+si*si-Ii*Ii)/(2*A*si),-1,1)),E=Math.PI-Math.acos(Wr((si*si+Ii*Ii-A*A)/(2*Ii*si),-1,1));return{thighAngle:R,kneeAngle:E,footAngle:-R-E,lift:m,localZ:d}};return{x:f,yaw:c,bob:h,swing:u,legs:[p(-1),p(1)],direction:n,stepIndex:Math.floor(i/5.6)*6+Math.floor(o+.5)}}function nx(i,t,e,n){const r=[-1,1].map(c=>{const h=new Me().form(e,[[-.421,.144,.135],[-.38,.157,.185],[-.25,.17,.188],[-.06,.184,.212],[.058,.181,.179]],0,.0025).join(i,t,[c*.097,Tl,0]),u=new Me().form(e,[[-.365,.143,.145],[-.325,.158,.16],[-.289,.147,.149],[-.174,.152,.167,-.008],[-.04,.158,.167],[.018,.154,.17],[.047,.105,.125]],0,.0026).join(h,t,[0,-si,0]),f=new Me;f.orb(n,[0,-.006,.036],[.133,.132,.267]).orb(1185307,[0,-.054,.04],[.139,.056,.286]);for(let x=0;x<4;x++)f.box(5658454,[0,.048-x*.004,.036+x*.015],[.068,.006,.007]);const p=f.join(u,t,[0,-Ii,0]);return h.name=c<0?"Đùi phải":"Đùi trái",u.name="Đầu gối",p.name=c<0?"Giày phải":"Giày trái",p.rotation.y=.075*c,{upper:h,lower:u,foot:p}}),s=new Uint8Array(1024*4);for(let c=0;c<1024;c++){const h=Math.hypot(c%32-15.5,Math.floor(c/32)-15.5)/16;s[c*4+3]=Math.round(157*Math.max(0,1-h*h)**3)}const a=new pr(s,32,32);a.needsUpdate=!0,a.magFilter=Pe;const o=new ye(new qn(1.01,1.26),new lo({map:a,transparent:!0,depthWrite:!1}));o.rotation.x=-Math.PI/2,i.add(o);const l=Al(0);return(c=l)=>{o.position.y=.009-c.bob,r.forEach(({upper:h,lower:u,foot:f},p)=>{const x=c.legs[p];h.rotation.x=x.thighAngle,u.rotation.x=x.kneeAngle,f.rotation.x=x.footAngle})}}const ix=1843237;function Ac(i,t,e){const n=e===0,r=n?286.3:555.5,s=n?84.35:67.15,a=n?2566962:13950178,o=n?1448737:11583433,l=n?11040085:13997950,c=2303014,h=n?3291458:3687765,u=i.shader(null,.085,0,{TAILOR:1}),f=new rn;f.name=n?"Ca đêm · D08":"Ca đêm · Vân",f.position.set(Q(r),.012,$(s)),f.rotation.y=n?.481:-.45,i.scene.add(f);const p=new Me;p.form(a,[[.925,.374,.242],[.946,.401,.252],[.982,.392,.244],[1.014,.403,.246],[1.07,.381,.253],[1.19,.398,.254],[1.306,.428,.259],[1.369,.441,.244],[1.424,.435,.216],[1.468,.34,.165],[1.492,.166,.125],[1.499,.057,.062]],0,.0035),p.form(l,[[1.398,.148,.146],[1.471,.152,.156],[1.538,.126,.115,.011],[1.589,.115,.114,.019]]),p.form(h,[[.76,.267,.168],[.808,.366,.206],[.93,.363,.241],[.967,.376,.228]]),p.form(ix,[[.907,.375,.244],[.944,.381,.248]]),p.box(9344150,[0,.924,.127],[.066,.033,.009]);for(const L of[-1,1]){const N=L*.098;if(n){p.form(h,[[.087,.144,.15,-.006],[.124,.158,.164,.004],[.153,.147,.142,-.002],[.31,.15,.169,-.008],[.417,.152,.165,.018],[.454,.153,.189,.014],[.487,.162,.188],[.611,.166,.191],[.787,.186,.209],[.84,.179,.184]],N,.0034),p.orb(c,[N,.08,.036],[.133,.132,.267],[0,L*.14,0]).orb(1185307,[N,.033,.04],[.139,.056,.286],[0,L*.14,0]);for(let et=0;et<4;et++)p.box(5658454,[N,.134-et*.004,.036+et*.015],[.068,.006,.007])}const k=[L*.022,1.408,.141],W=[L*.071,1.512,.031],j=[L*.114,1.396,.131],G=[L*.089,1.47,-.04];p.patch(o,k,W,j).patch(a,W,G,j),n&&p.strip(11873089,[L*.088,1.484,.034],[L*.092,1.414,.12],.018).strip(12856906,[L*.092,1.414,.12],[L*.037,1.264,.145],.019).strip(11215422,[L*.037,1.264,.145],[0,1.163,.141],.018)}if(p.patch(l,[-.042,1.47,.086],[.042,1.47,.086],[0,1.39,.132]),n&&p.strip(11963180,[-.047,1.468,.095],[0,1.378,.137],.007).strip(11963180,[.048,1.468,.095],[0,1.378,.137],.007),n){p.box(10332591,[0,1.15,.149],[.021,.041,.012]).box(1120283,[0,1.092,.153],[.11,.087,.012]).box(14935264,[0,1.093,.161],[.099,.074,.005]).box(3424856,[-.026,1.095,.165],[.032,.046,.006]);for(let L=0;L<3;L++)p.box(5726308,[.017,1.11-L*.012,.166],[.041,.005,.005])}else p.strip(13884383,[0,1.371,.135],[0,.953,.129],.028),p.box(12832212,[.111,1.302,.117],[.108,.018,.016],[0,.305,0]);for(let L=0;L<(n?2:6);L++)p.orb(n?10922669:12700366,[0,1.355-L*.071,.14],[.012,.012,.008]);p.join(f,u);const x=n?null:nx(f,u,h,c),g=t.physics.dynamic(r,s,.24,.24),m=new rn;m.position.set(0,1.625,.035),f.add(m),m.add(_l(i,e));const d=new Me;for(const L of[-1,1])d.orb(l,[L*.085,-.016,-.001],[.027,.064,.039],[.08,0,-L*.098]).orb(n?8868930:12021080,[L*.093,-.015,.009],[.013,.044,.018]);d.join(m,u);const M=[];for(const L of[-1,1]){const N=new Me;N.form(a,[[n?-.222:-.315,.129,.135],[-.199,.14,.147],[-.084,.157,.164],[-.012,.151,.164],[.031,.132,.133],[.061,.093,.102],[.074,.015,.018]],0,.002),N.form(o,[[n?-.217:-.295,.134,.144],[n?-.2:-.272,.142,.148]],0,.002),n&&N.form(l,[[-.315,.076,.098],[-.263,.104,.109],[-.191,.115,.128]]),N.orb(n?l:a,[0,-.303,0],[.11,.107,.12]);const k=N.join(f,u,[L*.219,1.371,0]),W=new Me;W.form(n?l:a,[[-.276,.078,.063],[-.204,.081,.084],[-.056,.115,.113],[0,.104,.107]],0,n?0:.003),n||W.form(o,[[-.269,.091,.087],[-.213,.091,.082]]),n&&L===1&&W.form(1055005,[[-.257,.092,.089],[-.228,.094,.093]]);const j=W.join(k,u,[0,-.301,0]),G=new Me;G.orb(l,[0,-.044,0],[.088,.125,.047]);for(let nt=0;nt<4;nt++){const _t=[.084,.094,.089,.073][nt];G.orb(l,[(nt-1.5)*.022,-.079-_t*.44,-.006],[.019,_t,.022],[.11,0,(nt-1.5)*.08])}G.orb(l,[-L*.043,-.05,.005],[.026,.079,.032],[0,0,-L*.491]);const et=G.join(j,u,[0,-.264,0]);M.push({side:L,arm:k,fore:j,hand:et})}const y=new Me;n&&(y.box(1186081,[0,-.074,.018],[.083,.166,.014]).box(5134942,[0,-.074,.026],[.073,.157,.005]).orb(1186074,[-.021,-.126,.031],[.024,.025,.012]),y.join(M[1].hand,u));const A=new rn;if(!n){const L=new Me;L.box(1588035,[0,0,0],[.327,.239,.021]).box(11648193,[0,0,.015],[.302,.213,.008]),L.box(2831161,[0,.106,.029],[.123,.047,.015]);for(let N=0;N<7;N++)L.box(7635336,[-.015,.054-N*.017,.019],[.193-N*.007,.003,.008]);L.join(A,u),A.position.set(.015,1.2,.196),A.rotation.set(-.15,.05,.13),f.add(A)}const R=()=>{m.rotation.set(n?.119:.045,n?.042:.117,n?0:.081,"YXZ");for(const{side:L,arm:N,fore:k,hand:W}of M){const j=n?L===1:L===-1;N.rotation.set(j?-.37:.063,j?-L*.31:0,L*(j?.116:.125),"YXZ"),k.rotation.set(j?n?-1.701:-1.889:-.162,0,j?-L*.36:0),W.rotation.set(j?-.52:.055,j?-.152:L*.94,j&&!n?.359:0)}};R();let E=!1;const w={position:f.position,stepIndex:0};function B(L,N,k){f.position.x=L,f.position.y=.012+N,f.rotation.y=k,g.l=L-.24,g.r=L+.24}function S(L){if(!x||E)return;R();const N=Al(L);B(N.x,N.bob,N.yaw),x(N),w.stepIndex=N.stepIndex,M[1].arm.rotation.x+=.285*N.swing,M[1].fore.rotation.x-=.055*Math.abs(N.swing),m.rotation.set(.024+.042*Math.cos(1.45*L),-.35*N.yaw+.105*Math.sin(L*1.63),.033,"YXZ")}function v(){E=!1,R(),S(0)}v();const D=L=>{R();const{arm:N,fore:k,hand:W,side:j}=M[n?0:1];if(n)N.rotation.set(-.859,-.181,-.76),k.rotation.set(-2.14,.035,-.45+.34*Math.cos(3.1*L)),W.rotation.set(-.192,.018,.296*Math.cos(3.1*L+.38)),m.rotation.set(-.043,.137,.28+.086*Math.sin(1.6*L),"YXZ");else{const G=.5+.5*Math.cos(L*3.92);N.rotation.set(-1.076-.21*G,-.162,.36),k.rotation.set(-1.048+.26*G,.066,-.1),W.rotation.set(-.87,0,.05*j),m.rotation.set(.064*G,.262,-.156,"YXZ")}},O=n?["wave","Cuối dãy D 08","Người mặc áo đen nghiêng đầu và vẫy tay chậm, lặp đi lặp lại."]:["knock","Kính phòng Vân","Người mặc áo trắng giơ bàn tay lên gõ vào kính liên tục."];if(t.add([O[0],O[1],"Dễ",O[2],n?[296.5,100,r,s,1.41]:[549,81,r,s,1.45]],()=>{E=!0,w.stepIndex=-1,x&&(B(Q(r),0,-.45),x()),D(0)},v,D),t.checks.push(()=>[...f.position,f.rotation.y,g.l,g.r,+E,m.rotation.x,m.rotation.y,m.rotation.z,...M.flatMap(({arm:L,fore:N,hand:k})=>[...L.quaternion,...N.quaternion,...k.quaternion])]),i.bake.light(Q(r),$(s),2.2,n?.134:.402,[1,.815,.765]),n){i.bake.shadow(Q(r),$(s),.38,.24,.47,.71);for(const L of[-1,1])i.bake.shadow(Q(r)+L*.087,$(s),.092,.18,.134,.78)}else i.bake.light(Q(568),$(s),2.13,.39,[.96,.89,.82]);return{root:f,animate:S,walker:w}}function rx(i,t){const e=Ac(i,t,0),n=Ac(i,t,1);return{people:[e.root,n.root],animate:n.animate,walker:n.walker}}function ir(i,t,e,n,r=0){const s=Ze(t+n),a=i.getImageData(0,0,t,e);for(let o=0;o<a.data.length;o+=4){const l=(s()+s()-1)*n+(s()<r?-s()*75:0);for(let c=0;c<3;c++)a.data[o+c]+=l}i.putImageData(a,0,0)}function sx(i){const t=hi(1024,1024,(a,o,l)=>{const c=Ze(713);a.fillStyle="#909ba0",a.fillRect(0,0,o,l);for(let h=0;h<2600;h++){const u=c()*255;a.fillStyle="rgba("+u+","+u+","+u+",.017)",a.beginPath(),a.ellipse(o*c(),l*c(),c()*50,c()*19,c()*3,0,7),a.fill()}ir(a,o,l,30,.026);for(let h=0;h<o;h+=256)a.fillStyle="#53626a",a.fillRect(h,0,1.5,l),a.fillRect(0,h,o,1.5),a.fillStyle="#aebabe",a.fillRect(h+2,0,.8,l),a.fillRect(0,h+2,o,.8)},!0),e=hi(512,512,(a,o,l)=>{const c=Ze(44);for(let h=0;h<4;h++)for(let u=0;u<4;u++){a.save(),a.translate(h*128+64,u*128+64),a.rotate((h+u)%2*Math.PI/2);for(let f=-64;f<64;f++){const p=62+c()*18+(f%3?0:-7);a.fillStyle="rgb("+p+","+(p+12)+","+(p+19)+")",a.fillRect(f,-64,1,128)}a.restore()}ir(a,o,l,45)},!0),n=hi(512,512,(a,o,l)=>{a.fillStyle="#bfc4c4",a.fillRect(0,0,o,l),ir(a,o,l,17,.042);for(let c=0;c<o;c+=128)a.fillStyle="#444b53",a.fillRect(c,0,5,l),a.fillRect(0,c,o,5),a.fillStyle="#a2a8a8",a.fillRect(c+1.2,0,2.8,l),a.fillRect(0,c+1.2,o,2.8)},!0),r=hi(512,512,(a,o,l)=>{const c=Ze(51);for(let h=0;h<8;h++){const u=90+c()*36;for(let f=0;f<64;f++){const p=u+c()*15;a.fillStyle="rgb("+p+","+p*.82+","+p*.67+")",a.fillRect(h*64+f,0,1,l)}a.fillStyle="#553930",a.fillRect(h*64,0,1,l),a.fillRect(h*64,c()*l,64,1)}ir(a,o,l,14)},!0),s=(a,o,l)=>i.shader(a,0,o,l?{FLOOR:1}:{});return{stone:s(t,4.8,!0),carpet:s(e,2.4,!1),timber:s(r,2.8,!1),ceiling:s(n,2.4,!1)}}function me(i,t,e,n,r,s,a="center",o="Manrope Variable",l=700){i.fillStyle=s,i.textAlign=a,i.textBaseline="middle",i.font=l+" "+r+'px "'+o+'", Arial, sans-serif',i.fillText(t,e,n)}function Xn(i,t,e,n,r,s,a="center"){me(i,t,e,n,r,s,a,"Anton",400)}function wl(i,t,e,n,r,s){i.save(),i.translate(t,e),i.rotate(r),i.scale(n/100,n/100),i.strokeStyle=s,i.lineWidth=11,i.beginPath(),i.moveTo(-48,0),i.lineTo(45,0),i.moveTo(5,-40),i.lineTo(45,0),i.lineTo(5,40),i.stroke(),i.restore()}function Di(i,t,e,n="LỐI RA"){const r=t==="B"?"#abffeb":"#ffd4a2";return i.label("gate"+t+e+n,768,248,(s,a,o)=>{s.fillStyle="#0b1920",s.fillRect(0,0,a,o),s.fillStyle=r,s.fillRect(14,14,218,o-28),Xn(s,t,123,132,171,"#102329"),me(s,n,270,96,47,r,"left"),me(s,t==="B"?"EXIT":"RETURN",270,160,30,r,"left"),wl(s,655,122,124,e,r)},.87)}function wc(i,t,e){return i.label("room"+t+e,512,304,(n,r,s)=>{n.fillStyle="#19262c",n.fillRect(0,0,r,s),Xn(n,"0"+t,28,155,165,"#def2e8","left"),n.fillStyle="#809e9d",n.fillRect(224,38,2,227),me(n,"PHÒNG HỌP",250,84,30,"#b1c6c7","left"),me(n,e,250,155,51,"#f2fcf8","left"),n.fillStyle="#6ef5bf",n.fillRect(253,216,73,7)},.68)}function Xr(i,t=Tn,e="VĂN PHÒNG"){return i.label("level"+t+e,512,680,(n,r,s)=>{n.fillStyle="#243b40",n.fillRect(0,0,r,s),n.fillStyle="#9dc6bf",n.fillRect(45,40,80,9),me(n,"T Ầ N G",45,105,31,"#aec6c9","left"),Xn(n,t,r/2,347,392,"#e3f4f1"),me(n,e,r/2,615,41,"#b4cfd3")},.26)}function Rl(i,t){return i.label("pc"+t,512,288,(e,n,r)=>{const s=e.createLinearGradient(0,0,n*.25,r);if(s.addColorStop(0,t==="off"?"#1c2830":t==="alert"?"#e13139":"#177078"),s.addColorStop(1,t==="off"?"#05090d":t==="alert"?"#57020e":"#071637"),e.fillStyle=s,e.fillRect(0,0,n,r),t==="desktop"){for(let a=0;a<4;a++)e.strokeStyle="rgba(100,248,226,.56)",e.lineWidth=2,e.beginPath(),e.arc(395,200,110+a*16,0,Math.PI*2),e.stroke();me(e,"00:00",29,203,69,"#f2ffff","left",void 0,500),me(e,"THỨ HAI   /   01.01",35,256,16,"white","left")}else if(t==="alert")Xn(e,"QUAY LẠI",n/2,144,92,"#ffe8ce");else if(t==="face"){e.fillStyle="#081118",e.fillRect(0,0,n,r);for(const a of[156,356])e.fillStyle="#bfd1c5",e.beginPath(),e.ellipse(a,127,60,16,0,0,7),e.fill(),e.fillStyle="#101515",e.beginPath(),e.arc(a,127,15,0,7),e.fill()}else t==="count"&&Xn(e,"08:08",256,143,138,"#ffd5b4");for(let a=0;a<r;a+=4)e.fillStyle="#0002",e.fillRect(0,a,n,1)},t==="off"?.1:.96)}function rr(i,t){return i.label("art"+t,512,750,(e,n,r)=>{const s=t%2?["#d8dbcb","#26535c","#d97250"]:["#172e3e","#76bcb0","#ffe0b8"];e.fillStyle=s[0],e.fillRect(0,0,n,r);for(let a=0;a<21;a++)e.lineWidth=6,e.strokeStyle=s[1],e.beginPath(),e.arc(245,347,98+9*a,.19+a*.11,5.64+a*.06),e.stroke();e.fillStyle=s[2],e.beginPath(),e.arc(241,346,78,0,7),e.fill(),me(e,"N O R T H     /     0 "+(t+1),255,700,25,s[1]),ir(e,n,r,18)},.13)}const He=Math.PI,ci=1778473,ax=1382683;function ox(i,t){const e=Q(316.45),n=$(198.5),r=-He/2,s=i.at(e,0,n,r);s.box(0,.43,0,.827,.774,.49,10528423).box(0,.09,0,.8,.109,.487,3225662).box(0,.803,0,.81,.038,.54,ci).box(0,.93,-.163,.84,.26,.236,ci).box(0,1.082,0,.91,.132,.55,11384761).box(0,1.159,0,.905,.031,.553,ci).box(0,1.197,0,.881,.068,.517,14013901).box(.236,1.245,.027,.346,.087,.471,12830146).box(.243,1.31,.014,.316,.033,.425,ci,0,.09).box(-.183,1.232,.017,.48,.032,.374,5331291).box(-.239,1.05,.306,.325,.147,.096,ci,0,-.251).box(-.234,1.052,.358,.231,.109,.014,2634043,0,-.251).bulb(-.079,1.077,.349,.013,.013,.018,4766598);for(const l of[0,1,2])s.box(0,.244+l*.228,.255,.804,.22,.029,12502212).box(0,.319+l*.228,.27,.237,.032,.013,2238251);for(const l of[-1,1])s.box(l*.388,.957,-.014,.062,.268,.46,11383472);s.card(0,1.753,-.207,.69,.242,i.label("copy",512,184,(l,c,h)=>{l.fillStyle="#233137",l.fillRect(0,0,c,h),me(l,"KHU IN ẤN",c/2,h/2,64,"#d0dbde")},.4)),i.bake.shadow(e,n,.53,.87,.42,.86);const a=i.actor(e,0,n,r),o=i.actor(e,0,n,r);a.box(0,.895,.299,.23,.008,.38,16777215,0,.303),o.bulb(0,1.278,-.13,.718,.017,.013,8191999).bulb(-.23,1.054,.366,.212,.093,.014,4575722,0,-.251);for(let l=0;l<7;l++)o.box((i.rnd()-.5)*.36,.018+l*.003,.59+l*.064,.231,.002,.337,16249571,i.rnd());t.swap(["print-job","Khu in ấn","Dễ","Máy in trong sảnh tự quét, nhả giấy liên tục, giấy vương trên sàn.",[308,209,316,198,.83]],[],[a,o],l=>{a.position.x=e-.19-l*.36%.44,a.sync(),t.glow(314,1.13,198,[.033,.27+.095*Math.cos(l*6),.32])})}function cx(i,t){const e=Q(350)-.093,n=$(64),r=-He/2;i.at(e,1.805,n,r).cyl(0,0,-.002,1.062,.132,1.062,2303530,He/2).cyl(0,0,.051,1,.07,1,12830654,He/2).card(0,0,.089,1,1,i.label("dial",512,512,(c,h,u)=>{c.translate(256,256),c.fillStyle="#e8e6dd",c.beginPath(),c.arc(0,0,256,0,He*2),c.fill();for(let f=0;f<60;f++){const p=f*He/30;c.save(),c.rotate(p),c.fillStyle="#122432",c.fillRect(-2,-238,f%5?3:6,f%5?9:22),c.restore(),f%5===0&&me(c,String(f===0?12:f/5),Math.sin(p)*189,-Math.cos(p)*189,43,"#142329")}me(c,"N O R T H",0,92,16,"#304048")},.5,!0));const a=[0,1,2].map(c=>{const h=i.actor(e,1.805,n,r),u=[.225,.31,.409][c];return h.box(0,u*.425,.106+c*.014,c===2?.019:.024,u*1.15,.01,c===2?16726318:ci,0,0,0,c===2),c===2&&h.cyl(0,0,.143,.048,.028,.048,10167329,He/2),h.obj.rotation.order="YXZ",h});let o=!1;function l(c){const h=o?-c*.078:0,u=o?-c*5-15:c;a[0].rotation.z=-(h/60)*He/6,a[1].rotation.z=-h*He/30,a[2].rotation.z=-u*He/30;for(const f of a)f.sync()}return t.add(["counterclock","Cột cạnh lối rẽ","Vừa","Kim giây đỏ của đồng hồ ở chỗ rẽ phải chạy ngược rất nhanh.",[332,81,350,64,1.82]],()=>{o=!0,l(0)},()=>{o=!1,l(0)},l),l}function lx(i,t){const e=i.actor(Q(478.9),0,$(31)),n=1580066,r=11375234,s=14803933;e.ell(0,.834,0,.476,.727,.286,n).ell(0,1.03,0,.55,.275,.277,n).ell(0,.921,.118,.219,.393,.069,s).cyl(0,1.147,.016,.146,.174,.15,r).ell(0,1.347,.046,.228,.317,.246,r,0,.183).ell(0,1.405,.013,.257,.252,.264,1446934,0,.248).ell(0,1.342,.147,.203,.137,.062,2104603,0,.17).ell(0,1.28,.164,.035,.058,.036,r).box(0,1.022,.163,.036,.204,.02,4335146);for(const o of[-1,1])e.ell(.243*o,.926,.049,.155,.429,.206,n,0,-.53,-.09*o).ell(.206*o,.802,.36,.146,.139,.411,n,-o*.199).ell(.171*o,.804,.539,.142,.115,.082,s).ell(.146*o,.798,.655,.114,.063,.195,r,-o*.38).ell(.139*o,.544,.256,.208,.193,.546,n).ell(.14*o,.334,.426,.19,.486,.17,n).ell(.14*o,.088,.477,.146,.139,.323,1053461);t.swap(["visitor","Phòng Mộc","Dễ","Một người mặc vest ngồi bất động đối diện kính phòng Mộc.",[479,81,479,31,1.28]],[],[e]);const a=i.actor(Q(575),1.622,$(21)+.097);a.card(0,0,0,3.59,1.89,Rl(i,"face")),t.swap(["eyes","Phòng Vân","Dễ","Một đôi mắt mở to trên màn hình phòng Vân.",[566,81,575,21,1.6]],[],[a])}function hx(i,t){const e=i.actor(Q(282.7),.766,$(136),He*.36);e.box(0,.061,0,.325,.12,.266,12130836,0,.081).cyl(0,.128,.034,.166,.016,.166,ax,.081).cyl(0,.139,.034,.086,.009,.086,15193772,.081).ell(0,.208,-.063,.414,.083,.085,13312282);for(const o of[-1,1])e.ell(o*.165,.177,-.06,.117,.088,.137,11016211).box(.11*o,.135,-.06,.038,.09,.065,8920853);for(let o=0;o<10;o++){const l=o*He*.2;e.cyl(.064*Math.cos(l),.141,.034+.064*Math.sin(l),.024,.012,.024,js,.081)}for(let o=0;o<23;o++)e.part("tire",-.19-o*.008,.079+.08*Math.cos(o*.119),-.051+o*.005,.039,.039,.032,ci,0,1.54,0);t.swap(["hotline","Dãy D 08","Vừa","Một điện thoại bàn đỏ kiểu cũ nằm giữa hai máy tính.",[296.5,149,283,136,.92]],[],[e]);const n=i.actor(Q(310),.764,$(121));for(let o=0;o<17;o++){const l=(i.rnd()-.5)*.08,c=i.rnd()*.42;n.box(l,o*.086+.044,0,.359,.083,.379,[3956840,11171419,14472893][o%3],c).box(l-.177*Math.cos(c),o*.086+.044,.177*Math.sin(c),.009,.048,.23,js,c)}t.swap(["archive","Dãy D 09","Dễ","Chồng bìa hồ sơ cao quá đầu người giữa lối bàn.",[296.5,142,310,121,1.57]],[],[n]);const r=i.actor(Q(282.5),1.406,$(106.5));r.cyl(0,0,0,.124,.157,.124,16180159).cyl(0,.08,0,.106,.006,.106,3351057).part("tire",0,0,.078,.087,.086,.072,js,0,He/2,0);for(let o=0;o<4;o++)r.ell(.019,-.13-o*.09,.016,.02,.044,.02,5383960);t.swap(["coffee","Dãy D 08","Vừa","Cốc cà phê lơ lửng trên mặt bàn, những giọt nước đứng yên.",[296.5,125,282,106,1.46]],[],[r],o=>{r.position.y=1.48+Math.sin(1.6*o)*.104,r.sync()});const s=i.actor(Q(282.3),.766,$(151),.11);for(let o=0;o<4;o++)s.box(o*.05-.09,.131,0,.042,.26,.235,[5598328,7825498,10004899,6382697][o]).box(o*.05-.09,.131,.118,.024,.151,.005,14474444);i.at(Q(310.7),.77,$(137)).cyl(0,.015,0,.189,.023,.189,3159093).rod([0,0,0],[0,.265,-.116],.026,4870228).rod([0,.265,-.116],[0,.58,.063],.025,4278089).part("pot",0,.535,.111,.168,.146,.168,2242363,2.6,0,0).bulb(0,.483,.141,.108,.021,.092,16769716,0,-.5),i.bake.light(Q(310.7),$(137),1.23,.67,[1,.76,.44])}const js=13949653;function ux(i,t){return ox(i,t),lx(i,t),hx(i,t),cx(i,t)}const ln=Math.PI;function qr(i,t,e=!1,n=1){const r=Ze(t);i.part("pot",0,.29,0,.545,.562,.545,9477017).cyl(0,.56,0,.56,.05,.56,13357254).cyl(0,.588,0,.498,.014,.498,4339507);const s=e?[15414570,10751240,14818577,16406849]:[5867342,4621666,3504467,7905373];for(let a=0;a<7;a++){const o=a*2.4,l=.086+r()*.134,c=Math.cos(o)*l,h=Math.sin(o)*l,u=.6+(.42+1.05*r())*n;i.rod([c*.3,.58,h*.3],[c,u,h],.024,e?10037781:5398585);for(let f=0;f<8;f++){const p=o+f*2.37,x=(.31+r()*.264)*n,g=u-f/9*.267,m=.57-f/7*1.04,d=Math.cos(p),M=Math.sin(p),y=s[Math.floor(r()*4)],A=c+d*x*.417,R=h+M*x*.417;i.part("leaf",A,g+m*x*.375,R,x,.032,.128,y,0,-p,m);const E=c+d*x*.968,w=h+M*x*.968;i.part("leaf",E,g+(m*.82-.11)*x,w,x*.458,.022,.106,y,0,-p,m-.56)}}}function fx(i,t){i.at(Q(522)-.043,0,$(112),-ln/2).box(0,1.65,0,2.38,1.25,.05,1451816).card(0,1.65,.026,2.36,1.24,i.label("zoneGreen",768,404,(h,u,f)=>{h.fillStyle="#1f4646",h.fillRect(0,0,u,f),Xn(h,Tn,42,181,224,"#cbf7e8","left"),me(h,"GÓC XANH",314,135,59,"#d6ebe3","left"),me(h,"T H Ư    G I Ã N",317,227,35,"#c7d7c6","left"),h.fillStyle="#82d3a9",h.fillRect(44,344,677,6)},.38));for(const h of[541,564,584])i.at(Q(h),0,$(119)).cyl(0,2.731,0,.017,.673,.017,3420979).part("pot",0,2.323,0,.425,.29,.425,4610387,ln,0,0).bulb(0,2.178,0,.32,.018,.315,16768168),i.bake.light(Q(h),$(119),3.5,.38,[1,.75,.44]);const n=i.actor(Q(515.1),0,$(98.5)),r=i.actor(Q(515.1),0,$(98.5));qr(n,512),qr(r,512,!0),t.swap(["scarlet","Góc xanh","Dễ","Cây lớn trước vách kính chuyển thành màu đỏ thẫm.",[490,81,515,99,1.29]],[n],[r],()=>t.glow(515,1.52,98.5,[.31,.013,.006]));const s=i.actor(Q(546.3),.014,$(94.7));qr(s,487,!1,.82),t.track(s),t.add(["roots","Góc xanh","Vừa","Chậu cây sát mặt kính mọc ngược từ trần.",[533,81,546,95,1.7]],()=>{s.rotation.z=ln,s.position.y=Ae,s.sync()},()=>{s.rotation.z=0,s.position.y=.014,s.sync()});for(const[h,[u,f]]of[[516.7,104],[535,94],[554,130],[453,28],[508,29],[602,26],[652,108],[328,263],[425,60],[184,39]].entries()){const p=i.at(Q(u),0,$(f));qr(p,35+h,!1,h===1?.66:h===7?.93:.81),i.bake.shadow(Q(u),$(f),.396,.396,.6,.87),t.physics.dynamic(u,f,.238,.238)}i.bake.light(Q(516),$(98),3.8,.77,[.57,.98,.71]),i.bake.shadow(Q(515),$(98.5),.5,.5,.55,.79);const a=i.at(Q(511),0,$(71));for(let h=0;h<4;h++)a.box((h-1.5)*.328,.49,0,.32,.94,.345,8226187).box((h-1.5)*.328,.826,.178,.103,.025,.024,3159098);const o=i.actor(Q(590),0,$(89)-.057,ln),l=i.actor(Q(590),0,$(89)-.057,ln),c=i.label("suite",416,624,(h,u,f)=>{h.fillStyle="#194444",h.fillRect(0,0,u,f),Xn(h,Tn,u/2,260,339,"#c9eae9"),me(h,"KHU   /   ĐÔNG",u/2,534,38,"#a5e0d7")},.54);for(const h of[o,l])h.box(-.804,1.54,0,1.65,3.04,.11,9871260);o.card(-.804,1.6,.062,1.14,1.71,c),l.part("card",-.804,1.6,.062,1.14,1.71,1,16777215,0,0,ln,!1,c),t.swap(["inverted","Khu phía đông","Vừa",`Biển tầng ${Tn} ở khu phía đông bị treo ngược.`,[576,81,598,89,1.6]],[o],[l]);for(const h of[616,642,675])i.base.card(Q(h),1.58,$(116)-.046,1.08,1.52,rr(i,3),ln)}function dx(i,t){const e=i.label("sole",148,320,(c,h,u)=>{c.fillStyle="#482522",c.beginPath(),c.ellipse(78,98,60,95,.03,0,7),c.fill(),c.beginPath(),c.ellipse(75,261,48,49,0,0,7),c.fill(),c.globalCompositeOperation="destination-out";for(let p=0;p<12;p++)c.fillRect(0,p*26,h,5);c.fillRect(50,0,6,u),c.fillRect(95,0,6,u);const f=Ze(222);for(let p=0;p<500;p++)c.fillRect(h*f(),u*f(),f()*7,f()*5)},.22,!0),n=i.actor(Q(370),.015,$(81));for(let c=0;c<9;c++)n.card(c*.532,0,c%2?.115:-.116,.184,.339,e,-ln/2+(c%2?.117:-.152),-ln/2);t.swap(["footprints","Hành lang trên","Vừa","Dấu giày sẫm màu kéo dài từ cột đến phòng họp.",[354,81,383,81,0]],[],[n]),i.at(Q(677)-.188,0,$(73)+.125,-ln*.37).cyl(0,2.687,0,.186,.124,.186,13291207).box(0,2.543,.068,.185,.134,.352,12110527,0,.297).cyl(0,2.475,.248,.115,.08,.115,1648946,1.855).bulb(.068,2.442,.24,.023,.019,.018,14895926);const s=Q(640),a=$(81),o=i.actor(s,0,a);for(let c=0;c<6;c++)o.box(c*.617,2.85,0,.034,.39,.034,6845815).box(c*.617,2.598,0,.374,.153,.208,11253940,0,0,.26).cyl(c*.617-.187,2.538,0,.131,.107,.131,2107182,0,1.83).bulb(c*.617-.228,2.519,.043,.017,.028,.038,15615802);t.swap(["witness","Gần cổng B","Dễ","Sáu camera an ninh chĩa vào lối đi trước cổng B.",[610,81,648,81,2.57]],[],[o]);const l=i.actor(Q(680),0,$(81));for(let c=0;c<3;c++)l.box(0,2.96,-.44+c*.44,.32,.076,.32,5063745).bulb(0,2.867,-.44+c*.44,.204,.148,.194,16725553);t.swap(["lockdown","Cổng B","Dễ","Cụm đèn báo đỏ xuất hiện ngay trước lối B.",[651,81,680,81,2]],[],[l],c=>{t.glow(680,2.32,81,[.82+.18*Math.cos(c*2),.008,.005])})}function px(i,t){fx(i,t),dx(i,t)}const On=4609121,Bn=1581354,Zs=10858413;function mx(i,t){const e=sx(i);Bl.forEach(u=>{i.ground(u,e.stone),i.ground(u,e.ceiling,0,!0)});for(const u of[[29,89,286.7,167.5],[306.3,89,504,167.5],[73,20,433,72],[116,185,270,223],[426,184,521,223]])i.ground(u,e.carpet,.009);for(const u of[[434,19,677,73],[522,89,697,140]])i.ground(u,e.timber,.009);for(const u of Ka)i.block(u,Ae/2,Ae,Zs),i.block(u,.075,.15,On,.03),i.block(u,Ae-.06,.12,On,.025),i.shade(u,.74,.84);const n=(u,f,p,x,g=Zs)=>{const m=[u,f,p,x];i.block(m,Ae/2,Ae,g),i.block(m,.075,.15,Bn,.109),i.block(m,Ae-.1,.2,On,.101),i.shade(m,.45,.72)};n(26,19,26,223),n(26,223,297,223),n(297,223,297,285),n(426,223,426,285),n(426,223,521,223),n(521,140,521,223),n(521,140,697,140),n(697,19,697,73),n(697,89,697,140),n(297,276,426,276),n(694.95,73,694.95,89);for(const u of ja)n(...u,9148829);Bm(i);for(let u=26,f=0;u<697;u+=67,f++){const p=Math.min(697-u,67)*qt,x=i.at(Q(u)+p/2,0,$(19));x.box(0,.21,0,p,.42,.19,Zs).box(0,.43,.04,p,.04,.28,On).box(0,2.93,.04,p,.24,.25,On);for(let g=0;g<4;g++){const m=(g-2)*p/4;x.box(m,1.67,.071,.064,2.6,.085,Bn);for(let d=0;d<(f+g)%3+2;d++)x.box(m+p/8,2.79-d*.062,.147,p/4-.01,.052,.066,7832721,0,-.54)}i.bake.light(Q(u)+p/2,$(19),5,.47,[.32,.56,1],.7)}for(const u of[297,319]){const f=u===297,p=Q(u)+(f?.045:-.025),x=f?223:181,g=f?276:257;for(let m=x;m<g;m+=10)i.base.box(p,1.53,$(m),.018,3.04,.012,On);i.base.box(p,1.01,$((x+g)/2),.02,.035,qt*(g-x),3557710)}for(let u=319;u<404;u+=3)i.base.box(Q(u),1.54,$(181)-.022,.105,3,.042,5920080);for(let u=319;u<404;u+=4)i.base.box(Q(u),1.54,$(257)+.022,.135,3,.042,7824212);const r=i.actor(Q(297)+.077,1.68,$(234),Math.PI/2);r.card(0,0,0,1.15,1.53,Xr(i));const s=i.actor(r.position.x,1.68,r.position.z,Math.PI/2);s.card(0,0,0,1.15,1.53,Xr(i,"00","TẦNG TRỐNG")),t.swap(["floor-zero","Sảnh A","Vừa",`Biển tầng ${Tn} bên trái sảnh đổi thành tầng 00.`,[308,248,297,234,1.66]],[r],[s]);const a=i.actor(Q(319)-.055,1.55,$(219),-Math.PI/2),o=i.actor(Q(319)-.055,1.55,$(219),-Math.PI/2);a.card(0,0,0,1.05,1.54,rr(i,1)),o.card(0,0,0,1.05,1.54,i.label("poster-ghost",512,750,(u,f,p)=>{u.fillStyle="#181d20",u.fillRect(0,0,f,p);for(let x=0;x<6;x++)me(u,"ĐỪNG ĐI",f/2,70+x*120,78,x===3?"#ff522c":"#c9d9d3")},.55)),t.swap(["stay","Sảnh A","Dễ","Áp phích thứ hai bên phải chỉ còn dòng chữ ĐỪNG ĐI.",[308,231,319,219,1.6]],[a],[o]),i.base.card(Q(319)-.055,1.55,$(238),1.05,1.54,rr(i,0),-Math.PI/2),i.base.card(Q(349),1.52,$(181)-.063,1.12,1.49,Xr(i),Math.PI),i.base.card(Q(352),1.5,$(257)+.06,1,1.38,Xr(i));for(let u=86;u<183;u+=25)i.base.card(Q(26)+.055,1.62,$(u),1.35,1.96,rr(i,u%4),Math.PI/2);for(const[u,f,p]of Za){const x=(p-u)*qt,g=Q((u+p)/2),m=f===73?0:Math.PI;i.base.card(g,1.53,$(f),x,3.04,i.glass,m);for(const M of[.06,2.93,2.72])i.base.box(g,M,$(f),x,M===2.93?.24:.058,.093,Bn);const d=Math.ceil(x/1.83);for(let M=0;M<=d;M++)i.base.box(Q(u)+x*M/d,1.5,$(f),.055,3,.106,Bn);i.bake.shadow(g,$(f),x,.07,.35,.68)}for(const[u,f]of[437.5,543.2,611.5,658.7].entries()){const p=u===3?Math.PI:0,x=u===3?89:73,g=i.at(Q(f),0,$(x),p);g.box(0,1.52,.02,.76,3.04,.14,2832190).box(0,1.73,.105,.717,.435,.042,Bn);const m=i.actor(Q(f),0,$(x),p);m.card(0,1.73,.13,.695,.413,wc(i,u+1,["MỘC","VÂN","LAM","HẢI"][u])),g.box(.44,1.31,0,.058,2.62,.11,Bn).box(1.54,1.31,0,.058,2.62,.11,Bn).box(.56,1.17,.119,.032,.53,.041,12634567);for(const d of[.94,1.4])g.box(.56,d,.07,.033,.033,.09,12108739);if(g.bulb(.002,2.09,.12,.38,.013,.02,7602138),!u){const d=i.actor(Q(f),0,$(x),p);d.card(0,1.73,.13,.695,.413,wc(i,0,"MẤT")),t.swap(["lost-name","Phòng Mộc","Khó","Biển 01 MỘC thành 00 MẤT.",[424,81,f,73,1.73]],[m],[d])}}for(const u of[181,350,519]){i.base.card(Q(u+10),1.57,$(73)+.02,.88,1.33,rr(i,u%4));for(let f=0;f<9;f++)i.base.box(Q(u+1+f*2.3),1.54,$(73)+.006,.09,3.02,.012,6314838)}for(const u of[477,575,637])i.base.box(Q(u),1.62,$(21),3.6+.07,1.97,.11,1645860),i.base.box(Q(u),1.62,$(21)+.072,3.6,1.9,.035,1055007),i.base.bulb(Q(u),.658,$(21)+.075,.039,.012,.01,16744282);function l(u,f,p,x,g=1.5){const m=i.at(Q(u),0,$(f),p);m.box(0,2.52,0,g,.48,.101,1384741).card(0,2.52,.053,g-.033,.45,x).card(0,2.52,-.053,g-.033,.45,Di(i,"A",-Math.PI/2,"TRỞ VỀ"),Math.PI);for(const d of[-1,1])m.cyl(.42*g*d,2.89,0,.018,.38,.018,On)}l(307.7,184,0,Di(i,"B",-2.36,"ĐI TIẾP")),l(296.5,77,0,Di(i,"B",0,"ĐI TIẾP"),1.9),l(432,81,-Math.PI/2,Di(i,"B",-Math.PI/2,"ĐI TIẾP"));const c=i.at(Q(296.5),0,$(166),Math.PI);c.box(0,2.51,0,1.45,.46,.12,Bn).card(0,2.51,.063,1.425,.438,Di(i,"A",-2.35,"TRỞ VỀ")).card(0,2.51,-.063,1.425,.438,Di(i,"B",-Math.PI/2,"ĐI TIẾP"),Math.PI);for(const u of[-.6,.6])c.cyl(u,2.9,0,.021,.32,.021,On);const h=i.label("mark",256,256,(u,f,p)=>{u.fillStyle="#427f79",u.beginPath(),u.arc(128,128,120,0,7),u.fill(),wl(u,128,128,125,-Math.PI/2,"#d9fff6")},.18,!0);for(const[u,f,p]of[[308,202,0],[308,175,Math.PI/4],[296.5,151,0],[296.5,81,-Math.PI/2],[506,81,-Math.PI/2]])i.base.card(Q(u),.012,$(f),.55,.55,h,p,-Math.PI/2)}function Rc(i,t){const e=t==="A",n=e?Ui:es,r=e?Math.PI:-Math.PI/2,s=e?16760706:7864285,a=e?"#ffd7ac":"#a5ffe7",o=i.at(n.x,0,n.z,r);o.box(0,1.43,-.06,1.81,2.86,.113,3095108).box(0,2.53,.13,1.64,.21,.31,2107437).bulb(0,2.425,.167,1.46,.024,.062,s).bulb(0,1.21,0,1.55,2.42,.026,16774355).box(0,.029,.14,1.7,.04,.34,5463906).card(0,2.767,.098,1.32,.303,i.label("doorHeader"+t,768,172,(c,h,u)=>{c.fillStyle=e?"#532e1d":"#0e4735",c.fillRect(0,0,h,u),me(c,e?"CỔNG A   /   TRỞ VỀ":"CỔNG B   /   ĐI TIẾP",h/2,u/2,61,a)},1));const l=[];for(const c of[-1,1]){o.box(c*.796,1.22,.11,.11,2.42,.26,3490634).bulb(c*.742,1.22,.227,.014,2.39,.011,s).box(c*.83,1.13,.255,.09,.28,.039,1054235).bulb(c*.83,1.16,.278,.033,.038,.008,s);const h=i.actor(n.x,0,n.z,r);h.box(c*.374,1.22,.052,.742,2.42,.064,6450290).box(c*.39,.15,.095,.704,.182,.029,3622478).card(c*.374,1.34,.088,.742,1.885,i.label("door"+t+c,384,976,(u,f,p)=>{u.translate(c<0?0:-f,0),u.fillStyle="#44555d",u.fillRect(0,0,f*2,p),Xn(u,t,f,421,510,a),u.fillStyle=a,u.fillRect(154,755,460,8),me(u,e?"R E T U R N":"E X I T",f,851,48,"#e0eae9")},.43)),l.push(h)}return i.bake.light(n.x,n.z,3.9,1.2,e?[1,.59,.32]:[.31,.99,.83]),{left:l[0],right:l[1],open(c){l.forEach((h,u)=>{const f=(u?1:-1)*c*.75;h.position.x=n.x+Math.cos(r)*f,h.position.z=n.z-Math.sin(r)*f,h.sync()})}}}function xx(i,t){const e=[],n=(s,a,o,l=1,c=0,h=!1)=>{const u=Q(s),f=$(a),p=i.at(u,0,f,o);if(p.box(0,Ae-.045,0,1.27,.09,.61,3753035).box(0,Ae-.089,0,1.205,.012,.548,9674142),!l)return;const x=h?i.actor(u,0,f,o):p;h&&e.push(x),x.bulb(0,Ae-.098,0,1.165,.014,.507,c?7771810:13500410);for(const g of[-.21,.21])x.bulb(0,Ae-.108,g,1.152,.013,.04,c?9677746:16515067);i.bake.light(u,f,5.35,l,c?[.45,.59,.74]:[.715,.884,.96],o?1.11:.86)};for(const s of[46,95,146,195,248,295,340,392,438,478,527,573,616,659,688])n(s,81,0,s===295?1.25:s===438?.78:s===478?1.03:s===527?.64:.74,s===392?1:0,s===438||s===478||s===527);for(const[s,a]of[48,100,150,202,252,296.5,341,396,447,493].entries())n(a,108,Math.PI/2,s===5?1.02:s%3?.56:.23,s%3?0:1),n(a,145,Math.PI/2,s===5?.85:s%3?.21:.65,s%3?1:0),n(a,175,0,s===5?1:.65);for(const s of[308,415])n(s,200,Math.PI/2,1.02),n(s,237,Math.PI/2,.83);for(const s of[309,352,401])n(s,266,0,.63);for(const s of[105,154,230,278,323,397,479,570,637])n(s,44,0,s>430?.79:.44);for(const s of[153,202,244,451,493])n(s,202,0,.52);for(const s of[537,572,631,675])n(s,113,0,.83);const r=i.label("vent",256,256,(s,a,o)=>{s.fillStyle="#313b43",s.fillRect(0,0,a,o);for(let l=0;l<12;l++)s.strokeStyle=l<2?"#97a5a8":"#748287",s.lineWidth=5,s.strokeRect(5+l*10,5+l*10,a-10-20*l,o-10-20*l)},.08);for(let s=0;s<12;s++){const a=46+s*53;for(const o of[64,124,...a<509?[158]:[]])i.base.card(Q(a),Ae-.023,$(o),.57,.57,r,0,Math.PI/2),i.base.cyl(Q(a+12),Ae-.045,$(o+6),.125,.088,.125,12896972),i.base.bulb(Q(a+12),Ae-.09,$(o+6),.01,.008,.01,14115914)}i.base.card(Q(308),Ae-.024,$(218),.61,.61,r,0,Math.PI/2),t.track(...e),t.add(["pulse","Hành lang trên","Dễ","Ba đèn phía phòng Mộc đồng loạt tắt rồi sáng theo nhịp chậm.",[390,81,472,81,2.85]],()=>{},()=>{e.forEach(s=>s.visible=!0),i.common.flash.value=1},s=>{const a=s%3.3>1.95;e.forEach(o=>{o.visible!==a&&(o.visible=a)}),i.common.flash.value=a?1:.055})}const Sn=1449252,or=6582650,Cl=3490641,Cc=13947592;function gx(i,t=Cl,e=!0,n=!0){if(i.box(0,.459,0,.49,.096,.475,t).box(0,.405,.025,.38,.042,.35,Sn),i.box(0,.776,.236,.453,.55,.065,Sn,0,.134),i.box(0,.773,.207,.417,.499,.047,t,0,.134),i.box(0,.837,.276,.392,.346,.018,t,0,.134),i.box(0,.549,.249,.081,.31,.044,or,0,.06),e)for(const r of[-1,1])i.box(r*.266,.554,.063,.028,.205,.062,Sn).box(r*.266,.66,.031,.058,.037,.254,Sn);if(i.cyl(0,.25,0,.076,.33,.076,Sn),n)for(let r=0;r<5;r++){const s=r*Math.PI*.4,a=Math.cos(s)*.274,o=Math.sin(s)*.274;i.box(a/2,.1,o/2,.289,.04,.033,or,-s,0,-.09).box(a,.055,o,.06,.079,.055,Sn,-s)}else for(const r of[0,Math.PI/2])i.box(0,.06,0,.553,.073,.034,or,r)}function _x(i,t){const e={},n=["desk-8-1-4","desk-8-1-0","desk-9--1-0","desk-10--1-0","meet-0-1-1","meet-0-1-2","meet-0-1-3"];for(const x of di){const g=x.x>=260&&x.x<510&&x.z<=168&&(x.z<115||x.x<353||x.z>153),m=n.includes(x.key),d=x.yaw+(i.rnd()-.5)*(["desk-7--1-4","desk-11-1-0"].includes(x.key)?0:.14),M=m?i.actor(Q(x.x),0,$(x.z),d):i.at(Q(x.x),0,$(x.z),d);m&&(e[x.key]=M);const y=x.kind==="lounge"?x.x<558?6325831:4023694:x.kind==="conference"?4281186:x.kind==="team"?8747631:Cl;gx(M,x.key==="desk-8-1-4"?9548715:y,x.kind!=="team",g),m||i.bake.shadow(Q(x.x),$(x.z),.34,.36,.41,.74)}const r=e["desk-8-1-4"],s=r.rotation.y,a=e["desk-8-1-0"],o=a.position.x,l=a.position.z,c=a.rotation.y,h=t.physics.chairs.get("desk-8-1-0"),u=()=>{h.l=o-.32,h.r=o+.32,h.t=l-.32,h.b=l+.32},f=["desk-9--1-0","desk-10--1-0"],p=x=>{f.forEach(g=>{e[g].visible=x,t.physics.chairs.get(g).active=x})};t.track(...Object.values(e)),t.add(["backwards","Đầu dãy bên phải","Khó","Ghế màu xanh nhạt ở đầu dãy D 09 quay lưng về bàn.",[308,175.5,320.5,159,.8]],()=>{r.rotation.y=s+Math.PI,r.sync()},()=>{r.rotation.y=s,r.sync()}),t.add(["restless","Cuối lối giữa","Dễ","Một ghế bên phải tự trượt ra sát hành lang rồi lùi vào.",[296.5,81,320.5,94,.69]],()=>{},()=>{u(),a.position.z=l,a.rotation.y=c,a.sync()},x=>{const g=.5+.5*Math.cos(x*1.66);a.position.z=l-1.34*g,a.rotation.y=c+1.7*g,a.sync(),h.t=a.position.z-.32,h.b=a.position.z+.32}),t.add(["empty-row","Hành lang trên","Vừa","Hai ghế đầu dãy kế tiếp ở mép hành lang biến mất.",[317,81,341,99,.63]],()=>p(!1),()=>p(!0)),t.swap(["quorum","Phòng Mộc","Vừa","Ba ghế sát kính phòng họp đầu tiên biến mất.",[476,81,476,60,.77]],["meet-0-1-1","meet-0-1-2","meet-0-1-3"].map(x=>e[x]),[])}function Yr(i,t,e=!1,n=!1){const[r,s,a,o]=t,l=(a-r)*qt,c=(o-s)*qt,h=Q((a+r)/2),u=$((o+s)/2),f=i.at(h,0,u);f.box(0,.732,0,l,.058,c,e?13020039:13027003).box(0,.693,0,l-.04,.021,c-.04,e?8742474:7174523);const p=c>l?c:l;for(let x=0,g=Math.max(1,Math.ceil(p/2.6));x<=g;x++){const m=(x/g-.5)*(p-.29);if(n)(x===0||x===g)&&f.box(l>c?m:0,.35,c>=l?m:0,l>c?.175:l*.52,.695,c>=l?.175:c*.53,5132622);else{for(const d of[-1,1])f.box(d*(l/2-.088),.347,m,.06,.7,.082,10069414);f.box(0,.612,m,l-.13,.14,.063,or)}}return n&&f.box(0,.762,0,l>c?l*.61:.155,.019,l>c?.155:c*.61,or),i.shade(t,.46,.54),f}function Js(i,t,e,n=!0,r=!1){if(r&&(t.obj.scale.set(.888,.821,.888),t.position.y=.761*(1-.821)),t.box(0,.772,0,.246,.024,.176,Sn).box(0,.933,-.036,.053,.326,.05,3160386).box(0,1.135,0,.623,.372,.041,1317408).card(0,1.14,.021,.596,.337,e==="editor"||e==="metrics"||e==="sheets"||e==="layout"?uo(i,e):Rl(i,e)),n){t.box(0,1.13,-.033,.333,.206,.048,2436659),t.box(0,1.125,-.063,.098,.136,.021,4278350);for(let s=0;s<5;s++)t.box(0,1.204-s*.012,-.058,.286,.005,.006,1119769);t.bulb(.276,.963,.023,.009,.006,.002,e==="off"?15177282:11861965),t.rod([-.08,.996,-.037],[-.12,.771,-.11],.009,1120024)}}function vx(i,t,e){if(t.box(-.045,.776,.33,.397,.027,.144,2370611),t.box(.242,.781,.34,.077,.043,.116,Sn),e){for(let n=0;n<5;n++)t.box(-.046,.792,.281+n*.024,.376,.01,.017,5002585);t.box(.24,.764,.331,.239,.006,.23,6910838),i.rnd()<.44&&(t.cyl(-.416,.824,.244,.092,.126,.092,i.rnd()>.27?Cc:4152935),t.cyl(-.416,.887,.244,.078,.002,.078,3155231),t.part("tire",-.472,.818,.244,.062,.069,.049,Cc)),i.rnd()<.58&&t.box(.53,.778,.261,.212,.032,.28,i.rnd()>.5?4617075:10980193,.12)}}function Pc(i,t,e,n){n.box(0,.6,0,.57,.22,.032,2700344).card(0,.6,.017,.546,.197,i.label("bank"+e,448,160,(r,s,a)=>{r.fillStyle="#1b3036",r.fillRect(0,0,s,a),me(r,e,225,85,99,"#c6e1dc")},.5))}function bx(i,t){_x(i,t);for(const[e,n]of Ja.entries()){const r=Q(n.x),s=n.sides.length===1?.418:.836,a=s*2;Yr(i,[n.x-s/qt,91,n.x+s/qt,167]);const o=i.at(r,0,$(129));n.sides.length>1&&i.bake.desk(r,$(129),.043,8.32,.6,.31);for(let h=1;h<5;h++)o.box(0,.761,(h-2.5)*1.65,a,.003,.009,6910584);n.sides.length===2&&o.box(0,.953,0,.035,.389,8.302,6322051),o.box(0,.44,4.103,a-.094,.52,.079,6518140).box(0,.44,-4.103,a-.094,.52,.079,6518140);const l="D "+String(e+1).padStart(2,"0"),c=i.actor(r,0,$(166.75));if(Pc(i,e,l,c),e===8){const h=i.actor(r,0,$(166.75));Pc(i,e,"D 99",h),t.swap(["wrong-desk","Đầu dãy bên phải","Khó","Mã bàn D 09 trên mặt trước đổi thành D 99.",[304,175.5,310.5,166.75,.62]],[c],[h])}for(const h of n.sides)for(const[u,f]of Dc.entries()){const p=e>5&&e<11||u===0||u===4,x=e===8&&u===4?.115:h*Math.PI/2+(i.rnd()-.5)*.11,g=e===8&&u===4?r:r+h*(n.sides.length===1?-.164:.237),m=jm(e,u,h),d=e===7&&u===4?cs(0):e===11&&u===0&&h===1?cs(1):null,M=d?i.at(d.monitorX,0,d.monitorZ,d.yaw-Math.PI):i.at(g,0,$(f),x),y=d?i.at(d.keyX,0,d.keyZ,d.yaw-Math.PI):M;d&&(M.obj.rotation.y=d.monitorYaw),m&&i.bake.light(M.position.x,M.position.z,1.68,.395,m==="sheets"?[.41,.69,.66]:[.3,.64,1]),d&&i.bake.desk(d.monitorX,d.monitorZ,.148,.215,.87,.22);const A=e===8&&u===4;d||i.bake.desk(g,$(f),A?.197:.132,A?.13:.2,.81,.23),d||i.bake.desk(g+Math.sin(x)*.33,$(f)+Math.cos(x)*.33,A?.37:.116,A?.116:.37,.48,.085),d||i.bake.desk(g,$(f),A?.51:.08,A?.08:.51,.25,.34);const R=e===8&&u===4||e===9&&u===0&&h===-1,E=R?i.actor(g,0,$(f),x):M;if(Js(i,E,m??(e===9&&R||p&&i.rnd()<.042&&!R?"desktop":"off"),p,!!d),vx(i,y,p&&!d&&!(e===8&&u===4)),d){for(let v=0;v<5;v++)for(let D=0;D<15;D++)y.box(-.213+D*.024,.792,.278+v*.026,.021,.009,.021,(v+D)%6?3556171:5399147);y.box(.242,.764,.335,.221,.004,.222,4413020);const w=i.at(d.keyX,0,$(f)+(e===7?.453:.78));w.cyl(0,.836,0,.105,.149,.105,14077365).cyl(0,.912,0,.096,.007,.096,4534826).part("tire",-.065,.848,.007,.07,.069,.037,15261641),i.bake.desk(w.position.x,w.position.z,.095,.092,.69,.114),i.bake.desk(y.position.x+(e===7?-.314:.311),$(f),.15,.41,.48,.08);const B=e===7?2390395:9659959;i.at(Q(e===7?284.5:410.19),0,$(f)+(e===7?.4:.71),.172).box(0,.784,0,.169,.044,.243,B).box(0,.785,.006,.154,.028,.24,15721935).box(.017,.811,0,.009,.009,.135,2369064,.28)}if(R){const w=i.actor(g,0,$(f),x);Js(i,w,e===8?"desktop":"alert",!0);const B=e===8?159:99;e===8?t.swap(["overtime","Đầu dãy bên phải","Vừa","Máy ở đầu dãy D 09 tự sáng, hiện màn hình khóa.",[308,175.5,310.5,159,1.1]],[E],[w],()=>t.glow(314,1.11,B,[.06,.36,.47])):t.swap(["warning","Hành lang trên","Dễ","Màn hình khóa bên cạnh lối giữa đổi sang thông báo đỏ QUAY LẠI.",[319,81,336,99,1.1]],[E],[w],()=>t.glow(336,1.14,99,[.69,.025,.01]))}(u+e)%2===0&&!d&&!(e===8&&u===4)&&M.box(-.512,.357,.226,.318,.652,.482,9017241)}}for(const[e,n,r,s]of[[0,310.2,145,-.91],[1,282.9,129,.89]]){const a=i.at(Q(n),0,$(r),s),o=e?"layout":"editor";a.box(0,1.526,0,.587,.347,.042,725273).box(0,1.448,-.037,.104,.09,.059,2239281).card(0,1.53,.022,.561,.316,uo(i,o)).rod([.112,.767,.011],[.112,1.376,.011],.037,3292485).rod([.112,1.376,.011],[0,1.448,-.045],.034,3687760),i.bake.light(Q(n),$(r),1.53,.351,[.21,.523,.82])}er(i,310.2,151.9,-.79,"metrics"),er(i,282.5,113,.86,"editor"),er(i,276.3,63.1,-.23,"layout"),er(i,404.14,63,1.31,"metrics"),er(i,328.14,63,1.35,"sheets");for(const e of us){Yr(i,[e-8,191,e+8,223]);for(const n of[-1,1])for(const r of[199,215])Js(i,i.at(Q(e)+n*.205,0,$(r),n*Math.PI/2),"off",!1)}for(const e of hs){const n=Yr(i,[e-8,23,e+8,68],!0,!0);n.box(-.382,.781,.54,.222,.04,.287,7966608,-.23).box(.393,.779,-.77,.244,.038,.26,9008228,-.33);for(const r of[-1,1])n.box(r*.364,.782,-r*1.011,.354,.037,.238,3752008),n.cyl(r*.493,.856,r*.99,.077,.19,.077,12248295)}for(const[e,n]of ls.entries()){const r=Yr(i,n,!0,!0);if(e===0||e===1){r.cyl(0,.814,0,.215,.096,.215,Sn);for(const s of[-1,1])r.box(s*1.38,.782,-.543,.286,.039,.237,5593954),r.cyl(s*1.82,.86,.455,.075,.2,.075,11389642)}}}class Mx{constructor(t,e){this.s=t,this.physics=e}s;physics;list=[];views=new Map;models=new Set;checks=[];add([t,e,n,r,s],a,o,l){this.views.set(t,s),this.list.push({id:t,zone:e,difficulty:n,description:r,condition:({round:c})=>c>0,apply:a,reset:o,tick:l})}track(...t){t.forEach(e=>this.models.add(e))}swap(t,e,n,r){this.track(...e,...n),n.forEach(a=>a.visible=!1);const s=n.map(a=>({p:a.position.clone(),q:a.obj.quaternion.clone()}));this.add(t,()=>{e.forEach(a=>a.visible=!1),n.forEach(a=>a.visible=!0)},()=>{e.forEach(a=>a.visible=!0),n.forEach((a,o)=>{a.position.copy(s[o].p),a.obj.quaternion.copy(s[o].q),a.visible=!1}),this.s.common.glowTint.value.set(0,0,0),this.s.common.glowPos.value.set(0,-10,0)},r)}glow(t,e,n,r){this.s.common.glowPos.value.set(Q(t),e,$(n)),this.s.common.glowTint.value.fromArray(r)}signature(){return JSON.stringify({pose:this.checks.map(t=>t()),actors:[...this.models].map(t=>[t.visible,...t.position,...t.obj.quaternion]),light:this.s.common.flash.value,glow:this.s.common.glowTint.value.toArray()})}}function Sx(){const i=new Fm,t=new Vm,e=new Mx(i,t);mx(i,e);const n={A:Rc(i,"A"),B:Rc(i,"B")};xx(i,e),bx(i,e);const r=ux(i,e);px(i,e);const s=rx(i,e),a=s.people,o=Jm(i,e),l=Am(i,e);return a.push(...o.roots,...l.roots),i.finish(),{s:i,physics:t,events:e,doors:n,people:a,activity:{keyboards:o.keyboards,walker:s.walker},clock:(c,h)=>{r(c),s.animate(c),o.animate(c,h),l.animate(c)}}}class yx{constructor(t,e){this.canvas=t,this.studio=e,this.gpu=new ym({canvas:t,powerPreference:"high-performance",alpha:!1,antialias:!1}),this.gpu.info.autoReset=!1;const n=new qn(2,2);this.overlay.add(new ye(n,this.quad)),this.downsample.add(new ye(n,this.selectLights));const r=this.gpu.getContext(),s=r.getExtension("WEBGL_debug_renderer_info");this.lowPower=!!(s&&/swiftshader|llvmpipe/i.test(r.getParameter(s.UNMASKED_RENDERER_WEBGL)))}canvas;studio;gpu;camera=new Ke(68,1,.035,102);mirrored=this.camera.clone();reflection=new pn(1,1,{depthBuffer:!0});target=new pn(1,1,{depthBuffer:!0});orthographic=new ll(-1,1,1,-1,0,1);overlay=new Va;highlights=new pn(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:Vn});downsample=new Va;selectLights=new Le({depthWrite:!1,depthTest:!1,uniforms:{frame:{value:this.target.texture},texel:{value:new Kt}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D frame;uniform vec2 texel;
   vec3 bright(vec2 p){
    vec3 col=texture2D(frame,p).rgb;
    return col*smoothstep(.43,.93,max(max(col.r,col.g),col.b));
   }
   void main(){
    vec2 d=texel*1.04;
    gl_FragColor=vec4(.25*(bright(u-d)+bright(u+d)+bright(u+vec2(d.x,-d.y))+bright(u+vec2(-d.x,d.y))),1.);
   }`});quad=new Le({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:this.target.texture},glow:{value:this.highlights.texture},clock:{value:0},shape:{value:new Kt},intensity:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
   }`});frames=0;lastCam="";quality="high";lowPower=!1;stats={triangles:0,calls:0,width:0,height:0};resize(t){this.quality=t;const e=innerWidth,n=innerHeight,r=t==="high"?1:t==="medium"?.82:.62,s=t==="high"?2073600:t==="medium"?1152e3:58e4,a=Math.min(devicePixelRatio*r,Math.sqrt(s/(e*n)),1.5);this.camera.aspect=e/n,this.camera.fov=this.camera.aspect<1?79:68,this.camera.updateProjectionMatrix(),this.gpu.setSize(e*a,n*a,!1);const o=this.canvas.width,l=this.canvas.height;this.highlights.setSize(Math.max(32,Math.floor(o/4)),Math.max(32,Math.floor(l/4))),this.selectLights.uniforms.texel.value.set(1/o,1/l),this.target.setSize(o,l),this.target.samples=t==="high"&&!this.lowPower?2:0,this.reflection.setSize(Math.max(16,Math.floor(o*.39)),Math.max(16,Math.floor(l*.39))),this.studio.common.res.value.set(o,l),this.studio.common.high.value=+(t==="high"),this.quad.uniforms.shape.value.set(o,l),this.quad.uniforms.intensity.value=t==="low"?0:1,this.lastCam="",this.frames=0,this.stats.width=o,this.stats.height=l}draw(t,e=this.studio.scene){const{camera:n,gpu:r,studio:s}=this;r.info.reset();const a=e===s.scene&&this.quality!=="low"&&n.rotation.x<.47,o=a?[...n.position,...n.quaternion].map(l=>l.toFixed(3)).join("|"):"";a&&(o!==this.lastCam||this.frames%12===0)&&(this.mirrored.copy(n),this.mirrored.position.y=-n.position.y,this.mirrored.rotation.set(-n.rotation.x,n.rotation.y,-n.rotation.z,"YXZ"),s.floors.visible=!1,s.common.mirror.value=null,s.common.reflection.value=0,r.setRenderTarget(this.reflection),r.render(e,this.mirrored),s.floors.visible=!0,this.lastCam=o),s.common.reflection.value=a?1:0,s.common.mirror.value=this.reflection.texture,r.setRenderTarget(this.target),r.render(e,n),this.quality!=="low"&&(r.setRenderTarget(this.highlights),r.render(this.downsample,this.orthographic)),this.quad.uniforms.clock.value=t,r.setRenderTarget(null),r.render(this.overlay,this.orthographic),this.stats.calls=r.info.render.calls,this.stats.triangles=r.info.render.triangles,this.frames++}}class Ex{office=Sx();renderer=new yx(Bt("world"),this.office.s);prefs=Wl(matchMedia("(pointer:coarse)").matches);player=new Gm(this.office.physics,this.prefs);engine=new Cm(this.office.events.list,Math.floor(Math.random()*2**32));sound=new zm;run=new Wm;gates=new Xm;screen="main";modal;controls;last=0;advised=!1;lastVolume=.58;fade=null;target=new Ie;source=new Ie;origin=new U;painted=!1;sampleStart=0;rendered=0;fps=0;debugScene;debugOpen=!1;debugHold=!1;debugUpdate;get active(){return this.screen==="game"&&!this.modal&&!this.debugOpen}get transition(){return this.fade?.kind??null}constructor(){this.controls=new km(this.renderer.canvas,this.player,()=>this.active,()=>this.pause()),bo(this.prefs),this.sound.volume(this.prefs.volume),Mo("main"),this.resize(),window.addEventListener("resize",this.resize),document.addEventListener("click",t=>{const e=t.target.closest("[data-do],[data-quality]");e?.dataset.do&&this.command(e.dataset.do),e?.dataset.quality&&this.change({quality:e.dataset.quality}),t.target===Bt("shade")&&this.dialog()}),window.addEventListener("keydown",t=>{if(!(t.repeat||t.defaultPrevented)){if(t.key==="Escape"){if(this.debugOpen)return;this.modal?this.dialog():this.screen==="game"?this.pause():this.screen==="pause"&&this.resume()}t.key==="Enter"&&!this.modal&&!this.debugOpen&&!(t.target instanceof HTMLButtonElement||t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement)&&(this.screen==="main"||this.screen==="win"?this.start():this.screen==="pause"&&this.resume())}});for(const t of["volume","sensitivity","bob"])Bt(t).addEventListener("input",()=>{const e=Bt(t);this.change({[t]:t==="bob"?e.checked:Number(e.value)/100})});this.renderer.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.pause(),Bt("problem").hidden=!1,Bt("problem").textContent="Đang khôi phục đồ họa…"}),this.renderer.canvas.addEventListener("webglcontextrestored",()=>{Bt("problem").hidden=!0,this.resize()}),requestAnimationFrame(this.frame)}change(t){Object.assign(this.prefs,t),this.sound.volume(this.prefs.volume),Oc("settings",this.prefs),bo(this.prefs),t.quality&&this.resize()}resize=()=>{this.renderer.resize(this.prefs.quality),this.painted&&this.screen==="pause"&&this.draw()};dialog(t){this.modal=t,Kl(t)}command(t){switch(t){case"instructions":case"settings":this.dialog(t);break;case"close":this.dialog();break;case"play":case"restart":this.start();break;case"pause":this.pause();break;case"continue":this.resume();break;case"quit":this.home();break;case"sound":this.prefs.volume>0?(this.lastVolume=this.prefs.volume,this.change({volume:0})):this.change({volume:this.lastVolume});break;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{});break}}setScreen(t){this.screen=t,this.modal&&this.dialog(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Mo(t),t==="game"&&!this.debugOpen?(this.controls.request(),this.sound.play(!0)):(this.controls.release(),this.sound.play(!1))}setFade(t,e=!1){const n=Bt("veil");n.style.opacity=String(Math.max(0,Math.min(1,t))),n.style.backgroundColor=e?"#fff5d9":"#020609"}prepare(){this.advised=!1,this.fade=null,this.setFade(0),this.office.doors.A.open(0),this.office.doors.B.open(0),this.engine.clear(),this.engine.last=null,this.office.clock(0),this.run.reset(),this.controls.release(!1),this.gates.reset(),this.player.reset(),this.player.sync(this.renderer.camera),this.debugHold=!1,br(0,!0)}start(){this.prepare(),this.setScreen("game"),Mr(`Lượt ghi nhớ   ·   Văn phòng bình thường
Quan sát trên đường đến cổng B. Lượt này không tính điểm.`,6600),this.draw()}pause(){this.active&&(this.setScreen("pause"),this.fade&&this.setFade(0))}resume(){this.screen==="pause"&&this.setScreen("game")}home(){this.prepare(),this.setScreen("main"),Kr()}scenario(t,e=0){this.prepare(),this.run.phase="round",this.run.progress=Math.min(7,Math.max(0,e)),this.run.startRound(t===void 0?this.engine.next({round:1,progress:this.run.progress}):this.engine.activate(t)),br(this.run.progress,!1),this.setScreen("game")}decide(t){const e=this.run.choose(t);e&&(this.controls.release(!1),this.debugUpdate||(Xl(this.run.progress),Kr()),this.fade={kind:e,gate:t,time:0,swapped:!1},this.origin.copy(this.renderer.camera.position),this.source.copy(this.renderer.camera.quaternion),this.target.setFromEuler(new Ue(0,t==="A"?Math.PI:-Math.PI/2,0,"YXZ")),this.sound.transition(e==="win"),e==="win"&&br(8,!1))}transitionFrame(t){const e=this.fade,n=this.renderer.camera;e.time+=t;const r=e.time,s=e.kind==="win",a=o=>sn.smoothstep(o,0,1);if(!e.swapped){const o=e.gate==="A"?Ui:es,l=a(r/(s?.83:.47));n.quaternion.slerpQuaternions(this.source,this.target,l),n.position.copy(this.origin).lerp(new U(o.x,$a,o.z),l*(s?.84:.53)),this.office.doors[e.gate].open(a((r-.08)/(s?1.02:.44))),this.setFade(a(s?(r-.63)/1.15:(r-.12)/.36),s)}if(s){r>2.07&&(this.setScreen("win"),this.fade=null,this.setFade(0),Kr());return}if(!e.swapped&&r>=.51){e.swapped=!0,this.advised=!1,this.office.doors[e.gate].open(0),this.engine.clear();const o=this.run.phase==="intro"?null:this.engine.next({progress:this.run.progress,round:this.run.round+1});this.run.startRound(o),this.office.clock(0),this.gates.reset(),this.player.reset(),this.player.sync(n),br(this.run.progress,this.run.phase==="intro")}e.swapped&&this.setFade(1-a((r-.61)/.45)),r>=1.08&&(this.fade=null,this.setFade(0),e.kind==="learned"&&Mr("Thấy bất thường, quay về A. Nếu bình thường, đi tới B.",5500),e.kind==="repeat"&&Mr("Lượt ghi nhớ   ·   Đi theo biển chỉ dẫn đến B để bắt đầu.",4800))}update(t){if(this.fade){this.transitionFrame(t);return}const e=this.player,n=e.update(t,s=>this.sound.foot(s));this.engine.update(t),this.office.clock(this.engine.elapsed,e.position),this.sound.update(e.position,e.yaw,this.engine.current?.id==="print-job"),this.sound.activity(e.position,e.yaw,this.engine.elapsed,this.office.activity),this.engine.current?.id==="knock"&&this.sound.knock(e.position,e.yaw,this.engine.elapsed),e.sync(this.renderer.camera);const r=this.gates.detect(n,e.position);r?this.decide(r):!this.gates.armed&&!this.advised&&e.position.z>Ui.z-.91&&Math.abs(e.position.x-Ui.x)<1&&(this.advised=!0,Mr(`Cổng A chưa kích hoạt. Hãy đi qua biển tầng ${Tn} rồi quay lại.`,4200))}draw(){this.renderer.draw(this.engine.elapsed,this.debugScene),this.painted=!0}frame=t=>{const e=Math.min(Math.max(0,(t-this.last)/1e3),.15);this.last=t,this.active&&!this.debugHold&&(this.update(e),this.draw(),this.rendered++),t-this.sampleStart>950&&(this.fps=1e3*this.rendered/(t-this.sampleStart),this.rendered=0,this.sampleStart=t),this.debugUpdate?.(),requestAnimationFrame(this.frame)}}async function Tx(){document.getElementById("startup")?.remove(),$l();const i=Bt("main").querySelector("[data-do=play]");i.disabled=!0,await Promise.allSettled([Rm,Om,document.fonts.load("400 80px Anton","AFTER VĂN THOÁT"),document.fonts.load('700 32px "Manrope Variable"',"THỨ HAI PHÒNG HỌP MỘC")]);try{const t=new Ex;i.disabled=!1,document.body.dataset.ready="true"}catch(t){console.error(t),Bt("problem").hidden=!1,Bt("problem").textContent="Không thể mở cảnh 3D. Hãy dùng trình duyệt có WebGL 2 và bật tăng tốc đồ họa."}}Tx();
