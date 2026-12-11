// Controle do idioma ativo.
import en from './en.js';
import es from './es.js';
import pt from './pt.js';

const dictionaries = { pt, es, en };
const htmlLang = { pt: 'pt-BR', es: 'es', en: 'en' };

// Atributos traduzíveis, marcados no HTML com data-i-<atributo>="chave".
const attributes = ['alt', 'aria-label', 'content'];

// Chaves cujo texto contém marcação HTML.
const htmlKeys = new Set(['heroH']);

let language = 'pt';

export const getLanguage = () => language;

export const t = (key) => dictionaries[language][key];

export function setLanguage(next) {
  language = next;
  document.documentElement.lang = htmlLang[next];

  document.querySelectorAll('[data-i]').forEach((element) => {
    const key = element.dataset.i;
    const value = t(key);
    if (value === undefined) return;

    if (htmlKeys.has(key)) element.innerHTML = value;
    else element.textContent = value;
  });

  attributes.forEach((attribute) => {
    document.querySelectorAll(`[data-i-${attribute}]`).forEach((element) => {
      const value = t(element.getAttribute(`data-i-${attribute}`));
      if (value !== undefined) element.setAttribute(attribute, value);
    });
  });
}
