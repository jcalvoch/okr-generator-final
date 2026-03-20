export const PLACEHOLDER_STRATEGIC_OBJECTIVES =
  "[Placeholder] Objetivos estratégicos del caso (más amplios que los OKR por pivote). Sustituir según el trabajo.";

export const PLACEHOLDER_CASE_CONTEXT = {
  decisionMaker:
    "[Placeholder] Tomador/a de decisiones: ej. director/a de transformación digital o comité ejecutivo.",
  task: "[Placeholder] Tarea central del caso: ej. priorizar iniciativas y medir avance en la evolución digital.",
  environment:
    "[Placeholder] Entorno: ej. organización regulada, múltiples canales, presión por time-to-market y datos.",
  companyName: "[Placeholder] Nombre de la empresa",
  strategicObjectives: PLACEHOLDER_STRATEGIC_OBJECTIVES,
};

export const PLACEHOLDER_PIVOT_RELEVANCE =
  "[Placeholder] En este caso, esta dimensión del marco importa porque… (sustituir según el trabajo).";

export const PLACEHOLDER_KPI_SERVES =
  "[Placeholder] Indica qué objetivo o resultado clave atiende este indicador.";

/** Antepone [Placeholder] a textos de ejemplo que aún no lo tienen. */
function ph(s) {
  if (s == null || s === "") return s;
  const str = String(s);
  if (str.trimStart().startsWith("[Placeholder]")) return str;
  return `[Placeholder] ${str}`;
}

export const defaultPreviewTitle = "Objetivo de Innovación Centrada con el Cliente";
export const defaultObjective = "Integrar la co-creación con clientes como práctica estándar en todo el ciclo de vida de desarrollo de producto para el valor entregado";
export const defaultPeriod = "2025 | Enero - Diciembre";
export const defaultKR1 = {
  description: "Identificar y validar al menos 20 puntos de dolor que se traduzcan en requisitos de producto",
  actual: 14,
  meta: 20,
  inicio: 5,
};
export const defaultKR2 = {
  description: "Co-diseñar y probar prototipos con al menos 5 clientes por trimestre",
  actual: 4,
  meta: 5,
  inicio: 0,
};
export const defaultKR3 = {
  description: "Publicar al menos 2 casos de éxito de co-creación con clientes",
  actual: 1,
  meta: 2,
  inicio: 0,
};
export const PIVOTE_NAMES = [
  "Alineamiento Estratégico",
  "Cultura y Liderazgo Digital",
  "Innovación Centrada en el Cliente",
  "Agilidad",
  "Acceso y Uso de Datos",
  "Ecosistemas Colaborativos",
];

/** Tipos de mini-gráfico por KPI (Recharts + vista solo valor). */
export const KPI_CHART_TYPE_IDS = [
  "bars",
  "line",
  "area",
  "horizontal",
  "radial",
  "valueFocus",
];

export const KPI_CHART_TYPE_OPTIONS = [
  { id: "bars", label: "Barras verticales (serie por periodo)" },
  { id: "line", label: "Línea (tendencia temporal)" },
  { id: "area", label: "Área (evolución)" },
  { id: "horizontal", label: "Barras horizontales (comparación)" },
  { id: "radial", label: "Medidor semicircular (proporción / %)" },
  { id: "valueFocus", label: "Solo valor (KPI cualitativo, sin serie)" },
];

export function normalizeKpiChartType(raw, index) {
  const id = typeof raw === "string" ? raw.trim() : "";
  if (KPI_CHART_TYPE_IDS.includes(id)) return id;
  const i = Number.isFinite(index) ? index : 0;
  return KPI_CHART_TYPE_IDS[i % KPI_CHART_TYPE_IDS.length];
}

