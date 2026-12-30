import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
const folder = resolve(process.argv[2] || 'test-results/evidence')
const file = resolve(process.argv[3] || 'test-results/doi-chieu.html')
const texts = {
  stare: 'Ánh nhìn rời bàn phím',
  point: 'Ngón tay đổi hướng',
  hush: 'Hãy im lặng',
  'seat-swap': 'Đổi chỗ trong đêm',
  'guide-swap': 'Đổi chỗ ở hai đầu dãy',
  'patrol-swap': 'Đổi ca sau lớp kính',
  wave: 'Bàn tay vẫy',
  knock: 'Sau lớp kính',
  'floor-zero': 'Tầng không',
  stay: 'Lời nhắn trên tường',
  pulse: 'Đèn chập chờn',
  restless: 'Ghế tự trượt',
  'wrong-desk': 'Số bàn sai',
  overtime: 'Màn hình tự sáng',
  warning: 'Cảnh báo đỏ',
  'print-job': 'Lệnh in lúc nửa đêm',
  eyes: 'Ánh mắt trên màn hình',
  archive: 'Tháp hồ sơ',
  coffee: 'Cốc cà phê lơ lửng',
  counterclock: 'Thời gian đảo chiều',
  scarlet: 'Tán cây đỏ',
  roots: 'Cây mọc ngược',
  inverted: 'Biển treo ngược',
  lockdown: 'Đèn báo động',
  backwards: 'Ghế quay lưng',
  'lost-name': 'Biển phòng lạ',
  'wrong-way': 'Lối về',
  'screens-crossed': 'Hai màn hình đổi chỗ',
  'quiet-printer': 'Im lặng tuyệt đối',
  'missing-pass': 'Thẻ nhân viên biến mất',
  'paper-moon': 'Trăng khuyết',
  'desk-swap': 'Vị trí cuốn sổ',
  'dial-swap': 'Ba giờ hay chín giờ?',
  'low-handle': 'Cánh tủ thứ ba',
  'clip-down': 'Tờ giấy ngược',
  'extra-reader': 'Thêm một đầu đọc thẻ',
  'wrong-file': 'Mở nhầm tệp ở D 09',
}
const order = Object.keys(texts)
const shots = JSON.parse(readFileSync(resolve(folder, 'checks.json'), 'utf8')).sort(
  (a, b) => order.indexOf(a.id) - order.indexOf(b.id),
)
if (
  new Set(shots.map((a) => a.id)).size !== order.length ||
  shots.length !== order.length ||
  shots.some((a) => a.residual > 5 || a.changed < 60 || !texts[a.id])
)
  throw Error('Incomplete comparison')
const jpeg = (name) =>
  'data:image/jpeg;base64,' + readFileSync(resolve(folder, name + '.jpg')).toString('base64')
