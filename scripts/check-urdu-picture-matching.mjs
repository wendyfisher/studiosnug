import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const title='Urdu Picture Matching Game', id='nazar';
const play='https://studiosnug.wendywisemanfisher.workers.dev/library/nazar/play/';
const legacy='https://nazar-urdu-picture-studio.mshathvri.chatgpt.site/';
const detail='https://studiosnug.wendywisemanfisher.workers.dev/library/nazar/';
const games=JSON.parse(read('games.json')), catalog=JSON.parse(read('catalog.json')).games;
const g=games.filter(x=>x.id===id), c=catalog.filter(x=>x.id===id);
assert.equal(g.length,1); assert.equal(c.length,1);
assert.equal(g[0].legacyUrl,legacy); assert.equal(g[0].name,title); assert.equal(g[0].url,play); assert.equal(g[0].status,'published'); assert.equal(g[0].price,0);
assert.deepEqual(c[0],{...g[0],page:detail});
for(const p of ['games.html','library/nazar/index.html','library/yeh-rabbits-vampires-hain/index.html']){
 const s=read(p); assert.ok(s.includes(title),p); assert.ok(!/\bNazar\b/.test(s),p+' stale public name');
}
const html=read('library/nazar/index.html'), listing=read('games.html');
assert.ok(html.includes('<h1>'+title+'</h1>')); assert.ok(html.includes('href="'+play+'">Play '+title+'</a>'));
assert.ok(html.includes('rel="canonical" href="'+detail+'"')); assert.ok(html.includes('href="'+legacy+'">Continue on the original game host</a>'));
const runtime=read('library/nazar/play/index.html'); assert.ok(runtime.includes('<title>'+title+'</title>')); assert.ok(!runtime.includes('__CF$cv$params'));
for(const [s,type] of [[html,'VideoGame'],[listing,'ItemList']]){
 const raw=s.match(/<script type="application\/ld\+json">(.*?)<\/script>/s); assert.ok(raw);
 const data=JSON.parse(raw[1]), items=data['@graph']??[data], item=items.find(x=>[].concat(x['@type']).includes(type));
 assert.ok(item); if(type==='VideoGame')assert.equal(item.name,title);else assert.ok(item.itemListElement.some(x=>x.name===title&&x.url===detail));
}
assert.ok(read('sitemap.xml').includes('<loc>'+detail+'</loc>'));
assert.ok(listing.includes('href="'+play+'">Open '+title+'</a>'));
console.log('Urdu Picture Matching Game: naming, stable ID, launch URL, catalog parity, fallback links, metadata and sitemap verified.');
