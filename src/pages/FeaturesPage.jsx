import { useState, useEffect, useRef } from 'react'
import FeatureCard from '../components/FeatureCard'
import FeaturesTerminal from '../components/FeaturesTerminal'
import DownloadButtons from '../components/DownloadButtons'

const features = [
  {
    moduleId: 'MOD.01',
    title: 'Non-Linear Arrangement',
    description: 'Break timeline constraints. Trigger patterns, loop regions asynchronously, and sequence blocks dynamically on a freeform canvas.',
    hoverColor: 'cyan',
    icon: '<rect x="3" y="3" width="6" height="6"/><rect x="15" y="3" width="6" height="6"/><rect x="9" y="15" width="6" height="6"/><path d="M6 9v3a3 3 0 003 3h6a3 3 0 003-3V9"/><path d="M12 15v6"/>',
  },
  {
    moduleId: 'MOD.02',
    title: 'Destructive Editing',
    description: 'Commit to the audio. Print FX directly to waveforms at sample level. Irreversible operations for forced creative decisions. No undo history.',
    hoverColor: 'magenta',
    icon: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88"/><path d="M14.47 14.48L20 20"/><path d="M8.12 8.12L12 12"/>',
  },
  {
    moduleId: 'MOD.03',
    title: 'VST3 / AU Hosting',
    description: 'Full compatibility with 64-bit VST3 and Audio Unit architectures. Sandboxed processing to prevent host crashes during unstable plugin states.',
    hoverColor: 'white',
    icon: '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><path d="M9 9h6v6H9z"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 14h3"/><path d="M1 9h3"/><path d="M1 14h3"/>',
  },
  {
    moduleId: 'MOD.04',
    title: 'Procedural Noise Gen',
    description: 'Mathematical chaos synthesis. Generate textures from White to Violet noise, perlin fractals, and circuit-bent algorithmic static generators.',
    hoverColor: 'cyan',
    icon: '<path d="M3 12h2l2-6 3 12 4-15 3 12 2-6h2" stroke-linejoin="round"/><circle cx="12" cy="12" r="10" stroke-dasharray="4 4"/>',
  },
  {
    moduleId: 'MOD.05',
    title: 'Spectral Warping',
    description: 'FFT-based manipulation. Smear frequencies, isolate harmonics, and morph temporal envelopes independently of pitch. Real-time resynthesis.',
    hoverColor: 'magenta',
    icon: '<path d="M2 12c4-8 8-8 10 0s6 8 10 0" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 12c4 8 8 8 10 0s6-8 10 0" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/><line x1="12" y1="3" x2="12" y2="21" stroke-dasharray="2 2"/>',
  },
  {
    moduleId: 'MOD.06',
    title: 'Unlimited Busses',
    description: 'Infinite routing matrices. Feedback loops permitted. Create complex sub-mix architectures without artificial software limitations. CPU defines limits.',
    hoverColor: 'white',
    icon: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m-6-4h6m2 2h6m-6-4h6m2 6h6m-6-4h6" stroke-linecap="round"/>',
  },
  {
    moduleId: 'MOD.07',
    title: 'MIDI Protocol V2 Integration',
    description: 'Full MPE (MIDI Polyphonic Expression) support. High-resolution velocity, per-note pitch bend, and complex articulation routing. Bi-directional controller feedback mapping standard built-in.',
    hoverColor: 'cyan',
    fullWidth: true,
    icon: '<rect x="2" y="4" width="20" height="16" rx="2"/><line x1="6" y1="4" x2="6" y2="12"/><line x1="10" y1="4" x2="10" y2="12"/><line x1="14" y1="4" x2="14" y2="12"/><line x1="18" y1="4" x2="18" y2="12"/><line x1="2" y1="12" x2="22" y2="12"/><circle cx="12" cy="17" r="1.5" fill="currentColor"/><circle cx="8" cy="17" r="1.5" fill="currentColor"/><circle cx="16" cy="17" r="1.5" fill="currentColor"/>',
  },
]

function ItemsCounter() {
  const [count, setCount] = useState(0)
  const target = 7
  const rafRef = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    const duration = 500
    const animate = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed = timestamp - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [])

  return (
    <div className="text-xs border border-acid-green px-2 py-1 bg-acid-green/10">
      ITEMS: {String(count).padStart(2, '0')}
    </div>
  )
}

export default function FeaturesPage() {
  return (
    <>
      {/* Center content: feature grid */}
      <section className="col-span-5 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <div className="mb-4 flex justify-between items-end border-b border-acid-border pb-2">
          <div>
            <h2 className="text-xl uppercase tracking-widest text-acid-green">
              &gt;&nbsp;CORE_CAPABILITIES
            </h2>
            <div className="text-xs text-acid-green/60">
              MODULE: SHOWCASE_GRID // DISPLAY: ACTIVE
            </div>
          </div>
          <ItemsCounter />
        </div>

        {/* Feature cards grid */}
        <div className="flex-1 overflow-y-auto pr-2 pb-4">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <FeatureCard key={f.moduleId} {...f} animDelay={i * 150} />
            ))}
          </div>
        </div>
      </section>

      {/* Right sidebar: terminal + downloads */}
      <aside className="col-span-4 flex flex-col gap-4 h-full overflow-hidden">
        <FeaturesTerminal />
        <DownloadButtons />
      </aside>
    </>
  )
}
