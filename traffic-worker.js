import next from "./.open-next/worker.js";
import { DurableObject } from "cloudflare:workers";
import { page } from "./traffic-view.js";
import { papers, courses, verifier } from "./traffic-config.js";

const path="/quan-tri", name="__Host-vxowner", day=86400000;
const date=t=>new Date(t+7*3600000).toISOString().slice(0,10);
const hash=async x=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(x))),b=>b.toString(16).padStart(2,"0")).join("");
const headers={"Cache-Control":"private, no-store","Referrer-Policy":"same-origin","X-Frame-Options":"DENY","X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex, nofollow","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"};
function response(txt,status=200,extra={}){return new Response(txt,{status,headers:{...headers,"Content-Type":"text/html;charset=utf-8",...extra}})}
function redirect(key){return response(null,303,{Location:path,"Set-Cookie":name+"="+key+"; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age="+(key?28800:0)})}
export class VextorTraffic extends DurableObject {
 constructor(ctx,env){
  super(ctx,env);
  this.q=(sql,...args)=>ctx.storage.sql.exec(sql,...args).toArray();
  this.q("CREATE TABLE IF NOT EXISTS counts(d TEXT,k TEXT,n INTEGER,PRIMARY KEY(d,k))");
  this.q("CREATE TABLE IF NOT EXISTS people(d TEXT,id TEXT,t INTEGER,PRIMARY KEY(d,id))");
  this.q("CREATE INDEX IF NOT EXISTS visitor ON people(id,d)");this.q("CREATE INDEX IF NOT EXISTS recent ON people(t)");
  this.q("CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,t INTEGER)");
  this.q("CREATE TABLE IF NOT EXISTS limits(id TEXT PRIMARY KEY,t INTEGER,n INTEGER)");
 }
 async fetch(req){
  const u=new URL(req.url),now=Date.now(),d=date(now),q=this.q;
  if(this.cleaned!==d){
   q("DELETE FROM people WHERE d<?",date(now-day*89));q("DELETE FROM counts WHERE d<?",date(now-day*89));
   q("DELETE FROM sessions WHERE t<?",now);q("DELETE FROM limits WHERE t<?",now);this.cleaned=d;
  }
  const post=req.method==="POST";
  if(post&&(req.headers.get("Origin")!==u.origin||Number(req.headers.get("Content-Length")||1000)>512))return response(null,403);
  const rate=(k,n,ms)=>{
   const row=q("INSERT INTO limits VALUES(?,?,1) ON CONFLICT(id) DO UPDATE SET n=CASE WHEN t<? THEN 1 ELSE n+1 END,t=CASE WHEN t<? THEN excluded.t ELSE t END RETURNING n",k,now+ms,now,now)[0];
   return row.n<=n;
  };
  if(u.pathname==="/api/vx-events"){
   if(!post||req.headers.get("Content-Type")!=="application/json")return response(null,405);
   const payload=await req.json().catch(()=>null);
   if(!payload||!/^[a-f0-9-]{36}$/.test(payload.id)||typeof payload.id!=="string")return response(null,400);
   const {event,key=""}=payload;
   if(!["visit","pulse","course","paper","run","submit"].includes(event)||typeof key!=="string"||
    (event==="course"?!Object.hasOwn(courses,key):event==="paper"?!Object.hasOwn(papers,key):key!==""))return response(null,400);
   const id=await hash(payload.id);
   if(!rate(id,75,60000))return response(null,429);
   const inc=k=>q("INSERT INTO counts VALUES(?,?,1) ON CONFLICT(d,k) DO UPDATE SET n=n+1",d,k);
   const prev=q("SELECT t FROM people WHERE id=? AND d>=? ORDER BY d DESC LIMIT 1",id,date(now-day))[0];
   if(!prev||now-prev.t>=1800000)inc("visits");
   q("INSERT OR REPLACE INTO people VALUES(?,?,?)",d,id,now);
   if(event!=="pulse")inc(event+(key?":"+key:""));
   return response(null,204);
  }
  const raw=req.headers.get("Cookie")?.split(/;\s*/).find(c=>c.startsWith(name+"="))?.slice(name.length+1);
  const token=raw?await hash(raw):"";
  const valid=token&&q("SELECT 1 FROM sessions WHERE id=? AND t>?",token,now).length;
  if(post){
   if(u.pathname===path+"/logout"){q("DELETE FROM sessions WHERE id=?",token);return redirect("")}
   if(u.pathname!==path+"/login")return response(null,404);
   if(!rate("login:"+await hash(req.headers.get("cf-connecting-ip")||"local"),8,300000))return response(page(null,"Thử lại sau 5 phút."),429);
   const pwd=new URLSearchParams(await req.text()).get("key");
   if(!pwd||await hash(pwd)!==verifier)return response(page(null,"Mã đăng nhập không đúng."),401);
   const session=crypto.randomUUID()+crypto.randomUUID();
   const digest=await hash(session);
   q("DELETE FROM sessions");q("INSERT INTO sessions VALUES(?,?)",digest,now+28800000);
   return redirect(session);
  }
  if(req.method!=="GET"||u.pathname!==path)return response(null,404);
  const live=u.searchParams.has("live");
  if(!valid)return live?response(null,401):response(page(null));
  const span=[1,7,30,90].includes(+u.searchParams.get("days"))?+u.searchParams.get("days"):7;
  const since=n=>date(now-(n-1)*day);
  const visits=n=>q("SELECT coalesce(sum(n),0) AS n FROM counts WHERE d>=? AND k='visits'",since(n))[0].n;
  const count=Object.fromEntries(q("SELECT k,sum(n) AS n FROM counts WHERE d>=? GROUP BY k",since(span)).map(r=>[r.k,r.n]));
  const daily=Object.fromEntries(q("SELECT d,count(*) AS n FROM people WHERE d>=? GROUP BY d",since(span)).map(r=>[r.d,r.n]));
  const metrics={visits:[visits(1),visits(7),visits(30)],online:q("SELECT count(DISTINCT id) AS n FROM people WHERE t>=?",now-120000)[0].n,at:new Date(now+25200000).toISOString().slice(0,19).replace("T"," ")};
  if(live)return response(JSON.stringify({...metrics,views:count.visit||0}),200,{"Content-Type":"application/json"});
  const nonce=crypto.randomUUID();
  return response(page({span,count,nonce,...metrics,series:Array.from({length:span},(_,i)=>[since(span-i),daily[since(span-i)]||0])}),200,{
   "Content-Security-Policy":headers["Content-Security-Policy"]+"; connect-src 'self'; script-src 'nonce-"+nonce+"'"
  });
 }
}
export default {async fetch(req,env,ctx){
 const url=new URL(req.url),p=url.pathname;
 if(p==="/dashboard"||p==="/quan-tri/")return Response.redirect(url.origin+path,302);
 if(p===path||p.startsWith(path+"/")||p==="/api/vx-events"){
  const stub=env.VX_TRAFFIC.get(env.VX_TRAFFIC.idFromName("v1"));
  return stub.fetch(req);
 }
 return next.fetch(req,env,ctx);
}};
