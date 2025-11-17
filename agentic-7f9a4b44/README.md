## Merchant Center Defense Playbook

Aplicação web criada com Next.js + Tailwind CSS para auxiliar equipes a reverter suspensões do Google Merchant Center por deturpação (misrepresentation). O conteúdo combina diagnóstico guiado, checklist operacional, playbook tático e estudos de caso reais.

### Scripts principais

- `npm run dev` — executa o servidor de desenvolvimento em `http://localhost:3000`.
- `npm run build` — gera a versão de produção da aplicação.
- `npm run start` — inicia o servidor de produção (após `npm run build`).
- `npm run lint` — executa a verificação padrão do Next.js/ESLint.

### Conteúdo

- **Diagnóstico guiado**: seleção de sintomas para gerar plano personalizado de correções e evidências.
- **Playbook de remediação**: quatro fases (auditoria, correções, reforço de confiança e apelação).
- **Checklist rápido**: cinco pilares obrigatórios antes de submeter nova análise.
- **Base de conhecimento**: sinais críticos, documentação recomendada e padrões técnicos.
- **Estudos de caso**: aplicações práticas do método em segmentos distintos.

### Deploy

O projeto está preparado para deploy na Vercel. Certifique-se de ter a variável `VERCEL_TOKEN` configurada e execute:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-7f9a4b44
```

Após o deploy, valide a publicação com:

```bash
curl https://agentic-7f9a4b44.vercel.app
```
