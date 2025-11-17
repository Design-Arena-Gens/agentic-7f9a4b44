import CaseStudies from "@/components/sections/CaseStudies";
import DiagnosticTool from "@/components/sections/DiagnosticTool";
import Hero from "@/components/sections/Hero";
import KnowledgeBase from "@/components/sections/KnowledgeBase";
import QuickChecklist from "@/components/sections/QuickChecklist";
import RemediationPlaybook from "@/components/sections/RemediationPlaybook";

export default function Home() {
  return (
    <div className="bg-slate-100 pb-24">
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-16 pt-12 sm:px-10 lg:px-14">
        <Hero />
        <QuickChecklist />
        <DiagnosticTool />
        <RemediationPlaybook />
        <KnowledgeBase />
        <CaseStudies />
        <footer className="rounded-3xl border border-slate-200 bg-white px-8 py-10 text-sm text-slate-600 shadow-sm">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="font-semibold text-slate-900">
                Operação Merchant Center resiliente começa agora.
              </p>
              <p className="mt-1 max-w-2xl">
                Atualize este playbook toda semana, registre evidências em um
                drive compartilhado e mantenha um diário de contato com o suporte
                do Google Ads. Consistência e transparência são os ativos mais
                poderosos contra deturpações recorrentes.
              </p>
            </div>
            <a
              href="mailto:contato@merchant-defense.expert"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
            >
              Falar com especialista
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
