import type { ReactNode } from "react";
import v from "./visuals.module.css";

function Drawing({
  label,
  viewBox = "0 0 320 184",
  children,
}: {
  label: string;
  viewBox?: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className={v.svg}>
      {children}
    </svg>
  );
}

const STEP = "0 0 160 140";

const summaryRows = [
  { name: "operator", bar: 38 },
  { name: "task", bar: 26 },
  { name: "status", bar: 32 },
];

export const daily = (
  <Drawing label="Raw files from each station, with QR scans as a backup count, are collected automatically every day and summarized on a dashboard by operator, task, and status">
    {[10, 54].map((y) => (
      <g key={y}>
        <path className={v.line} d={`M20 ${y} H40 L50 ${y + 10} V${y + 36} H20 Z M40 ${y} V${y + 10} H50`} />
        <path className={v.faint} d={`M27 ${y + 18} H43 M27 ${y + 26} H39 M56 ${y + 18} C84 ${y + 18} 76 84 102 84`} />
      </g>
    ))}
    {[[18, 120], [40, 120], [18, 142]].map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <rect className={v.line} x={x} y={y} width="14" height="14" rx="2" />
        <rect className={v.solid} x={x + 5} y={y + 5} width="4" height="4" />
      </g>
    ))}
    <path className={v.solid} d="M40 142h5v5h-5z M50 142h5v5h-5z M45 147h5v5h-5z M40 152h5v5h-5z M50 152h5v5h-5z" />
    <path className={v.dash} d="M62 138 C84 138 76 84 102 84" />
    <circle className={v.hotFill} cx="124" cy="84" r="21" />
    <path className={v.line} d="M124 71 V84 L133 90" />
    <path className={v.hot} d="M151 84 H175 M167 76 L176 84 L167 92" />
    <rect className={v.line} x="184" y="24" width="120" height="120" rx="8" />
    <path className={v.line} d="M184 44 H304" />
    {summaryRows.map((row, i) => (
      <g key={row.name}>
        <text x="194" y={68 + i * 28}>{row.name}</text>
        <path className={v.bar} d={`M256 ${64 + i * 28} h${row.bar}`} />
      </g>
    ))}
    <text x="35" y="106" textAnchor="middle">raw files</text>
    <text x="36" y="174" textAnchor="middle">QR backup</text>
    <text x="124" y="174" textAnchor="middle">every day</text>
    <text x="244" y="174" textAnchor="middle">dashboard</text>
  </Drawing>
);

export const interviews = (
  <Drawing label="Every candidate goes through the same scored evaluator page and comes out with the same standardized doc">
    {[40, 84, 128].map((y) => (
      <g key={y}>
        <circle className={v.solid} cx="36" cy={y - 9} r="6" />
        <path className={v.solid} d={`M25 ${y + 14} A11 13 0 0 1 47 ${y + 14} Z`} />
        <path className={v.faint} d={`M56 ${y} C80 ${y} 76 84 98 84`} />
        <path className={v.hot} d={`M206 84 C230 84 226 ${y} 248 ${y}`} />
        <rect className={v.line} x="256" y={y - 17} width="28" height="34" rx="3" />
        <path className={v.faint} d={`M262 ${y - 8} H278 M262 ${y} H278`} />
        <path className={v.hot} d={`M262 ${y + 8} H272`} />
      </g>
    ))}
    <rect className={v.line} x="104" y="26" width="98" height="116" rx="8" />
    <path className={v.line} d="M104 44 H202" />
    {[2, 1, 2, 0].map((score, i) => (
      <g key={i}>
        <path className={v.faint} d={`M114 ${61 + i * 21} H144`} />
        {[0, 1, 2].map((n) => (
          <circle key={n} className={n === score ? v.hotFill : v.cell} cx={158 + n * 15} cy={61 + i * 21} r="5" />
        ))}
      </g>
    ))}
    <text x="36" y="174" textAnchor="middle">everyone</text>
    <text x="153" y="174" textAnchor="middle">one rubric</text>
    <text x="270" y="174" textAnchor="middle">same doc</text>
  </Drawing>
);

export const checkIn = (
  <Drawing label="Picking a station opens its own checklist, which confirms the station is ready and shows who was last on it">
    {[1, 2, 3].map((n) => (
      <g key={n}>
        <rect className={n === 2 ? v.hotFill : v.line} x="16" y={n * 35} width="40" height="26" rx="5" />
        <text className={v.strong} x="36" y={n * 35 + 17} textAnchor="middle">{n}</text>
      </g>
    ))}
    <path className={v.faint} d="M62 83 H90 M83 76 L91 83 L83 90" />
    <rect className={v.line} x="98" y="26" width="102" height="116" rx="8" />
    <path className={v.line} d="M98 46 H200" />
    <text className={v.strong} x="149" y="40" textAnchor="middle">station 2</text>
    {[68, 94, 120].map((y) => (
      <path key={y} className={v.hot} d={`M108 ${y} L112 ${y + 4} L119 ${y - 4}`} />
    ))}
    <text x="127" y="72">calibrated</text>
    <path className={v.faint} d="M127 94 H184 M127 120 H172" />
    <path className={v.hot} d="M204 83 C226 83 220 46 242 46 M204 83 C226 83 220 118 242 118" />
    <circle className={v.hotFill} cx="268" cy="46" r="15" />
    <path className={v.line} d="M261 46 L266 51 L275 41" />
    <circle className={v.solid} cx="268" cy="109" r="6" />
    <path className={v.solid} d="M257 132 A11 13 0 0 1 279 132 Z" />
    <text x="268" y="78" textAnchor="middle">ready</text>
    <text x="268" y="150" textAnchor="middle">last user</text>
    <text x="36" y="174" textAnchor="middle">station</text>
    <text x="149" y="174" textAnchor="middle">its checklist</text>
  </Drawing>
);

