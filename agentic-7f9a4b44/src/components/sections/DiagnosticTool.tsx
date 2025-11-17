"use client";

import { useMemo, useState } from "react";

type Signal =
  | "incongruencia-preco"
  | "politicas-ausentes"
  | "contato-invalido"
  | "reputacao-negativa"
  | "claims-agressivas"
  | "auditoria-feed"
  | "estrutura-tecnica"
  | "compliance-legal";

const SIGNAL_LIBRARY: Record<
  Signal,
  {
    label: string;
    symptoms: string;
    remediation: string[];
    evidence: string[];
  }
> = {
  "incongruencia-preco": {
    label: "Preço e disponibilidade divergentes",
    symptoms:
      "Anúncio ou feed exibe valores/promos diferentes do site ou estoque não atualizado.",
    remediation: [
      "Ative atualizações automáticas de preço e disponibilidade no Merchant Center.",
      "Integre sistema de estoque (ERP) via Content API ou feeds suplementares com atualização horária.",
      "Inclua aviso visível sobre variações regionais de preço com justificativa clara.",
    ],
    evidence: [
      "Logs de sincronização do feed mostrando timestamps recentes.",
      "Prints comparando antes/depois das páginas de produto.",
      "Links para APIs ou relatórios de ERP comprovando alinhamento.",
    ],
  },
  "politicas-ausentes": {
    label: "Políticas insuficientes",
    symptoms:
      "Faltam páginas de devolução, reembolso ou privacidade; links quebrados ou genéricos.",
    remediation: [
      "Suba páginas dedicadas com URLs permanentes, indexáveis e referenciadas no rodapé.",
      "Defina SLAs claros (prazo de devolução, contato, responsabilidades) e traduza juridiquês para linguagem simples.",
      "Assine o conteúdo da política com dados da empresa (razão social, CNPJ, endereço).",
    ],
    evidence: [
      "Links funcionais para novas políticas com data da última atualização.",
      "Prints dos rodapés e menu demonstrando navegação fácil.",
      "PDF consolidado com políticas e assinaturas digitais, se possível.",
    ],
  },
  "contato-invalido": {
    label: "Contato ou legitimidade duvidosa",
    symptoms:
      "Telefone inexistente, endereço virtual genérico, ausência de CNPJ ou nome fantasia divergente.",
    remediation: [
      "Configure número validado em diretórios públicos (Google Business Profile, Receita Federal).",
      "Adicione fotos reais do escritório/loja e equipe em seção institucional.",
      "Sincronize dados WHOIS, rodapé e notas fiscais para o mesmo titular.",
    ],
    evidence: [
      "Comprovante de endereço com menos de 90 dias.",
      "Capturas de registros públicos (Junta Comercial, Receita Federal) com destaque para correspondência.",
      "Print do Google Business Profile aprovado mostrando consistência.",
    ],
  },
  "reputacao-negativa": {
    label: "Sinais externos de reputação negativa",
    symptoms:
      "Reclamações recentes sem resposta, avaliações ruins ou conteúdo viral acusando fraude.",
    remediation: [
      "Abrir força-tarefa de atendimento para responder publicamente a todas as reclamações em até 48h.",
      "Publicar relatório de melhorias e inserir badge de reputação obtida (ex.: RA1000, Ebit Gold).",
      "Criar página de transparência com métricas de satisfação e cases reais.",
    ],
    evidence: [
      "Links para respostas recentes no Reclame Aqui / redes sociais.",
      "Dashboard ou print do NPS, CSAT, tempo médio de atendimento.",
      "Depoimentos verificados com autorização dos clientes.",
    ],
  },
  "claims-agressivas": {
    label: "Promessas exageradas ou não comprovadas",
    symptoms:
      "Uso de gatilhos absolutos (\"garantido\", \"cura definitiva\", \"sem risco\"), ausência de comprovação.",
    remediation: [
      "Reescrever copy destacando benefícios mensuráveis e com disclaimers sempre que houver variáveis.",
      "Adicionar certificados, estudos ou laudos que sustentem afirmações técnicas.",
      "Remover contagens regressivas falsas e padrões de dark pattern.",
    ],
    evidence: [
      "Versões anteriores e atualizadas do conteúdo comparadas lado a lado.",
      "Documentos técnicos anexos às landing pages, preferencialmente assinados.",
      "Logs de deploy ou changelog descrevendo a atualização.",
    ],
  },
  "auditoria-feed": {
    label: "Qualidade do feed comprometida",
    symptoms:
      "IDs duplicados, atributos obrigatórios ausentes, políticas de parcelamento não descritas.",
    remediation: [
      "Rodar auditoria automática com Merchant Center Diagnostics e corrigir cada erro antes do novo envio.",
      "Preencher atributos recomendados (gtin, brand, product_type) para ganhar confiança algorítmica.",
      "Aplicar regras automáticas para normalizar títulos, remover CAPS LOCK e evitar spam de palavras-chave.",
    ],
    evidence: [
      "Export do relatório de diagnóstico antes e depois da correção.",
      "Captura do feed reprocessado sem avisos críticos.",
      "Scripts ETL ou planilhas explicando a padronização aplicada.",
    ],
  },
  "estrutura-tecnica": {
    label: "Falta de fundamentos técnicos",
    symptoms:
      "Site sem HTTPS completo, tempo de carregamento ruim, inconsistência mobile, scripts bloqueando renderização.",
    remediation: [
      "Corrigir mixed content e renovar SSL com cadeia completa.",
      "Implementar Core Web Vitals mínimos (LCP < 2,5s, CLS < 0,1).",
      "Garantir rastreabilidade com Google Tag Manager e consent mode configurado corretamente.",
    ],
    evidence: [
      "Relatório Lighthouse antes/depois evidenciando ganhos.",
      "Screenshots das configurações de SSL e cadeias válidas.",
      "Capturas do Tag Assistant mostrando tags instaladas sem erro.",
    ],
  },
  "compliance-legal": {
    label: "Obrigatoriedades legais pendentes",
    symptoms:
      "Ausência de CNPJ/CPF no rodapé, falta de inscrição estadual ou registro em órgãos específicos.",
    remediation: [
      "Inserir dados fiscais completos (CNPJ, IE, razão social) junto às políticas.",
      "Para setores regulados (saúde, financeiro), expor número de licença e órgão emissor.",
      "Incluir consentimento de LGPD com banner configurado e política de cookies detalhada.",
    ],
    evidence: [
      "PDF das licenças e inscrições obrigatórias.",
      "Prints do rodapé atualizado contendo todos os dados legais.",
      "Relatório do CMP (Consent Management Platform) com data de ativação.",
    ],
  },
};

