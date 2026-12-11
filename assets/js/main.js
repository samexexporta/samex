// Ponto de entrada: inicia os componentes e liga o seletor de idioma.
import { initCatalog } from './components/catalog.js';
import { initContactForm } from './components/contact-form.js';
import { initLanguageSwitcher } from './components/language-switcher.js';
import { initMenu } from './components/menu.js';
import { setLanguage } from './i18n/index.js';

const catalog = initCatalog();
const contactForm = initContactForm();
initMenu();

initLanguageSwitcher((language) => {
  setLanguage(language);
  contactForm.reset();
  catalog.render();

  // As páginas de política abrem no mesmo idioma.
  document.querySelectorAll('[data-privacy]').forEach((link) => {
    link.href = language === 'pt' ? 'privacidade.html' : `privacidade.html?lang=${language}`;
  });
  document.querySelectorAll('[data-page]').forEach((link) => {
    link.href = language === 'pt' ? 'politica.html' : `politica.html?lang=${language}`;
  });
});

catalog.render();

// Idioma pedido no endereço (?lang=es ou ?lang=en), usado na volta da política de privacidade.
const requested = new URLSearchParams(location.search).get('lang');
document.querySelector(`.lang-option[data-lang="${CSS.escape(requested ?? '')}"]`)?.click();
