import { useState, useEffect, useRef } from 'react'

const MAX_SEGMENTS = 10

// Generate a smooth bell-curve of base heights using sine
function buildCurve(count, maxHeight) {
  return Array.from({ length: count }, (_, i) => {
    // Sine curve from 0 to PI gives a smooth hump peaking at center
    const t = i / (count - 1)
    const sine = Math.sin(t * Math.PI)
    // Map to 1..maxHeight range
    return Math.max(1, Math.round(sine * maxHeight))
  })
}

function generateBars(base, maxHeight, accents) {
  return base.map((h) => {
    // Smaller variation (±2) to maintain curve shape
    const variation = Math.floor(Math.random() * 5) - 2
    const total = Math.max(1, Math.min(maxHeight, h + variation))

    let green = total
    let cyan = 0
    let magenta = 0

    if (accents && total >= maxHeight - 1) {
      magenta = Math.random() < 0.3 ? 1 : 0
      cyan = magenta ? 0 : 1
      green = total - cyan - magenta
    } else if (accents && total >= maxHeight - 3) {
      cyan = Math.random() < 0.4 ? 1 : 0
      green = total - cyan
    }

    return { green, cyan, magenta }
  })
}

function Bar({ green, cyan, magenta }) {
  const segments = []
  for (let i = 0; i < green; i++) {
    segments.push(<div key={`g${i}`} className="w-full h-3 bg-acid-green" />)
  }
  for (let i = 0; i < cyan; i++) {
    segments.push(<div key={`c${i}`} className="w-full h-3 bg-acid-cyan" />)
  }
  for (let i = 0; i < magenta; i++) {
    segments.push(<div key={`m${i}`} className="w-full h-3 bg-acid-magenta text-glow-magenta" />)
  }

  return (
    <div className="flex-1 min-w-0 flex flex-col justify-end gap-[2px]">
      {[...segments].reverse()}
    </div>
  )
}

export default function SpectralBars({
  barCount = 64,
  maxHeight = MAX_SEGMENTS,
  accents = true,
  className = '',
}) {
  const baseRef = useRef(buildCurve(barCount, maxHeight))

  const [bars, setBars] = useState(() => generateBars(baseRef.current, maxHeight, accents))
  const intervalRef = useRef(null)

  useEffect(() => {
    const tick = () => {
      setBars(generateBars(baseRef.current, maxHeight, accents))
      const next = 100 + Math.random() * 100
      intervalRef.current = setTimeout(tick, next)
    }
    intervalRef.current = setTimeout(tick, 150)
    return () => clearTimeout(intervalRef.current)
  }, [maxHeight, accents])

  return (
    <div className={`flex gap-[3px] h-full items-end flex-1 overflow-hidden ${className}`}>
      {bars.map((bar, i) => (
        <Bar key={i} {...bar} />
      ))}
    </div>
  )
}