for (const shot of shots) {
  shot.title = texts[shot.id]
  shot.normal = jpeg(shot.id + '-normal')
  shot.effect = jpeg(shot.id)
}
const residual = shots.reduce((v, a) => v + a.residual, 0)
writeFileSync(
  file,
  `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AFTER HOURS · Đối chiếu hiện tượng</title>
<style>
*{box-sizing:border-box}html{background:#081317;color:#e6eeeb;font-family:system-ui,sans-serif;color-scheme:dark}
body{margin:0 auto;padding:clamp(16px,4vw,64px);max-width:1620px}header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #264046;padding-bottom:25px;gap:18px;flex-wrap:wrap}
mark{color:#a2edd9;background:none;font:600 12px monospace;letter-spacing:2px}
h1{font-size:clamp(22px,3vw,48px);letter-spacing:-.04em;margin:8px 0 0}
summary{cursor:pointer;color:#ade9d9}details,small{font-size:14px;color:#a4b6b7;line-height:1.65}
main{display:grid;grid-template-columns: minmax(0,1fr) minmax(275px,28%);gap:clamp(16px,2.6vw,40px);margin:32px 0}
button,select{cursor:pointer;font:inherit;color:#d5e8e5;padding:11px 13px;background:#13252b;border-radius:6px;border:1px solid #284044}
button:hover,select:hover{border-color:#8edfc8}
button[aria-pressed=true]{background:#a3f3de;color:#102528;border-color:transparent;font-weight:650}
nav,footer{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
nav div{display:flex;gap:6px}
#n{letter-spacing:1px;font:500 13px monospace;color:#a3c9ca}
figure{margin:15px 0;position:relative;background:#050c11;line-height:0}
img{width:100%;aspect-ratio:16/9;object-fit:contain;border-radius:5px;cursor:pointer}
h2{margin:8px 0;font-size:clamp(22px,2.4vw,37px);letter-spacing:-.03em}
p{line-height:1.6;color:#bdd0cd;margin:.5em 0}
.label{font:500 12px monospace;color:#96ded0;letter-spacing:.02em}
aside{display:flex;flex-direction:column;gap:18px}label{display:grid;gap:10px}
select{width:100%;min-width:0}aside section{padding-top:19px;border-top:1px solid #254046}
#mini{display:block;width:100%;margin:14px auto}
footer{padding-top:22px;border-top:1px solid #254046}
@media(max-width:850px){main{grid-template-columns:minmax(0,1fr);margin-top:17px}#mini{max-width:370px}nav{font-size:13px}button{padding:9px 10px}header{padding-bottom:16px}}
</style></head><body>
<header><div><mark>AFTER HOURS &nbsp; / &nbsp; KIỂM THỬ</mark><h1>Đối chiếu ${shots.length} hiện tượng</h1></div><small>Ảnh chụp trong game · 960 × 540<br>Trang này có tiết lộ các hiện tượng.</small></header>
<main><article>
<nav><div><button id="normal">Bình thường</button><button id="effect">Bất thường</button></div>
<div><button id="prev" aria-label="Hiện tượng trước">←</button><button id="next" aria-label="Hiện tượng sau">→</button></div></nav>
<figure><img id="frame" alt=""></figure>
<small>Nhấn vào ảnh hoặc phím cách để chuyển trạng thái. Dùng ← và → để đổi hiện tượng.</small>
</article>
<aside><label><mark>ĐỘ KHÓ</mark><select id="tier" aria-label="Lọc theo độ khó"></select></label>
<label><span id="n"></span><select id="list" aria-label="Chọn hiện tượng"></select></label>
<div><span class="label" id="area"></span><h2 id="name"></h2><p id="desc"></p><small id="stage"></small></div>
<section><mark>VỊ TRÍ QUAN SÁT</mark>
<svg id="mini" viewBox="8 0 707 300" aria-label="Vị trí chụp trên tuyến chữ L">
<path d="M26 19H697V140H521V223H426V285H297V223H26Z" fill="#17292d" stroke="#55777c" stroke-width="3"/>
<g id="rows" fill="#3d5558"></g>
<path d="M308 255V175H296.5V81H690" fill="none" stroke="#9ce8d6" stroke-width="6" stroke-linejoin="round"/>
<g fill="#e6faf3" font-size="26" font-weight="700"><text x="321" y="267">A</text><text x="658" y="62">B</text></g>
<path id="ray" fill="none" stroke="#ffb985" stroke-width="4"/><circle id="dot" fill="#ffbc84" r="12" stroke="#1b2124" stroke-width="3"/>
</svg><small id="camera"></small></section>
<section><span class="label" id="code"></span><p id="result"></p></section></aside></main>
<footer><details><summary>Cách kiểm tra hình ảnh</summary>
<p>Mỗi lần so sánh dùng cùng góc nhìn, độ phân giải và hạt nhiễu của khung hình. Đo ảnh chuẩn, bật hiện tượng rồi chụp ảnh thứ hai sau 1,15 giây với cử chỉ tương tác hoặc 0,25 giây với các hiện tượng còn lại. Sau khi chạy thêm 3,77 giây, khôi phục hiện tượng và chụp lại. Các số đo lấy trực tiếp từ canvas trước khi nén JPEG.</p>
<p>Đếm một pixel thay đổi nếu tổng chênh lệch tuyệt đối ở ba kênh màu lớn hơn 54. Khi kiểm tra khôi phục, dùng ngưỡng 6. Đây là ảnh tĩnh của hiện tượng. Các thay đổi chuyển động được xem đầy đủ qua chế độ debug của game.</p></details>
<mark>${shots.length}/${shots.length} ĐẠT &nbsp; · &nbsp; ${residual} PIXEL CÒN KHÁC SAU RESET</mark></footer>
<script>
const allShots=${JSON.stringify(shots)};let data=allShots;
let k=0,active=false;
const el=id=>document.getElementById(id);
const n=i=>String(i).padStart(2,'0');
const levels={'Dễ':'Lượt 1–2','Vừa':'Lượt 3–6','Khó':'Lượt 5–7','Rất khó':'Chỉ lượt 8'};
el('tier').add(new Option('Tất cả · '+allShots.length,''));
for(const level of Object.keys(levels)){
 const count=allShots.filter(a=>a.difficulty===level).length;
 if(count)el('tier').add(new Option(level+' · '+count,level));
}
function filter(){
 const tier=el('tier').value;
 data=allShots.filter(a=>!tier||a.difficulty===tier);
 el('list').replaceChildren();
 data.forEach((a,i)=>el('list').add(new Option(n(i+1)+'   '+a.title,i)));
 k=0;active=false;draw();
}
el('tier').onchange=filter;
for(const x of [50,84,118,151,185,219,252,282,310,341,375,409,442,476]){
 const r=document.createElementNS('http://www.w3.org/2000/svg','rect');
 for(const [key,value] of Object.entries({x:x-7,y:92,width:14,height:74}))r.setAttribute(key,value);
 el('rows').append(r)
}
function draw(){
 const a=data[k];el('list').value=String(k);
 el('n').textContent='HIỆN TƯỢNG   '+n(k+1)+' / '+n(data.length);
 el('frame').src=active?a.effect:a.normal;el('frame').alt=a.title+(active?' · bất thường':' · bình thường');
 el('normal').setAttribute('aria-pressed',!active);el('effect').setAttribute('aria-pressed',active);
 el('name').textContent=a.title;el('area').textContent=a.zone+'   /   '+a.difficulty;
 el('stage').textContent=levels[a.difficulty]+' · 55% khả năng có bất thường mỗi lượt';
 el('desc').textContent=a.description;el('code').textContent=a.id;
 const [x,z,u,v]=a.view;
 el('dot').setAttribute('cx',x);el('dot').setAttribute('cy',z);
 el('ray').setAttribute('d','M'+x+' '+z+'L'+u+' '+v);
 el('camera').textContent='Điểm chụp ('+x+', '+z+') trên sơ đồ gốc.';
 el('result').textContent=a.changed.toLocaleString('vi-VN')+' pixel thay đổi · '+a.residual+' pixel còn khác sau khi khôi phục.';
}
const change=d=>{k=(k+d+data.length)%data.length;active=false;draw()}
el('next').onclick=()=>change(1);el('prev').onclick=()=>change(-1);
el('normal').onclick=()=>{active=false;draw()};el('effect').onclick=()=>{active=true;draw()};
el('list').onchange=()=>{k=Number(el('list').value);change(0)}
el('frame').onclick=()=>{active=!active;draw()};
document.onkeydown=e=>{if(e.target.closest('select,summary')||e.altKey||e.ctrlKey||e.metaKey)return;if(e.code==='ArrowRight')change(1);if(e.code==='ArrowLeft')change(-1);if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();active=!active;draw()}}
filter();
</script></body></html>`,
)
console.log('Written', shots.length, 'blended pairs to', file)
