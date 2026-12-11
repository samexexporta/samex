# SAMEX 2.0 — Website institucional

Site em HTML, CSS e JavaScript, sem dependências externas, com um script PHP apenas para o envio do formulário.

## Instalação no XAMPP (Windows)

1. Extraia os arquivos diretamente em `C:\xampp\htdocs\samex-exporta`.
2. Abra essa pasta no VS Code (Arquivo > Abrir Pasta).
3. Inicie o Apache no XAMPP Control Panel.
4. Acesse `http://localhost/samex-exporta/` no navegador.

Não é necessário instalar pacotes nem iniciar o MySQL.

O site precisa ser aberto por um servidor (como o Apache). Abrir o `index.html` com duplo clique não carrega o JavaScript, que usa módulos.

## Estrutura

```
index.html              estrutura, conteúdo em português e mapa (SVG)
privacidade.html        política de privacidade (três idiomas no mesmo arquivo)
api/
  contact.php           envio do formulário por e-mail
assets/
  css/
    base.css            variáveis, reset e regras gerais
    components.css      botões, rótulos e títulos de seção
    header.css          faixa superior, cabeçalho e menu
    hero.css            destaque principal
    proof.css           faixa de diferenciais
    about.css           Quem somos
    products.css        Produtos
    operations.css      Como atuamos
    markets.css         Mercados
    contact.css         Contato e formulário
    privacy.css         página de privacidade
    footer.css          rodapé
  js/
    main.js             ponto de entrada
    privacy.js          troca de idioma da página de privacidade
    components/
      catalog.js        catálogo filtrável
      contact-form.js   envio do formulário
      language-switcher.js  seletor de idioma
      menu.js           menu móvel
    data/
      products.js       lista de produtos
    i18n/
      index.js          troca de idioma
      pt.js, es.js, en.js   textos de cada idioma
  img/
    logo.webp           logotipo da SAMEX
    hero.webp           fotografia ilustrativa da página inicial
    og.jpg              prévia do link em redes sociais
    favicon-32.png, apple-touch-icon.png  ícones
    flags/              bandeiras do seletor de idioma
    products/           fotos dos produtos e CREDITOS.md
```

## Como alterar

- **Texto:** edite a chave correspondente em `assets/js/i18n/`. O texto em português também está no `index.html` (é o que aparece no primeiro carregamento), então altere nos dois lugares.
- **Produto:** adicione ou remova uma linha em `assets/js/data/products.js`. Cada produto tem um `id` fixo, sem tradução. A foto fica em `assets/img/products/` (proporção 4:3, WebP); registre a origem em `CREDITOS.md`.
- **Idioma:** as bandeiras ficam em `assets/img/flags/`; o comportamento está em `assets/js/components/language-switcher.js`.
- **Textos alternativos e rótulos:** no HTML, são ligados à tradução por `data-i-alt`, `data-i-aria-label` e `data-i-content`.
- **Visual:** edite o CSS da seção. As regras para telas menores ficam no fim de cada arquivo. A ordem dos `<link>` no `index.html` importa.

## Documentos e histórico

- `docs/`: `CHANGELOG.md` e o plano mestre, que fica somente no computador local (ignorado pelo Git). O acesso pelo navegador é bloqueado; não envie essa pasta na publicação.
- O histórico é versionado com Git, com cópia no repositório privado `samex-2.0` do GitHub. Depois de cada commit, use `git push`.

## Formulário de contato

`api/contact.php` envia a consulta para `contato@samexexporta.com.br`, com cópia para o Gmail da empresa, sem gravar nada. Os endereços e o limite de envios estão no início do arquivo (os endereços da alternativa na tela estão em `assets/js/components/contact-form.js`).

A hospedagem precisa ter PHP 8.1 ou superior e envio de e-mail configurado. No XAMPP local não há servidor de e-mail, então o envio falha e a página oferece abrir o e-mail do visitante ou copiar o texto. Antes de publicar, faça um envio de teste e confira a chegada nas duas caixas, inclusive no spam.

## Observações

Esta versão é exclusivamente institucional e não substitui o site oficial em produção. Antes de publicar, a empresa precisa aprovar a política de privacidade, de preferência com revisão jurídica. Os endereços da prévia de link no `index.html` apontam para `https://samexexporta.com.br/`; ajuste se o site for publicado em outro endereço.
