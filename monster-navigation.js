/* Studio Snug: approved scraggly plaque artwork. Progressive enhancement, never required for navigation. */
(() => {
  const nav = document.querySelector('header nav[aria-label="Main navigation"]');
  if (!nav) return;
  const dir = '/assets/materials/puppet-workbench/';
  const artwork = {'/':'home.webp','/films/':'cinema.webp','/games.html':'games.webp','/coaching.html':'coaching.webp','/speaking.html':'public-speaking.webp','/shop.html':'shop.webp','/support.html':'support-ko-fi.webp','/about.html':'about.webp'};
  const pending = Array.from(nav.querySelectorAll('a[href]')).filter(a => artwork[a.getAttribute('href')]).map(a => {
    const img = new Image();
    img.alt = ''; img.decoding = 'async'; img.className = 'monster-nav-art'; img.setAttribute('aria-hidden','true');
    return new Promise(resolve => {
      img.onload = () => resolve({a,img});
      img.onerror = () => resolve(null);
      img.src = dir + artwork[a.getAttribute('href')];
    });
  });
  Promise.all(pending).then(items => {
    if (items.length !== Object.keys(artwork).length || items.some(x => !x)) return;
    items.forEach(({a,img}) => {
      const label = document.createElement('span');
      label.className = 'monster-nav-label';
      label.textContent = a.textContent.trim();
      a.replaceChildren(img,label);
      a.classList.add('monster-nav-link');
    });
    nav.classList.add('monster-nav');
    // Owner-approved Pumpkin Occupation: decorate only the current plaque.
    // Do not replace, resize or reposition any approved menu artwork.
    const nests = {"/":{"file":"home.webp","x":50.7,"y":64.7,"v":"9ddf4b0f"},"/games.html":{"file":"games.webp","x":48.75,"y":59.56,"v":"0290d0d1"},"/coaching.html":{"file":"coaching.webp","x":49.77,"y":66.94,"v":"b9968ee3"},"/speaking.html":{"file":"speaking.webp","x":49.77,"y":65.55,"v":"712f4ca3"},"/shop.html":{"file":"shop.webp","x":50.23,"y":45.22,"v":"317e1f70"},"/support.html":{"file":"support.webp","x":55.09,"y":49.09,"v":"0775e152"},"/about.html":{"file":"about.webp","x":48.53,"y":59.09,"v":"cc407d7b"},"/films/":{"file":"cinema.webp","x":49.66,"y":49.55,"v":"d9507d2e"}};
    const current = nav.querySelector('a.monster-nav-link[aria-current="page"]');
    const nest = current && nests[current.getAttribute('href')];
    if (nest) {
      const decoration = new Image();
      decoration.alt = '';
      decoration.setAttribute('aria-hidden', 'true');
      decoration.className = 'pumpkin-nav-nest';
      decoration.decoding = 'async';
      decoration.style.setProperty('--nest-x', '-' + nest.x + '%');
      decoration.style.setProperty('--nest-y', '-' + nest.y + '%');
      decoration.onload = () => {
        // Leave the original outline in place unless the artwork really loads.
        if (!current.isConnected || current.getAttribute('aria-current') !== 'page') return;
        current.prepend(decoration);
        current.classList.add('has-pumpkin-nest');
      };
      decoration.src = '/assets/materials/navigation-nests/' + nest.file + '?v=' + nest.v;
    }
  });
})();

/* Reusable photographic wordmarks; the text remains if the image cannot load. */
(() => {
 const brand=document.querySelector('header .brand'), text=brand?.querySelector('span');
 if(!text || !text.firstChild || text.firstChild.nodeType!==3 || !text.firstChild.nodeValue.trim())return;
 const img=new Image();img.alt='';img.setAttribute('aria-hidden','true');img.className='handmade-wordmark';img.decoding='async';
 img.onload=()=>{const title=document.createElement('span');title.className='brand-live-text';title.textContent=text.firstChild.nodeValue.trim();text.replaceChild(title,text.firstChild);text.prepend(img);brand.classList.add('has-handmade-wordmark','has-hearth-banner');};
 img.src='/assets/materials/hearth/hearth-banner.webp';
})();


/* Owner-approved homepage CTA; keep live text and native link on image failure. */
(() => {
  const link = document.querySelector('.hero-copy a.explore-library-cta[href="/games.html"]');
  if (!link) return;
  const img = new Image();
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.className = 'explore-library-art';
  img.width = 1958;
  img.height = 803;
  img.decoding = 'async';
  img.onload = () => {
    if (!link.isConnected) return;
    const label = document.createElement('span');
    label.className = 'explore-library-label';
    label.textContent = link.textContent.trim();
    link.replaceChildren(img, label);
    link.classList.add('has-explore-library-art');
  };
  img.src = '/assets/materials/handmade-buttons/explore-library-teacup.webp?v=78279043';
})();

/* The approved game-stash artwork progressively enhances the native shelf links. */
(()=>{const layout=document.querySelector('.stash-layout'),art=layout?.querySelector('.stash-art');if(!art)return;const ready=()=>{if(art.naturalWidth>0)layout.classList.add('stash-ready')};art.addEventListener('load',ready,{once:true});art.addEventListener('error',()=>layout.classList.remove('stash-ready'));if(art.complete)ready()})();
