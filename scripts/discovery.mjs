import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {dirname} from 'node:path';
function build(games,c,home,library){
 const e=s=>String(s).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
 if(!/^https:\/\/[a-z0-9.-]+$/i.test(c.origin))throw Error("Invalid site origin");
 const abs=p=>c.origin+p, route=g=>"/library/"+g.id+"/", pub=g=>g.status==="published", image=abs(c.shareImage), out={}, ids=new Set(),titles=new Set(),descs=new Set();
 const shelves=["Tongues & Dialects","Arts, Counterpoint & Lore","Tending the Hearth & Mending the Fence","Real-World Witchery"];
 for(const g of games){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(g.id)||ids.has(g.id))throw Error("Invalid/duplicate ID: "+g.id);ids.add(g.id);
 for(const k of ["name","subtitle","description","details","language"])if(typeof g[k]!=="string"||!g[k].trim())throw Error("Missing "+k+" for "+g.id);
 const t=g.name+" — "+g.subtitle;if(titles.has(t)||descs.has(g.description))throw Error("Duplicate title/description: "+g.id);titles.add(t);descs.add(g.description);
 if(!Array.isArray(g.categories)||!g.categories.length||g.categories.some(x=>!shelves.includes(x))||!Array.isArray(g.tags)||g.tags.some(x=>typeof x!=="string"))throw Error("Invalid taxonomy: "+g.id);
 if(!["published","development"].includes(g.status)||g.price!==0)throw Error("Invalid status/price: "+g.id);
 if(pub(g)&&!(typeof g.url==="string"&&(/^\u002f(?!\u002f)/.test(g.url)||/^https:\/\/[^/\s]+/.test(g.url))))throw Error("Invalid play URL: "+g.id);
 }
 const meta=(p,t,d,index,schema)=>`<link rel="canonical" href="${e(abs(p))}">\n<meta name="robots" content="${index?"index,follow":"noindex,follow"}">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="${e(c.publisher)}">\n<meta property="og:title" content="${e(t)}">\n<meta property="og:description" content="${e(d)}">\n<meta property="og:url" content="${e(abs(p))}">\n<meta property="og:image" content="${e(image)}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${e(t)}">\n<meta name="twitter:description" content="${e(d)}">\n<meta name="twitter:image" content="${e(image)}">\n<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org",...schema}).replace(/</g,"\\u003c")}</script>`;
 const block=(s,k,v,anchor)=>{const a="<!-- discovery:"+k+":start -->",b="<!-- discovery:"+k+":end -->",z=a+"\n"+v+"\n"+b;if(s.includes(a)){const start=s.indexOf(a),end=s.indexOf(b,start);if(end<0)throw Error("Broken generated marker");return s.slice(0,start)+z+s.slice(end+b.length);}if(!s.includes(anchor))throw Error("Missing anchor: "+k);return s.replace(anchor,z+"\n"+anchor);};
 const organization={"@type":"Organization","@id":abs("/")+"#studio","name":c.publisher,"url":abs("/"),"founder":{"@type":"Person","name":c.creator}};
 out["index.html"]=block(home,"head",meta("/","Studio Snug — Free browser games for learning and everyday life","Playable Ways to Flourish. Free games for learning skills, making friends, acquiring and keeping knowledge, and getting witchy in real life.",true,{"@graph":[organization,{"@type":"WebSite","name":c.publisher,"url":abs("/"),"publisher":{"@id":organization["@id"]}}]}),"</head>");
 let lib=block(library,"head",meta("/games.html","Free browser game library | Studio Snug","Browse free and forthcoming games for language learning, music, household tasks, movement and friendship.",true,{"@type":"ItemList","itemListElement":games.filter(pub).map((g,i)=>({"@type":"ListItem","position":i+1,"url":abs(route(g)),"name":g.name}))}),"</head>");
 if(!lib.includes("<!-- discovery:catalog:start -->"))lib=lib.replace('<div id="catalog" class="grid"></div>','<div id="catalog" class="grid"><!-- discovery:catalog:start --><!-- discovery:catalog:end --></div>');
 out["games.html"]=block(lib,"catalog",games.map(g=>`<article class="card game"><h3><a href="${route(g)}">${e(g.name)}</a></h3><p>${e(g.description)}</p><p class="muted">${pub(g)?"Available to play":"In development"}</p></article>`).join("\n"),"</div>");
 for(const g of games){
 const p=route(g),t=g.name+" — "+g.subtitle+" | "+c.publisher;
 const related=games.filter(x=>x.id!==g.id&&x.categories.some(k=>g.categories.includes(k))).map(x=>`<li><a href="${route(x)}">${e(x.name)}</a>${pub(x)?"":" (in development)"}</li>`).join("");
 const breadcrumb={"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Studio Snug","item":abs("/")},{"@type":"ListItem","position":2,"name":"Game library","item":abs("/games.html")},{"@type":"ListItem","position":3,"name":g.name,"item":abs(p)}]};
 const game={"@type":"VideoGame","name":g.name,"description":g.description,"url":abs(p),"gamePlatform":"Web browser","genre":g.tags,"image":image,"author":{"@type":"Person","name":c.creator},"publisher":{"@type":"Organization","name":c.publisher,"url":abs("/")},"isAccessibleForFree":true};
 out["library/"+g.id+"/index.html"]=`<!doctype html>
<html lang="${e(g.language)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(t)}</title><meta name="description" content="${e(g.description)}">
${meta(p,t,g.description,pub(g),{"@graph":[breadcrumb,...(pub(g)?[game]:[])]})}
<link rel="stylesheet" href="/style.css"><link rel="icon" href="/rabbit.svg"></head><body><a class="skip" href="#main">Skip to content</a><header><div class="wrap"><a class="brand" href="/">Studio Snug<small>Playable Ways to Flourish</small></a><nav aria-label="Main navigation"><a href="/">Home</a><a href="/games.html">Games</a><a href="/about.html">About</a><a href="/support.html">Support</a></nav></div></header><main id="main" class="wrap"><p><a href="/games.html">Game library</a> / ${e(g.name)}</p><section class="paper"><p class="eyebrow">${pub(g)?"Free browser game":g.id==="no-island-alone"?"In development · Playable preview":"In development · Not yet available"}</p><h1>${e(g.name)}</h1><p class="lede">${e(g.subtitle)}</p><p>${e(g.description)}</p><h2>What you will practice</h2><p>${e(g.details)}</p><p>${g.tags.map(t=>`<span class="tag">${e(t)}</span>`).join(" ")}</p>${pub(g)?`<p><a class="button" href="${e(g.url)}">Play ${e(g.name)}</a></p><p>Free to play; voluntary support is welcome.${g.url.startsWith("https:")?" The game opens at its external game address.":""}</p>`:(g.id==="no-island-alone"?`<p><a class="button" href="/library/no-island-alone/play.html">Try the playable preview</a></p><p>Free prototype; the full release is still in development.</p>`:"<p>This game is not yet available to play. Browse the library for available games.</p>")}</section>${related?`<section class="section"><h2>On nearby shelves</h2><ul>${related}</ul></section>`:""}<section class="section"><h2>Share this game page</h2><p><a href="${e(abs(p))}">${e(abs(p))}</a></p></section></main><footer><div class="wrap"><span>Studio Snug · Playable Ways to Flourish</span><a href="https://ko-fi.com/studiosnug">Buy the Librarian a Coffee · Ko-fi</a></div></footer></body></html>\n`;
 }
 out["sitemap.xml"]='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...c.indexPages,...games.filter(pub).map(route)].map(p=>`  <url><loc>${e(abs(p))}</loc></url>`).join("\n")+"\n</urlset>\n";
 out["robots.txt"]="User-agent: *\nAllow: /\nDisallow: /scripts/\nDisallow: /standards/\nDisallow: /schemas/\n\nSitemap: "+abs("/sitemap.xml")+"\n";
 out["catalog.json"]=JSON.stringify({publisher:c.publisher,website:abs("/"),games:games.map(g=>({...g,page:abs(route(g)),url:pub(g)?g.url:null}))},null,2)+"\n";
 return out;
}
const read=p=>readFileSync(p,'utf8');
const c=JSON.parse(read('site.config.json'));
const outputs=build(JSON.parse(read('games.json')),c,read('index.html'),read('games.html'));
for(const p of c.indexPages){const local=p==='/'?'index.html':p.endsWith('/')?p.slice(1)+'index.html':p.slice(1);if(!existsSync(local))throw Error('Missing sitemap target: '+local);}
if(!existsSync(c.shareImage.slice(1)))throw Error('Missing social image');
for(const [p,s] of Object.entries(outputs)){if(process.argv.includes('--check')){if(!existsSync(p)||read(p)!==s)throw Error('Stale generated asset: '+p);}else{mkdirSync(dirname(p),{recursive:true});writeFileSync(p,s);}}
console.log('Discovery assets '+(process.argv.includes('--check')?'verified':'generated')+': '+Object.keys(outputs).length);
