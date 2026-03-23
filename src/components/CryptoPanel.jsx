import { useState, useEffect, useRef } from 'react'

const HEX_CHARS = '0123456789abcdefABCDEF'
const SCRAMBLE_DURATION = 1000
const SCRAMBLE_FPS = 50

const cryptoAddresses = [
  {
    name: 'BITCOIN [BTC]',
    colorClass: 'text-glow-magenta font-bold',
    address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    textSize: 'text-xs',
  },
  {
    name: 'ETHEREUM [ETH]',
    colorClass: 'text-acid-cyan font-bold text-glow-cyan',
    address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    textSize: 'text-xs',
  },
  {
    name: 'MONERO [XMR]',
    colorClass: 'text-acid-green font-bold text-glow',
    address: '44AFFq5kSiGBoZ4NMDwYtN18obc8AemS33DBLWs3H7otXft3XjrpDtQGv7SqSsaBYBb98uNbr2VBBEt7f2wfn3RVGQBEP3A',
    textSize: 'text-[10px]',
  },
]

function scrambleAddress(real, progress) {
  const chars = real.split('')
  return chars.map((ch, i) => {
    // Characters resolve left to right based on progress
    const charThreshold = i / chars.length
    if (progress > charThreshold) return ch
    return HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)]
  }).join('')
}

export default function CryptoPanel() {
  const [displayAddresses, setDisplayAddresses] = useState(
    cryptoAddresses.map(() => '')
  )
  const startTime = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    startTime.current = performance.now()

    intervalRef.current = setInterval(() => {
      const elapsed = performance.now() - startTime.current
      const progress = Math.min(elapsed / SCRAMBLE_DURATION, 1)

      setDisplayAddresses(
        cryptoAddresses.map((c) => scrambleAddress(c.address, progress))
      )

      if (progress >= 1) clearInterval(intervalRef.current)
    }, 1000 / SCRAMBLE_FPS)

    return () => clearInterval(intervalRef.current)
  }, [])

  const handleCopy = (address) => {
    navigator.clipboard.writeText(address)
  }

  return (
    <div className="border border-acid-green/30 p-3 box-glow">
      <div className="text-xs text-acid-green/50 mb-2 pb-1 border-b border-acid-green/30">
        &gt; CRYPTO_NODES // DECENTRALIZED
      </div>
      <div className="space-y-3">
        {cryptoAddresses.map((crypto, i) => (
          <div key={crypto.name}>
            <div className="flex justify-between items-end mb-1">
              <span className={crypto.colorClass + ' text-sm'}>{crypto.name}</span>
              <span
                className="bracket-btn text-xs hover:text-white cursor-pointer"
                onClick={() => handleCopy(crypto.address)}
              >
                CPY
              </span>
            </div>
            <div className={`bg-acid-green/10 p-1.5 ${crypto.textSize} break-all font-mono text-acid-cyan border border-acid-green/20`}>
              {displayAddresses[i]}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
