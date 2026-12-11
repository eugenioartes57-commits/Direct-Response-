# Belle Nail Academy — Quiz e página de vendas

Pacote estático compatível com Netlify. O quiz abre na raiz (`/`) e também está disponível em `/quiz/`. A página de vendas fica em `/vendas/`, para o percurso começar sempre pelo quiz e seguir para vendas apenas depois do resultado.

## Publicação

Publique o conteúdo desta pasta na raiz do mesmo site Netlify que serve a página atual. O checkout continua a abrir `https://pay.zukanipay.com/curso-completo-de-alongamento-de-unhas-do-zero`.

As imagens da capa, conversas da Bruna e Tatiana e todos os módulos/técnicas estão incluídos localmente em `assets/images/`. As fotografias de apoio do Unsplash permanecem externas e dependem de ligação ao serviço.

## Identificação dos anúncios e persistência

Use estes parâmetros nos anúncios:

- Criativo 1 — ganhar o próprio dinheiro: `utm_content=criativo_1` (ou `creative_id=criativo_1`).
- Criativo 2 — aprender uma nova profissão: `utm_content=criativo_2` (ou `creative_id=criativo_2`).

`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `gclid` e `ttclid` são guardados. O mesmo registo guarda as cinco respostas (A–D), pontuação interna, classificação, criativo e visita à página de vendas. Os dados ficam em `localStorage` no dispositivo da visitante e são mantidos numa sessão de navegação de até 24 horas; os parâmetros de atribuição e resumo do quiz são propagados para a página de vendas e para o URL do checkout.

Não existe armazenamento central ou CRM configurado neste pacote. Para centralizar respostas, será necessário ligar um endpoint/backend e definir como e onde os dados devem ser guardados.

## Google Analytics 4 e eventos do checkout

O Pixel da Meta `853730377835185` é inicializado no início do `<head>` das três páginas HTML e envia um único `PageView` por carregamento. `assets/analytics.js` reutiliza o Pixel para eventos do quiz e `ViewContent`, sem o reinicializar; não envia `InitiateCheckout` ou `Purchase` pelo browser. Os links de compra abrem a Zukani Pay numa nova aba e preservam os parâmetros de URL, além dos cookies `_fbc` e `_fbp` quando disponíveis. O script da Utmify permanece presente em todas as páginas. Se precisar de GA4 independente, insira o Measurement ID em `ga4MeasurementId`, em `assets/analytics.js`; o campo começa vazio e GA4 fica desativado em `localhost` e `127.0.0.1`.

## Utmify

O script de rastreamento da Utmify está incluído no `<head>` das três páginas HTML: raiz (`/`), quiz (`/quiz/`) e vendas (`/vendas/`). Não há uma página de pré-venda separada neste pacote. Os CTAs para o checkout são links normais, e a passagem de parâmetros copia a query string atual para os destinos no carregamento e no clique, preservando parâmetros adicionais como `fbclid`.

## Verificação local

Sirva esta pasta com um servidor HTTP estático, abra `/?utm_source=native&utm_campaign=teste&utm_content=criativo_1`, complete o quiz e confirme que o resultado leva a `/vendas/` com os parâmetros preservados. Os registos podem ser consultados no armazenamento local do browser sob a chave `belle_nail_funnel_v1`.

## Limite do material de origem

O diretório desta tarefa não contém o repositório-fonte ligado ao Netlify. A implementação disponível é um pacote estático reconstruído a partir dos conteúdos e recursos visíveis; as imagens principais, capturas da Bruna e Tatiana e módulos/técnicas foram incorporados no pacote. As mensagens de Márcia, Bruna e Tatiana não foram reescritas. Para atualizar a publicação, publique este pacote no projeto Netlify ligado ao domínio.
