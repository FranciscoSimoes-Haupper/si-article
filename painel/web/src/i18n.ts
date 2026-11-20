const translations = {
  Workspace: "SI Article",
  BrowserTitle: "Pesquisa bibliográfica · SI Article",
  Phase: "Fase 1",
  Queries: "Consultas",
  Documents: "Documentos",
  History: "Histórico",
  Repository: "Repositório GitHub",
  Navigation: "Navegação principal",
  MainContent: "Saltar para o conteúdo",
  LocalData: "Dados locais",
  DashboardTitle: "Pesquisa bibliográfica",
  DashboardDescription: "Executa as consultas da revisão de âmbito e consulta os documentos da pesquisa.",
  Article: "Artigo em PDF",
  OpenAlexQueries: "Consultas OpenAlex",
  PilotDate: "Piloto de {0}",
  PilotCount: "{0} registos no piloto",
  QueryA: "Reconciliação bancária",
  QueryB: "Avaliação de record linkage",
  QueryR: "Revisões próximas",
  QueryDescriptionA: "Movimentos bancários, faturas e registos contabilísticos.",
  QueryDescriptionB: "Protocolos de avaliação, geração de candidatos e emparelhamento.",
  QueryDescriptionR: "Revisões sobre reconciliação financeira e aplicação de pagamentos.",
  ViewPilot: "Ver piloto",
  Run: "Executar",
  RunNamed: "Executar {0}",
  Running: "A executar…",
  Command: "Ver comando",
  Copy: "Copiar",
  Copied: "Copiado",
  CopyFailed: "Seleciona o texto e copia-o manualmente.",
  StudyDocuments: "Documentos da pesquisa",
  DocProtocol: "Protocolo",
  DocQueries: "Consultas por fonte",
  DocPilot: "Pesquisa piloto",
  DocExtraction: "Modelo de extração",
  OtherSources: "Scopus, Web of Science e RCAAP",
  OtherSourcesDescription: "Copia as consultas no documento e executa-as na respetiva fonte.",
  Loading: "A carregar…",
  LoadFailed: "Não foi possível carregar os dados.",
  Retry: "Tentar novamente",
  BackToQueries: "Voltar às consultas",
  NoRuns: "Ainda não há execuções novas.",
  NoRunsHelp: "As pesquisas que executares aqui ficam guardadas neste computador.",
  RunList: "Execuções recentes",
  RunDate: "Execução de {0}",
  RunComplete: "Concluída",
  RunIncomplete: "Incompleta",
  Counts: "{0} guardados de {1} indicados",
  Results: "Resultados",
  ResultFilter: "Filtrar por título, DOI ou identificador",
  NoResults: "Sem resultados para mostrar.",
  PilotIds: "O registo piloto conserva os identificadores OpenAlex pela ordem de relevância.",
  PilotResult: "Piloto · {0}",
  Download: "Descarregar JSON",
  Title: "Estudo ou identificador",
  Year: "Ano",
  Type: "Tipo",
  Page: "{0}–{1} de {2}",
  Previous: "Anterior",
  Next: "Seguinte",
  NoTitle: "Título indisponível",
  Unknown: "—",
  ArticleType: "Artigo",
  ConferencePaper: "Artigo de conferência",
  Preprint: "Preprint",
  BookChapter: "Capítulo de livro",
  Book: "Livro",
  Dissertation: "Tese ou dissertação",
  UnknownType: "Outro",
  Busy: "Já está a decorrer uma pesquisa. Aguarda que termine.",
  StorageIssue: "O painel não conseguiu aceder aos ficheiros locais.",
  RateLimited: "O OpenAlex atingiu o limite de pedidos. Tenta mais tarde ou usa uma chave de API.",
  Unauthorized: "O OpenAlex recusou o acesso. Confirma a chave de API do servidor, se estiver configurada.",
  Upstream: "Não foi possível obter todas as páginas do OpenAlex.",
  PagingLimit: "A consulta excedeu o limite de 10 000 registos para esta paginação.",
  IndexChanged: "Os totais indicados e guardados diferem. O índice pode ter mudado durante a consulta.",
  Cancelled: "A execução foi interrompida. As páginas recebidas ficaram guardadas.",
} as const;

export type TranslationKey = keyof typeof translations;

export function t(key: TranslationKey): string {
  return translations[key];
}

export function getTranslationWithParams(
  key: TranslationKey,
  translate: typeof t,
  ...args: (string | number)[]
): string {
  return translate(key).replace(/\{(\d+)\}/g, (placeholder, index: string) =>
    args[Number(index)]?.toString() ?? placeholder,
  );
}

export const queryNames = { A: "QueryA", B: "QueryB", R: "QueryR" } as const;
export const queryDescriptions = { A: "QueryDescriptionA", B: "QueryDescriptionB", R: "QueryDescriptionR" } as const;
export const documentNames = {
  protocolo: "DocProtocol",
  consultas: "DocQueries",
  piloto: "DocPilot",
  "modelo-extracao": "DocExtraction",
} as const;

export const number = new Intl.NumberFormat("pt-PT");
export const date = new Intl.DateTimeFormat("pt-PT", { dateStyle: "long", timeZone: "Europe/Lisbon" });
export const dateTime = new Intl.DateTimeFormat("pt-PT", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Lisbon",
});

export function issueLabel(issue: string): string {
  const labels: Record<string, TranslationKey> = {
    busy: "Busy",
    storage: "StorageIssue",
    rate_limited: "RateLimited",
    unauthorized: "Unauthorized",
    upstream: "Upstream",
    paging_limit: "PagingLimit",
    index_changed: "IndexChanged",
    cancelled: "Cancelled",
  };
  return t(labels[issue] ?? "LoadFailed");
}
