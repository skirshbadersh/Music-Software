import { useState, useEffect } from 'react'
import TeamCard from '../components/TeamCard'

const teamMembers = [
  {
    initials: ['G', 'W'],
    initialsColors: ['text-acid-magenta', 'text-acid-cyan'],
    name: 'GLITCH_WRANGLER',
    role: 'Lead Architect // DSP Destructor',
    roleColor: 'text-acid-cyan',
    roleBorderColor: 'border-acid-cyan/30',
    hoverBorderColor: 'group-hover:border-acid-magenta/50',
    bio: 'Specializes in buffer overflows and forced kernel panics as a form of synthesis. Believes pure sine waves are a myth propagated by the state.',
  },
  {
    initials: ['N', 'A'],
    initialsColors: ['text-acid-cyan', 'text-acid-green'],
    name: 'NOISE_ARCHITECT',
    role: 'UX/UI Desecration // Feedback Loops',
    roleColor: 'text-acid-magenta',
    roleBorderColor: 'border-acid-magenta/30',
    hoverBorderColor: 'group-hover:border-acid-cyan/50',
    bio: '"If it\'s easy to use, you aren\'t making art, you\'re doing data entry." Designed the interface to actively resist the user.',
  },
  {
    initials: ['B', 'O'],
    initialsColors: ['text-acid-green', 'text-acid-magenta'],
    name: 'BUFFER_OVERFLOW',
    role: 'Core Engine // Memory Leaks',
    roleColor: 'text-acid-green',
    roleBorderColor: 'border-acid-green/30',
    hoverBorderColor: 'group-hover:border-acid-green/50',
    bio: 'Responsible for the undocumented feature where the DAW occasionally sequences your system\'s cooling fan speed to generate polyrhythms.',
  },
]

const terminalLines = [
  { text: '> INIT CONNECTION...', className: 'text-acid-green/80', delay: 300 },
  { text: '> LOCATING MANIFESTO.DAT...', className: 'text-acid-green/80', delay: 350 },
  { text: '> PAYLOAD DECRYPTED [0.04s]', className: 'text-acid-green', delay: 250 },
  { text: '> LOADING TEAM_VECTORS...', className: 'text-acid-green', delay: 300 },
  { text: '> AUTH: CLEARANCE_LVL_5', className: 'text-acid-cyan', delay: 200 },
  { text: '> DECRYPTING BIOS...', className: 'text-acid-green', delay: 400 },
  { text: '> WARNING: CLASSIFIED DATA', className: 'text-acid-magenta animate-pulse', delay: 700 },
  { text: '> OVERRIDE ACCEPTED.', className: 'text-acid-green', delay: 300 },
  { text: '> RENDER_MODE: ACID', className: 'text-acid-cyan', delay: 250 },
]

function AboutTerminal() {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (visibleCount >= terminalLines.length) return
    const delay = terminalLines[visibleCount].delay
    const timer = setTimeout(() => setVisibleCount((c) => c + 1), delay)
    return () => clearTimeout(timer)
  }, [visibleCount])

  return (
    <div className="flex-1 border border-acid-green bg-black/80 shadow-neon flex flex-col p-4 font-mono text-sm overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />

      <div className="flex justify-between items-center text-[10px] text-acid-green/70 border-b border-acid-border pb-2 mb-4 shrink-0">
        <span>&gt; TERMINAL_OUT</span>
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-acid-green/50" />
          <div className="w-2 h-2 bg-acid-green/50" />
          <div className="w-2 h-2 bg-acid-green text-glow" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-1 z-10 text-xs lg:text-sm">
        {terminalLines.slice(0, visibleCount).map((line, i) => (
          <div key={i} className={line.className}>{line.text}</div>
        ))}
        <div className="mt-2 flex items-center">
          <span className="text-acid-green mr-2">&gt;</span>
          <span className="w-2.5 h-4 bg-acid-green animate-blink inline-block shadow-[0_0_5px_#39ff14]" />
        </div>
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      {/* Center content */}
      <section className="col-span-5 flex flex-col h-full overflow-y-auto pr-2 pb-4">
        {/* Manifesto */}
        <div className="border border-acid-green border-glow p-5 relative mb-6 bg-black/60">
          <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-acid-green" />
          <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-acid-green" />
          <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-acid-green" />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-acid-green" />

          <h2 className="text-lg font-bold mb-4 uppercase tracking-widest flex items-center gap-4">
            <span className="bg-acid-green text-black px-2 py-0.5">&gt; CORE_MANIFESTO.TXT</span>
          </h2>

          <div className="text-sm leading-relaxed space-y-4">
            <p className="text-acid-green border-l-4 border-acid-green pl-4">
              SGNL_LOSS WAS NOT BORN IN A SILICON VALLEY BOARDROOM. IT WAS EXTRACTED FROM THE SWEAT-DRENCHED WALLS OF BASEMENT NOISE SHOWS AND ILLEGAL WAREHOUSE RAVES.
            </p>
            <p className="text-acid-green/90 pl-4">
              WE REJECT THE LINEAR TIMELINE. WE REJECT THE PRISTINE, CLIPPED-AT-ZERO DIGITAL FALSEHOOD. AUDIO IS MEANT TO BLEED. IT IS MEANT TO TEAR. IT IS MEANT TO BE DESTROYED AND RESURRECTED.
            </p>
            <p className="text-acid-green/90 pl-4">
              THIS IS NOT A DAW. IT IS A DEMOLITION ENVIRONMENT FOR SOUND. ALGORITHMIC VIOLENCE AS A CREATIVE TOOL. IF YOUR CPU ISN'T SCREAMING, YOU AREN'T PUSHING HARD ENOUGH.
            </p>
          </div>
        </div>

        {/* Team section */}
        <div>
          <h3 className="text-lg font-bold mb-4 uppercase tracking-widest border-b border-acid-green/40 pb-2 text-acid-green/80">
            &gt; INIT_TEAM_VECTORS
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {teamMembers.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}

            {/* Recruiting card — empty module slot */}
            <a
              href="#"
              className="border-2 border-dashed border-acid-green/40 p-4 flex flex-col items-center justify-center text-center transition-all cursor-pointer group min-h-[140px] bg-acid-green/[0.02] hover:border-solid hover:border-acid-green hover:shadow-[0_0_15px_rgba(57,255,20,0.25)] hover:bg-acid-green/[0.06]"
            >
              <div className="text-4xl mb-1 leading-none font-light text-acid-green/50 group-hover:text-acid-green recruit-plus-pulse">+</div>
              <div className="text-[10px] text-acid-green/30 mb-2 tracking-widest">// SLOT_VACANT</div>
              <div className="text-base uppercase tracking-widest font-bold mb-1 text-acid-green/60 group-hover:text-acid-green">RECRUITING_CULTISTS</div>
              <div className="text-xs text-acid-green/40 group-hover:text-acid-green/80">Submit PRs at your own risk.</div>
            </a>
          </div>
        </div>
      </section>

      {/* Right panel: terminal */}
      <aside className="col-span-4 flex flex-col h-full overflow-hidden">
        <AboutTerminal />
      </aside>
    </>
  )
}
