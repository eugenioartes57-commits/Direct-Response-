# Belle Nail Academy — Página de vendas

Site estático compatível com Netlify. A página de vendas abre directamente na raiz (`/`) e também está disponível em `/vendas/`. Os endereços antigos do quiz (`/quiz` e `/quiz/`) redireccionam para a página de vendas.

## Publicação

Publique o conteúdo desta pasta na raiz do site Netlify existente. O checkout permanece em `https://pay.zukanipay.com/curso-completo-de-alongamento-de-unhas-do-zero`.

Antes de abrir o checkout, os botões de compra apresentam a imagem, o nome e o preço de 2.999 Kz do curso no ecrã do vídeo. O ficheiro MP4 do tutorial (`assets/videos/guia-pagamento-zukani.mp4`) permanece original; a apresentação do produto aparece antes e depois da reprodução. A pessoa pode continuar para o checkout ou saltar o vídeo e ir directamente para o pagamento.

As imagens da capa, conversas da Bruna e Tatiana e os módulos/técnicas estão incluídos localmente em `assets/images/`. As fotografias de apoio do Unsplash permanecem externas e dependem de ligação ao serviço.

## Anúncios e atribuição

Use estes valores em `utm_content` para identificar os criativos:

- Criativo 1 — ganhar o próprio dinheiro: `criativo_1`.
- Criativo 2 — aprender uma nova profissão: `criativo_2`.

Os parâmetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `gclid` e `ttclid` são preservados até aos links do checkout. A atribuição fica guardada localmente no navegador. Este site já não recolhe respostas nem classificação de quiz e não tem armazenamento central ou CRM configurado.

## Pixel e eventos

O Pixel da Meta `853730377835185` envia `PageView` e a página de vendas envia `ViewContent` com o valor indicado de 2.999 AOA. O navegador não envia `InitiateCheckout` ou `Purchase`; a compra é processada no checkout externo. Para configurar GA4, insira o Measurement ID em `ga4MeasurementId` em `assets/analytics.js`; o campo começa vazio.

## Utmify

O script da Utmify está no `<head>` da página principal e de `/vendas/`. A janela do vídeo mantém uma opção de link directo para o checkout; os parâmetros de atribuição são preservados.

## Verificação local

Sirva esta pasta com um servidor HTTP estático e abra `/?utm_source=facebook&utm_medium=paid_social&utm_campaign=teste&utm_content=criativo_1`. Confirme que a página de vendas aparece directamente e que os links de compra mantêm os parâmetros.

Confirme também na Zukani Pay que o valor cobrado está actualizado para 2.999 Kz; alterar o texto do site não altera a configuração de preço do checkout.
