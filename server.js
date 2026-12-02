const http=require('http');
const fs=require('fs');
const path=require('path');
const WebSocket=require('ws');
const PORT=process.env.PORT||8080;
const ROOT=__dirname;
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,`http://${req.headers.host}`).pathname;
 const routes={'/':'index.html','/camera':'camera.html','/camera.html':'camera.html'};
 const file=routes[pathname]||pathname.replace(/^\/+/,'');
 const full=path.resolve(ROOT,file);
 if(!full.startsWith(ROOT+path.sep)){res.writeHead(403);return res.end('Forbidden')}
 fs.readFile(full,(err,data)=>{
  if(err){res.writeHead(404);return res.end('Not found')}
  const ext=path.extname(full);
  const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json'};
  res.writeHead(200,{'Content-Type':types[ext]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);
 });
});
const wss=new WebSocket.Server({server});
const clients=new Map();
const send=(ws,obj)=>{if(ws&&ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(obj))};
wss.on('connection',ws=>{
 ws.on('message',raw=>{
  let m;try{m=JSON.parse(raw)}catch{return}
  if(m.type==='register'){
   ws.role=m.role;ws.id=String(m.id||'unknown').slice(0,48);
   if(ws.role==='control'){
    clients.set('control',ws);
    for(const [id,c] of clients)if(c.role==='phone')send(ws,{type:'phone-online',id});
   }else if(ws.role==='phone'){
    clients.set(ws.id,ws);send(clients.get('control'),{type:'phone-online',id:ws.id});
   }
   return;
  }
  const target=clients.get(String(m.to||''));
  if(target)send(target,{...m,from:ws.id});
 });
 ws.on('close',()=>{
  if(ws.id&&clients.get(ws.id)===ws)clients.delete(ws.id);
  if(ws.role==='phone')send(clients.get('control'),{type:'phone-offline',id:ws.id});
  if(ws.role==='control'&&clients.get('control')===ws)clients.delete('control');
 });
});
server.listen(PORT,'0.0.0.0',()=>console.log(`Cricket TV running on port ${PORT}`));