const becomes = <path className={v.hot} d="M130 80 H194 M186 72 L195 80 L186 88" />;

const commands = ["$ ssh rig", "$ cd ~/ws", "$ source ...", "$ ros2 run"];

export const simplify = (
  <Drawing label="A terminal full of typed commands becomes a single start button">
    <rect className={v.line} x="14" y="24" width="98" height="112" rx="8" />
    <path className={v.line} d="M14 42 H112" />
    {[24, 33, 42].map((x) => (
      <circle key={x} className={v.solid} cx={x} cy="33" r="2" />
    ))}
    {commands.map((line, i) => (
      <text key={line} x="23" y={62 + i * 20}>{line}</text>
    ))}
    {becomes}
    <rect className={v.line} x="214" y="24" width="92" height="112" rx="8" />
    <rect className={v.hotFill} x="226" y="62" width="68" height="36" rx="8" />
    <text className={v.strong} x="260" y="84" textAnchor="middle">start</text>
    <path className={v.solid} d="M276 88 V112 L282 107 L286 116 L290 114 L286 105 L293 104 Z" />
    <text x="63" y="174" textAnchor="middle">complex</text>
    <text x="260" y="174" textAnchor="middle">simple</text>
  </Drawing>
);

export const doable = (
  <Drawing label="A person stuck below a cliff with a flag on top; the cliff becomes a staircase up to the same flag">
    <path className={v.line} d="M14 130 H64 V46 H106 M86 46 V20" />
    <path className={v.line} d="M86 20 L102 27 L86 34 Z" />
    <circle className={v.solid} cx="38" cy="114" r="4.5" />
    <path className={v.solid} d="M31 130 A7 10 0 0 1 45 130 Z" />
    {becomes}
    <path className={v.hot} d="M214 130 H230 V109 H246 V88 H262 V67 H278 V46 H306" />
    <path className={v.line} d="M290 45 V20" />
    <path className={v.hotFill} d="M290 20 L306 27 L290 34 Z" />
    <circle className={v.solid} cx="238" cy="92" r="4.5" />
    <path className={v.solid} d="M231 108 A7 10 0 0 1 245 108 Z" />
    <text x="60" y="174" textAnchor="middle">big idea</text>
    <text x="260" y="174" textAnchor="middle">plan</text>
  </Drawing>
);

export const propose = (
  <Drawing viewBox={STEP} label="Two overlapping circles, useful and easy, with the overlap highlighted">
    <path className={v.hotFill} d="M80 34 A44 44 0 0 1 80 106 A44 44 0 0 1 80 34 Z" />
    <circle className={v.line} cx="55" cy="70" r="44" />
    <circle className={v.line} cx="105" cy="70" r="44" />
    <text x="35" y="74" textAnchor="middle">useful</text>
    <text x="126" y="74" textAnchor="middle">easy</text>
  </Drawing>
);

export const build = (
  <Drawing viewBox={STEP} label="A collection screen with a circular update arrow">
    <rect className={v.line} x="10" y="14" width="140" height="94" rx="8" />
    <path className={v.line} d="M80 108 V126 M54 126 H106 M10 32 H150" />
    <path className={v.faint} d="M24 50 H66 M24 64 H58 M24 78 H66" />
    <path className={v.hot} d="M128 60 A20 20 0 1 0 130 74 M130 50 V61 H119" />
  </Drawing>
);

export const track = (
  <Drawing viewBox={STEP} label="A board of tasks: most done, one in progress, the rest still to do">
    {Array.from({ length: 20 }, (_, i) => (
      <rect
        key={i}
        className={i < 12 ? v.solid : i === 12 ? v.hotFill : v.cell}
        x={12 + (i % 5) * 28}
        y={16 + Math.floor(i / 5) * 28}
        width="24"
        height="24"
        rx="4"
      />
    ))}
  </Drawing>
);

export const report = (
  <Drawing viewBox={STEP} label="A progress report with a rising chart">
    <path className={v.line} d="M34 12 H108 L126 30 V128 H34 Z M108 12 V30 H126" />
    <path className={v.faint} d="M48 34 H92 M48 46 H78" />
    <path className={v.line} d="M48 112 H112" />
    <path className={v.hot} d="M50 100 L68 88 L84 92 L110 64 M99 64 H110 V75" />
  </Drawing>
);
