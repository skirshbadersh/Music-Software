import { useState, useEffect, useRef } from 'react'

const lines = [
  { text: '> SYSTEM BOOT SEQUENCE INITIATED...', className: 'text-acid-green/80', delay: 300 },
  { text: '> INIT CONNECTION...', className: 'text-acid-green', delay: 250 },
  { text: '> HANDSHAKE VERIFIED', className: 'text-acid-cyan text-glow-cyan', delay: 200 },
  { text: '> CHECKING SYS REQS...', className: 'text-acid-green', delay: 350 },
  { text: '> RAM: ', className: 'text-acid-green', suffix: 'OK (16GB REQ)', suffixClass: 'text-acid-cyan', delay: 200 },
  { text: '> DSP_CORE: ', className: 'text-acid-green', suffix: 'INITIALIZED', suffixClass: 'text-acid-cyan', delay: 200 },
  { text: '> AUDIO_DRIVER: ', className: 'text-acid-green', suffix: 'ASIO/COREAUDIO DETECTED', suffixClass: 'text-acid-cyan', delay: 300 },
  { text: '> WARNING: UNSTABLE BUILD DETECTED', className: 'text-acid-magenta text-glow-magenta', delay: 800 },
  { text: '> OVERRIDE GRANTED.', className: 'text-acid-green', delay: 400 },
  { text: '> MOUNTING VIRTUAL FILESYSTEM...', className: 'text-acid-green', delay: 300 },
  { text: '> PAYLOAD READY [1.4GB]', className: 'text-acid-cyan', delay: 250 },
  { text: '> WAITING FOR USER INPUT...', className: 'text-acid-green', delay: 300 },
]

export default function Terminal() {
  const [visibleCount, setVisibleCount] = useState(0)
  const scrollRef = useRef(null)
  const doneTyping = visibleCount >= lines.length

  useEffect(() => {
    if (visibleCount >= lines.length) return

    const nextDelay = lines[visibleCount].delay
    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1)
    }, nextDelay)

    return () => clearTimeout(timer)
  }, [visibleCount])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [visibleCount])

  return (
    <div className="flex-1 border border-acid-green bg-black/80 shadow-neon flex flex-col p-4 font-mono text-sm overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center text-[10px] text-acid-green/70 border-b border-acid-border pb-2 mb-4 shrink-0">
        <span>&gt; TERMINAL_OUT</span>
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-acid-green/50" />
          <div className="w-2 h-2 bg-acid-green/50" />
          <div className="w-2 h-2 bg-acid-green text-glow" />
        </div>
      </div>

      {/* Terminal lines */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto flex flex-col gap-1 z-10 text-xs lg:text-sm">
        {lines.slice(0, visibleCount).map((line, i) => (
          <div key={i} className={line.className}>
            {line.text}
            {line.suffix && <span className={line.suffixClass}>{line.suffix}</span>}
          </div>
        ))}
        <div className="mt-2 flex items-center">
          <span className="text-acid-green mr-2">&gt;</span>
          <span className="w-2.5 h-4 bg-acid-green animate-blink inline-block shadow-[0_0_5px_#39ff14]" />
        </div>
      </div>
    </div>
  )
}
