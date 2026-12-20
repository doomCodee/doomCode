/* Local IndexedDB store. Question metadata and image blobs are kept on this device. */
window.DB=(function(){
 var NAME='doomCodePapers',VERSION=1,dbp;
 function open(){if(dbp)return dbp;dbp=new Promise(function(resolve,reject){var r=indexedDB.open(NAME,VERSION);r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains('questions'))d.createObjectStore('questions',{keyPath:'id'});if(!d.objectStoreNames.contains('images'))d.createObjectStore('images',{keyPath:'id'})};r.onsuccess=function(){resolve(r.result)};r.onerror=function(){reject(r.error)}});return dbp}
 function tx(store,mode,fn){return open().then(function(d){return new Promise(function(resolve,reject){var t=d.transaction(store,mode),s=t.objectStore(store),out;try{out=fn(s)}catch(e){reject(e);return}t.oncomplete=function(){resolve(out&&out.result!==undefined?out.result:out)};t.onerror=function(){reject(t.error)};t.onabort=function(){reject(t.error)}})})}
 function req(r){return new Promise(function(resolve,reject){r.onsuccess=function(){resolve(r.result)};r.onerror=function(){reject(r.error)}})}
 return{
  metas:function(){return tx('questions','readonly',function(s){return req(s.getAll())}).then(function(a){return a||[]})},
  put:function(meta,q,ms){return open().then(function(d){return new Promise(function(resolve,reject){var t=d.transaction(['questions','images'],'readwrite');t.objectStore('questions').put(meta);t.objectStore('images').put({id:meta.id,q:q,ms:ms});t.oncomplete=resolve;t.onerror=function(){reject(t.error)}})})},
  imgs:function(id){return tx('images','readonly',function(s){return req(s.get(id))}).then(function(x){if(!x)throw Error('Image data missing');return x})},
  removeSrc:function(src){return open().then(function(d){return new Promise(function(resolve,reject){var t=d.transaction(['questions','images'],'readwrite'),q=t.objectStore('questions'),im=t.objectStore('images'),r=q.openCursor();r.onsuccess=function(){var c=r.result;if(c){if(c.value.src===src){im.delete(c.value.id);c.delete()}c.continue()}};t.oncomplete=resolve;t.onerror=function(){reject(t.error)}})})},
  clear:function(){return open().then(function(d){return new Promise(function(resolve,reject){var t=d.transaction(['questions','images'],'readwrite');t.objectStore('questions').clear();t.objectStore('images').clear();t.oncomplete=resolve;t.onerror=function(){reject(t.error)}})})}
 }
})();
