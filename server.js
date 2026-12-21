const http=require('http'),fs=require('fs'),path=require('path'),WebSocket=require('ws');
const root=__dirname,port=process.env.PORT||8080;
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p==='/')p='/index.html';let f=path.join(root,p);if(!f.startsWith(root)){res.writeHead(403).end();return}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404).end('Not found');return}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(b)})});
const wss=new WebSocket.Server({server}),rooms=new Map();let next=1;
function send(ws,o){if(ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(o))}
function broadcast(room,o){for(const c of room.clients)send(c,o)}
function roomState(room){return {type:'state',game:room.game,players:room.clients.size,playersData:[...room.clients].map(c=>({id:c.pid,name:c.name,x:c.x||0,y:c.y||0,mark:c.mark||''})),board:room.board,turn:room.turn,winner:room.winner}}
wss.on('connection',ws=>{ws.pid=String(next++);ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}
if(m.type==='join'){let code=String(m.room||'LOBBY').toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,12)||'LOBBY';let game=['arena','race','ttt'].includes(m.game)?m.game:'arena';let key=game+':'+code;let room=rooms.get(key);if(!room){room={key,game,clients:new Set(),board:Array(9).fill(''),turn:'X',winner:'',tick:0};rooms.set(key,room)}if(room.clients.size>=2){send(ws,{type:'error',message:'Room is full. Try another room code.'});return}ws.room=room;ws.name=String(m.name||'Player').slice(0,18);ws.mark=room.clients.size===0?'X':'O';room.clients.add(ws);broadcast(room,roomState(room));return}
let r=ws.room;if(!r)return;
if(m.type==='move'&&r.game==='ttt'){let i=Number(m.index);if(!Number.isInteger(i)||i<0||i>8||r.board[i]||r.winner||ws.mark!==r.turn)return;r.board[i]=ws.mark;let b=r.board,lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];if(lines.some(a=>a.every(k=>b[k]===ws.mark)))r.winner=ws.mark;else if(b.every(Boolean))r.winner='DRAW';else r.turn=ws.mark==='X'?'O':'X';broadcast(r,roomState(r));}
if(m.type==='input'&&['arena','race'].includes(r.game)){ws.x=Math.max(0,Math.min(1,Number(m.x)||0));ws.y=Math.max(0,Math.min(1,Number(m.y)||0));broadcast(r,roomState(r))}
if(m.type==='restart'&&r.game==='ttt'&&r.clients.size===2){r.board=Array(9).fill('');r.turn='X';r.winner='';broadcast(r,roomState(r))}
});ws.on('close',()=>{let r=ws.room;if(!r)return;r.clients.delete(ws);broadcast(r,{...roomState(r),type:'state',message:'A player disconnected'});if(!r.clients.size)rooms.delete(r.key)})});
server.listen(port,'0.0.0.0',()=>console.log(`Game Online running at http://localhost:${port}`));
