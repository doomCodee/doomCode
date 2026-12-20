/* IndexedDB: imported question images live only in this browser. */
window.DB=(function(){
 var db=null;
 function open(){return db?Promise.resolve(db):new Promise(function(res,rej){var r=indexedDB.open('doomcode-papers',1);
  r.onupgradeneeded=function(){var d=r.result;d.createObjectStore('meta',{keyPath:'id'});d.createObjectStore('img')};
  r.onsuccess=function(){db=r.result;res(db)};r.onerror=function(){rej(r.error)}})}
 function run(stores,mode,fn){return open().then(function(d){return new Promise(function(res,rej){var t=d.transaction(stores,mode),out=fn(t);
  t.oncomplete=function(){res(out&&'result' in out?out.result:out)};t.onerror=t.onabort=function(){rej(t.error)}})})}
 return{
  put:function(m,q,ms){return run(['meta','img'],'readwrite',function(t){t.objectStore('meta').put(m);t.objectStore('img').put(q,m.id+':q');t.objectStore('img').put(ms,m.id+':ms')})},
  metas:function(){return run(['meta'],'readonly',function(t){return t.objectStore('meta').getAll()})},
  imgs:function(id){return run(['img'],'readonly',function(t){var s=t.objectStore('img'),a=s.get(id+':q'),b=s.get(id+':ms');return{get result(){return{q:a.result,ms:b.result}}}})},
  removeSrc:function(src){return this.metas().then(function(all){var ids=all.filter(function(m){return m.src===src}).map(function(m){return m.id});
   return run(['meta','img'],'readwrite',function(t){ids.forEach(function(id){t.objectStore('meta').delete(id);t.objectStore('img').delete(id+':q');t.objectStore('img').delete(id+':ms')})}).then(function(){return ids.length})})},
  clear:function(){return run(['meta','img'],'readwrite',function(t){t.objectStore('meta').clear();t.objectStore('img').clear()})}
 }})();
