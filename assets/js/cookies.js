// Aviso de cookies. A escolha fica em nx-consent (localStorage), que o nx.js
// (analytics da Nevaex, carregado no <head>) lê: sem "Aceitar", ele não mede nada.
// Funciona em todas as páginas e segue o idioma de <html lang>.

const texts = {
  pt: {
    text: 'Usamos cookies para entender como o site é usado e melhorá-lo. Você aceita?',
    accept: 'Aceitar',
    reject: 'Recusar',
    more: 'Saiba mais',
    prefs: 'Cookies'
  },
  es: {
    text: 'Usamos cookies para entender cómo se usa el sitio y mejorarlo. ¿Acepta?',
    accept: 'Aceptar',
    reject: 'Rechazar',
    more: 'Más información',
    prefs: 'Cookies'
  },
  en: {
    text: 'We use cookies to understand how the site is used and improve it. Do you accept?',
    accept: 'Accept',
    reject: 'Decline',
    more: 'Learn more',
    prefs: 'Cookies'
  }
};

const currentLanguage = () => {
  const lang = (document.documentElement.lang || 'pt').slice(0, 2);
  return texts[lang] ? lang : 'pt';
};

function decided() {
  try {
    const value = JSON.parse(localStorage.getItem('nx-consent') || 'null');
    return !!value && (typeof value.analytics === 'boolean' || typeof value.ads === 'boolean');
  } catch (error) {
    return false;
  }
}

function save(accepted) {
  const consent = { analytics: accepted, ads: false };
  if (window.nx?.consent) {
    window.nx.consent(consent);
  } else {
    try {
      localStorage.setItem('nx-consent', JSON.stringify(consent));
    } catch (error) {}
    window.dispatchEvent(new Event('nx:consent'));
  }
}

const bar = document.createElement('div');
bar.className = 'cookie-bar';
bar.setAttribute('role', 'dialog');
bar.setAttribute('aria-live', 'polite');
bar.setAttribute('aria-label', 'Cookies');
bar.hidden = true;
bar.innerHTML = `
  <div class="wrap cookie-inner">
    <p><span data-ck="text"></span> <a href="privacidade.html" data-ck="more"></a></p>
    <div class="cookie-actions">
      <button type="button" class="btn alt" data-consent="0" data-ck="reject"></button>
      <button type="button" class="btn" data-consent="1" data-ck="accept"></button>
    </div>
  </div>`;
document.body.append(bar);

function render() {
  const language = currentLanguage();
  document.querySelectorAll('[data-ck]').forEach((element) => {
    element.textContent = texts[language][element.dataset.ck];
  });
  bar.querySelector('a[data-ck="more"]').href =
    language === 'pt' ? 'privacidade.html' : `privacidade.html?lang=${language}`;
}

bar.querySelectorAll('[data-consent]').forEach((button) => {
  button.addEventListener('click', () => {
    save(button.dataset.consent === '1');
    bar.hidden = true;
  });
});

// Links "Cookies" no rodapé reabrem o aviso.
document.querySelectorAll('[data-cookie-prefs]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    bar.hidden = false;
  });
});

render();
new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

if (!decided()) bar.hidden = false;