export const defaultKPIs = [
  {
    title: "Porcentaje de nuevas iniciativas que incluyen involucramiento del cliente",
    value: "60%",
    trend: "↑ +5% vs mes anterior",
    servesObjective: "[Placeholder] Apoya el seguimiento del avance hacia los resultados clave vinculados a co-creación.",
    chartType: "bars",
  },
  {
    title: "Tiempo promedio desde insight → requisito documentado",
    value: "35 días",
    trend: "↑ +12% vs mes anterior",
    servesObjective: "[Placeholder] Operacionaliza el KR2 al reflejar velocidad de cierre insight–requisito.",
    chartType: "line",
  },
  {
    title: "Net Promoter Score (NPS) en productos nuevos",
    value: "6.5/8",
    trend: "↑ +0.3 vs mes anterior",
    servesObjective: "[Placeholder] Indicador de resultado percibido alineado con el valor entregado al cliente.",
    chartType: "radial",
  },
];
export const defaultReasoning = `KR1: Durante la co-creación con el cliente es de vital importancia conocer cuáles son las partes en los procesos u operaciones de nuestros clientes donde podríamos aliviar esos problemas a través de productos. Estos puntos de dolor identificados tienen que ser accionables y relevantes para las capacidades de Huawei, por lo que es importante especificar que estos tienen que llevar a la creación de un requisito de producto.

KR2: Para una verdadera co-creación, el cliente no solamente requiere establecer puntos de dolor, sino que el cliente también necesita confirmar que el método para aliviar estos a través de un producto vaya a ser efectivo por lo que se mide la capacidad de obtener retroalimentación del cliente durante la fase de diseño y luego al momento de lanzar un prototipo.`;

const defaultKrEmpty = { description: "", actual: 0, meta: 0, inicio: 0 };

export const EXEC_OKR_SCOPE_IDS = ["objective", "kr1", "kr2", "kr3"];

export const EXEC_OKR_SCOPE_OPTIONS = [
  { id: "objective", label: "Objetivo OKR" },
  { id: "kr1", label: "Resultado clave 1" },
  { id: "kr2", label: "Resultado clave 2" },
  { id: "kr3", label: "Resultado clave 3" },
];

export const EXEC_PRIORITY_OPTIONS = [
  { id: "alta", label: "Alta" },
  { id: "media", label: "Media" },
  { id: "baja", label: "Baja" },
];

const EXEC_PRIORITY_IDS = ["alta", "media", "baja"];

function execExcerpt(text, maxLen) {
  if (text == null) return "";
  let t = String(text).replace(/\s+/g, " ").trim();
  if (!t) return "";
  if (t.length <= maxLen) return t;
  return `${t.slice(0, maxLen - 1).trimEnd()}…`;
}

/**
 * Tres recomendaciones placeholder derivadas del objetivo y de los KRs del pivote (texto real del caso).
 */
function executiveRecommendationsFromPivotPh(pivot) {
  const objFull = pivot?.objective ?? "";
  const k1Full = pivot?.kr1?.description ?? "";
  const k2Full = pivot?.kr2?.description ?? "";
  const k3Full = pivot?.kr3?.description ?? "";

  const title1 = execExcerpt(objFull, 8)
    ? `Decisión ejecutiva prioritaria: ${execExcerpt(objFull, 72)}`
    : "Decisión ejecutiva explícita para destrabar el siguiente tramo";
  const desc1 = execExcerpt(objFull, 8)
    ? `Alinear comité o sponsor con el foco del objetivo OKR: ${execExcerpt(objFull, 168)}`
    : "Qué debe acordar el comité o el sponsor (prioridad, presupuesto o alcance) para que el OKR avance sin ambigüedad.";

  const title2 = execExcerpt(k1Full, 8)
    ? `Impulso al KR1: ${execExcerpt(k1Full, 66)}`
    : "Acción focalizada en el primer resultado clave";
  const desc2 = execExcerpt(k1Full, 8)
    ? `Definir hitos, datos y responsables para cerrar la brecha del primer resultado clave: ${execExcerpt(k1Full, 150)}`
    : "Medición, proceso o capacidad concreta que alimente el avance medible del KR1 y los KPIs vinculados.";

  const useKr3 = execExcerpt(k3Full, 8);
  const title3 = useKr3
    ? `Plan de cierre en KR3: ${execExcerpt(k3Full, 60)}`
    : execExcerpt(k2Full, 8)
      ? `Seguimiento al KR2: ${execExcerpt(k2Full, 60)}`
      : "Mitigar riesgos o acelerar el siguiente resultado clave";
  const desc3 = useKr3
    ? `Acciones y controles alineados al tercer resultado clave: ${execExcerpt(k3Full, 152)}`
    : execExcerpt(k2Full, 8)
      ? `Mitigar riesgos y sostener la cadencia hacia la meta del KR2: ${execExcerpt(k2Full, 152)}`
      : "Iniciativa alineada al KR2 o KR3 con responsable sugerido.";

  const rows = [
    {
      okrScope: "objective",
      priority: "alta",
      title: ph(title1),
      description: ph(desc1),
      statusNote: "",
      isAchieved: false,
    },
    {
      okrScope: "kr1",
      priority: "media",
      title: ph(title2),
      description: ph(desc2),
      statusNote: "",
      isAchieved: false,
    },
    {
      okrScope: useKr3 ? "kr3" : "kr2",
      priority: "media",
      title: ph(title3),
      description: ph(desc3),
      statusNote: "",
      isAchieved: false,
    },
  ];
  return rows.map((r, i) => normalizeExecutiveRecommendation(r, i));
}

