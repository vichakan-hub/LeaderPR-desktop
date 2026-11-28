/* LeaderPR PWA: network-only. Never cache app pages, API responses or tokens. */
'use strict';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
const OFFLINE=`<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#eef2ff"><title>LeaderPR — ไม่มีอินเทอร์เน็ต</title><style>body{font-family:system-ui,sans-serif;background:#f5f7fb;color:#24354b;display:grid;min-height:95vh;place-items:center;margin:0;padding:16px;box-sizing:border-box}main{max-width:400px;background:white;border:1px solid #dbe3f2;border-radius:20px;padding:24px;text-align:center}h1{color:#3730a3;margin:0}p{line-height:1.6}a{display:inline-block;background:#3730a3;color:white;text-decoration:none;padding:12px 18px;border-radius:12px}</style></head><body><main><h1>LeaderPR</h1><h2>ไม่สามารถเชื่อมต่ออินเทอร์เน็ตได้</h2><p>เพื่อความปลอดภัย แอปไม่เก็บข้อมูลผลการเรียนสำหรับใช้งานออฟไลน์ กรุณาเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่</p><a href="./">ลองใหม่</a></main></body></html>`;
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  const scope=new URL(self.registration.scope);
  if(request.method!=='GET'||request.mode!=='navigate'||url.origin!==scope.origin||!(url.pathname===scope.pathname||url.pathname===scope.pathname+'index.html'))return;
  event.respondWith((async()=>{
    try{return await fetch(request,{cache:'no-store'});}
    catch(e){return new Response(OFFLINE,{status:503,statusText:'Offline',headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"}});}
  })());
});
