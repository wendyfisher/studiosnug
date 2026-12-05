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

/* Homepage: the plush heading sits directly on the existing textile, with a live-text fallback. */
(() => {
  const title = document.querySelector('.home-page .hero-copy h1');
  if (!title || title.textContent.replace(/\s+/g,' ').trim() !== 'Playable Waysto Flourish.' && title.textContent.replace(/\s+/g,' ').trim() !== 'Playable Ways to Flourish.') return;
  const original = Array.from(title.childNodes);
  const highContrast = window.matchMedia('(forced-colors: active)');
  const image = new Image();
  image.alt = 'Playable Ways to Flourish';
  image.width = 1440;
  image.height = 480;
  image.decoding = 'async';
  image.style.cssText = 'display:block;width:100%;height:auto;max-width:100%;object-fit:contain;filter:var(--hearth-contact,drop-shadow(1px 3px 3px #14070c88));';
  let ready = false;
  const render = () => {
    if (ready && !highContrast.matches) title.replaceChildren(image);
    else title.replaceChildren(...original);
  };
  image.onload = () => { ready = true; render(); };
  image.onerror = () => { ready = false; render(); };
  highContrast.addEventListener?.('change',render);
  image.src = '/assets/materials/hearth/playable-ways-to-flourish.webp';
})();
