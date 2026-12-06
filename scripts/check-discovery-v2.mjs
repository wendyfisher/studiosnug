import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const c=JSON.parse(read('site.config.json')), games=JSON.parse(read('games.json'));
const sitemap=read('sitemap.xml');
const local=p=>p==='/'?'index.html':p.endsWith('/')?p.slice(1)+'index.html':p.slice(1);
const abs=p=>c.origin+p;
const type=(x,t)=>[].concat(x['@type']).includes(t);
const escape=s=>String(s).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const expected=[...c.indexPages,...games.filter(g=>g.status==='published').map(g=>'/library/'+g.id+'/')];
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]),expected.map(abs),'Sitemap must match canonical published routes');
const titles=new Set(),descs=new Set();
function metadata(p,index){
 const s=read(local(p)), head=s.split('</head>')[0];
 const one=re=>{const matches=[...head.matchAll(re)];assert.equal(matches.length,1,p+' '+re);return matches[0][1]};
 const title=one(/<title>([^<]+)<\/title>/g),desc=one(/<meta name="description" content="([^"]+)">/g);
 assert.ok(!titles.has(title),p+' duplicate title');titles.add(title);
 assert.ok(!descs.has(desc),p+' duplicate description');descs.add(desc);
 assert.equal(one(/<link rel="canonical" href="([^"]+)">/g),abs(p));
 assert.equal(one(/<meta property="og:url" content="([^"]+)">/g),abs(p));
 assert.equal(one(/<meta property="og:title" content="([^"]+)">/g),title);
 assert.equal(one(/<meta property="og:description" content="([^"]+)">/g),desc);
 assert.equal(one(/<meta name="twitter:title" content="([^"]+)">/g),title);
 assert.equal(one(/<meta name="twitter:description" content="([^"]+)">/g),desc);
 const image=one(/<meta property="og:image" content="([^"]+)">/g);
 assert.ok(image.startsWith(c.origin+'/assets/'),p+' image origin');
 assert.ok(existsSync(image.slice(c.origin.length+1)),p+' image missing');
 assert.equal(one(/<meta name="twitter:image" content="([^"]+)">/g),image);
 one(/<meta property="og:image:alt" content="([^"]+)">/g);
 one(/<meta name="twitter:image:alt" content="([^"]+)">/g);
 const robots=one(/<meta name="robots" content="([^"]+)">/g);
 assert.equal(robots,index?'index,follow,max-image-preview:large':'noindex,follow');
 const schema=JSON.parse(one(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g));
 assert.equal(schema['@context'],'https://schema.org');
 return {s,image,items:schema['@graph']??[schema]};
}
for(const p of c.indexPages)metadata(p,true);
for(const g of games){
 const p='/library/'+g.id+'/',published=g.status==='published';
 const {s,image,items}=metadata(p,published);
 assert.equal(image,abs(g.shareImage||g.cover||c.shareImage));
 assert.ok(s.includes('<h1>'+escape(g.name)+'</h1>'));
 const game=items.find(x=>type(x,'VideoGame'));
 assert.equal(Boolean(game),published,p+' published game schema');
 if(published){
  assert.ok(type(game,'WebApplication')||type(game,'SoftwareApplication'));
  assert.equal(game.name,g.name);assert.equal(game.url,abs(p));
  assert.equal(game.offers.price,'0');assert.equal(game.isAccessibleForFree,true);
  assert.equal(game.offers.url,g.url.startsWith('/')?abs(g.url):g.url);
  assert.ok(!('aggregateRating' in game)&&!('review' in game),'Do not invent reviews');
  assert.ok(s.includes('href="'+escape(g.url)+'">Play '));
 }
}
for(const p of ['world-v2/index.html','world-v2/games.html','world-v2/about.html','world-v2/shop.html','world-v2/support.html','boo.html']){
 assert.match(read(p),/<meta name="robots" content="noindex[,"]/);
 assert.ok(!sitemap.includes(p.replace('index.html','')),p+' preview/secret in sitemap');
}
for(const p of ['/coaching.html','/speaking.html','/films/'])assert.ok(!sitemap.includes(abs(p)));
const home=read('index.html'),library=read('games.html');
assert.ok(home.includes('href="/games.html"'));
for(const g of games)assert.ok(library.includes('href="/library/'+g.id+'/"'));
console.log('Discovery v2: canonical URLs, distinct titles/descriptions, social preview assets, JSON-LD, free offers, sitemap, static game links and noindex policies verified.');