function defaultExecutiveRecommendationsFromTemplate() {
  return executiveRecommendationsFromPivotPh({
    objective: "",
    kr1: { description: "" },
    kr2: { description: "" },
    kr3: { description: "" },
  });
}

export function normalizeExecutiveRecommendation(r, index) {
  const i = Number.isFinite(index) ? index : 0;
  const p = typeof r?.priority === "string" ? r.priority.trim().toLowerCase() : "";
  const priority = EXEC_PRIORITY_IDS.includes(p) ? p : EXEC_PRIORITY_IDS[i % 3];
  const s = r?.okrScope;
  const okrScope = EXEC_OKR_SCOPE_IDS.includes(s) ? s : EXEC_OKR_SCOPE_IDS[i % 4];
  return {
    okrScope,
    priority,
    title: r?.title != null ? String(r.title) : "",
    description: r?.description != null ? String(r.description) : "",
    statusNote: r?.statusNote != null ? String(r.statusNote) : "",
    isAchieved: Boolean(r?.isAchieved),
  };
}

function padExecutiveRecommendations(list) {
  const template = defaultExecutiveRecommendationsFromTemplate();
  const src = Array.isArray(list) ? list : [];
  const normalized = src.map((r, idx) => normalizeExecutiveRecommendation(r, idx));
  while (normalized.length < 3) {
    normalized.push(
      normalizeExecutiveRecommendation(template[normalized.length] ?? {}, normalized.length),
    );
  }
  return normalized.slice(0, 6);
}

export function getDefaultPreviewData() {
  const objective = ph(defaultObjective);
  const period = ph(defaultPeriod);
  const kr1 = { ...defaultKR1, description: ph(defaultKR1.description) };
  const kr2 = { ...defaultKR2, description: ph(defaultKR2.description) };
  const kr3 = { ...defaultKR3, description: ph(defaultKR3.description) };
  return {
    previewPageTitle: ph(defaultPreviewTitle),
    objective,
    period,
    kr1,
    kr2,
    kr3,
    kpis: defaultKPIs.map((k, i) => ({
      ...k,
      chartType: normalizeKpiChartType(k.chartType, i),
      title: ph(k.title),
      value: ph(k.value),
      trend: ph(k.trend),
      servesObjective: ph(k.servesObjective),
    })),
    reasoning: ph(defaultReasoning),
    pivotRelevance: ph(PLACEHOLDER_PIVOT_RELEVANCE),
    executiveRecommendations: executiveRecommendationsFromPivotPh({ objective, kr1, kr2, kr3 }),
  };
}

function normalizeKpi(k, index) {
  return {
    title: k?.title ?? "",
    value: k?.value ?? "",
    trend: k?.trend ?? "",
    servesObjective: k?.servesObjective ?? "",
    chartType: normalizeKpiChartType(k?.chartType, index),
  };
}

function padKpisToThree(kpis) {
  const list = Array.isArray(kpis) ? kpis.map((k, i) => normalizeKpi(k, i)) : [];
  while (list.length < 3) {
    list.push(normalizeKpi({}, list.length));
  }
  return list.slice(0, 3);
}

/** Fusiona un pivote guardado con defaults y normaliza KPIs (3 entradas con servesObjective). */
export function normalizePivot(p) {
  const base = getDefaultPreviewData();
  const merged = { ...base, ...p };
  const raw = p && typeof p === "object" ? p : {};
  const pivotRelevance = Object.prototype.hasOwnProperty.call(raw, "pivotRelevance")
    ? merged.pivotRelevance
    : PLACEHOLDER_PIVOT_RELEVANCE;

  const { strategicObjectives: _legacySo, ...rest } = merged;

  const kr1n = { ...(merged.kr1 ?? defaultKrEmpty) };
  const kr2n = { ...(merged.kr2 ?? defaultKrEmpty) };
  const kr3n = { ...(merged.kr3 ?? defaultKrEmpty) };
  const er = merged.executiveRecommendations;
  const executiveRecommendations =
    !Array.isArray(er) || er.length === 0
      ? executiveRecommendationsFromPivotPh({
          objective: merged.objective ?? "",
          kr1: kr1n,
          kr2: kr2n,
          kr3: kr3n,
        })
      : padExecutiveRecommendations(er);

  return {
    ...rest,
    kr1: kr1n,
    kr2: kr2n,
    kr3: kr3n,
    kpis: padKpisToThree(merged.kpis),
    reasoning: merged.reasoning ?? "",
    pivotRelevance,
    executiveRecommendations,
  };
}

