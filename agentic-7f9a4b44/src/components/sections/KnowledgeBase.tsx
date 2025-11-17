const knowledgeItems = [
  {
    title: "Sinais que disparam suspeita imediata",
    points: [
      "Landing pages com contagem regressiva genérica ou pop-ups agressivos de 'últimas unidades'.",
      "Preço no anúncio menor que o valor final na página ou ausência de frete até o checkout.",
      "Coleção de produtos com nomes idênticos a marcas registradas de terceiros sem comprovação de revenda.",
    ],
  },
  {
    title: "Documentação que amplia a confiança",
    points: [
      "Contratos de distribuição, notas fiscais de fornecedores, certificações de segurança de pagamento.",
      "Provas de suporte ativo: números de protocolo, prints de atendimento, indicadores de SLA.",
      "Relatórios de auditoria externa ou certificações (e.g., Ebit, Reclame Aqui, PCI Compliance).",
    ],
  },
  {
    title: "Padrões técnicos no feed e site",
    points: [
      "Uso consistente de schema `Product` com `offers` atualizados.",
      "URLs canônicas alinhadas ao feed e redirecionamentos 301 configurados corretamente.",
      "Sitemap atualizado após correções e avisado ao Search Console para acelerar reindexação.",
    ],
  },
  {
    title: "Estratégia de comunicação na apelação",
    points: [
      "Evite tom acusatório; reconheça gaps e descreva exatamente o que mudou.",
      "Inclua links com parâmetros UTM para facilitar rastreio da equipe de revisão.",
      "Anexe timeline com datas de cada ajuste, responsável e evidências armazenadas no Drive.",
    ],
  },
];

export default function KnowledgeBase() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-slate-100 px-8 py-14 shadow-sm">
      <header className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-500">
          Biblioteca Estratégica
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900">
          Domine os critérios ocultos que o Merchant Center avalia.
        </h2>
        <p className="mt-4 text-base text-slate-600">
          Não são apenas ajustes técnicos; revisores do Google analisam contextos
          de risco, histórico de marca e confiabilidade operacional. Use esta
          base para fortalecer sua narrativa.
        </p>
      </header>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {knowledgeItems.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-slate-900">
              {item.title}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" />
                  <p>{point}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
