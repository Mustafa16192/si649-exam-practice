import { useId } from "react";
import type { Stimulus } from "../types";
const palette = [
  "#236b70",
  "#ac4d2c",
  "#6a56a0",
  "#617e2b",
  "#9b4070",
  "#4c6685",
  "#6f6250",
  "#b68b12",
];
const fmt = (x: number) =>
  Number.isInteger(x) ? String(x) : Number(x.toPrecision(4)).toString();
function range(values: number[], zero = false) {
  let lo = Math.min(...values),
    hi = Math.max(...values);
  if (zero) {
    lo = Math.min(0, lo);
    hi = Math.max(0, hi);
  }
  if (lo === hi) {
    lo -= 1;
    hi += 1;
  }
  return [lo, hi];
}
function ticks(lo: number, hi: number) {
  const raw = (hi - lo) / 4,
    power = 10 ** Math.floor(Math.log10(raw)),
    ratio = raw / power;
  let step =
    power *
    (ratio >= Math.sqrt(50)
      ? 10
      : ratio >= Math.sqrt(10)
        ? 5
        : ratio >= Math.sqrt(2)
          ? 2
          : 1);
  if (Number.isInteger(lo) && Number.isInteger(hi) && hi - lo >= 1)
    step = Math.max(1, step);
  const first = Math.ceil(lo / step) * step;
  return Array.from(
    { length: Math.floor((hi - first) / step + 1e-9) + 1 },
    (_, i) => Number((first + i * step).toPrecision(12)),
  );
}
export default function Figure({ data }: { data: Stimulus }) {
  const uid = useId().replace(/:/g, "");
  const W = 660,
    H = 350,
    L = 88,
    R = 32,
    T = 30,
    B = 64;
  let columns: string[] = [],
    rows: (string | number)[][] = [],
    graphic: React.ReactNode = null;
  const svg = (children: React.ReactNode, height = H) => (
    <svg
      viewBox={"0 0 " + W + " " + height}
      role="img"
      aria-labelledby={uid + "-title"}
    >
      <title id={uid + "-title"}>
        {data.title}. Exact values are in the data table below.
      </title>
      {children}
    </svg>
  );
  const axes = (xr: number[], yr: number[], xLabel: string, yLabel: string) => {
    const x = (v: number) => L + ((v - xr[0]) / (xr[1] - xr[0])) * (W - L - R),
      y = (v: number) => H - B - ((v - yr[0]) / (yr[1] - yr[0])) * (H - T - B);
    return (
      <g className="chart-axes">
        {ticks(yr[0], yr[1]).map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} />
            <text x={L - 10} y={y(v) + 4} textAnchor="end">
              {fmt(v)}
            </text>
          </g>
        ))}
        {ticks(xr[0], xr[1]).map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={H - B} y2={H - B + 5} />
            <text x={x(v)} y={H - B + 24} textAnchor="middle">
              {fmt(v)}
            </text>
          </g>
        ))}
        <text
          x={(W + L - R) / 2}
          y={H - 15}
          textAnchor="middle"
          className="axis-title"
        >
          {xLabel}
        </text>
        <text
          transform={"translate(18 " + (H + T - B) / 2 + ") rotate(-90)"}
          textAnchor="middle"
          className="axis-title"
        >
          {yLabel}
        </text>
      </g>
    );
  };
  if (data.kind === "table") {
    columns = data.columns;
    rows = data.rows;
  }
  if (data.kind === "bars") {
    columns = [data.yLabel, data.xLabel];
    rows = data.values.map((v) => [v.label, v.value]);
    const base = data.baseline ?? 0;
    const xr = range([
      base,
      ...data.values.map((v) => v.value),
      ...(data.domainMax === undefined ? [] : [data.domainMax]),
    ]);
    const h = Math.max(250, 95 + data.values.length * 44),
      left = 155,
      right = 80,
      plot = W - left - right;
    const x = (v: number) => left + ((v - xr[0]) / (xr[1] - xr[0])) * plot;
    graphic = svg(
      <>
        <g className="chart-axes">
          {ticks(...(xr as [number, number])).map((v) => (
            <g key={v}>
              <line x1={x(v)} x2={x(v)} y1={20} y2={h - 65} />
              <text x={x(v)} y={h - 41} textAnchor="middle">
                {fmt(v)}
              </text>
            </g>
          ))}
          <text
            x={(left + W - right) / 2}
            y={h - 12}
            textAnchor="middle"
            className="axis-title"
          >
            {data.xLabel}
          </text>
          <text x={8} y={16} className="axis-title">
            {data.yLabel}
          </text>
        </g>
        {data.values.map((v, i) => (
          <g key={i}>
            <text
              x={left - 12}
              y={43 + i * 44}
              textAnchor="end"
              className="bar-label"
            >
              {v.label}
            </text>
            <rect
              x={Math.min(x(base), x(v.value))}
              y={25 + i * 44}
              width={Math.abs(x(v.value) - x(base))}
              height={28}
              fill={palette[0]}
              rx={2}
            />
            <text
              x={v.value >= base ? x(v.value) + 7 : x(v.value) - 7}
              y={43 + i * 44}
              textAnchor={v.value >= base ? "start" : "end"}
            >
              {fmt(v.value)}
            </text>
          </g>
        ))}
        <line x1={x(base)} x2={x(base)} y1={20} y2={h - 65} stroke="#51615f" />
      </>,
      h,
    );
  }
  if (data.kind === "scatter") {
    columns = [
      "Label",
      data.xLabel,
      data.yLabel,
      ...(data.points.some((p) => p.group) ? ["Group"] : []),
      ...(data.points.some((p) => p.size) ? ["Size"] : []),
    ];
    rows = data.points.map((p, i) => [
      p.label ?? String(i + 1),
      p.x,
      p.y,
      ...(data.points.some((p) => p.group) ? [p.group ?? ""] : []),
      ...(data.points.some((p) => p.size) ? [p.size ?? ""] : []),
    ]);
    const xr = range(data.points.map((p) => p.x)),
      yr = range(data.points.map((p) => p.y));
    const x = (v: number) => L + ((v - xr[0]) / (xr[1] - xr[0])) * (W - L - R),
      y = (v: number) => H - B - ((v - yr[0]) / (yr[1] - yr[0])) * (H - T - B);
    const groups = [...new Set(data.points.map((p) => p.group ?? ""))];
    const maxSize = Math.max(...data.points.map((p) => p.size ?? 1));
    graphic = svg(
      <>
        {axes(xr, yr, data.xLabel, data.yLabel)}
        {data.points.map((p, i) => (
          <g key={i}>
            <circle
              cx={x(p.x)}
              cy={y(p.y)}
              r={p.size ? Math.sqrt(p.size / maxSize) * 18 : 6}
              fill={palette[groups.indexOf(p.group ?? "") % palette.length]}
              stroke="white"
              strokeWidth="1.3"
              opacity=".9"
            />
            {p.label && (
              <text
                x={x(p.x) + (x(p.x) > W - R - 45 ? -9 : 9)}
                y={y(p.y) - 9}
                textAnchor={x(p.x) > W - R - 45 ? "end" : "start"}
              >
                {p.label}
              </text>
            )}
          </g>
        ))}
      </>,
    );
  }
  if (data.kind === "lines") {
    columns = ["Series", data.xLabel, data.yLabel];
    rows = data.series.flatMap((s) => s.values.map((p) => [s.name, p.x, p.y]));
    const xr = range(data.series.flatMap((s) => s.values.map((p) => p.x))),
      yr = range(
        data.series.flatMap((s) => s.values.map((p) => p.y)),
        true,
      );
    const x = (v: number) => L + ((v - xr[0]) / (xr[1] - xr[0])) * (W - L - R),
      y = (v: number) => H - B - ((v - yr[0]) / (yr[1] - yr[0])) * (H - T - B);
    graphic = svg(
      <>
        {axes(xr, yr, data.xLabel, data.yLabel)}
        {data.series.map((s, i) => (
          <g key={s.name}>
            <polyline
              points={s.values.map((p) => x(p.x) + "," + y(p.y)).join(" ")}
              fill="none"
              stroke={palette[i % palette.length]}
              strokeWidth="3"
              strokeDasharray={i % 2 ? "7 4" : undefined}
            />
            {s.values.map((p, j) => (
              <circle
                key={j}
                cx={x(p.x)}
                cy={y(p.y)}
                r="3"
                fill={palette[i % palette.length]}
              />
            ))}
          </g>
        ))}
      </>,
    );
  }
  if (data.kind === "network") {
    columns = [
      "From",
      "To",
      ...(data.edges.some((e) => e.label) ? ["Edge label"] : []),
    ];
    rows = data.edges.map((e) => [
      data.nodes.find((n) => n.id === e.from)!.label,
      data.nodes.find((n) => n.id === e.to)!.label,
      ...(data.edges.some((e) => e.label) ? [e.label ?? ""] : []),
    ]);
    const x = (v: number) => 50 + (v / 100) * (W - 100),
      y = (v: number) => 35 + (v / 100) * (H - 80);
    graphic = svg(
      <>
        <defs>
          <marker
            id={uid + "-arrow"}
            markerWidth="8"
            markerHeight="8"
            refX="8"
            refY="4"
            orient="auto"
          >
            <path d="M0 0 L8 4 L0 8" fill="#647875" />
          </marker>
        </defs>
        {data.edges.map((e, i) => {
          const a = data.nodes.find((n) => n.id === e.from)!,
            b = data.nodes.find((n) => n.id === e.to)!;
          const dx = x(b.x) - x(a.x),
            dy = y(b.y) - y(a.y),
            d = Math.hypot(dx, dy) || 1;
          return (
            <g key={i}>
              <line
                x1={x(a.x) + (dx / d) * 20}
                y1={y(a.y) + (dy / d) * 20}
                x2={x(b.x) - (dx / d) * 23}
                y2={y(b.y) - (dy / d) * 23}
                stroke="#647875"
                strokeWidth="2"
                markerEnd={
                  data.directed ? "url(#" + uid + "-arrow)" : undefined
                }
              />
              {e.label && (
                <text
                  x={(x(a.x) + x(b.x)) / 2}
                  y={(y(a.y) + y(b.y)) / 2 - 7}
                  textAnchor="middle"
                  className="edge-label"
                >
                  {e.label}
                </text>
              )}
            </g>
          );
        })}
        {data.nodes.map((n) => (
          <g key={n.id}>
            <circle
              cx={x(n.x)}
              cy={y(n.y)}
              r="20"
              fill="#e2efeb"
              stroke="#236b70"
              strokeWidth="2"
            />
            <text
              x={x(n.x)}
              y={y(n.y) + (n.label.length > 3 ? 36 : 5)}
              textAnchor="middle"
              fontWeight="600"
              stroke="#fbfdf9"
              strokeWidth="3"
              paintOrder="stroke"
            >
              {n.label}
            </text>
          </g>
        ))}
      </>,
    );
  }
  if (data.kind === "heatmap") {
    columns = ["", ...data.columns];
    rows = data.rowLabels.map((label, i) => [label, ...data.values[i]]);
    const flat = data.values.flat(),
      lo = Math.min(...flat),
      hi = Math.max(...flat);
    const cellW = Math.min(100, (W - 140) / data.columns.length),
      cellH = 44,
      top = 60,
      left = 120,
      h = top + cellH * data.rowLabels.length + 70;
    graphic = svg(
      <>
        <g>
          {data.columns.map((c, i) => (
            <text
              key={i}
              x={left + i * cellW + cellW / 2}
              y={top - 18}
              textAnchor="middle"
            >
              {c}
            </text>
          ))}
          {data.rowLabels.map((label, i) => (
            <g key={i}>
              <text x={left - 10} y={top + i * cellH + 28} textAnchor="end">
                {label}
              </text>
              {data.values[i].map((v, j) => {
                const t = hi === lo ? 0.5 : (v - lo) / (hi - lo);
                return (
                  <g key={j}>
                    <rect
                      x={left + j * cellW}
                      y={top + i * cellH}
                      width={cellW - 2}
                      height={cellH - 2}
                      fill={
                        "rgb(" +
                        Math.round(232 - 202 * t) +
                        "," +
                        Math.round(243 - 145 * t) +
                        "," +
                        Math.round(239 - 137 * t) +
                        ")"
                      }
                    />
                    <text
                      x={left + j * cellW + cellW / 2}
                      y={top + i * cellH + 28}
                      textAnchor="middle"
                      fill={t > 0.55 ? "white" : "#193d3b"}
                    >
                      {fmt(v)}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}
          <text x={left} y={h - 26}>
            {data.legendLabel}: {fmt(lo)} (light) to {fmt(hi)} (dark)
          </text>
        </g>
      </>,
      h,
    );
  }
  if (data.kind === "timeline") {
    columns = ["Event", "Start", "End"];
    rows = data.events.map((e) => [e.label, e.start, e.end]);
    const xr = range(data.events.flatMap((e) => [e.start, e.end]));
    const left = 160,
      h = data.events.length * 47 + 100,
      x = (v: number) =>
        left + ((v - xr[0]) / (xr[1] - xr[0])) * (W - left - 35);
    graphic = svg(
      <>
        <g className="chart-axes">
          {ticks(...(xr as [number, number])).map((v) => (
            <g key={v}>
              <line x1={x(v)} x2={x(v)} y1="15" y2={h - 60} />
              <text x={x(v)} y={h - 35} textAnchor="middle">
                {fmt(v)}
              </text>
            </g>
          ))}
          <text
            x={(left + W - 35) / 2}
            y={h - 10}
            textAnchor="middle"
            className="axis-title"
          >
            {data.xLabel}
          </text>
        </g>
        {data.events.map((e, i) => (
          <g key={i}>
            <text x={left - 12} y={39 + i * 47} textAnchor="end">
              {e.label}
            </text>
            {e.start === e.end ? (
              <circle
                cx={x(e.start)}
                cy={32 + i * 47}
                r="6"
                fill={palette[i % palette.length]}
              />
            ) : (
              <rect
                x={x(e.start)}
                y={20 + i * 47}
                width={x(e.end) - x(e.start)}
                height="26"
                rx="2"
                fill={palette[i % palette.length]}
              />
            )}
          </g>
        ))}
      </>,
      h,
    );
  }
  const table = (
    <div
      className="table-scroll"
      tabIndex={0}
      role="region"
      aria-label={data.title + " data"}
    >
      <table>
        <caption className="sr-only">{data.title}</caption>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i} scope="col">
                {c || "Row"}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((v, j) => (
                <td key={j}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <figure className="stimulus">
      <figcaption>{data.title}</figcaption>
      {graphic}
      {data.kind === "lines" && (
        <div className="chart-legend">
          {data.series.map((s, i) => (
            <span key={s.name}>
              <i
                style={{
                  borderTopColor: palette[i % palette.length],
                  borderTopStyle: i % 2 ? "dashed" : "solid",
                }}
              />
              {s.name}
            </span>
          ))}
        </div>
      )}
      {data.kind === "scatter" && data.points.some((p) => p.group) && (
        <div className="chart-legend">
          {[...new Set(data.points.map((p) => p.group ?? ""))].map((g, i) => (
            <span key={g}>
              <i style={{ borderTopColor: palette[i % palette.length] }} />
              {g || "Unspecified"}
            </span>
          ))}
        </div>
      )}
      {data.note && <p className="figure-note">{data.note}</p>}
      {data.kind === "table" ? (
        table
      ) : (
        <details className="figure-data">
          <summary>Read exact values as a table</summary>
          {table}
          {data.kind === "network" && (
            <p>
              Nodes: {data.nodes.map((n) => n.label).join(", ")}.{" "}
              {data.directed ? "Edges are directed." : "Edges are undirected."}
            </p>
          )}
        </details>
      )}
    </figure>
  );
}