/**
 * @param {object | null | undefined} cc
 * @param {object[] | undefined} pivotes — opcional: migra strategicObjectives del primer pivote si faltaba en cc (datos viejos).
 */
export function normalizeCaseContext(cc, pivotes) {
  const d = PLACEHOLDER_CASE_CONTEXT;
  const base = !cc || typeof cc !== "object" ? {} : cc;
  let strategicObjectives = base.strategicObjectives ?? d.strategicObjectives;
  const soEmpty =
    strategicObjectives == null || (typeof strategicObjectives === "string" && strategicObjectives.trim() === "");
  if (soEmpty && pivotes?.length && pivotes[0]?.strategicObjectives) {
    strategicObjectives = pivotes[0].strategicObjectives;
  }
  if (strategicObjectives == null || (typeof strategicObjectives === "string" && strategicObjectives.trim() === "")) {
    strategicObjectives = d.strategicObjectives;
  }

  return {
    decisionMaker: base.decisionMaker ?? d.decisionMaker,
    task: base.task ?? d.task,
    environment: base.environment ?? d.environment,
    companyName: base.companyName ?? d.companyName,
    strategicObjectives,
  };
}

const defaultPeriodRAPS = "2025 | Enero - Diciembre";

const RAPS_PIVOTES = [
  {
    previewPageTitle: PIVOTE_NAMES[0],
    objective: "Alinear la estrategia digital de RAPS con el segmento DeliCo y la oferta myRAzept para priorizar objetivos de negocio y la coordinación TI–marketing–ventas",
    period: defaultPeriodRAPS,
    kr1: {
      description: "Aumentar el porcentaje de carniceros DeliCo que usan al menos una función de myRAzept del 8% al 15% para diciembre 2025",
      actual: 10,
      meta: 15,
      inicio: 8,
    },
    kr2: {
      description: "Reducir el tiempo promedio desde el lanzamiento de una función hasta su adopción por 100 clientes de 12 semanas a 8 semanas para fin de año",
      actual: 9,
      meta: 8,
      inicio: 12,
    },
    kr3: {
      description: "Alcanzar que el 100% de las recetas DeliCo en ERP tengan etiquetado automático disponible en myRAzept para diciembre 2025",
      actual: 85,
      meta: 100,
      inicio: 60,
    },
    kpis: [
      { title: "Porcentaje de carniceros DeliCo con al menos una función de myRAzept en uso", value: "10%", trend: "↑ +2% vs trimestre anterior" },
      { title: "Satisfacción (NPS) de clientes con la alineación oferta–necesidades", value: "6.8/10", trend: "↑ +0.4 vs mes anterior" },
      { title: "Cobertura de recetas con etiquetado automático disponible", value: "85%", trend: "↑ +5% vs mes anterior" },
    ],
    reasoning: "El alineamiento entre la estrategia digital de RAPS, el segmento DeliCo y la oferta myRAzept permite priorizar funciones (etiquetado, recetas, pedidos) y coordinar TI, marketing y ventas. Los KRs miden adopción (leading), tiempo hasta valor (outcome) y cobertura de valor (cumplimiento normativo).",
  },
  {
    previewPageTitle: PIVOTE_NAMES[1],
    objective: "Impulsar la adopción interna y el liderazgo digital en RAPS: apoyo del CEO, formación de ventas y servicio al cliente, rol de especialista digital y colaboración entre departamentos",
    period: defaultPeriodRAPS,
    kr1: {
      description: "Alcanzar que el 100% de la fuerza de ventas haya completado la capacitación en myRAzept para diciembre 2025",
      actual: 85,
      meta: 100,
      inicio: 30,
    },
    kr2: {
      description: "Aumentar el NPS interno sobre iniciativas digitales de 5.5 a 7.0 para diciembre 2025",
      actual: 6.2,
      meta: 7,
      inicio: 5.5,
    },
    kr3: {
      description: "Reducir el tiempo desde solicitud de soporte digital hasta primera respuesta a 4 horas para fin de año",
      actual: 5,
      meta: 4,
      inicio: 24,
    },
    kpis: [
      { title: "Porcentaje de fuerza de ventas capacitada en myRAzept", value: "85%", trend: "↑ +10% vs trimestre anterior" },
      { title: "NPS interno sobre iniciativas digitales", value: "6.2/10", trend: "↑ +0.5 vs mes anterior" },
      { title: "Tiempo promedio hasta primera respuesta (soporte digital)", value: "5 h", trend: "↓ -2 h vs mes anterior" },
    ],
    reasoning: "La cultura y el liderazgo digital en RAPS se reflejan en el apoyo explícito del CEO, la formación de ventas y servicio al cliente para promover myRAzept, el rol de asesor especialista digital y la colaboración entre TI, marketing y otros departamentos. Los KRs miden cobertura de formación (leading), clima interno (outcome) y calidad de soporte (outcome).",
  },
  {
    previewPageTitle: PIVOTE_NAMES[2],
    objective: "Ampliar la propuesta de valor para carniceros con myRAzept (etiquetado, recetas, pedidos) y diferenciar a RAPS frente a competidores en el comercio de carnicería",
    period: defaultPeriodRAPS,
    kr1: {
      description: "Aumentar los usuarios activos mensuales de myRAzept de 400 a 1.150 para diciembre 2025",
      actual: 820,
      meta: 1150,
      inicio: 400,
    },
    kr2: {
      description: "Aumentar el NPS de carniceros usuarios de la app de 6.0 a 7.5 para fin de año",
      actual: 6.8,
      meta: 7.5,
      inicio: 6,
    },
    kr3: {
      description: "Aumentar el porcentaje de pedidos DeliCo realizados por myRAzept del 0% al 15% para diciembre 2025",
      actual: 9,
      meta: 15,
      inicio: 0,
    },
    kpis: [
      { title: "Usuarios activos mensuales en myRAzept", value: "820", trend: "↑ +120 vs mes anterior" },
      { title: "Net Promoter Score (NPS) de carniceros usuarios de la app", value: "6.8/10", trend: "↑ +0.3 vs trimestre anterior" },
      { title: "Porcentaje de pedidos DeliCo realizados por myRAzept", value: "9%", trend: "↑ +2% vs mes anterior" },
    ],
    reasoning: "La innovación centrada en el cliente se traduce en valor concreto para carniceros: etiquetado normativo, gestión de recetas y pedidos digitales. Los KRs reflejan adopción (usuarios activos, dato del caso), satisfacción (NPS) y uso del canal digital (leading frente a ingresos). RAPS se posiciona como proveedor de soluciones digitales en una industria tradicionalmente no digital.",
  },
];

