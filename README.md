# V2 Tecnologia — site institucional

Site estático, sem dependências de build ou backend. Para visualizar: `python -m http.server 8000` na raiz e abra `http://localhost:8000`.

- `index.html`: conteúdo e navegação.
- `assets/`: estilos, JavaScript, logotipos e imagem de compartilhamento.
- `robots.txt` e `sitemap.xml`: indexação do domínio institucional.
- O formulário monta a mensagem e abre o WhatsApp; não envia automaticamente e não possui banco de dados.

Os painéis atuais são ilustrações. Substituir por capturas de ambientes de demonstração, com dados fictícios ou anonimizados, após aprovação. Não capturar dados reais dos clientes.

Antes de publicar, validar no celular e desktop e conferir os endereços de contato. O link da Eficaz aponta para o site institucional do cliente, não para a área autenticada.

Teste de lógica sem navegador: `node --test tests/site.test.cjs` (Node.js 18+).
