// uso: node render.js   (gera JPEGs, PDF e MP4 em ../conteudo/2026-12-22)
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const dia='2026-12-22',out=path.join(__dirname,'../conteudo',dia),u=f=>'file://'+path.join(__dirname,f);
(async()=>{
 const b=await chromium.launch();
 const p=await b.newPage({viewport:{width:7560,height:2800}});
 await p.goto(u(dia+'.html'));await p.evaluate(()=>document.fonts.ready);
 const j=(clip,n)=>p.screenshot({path:path.join(out,n),type:'jpeg',quality:93,clip});
 await j({x:0,y:0,width:1080,height:1350},'post-1-estatico.jpg');
 const imgs=[];
 for(let i=0;i<7;i++){const n=`post-2-carrossel-${i+1}.jpg`;await j({x:1080*i,y:1350,width:1080,height:1350},n);imgs.push(n)}
 const q=await b.newPage();
 await q.setContent('<style>@page{size:1080px 1350px;margin:0}body{margin:0}img{display:block;width:1080px;height:1350px;break-after:page}img:last-child{break-after:auto}</style>'+imgs.map(n=>`<img src="data:image/jpeg;base64,${fs.readFileSync(path.join(out,n)).toString('base64')}">`).join(''));
 await q.pdf({path:path.join(out,'post-2-carrossel.pdf'),width:'1080px',height:'1350px',printBackground:true});
 const r=await b.newPage({viewport:{width:1080,height:1920}});
 await r.goto(u('reel.html'));await r.evaluate(()=>document.fonts.ready);
 await r.evaluate(()=>quadro(7.5));await r.screenshot({path:path.join(out,'post-3-reel-capa.jpg'),type:'jpeg',quality:93});
 const t=fs.mkdtempSync(path.join(os.tmpdir(),'reel-')),F=8,N=await r.evaluate(()=>DUR)*F;
 for(let i=0;i<N;i++){await r.evaluate(t=>quadro(t),i/F);await r.screenshot({path:path.join(t,String(i).padStart(4,'0')+'.png')})}
 execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',F,'-i',path.join(t,'%04d.png'),'-f','lavfi','-i','anullsrc=r=44100:cl=stereo','-shortest','-r','30','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart',path.join(out,'post-3-reel.mp4')]);
 fs.rmSync(t,{recursive:true});await b.close();
})();
