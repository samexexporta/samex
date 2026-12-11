// Formulário de contato: envia a consulta para api/contact.php.
// Se o envio falhar, oferece abrir o programa de e-mail ou copiar o texto.
import { getLanguage, t } from '../i18n/index.js';

const ENDPOINT = 'api/contact.php';
const EMAIL_TO = 'contato@samexexporta.com.br';
const EMAIL_CC = 'samex.exportacao@gmail.com';
const fields = ['name', 'company', 'country', 'email', 'interest', 'message'];

function buildMessage() {
  return fields
    .map((field) => {
      const { value } = document.getElementById(field);
      // Em "interest", o valor é a chave de tradução da opção escolhida.
      return `${t(field)}: ${field === 'interest' ? t(value) : value}`;
    })
    .join('\n');
}

function mailtoLink(body) {
  return `mailto:${EMAIL_TO}?cc=${EMAIL_CC}&subject=${encodeURIComponent(t('subject'))}&body=${encodeURIComponent(body)}`;
}

async function send(form) {
  const data = new FormData(form);
  data.append('language', getLanguage());

  try {
    const response = await fetch(ENDPOINT, { method: 'POST', body: data, signal: AbortSignal.timeout(20000) });
    if (response.status === 429) return 'sendTooMany';
    const result = await response.json();
    return response.ok && result.ok === true ? 'sent' : 'sendFailed';
  } catch {
    return 'sendFailed';
  }
}

// Troca o aviso de validação do navegador pelo texto no idioma do site.
function translateValidation(form) {
  form.querySelectorAll('[required]').forEach((field) => {
    field.addEventListener('invalid', () => {
      const { valueMissing, typeMismatch } = field.validity;
      if (valueMissing) field.setCustomValidity(t('errRequired'));
      else if (typeMismatch) field.setCustomValidity(t('errEmail'));
    });
    field.addEventListener('input', () => field.setCustomValidity(''));
  });
}

export function initContactForm() {
  const form = document.querySelector('#contactForm');
  const submitButton = form.querySelector('[type="submit"]');
  const status = document.querySelector('#formStatus');
  const fallback = document.querySelector('#formFallback');
  const draftBox = document.querySelector('#formDraft');
  const emailLink = document.querySelector('#openEmail');
  const copyButton = document.querySelector('#copy');
  let draft = '';

  function reset() {
    form.querySelectorAll('[required]').forEach((field) => field.setCustomValidity(''));
    status.hidden = true;
    fallback.hidden = true;
  }

  function showStatus(key) {
    status.textContent = t(key);
    status.hidden = false;
  }

  translateValidation(form);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    reset();
    draft = buildMessage();
    submitButton.disabled = true;
    showStatus('sending');

    const outcome = await send(form);
    submitButton.disabled = false;
    showStatus(outcome);

    if (outcome === 'sent') {
      form.reset();
      return;
    }

    draftBox.textContent = draft;
    emailLink.href = mailtoLink(draft);
    copyButton.textContent = t('copy');
    fallback.hidden = false;
  });

  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft);
      copyButton.textContent = t('copied');
    } catch {
      copyButton.textContent = t('copyFailed');
    }
  });

  return { reset };
}