const defaultPeriodDB = "2025 | Enero - Diciembre";

const DB_VERTRIEB_PIVOTES = [
  {
    previewPageTitle: PIVOTE_NAMES[0],
    objective: "Alinear la estrategia digital con la experiencia omni-channel: una única función TI, priorización conjunta y gestión de la experiencia del cliente en todos los canales de venta",
    period: defaultPeriodDB,
    kr1: {
      description: "Pasar de 40% a 100% de iniciativas canal-spanning con priorización acordada en la unidad omni-channel, de modo que ninguna iniciativa cross-canal quede sin alineación para diciembre 2025",
      actual: 75,
      meta: 100,
      inicio: 40,
    },
    kr2: {
      description: "Reducir el tiempo desde requisito de negocio hasta asignación a un equipo TI de 6 semanas a 3 semanas para fin de año",
      actual: 4,
      meta: 3,
      inicio: 6,
    },
    kr3: {
      description: "Lograr que la estrategia de digitalización corporativa incorpore explícitamente 3 temas core TI (arquitectura, portfolio, sistemas legacy) con criterios de decisión acordados para diciembre 2025",
      actual: 2,
      meta: 3,
      inicio: 0,
    },
    kpis: [
      { title: "Porcentaje de iniciativas con priorización omni-channel acordada", value: "75%", trend: "↑ +15% vs trimestre anterior" },
      { title: "Tiempo promedio requisito → asignación TI", value: "4 sem", trend: "↓ -2 sem vs mes anterior" },
      { title: "Temas TI integrados en estrategia de digitalización", value: "2/3", trend: "↑ en progreso" },
    ],
    reasoning: "DB Vertrieb reintegró TI online y tradicional en una sola división digital para permitir una estrategia omni-channel. La alineación estratégica requiere una única función TI, gestión omni-channel y que la estrategia TI forme parte de la estrategia de digitalización. Por eso el KR1 asegura que todas las iniciativas que cruzan canales tengan una priorización acordada en un solo lugar, evitando que cada canal tire por su lado. El KR2 reduce el tiempo desde que negocio pide algo hasta que TI asume el compromiso: así se evitan cuellos de botella y se gana agilidad. El KR3 hace que temas TI clave (arquitectura, portfolio, sistemas legacy) estén explícitos en la estrategia de digitalización con criterios de decisión, para que el comité y el negocio los prioricen junto con el resto y no queden en un cajón aparte.",
  },
  {
    previewPageTitle: PIVOTE_NAMES[1],
    objective: "Que la división digital lidere la transformación con cohesión de equipos, liderazgo visible y gobierno que decide y ejecuta",
    period: defaultPeriodDB,
    kr1: {
      description: "Lograr una base común en la división: pasar de 45% a 100% de empleados con formación obligatoria en métodos ágiles y colaboración completada para diciembre 2025",
      actual: 82,
      meta: 100,
      inicio: 45,
    },
    kr2: {
      description: "Aumentar el NPS interno sobre la transformación digital de 5.8 a 7.0 para fin de año",
      actual: 6.3,
      meta: 7,
      inicio: 5.8,
    },
    kr3: {
      description: "Reducir la incertidumbre sobre la transformación: que el governance board haya cerrado al menos 4 temas críticos con decisiones documentadas y medidas de seguimiento para diciembre 2025",
      actual: 2,
      meta: 4,
      inicio: 0,
    },
    kpis: [
      { title: "Porcentaje de empleados con formación obligatoria completada", value: "82%", trend: "↑ +12% vs trimestre anterior" },
      { title: "Participación en camps de cohesión (empleados que asistieron al menos a uno)", value: "68%", trend: "↑ +8% vs trimestre anterior" },
      { title: "Temas cerrados por governance board con decisiones documentadas", value: "2", trend: "↑ en curso" },
    ],
    reasoning: "El objetivo define qué éxito significa (cohesión, liderazgo visible, gobierno efectivo). DB Vertrieb usa formación obligatoria, conductor de transformación y governance board como medios. Por eso el KR1 busca que toda la división tenga la misma base: que el 100% complete la formación en ágil y colaboración, para que nadie quede fuera del lenguaje común. El KR2 refleja si la gente realmente se sube al cambio: un NPS interno que sube de 5.8 a 7.0 indica más compromiso y menos resistencia. El KR3 asegura que el governance board no solo se reúna, sino que cierre temas: al menos 4 temas críticos con decisiones documentadas y seguimiento, para que la incertidumbre baje y la gente sepa qué se decidió y qué viene.",
  },
  {
    previewPageTitle: PIVOTE_NAMES[2],
    objective: "Impulsar la innovación centrada en el cliente mediante los innovation labs, design thinking y prototipado con negocio para una experiencia de cliente excelente en todos los canales",
    period: defaultPeriodDB,
    kr1: {
      description: "Lograr que los innovation labs hayan generado con unidades de negocio tradicionales al menos 12 ideas o prototipos en cartera (validados para siguiente fase) para diciembre 2025",
      actual: 7,
      meta: 12,
      inicio: 0,
    },
    kr2: {
      description: "Aumentar el porcentaje de prototipos aceptados por negocio que pasan a prueba de viabilidad TI de 50% a 80% para fin de año",
      actual: 65,
      meta: 80,
      inicio: 50,
    },
    kr3: {
      description: "Aumentar el NPS de experiencia de cliente omni-channel de 5.5 a 7.0 para diciembre 2025",
      actual: 6.4,
      meta: 7,
      inicio: 5.5,
    },
    kpis: [
      { title: "Ideas o prototipos en cartera generados con unidades tradicionales", value: "7", trend: "↑ +2 vs trimestre anterior" },
      { title: "Prototipos aceptados que pasan a viabilidad TI", value: "65%", trend: "↑ +8% vs mes anterior" },
      { title: "NPS experiencia omni-channel", value: "6.4/10", trend: "↑ +0.3 vs mes anterior" },
    ],
    reasoning: "DB Vertrieb instaló innovation labs como competencia, exploración y espacio creativo; colaboran con desarrollo de producto y canales tradicionales. El KR1 exige resultado concreto con negocio: al menos 12 ideas o prototipos en cartera validados para siguiente fase, no solo contar talleres. El KR2 mide que lo que negocio acepta llegue a TI: subir de 50% a 80% el porcentaje de prototipos aceptados que pasan a prueba de viabilidad, para que no se queden en el aire. El KR3 traduce todo en experiencia de cliente: subir el NPS omni-channel de 5.5 a 7.0, que es lo que el cliente percibe al final en todos los canales.",
  },
  {
    previewPageTitle: PIVOTE_NAMES[3],
    objective: "Escalar la agilidad en la función TI (SAFe, Scrum, DevOps) para reducir time-to-market y soportar una experiencia omni-channel excelente",
    period: defaultPeriodDB,
    kr1: {
      description: "Pasar de 15% a 60% de equipos SAFe con al menos un referente o coach con experiencia del antiguo TI online, de modo que su conocimiento semi-ágil acelere la adopción de SAFe para diciembre 2025",
      actual: 42,
      meta: 60,
      inicio: 15,
    },
    kr2: {
      description: "Aumentar el porcentaje de equipos con releases al menos mensuales (Scrum/SAFe) del 35% al 70% para fin de año",
      actual: 52,
      meta: 70,
      inicio: 35,
    },
    kr3: {
      description: "Reducir el tiempo medio desde idea de campaña o feature hasta producción de 20 semanas a 12 semanas para diciembre 2025",
      actual: 16,
      meta: 12,
      inicio: 20,
    },
    kpis: [
      { title: "Equipos con releases al menos mensuales", value: "52%", trend: "↑ +6% vs trimestre anterior" },
      { title: "Frecuencia de despliegues a producción (promedio por equipo/mes)", value: "2.4", trend: "↑ +0.3 vs mes anterior" },
      { title: "NPS interno sobre adopción de SAFe/ágil", value: "6.0/10", trend: "↑ +0.2 vs mes anterior" },
    ],
    reasoning: "El antiguo TI online de DB Vertrieb ya trabajaba con prácticas semi-ágiles (equipos estables, product owners, releases casi semanales). Tras la reintegración ya no hay dos TIs; el reto es escalar esa agilidad con SAFe, Scrum y DevOps. Por eso el KR1 usa a ese ex-TI online: que el 60% de los equipos SAFe tengan al menos un referente o coach con esa experiencia, para que su conocimiento acelere la adopción en el resto. El KR2 mide que más equipos trabajen en ciclos ágiles de verdad: pasar de 35% a 70% de equipos con releases al menos mensuales. El KR3 es el resultado que el negocio siente: reducir el tiempo desde una idea de campaña o feature hasta producción de 20 a 12 semanas, en línea con la meta del CIO de ser 'five times faster'.",
  },
];

