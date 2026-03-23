import DocEntry from '../components/DocEntry'
import TelemetryPanel from '../components/TelemetryPanel'

const docs = [
  {
    number: '01',
    title: '// INSTALLATION & SETUP',
    description: 'Hardware requirements, OS compatibility matrices, ASIO/CoreAudio driver configuration, and initial environment boot sequence protocols.',
    volume: 'VOL_01.DAT',
    variant: 'cyan',
  },
  {
    number: '02',
    title: '// INTERFACE OVERVIEW',
    description: 'Understanding the primary workspace topology: arrangement view, mixer console routing, inspector panels, and customizing terminal command aliases.',
    volume: 'VOL_02.DAT',
    variant: 'magenta',
  },
  {
    number: '03',
    title: '// AUDIO ROUTING MAPS',
    description: 'Advanced signal flow diagrams. Configuring external inputs/outputs, setting up internal busses, parallel processing nodes, and sidechain telemetry.',
    volume: 'VOL_03.DAT',
    variant: 'cyan',
  },
  {
    number: '04',
    title: '// MIDI & INSTRUMENTS',
    description: 'Hardware controller mapping scripts, manipulating the hex-grid piano roll, and integrating third-party VST/AU sound generation modules.',
    volume: 'VOL_04.DAT',
    variant: 'magenta',
  },
  {
    number: '05',
    title: '// MODULATION MATRIX',
    description: 'Drawing non-linear automation curves, assigning global macro controls, and routing complex LFO signals to parameter endpoints.',
    volume: 'VOL_05.DAT',
    variant: 'cyan',
  },
  {
    number: '06',
    title: '// EXPORT & MASTERING',
    description: 'Offline bouncing protocols, multi-track stem rendering, dither algorithms, and final output formatting for various distribution networks.',
    volume: 'VOL_06.DAT',
    variant: 'magenta',
  },
]

export default function DocsPage() {
  return (
    <>
      {/* Center: doc entries list */}
      <section className="col-span-5 flex flex-col overflow-hidden">
        <div className="flex justify-between items-end mb-6 border-b border-acid-green/50 pb-2 sticky top-0 bg-black z-10 pt-2">
          <h2 className="text-2xl text-acid-cyan">&gt; DOCS_MANUAL // INDEX</h2>
          <span className="text-acid-green/50 text-[10px]">TOTAL_FILES: 06 // STATUS: COMPILED</span>
        </div>
        <div className="space-y-4 pb-8 overflow-y-auto pr-2">
          {docs.map((doc, i) => (
            <DocEntry key={doc.number} {...doc} animDelay={i * 150} />
          ))}
        </div>
      </section>

      {/* Right sidebar: telemetry */}
      <aside className="col-span-4 pl-2">
        <TelemetryPanel />
      </aside>
    </>
  )
}
