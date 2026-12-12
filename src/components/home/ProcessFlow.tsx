"use client"

import { useEffect, useState } from "react"

const NODE_Y = [110, 285, 460, 635]
const STEP_MS = 1800

const steps = [
  { title: "Enquiry", sub: "We read your spec" },
  { title: "Quotation", sub: "Price and lead time" },
  { title: "Inspection", sub: "Checked at every stage" },
  { title: "Dispatch", sub: "Packed and shipped" },
]

function StepIcon({ index, active }: { index: number; active: boolean }) {
  const common = {
    fill: "none",
    stroke: active ? "#f7f3ea" : "#0c4a2e",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  }

  if (index === 0) {
    return (
      <g transform={`translate(100 ${NODE_Y[index]})`} {...common}>
        <circle cx="-3" cy="-3" r="11" />
        <line x1="5" y1="5" x2="14" y2="14" />
      </g>
    )
  }
  if (index === 1) {
    return (
      <g transform={`translate(100 ${NODE_Y[index]})`} {...common}>
        <rect x="-11" y="-15" width="22" height="30" rx="2" />
        <line x1="-6" y1="-6" x2="6" y2="-6" />
        <line x1="-6" y1="0" x2="6" y2="0" />
        <line x1="-6" y1="6" x2="2" y2="6" />
      </g>
    )
  }
  if (index === 2) {
    return (
      <g transform={`translate(100 ${NODE_Y[index]})`} {...common}>
        <path d="M0 -16 L13 -11 V3 C13 11 7 16 0 19 C-7 16 -13 11 -13 3 V-11 Z" />
        <polyline points="-6,1 -2,6 7,-5" />
      </g>
    )
  }
  return (
    <g transform={`translate(100 ${NODE_Y[index]})`} {...common}>
      <rect x="-15" y="-11" width="30" height="24" rx="2" />
      <line x1="-15" y1="-3" x2="15" y2="-3" />
      <line x1="0" y1="-11" x2="0" y2="-3" />
    </g>
  )
}

export default function ProcessFlow() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(steps.length - 1)
      return
    }
    const id = window.setInterval(() => {
      setStep((current) => (current + 1) % steps.length)
    }, STEP_MS)
    return () => window.clearInterval(id)
  }, [])

  const progress = (step / (steps.length - 1)) * 100

  return (
    <svg
      viewBox="0 0 520 740"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Animated order flow showing an enquiry moving through quotation and inspection to dispatch."
    >
      <defs>
        <pattern id="process-dots" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="#0c4a2e" opacity="0.16" />
        </pattern>
      </defs>
      <rect width="520" height="740" fill="url(#process-dots)" />
      <circle cx="436" cy="104" r="92" fill="none" stroke="#d7cab2" strokeWidth="1.5" />
      <circle cx="436" cy="104" r="64" fill="none" stroke="#d7cab2" strokeWidth="1.5" />
      <circle cx="452" cy="648" r="70" fill="none" stroke="#d7cab2" strokeWidth="1.5" />

      <line x1="100" y1="96" x2="100" y2="648" stroke="#d7cab2" strokeWidth="2" />
      <line
        x1="100"
        y1="96"
        x2="100"
        y2="648"
        stroke="#8a6825"
        strokeWidth="2"
        strokeDasharray="7 9"
        strokeLinecap="round"
        className="process-flow"
      />
      <line
        x1="100"
        y1={NODE_Y[0]}
        x2="100"
        y2={NODE_Y[steps.length - 1]}
        stroke="#0c4a2e"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray={`${progress} 100`}
        style={{ transition: "stroke-dasharray 1.1s ease-in-out" }}
      />
      <circle cx="100" cy="96" r="5" fill="#8a6825" />
      <polygon points="100,668 90,646 110,646" fill="#8a6825" />

      {steps.map((item, index) => {
        const done = index < step
        const active = index <= step
        return (
          <g key={item.title}>
            {index === step ? (
              <circle
                cx="100"
                cy={NODE_Y[index]}
                r="42"
                fill="none"
                stroke="#c5a059"
                strokeWidth="1.5"
                className="station-ping"
              />
            ) : null}
            <circle
              cx="100"
              cy={NODE_Y[index]}
              r="42"
              fill={active ? "#0c4a2e" : "#f7f3ea"}
              stroke="#0c4a2e"
              strokeWidth="2"
              style={{ transition: "fill 0.6s ease" }}
            />
            <StepIcon index={index} active={active} />
            <circle
              cx="134"
              cy={NODE_Y[index] - 30}
              r="13"
              fill={done ? "#8a6825" : "#0c4a2e"}
              style={{ transition: "fill 0.6s ease" }}
            />
            <text
              x="134"
              y={NODE_Y[index] - 30}
              textAnchor="middle"
              dy="0.35em"
              className="fill-paper text-[11px] font-semibold"
            >
              {index + 1}
            </text>
            <text
              x="168"
              y={NODE_Y[index] - 4}
              className={`font-display text-[22px] ${active ? "fill-accent" : "fill-ink"}`}
              style={{ transition: "fill 0.6s ease" }}
            >
              {item.title}
            </text>
            <text
              x="168"
              y={NODE_Y[index] + 18}
              className="fill-ink-soft text-[13px]"
              fillOpacity={active ? 1 : 0.55}
            >
              {item.sub}
            </text>
          </g>
        )
      })}

      <g
        style={{
          transform: `translateY(${step * (NODE_Y[1] - NODE_Y[0])}px)`,
          transition: "transform 1.15s cubic-bezier(0.65, 0, 0.25, 1)",
        }}
      >
        <circle cx="100" cy={NODE_Y[0]} r="9" fill="#c5a059" stroke="#f7f3ea" strokeWidth="3" />
        <circle cx="100" cy={NODE_Y[0]} r="3" fill="#04160d" />
      </g>
    </svg>
  )
}
