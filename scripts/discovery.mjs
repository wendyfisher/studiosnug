import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {dirname} from 'node:path';
export function build(games,c,home,library,sitePages={}){
 const e=s=>String(s).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
 if(!/^https:\/\/[a-z0-9.-]+$/i.test(c.origin))throw Error("Invalid site origin");
 const abs=p=>c.origin+p, route=g=>"/library/"+g.id+"/", pub=g=>g.status==="published", out={}, ids=new Set(),titles=new Set(),descs=new Set();
 const safeAsset=p=>typeof p==="string"&&/^\/assets\/[a-zA-Z0-9_./-]+\.(?:png|jpe?g|webp|avif)$/i.test(p)&&!p.split("/").includes("..");
 if(!safeAsset(c.shareImage))throw Error("Invalid default social image");
 const social=(g={})=>({path:g.shareImage||g.cover||c.shareImage,alt:g.shareImageAlt||g.coverAlt||"Studio Snug handmade game studio emblem",width:g.shareImage?g.shareImageWidth:undefined,height:g.shareImage?g.shareImageHeight:undefined});
 const shelves=["Tongues & Dialects","Arts, Counterpoint & Lore","Tending the Hearth & Mending the Fence","Real-World Witchery"];
 for(const g of games){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(g.id)||ids.has(g.id))throw Error("Invalid/duplicate ID: "+g.id);ids.add(g.id);
 for(const k of ["name","subtitle","description","details","language"])if(typeof g[k]!=="string"||!g[k].trim())throw Error("Missing "+k+" for "+g.id);
 const t=g.name+" — "+g.subtitle;if(titles.has(t)||descs.has(g.description))throw Error("Duplicate title/description: "+g.id);titles.add(t);descs.add(g.description);
 if(!Array.isArray(g.categories)||!g.categories.length||g.categories.some(x=>!shelves.includes(x))||!Array.isArray(g.tags)||g.tags.some(x=>typeof x!=="string"))throw Error("Invalid taxonomy: "+g.id);
 if(!["published","development"].includes(g.status)||g.price!==0)throw Error("Invalid status/price: "+g.id);
 if(g.cover&&!safeAsset(g.cover))throw Error("Invalid cover: "+g.id);
 if(g.shareImage&&!safeAsset(g.shareImage))throw Error("Invalid social image: "+g.id);
 if(g.shareImage&&(!Number.isInteger(g.shareImageWidth)||!Number.isInteger(g.shareImageHeight)||g.shareImageWidth!==1200||g.shareImageHeight!==630||typeof g.shareImageAlt!=="string"||!g.shareImageAlt.trim()))throw Error("Social image must declare 1200x630 and alt text: "+g.id);
 if(g.legacyUrl!==undefined&&!(typeof g.legacyUrl==="string"&&/^https:\/\/[^/\s]+/.test(g.legacyUrl)))throw Error("Invalid legacy play URL: "+g.id);
 if(pub(g)&&!(typeof g.url==="string"&&(/^\u002f(?!\u002f)/.test(g.url)||/^https:\/\/[^/\s]+/.test(g.url))))throw Error("Invalid play URL: "+g.id);
 }
 const meta=(p,t,d,index,schema,preview=social())=>`<link rel="canonical" href="${e(abs(p))}">\n<meta name="robots" content="${index?"index,follow,max-image-preview:large":"noindex,follow"}">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="${e(c.publisher)}">\n<meta property="og:title" content="${e(t)}">\n<meta property="og:description" content="${e(d)}">\n<meta property="og:url" content="${e(abs(p))}">\n<meta property="og:image" content="${e(abs(preview.path))}">\n<meta property="og:image:alt" content="${e(preview.alt)}">${preview.width?`\n<meta property="og:image:width" content="${preview.width}">\n<meta property="og:image:height" content="${preview.height}">`:""}\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${e(t)}">\n<meta name="twitter:description" content="${e(d)}">\n<meta name="twitter:image" content="${e(abs(preview.path))}">\n<meta name="twitter:image:alt" content="${e(preview.alt)}">\n<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org",...schema}).replace(/</g,"\\u003c")}</script>`;
 const block=(s,k,v,anchor)=>{const a="<!-- discovery:"+k+":start -->",b="<!-- discovery:"+k+":end -->",z=a+"\n"+v+"\n"+b;if(s.includes(a)){const start=s.indexOf(a),end=s.indexOf(b,start);if(end<0)throw Error("Broken generated marker");return s.slice(0,start)+z+s.slice(end+b.length);}if(!s.includes(anchor))throw Error("Missing anchor: "+k);return s.replace(anchor,z+"\n"+anchor);};
 const titlesByPage={
 "/about.html":["Meet the Maker & Menagerie | Studio Snug","Meet Wendy Wiseman Fisher and the handmade monster menagerie behind Studio Snug’s free educational games.","AboutPage"],
 "/shop.html":["Curiosity Shop | Studio Snug","Explore Studio Snug’s Ko-fi shop for game-inspired art and little treasures as they become available.","WebPage"],
 "/support.html":["Support Free Educational Games | Studio Snug","Help Studio Snug keep its free educational browser games available through optional support or sharing.","WebPage"]
 };
 const normalizeHead=(s,t,d)=>s.replace(/<title>[^<]*<\/title>/i,()=>"<title>"+e(t)+"</title>").replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/i,()=>'<meta name="description" content="'+e(d)+'">');
 for(const [p,[t,d,type]] of Object.entries(titlesByPage)){
  if(typeof sitePages[p]!=="string")throw Error("Missing site page "+p);
  out[p.slice(1)]=block(normalizeHead(sitePages[p],t,d),"head",meta(p,t,d,true,{"@type":type,"@id":abs(p)+"#page","url":abs(p),"name":t,"description":d,"isPartOf":{"@id":abs("/")+"#website"},"publisher":{"@id":abs("/")+"#studio"}}),"</head>");
 }
 const organization={"@type":"Organization","@id":abs("/")+"#studio","name":c.publisher,"url":abs("/"),"founder":{"@type":"Person","name":c.creator}};
 out["index.html"]=block(normalizeHead(home,"Monster Meme Generator & Free Educational Games | Studio Snug","Make and share free funny monster memes, and explore cozy educational browser games for adults. No account required."),"head",meta("/","Monster Meme Generator & Free Educational Games | Studio Snug","Make and share free funny monster memes, and explore cozy educational browser games for adults. No account required.",true,{"@graph":[organization,{"@type":"WebSite","@id":abs("/")+"#website","name":c.publisher,"url":abs("/"),"publisher":{"@id":organization["@id"]}}]}),"</head>");
 let lib=block(normalizeHead(library,"Free browser game library | Studio Snug","Browse free and forthcoming games for language learning, music, household tasks, movement and friendship."),"head",meta("/games.html","Free browser game library | Studio Snug","Browse free and forthcoming games for language learning, music, household tasks, movement and friendship.",true,{"@type":"ItemList","itemListElement":games.filter(pub).map((g,i)=>({"@type":"ListItem","position":i+1,"url":abs(route(g)),"name":g.name}))}),"</head>");
 if(!lib.includes("<!-- discovery:catalog:start -->"))lib=lib.replace('<div id="catalog" class="grid"></div>','<div id="catalog" class="grid"><!-- discovery:catalog:start --><!-- discovery:catalog:end --></div>');
 out["games.html"]=block(lib,"catalog",games.map(g=>`<article class="card game">${g.cover?`<div class="icon" aria-hidden="true"><img src="${e(g.cover)}" alt="" loading="lazy" decoding="async"></div>`:""}<h3><a href="${route(g)}">${e(g.name)}</a></h3><p>${e(g.description)}</p><p class="muted">${pub(g)?"Available to play":"In development"}</p></article>`).join("\n"),"</div>");
 for(const g of games){
 const p=route(g),t=g.name+" — "+g.subtitle+" | "+c.publisher;
 const related=games.filter(x=>x.id!==g.id&&x.categories.some(k=>g.categories.includes(k))).map(x=>`<li><a href="${route(x)}">${e(x.name)}</a>${pub(x)?"":" (in development)"}</li>`).join("");
 const breadcrumb={"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Studio Snug","item":abs("/")},{"@type":"ListItem","position":2,"name":"Game library","item":abs("/games.html")},{"@type":"ListItem","position":3,"name":g.name,"item":abs(p)}]};
 const preview=social(g);
 const playUrl=typeof g.url==="string"&&g.url.startsWith("/")?abs(g.url):g.url;
 const game={"@type":["VideoGame","WebApplication"],"@id":abs(p)+"#game","name":g.name,"description":g.description,"url":abs(p),"applicationCategory":"GameApplication","browserRequirements":"Requires a web browser with JavaScript enabled.","gamePlatform":"Web browser","genre":g.tags,"image":abs(preview.path),"author":{"@type":"Person","name":c.creator},"publisher":{"@id":organization["@id"]},"isAccessibleForFree":true,"offers":{"@type":"Offer","price":"0","priceCurrency":"USD","url":playUrl}};
 const graph=[organization,breadcrumb,{"@type":"WebPage","@id":abs(p)+"#page","url":abs(p),"name":t,"description":g.description,"isPartOf":{"@id":abs("/")+"#website"},...(pub(g)?{"mainEntity":{"@id":game["@id"]}}:{})},...(pub(g)?[game]:[])];
 out["library/"+g.id+"/index.html"]=`<!doctype html>
<html lang="${e(g.language)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(t)}</title><meta name="description" content="${e(g.description)}">
${meta(p,t,g.description,pub(g),{"@graph":graph},preview)}
<link rel="stylesheet" href="/style.css"><link rel="icon" href="/assets/characters/vampire-rabbit-display.webp" type="image/webp"><link rel="stylesheet" href="/workshop-scale.css?v=physical-scale-r1"></head><body><a class="skip" href="#main">Skip to content</a><header><div class="wrap"><a class="brand" href="/about.html"><img src="/assets/characters/librarian-monster-display.webp" alt="" class="brand-face" decoding="async" width="64" height="64"><span>Studio Snug<small>Playable Ways to Flourish</small></span></a><nav aria-label="Main navigation"><a href="/">Home</a><a href="/games.html">Games</a><a href="/shop.html">Shop</a><a href="/support.html">Support</a><a href="/about.html">About</a></nav></div></header><main id="main" class="wrap"><p><a href="/games.html">Game library</a> / ${e(g.name)}</p><section class="paper game-detail">${g.cover?`<figure class="detail-photo"><img src="${e(g.cover)}" alt="${e(g.coverAlt||"")}" decoding="async"><figcaption>Studio artwork · not a gameplay screenshot</figcaption></figure>`:""}<p class="eyebrow">${pub(g)?"Free browser game":g.id==="no-island-alone"?"In development · Playable preview":"In development · Not yet available"}</p><h1>${e(g.name)}</h1><p class="lede">${e(g.subtitle)}</p><p>${e(g.description)}</p><h2>What you will practice</h2><p>${e(g.details)}</p><p><strong>Subjects:</strong> ${g.categories.map(x=>e(x)).join(" · ")}</p>${pub(g)?`<p><strong>Format:</strong> Free browser game · no purchase required.</p>`:""}<p>${g.tags.map(t=>`<span class="tag">${e(t)}</span>`).join(" ")}</p>${pub(g)?`<p><a class="button" href="${e(g.url)}">Play ${e(g.name)}</a></p><p>Free to play; voluntary support is welcome.${g.url.startsWith("https:")&&!g.url.startsWith(c.origin+"/")?" The game opens at its external game address.":""}</p>${g.legacyUrl?`<p><a href="${e(g.legacyUrl)}">Continue on the original game host</a> if you have existing saved progress. Progress is stored separately by browser origin.</p>`:""}`:(g.id==="no-island-alone"?`<p><a class="button" href="/library/no-island-alone/play.html">Try the playable preview</a></p><p>Free prototype; the full release is still in development.</p>`:"<p>This game is not yet available to play. Browse the library for available games.</p>")}</section>${related?`<section class="section"><h2>On nearby shelves</h2><ul>${related}</ul></section>`:""}<section class="section"><h2>Share this game page</h2><p><a href="${e(abs(p))}">${e(abs(p))}</a></p></section></main><footer><div class="wrap"><span>Studio Snug · Playable Ways to Flourish</span><a href="https://ko-fi.com/studiosnug">Buy the Librarian a Coffee · Ko-fi</a></div></footer></body></html>\n`;
 }
 out["sitemap.xml"]='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...c.indexPages,...games.filter(pub).map(route)].map(p=>`  <url><loc>${e(abs(p))}</loc></url>`).join("\n")+"\n</urlset>\n";
 out["robots.txt"]="User-agent: *\nAllow: /\nDisallow: /scripts/\nDisallow: /standards/\nDisallow: /schemas/\n\nSitemap: "+abs("/sitemap.xml")+"\n";
 out["catalog.json"]=JSON.stringify({publisher:c.publisher,website:abs("/"),games:games.map(g=>({...g,page:abs(route(g)),url:pub(g)?g.url:null}))},null,2)+"\n";
 return out;
}
// PNG, JPEG and WebP dimensions without image-library dependencies. AVIF is
// allowed for ordinary cover images; dedicated social derivatives use PNG/JPEG/WebP.
function imageSize(b){
 if(b.length>=24&&b.toString("hex",0,8)==="89504e470d0a1a0a")return [b.readUInt32BE(16),b.readUInt32BE(20)];
 if(b.length>=30&&b.toString("ascii",0,4)==="RIFF"&&b.toString("ascii",8,12)==="WEBP"){
  const k=b.toString("ascii",12,16);if(k==="VP8X")return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
  if(k==="VP8L"&&b[20]===0x2f){const n=b.readUInt32LE(21);return [(n&0x3fff)+1,((n>>>14)&0x3fff)+1];}
  if(k==="VP8 "&&b[23]===0x9d&&b[24]===1&&b[25]===0x2a)return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff];
 }
 if(b.length>4&&b[0]===255&&b[1]===216){let i=2;while(i+8<b.length){if(b[i++]!==255)break;while(b[i]===255)i++;const m=b[i++];if(m===217||m===218)break;const n=b.readUInt16BE(i);if(n<2||i+n>b.length)break;if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(m)&&n>=7)return [b.readUInt16BE(i+5),b.readUInt16BE(i+3)];i+=n;}}
 return null;
}
const read=p=>readFileSync(p,'utf8');
const c=JSON.parse(read('site.config.json'));
const games=JSON.parse(read('games.json'));
const sitePages=Object.fromEntries(['/about.html','/shop.html','/support.html'].map(p=>[p,read(p.slice(1))]));
const outputs=build(games,c,read('index.html'),read('games.html'),sitePages);
for(const p of c.indexPages){const local=p==='/'?'index.html':p.endsWith('/')?p.slice(1)+'index.html':p.slice(1);if(!existsSync(local))throw Error('Missing sitemap target: '+local);}
for(const p of new Set([c.shareImage,...games.flatMap(g=>[g.cover,g.shareImage]).filter(Boolean)])){if(!existsSync(p.slice(1)))throw Error('Missing image: '+p);}
for(const g of games){if(g.shareImage){const b=readFileSync(g.shareImage.slice(1));const dim=imageSize(b);if(!dim||dim[0]!==g.shareImageWidth||dim[1]!==g.shareImageHeight)throw Error("Unexpected actual social image dimensions: "+g.id);}}
for(const [p,s] of Object.entries(outputs)){if(process.argv.includes('--check')){if(!existsSync(p)||read(p)!==s)throw Error('Stale generated asset: '+p);}else{mkdirSync(dirname(p),{recursive:true});writeFileSync(p,s);}}
console.log('Discovery assets '+(process.argv.includes('--check')?'verified':'generated')+': '+Object.keys(outputs).length);
