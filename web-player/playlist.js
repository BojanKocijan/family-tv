// Parse metadata only from public M3U; never fetch the media URL here or retain its raw text in storage.
export const PUBLIC_PLAYLIST='https://raw.githubusercontent.com/BojanKocijan/family-tv/main/tv.m3u';
const MAX=1024*1024,MAX_ENTRIES=5000;
export const keyFor=(c)=>JSON.stringify([c.sourceGroup||'',c.epgId||c.name]);
export const idFor=c=>'meta-'+Array.from(new TextEncoder().encode(keyFor(c)),x=>x.toString(16).padStart(2,'0')).join('');
const fixtures=new Set(['media/demo.mp4','media/demo.webm','media/hls/index.m3u8','media/missing-test.mp4']);
const digest=async text=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))),v=>v.toString(16).padStart(2,'0')).join('');
export async function parseM3U(text,{fixture=false}={}){
 if(typeof text!=='string'||text.length>MAX||!/^\s*\uFEFF?\s*#EXTM3U\b/.test(text))throw Error('M3U format nije ispravan');
 const rows=[],seen=new Set(),duplicates=new Set();let pending=null,invalid=0;
 for(const raw of text.split(/\r?\n/)){const line=raw.trim();if(!line)continue;
  if(line.startsWith('#EXTINF:')){if(pending)invalid++;const cut=line.search(/,(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/);const attrs=Object.fromEntries([...line.slice(0,cut<0?undefined:cut).matchAll(/([\w-]+)="([^\"]*)"/g)].map(m=>[m[1],m[2]]));const name=(cut<0?'':line.slice(cut+1)).trim()||attrs['tvg-name'];pending=name&&name.length<=300?{name,epgId:(attrs['tvg-id']||'').slice(0,300),sourceGroup:(attrs['group-title']||'').slice(0,300),countryCode:(attrs['tvg-country']||attrs.country||'').slice(0,2).toUpperCase()}:null;continue}
  if(line.startsWith('#'))continue;
  if(!pending){invalid++;continue}
  const row=pending;pending=null;let valid=false;
  if(fixture)valid=fixtures.has(line);else try{const u=new URL(line);valid=['https:','http:'].includes(u.protocol)&&!u.username&&!u.password&&u.hostname.length>0&&line.length<=4096}catch{}
  if(!valid){invalid++;continue}
  const id=idFor(row);if(seen.has(id)){duplicates.add(id);continue}seen.add(id);
  rows.push({...row,id,fingerprint:await digest(line),...(fixture?{kind:'fixture',url:line,authorized:true}:{kind:'metadata',authorized:false})});if(rows.length>MAX_ENTRIES)throw Error('Previše M3U zapisa');
 }
 if(pending)invalid++;return {rows:rows.filter(r=>!duplicates.has(r.id)),invalid,duplicates:[...duplicates]};
}
export function diffSources(previous,next){const old=new Map(previous.map(c=>[c.id,c])),now=new Map(next.map(c=>[c.id,c]));return {added:next.filter(c=>!old.has(c.id)).map(c=>c.id),changed:next.filter(c=>old.get(c.id)?.fingerprint&&old.get(c.id).fingerprint!==c.fingerprint).map(c=>c.id),removed:previous.filter(c=>!now.has(c.id)).map(c=>c.id)};}
export async function refreshPublic(){const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),8000);try{const r=await fetch(PUBLIC_PLAYLIST,{cache:'no-store',credentials:'omit',redirect:'error',signal:abort.signal,referrerPolicy:'no-referrer'});if(!r.ok||!r.body)throw Error('Izvor kataloga nije dostupan');const reader=r.body.getReader(),decoder=new TextDecoder();let total=0,out='';for(;;){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX){await reader.cancel();throw Error('Katalog je prevelik')}out+=decoder.decode(value,{stream:true})}out+=decoder.decode();return parseM3U(out)}finally{clearTimeout(timer)}}
export async function loadLocalFixture(version){const paths={a:'media/playlist-a.m3u',b:'media/playlist-b.m3u',error:'media/playlist-error.m3u'};if(!paths[version])throw Error('Demo lista nije podržana');const r=await fetch(paths[version],{cache:'no-store'});if(!r.ok)throw Error('Demo lista nije dostupna');return parseM3U(await r.text(),{fixture:true})}
