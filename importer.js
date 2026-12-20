/* Imports a student's OWN topical PDFs in the browser (nothing is uploaded anywhere).
   Format handler: "A2 CS P3 Chapter NN Topical" PDFs. Each question starts on a page with a "Qn" label and a paper code
   such as 9618/31/O/N/21-Q9. Mark schemes are drawn inside a red double border, which is how question and mark scheme are separated.
   To support another PDF layout, add a handler to HANDLERS. */
window.IMP=(function(){
 var lib=null,CODE=/9618\/(\d{2})\/(SP|M\/J|O\/N|F\/M)\/(\d{2})(?:-Q(\d+))?/,TW=860;
 function pdfjs(){if(lib)return lib;var base='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/';
  lib=import(base+'pdf.min.mjs').then(function(m){m.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';return m});return lib}
 function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=Math.max(1,h);return c}
 function redTop(d,W,H){var need=W/2*0.55;for(var y=0;y<H;y++){var c=0,r=y*W*4;for(var x=0;x<W;x+=2){var i=r+x*4;if(d[i]>170&&d[i+1]<90&&d[i+2]<90)c++}if(c>need)return y}return -1}
 function trim(c){var W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data,t=0,b=H-1;
  function ink(y){for(var x=0;x<W;x+=2){var i=(y*W+x)*4;if(d[i]<225||d[i+1]<225||d[i+2]<225)return true}return false}
  while(t<H-1&&!ink(t))t++;while(b>t&&!ink(b))b--;t=Math.max(0,t-8);b=Math.min(H-1,b+8);
  var o=cv(W,b-t+1);o.getContext('2d').drawImage(c,0,t,W,b-t+1,0,0,W,b-t+1);return o}
 function crop(src,y0,y1){y0=Math.max(0,Math.round(y0));y1=Math.min(src.height,Math.round(y1));if(y1-y0<8)return null;
  var o=cv(src.width,y1-y0);o.getContext('2d').drawImage(src,0,y0,src.width,y1-y0,0,0,src.width,y1-y0);return trim(o)}
 function stitch(parts){parts=parts.filter(Boolean);if(!parts.length)return null;var W=parts[0].width,H=parts.reduce(function(a,p){return a+p.height+6},0)-6,o=cv(W,H),x=o.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,W,H);var y=0;parts.forEach(function(p){x.drawImage(p,0,y);y+=p.height+6});return o}
 function blob(c){return new Promise(function(r){c.toBlob(r,'image/jpeg',0.8)})}
 function missing(){var c=cv(TW,70),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,TW,70);x.fillStyle='#8a1010';x.font='16px sans-serif';x.fillText('No mark scheme was found for this question in the PDF.',16,40);return c}
 function meta(ch,code,k,file,q){var m=code&&code.match(CODE),paper=3,variant=0,series='',year=0,qno=k;
  if(m){var s=m[1];paper=s[0]==='0'?+s[1]:+s[0];variant=s[0]==='0'?0:+s[1];series=m[2];year=2000+ +m[3];if(m[4])qno=+m[4]}
  return{id:'a-'+ch+'-'+(code||'q'+k),src:file.name,lv:'a',paper:paper,topic:'a'+ch,code:code||('Chapter '+ch+' Q'+k),year:year,series:series,variant:variant,qno:qno,kind:'img',marks:arguments[5]||1,w:q.width,h:q.height}}
 async function chapter(file,doc,io){
  var ch=+file.name.match(/Chapter[_\s-]*(\d+)/i)[1],n=doc.numPages,cur=null,count=0;
  if(!TOP['a'+ch]){io.log('Skipped '+file.name+': chapter '+ch+' is not an A2 chapter (13-20).');return 0}
  async function fin(){if(!cur)return;var c=cur;cur=null;var q=stitch(c.q);if(!q)return;var ms=stitch(c.ms)||missing();var hits=(c.markText.match(/\[(\d+)\]/g)||[]),marks=hits.reduce(function(a,x){return a+(parseInt(x.slice(1,-1),10)||0)},0)||1;
   await DB.put(meta(ch,c.code,c.k,file,q,marks),await blob(q),await blob(ms));count++}
  for(var p=1;p<=n;p++){
   io.status(file.name+': page '+p+' of '+n+' ('+count+' questions so far)');
   var page=await doc.getPage(p),v0=page.getViewport({scale:1}),sc=TW/v0.width,vp=page.getViewport({scale:sc});
   var c=cv(Math.round(vp.width),Math.round(vp.height)),ctx=c.getContext('2d',{willReadFrequently:true});
   ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
   await page.render({canvasContext:ctx,viewport:vp}).promise;
   var tc=await page.getTextContent(),isStart=false,code=null,codeY=0,foot=0;
   tc.items.forEach(function(it){var s=(it.str||'').trim();if(/^Q\d+$/.test(s))isStart=true;var m=!code&&s.match(CODE);if(m){code=m[0];codeY=(v0.height-it.transform[5])*sc}if(!foot&&/^Page$/.test(s))foot=(v0.height-(it.transform[5]+(it.height||10)))*sc-5});
   if(isStart){await fin();cur={code:code,k:count+1,q:[],ms:[],msOn:false,markText:''}}
   if(cur){var W=c.width,H=c.height,rt=redTop(ctx.getImageData(0,0,W,H).data,W,H),top=isStart?Math.max(codeY+0.018*H,0.1*H):0,bot=foot>0.6*H?foot:H*0.935;if(!cur.msOn)cur.markText+=' '+tc.items.map(function(x){return x.str||''}).join(' ');
    if(rt<0){(cur.msOn?cur.ms:cur.q).push(crop(c,cur.msOn?0:top,bot))}
    else{if(rt>0.14*H&&!cur.msOn)cur.q.push(crop(c,top,rt-4));cur.ms.push(crop(c,rt-4,bot));cur.msOn=true}}
   page.cleanup()}
  await fin();io.log(file.name+': imported '+count+' questions (chapter '+ch+', '+TOP['a'+ch][0]+').');return count}
 var HANDLERS=[{name:'A2 Paper 3 chapter topical',test:async function(file,doc){if(!/Chapter[_\s-]*\d+/i.test(file.name))return false;
  var t=await(await doc.getPage(1)).getTextContent();return t.items.some(function(i){return /9618/.test(i.str||'')})},run:chapter}];
 async function run(files,io){var total=0;try{if(navigator.storage&&navigator.storage.persist)await navigator.storage.persist()}catch(e){}
  var lib;try{lib=await pdfjs()}catch(e){io.log('Could not load the PDF engine ('+e.message+'). Serve the site over http(s), not file://.');return 0}
  for(var i=0;i<files.length;i++){var f=files[i];
   try{var task=lib.getDocument({data:new Uint8Array(await f.arrayBuffer())}),doc=await task.promise,done=false;
    for(var j=0;j<HANDLERS.length&&!done;j++){if(await HANDLERS[j].test(f,doc)){total+=await HANDLERS[j].run(f,doc,io);done=true}}
    if(!done)io.log('Not supported yet: '+f.name+' ('+doc.numPages+' pages). This version reads A2 Paper 3 chapter topicals only.');
    await task.destroy()}catch(e){io.log('Could not read '+f.name+': '+e.message)}}
  io.status('');return total}
 return{run:run,handlers:HANDLERS}})();
