const checklistItems = [
  {
    title: "Proposta de valor transparente",
    detail:
      "Confirme que o site descreve claramente o produto/serviço, diferenciais e restrições antes do checkout.",
  },
  {
    title: "Informações de contato verificáveis",
    detail:
      "Exiba endereço físico ou regional, telefone ativo e e-mail corporativo. Faça coincidir com dados do Google Business Profile.",
  },
  {
    title: "Políticas visíveis e completas",
    detail:
      "Inclua páginas de políticas de devolução, reembolso, privacidade e termos, com datas atualizadas e linguagem objetiva.",
  },
  {
    title: "Checkout honesto",
    detail:
      "Garanta que preço, parcelamento, frete e taxas extras sejam revelados antes da cobrança; alinhe com o feed.",
  },
  {
    title: "Reputação externa alinhada",
    detail:
      "Atualize avaliações, cadastros em marketplaces e conteúdos sociais para reforçar legitimidade e consistência.",
  },
];

export default function QuickChecklist() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white px-8 py-12 shadow-sm">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-500">
          Fundamentais
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900">
          Cinco verificações rápidas antes de pedir nova análise.
        </h2>
        <p className="mt-4 text-base text-slate-600">
          A deturpação é quase sempre um conjunto de sinais inconsistentes. Se a
          equipe do Google não encontra transparência instantânea, presume risco
          para consumidores. Valide estes pilares antes de qualquer apelação.
        </p>
      </header>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {checklistItems.map((item) => (
          <li
            key={item.title}
            className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white"
          >
            <h3 className="text-lg font-semibold text-slate-900">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {item.detail}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
