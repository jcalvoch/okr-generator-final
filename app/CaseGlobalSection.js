"use client";

import { normalizeCaseContext } from "./okrDefaults";

/** Título del dashboard + ambiente del problema + objetivos del caso (nivel global, encima de los pivotes). */
export default function CaseGlobalSection({ caseContext, styles }) {
  const cc = normalizeCaseContext(caseContext);

  return (
    <>
      <header className={styles.dashboardHero}>
        <h1 className={styles.dashboardHeroTitle}>
          <span className={styles.dashboardHeroLine1}>
            <span className={styles.dashboardHeroMain}>Dashboard de evolución </span>
            <span className={styles.dashboardHeroAccent}>digital</span>
          </span>
          <span className={styles.dashboardHeroCompanyLine}>{cc.companyName?.trim() || "—"}</span>
        </h1>
      </header>

      <div className={styles.caseGlobalStack}>
        <div className={styles.cardCaseContext}>
          <div className={styles.cardLabel}>Ambiente del problema</div>
          <dl className={styles.caseContextGrid}>
            <div>
              <dt className={styles.caseContextTerm}>Tomador/a de decisiones</dt>
              <dd className={styles.caseContextDef}>{cc.decisionMaker || "—"}</dd>
            </div>
            <div>
              <dt className={styles.caseContextTerm}>Tarea</dt>
              <dd className={styles.caseContextDef}>{cc.task || "—"}</dd>
            </div>
            <div>
              <dt className={styles.caseContextTerm}>Entorno</dt>
              <dd className={styles.caseContextDef}>{cc.environment || "—"}</dd>
            </div>
          </dl>
        </div>

        <div className={styles.cardStrategicObjectives}>
          <div className={styles.cardLabel}>Objetivos del caso (estratégicos)</div>
          <p className={styles.strategicObjectivesText}>{cc.strategicObjectives || "—"}</p>
        </div>
      </div>
    </>
  );
}
