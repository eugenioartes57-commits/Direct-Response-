# Belle Nail Academy — Quiz e página de vendas

Site estático compatível com Netlify e publicação estática. O quiz abre na raiz (`/`) e os endereços `/quiz` e `/quiz/` redireccionam para ele. A página de vendas está em `/vendas/`; o resultado do quiz leva a visitante até essa página e mantém os parâmetros da campanha.

## Publicação

Publique o conteúdo desta pasta na raiz do site Netlify existente. O checkout permanece em `https://pay.zukanipay.com/curso-completo-de-alongamento-de-unhas-do-zero`.

Antes de abrir o checkout, os botões de compra apresentam a imagem, o nome e o preço de 2.999 Kz do curso no ecrã do vídeo. O ficheiro MP4 do tutorial (`assets/videos/guia-pagamento-zukani.mp4`) permanece original; a apresentação do produto aparece antes e depois da reprodução. A pessoa pode continuar para o checkout ou saltar o vídeo e ir directamente para o pagamento.

As imagens da capa, conversas da Bruna e Tatiana e os módulos/técnicas estão incluídos localmente em `assets/images/`. As fotografias de apoio do Unsplash permanecem externas e dependem de ligação ao serviço.

## Anúncios e atribuição

Use estes valores em `utm_content` para identificar os criativos:

- Criativo 1 — ganhar o próprio dinheiro: `criativo_1`.
- Criativo 2 — aprender uma nova profissão: `criativo_2`.

Os parâmetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `gclid`, `ttclid`, `src` e `sck` são preservados até à página de vendas e aos links do checkout. O quiz guarda respostas, pontuação e classificação localmente no navegador; não pede telefone ou e-mail e não tem armazenamento central ou CRM configurado.

## Pixel e eventos

O Pixel da Meta `853730377835185` envia `PageView`; o quiz envia `QuizStart`, `QuizQuestionAnswered`, `QuizComplete` e `LeadQualified`, e a página de vendas envia `ViewContent` com o valor indicado de 2.999 AOA. O navegador não envia `InitiateCheckout` ou `Purchase`; os eventos de checkout e compra dependem da integração da Zukani, e `Purchase` só deve ser registado após confirmação do pagamento. Para configurar GA4, insira o Measurement ID em `ga4MeasurementId` em `assets/analytics.js`; o campo começa vazio.

## Utmify

O script da Utmify está no `<head>` da página principal e de `/vendas/`. A janela do vídeo mantém uma opção de link directo para o checkout; os parâmetros de atribuição são preservados.

## Verificação local

Sirva esta pasta com um servidor HTTP estático e abra `/?utm_source=facebook&utm_medium=paid_social&utm_campaign=teste&utm_content=criativo_1`. Conclua as cinco perguntas, confirme o resultado e siga para `/vendas/`; os parâmetros devem continuar nos links de compra.

Confirme também na Zukani Pay que o valor cobrado está actualizado para 2.999 Kz; alterar o texto do site não altera a configuração de preço do checkout.

## Build estático para Lovable

O projecto não usa framework nem dependências de build. Com Node.js 18 ou superior, execute `npm run build`; os ficheiros publicáveis serão copiados para `dist/`. Configure a publicação para usar essa pasta caso a plataforma peça um directório de saída.
