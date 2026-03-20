"use client";

import { useId } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

/** Colores desde tokens globales (ver app/globals.css). */
const PRIMARY = "var(--kpi-chart-primary)";
const ACCENT = "var(--kpi-chart-accent)";
const TICK = "var(--kpi-chart-tick)";
const TRACK = "var(--kpi-chart-track)";

function monthSeries(seed) {
  const labels = ["E", "F", "M", "A", "M", "J"];
  return labels.map((name, i) => ({
    name,
    value: 28 + ((seed * 19 + i * 31) % 52),
  }));
}

function rankSeries(seed) {
  return ["A", "B", "C", "D"].map((name, i) => ({
    name,
    value: 18 + ((seed + i * 17) % 58),
  }));
}

/**
 * Mini visualización por KPI: barras, línea, área, horizontal, medidor, o resaltado solo valor.
 * Las series son ilustrativas salvo `valueFocus`, que usa el texto del KPI.
 */
export default function KpiChart({ chartType, seed = 0, styles, value = "", trend = "" }) {
  const gid = useId().replace(/:/g, "");
  const type = chartType || "bars";
  const data = monthSeries(seed);
  const hData = rankSeries(seed);
  const pct = Math.min(92, 28 + (seed % 58));
  const displayValue = (value != null && String(value).trim() !== "" ? String(value).trim() : "—");
  const trendLine = (trend != null ? String(trend).trim() : "");

  const wrap = (node) => (
    <div className={styles.kpiChartWrap}>
      <ResponsiveContainer width="100%" height="100%">
        {node}
      </ResponsiveContainer>
    </div>
  );

  const tip = {
    contentStyle: {
      fontSize: 12,
      borderRadius: 8,
      border: "1px solid var(--color-border)",
      color: "var(--color-text)",
    },
  };

  const axisTick = { fontSize: 9, fill: TICK };

  if (type === "valueFocus") {
    return (
      <div className={`${styles.kpiChartWrap} ${styles.kpiValueFocusWrap}`}>
        <div className={styles.kpiValueFocusInner}>
          <span className={styles.kpiValueFocusBig} title={displayValue}>
            {displayValue}
          </span>
          {trendLine ? (
            <span className={styles.kpiValueFocusTrend}>{trendLine}</span>
          ) : (
            <span className={styles.kpiValueFocusHint}>Sin serie temporal — indicador cualitativo o puntual</span>
          )}
        </div>
      </div>
    );
  }

  if (type === "bars") {
    return wrap(
      <BarChart data={data} margin={{ top: 8, right: 8, left: -28, bottom: 2 }}>
        <XAxis dataKey="name" tick={axisTick} axisLine={false} tickLine={false} />
        <YAxis hide />
        <Tooltip {...tip} />
        <Bar dataKey="value" radius={[6, 6, 0, 0]} fill={PRIMARY} maxBarSize={28} />
      </BarChart>,
    );
  }

  if (type === "line") {
    return wrap(
      <LineChart data={data} margin={{ top: 10, right: 10, left: -30, bottom: 2 }}>
        <XAxis dataKey="name" tick={axisTick} axisLine={false} tickLine={false} />
        <YAxis hide />
        <Tooltip {...tip} />
        <Line
          type="monotone"
          dataKey="value"
          stroke={ACCENT}
          strokeWidth={2.5}
          dot={{ r: 3.5, fill: PRIMARY, strokeWidth: 0 }}
          activeDot={{ r: 5 }}
        />
      </LineChart>,
    );
  }

  if (type === "area") {
    const gradId = `kpiArea-${gid}`;
    return wrap(
      <AreaChart data={data} margin={{ top: 8, right: 10, left: -30, bottom: 2 }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PRIMARY} stopOpacity={0.4} />
            <stop offset="100%" stopColor={PRIMARY} stopOpacity={0.04} />
          </linearGradient>
        </defs>
        <XAxis dataKey="name" tick={axisTick} axisLine={false} tickLine={false} />
        <YAxis hide />
        <Tooltip {...tip} />
        <Area type="monotone" dataKey="value" stroke={PRIMARY} strokeWidth={2} fill={`url(#${gradId})`} />
      </AreaChart>,
    );
  }

  if (type === "horizontal") {
    return wrap(
      <BarChart layout="vertical" data={hData} margin={{ top: 6, right: 12, left: 2, bottom: 2 }}>
        <XAxis type="number" hide domain={[0, "dataMax"]} />
        <YAxis
          type="category"
          dataKey="name"
          width={22}
          tick={axisTick}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip {...tip} />
        <Bar dataKey="value" radius={[0, 6, 6, 0]} fill={ACCENT} maxBarSize={16} />
      </BarChart>,
    );
  }

  if (type === "radial") {
    const pieData = [
      { name: "avance", value: pct, fill: PRIMARY },
      { name: "resto", value: 100 - pct, fill: TRACK },
    ];
    return wrap(
      <PieChart margin={{ top: 4, bottom: 0, left: 4, right: 4 }}>
        <Tooltip {...tip} formatter={(v) => [`${v}`, ""]} />
        <Pie
          data={pieData}
          cx="50%"
          cy="82%"
          startAngle={180}
          endAngle={0}
          innerRadius="48%"
          outerRadius="88%"
          paddingAngle={1}
          dataKey="value"
          stroke="none"
        >
          {pieData.map((entry, i) => (
            <Cell key={i} fill={entry.fill} />
          ))}
        </Pie>
      </PieChart>,
    );
  }

  return wrap(
    <BarChart data={data} margin={{ top: 8, right: 8, left: -28, bottom: 2 }}>
      <XAxis dataKey="name" tick={axisTick} axisLine={false} tickLine={false} />
      <YAxis hide />
      <Tooltip {...tip} />
      <Bar dataKey="value" radius={[6, 6, 0, 0]} fill={PRIMARY} maxBarSize={28} />
    </BarChart>,
  );
}
