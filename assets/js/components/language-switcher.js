// Seletor de idioma com bandeiras.
export function initLanguageSwitcher(onChange) {
  const buttons = document.querySelectorAll('.lang-option');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      // Clicar no idioma já ativo não altera nada.
      if (button.getAttribute('aria-pressed') === 'true') return;

      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      onChange(button.dataset.lang);
    });
  });
}
