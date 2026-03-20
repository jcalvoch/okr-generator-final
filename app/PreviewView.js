"use client";

import Link from "next/link";
import CaseGlobalSection from "./CaseGlobalSection";
import OKRDashboard from "./OKRDashboard";
import ExecutiveSummaryBoard from "./ExecutiveSummaryBoard";
import { PIVOTE_NAMES } from "./okrDefaults";

export default function PreviewView({
  pivotes,
  caseContext,
  activeTabIndex,
  setActiveTabIndex,
  showBackToGenerator,
  styles,
}) {
  const list = Array.isArray(pivotes) ? pivotes : [];
  const executiveTabIndex = list.length;
  const safeTab = Math.min(Math.max(0, activeTabIndex), executiveTabIndex);
  const isExecutiveTab = safeTab === executiveTabIndex;
  const pivote = list[safeTab] ?? list[0];
  const showTabs = list.length >= 1;

  return (
    <div className={styles.wrapper}>
      <section className={styles.previewSection}>
        <CaseGlobalSection caseContext={caseContext} styles={styles} />

        {showTabs ? (
          <>
            <div className={styles.pivotTabs} role="tablist" aria-label="Pivotes y resumen ejecutivo">
              {list.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={safeTab === i}
                  className={`${styles.pivotTab} ${safeTab === i ? styles.pivotTabActive : ""}`}
                  onClick={() => setActiveTabIndex(i)}
                >
                  {p.previewPageTitle || PIVOTE_NAMES[i] || `Pivote ${i + 1}`}
                </button>
              ))}
              <button
                type="button"
                role="tab"
                aria-selected={isExecutiveTab}
                className={`${styles.pivotTab} ${styles.pivotTabExecutive} ${isExecutiveTab ? styles.pivotTabActive : ""}`}
                onClick={() => setActiveTabIndex(executiveTabIndex)}
              >
                Resumen ejecutivo
              </button>
            </div>
            <div className={styles.dashboardBlock}>
              {isExecutiveTab ? (
                <>
                  <h2 className={styles.previewPageTitle}>Resumen ejecutivo</h2>
                  <ExecutiveSummaryBoard pivotes={list} styles={styles} />
                </>
              ) : (
                <>
                  <h2 className={styles.previewPageTitle}>
                    {pivote.previewPageTitle || PIVOTE_NAMES[safeTab] || `Pivote ${safeTab + 1}`}
                  </h2>
                  <OKRDashboard
                    objective={pivote.objective}
                    period={pivote.period}
                    kr1={pivote.kr1}
                    kr2={pivote.kr2}
                    kr3={pivote.kr3}
                    kpis={pivote.kpis}
                    reasoning={pivote.reasoning}
                    pivotRelevance={pivote.pivotRelevance}
                  />
                </>
              )}
            </div>
          </>
        ) : (
          <div className={styles.dashboardBlock}>
            <h2 className={styles.previewPageTitle}>
              {pivote?.previewPageTitle || PIVOTE_NAMES[0] || "Vista previa del panel"}
            </h2>
            <OKRDashboard
              objective={pivote?.objective}
              period={pivote?.period}
              kr1={pivote?.kr1}
              kr2={pivote?.kr2}
              kr3={pivote?.kr3}
              kpis={pivote?.kpis}
              reasoning={pivote?.reasoning}
              pivotRelevance={pivote?.pivotRelevance}
            />
          </div>
        )}
        {showBackToGenerator && (
          <p className={styles.backToGeneratorWrap}>
            <Link href="/generador" className={styles.backToGeneratorLink}>
              Ir al generador
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}
