// The publisher is fixed in the site code, ads.txt and verification tag.
// Editing the public site JSON can select a slot, never a script URL or payee.
export const PUBLISHER = 'ca-pub-9452654369920262';
const SCRIPT_URL = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + PUBLISHER;
const TOOLS = ['tier-list', 'calendario', 'prestigio', 'prestigio-calculadora'];
const isSlot = value => typeof value === 'string' && /^\d{1,20}$/.test(value) && !/^0+$/.test(value);

export function placement(pageId) {
  if (pageId === 'inicio') return 'home';
  return TOOLS.includes(pageId) ? 'tools' : null;
}

export function adWarning(s) {
  if ((s.adSlot && !isSlot(s.adSlot)) || (s.adToolSlot && !isSlot(s.adToolSlot))) {
    return 'En Publicidad, pega solo las cifras de data-ad-slot.';
  }
  if (s.adEnabled !== true) return '';
  if (s.adApproved !== true) return 'Confirma que el sitio figura como Listo en AdSense.';
  if (s.adConsent !== true) return 'Publica el mensaje europeo de Google y confirma la configuración de privacidad.';
  if (s.adHome === false && s.adTools === false) return 'Elige una ubicación o desactiva la publicidad.';
  if (s.adHome !== false && !isSlot(s.adSlot)) return 'Falta el número del bloque de portada.';
  if (s.adTools !== false && !isSlot(s.adToolSlot || s.adSlot)) return 'Falta el número del bloque de herramientas.';
  return '';
}

export function getSlot(s, pageId) {
  const area = placement(pageId);
  if (!area || s.adEnabled !== true || adWarning(s)) return null;
  if (area === 'home') return s.adHome === false ? null : s.adSlot;
  return s.adTools === false ? null : s.adToolSlot || s.adSlot;
}

let loader;
function loadGoogle() {
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.async = true;
      tag.crossOrigin = 'anonymous';
      tag.src = SCRIPT_URL;
      tag.onload = resolve;
      tag.onerror = reject;
      document.head.append(tag);
    });
  }
  return loader;
}

// Google Privacy & Messaging uses the AdSense tag. Keep Auto ads off in
// AdSense, and only enable these manual units after publishing the Google CMP.
export async function insertAd(settings, pageId, preview, anchor) {
  const area = placement(pageId);
  if (!area || !anchor || !anchor.isConnected || document.getElementById('house-placement')) return;
  const demo = preview && (settings.adEnabled === true || new URLSearchParams(location.search).get('adDemo') === '1');
  if (area === 'home' ? settings.adHome === false : settings.adTools === false) return;
  const slot = getSlot(settings, pageId);
  if (!demo && (!slot || preview || window.self !== window.top ||
      location.origin !== 'https://www.theshorihouse.com' ||
      area !== 'home' || !['/', '/index.html','/inicio/'].includes(location.pathname))) return;

  const box = document.createElement('aside');
  box.id = 'house-placement';
  box.setAttribute('aria-label', 'Publicidad');
  const label = document.createElement('span');
  label.textContent = 'Publicidad';
  box.append(label);
  if (demo) {
    const sample = document.createElement('div');
    sample.className = 'house-placement-sample';
    sample.textContent = 'Vista previa del bloque adaptable · Sin anuncios reales';
    box.append(sample);
    anchor.before(box);
    return;
  }
  try {
    await loadGoogle();
    // Visitors may have changed section while the tag loaded.
    if (!anchor.isConnected || document.getElementById(box.id)) return;
    const unit = document.createElement('ins');
    unit.className = 'adsbygoogle';
    unit.style.display = 'block';
    unit.dataset.adClient = PUBLISHER;
    unit.dataset.adSlot = slot;
    unit.dataset.adFormat = 'auto';
    unit.dataset.fullWidthResponsive = 'true';
    box.append(unit);
    anchor.before(box);
    if (box.clientWidth < 250) { box.remove(); return; }
    const observer = new MutationObserver(() => {
      if (unit.dataset.adStatus === 'unfilled') box.remove();
      if (unit.dataset.adStatus) observer.disconnect();
    });
    observer.observe(unit, {attributes:true, attributeFilter:['data-ad-status']});
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch {
    // Network failures and blockers must never affect the page itself.
    box.remove();
  }
}
