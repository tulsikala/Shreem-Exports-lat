"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

type LoadingScreenProps = {
  onComplete: () => void
}

const brandLetters = "SHREEM".split("")
const exportLetters = "Exports".split("")

function statusFor(progress: number) {
  if (progress < 34) return "Opening the ledger"
  if (progress < 72) return "Preparing the catalogue"
  if (progress < 100) return "Setting sail"
  return "Welcome aboard"
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const completedRef = useRef(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const duration = reducedMotion ? 320 : 1400
    const start = performance.now()
    let frame = 0
    let lastProgress = -1

    const tick = (now: number) => {
      const nextProgress = Math.min(100, Math.round(((now - start) / duration) * 100))
      if (nextProgress === 100 || nextProgress - lastProgress >= 3) {
        lastProgress = nextProgress
        setProgress(nextProgress)
      }
      if (nextProgress < 100) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)

    const exitTimer = window.setTimeout(
      () => setExiting(true),
      Math.max(0, duration - (reducedMotion ? 80 : 450)),
    )
    const doneTimer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true
        onComplete()
      }
    }, duration)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onComplete])

  return (
    <div
      aria-hidden="true"
      role="status"
      className={`splash-screen${exiting ? " splash-screen--exit" : ""}`}
    >
      <div className="splash-photo" />
      <div className="splash-ghost">S</div>
      <div className="splash-frame">
        <span className="splash-frame-label">Hyderabad · India</span>
      </div>

      <div className="splash-content">
        <div className="splash-medallion">
          <span className="splash-medallion-glow" />
          <svg className="splash-orbit" viewBox="0 0 220 220" aria-hidden="true">
            <circle className="splash-orbit-ring" cx="110" cy="110" r="103" />
            <circle className="splash-orbit-ring splash-orbit-ring--reverse" cx="110" cy="110" r="91" />
          </svg>
          <Image
            src="/Shreem Export logo.jpeg"
            alt=""
            width={168}
            height={168}
            priority
            className="splash-logo"
          />
        </div>

        <p className="splash-eyebrow" aria-hidden="true">
            {brandLetters.map((letter, index) => (
            <span key={`${letter}-${index}`} style={{ animationDelay: `${index * 45}ms` }}>
              {letter}
            </span>
          ))}
        </p>

        <p className="splash-wordmark" aria-hidden="true">
          {exportLetters.map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className="splash-letter"
              style={{ animationDelay: `${120 + index * 50}ms` }}
            >
              {letter}
            </span>
          ))}
        </p>

        <p className="splash-motto">The Best of Bharat to the World.</p>

        <svg className="splash-route-svg" viewBox="0 0 720 120" aria-hidden="true">
          <path
            className="splash-route-line"
            d="M24 94C185 14 430 112 696 20"
            pathLength={1}
          />
          <circle className="splash-route-dot" cx="24" cy="94" r="4" />
          <circle className="splash-route-ping" cx="24" cy="94" r="5" />
          <circle className="splash-route-dot" cx="696" cy="20" r="4" />
          <text className="splash-route-label" x="24" y="116">
            HYD
          </text>
          <text className="splash-route-label" x="696" y="12" textAnchor="end">
            WORLD
          </text>
        </svg>
      </div>

      <div className="splash-footer">
        <span>{statusFor(progress)}</span>
        <span>{String(progress).padStart(3, "0")}%</span>
      </div>
      <div className="splash-track">
        <span style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
