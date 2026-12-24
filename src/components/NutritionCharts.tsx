import React, { useState } from 'react';
import { getTranslations } from '../i18n/translations';
import type { Horizon, HorizonSeriesPoint, LanguageCode, WeightLog } from '../types/nutrition';

export function CalorieBalanceRing({
  consumed,
  burned,
  target,
  language = 'id',
}: {
  consumed: number;
  burned: number;
  target: number;
  language?: LanguageCode;
}) {
  const t = getTranslations(language);
  const safeTarget = Math.max(1, target);
  const net = Math.max(0, consumed - burned);
  const remaining = target - net;
  const pct = Math.min(100, Math.round((net / safeTarget) * 100));
  const isOver = remaining < 0;

  // Semi-circular rounded arc geometry matching the Avera brand mockup
  const radius = 72;
  const cx = 96;
  const cy = 92;
  const arcLength = Math.PI * radius;
  const strokeDashoffset = arcLength - (pct / 100) * arcLength;
  const arcPath = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative w-52 h-32 shrink-0 flex items-end justify-center">
        <svg viewBox="0 0 192 110" className="w-52 h-30 overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="averaArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A8F5B8" />
              <stop offset="48%" stopColor="#7A9D82" />
              <stop offset="100%" stopColor="#2D4B37" />
            </linearGradient>
          </defs>
          <path
            d={arcPath}
            fill="none"
            stroke="#E7EFE9"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d={arcPath}
            fill="none"
            stroke={isOver ? '#E88D72' : 'url(#averaArcGrad)'}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-2 flex flex-col items-center justify-end text-center">
          <span
            className={`text-2xl font-bold font-mono tabular-nums leading-none ${
              isOver ? 'text-avera-coral-dark' : 'text-avera-forest'
            }`}
          >
            {Math.abs(remaining).toLocaleString()}
          </span>
          <span className="text-xs font-medium text-[#4F6356] mt-1">
            {isOver ? t.charts.excess : t.charts.remaining} · {t.common.kcal}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-avera-sage-dark mt-0.5">
            {net.toLocaleString()} / {target.toLocaleString()} {t.charts.target.toLowerCase()}
          </span>
        </div>
      </div>

      <div className="flex-1 w-full grid grid-cols-3 gap-4 sm:gap-3 border-t sm:border-t-0 sm:border-l border-avera-border pt-4 sm:pt-0 sm:pl-6">
        <div>
          <p className="text-xs text-[#54685B]">{t.charts.intake}</p>
          <p className="mt-1 text-lg font-semibold font-mono tabular-nums text-avera-forest">
            {consumed}
          </p>
          <p className="text-xs text-[#54685B]">{t.charts.kcalIn}</p>
        </div>
        <div>
          <p className="text-xs text-[#54685B]">{t.charts.workout}</p>
          <p className="mt-1 text-lg font-semibold font-mono tabular-nums text-avera-sage-dark">
            -{burned}
          </p>
          <p className="text-xs text-[#54685B]">{t.charts.kcalBurn}</p>
        </div>
        <div>
          <p className="text-xs text-[#54685B]">{t.charts.target}</p>
          <p className="mt-1 text-lg font-semibold font-mono tabular-nums text-avera-forest">
            {target}
          </p>
          <p className="text-xs text-[#54685B]">{t.charts.kcalDay}</p>
        </div>
      </div>
    </div>
  );
}

