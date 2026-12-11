// Catálogo filtrável por categoria.
import products from '../data/products.js';
import { getLanguage, t } from '../i18n/index.js';

function createCard(product) {
  const card = document.createElement('article');
  card.className = 'product';
  card.dataset.id = product.id;

  const category = document.createElement('span');
  category.textContent = t(product.category);

  const name = document.createElement('strong');
  name.textContent = product.name[getLanguage()];

  const note = document.createElement('em');
  note.textContent = t('onRequest');

  // Sem foto cadastrada, o cartão mostra apenas o texto.
  if (product.image) {
    const photo = document.createElement('img');
    photo.src = product.image;
    photo.alt = product.name[getLanguage()];
    photo.width = 640;
    photo.height = 480;
    photo.loading = 'lazy';
    card.append(photo);
  }

  card.append(category, name, note);
  return card;
}

export function initCatalog() {
  const container = document.querySelector('#catalog');
  const buttons = document.querySelectorAll('.filter');
  let filter = 'all';

  function render() {
    const visible = products.filter((product) => filter === 'all' || product.category === filter);
    container.replaceChildren(...visible.map(createCard));
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      filter = button.dataset.filter;
      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      render();
    });
  });

  return { render };
}
