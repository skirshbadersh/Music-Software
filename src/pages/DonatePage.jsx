import DonationCards from '../components/DonationCards'
import CryptoPanel from '../components/CryptoPanel'
import MetricsPanel from '../components/MetricsPanel'

export default function DonatePage() {
  return (
    <>
      {/* Center content area */}
      <section className="col-span-5 flex flex-col overflow-hidden pr-4">
        {/* Header */}
        <div className="mb-4">
          <h2 className="text-2xl text-glow-cyan mb-2 blink">
            &gt; INIT_DONATION_PROTOCOL.EXE
          </h2>
          <div className="border border-acid-cyan/50 p-3 box-glow bg-acid-cyan/5 relative">
            <div className="absolute -top-3 left-4 bg-black px-2 text-acid-cyan text-sm">
              SYSTEM_MSG
            </div>
            <p className="text-sm leading-relaxed">
              <span className="text-glow-magenta">SGNL_LOSS</span> IS FREE FOREVER. NO PAYWALLS. NO DRM.
              YOUR DONATIONS ARE THE DIRECT ENERGY SOURCE THAT KEEPS THE SERVERS RUNNING, THE SIGNAL ALIVE, AND DEVELOPMENT CYCLES ACTIVE.
              <br />
              <span className="text-acid-cyan">CHOOSE YOUR RESOURCE ALLOCATION PROTOCOL BELOW:</span>
            </p>
          </div>
        </div>

        {/* Donation tiers - flex-1 to fill remaining space */}
        <div className="flex-1 min-h-0 flex items-center">
          <DonationCards />
        </div>
      </section>

      {/* Right sidebar */}
      <aside className="col-span-4 flex flex-col gap-4 overflow-hidden">
        <CryptoPanel />
        <MetricsPanel />
      </aside>
    </>
  )
}
