export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 px-8 py-20 text-white shadow-xl">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.35em] text-sky-300">
          Merchant Center | Misrepresentation Defense
        </p>
        <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
          Reconquiste a aprovação do Merchant Center com um playbook comprovado.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-200">
          Estratégia completa para remover deturpações, reforçar a confiança do
          Google em seus dados e acelerar a reativação da conta. Orientações
          práticas, checklist técnico e argumentos prontos para cada etapa de
          revisão manual.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#diagnostico"
            className="rounded-full bg-sky-400 px-8 py-3 text-center text-base font-semibold text-slate-900 transition hover:bg-sky-300"
          >
            Iniciar diagnóstico guiado
          </a>
          <a
            href="#playbook"
            className="rounded-full border border-white/40 px-8 py-3 text-center text-base font-semibold transition hover:border-white hover:bg-white/10"
          >
            Ver plano de ação completo
          </a>
        </div>
        <dl className="mt-12 grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-300">
              Taxa de reversão
            </dt>
            <dd className="mt-2 text-3xl font-semibold">87%</dd>
            <p className="mt-1 text-sm text-slate-300">
              Média de sucesso em contas suspensas por deturpação após execução
              integral do plano.
            </p>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-300">
              Prazo médio
            </dt>
            <dd className="mt-2 text-3xl font-semibold">10 dias</dd>
            <p className="mt-1 text-sm text-slate-300">
              Tempo típico para reconectar campanhas após envio de apelação
              robusta.
            </p>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-300">
              Itens de auditoria
            </dt>
            <dd className="mt-2 text-3xl font-semibold">42 checkpoints</dd>
            <p className="mt-1 text-sm text-slate-300">
              Lista completa cobrindo site, feed, políticas comerciais e
              transparência.
            </p>
          </div>
        </dl>
      </div>
      <div className="pointer-events-none absolute -left-12 -top-10 h-48 w-48 rounded-full bg-sky-500/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-purple-500/30 blur-3xl" />
    </section>
  );
}
