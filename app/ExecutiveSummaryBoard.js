"use client";

import { PIVOTE_NAMES } from "./okrDefaults";

/** Tema visual por columna (borde superior + fondo suave), 6 pivotes. */
export const PIVOT_EXEC_THEMES = [
  { accent: "#dc2626", bg: "rgba(220, 38, 38, 0.07)", emoji: "🎯" },
  { accent: "#7c3aed", bg: "rgba(124, 58, 237, 0.08)", emoji: "🧭" },
  { accent: "#059669", bg: "rgba(5, 150, 105, 0.08)", emoji: "💡" },
  { accent: "#1d4ed8", bg: "rgba(29, 78, 216, 0.08)", emoji: "⚡" },
  { accent: "#d97706", bg: "rgba(217, 119, 6, 0.09)", emoji: "📊" },
  { accent: "#0891b2", bg: "rgba(8, 145, 178, 0.08)", emoji: "🔗" },
];

const OKR_BADGE_LABEL = {
  objective: "Objetivo",
  kr1: "KR1",
  kr2: "KR2",
  kr3: "KR3",
};

function PriorityBadge({ priority, styles }) {
  const p = (priority || "media").toLowerCase();
  const cls =
    p === "alta"
      ? styles.execRecPrioAlta
      : p === "baja"
        ? styles.execRecPrioBaja
        : styles.execRecPrioMedia;
  const label = p === "alta" ? "Alta" : p === "baja" ? "Baja" : "Media";
  return <span className={`${styles.execRecBadge} ${cls}`}>{label}</span>;
}

/**
 * Tablero horizontal: una columna por pivote con tarjetas de recomendación (prioridad, vínculo OKR, texto).
 */
export default function ExecutiveSummaryBoard({ pivotes = [], styles }) {
  const list = Array.isArray(pivotes) ? pivotes : [];

  return (
    <div className={styles.execSummaryBoard}>
      <p className={styles.execSummaryIntro}>
        Síntesis de acciones priorizadas por pivote, alineadas al objetivo y a los resultados clave del OKR.
      </p>
      <div className={styles.execSummaryScroll}>
        <div className={styles.execSummaryColumns}>
          {list.map((pivot, pi) => {
            const theme = PIVOT_EXEC_THEMES[pi % PIVOT_EXEC_THEMES.length];
            const title = pivot.previewPageTitle || PIVOTE_NAMES[pi] || `Pivote ${pi + 1}`;
            const recs = Array.isArray(pivot.executiveRecommendations)
              ? pivot.executiveRecommendations
              : [];

            return (
              <section
                key={pi}
                className={styles.execSummaryColumn}
                style={{
                  borderTopColor: theme.accent,
                  background: theme.bg,
                }}
              >
                <header className={styles.execSummaryColumnHeader}>
                  <span className={styles.execSummaryEmoji} aria-hidden>
                    {theme.emoji}
                  </span>
                  <div className={styles.execSummaryColumnTitles}>
                    <span className={styles.execSummaryPnum}>P{pi + 1}</span>
                    <span className={styles.execSummaryPname}>{title}</span>
                  </div>
                </header>
                <div className={styles.execSummaryCards}>
                  {recs.length === 0 ? (
                    <div className={styles.execRecCard}>
                      <p className={styles.execRecEmpty}>Sin recomendaciones aún. Complétalas en el generador.</p>
                    </div>
                  ) : (
                    recs.map((rec, ri) => {
                      const scope = OKR_BADGE_LABEL[rec.okrScope] || "OKR";
                      const hasStatus =
                        Boolean(rec.isAchieved) ||
                        (rec.statusNote != null && String(rec.statusNote).trim() !== "");
                      return (
                        <article key={ri} className={styles.execRecCard}>
                          <div className={styles.execRecCardTop}>
                            <PriorityBadge priority={rec.priority} styles={styles} />
                            <span className={styles.execRecOkrTag}>{scope}</span>
                          </div>
                          <h3 className={styles.execRecTitle}>
                            {rec.title?.trim() ? rec.title : "—"}
                          </h3>
                          <p className={styles.execRecDesc}>
                            {rec.description?.trim() ? rec.description : "—"}
                          </p>
                          {hasStatus && (
                            <p className={styles.execRecStatus}>
                              {rec.isAchieved ? "✓ " : ""}
                              {rec.statusNote?.trim() ||
                                (rec.isAchieved ? "Logrado" : "")}
                            </p>
                          )}
                        </article>
                      );
                    })
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