/** Los 4 casos DB + 2 pivotes del mismo relato (PIVOTE_NAMES[4] y [5]). Así getDefaultPivotes(6) no repite la plantilla genérica Huawei. */
const DB_VERTRIEB_SIX_PIVOTES = [
  ...DB_VERTRIEB_PIVOTES,
  {
    previewPageTitle: PIVOTE_NAMES[4],
    objective:
      "Gobernar y explotar datos como activo compartido: calidad, acceso controlado y uso analítico al servicio de la experiencia omni-channel y la decisión en negocio",
    period: defaultPeriodDB,
    kr1: {
      description:
        "Pasar de 12 a 40 dominios de datos críticos con dueño de datos, catálogo y políticas de acceso publicadas en el data governance hub para diciembre 2025",
      actual: 22,
      meta: 40,
      inicio: 12,
    },
    kr2: {
      description:
        "Reducir el tiempo medio desde solicitud de datos analíticos por negocio hasta entrega o self-service habilitado de 18 días a 7 días para fin de año",
      actual: 11,
      meta: 7,
      inicio: 18,
    },
    kr3: {
      description:
        "Alcanzar que el 90% de iniciativas canal-spanning tengan indicadores alimentados desde fuentes gobernadas (linaje documentado) para diciembre 2025",
      actual: 58,
      meta: 90,
      inicio: 30,
    },
    kpis: [
      { title: "Dominios con gobierno publicado (catálogo + dueño)", value: "22", trend: "↑ +4 vs trimestre anterior" },
      { title: "Tiempo medio solicitud datos → self-service o entrega", value: "11 días", trend: "↓ -3 días vs mes anterior" },
      { title: "Iniciativas con KPIs desde fuentes gobernadas", value: "58%", trend: "↑ +9% vs trimestre anterior" },
    ],
    reasoning:
      "Sin datos confiables y accesibles, omni-channel y priorización conjunta se frenan. El KR1 formaliza gobierno donde antes había silos: dueños, catálogo y acceso explícito. El KR2 ataca la fricción operativa que percibe negocio al pedir analítica. El KR3 conecta datos con la misma narrativa de iniciativas cross-canal del pivote de alineamiento: lo que se mide en cliente debe venir de fuentes acordadas, no de hojas paralelas.",
  },
  {
    previewPageTitle: PIVOTE_NAMES[5],
    objective:
      "Orquestar un ecosistema de partners y APIs que acelere capacidades digitales (pagos, identidad, contenido) sin fragmentar la experiencia ni la arquitectura",
    period: defaultPeriodDB,
    kr1: {
      description:
        "Integrar al menos 8 servicios relevantes del ecosistema (fintechs, CRM, contenido) vía API management con contratos y monitoreo unificado para diciembre 2025",
      actual: 4,
      meta: 8,
      inicio: 1,
    },
    kr2: {
      description:
        "Reducir incidentes críticos atribuibles a integraciones externas de 14 a 6 por trimestre para fin de año mediante runbooks y SLAs con partners",
      actual: 9,
      meta: 6,
      inicio: 14,
    },
    kr3: {
      description:
        "Lograr que el 100% de nuevas integraciones externas pasen por el comité de arquitectura de ecosistema con evaluación de riesgo y dependencias para diciembre 2025",
      actual: 72,
      meta: 100,
      inicio: 40,
    },
    kpis: [
      { title: "Servicios de ecosistema integrados con contrato y monitoreo", value: "4", trend: "↑ +1 vs trimestre anterior" },
      { title: "Incidentes críticos por integraciones externas (trimestre)", value: "9", trend: "↓ en curso" },
      { title: "Nuevas integraciones revisadas por comité de arquitectura", value: "72%", trend: "↑ +11% vs trimestre anterior" },
    ],
    reasoning:
      "El ecosistema amplía capacidades más rápido que construir todo in-house, pero introduce dependencias y riesgo operativo. El KR1 mide adopción controlada (APIs gobernadas), no solo ‘conectar algo’. El KR2 refleja estabilidad percibida por negocio y cliente. El KR3 evita que cada unidad cierre acuerdos técnicos fuera de arquitectura y seguridad, alineado con alineamiento estratégico y agilidad de entrega.",
  },
];

