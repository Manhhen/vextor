import { courses,papers } from "./traffic-config.js";
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const num=n=>(n||0).toLocaleString("vi-VN");
const link="/quan-tri";
const head=`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vextor · Quản trị</title>
<style>*{box-sizing:border-box}body{background:#f5f6fb;color:#181934;margin:0;font:16px/1.5 system-ui,sans-serif}main{max-width:1120px;padding:28px 18px;margin:auto}header,nav,.row{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}header b{color:#5541d8;font-size:23px;letter-spacing:-1px}article{background:white;border:1px solid #e3e5ef;border-radius:18px;padding:22px;margin:14px 0}h1,h2{letter-spacing:-.04em;margin:10px 0}h2{font-size:19px}small,p{color:#61667e}small{font-size:14px}a,button,input{font:inherit;border:1px solid #daddeb;border-radius:10px;padding:9px 14px;background:white;color:#4732cc;text-decoration:none;font-weight:600;cursor:pointer}a.active,.primary{background:#5842df;color:white;border-color:#5842df}.login{max-width:405px;margin:12vh auto;padding:32px}.login input,.login button{width:100%;margin-top:10px}.login input{cursor:text;color:#181934}label{display:block;margin-top:26px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:18px 0}.grid article{margin:0}.grid strong{font-size:30px;display:block}.live{color:#04795c}.two{grid-template-columns:1fr 1fr}.row{border-top:1px solid #edf0f7;padding:13px 0;flex-wrap:nowrap}.row b{color:#5240d6}.chart{display:flex;align-items:end;gap:4px;height:180px;overflow-x:auto}.col{flex:1;text-align:center;min-width:36px;color:#595d75;font-size:12px}.bar{background:#6857ee;border-radius:6px 6px 0 0;margin:4px auto;width:min(45px,90%)}nav{justify-content:start}nav a{font-size:14px}details{margin-top:14px}summary{cursor:pointer;color:#5943e8}@media(max-width:720px){.grid{grid-template-columns:1fr 1fr;gap:8px}.two{grid-template-columns:1fr}article{padding:14px}nav a{padding:8px}h1{font-size:26px}}</style><main>`;
export function page(data,error=""){
 if(!data)return head+`<article class="login"><header><b>Vextor</b></header><h1>Đăng nhập quản trị</h1><form method="post" action="/quan-tri/login"><label>Mã quản trị<input type="password" name="key" autocomplete="current-password" required maxlength="128" autofocus></label><button class="primary">Đăng nhập</button></form><p role="alert">${esc(error)}</p></article></main></html>`;
 const {count,online,visits,series,span,at}=data;
 function ranking(title,obj,type){
  const list=Object.entries(obj).map(([k,v])=>[v,count[type+":"+k]||0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  return '<article><h2>'+title+'</h2>'+ (list.length?list.map(([v,n])=>'<div class="row"><span>'+esc(v)+'</span><b>'+num(n)+'</b></div>').join(""):'<p>Chưa có hoạt động trong kỳ này.</p>')+'</article>';
 }
 const max=Math.max(1,...series.map(x=>x[1]));
 return head+`<header><b>Vextor / Quản trị</b><form method="post" action="/quan-tri/logout"><input type="hidden" name="end" value="1"><button>Đăng xuất</button></form></header>
 <h1>Lưu lượng truy cập</h1><div class="row"><small id="stamp">Cập nhật lúc ${at} · Giờ Việt Nam</small><a href="?days=${span}">Làm mới</a></div>
 <small id="state">Online, phiên và lượt tải trang tự cập nhật mỗi 5 giây</small>
 <script nonce="${data.nonce}">
 addEventListener('DOMContentLoaded',()=>{
  const state=document.getElementById('state'),label=state.textContent;
  const fields=document.querySelectorAll('.grid article strong');
  let busy=false;
  async function refresh(){
   if(document.hidden||busy)return;
   busy=true;
   try{
    const r=await fetch('/quan-tri?live=1&days=${span}',{cache:'no-store',signal:AbortSignal.timeout(8000)});
    if(r.status===401){location.replace('/quan-tri');return}
    if(!r.ok)throw Error();
    const m=await r.json();
    [m.online,...m.visits,m.views].forEach((n,i)=>fields[i].textContent=n.toLocaleString('vi-VN'));
    document.getElementById('stamp').textContent='Cập nhật lúc '+m.at+' · Giờ Việt Nam';
    state.textContent=label;
   }catch{state.textContent='Chưa cập nhật được số liệu. Đang tự thử lại…'}
   finally{busy=false}
  }
  setInterval(refresh,5000);
  document.addEventListener('visibilitychange',refresh);
 });
 </script>
 <div class="grid">${["Đang online","Phiên hôm nay","Phiên 7 ngày","Phiên 30 ngày"].map((s,i)=>'<article><small>'+s+'</small><strong class="'+(!i?'live':'')+'">'+num([online,...visits][i])+'</strong></article>').join("")}</div>
 <nav>${[1,7,30,90].map(d=>'<a class="'+(span===d?'active':'')+'" href="?days='+d+'">'+(d===1?'Hôm nay':d+' ngày')+'</a>').join("")}</nav>
 <article><h2>Trình duyệt hoạt động theo ngày</h2><div class="chart">${series.map(([d,n])=>'<div class="col" title="'+d+'">'+num(n)+'<div class="bar" style="height:'+Math.max(1,Math.round(120*n/max))+'px"></div>'+d.slice(8)+'/'+d.slice(5,7)+'</div>').join("")}</div></article>
 <div class="grid">${[["Lượt tải trang",count.visit],["Đề đã hoàn thành",Object.keys(count).filter(k=>k.startsWith("paper:")).reduce((n,k)=>n+count[k],0)],["Chạy thử C++",count.run],["Nộp C++",count.submit]].map(([s,n])=>'<article><small>'+s+'</small><strong>'+num(n)+'</strong></article>').join("")}</div>
 <div class="grid two">${ranking("Lượt mở theo môn",courses,"course")}${ranking("Lượt hoàn thành đề trắc nghiệm",papers,"paper")}</div>
 <details><summary>Cách tính thống kê</summary><p>Online là số trình duyệt hoạt động trong 2 phút gần đây. Phiên mới bắt đầu sau 30 phút không hoạt động. Số trình duyệt chỉ ước tính số người dùng. Lượt chạy và nộp tính khi gửi yêu cầu. Đề cá nhân không được ghi nhận. Dữ liệu bắt đầu từ khi triển khai và lưu trong 90 ngày.</p></details></main></html>`;
}
