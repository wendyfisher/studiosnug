/* Compatibility for older cached HTML. One authoritative Layout A renderer. */
(()=>{if(document.documentElement.dataset.layoutAInitialized)return;const s=document.createElement('script');s.src='layout-a-stable.js';document.head.append(s);})();
