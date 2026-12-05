/* Studio Snug: approved scraggly plaque artwork. Progressive enhancement, never required for navigation. */
(() => {
  const nav = document.querySelector('header nav[aria-label="Main navigation"]');
  if (!nav) return;
  const dir = '/assets/materials/puppet-workbench/';
  const artwork = {'/games.html':'games.webp','/coaching.html':'coaching.webp','/speaking.html':'public-speaking.webp','/shop.html':'shop.webp','/support.html':'support-ko-fi.webp','/about.html':'about.webp'};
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