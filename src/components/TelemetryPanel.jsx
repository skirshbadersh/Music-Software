import { useState, useEffect, useRef } from 'react'

const platforms = [
  { name: 'WIN_X64.EXE', pct: 55, color: 'bg-acid-green', textColor: 'text-acid-green' },
  { name: 'MAC_ARM.DMG', pct: 32, color: 'bg-acid-cyan', textColor: 'text-acid-cyan' },
  { name: 'LINUX.APPIM', pct: 13, color: 'bg-acid-magenta', textColor: 'text-acid-magenta' },
]

const bandwidthBars = [
  { height: 30, color: 'bg-acid-green', highlight: false },
  { height: 45, color: 'bg-acid-green', highlight: false },
  { height: 25, color: 'bg-acid-green', highlight: false },
  { height: 60, color: 'bg-acid-green', highlight: false },
  { height: 85, color: 'bg-acid-magenta', highlight: true },
  { height: 50, color: 'bg-acid-green', highlight: false },
  { height: 40, color: 'bg-acid-green', highlight: false },
]

const patchNotes = [
  { tag: '[ADD]', text: 'New granular synthesis engine.' },
  { tag: '[FIX]', text: 'Memory leak in delay buffer.' },
  { tag: '[UPD]', text: 'UI render pipeline optimized.' },
]

function useCountUp(target, duration = 2000) {
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    const animate = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp
      const progress = Math.min((timestamp - startRef.current) / duration, 1)
      // Ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * target))
      if (progress < 1) rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [target, duration])

  return value
}

function useAnimatedWidth(targetPct, duration = 1500, delay = 0) {
  const [width, setWidth] = useState(0)
  const rafRef = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const animate = (timestamp) => {
        if (!startRef.current) startRef.current = timestamp
        const progress = Math.min((timestamp - startRef.current) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 2)
        setWidth(eased * targetPct)
        if (progress < 1) rafRef.current = requestAnimationFrame(animate)
      }
      rafRef.current = requestAnimationFrame(animate)
    }, delay)
    return () => {
      clearTimeout(timeout)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [targetPct, duration, delay])

  return width
}

function PlatformBar({ name, pct, color, textColor, index }) {
  const animatedWidth = useAnimatedWidth(pct, 1500, index * 200)

  return (
    <div className="flex justify-between">
      <span>{name}</span>
      <div className="flex items-center gap-2 w-1/2">
        <div className="h-1 bg-acid-green/20 flex-1">
          <div className={`h-full ${color}`} style={{ width: `${animatedWidth}%` }} />
        </div>
        <span className={`w-6 text-right ${textColor}`}>{Math.round(animatedWidth)}%</span>
      </div>
    </div>
  )
}

function BandwidthChart() {
  const [progress, setProgress] = useState(0)
  const rafRef = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    const animate = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp
      const p = Math.min((timestamp - startRef.current) / 1000, 1)
      setProgress(1 - Math.pow(1 - p, 2))
      if (p < 1) rafRef.current = requestAnimationFrame(animate)
    }
    // Small initial delay
    const timeout = setTimeout(() => {
      rafRef.current = requestAnimationFrame(animate)
    }, 300)
    return () => {
      clearTimeout(timeout)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div className="mb-2 text-acid-green/70">&gt; WEEKLY_BANDWIDTH (TB)</div>
      <div className="h-24 border border-acid-green/50 p-2 flex items-end gap-1 mb-6 relative group">
        <div className="absolute inset-0 flex flex-col justify-between p-2 pointer-events-none opacity-20">
          <div className="w-full h-[1px] bg-acid-green" />
          <div className="w-full h-[1px] bg-acid-green" />
          <div className="w-full h-[1px] bg-acid-green" />
        </div>
        {bandwidthBars.map((bar, i) => {
          // Stagger each bar by 80ms
          const barDelay = i * 0.08
          const barProgress = Math.max(0, Math.min(1, (progress - barDelay) / (1 - barDelay)))
          const currentHeight = barProgress * bar.height

          return (
            <div
              key={i}
              className={`flex-1 ${bar.color} opacity-80 hover:bg-acid-cyan transition-colors relative`}
              style={{ height: `${currentHeight}%` }}
            >
              {bar.highlight && barProgress > 0.9 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[8px] text-acid-magenta font-bold">!</div>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}

function PatchNotes() {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (visibleCount >= patchNotes.length) return
    const delay = visibleCount === 0 ? 800 : 300
    const timer = setTimeout(() => setVisibleCount((c) => c + 1), delay)
    return () => clearTimeout(timer)
  }, [visibleCount])

  return (
    <div className="mt-auto">
      <div className="mb-2 text-acid-cyan">&gt; LATEST_PATCH</div>
      <div className="text-[10px] border-l-2 border-acid-magenta pl-2 space-y-1">
        {patchNotes.slice(0, visibleCount).map((note, i) => (
          <p key={i}>
            <span className="text-acid-green/50">{note.tag}</span> {note.text}
          </p>
        ))}
      </div>
      <div className="mt-4 text-acid-green/50 text-[9px] flex justify-between">
        <span>CONNECTION: STABLE</span>
        <span>PING: 14ms</span>
      </div>
    </div>
  )
}

export default function TelemetryPanel() {
  const deployCount = useCountUp(8492011, 2000)

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 text-acid-magenta font-bold">&gt; TELEMETRY // DL_STATS</div>

      {/* Global nodes stats */}
      <div className="border border-acid-green p-3 mb-6 bg-black relative">
        <div className="absolute -top-2 right-2 bg-black px-1 text-[9px] text-acid-cyan">GLOBAL_NODES</div>
        <div className="flex justify-between items-end border-b border-acid-green/30 pb-1 mb-2">
          <span className="text-acid-green/70">TOTAL_DEPLOY:</span>
          <span className="text-lg text-acid-cyan">{deployCount.toLocaleString()}</span>
        </div>
        <div className="space-y-1 text-[10px]">
          {platforms.map((p, i) => (
            <PlatformBar key={p.name} {...p} index={i} />
          ))}
        </div>
      </div>

      {/* Weekly bandwidth chart */}
      <BandwidthChart />

      {/* Latest patch notes */}
      <PatchNotes />
    </div>
  )
}
