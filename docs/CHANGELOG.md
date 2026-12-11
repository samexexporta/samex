# Changelog — SAMEX 2.0

Registro das alterações relevantes. Versões conforme a seção 13.3 do plano mestre.

## Em andamento

### Adicionado
- Política de privacidade em PT, ES e EN (`privacidade.html`), com links no formulário e no rodapé.
- Favicon e ícone para celular, feitos a partir do símbolo do logotipo.
- Imagem e metadados para a prévia do link em redes sociais e mensageiros.
- Endereço com idioma (`?lang=es`, `?lang=en`).

### Alterado
- Avisos de campo obrigatório e e-mail inválido seguem o idioma do site.

### Verificado
- Página inicial e privacidade em 320, 375, 768 e 1440 px, nos três idiomas, no Edge: sem rolagem lateral e sem erros de JavaScript.

### Pendente
- Aprovação da empresa e revisão jurídica da política de privacidade.
- A prévia do link só funciona depois de publicar no domínio `samexexporta.com.br`.

## 0.3 — 03/12/2026 · Identidade, catálogo e contato

### Adicionado
- Fotos ilustrativas nos oito produtos (CC0, domínio público ou Licença Pexels).
- Envio do formulário por `api/contact.php` para o e-mail oficial, com cópia, validação no servidor, limite de envios e armadilha contra robôs.
- Alternativa na tela quando o envio falha (abrir no e-mail ou copiar).
- E-mail e telefone nas informações de contato, no lugar do link do site.
- Seletor de idioma com bandeiras redondas (Brasil, Espanha e Estados Unidos) no lugar da lista suspensa.
- Título da aba, descrição, textos alternativos e rótulos acessíveis em PT, ES e EN.
- Identificador fixo para cada produto.
- Limite de caracteres no formulário: nome 100, empresa 120, país 60, e-mail 254, mensagem 2000.

### Alterado
- Mapa redesenhado com contornos reais (Natural Earth), incluindo Paraguai, Chile e Argentina como mercados em expansão.
- "Transporte e destino" não cita mais o Chuí/RS.
- Links de contato sem sublinhado.

### Corrigido
- Em 320 px, as etapas de "Como atuamos" e o cabeçalho passavam da largura da tela.
- Menu do cabeçalho apertado entre 761 e 820 px.

### Verificado
- 320, 375, 768 e 1440 px, nos três idiomas, no Edge: sem rolagem lateral e sem erros de JavaScript.
- Envio do formulário testado com um simulador de e-mail; nenhuma mensagem real foi enviada.

### Pendente
- Testar a entrega real dos e-mails na hospedagem.
- Política de privacidade.
- Mensagens de validação do formulário seguem o idioma do navegador, não o do site.
- Revisão humana das traduções.
- Testes em outros navegadores e em aparelhos reais.

## 0.2 — 02/12/2026 · Organização local e modularização

### Alterado
- CSS retirado do `index.html` e dividido em arquivos por seção em `assets/css/`.
- JavaScript dividido em módulos em `assets/js/` (componentes, dados e idiomas).
- Traduções identificadas por chave, um arquivo por idioma.
- Imagens movidas para `assets/img/`.
- `index.html` indentado; README atualizado.
- O site passa a exigir um servidor (Apache); não funciona mais por duplo clique.

### Corrigido
- Foto principal deixava uma faixa vazia à direita em telas de 761 a 1199 px.

### Adicionado
- Plano mestre em `docs/`, com acesso bloqueado pelo Apache.
- Este changelog e controle de versão local com Git.

### Verificado
- Comparação antes e depois no Edge, em 390, 760, 900, 1100 e 1440 px: textos, posições, idiomas, filtros, menu e formulário. A única diferença esperada é a correção da foto.

### Pendente
- Testes em 320, 375, 768 e 1024 px, em outros navegadores e em aparelhos reais.
- Aprovação visual do responsável.

## 0.1 — Baseline

Página única com identidade azul, três idiomas, catálogo com filtros e formulário que prepara a mensagem localmente.
