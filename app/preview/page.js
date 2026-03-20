"use client";

import { useState, useEffect } from "react";
import styles from "../page.module.css";
import PreviewView from "../PreviewView";
import {
  getDefaultPivotes,
  normalizePivot,
  normalizeCaseContext,
} from "../okrDefaults";

const STORAGE_KEY = "okr-preview-data";

export default function PreviewPage() {
  const [pivotes, setPivotes] = useState(() => getDefaultPivotes(6).map(normalizePivot));
  const [caseContext, setCaseContext] = useState(() => normalizeCaseContext(undefined));
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      const list = data.pivotes && Array.isArray(data.pivotes)
        ? data.pivotes.map(normalizePivot)
        : [normalizePivot(data)];
      setPivotes(list);
      setCaseContext(normalizeCaseContext(data.caseContext, list));
    } catch (_) {
      setPivotes(getDefaultPivotes(6).map(normalizePivot));
      setCaseContext(normalizeCaseContext(undefined));
    }
  }, []);

  return (
    <PreviewView
      pivotes={pivotes}
      caseContext={caseContext}
      activeTabIndex={activeTabIndex}
      setActiveTabIndex={setActiveTabIndex}
      showBackToGenerator={true}
      styles={styles}
    />
  );
}