const signalOptions = Object.entries(SIGNAL_LIBRARY).map(([key, value]) => ({
  id: key as Signal,
  label: value.label,
  symptoms: value.symptoms,
  remediation: value.remediation,
  evidence: value.evidence,
}));

export default function DiagnosticTool() {
  const [selectedSignals, setSelectedSignals] = useState<Signal[]>([
    "incongruencia-preco",
  ]);

  const result = useMemo(() => {
    const remediations = new Set<string>();
    const evidences = new Set<string>();
    selectedSignals.forEach((signal) => {
      SIGNAL_LIBRARY[signal].remediation.forEach((item) => remediations.add(item));
      SIGNAL_LIBRARY[signal].evidence.forEach((item) => evidences.add(item));
    });
    return {
      remediations: Array.from(remediations),
      evidences: Array.from(evidences),
    };
  }, [selectedSignals]);

  return (
    <section
      id="diagnostico"
      className="rounded-3xl border border-slate-200 bg-white px-8 py-14 shadow-xl"
    >
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-500">
          Diagnóstico Guiado
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900">
          Identifique sinais de deturpação e gere plano personalizado.
        </h2>
        <p className="mt-4 text-base text-slate-600">
          Selecione todos os sintomas que descrevem sua conta. O sistema compila
          ações prioritárias e evidências recomendadas para anexar na apelação.
        </p>
      </header>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr,1fr]">
        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Sintomas observados
          </legend>
          <div className="grid gap-4 md:grid-cols-2">
            {signalOptions.map((option) => {
              const active = selectedSignals.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setSelectedSignals((prev) =>
                      prev.includes(option.id)
                        ? prev.filter((item) => item !== option.id)
                        : [...prev, option.id]
                    );
                  }}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-sky-400 bg-sky-50 shadow-md"
                      : "border-slate-200 bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  <span className="text-base font-semibold text-slate-900">
                    {option.label}
                  </span>
                  <p className="mt-2 text-sm text-slate-600">{option.symptoms}</p>
                </button>
              );
            })}
          </div>
        </fieldset>
        <aside className="flex flex-col gap-6 rounded-3xl border border-slate-100 bg-slate-50 p-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Ações recomendadas
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-slate-700">
              {result.remediations.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Evidências para anexar
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-slate-700">
              {result.evidences.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-purple-500" />
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
