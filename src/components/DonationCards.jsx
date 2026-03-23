import { useState } from 'react'

export default function DonationCards() {
  const [customAmount, setCustomAmount] = useState('')

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.08fr_1fr] gap-4 items-center w-full">
      {/* ONE-SHOT */}
      <div className="border border-acid-green/50 p-4 box-glow box-glow-hover flex flex-col relative group self-stretch xl:self-center">
        <div className="absolute top-0 right-0 bg-acid-green/20 px-2 py-0.5 text-[10px] border-b border-l border-acid-green/50">
          SEC_01
        </div>
        <h3 className="text-lg mb-1 text-acid-cyan group-hover:text-glow-cyan">// ONE-SHOT</h3>
        <div className="text-4xl font-bold text-glow mb-2">$25</div>
        <p className="text-acid-green/80 text-sm flex-1 mb-4">
          &gt; SINGLE BURST TRANSMISSION.<br />
          &gt; SUPPORTS CORE INFRASTRUCTURE.<br />
          &gt; GRANTS "SUPPORTER" ROLE IN MAINCOM_DISCORD.
        </p>
        <button
          className="w-full border border-acid-green py-2 text-base hover:bg-acid-green hover:text-black transition-colors font-bold uppercase hover-glitch whitespace-nowrap"
          data-text="EXECUTE_TRANSFER"
        >
          [ EXECUTE_TRANSFER ]
        </button>
      </div>

      {/* MONTHLY_SYNC — recommended */}
      <div className="border-2 border-acid-magenta/80 p-4 flex flex-col relative bg-acid-magenta/5 z-10 transition-all self-stretch recommended-pulse">
        <div className="absolute top-0 left-0 bg-acid-magenta text-black px-3 py-0.5 text-sm font-bold">
          RECOMMENDED_NODE
        </div>
        <h3 className="text-lg mb-1 text-acid-magenta text-glow-magenta mt-4">// MONTHLY_SYNC</h3>
        <div className="text-4xl font-bold text-glow-magenta mb-2">
          $5<span className="text-xl">/MO</span>
        </div>
        <p className="text-acid-green/90 text-sm flex-1 mb-4">
          &gt; CONTINUOUS CONNECTION MAINTAINED.<br />
          &gt; PAYS FOR MONTHLY SERVER RACK SPACE.<br />
          &gt; EARLY ACCESS TO BETA BUILDS.<br />
          &gt; EXCLUSIVE RACK EXTENSIONS.
        </p>
        <button className="w-full bg-acid-magenta text-black py-2 text-base hover:bg-white transition-colors font-bold uppercase shadow-[0_0_15px_#ff00ff] whitespace-nowrap">
          [ ESTABLISH_LINK ]
        </button>
      </div>

      {/* VARIABLE_INPUT */}
      <div className="border border-acid-green/50 p-4 box-glow box-glow-hover flex flex-col relative self-stretch xl:self-center">
        <div className="absolute top-0 right-0 bg-acid-green/20 px-2 py-0.5 text-[10px] border-b border-l border-acid-green/50">
          SEC_03
        </div>
        <h3 className="text-lg mb-1 text-acid-cyan">// VARIABLE_INPUT</h3>
        <div className="text-4xl font-bold text-acid-green/50 mb-2">$???</div>
        <p className="text-acid-green/80 text-sm flex-1 mb-3">
          &gt; DEFINED BY USER.<br />
          &gt; EVERY BYTE COUNTS.<br />
          &gt; ENTER CUSTOM VALUE IN TERMINAL BELOW.
        </p>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl text-acid-cyan">$</span>
          <input
            type="number"
            className="terminal-input text-2xl pb-1"
            placeholder="0.00"
            min="1"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
          />
        </div>
        <button
          className="w-full border border-acid-green py-2 text-base hover:bg-acid-green hover:text-black transition-colors font-bold uppercase hover-glitch whitespace-nowrap"
          data-text="TRANSMIT_DATA"
        >
          [ TRANSMIT_DATA ]
        </button>
      </div>
    </div>
  )
}
