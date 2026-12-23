const ARRAY_VALUES = [1, 2, 3, 4, 5] as const

interface TreeNode {
  id: number
  cx: number
  cy: number
}

const TREE_NODES: readonly TreeNode[] = [
  { id: 1, cx: 420, cy: 108 },
  { id: 2, cx: 374, cy: 158 },
  { id: 3, cx: 466, cy: 158 },
  { id: 4, cx: 348, cy: 210 },
  { id: 5, cx: 398, cy: 210 },
  { id: 6, cx: 442, cy: 210 },
  { id: 7, cx: 490, cy: 210 },
]

const TREE_EDGES: readonly [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 5],
  [2, 6],
]

interface GraphNode {
  cx: number
  cy: number
  r: number
}

const GRAPH_NODES: readonly GraphNode[] = [
  { cx: 686, cy: 132, r: 16 },
  { cx: 632, cy: 178, r: 16 },
  { cx: 740, cy: 178, r: 16 },
  { cx: 686, cy: 224, r: 16 },
]

const GRAPH_EDGES: readonly [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [0, 3],
]

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[780px] select-none">
      <svg
        viewBox="0 0 840 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustration of DsAlgo showing an open book beneath the DsAlgo emblem surrounded by Array, Binary Tree, Graph, Stack, and Queue diagrams"
        className="h-auto w-full overflow-visible"
      >
        <defs>
          {/* Soft background aura */}
          <radialGradient id="auraBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#DBEAFE" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="bookGlow" cx="50%" cy="85%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="38%" stopColor="#BAE6FD" stopOpacity="0.72" />
            <stop offset="72%" stopColor="#60A5FA" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>

          <filter id="ringGlow" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="badgeFace" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="35%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="badgeSheen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.44" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.22" />
          </linearGradient>

          <linearGradient id="orbitStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.25" />
            <stop offset="28%" stopColor="#2563EB" stopOpacity="0.9" />
            <stop offset="58%" stopColor="#7DD3FC" stopOpacity="0.98" />
            <stop offset="82%" stopColor="#3B82F6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.25" />
          </linearGradient>

          <linearGradient id="orbitStrokeAlt" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.25" />
            <stop offset="48%" stopColor="#60A5FA" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="bookCover" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>

          <linearGradient id="pageLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="78%" stopColor="#EFF6FF" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>

          <linearGradient id="pageRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="78%" stopColor="#F0F9FF" />
            <stop offset="100%" stopColor="#BFDBFE" />
          </linearGradient>

          <linearGradient id="nodeFill" x1="25%" y1="15%" x2="80%" y2="95%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="45%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>

          <linearGradient id="stackTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>

          <linearGradient id="stackSide" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>

          <linearGradient id="tileFace" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="queueTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>

          <linearGradient id="queueLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="queueRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
        </defs>

        {/* Subtle circular halo behind diagrams */}
        <circle cx="420" cy="272" r="222" fill="url(#auraBlue)" />
        <ellipse cx="420" cy="458" rx="340" ry="34" fill="#DBEAFE" fillOpacity="0.45" />

        {/* Subtle perspective floor grid lines */}
        <g stroke="#CBD5E1" strokeOpacity="0.42" strokeWidth="1">
          <path d="M58 482 L782 482" />
          <path d="M92 458 L748 458" />
          <path d="M132 436 L708 436" />
          <path d="M220 426 L88 510" />
          <path d="M320 426 L248 512" />
          <path d="M420 426 L420 512" />
          <path d="M520 426 L592 512" />
          <path d="M620 426 L752 510" />
        </g>

        {/* Back orbital rings behind badge */}
        <g transform="rotate(-7 420 318)" filter="url(#ringGlow)">
          <path
            d="M174 322 A248 62 0 0 1 666 318"
            stroke="url(#orbitStrokeAlt)"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M202 328 A220 46 0 0 1 638 324"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>

        {/* Radiant light emerging from open book */}
        <ellipse cx="420" cy="396" rx="164" ry="66" fill="url(#bookGlow)" />

        {/* ================= 1. ARRAY (Top Left) ================= */}
        <g transform="translate(64, 92)">
          {/* Pill label */}
          <g className="illustration-label">
            <rect x="26" y="0" width="84" height="34" rx="17" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="68"
              y="22"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="14.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            >
              Array
            </text>
          </g>
          {/* Curved arrow */}
          <path
            d="M78 40 C90 50, 96 60, 96 74"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M90 67 L96 75 L103 68"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 3D Array Tiles */}
          <g transform="translate(0, 86)">
            <ellipse cx="98" cy="48" rx="94" ry="8" fill="#1E40AF" fillOpacity="0.14" />
            {ARRAY_VALUES.map((value, idx) => {
              const x = idx * 40
              const lift = idx * -3
              return (
                <g key={value} transform={`translate(${x}, ${lift})`}>
                  <rect x="2" y="8" width="35" height="35" rx="6" fill="#1E3A8A" />
                  <rect
                    x="0"
                    y="0"
                    width="36"
                    height="36"
                    rx="6"
                    fill="url(#tileFace)"
                    stroke="#93C5FD"
                    strokeOpacity="0.65"
                    strokeWidth="1"
                  />
                  <rect
                    x="3"
                    y="3"
                    width="30"
                    height="12"
                    rx="4"
                    fill="#FFFFFF"
                    fillOpacity="0.14"
                  />
                  <text
                    x="18"
                    y="24"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, ui-monospace, monospace"
                  >
                    {value}
                  </text>
                </g>
              )
            })}
          </g>
        </g>

        {/* ================= 2. BINARY TREE (Top Center) ================= */}
        <g>
          {/* Pill label */}
          <g className="illustration-label">
            <rect x="454" y="42" width="120" height="34" rx="17" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="514"
              y="64"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="14.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            >
              Binary Tree
            </text>
          </g>
          {/* Curved arrow */}
          <path
            d="M514 82 C514 100, 504 114, 486 126"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M488 118 L485 127 L495 126"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <ellipse cx="420" cy="236" rx="82" ry="9" fill="#1E40AF" fillOpacity="0.1" />

          {TREE_EDGES.map(([fromIdx, toIdx]) => {
            const from = TREE_NODES[fromIdx]
            const to = TREE_NODES[toIdx]
            return (
              <line
                key={`${from.id}-${to.id}`}
                x1={from.cx}
                y1={from.cy}
                x2={to.cx}
                y2={to.cy}
                stroke="#1D4ED8"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )
          })}

          {TREE_NODES.map((node) => (
            <g key={node.id}>
              <circle cx={node.cx} cy={node.cy + 2} r="17" fill="#1E3A8A" fillOpacity="0.24" />
              <circle cx={node.cx} cy={node.cy} r="16.5" fill="url(#nodeFill)" />
              <ellipse
                cx={node.cx - 4}
                cy={node.cy - 6}
                rx="6"
                ry="3.2"
                fill="#FFFFFF"
                fillOpacity="0.34"
              />
              <text
                x={node.cx}
                y={node.cy + 5.5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="14.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {node.id}
              </text>
            </g>
          ))}
        </g>

        {/* ================= 3. GRAPH (Top Right) ================= */}
        <g>
          {/* Pill label */}
          <g className="illustration-label">
            <rect x="698" y="74" width="84" height="34" rx="17" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="740"
              y="96"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="14.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            >
              Graph
            </text>
          </g>
          {/* Curved arrow */}
          <path
            d="M754 114 C764 132, 762 148, 750 160"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M750 151 L749 161 L759 159"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <ellipse cx="686" cy="248" rx="56" ry="8" fill="#1E40AF" fillOpacity="0.1" />

          {GRAPH_EDGES.map(([a, b], idx) => (
            <line
              key={idx}
              x1={GRAPH_NODES[a].cx}
              y1={GRAPH_NODES[a].cy}
              x2={GRAPH_NODES[b].cx}
              y2={GRAPH_NODES[b].cy}
              stroke="#1D4ED8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}

          {GRAPH_NODES.map((node, idx) => (
            <g key={idx}>
              <circle cx={node.cx} cy={node.cy + 3} r={node.r} fill="#1E3A8A" fillOpacity="0.22" />
              <circle cx={node.cx} cy={node.cy} r={node.r} fill="url(#nodeFill)" />
              <ellipse
                cx={node.cx - 4.5}
                cy={node.cy - 5.5}
                rx="5.5"
                ry="3"
                fill="#FFFFFF"
                fillOpacity="0.35"
              />
            </g>
          ))}
        </g>

        {/* ================= 4. STACK (Bottom Left) ================= */}
        <g transform="translate(56, 294)">
          {/* Pill label */}
          <g className="illustration-label">
            <rect x="0" y="2" width="76" height="34" rx="17" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="38"
              y="24"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="14.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            >
              Stack
            </text>
          </g>
          {/* Curved arrow */}
          <path
            d="M32 42 C24 62, 34 86, 56 96"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M52 87 L57 96 L47 97"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <ellipse cx="104" cy="158" rx="46" ry="12" fill="#1E40AF" fillOpacity="0.16" />

          {[0, 1, 2, 3].map((level) => {
            const yOffset = 94 - level * 22
            return (
              <g key={level} transform={`translate(62, ${yOffset})`}>
                <path
                  d="M0 16 L42 32 L84 16 L84 29 L42 45 L0 29 Z"
                  fill="url(#stackSide)"
                />
                <path
                  d="M0 16 L42 0 L84 16 L42 32 Z"
                  fill="url(#stackTop)"
                  stroke="#BFDBFE"
                  strokeOpacity="0.7"
                  strokeWidth="1"
                />
                <path d="M0 16 L42 32 L42 45 L0 29 Z" fill="#60A5FA" fillOpacity="0.32" />
              </g>
            )
          })}
        </g>

        {/* ================= 5. QUEUE (Bottom Right — clear separation from book) ================= */}
        <g transform="translate(622, 314)">
          {/* Pill label */}
          <g className="illustration-label">
            <rect x="108" y="0" width="84" height="34" rx="17" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="150"
              y="22"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="14.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            >
              Queue
            </text>
          </g>
          {/* Curved arrow */}
          <path
            d="M158 40 C166 56, 160 72, 144 82"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M148 73 L143 83 L153 82"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <g transform="translate(0, 66)">
            <ellipse cx="90" cy="78" rx="88" ry="11" fill="#1E40AF" fillOpacity="0.16" />
            {/* Flat base platform */}
            <path d="M0 64 L148 24 L176 34 L28 74 Z" fill="#60A5FA" fillOpacity="0.92" />
            <path d="M0 64 L28 74 L28 82 L0 72 Z" fill="#1D4ED8" />
            <path d="M28 74 L176 34 L176 42 L28 82 Z" fill="#1E40AF" />

            {/* 5 distinct isometric blocks spaced cleanly along the tray */}
            {[4, 3, 2, 1, 0].map((idx) => {
              const bx = 18 + idx * 28
              const by = 40 - idx * 7.5
              const height = 22 + (idx === 0 ? 12 : idx === 1 ? 6 : 0)
              return (
                <g key={idx} transform={`translate(${bx}, ${by - height + 22})`}>
                  <path
                    d={`M0 10 L17 16 L17 ${16 + height} L0 ${10 + height} Z`}
                    fill="url(#queueLeft)"
                  />
                  <path
                    d={`M17 16 L34 10 L34 ${10 + height} L17 ${16 + height} Z`}
                    fill="url(#queueRight)"
                  />
                  <path
                    d="M0 10 L17 4 L34 10 L17 16 Z"
                    fill="url(#queueTop)"
                    stroke="#BFDBFE"
                    strokeOpacity="0.7"
                    strokeWidth="0.9"
                  />
                </g>
              )
            })}
          </g>
        </g>

        {/* ================= CENTER: OPEN BOOK (centered at x=420, scaled cleanly) ================= */}
        <g transform="translate(246, 382) scale(0.9)">
          <ellipse cx="193" cy="96" rx="170" ry="13" fill="#1E3A8A" fillOpacity="0.18" />

          <path
            d="M12 72 Q96 60 182 82 L193 90 L204 82 Q290 60 374 72 L366 84 Q288 74 193 94 Q98 74 20 84 Z"
            fill="url(#bookCover)"
          />

          <path d="M24 64 Q102 48 188 78 L188 86 Q102 62 20 74 Z" fill="#BFDBFE" />
          <path d="M362 64 Q284 48 198 78 L198 86 Q284 62 366 74 Z" fill="#93C5FD" />

          <path
            d="M36 46 Q116 24 193 74 L193 83 Q116 40 24 64 Z"
            fill="url(#pageLeft)"
            stroke="#DBEAFE"
            strokeWidth="1"
          />
          <path
            d="M58 28 Q128 12 193 74 Q118 28 36 46 Z"
            fill="#FFFFFF"
            fillOpacity="0.96"
            stroke="#DBEAFE"
            strokeWidth="0.8"
          />

          <path
            d="M350 46 Q270 24 193 74 L193 83 Q270 40 362 64 Z"
            fill="url(#pageRight)"
            stroke="#DBEAFE"
            strokeWidth="1"
          />
          <path
            d="M328 28 Q258 12 193 74 Q268 28 350 46 Z"
            fill="#FFFFFF"
            fillOpacity="0.96"
            stroke="#DBEAFE"
            strokeWidth="0.8"
          />

          <path d="M193 72 L193 90" stroke="#1D4ED8" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="193" cy="70" rx="52" ry="12" fill="#FFFFFF" fillOpacity="0.9" />
        </g>

        {/* ================= CENTER: DsAlgo GLOSSY BADGE ================= */}
        <g className="badge-glow">
          <rect
            x="281"
            y="256"
            width="278"
            height="120"
            rx="28"
            fill="url(#badgeFace)"
            stroke="#BFDBFE"
            strokeWidth="2.5"
          />
          <rect
            x="284"
            y="259"
            width="272"
            height="114"
            rx="25"
            fill="url(#badgeSheen)"
          />
          <path
            d="M311 266 H529"
            stroke="#FFFFFF"
            strokeOpacity="0.52"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M297 316 Q420 280 543 310"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <text
            x="420"
            y="335"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="58"
            fontWeight="800"
            letterSpacing="-2"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          >
            DsAlgo
          </text>
        </g>

        {/* Front luminous orbital rings passing in front of badge */}
        <g transform="rotate(-7 420 318)" filter="url(#ringGlow)">
          <path
            d="M666 318 A248 62 0 0 1 174 322"
            stroke="url(#orbitStroke)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M638 324 A220 46 0 0 1 202 328"
            stroke="#7DD3FC"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.95"
          />
          <circle cx="212" cy="342" r="4.5" fill="#FFFFFF" opacity="0.95" />
          <circle cx="624" cy="340" r="4" fill="#E0F2FE" opacity="0.95" />
        </g>

        {/* Subtle sparkle points near center glow */}
        <g fill="#FFFFFF">
          <circle cx="326" cy="390" r="2.2" opacity="0.9" />
          <circle cx="514" cy="386" r="2.5" opacity="0.9" />
          <circle cx="420" cy="388" r="2.5" opacity="0.95" />
        </g>
      </svg>
    </div>
  )
}
