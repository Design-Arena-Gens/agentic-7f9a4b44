const playbookStages = [
  {
    stage: "1. Auditoria Forense",
    actions: [
      "Mapeie cada ponto de contato do usuário (anúncio, landing, checkout) e confirme que descrevem o mesmo produto.",
      "Capture evidências (prints, PDFs, contratos) demonstrando legitimidade da empresa e autorização de revenda quando aplicável.",
      "Revise DNS, SSL, banners e pop-ups para eliminar gatilhos como contagem regressiva falsa ou afirmações absolutas.",
    ],
    deliverable: "Relatório de inconsistências com gravidade e plano de correção técnica.",
  },
  {
    stage: "2. Correções Prioritárias",
    actions: [
      "Atualize políticas e rodapé com dados corporativos completos e consistentes com o CNPJ.",
      "Sincronize feed e site: atributos obrigatórios (title, price, availability) devem refletir a mesma informação em tempo real.",
      "Implemente ferramentas de verificação (schema.org Organization, badges de segurança, provas sociais autênticas).",
    ],
    deliverable: "Checklist assinado após QA cruzado entre equipe de marketing, TI e jurídico.",
  },
  {
    stage: "3. Reforço de Confiança",
    actions: [
      "Crie uma página 'Quem Somos' robusta com histórico, missão, fotos da equipe ou instalações.",
      "Publique conteúdo institucional em canais oficiais reforçando transparência (LinkedIn, página do Facebook verificada).",
      "Adicione FAQs sobre entrega, suporte, política de devolução e canais pós-venda com SLAs claros.",
    ],
    deliverable:
      "Linha do tempo de relacionamento com cliente e indicadores de suporte (tempo médio de resposta, NPS, etc.).",
  },
  {
    stage: "4. Apelação Estratégica",
    actions: [
      "Estruture carta de apelação com sumário executivo, origem da deturpação, correções aplicadas e evidências anexas.",
      "Envie pelo Merchant Center e abra caso paralelo no Suporte Google Ads anexando ticket do Merchant Center.",
      "Programe follow-up a cada 48h com atualização das ações concluídas até resolução final.",
    ],
    deliverable:
      "Dossiê enviado em PDF contendo links rastreáveis e prints datados das melhorias.",
  },
];

export default function RemediationPlaybook() {
  return (
    <section id="playbook" className="rounded-3xl bg-slate-900 px-8 py-16 text-white">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
          Plano de Ação
        </p>
        <h2 className="mt-2 text-3xl font-semibold">
          Sequência tática para reverter deturpações com previsibilidade.
        </h2>
        <p className="mt-4 text-base text-slate-200">
          Cada etapa foi validada em dezenas de contas brasileiras desde 2021.
          Use o roteiro como checklist semanal e registre as evidências no modelo
          fornecido.
        </p>
      </header>
      <ol className="mt-10 space-y-8">
        {playbookStages.map((stage) => (
          <li
            key={stage.stage}
            className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-300">
              {stage.stage}
            </span>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-100">
              {stage.actions.map((action) => (
                <li key={action} className="flex gap-3">
                  <span className="mt-1 text-sky-300">▹</span>
                  <p>{action}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl bg-sky-400/10 px-4 py-3 text-sm font-semibold text-sky-200">
              Entregável: {stage.deliverable}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