function shallowClonePivot(p) {
  return {
    ...p,
    // previewPageTitle suele ser el nombre fijo del pivote (PIVOTE_NAMES); no es texto de ejemplo.
    objective: ph(p.objective),
    period: ph(p.period),
    kr1: { ...p.kr1, description: ph(p.kr1.description) },
    kr2: { ...p.kr2, description: ph(p.kr2.description) },
    kr3: { ...p.kr3, description: ph(p.kr3.description) },
    kpis: p.kpis.map((k) => ({
      ...k,
      title: ph(k.title),
      value: ph(k.value),
      trend: ph(k.trend),
      ...(Object.prototype.hasOwnProperty.call(k, "servesObjective")
        ? { servesObjective: ph(k.servesObjective) }
        : {}),
    })),
    reasoning: ph(p.reasoning),
    ...((Array.isArray(p.executiveRecommendations)
      ? {
          executiveRecommendations: p.executiveRecommendations.map((r, i) => {
            const n = normalizeExecutiveRecommendation(r, i);
            return {
              ...n,
              title: ph(n.title),
              description: ph(n.description),
              statusNote: n.statusNote ? ph(n.statusNote) : "",
            };
          }),
        }
      : {
          executiveRecommendations: executiveRecommendationsFromPivotPh({
            objective: ph(p.objective),
            kr1: { ...p.kr1, description: ph(p.kr1.description) },
            kr2: { ...p.kr2, description: ph(p.kr2.description) },
            kr3: { ...p.kr3, description: ph(p.kr3.description) },
          }),
        })),
  };
}
export function getDefaultPivotes(count) {
  if (count === 3) {
    return RAPS_PIVOTES.map((p) => shallowClonePivot(p));
  }
  if (count === 4) {
    return DB_VERTRIEB_PIVOTES.map((p) => shallowClonePivot(p));
  }
  if (count >= 1 && count <= 6) {
    return DB_VERTRIEB_SIX_PIVOTES.slice(0, count).map((p) => shallowClonePivot(p));
  }
  return DB_VERTRIEB_SIX_PIVOTES.map((p) => shallowClonePivot(p));
}
