const caseStudies = [
  {
    company: "EletroPrime",
    context:
      "Marketplace regional suspenso por inconsistência de preços e reclamações sobre entrega.",
    actions: [
      "Sincronização do ERP com Content API a cada 15 minutos.",
      "Mutirão de atendimento para zerar Reclame Aqui e publicação de SLA oficial.",
      "Carta de apelação anexando demonstrações fiscais e prints do rastreamento logístico.",
    ],
    outcome: "Conta reativada em 9 dias úteis; taxa de rejeição do feed caiu para 0,4%.",
  },
  {
    company: "BioFormula",
    context:
      "Loja D2C de cosméticos com textos agressivos prometendo resultados absolutos.",
    actions: [
      "Reescrita de landing pages com validação do jurídico e inserção de disclaimers.",
      "Publicação de laudos dermatológicos assinados e cadastros na Anvisa destacados.",
      "Sequência de e-mails ao suporte com atualizações a cada 48h e documentação organizada.",
    ],
    outcome:
      "Reativação em 6 dias; aprovou também anúncios Discovery após confiança restaurada.",
  },
  {
    company: "FitClub",
    context:
      "Assinatura de treinos online marcada por deturpação após migração para novo domínio.",
    actions: [
      "Auditoria técnica corrigindo redirecionamentos 302 e SSL incompleto.",
      "Nova página institucional com equipe, fotos do estúdio e política de cancelamento transparente.",
      "Integração do Search Console e envio de sitemap atualizado antes da apelação.",
    ],
    outcome: "Reativada em 11 dias; CTR de campanhas aumentou 18% com confiança maior.",
  },
];

export default function CaseStudies() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white px-8 py-14 shadow-sm">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-500">
          Evidências de Sucesso
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900">
          Aplicação real do método em diferentes segmentos.
        </h2>
        <p className="mt-4 text-base text-slate-600">
          Use estes exemplos para inspirar sua narrativa de apelação. Adapte a
          estrutura de ações, evidências e resultados para o seu setor.
        </p>
      </header>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <article
            key={study.company}
            className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50/50 p-6"
          >
            <h3 className="text-xl font-semibold text-slate-900">
              {study.company}
            </h3>
            <p className="text-sm text-slate-600">{study.context}</p>
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Ações-chave</p>
              <ul className="space-y-2">
                {study.actions.map((action) => (
                  <li key={action} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
                    <p>{action}</p>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-auto rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700">
              Resultado: {study.outcome}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
