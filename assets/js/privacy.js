// Página de privacidade: mostra o texto do idioma escolhido.
import { initLanguageSwitcher } from './components/language-switcher.js';

const articles = document.querySelectorAll('[data-content]');

function show(language) {
  articles.forEach((article) => {
    article.hidden = article.dataset.content !== language;
    if (article.hidden) return;
    document.title = article.dataset.title;
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : language;
  });

  document.querySelectorAll('[data-home]').forEach((link) => {
    link.href = language === 'pt' ? './' : `./?lang=${language}`;
  });
}

initLanguageSwitcher(show);

// Mantém o idioma escolhido na página anterior (?lang=es ou ?lang=en).
const requested = new URLSearchParams(location.search).get('lang');
document.querySelector(`.lang-option[data-lang="${CSS.escape(requested ?? '')}"]`)?.click();