export function HorizonCalorieChart({
  series,
  horizon,
  language = 'id',
}: {
  series: HorizonSeriesPoint[];
  horizon: Horizon;
  language?: LanguageCode;
}) {
  const t = getTranslations(language);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (series.length === 0) {
    return (
      <div className="h-56 flex items-center justify-center text-sm text-[#54685B]">
        {t.charts.noCalorieData}
      </div>
    );
  }

  const maxVal = Math.max(
    ...series.map((s) => Math.max(s.caloriesIn, s.targetCalories)),
    500,
  );
  const chartHeight = 180;
  const chartWidth = 600;
  const padLeft = 42;
  const padRight = 16;
  const padTop = 14;
  const padBottom = 28;
  const plotW = chartWidth - padLeft - padRight;
  const plotH = chartHeight - padTop - padBottom;

  const barStep = plotW / series.length;
  const barWidth = Math.min(34, Math.max(12, barStep * 0.56));
  const avgTarget = series[0]?.targetCalories ?? 2000;
  const targetY = padTop + plotH - (avgTarget / maxVal) * plotH;

  const activePoint = hoveredIdx !== null ? series[hoveredIdx] : null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-[#54685B] min-h-[20px]">
        <span>
          {horizon === 'day'
            ? t.charts.daySubtitle
            : horizon === 'week'
              ? t.charts.weekSubtitle
              : horizon === 'month'
                ? t.charts.monthSubtitle
                : t.charts.yearSubtitle}
        </span>
        {activePoint ? (
          <span className="font-mono tabular-nums text-avera-forest font-medium">
            {activePoint.label}: {activePoint.caloriesIn} {t.common.kcal} · {t.charts.burnLabel} {activePoint.caloriesBurned} {t.common.kcal}
          </span>
        ) : (
          <span className="font-mono tabular-nums text-[#4F6356]">
            {t.charts.targetLine}: {avgTarget} {t.common.kcal}
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="w-full h-48 overflow-visible"
        role="img"
        aria-label={t.charts.calorieChartAria}
      >
        {[0, 0.5, 1].map((ratio) => {
          const y = padTop + plotH * (1 - ratio);
          const val = Math.round(maxVal * ratio);
          return (
            <g key={ratio}>
              <line
                x1={padLeft}
                y1={y}
                x2={chartWidth - padRight}
                y2={y}
                stroke="#E4ECE6"
                strokeWidth="1"
              />
              <text
                x={padLeft - 6}
                y={y + 4}
                textAnchor="end"
                className="fill-[#74877B] text-[10px] font-mono"
              >
                {val}
              </text>
            </g>
          );
        })}

        <line
          x1={padLeft}
          y1={targetY}
          x2={chartWidth - padRight}
          y2={targetY}
          stroke="#2D4B37"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {series.map((point, idx) => {
          const cx = padLeft + barStep * idx + barStep / 2;
          const barH = Math.max(2, (point.caloriesIn / maxVal) * plotH);
          const burnH = Math.min(barH, (point.caloriesBurned / maxVal) * plotH);
          const y = padTop + plotH - barH;
          const isOver = point.caloriesIn > point.targetCalories * 1.08;
          const isHovered = hoveredIdx === idx;

          return (
            <g
              key={point.dateKey}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={cx - barWidth / 2}
                y={y}
                width={barWidth}
                height={barH}
                rx="5"
                fill={isOver ? '#E88D72' : isHovered ? '#2D4B37' : '#7A9D82'}
                opacity={isHovered ? 1 : 0.9}
              />
              {burnH > 2 && (
                <rect
                  x={cx - barWidth / 2}
                  y={padTop + plotH - burnH}
                  width={barWidth}
                  height={burnH}
                  rx="2"
                  fill="#2D4B37"
                  opacity="0.28"
                />
              )}
              <text
                x={cx}
                y={chartHeight - 6}
                textAnchor="middle"
                className="fill-[#54685B] text-[10px] font-sans"
              >
                {point.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function WeightProgressChart({
  weightLogs,
  targetWeightKg,
  horizon,
  todayStr,
  language = 'id',
}: {
  weightLogs: WeightLog[];
  targetWeightKg: number;
  horizon: Horizon;
  todayStr: string;
  language?: LanguageCode;
}) {
  const t = getTranslations(language);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const sorted = [...weightLogs].sort((a, b) => a.date.localeCompare(b.date));
  const cutoffDays =
    horizon === 'day' ? 7 : horizon === 'week' ? 14 : horizon === 'month' ? 60 : 365;
  const cutoffDate = (() => {
    const [y, m, d] = todayStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() - cutoffDays);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  })();

  let points = sorted.filter((w) => w.date >= cutoffDate);
  if (points.length < 2) {
    points = sorted.slice(-Math.min(sorted.length, 6));
  }

  if (points.length === 0) {
    return (
      <div className="h-56 flex items-center justify-center text-sm text-[#54685B]">
        {t.charts.noWeightData}
      </div>
    );
  }

  const allVals = [...points.map((p) => p.weightKg), targetWeightKg];
  const minVal = Math.floor(Math.min(...allVals) - 1.5);
  const maxVal = Math.ceil(Math.max(...allVals) + 1.5);
  const span = Math.max(1, maxVal - minVal);

  const width = 600;
  const height = 190;
  const padL = 42;
  const padR = 18;
  const padT = 16;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const coords = points.map((p, i) => {
    const x =
      points.length === 1 ? padL + plotW / 2 : padL + (i / (points.length - 1)) * plotW;
    const y = padT + plotH - ((p.weightKg - minVal) / span) * plotH;
    return { x, y, ...p };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${padT + plotH} L ${coords[0].x.toFixed(1)} ${padT + plotH} Z`;
  const targetY = padT + plotH - ((targetWeightKg - minVal) / span) * plotH;

  const active = hoverIndex !== null ? coords[hoverIndex] : coords[coords.length - 1];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-[#54685B] min-h-[20px]">
        <span>
          {active.date} · {active.note || t.charts.weightNoteDefault}
        </span>
        <span className="font-mono tabular-nums font-medium text-avera-forest">
          {active.weightKg.toFixed(1)} {t.common.kg} ({t.charts.target} {targetWeightKg.toFixed(1)} {t.common.kg})
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-48 overflow-visible"
        role="img"
        aria-label={t.charts.weightChartAria}
      >
        <defs>
          <linearGradient id="weightAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A8F5B8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7A9D82" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map((r) => {
          const y = padT + plotH * (1 - r);
          const v = (minVal + span * r).toFixed(1);
          return (
            <g key={r}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#E4ECE6" strokeWidth="1" />
              <text x={padL - 6} y={y + 4} textAnchor="end" className="fill-[#74877B] text-[10px] font-mono">
                {v}
              </text>
            </g>
          );
        })}

        {/* Target reference line */}
        <line
          x1={padL}
          y1={targetY}
          x2={width - padR}
          y2={targetY}
          stroke="#2D4B37"
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />
        <text
          x={width - padR}
          y={targetY - 5}
          textAnchor="end"
          className="fill-[#2D4B37] text-[10px] font-mono"
        >
          {t.charts.target} {targetWeightKg.toFixed(1)} {t.common.kg}
        </text>

        {coords.length > 1 && <path d={areaPath} fill="url(#weightAreaGrad)" />}
        {coords.length > 1 && (
          <path d={linePath} fill="none" stroke="#7A9D82" strokeWidth="2.6" strokeLinejoin="round" />
        )}

        {coords.map((c, idx) => {
          const showLabel =
            idx === 0 ||
            idx === coords.length - 1 ||
            (coords.length > 6 && idx === Math.floor(coords.length / 2));
          const isHovered = hoverIndex === idx;
          return (
            <g
              key={c.id}
              onMouseEnter={() => setHoverIndex(idx)}
              onMouseLeave={() => setHoverIndex(null)}
              className="cursor-pointer"
            >
              <circle
                cx={c.x}
                cy={c.y}
                r={isHovered ? 6 : 4}
                fill={isHovered ? '#2D4B37' : '#7A9D82'}
                stroke="#ffffff"
                strokeWidth="2"
              />
              {showLabel && (
                <text
                  x={c.x}
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-[#54685B] text-[10px] font-mono"
                >
                  {c.date.slice(5)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
