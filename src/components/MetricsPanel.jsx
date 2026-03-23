import { useState, useEffect, useRef } from 'react'

const metrics = [
  { label: 'TOTAL_DLS:', target: 1048576, format: 'int', color: 'text-acid-cyan' },
  { label: 'ACTIVE_NODES:', target: 14092, format: 'int', color: 'text-acid-cyan' },
  { label: 'DATA_SERVED_TB:', target: 409.6, format: 'float1', color: 'text-acid-cyan' },
  { label: 'SERVER_COST/MO:', target: 850, format: 'cost', color: 'text-acid-magenta' },
]

const DURATION = 1500
const GOAL_DURATION = 2000
const GOAL_TARGET = 64

function formatValue(val, format) {
  switch (format) {
    case 'int': return Math.round(val).toLocaleString()
    case 'float1': return val.toFixed(1)
    case 'cost': return `~$${val.toFixed(2)}`
    default: return String(val)
  }
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

export default function MetricsPanel() {
  const [values, setValues] = useState(metrics.map(() => 0))
  const [goalWidth, setGoalWidth] = useState(0)
  const [goalPercent, setGoalPercent] = useState(0)
  const [glowPulse, setGlowPulse] = useState(false)
  const rafRef = useRef(null)
  const startTime = useRef(null)

  useEffect(() => {
    const animate = (timestamp) => {
      if (!startTime.current) startTime.current = timestamp
      const elapsed = timestamp - startTime.current

      // Count-up metrics
      const metricProgress = Math.min(elapsed / DURATION, 1)
      const easedMetric = easeOutCubic(metricProgress)
      setValues(metrics.map((m) => m.target * easedMetric))

      // Progress bar
      const goalProgress = Math.min(elapsed / GOAL_DURATION, 1)
      const easedGoal = easeOutCubic(goalProgress)
      setGoalWidth(GOAL_TARGET * easedGoal)
      setGoalPercent(Math.round(GOAL_TARGET * easedGoal))

      if (goalProgress >= 1 && metricProgress >= 1) {
        setGlowPulse(true)
        return
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [])

  return (
    <div className="border border-acid-green/30 p-3 box-glow flex-1">
      <div className="text-xs text-acid-green/50 mb-2 pb-1 border-b border-acid-green/30">
        &gt; DOWNLOAD_METRICS
      </div>
      <ul className="space-y-1.5 text-sm">
        {metrics.map((m, i) => (
          <li key={m.label} className="flex justify-between border-b border-acid-green/10 pb-1">
            <span className="opacity-70">{m.label}</span>
            <span className={m.color}>{formatValue(values[i], m.format)}</span>
          </li>
        ))}
        <li className="flex justify-between pt-1">
          <span className="opacity-70">FUNDING_GOAL:</span>
          <span className="text-glow">{goalPercent}%</span>
        </li>
      </ul>

      {/* Progress bar */}
      <div className="w-full h-3 border border-acid-green/50 mt-2 p-[2px]">
        <div
          className="h-full bg-acid-green transition-shadow duration-500"
          style={{
            width: `${goalWidth}%`,
            boxShadow: glowPulse
              ? '0 0 20px #39ff14, 0 0 40px #39ff14'
              : '0 0 10px #39ff14',
          }}
        />
      </div>
    </div>
  )
}
