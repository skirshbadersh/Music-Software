import ParentalAdvisory from './ParentalAdvisory'
import SpectralBars from './SpectralBars'

export default function SpectrumAnalyzer() {
  return (
    <footer className="mt-8 flex justify-between items-end h-32 border-t border-acid-border pt-4 z-10 shrink-0 relative w-full">
      <div className="absolute -top-3 left-0 bg-black px-2 text-[10px] text-acid-green/70">
        &gt; SPECTRAL ANALYSIS // CH_MASTER
      </div>
      <div className="absolute -top-3 right-0 bg-black px-2 text-[10px] text-acid-green/70">
        FREQ_RESP: 10Hz - 22kHz
      </div>

      <ParentalAdvisory className="h-full" />
      <SpectralBars className="ml-6 pr-2" />
    </footer>
  )
}
