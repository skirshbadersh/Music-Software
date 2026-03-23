import { useState, useEffect, useRef } from 'react'

const terminalLines = [
  { text: '> INIT SYNC_SEQ...', className: 'text-acid-green/50', delay: 300 },
  { text: '> HANDSHAKE VERIFIED', className: '', delay: 250 },
  { text: '> CHECKING SYS REQS...', className: '', delay: 300 },
  { text: '> RAM: OK (16GB REQ)', className: 'text-acid-green', delay: 200 },
  { text: '> CPU: WARNING (OVERCLOCK RECOMMENDED)', className: 'text-acid-magenta animate-pulse', delay: 700 },
  { text: '> DB_LOAD: SUCCESS [4.09S]', className: 'text-acid-cyan', delay: 300 },
]

const specs = [
  { label: 'ENGINE', value: '64-BIT FLOAT' },
  { label: 'MAX_SRATE', value: '384 kHz', color: 'text-acid-cyan' },
  { label: 'LATENCY', value: '~0.8ms MIN' },
  { label: 'PHASE_ALIGN', value: 'TRUE', color: 'text-acid-green' },
  { label: 'PLUGIN_FMT', value: 'VST3, AUv2' },
  { label: 'OS_TARGET', value: 'WIN11 / MAC_OSX', color: 'text-acid-magenta' },
  { label: 'GUI_RENDER', value: 'OPENGL / VULKAN' },
]

const dependencies = [
  { name: 'LIBSNDFILE (v1.0.31)' },
  { name: 'PORTAUDIO (v19.7.0)' },
  { name: 'FFTW3 (v3.3.10)' },
  { name: 'GLITCH_CORE_DLL (MISSING)', color: 'text-acid-magenta' },
]

export default function FeaturesTerminal() {
  const [visibleLines, setVisibleLines] = useState(0)
  const [visibleSpecs, setVisibleSpecs] = useState(0)
  const [showDeps, setShowDeps] = useState(false)
  const scrollRef = useRef(null)

  const allLinesShown = visibleLines >= terminalLines.length
  const allSpecsShown = visibleSpecs >= specs.length

  // Type terminal lines one by one
  useEffect(() => {
    if (visibleLines >= terminalLines.length) return
    const delay = terminalLines[visibleLines].delay
    const timer = setTimeout(() => setVisibleLines((c) => c + 1), delay)
    return () => clearTimeout(timer)
  }, [visibleLines])

  // After terminal lines done, type spec rows
  useEffect(() => {
    if (!allLinesShown) return
    if (visibleSpecs >= specs.length) return
    // Extra initial delay before specs start
    const delay = visibleSpecs === 0 ? 400 : 200
    const timer = setTimeout(() => setVisibleSpecs((c) => c + 1), delay)
    return () => clearTimeout(timer)
  }, [allLinesShown, visibleSpecs])

  // After specs done, show deps
  useEffect(() => {
    if (!allSpecsShown || !allLinesShown) return
    const timer = setTimeout(() => setShowDeps(true), 300)
    return () => clearTimeout(timer)
  }, [allSpecsShown, allLinesShown])

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [visibleLines, visibleSpecs, showDeps])

  return (
    <div className="flex-1 border border-acid-green bg-black p-3 relative flex flex-col overflow-hidden">
      <div className="absolute -top-[10px] left-2 bg-black px-2 text-xs text-acid-magenta tracking-widest">
        TERMINAL_OUT
      </div>

      <div ref={scrollRef} className="text-[10px] leading-relaxed overflow-y-auto flex-1 mt-2 pr-1">
        {terminalLines.slice(0, visibleLines).map((line, i) => (
          <div key={i} className={`mb-2 ${line.className}`}>{line.text}</div>
        ))}

        {allLinesShown && (
          <div className="mt-4 border-t border-dashed border-acid-green/30 pt-2">
            {visibleSpecs > 0 && (
              <div className="mb-2 font-bold uppercase text-white">&gt; ARCHITECTURE_SPECS:</div>
            )}
            <table className="w-full text-left">
              <tbody>
                {specs.slice(0, visibleSpecs).map((s) => (
                  <tr key={s.label}>
                    <td className="text-acid-green/70 py-1">{s.label}</td>
                    <td className={`text-right ${s.color || ''}`}>{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showDeps && (
          <div className="mt-4 border-t border-dashed border-acid-green/30 pt-2">
            <div className="mb-1 text-acid-green/50">&gt; DEPENDENCIES:</div>
            <ul className="list-none pl-2 space-y-1">
              {dependencies.map((d) => (
                <li key={d.name} className={d.color || ''}>- {d.name}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-2 flex items-center gap-2 text-xs border-t border-acid-green/30 pt-2">
        <span className="animate-blink">_</span>
        <span className="text-acid-green/50">AWAITING INPUT...</span>
      </div>
    </div>
  )
}
