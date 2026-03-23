import { useRef, useEffect, useCallback, useState } from 'react'

const NUM_POINTS = 40
const VIEW_W = 800
const VIEW_H = 400
const CENTER = VIEW_H / 2
const TRAIL_COUNT = 4

function lerp(a, b, t) {
  return a + (b - a) * t
}

// Speech envelope states
const STATE_TALKING = 0
const STATE_PAUSE = 1

// Mic states
const MIC_OFF = 'off'
const MIC_ACTIVE = 'active'
const MIC_DENIED = 'denied'

export default function WaveformDisplay() {
  const greenPathRef = useRef(null)
  const cyanPathRef = useRef(null)
  const greenTrailRefs = useRef([])
  const cyanTrailRefs = useRef([])
  const rafRef = useRef(null)
  const greenPoints = useRef(Array.from({ length: NUM_POINTS }, () => CENTER))
  const cyanPoints = useRef(Array.from({ length: NUM_POINTS }, () => CENTER))
  const greenTargets = useRef(Array.from({ length: NUM_POINTS }, () => CENTER))
  const cyanTargets = useRef(Array.from({ length: NUM_POINTS }, () => CENTER))
  const greenTrailHistory = useRef([])
  const cyanTrailHistory = useRef([])
  const lastTargetUpdate = useRef(0)
  const frameCount = useRef(0)

  // Speech sim state
  const speechState = useRef(STATE_TALKING)
  const stateTimer = useRef(0)
  const phraseEnvelope = useRef(0)
  const phrasePhase = useRef(0)
  const phraseDuration = useRef(2500)

  // Mic state
  const [micState, setMicState] = useState(MIC_OFF)
  const micActive = useRef(false)
  const analyserRef = useRef(null)
  const timeDomainData = useRef(null)
  const freqData = useRef(null)
  const audioCtxRef = useRef(null)
  const streamRef = useRef(null)
  // Circular buffer for cyan delay
  const cyanDelayBuffer = useRef([])
  const CYAN_DELAY_FRAMES = 6

  // Init first phrase
  useEffect(() => {
    speechState.current = STATE_TALKING
    stateTimer.current = 2000 + Math.random() * 2000
    phraseDuration.current = stateTimer.current
    phrasePhase.current = 0
  }, [])

  const generateSpeechTargets = useCallback((targets, envelope, isSecondary = false) => {
    const amp = envelope * (isSecondary ? 0.6 : 1.0)
    for (let i = 0; i < targets.length; i++) {
      const t = i / (targets.length - 1)
      const edgeFade = Math.sin(t * Math.PI)
      const baseAmp = amp * edgeFade
      if (baseAmp < 0.05) {
        targets[i] = CENTER + (Math.random() - 0.5) * 8
      } else {
        const syllableFreq = 3 + Math.random() * 2
        const syllable = Math.sin(t * Math.PI * syllableFreq + Math.random() * 0.5)
        const detail = Math.sin(t * Math.PI * (8 + Math.random() * 6)) * 0.3
        const combined = syllable * 0.7 + detail + (Math.random() - 0.5) * 0.4
        const maxDeviation = VIEW_H * 0.4 * baseAmp
        targets[i] = CENTER + combined * maxDeviation
      }
    }
  }, [])

  const readMicWaveform = useCallback((targets) => {
    if (!analyserRef.current || !timeDomainData.current) return
    analyserRef.current.getByteTimeDomainData(timeDomainData.current)
    const bufLen = timeDomainData.current.length
    for (let i = 0; i < targets.length; i++) {
      // Sample from analyser buffer, spread across NUM_POINTS
      const idx = Math.floor((i / targets.length) * bufLen)
      // Convert 0-255 byte to -1..+1
      const sample = (timeDomainData.current[idx] - 128) / 128
      // Map to Y: ±40% of half-height
      targets[i] = CENTER + sample * VIEW_H * 0.4
    }
  }, [])

  const readMicFrequency = useCallback((targets) => {
    if (!analyserRef.current || !freqData.current) return
    analyserRef.current.getByteFrequencyData(freqData.current)
    const bufLen = freqData.current.length
    for (let i = 0; i < targets.length; i++) {
      const idx = Math.floor((i / targets.length) * bufLen)
      // freq data is 0-255, map to waveform-like displacement
      const val = freqData.current[idx] / 255
      // Create a wave-like pattern from frequency magnitudes
      const sign = (i % 2 === 0) ? 1 : -1
      targets[i] = CENTER + sign * val * VIEW_H * 0.35
    }
  }, [])

  const buildPathString = useCallback((points) => {
    const step = VIEW_W / (points.length - 1)
    let d = `M 0 ${CENTER}`
    for (let i = 0; i < points.length; i++) {
      const x = Math.round(i * step)
      const y = Math.round(points[i])
      if (i === 0) {
        d += ` L ${x} ${y}`
      } else {
        const prevX = Math.round((i - 1) * step)
        const prevY = Math.round(points[i - 1])
        const cpX = (prevX + x) / 2
        d += ` Q ${cpX} ${prevY} ${x} ${y}`
      }
    }
    d += ` L ${VIEW_W} ${CENTER}`
    return d
  }, [])

  // Toggle mic
  const toggleMic = useCallback(async () => {
    if (micActive.current) {
      // Turn off mic
      micActive.current = false
      setMicState(MIC_OFF)
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
        streamRef.current = null
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
        audioCtxRef.current = null
      }
      analyserRef.current = null
      timeDomainData.current = null
      freqData.current = null
      cyanDelayBuffer.current = []
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      audioCtxRef.current = ctx
      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      analyser.smoothingTimeConstant = 0.6
      source.connect(analyser)
      analyserRef.current = analyser
      timeDomainData.current = new Uint8Array(analyser.fftSize)
      freqData.current = new Uint8Array(analyser.frequencyBinCount)
      cyanDelayBuffer.current = []
      micActive.current = true
      setMicState(MIC_ACTIVE)
    } catch {
      micActive.current = false
      setMicState(MIC_DENIED)
    }
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
      }
    }
  }, [])

  // Main animation loop
  useEffect(() => {
    let lastTimestamp = 0

    const animate = (timestamp) => {
      const dt = lastTimestamp ? timestamp - lastTimestamp : 16
      lastTimestamp = timestamp

      if (micActive.current && analyserRef.current) {
        // ── MIC MODE ──
        readMicWaveform(greenTargets.current)

        // Push current green snapshot to delay buffer for cyan
        cyanDelayBuffer.current.push([...greenTargets.current])
        if (cyanDelayBuffer.current.length > CYAN_DELAY_FRAMES) {
          const delayed = cyanDelayBuffer.current.shift()
          for (let i = 0; i < cyanTargets.current.length; i++) {
            cyanTargets.current[i] = delayed[i]
          }
        }
      } else {
        // ── SIMULATED SPEECH MODE ──
        stateTimer.current -= dt
        if (stateTimer.current <= 0) {
          if (speechState.current === STATE_TALKING) {
            speechState.current = STATE_PAUSE
            stateTimer.current = 400 + Math.random() * 800
          } else {
            speechState.current = STATE_TALKING
            stateTimer.current = 1800 + Math.random() * 2500
            phraseDuration.current = stateTimer.current
            phrasePhase.current = 0
          }
        }

        if (speechState.current === STATE_TALKING) {
          phrasePhase.current = 1 - (stateTimer.current / phraseDuration.current)
          const p = phrasePhase.current
          let env
          if (p < 0.08) env = p / 0.08
          else if (p > 0.85) env = (1 - p) / 0.15
          else env = 0.6 + 0.4 * Math.sin(p * Math.PI * 3) * Math.sin(p * Math.PI)
          env *= 0.85 + Math.random() * 0.15
          phraseEnvelope.current = Math.max(0, Math.min(1, env))
        } else {
          phraseEnvelope.current = lerp(phraseEnvelope.current, 0.02, 0.15)
        }

        if (timestamp - lastTargetUpdate.current > 60) {
          generateSpeechTargets(greenTargets.current, phraseEnvelope.current)
          generateSpeechTargets(cyanTargets.current, phraseEnvelope.current, true)
          lastTargetUpdate.current = timestamp
        }
      }

      // Smooth interpolation
      const smoothing = micActive.current ? 0.35 : 0.18
      const cyanSmoothing = micActive.current ? 0.25 : smoothing * 0.6
      for (let i = 0; i < NUM_POINTS; i++) {
        greenPoints.current[i] = lerp(greenPoints.current[i], greenTargets.current[i], smoothing)
        cyanPoints.current[i] = lerp(cyanPoints.current[i], cyanTargets.current[i], cyanSmoothing)
      }

      const greenPath = buildPathString(greenPoints.current)
      const cyanPath = buildPathString(cyanPoints.current)

      frameCount.current++
      if (frameCount.current % 3 === 0) {
        greenTrailHistory.current.unshift(greenPath)
        cyanTrailHistory.current.unshift(cyanPath)
        if (greenTrailHistory.current.length > TRAIL_COUNT) greenTrailHistory.current.pop()
        if (cyanTrailHistory.current.length > TRAIL_COUNT) cyanTrailHistory.current.pop()
      }

      for (let t = 0; t < TRAIL_COUNT; t++) {
        if (greenTrailRefs.current[t] && greenTrailHistory.current[t]) {
          greenTrailRefs.current[t].setAttribute('d', greenTrailHistory.current[t])
        }
        if (cyanTrailRefs.current[t] && cyanTrailHistory.current[t]) {
          cyanTrailRefs.current[t].setAttribute('d', cyanTrailHistory.current[t])
        }
      }

      if (greenPathRef.current) greenPathRef.current.setAttribute('d', greenPath)
      if (cyanPathRef.current) cyanPathRef.current.setAttribute('d', cyanPath)

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [generateSpeechTargets, readMicWaveform, buildPathString])

  const trailOpacities = [0.25, 0.15, 0.08, 0.04]
  const trailWidths = [2.2, 1.6, 1, 0.6]
  const cyanTrailWidths = [0.8, 0.6, 0.4, 0.2]
  const flatPath = `M 0 ${CENTER} L ${VIEW_W} ${CENTER}`

  const micLabel =
    micState === MIC_ACTIVE
      ? '[ DISABLE_MIC ]'
      : micState === MIC_DENIED
        ? '[ MIC_DENIED ]'
        : '[ ENABLE_MIC_INPUT ]'

  const micColor =
    micState === MIC_ACTIVE
      ? 'text-acid-cyan text-glow-cyan'
      : micState === MIC_DENIED
        ? 'text-acid-magenta text-glow-magenta'
        : 'text-acid-green/50 hover:text-acid-green hover:text-glow'

  return (
    <div className="col-span-5 relative flex items-center justify-center border border-acid-border bg-acid-dark/50 shadow-neon overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(#39ff14 1px, transparent 1px), linear-gradient(90deg, #39ff14 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Crosshair overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-0 opacity-30 pointer-events-none">
        <div className="w-full h-[1px] bg-acid-green" />
        <div className="h-full w-[1px] bg-acid-green absolute" />
        <div className="w-32 h-32 border border-acid-green rounded-full absolute" />
      </div>

      {/* Waveform SVG */}
      <svg
        className="w-full h-full relative z-10 svg-neon"
        viewBox="0 0 800 400"
        preserveAspectRatio="none"
      >
        {/* Green ghost trails */}
        {trailOpacities.map((_, i) => (
          <path
            key={`green-trail-${i}`}
            ref={(el) => (greenTrailRefs.current[TRAIL_COUNT - 1 - i] = el)}
            d={flatPath}
            fill="none"
            stroke="#39ff14"
            strokeWidth={trailWidths[TRAIL_COUNT - 1 - i]}
            strokeOpacity={trailOpacities[TRAIL_COUNT - 1 - i]}
            strokeLinejoin="round"
          />
        ))}

        {/* Green main path */}
        <path
          ref={greenPathRef}
          d={flatPath}
          fill="none"
          stroke="#39ff14"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Cyan ghost trails */}
        {trailOpacities.map((_, i) => (
          <path
            key={`cyan-trail-${i}`}
            ref={(el) => (cyanTrailRefs.current[TRAIL_COUNT - 1 - i] = el)}
            d={flatPath}
            fill="none"
            stroke="#00ffff"
            strokeWidth={cyanTrailWidths[TRAIL_COUNT - 1 - i]}
            strokeOpacity={trailOpacities[TRAIL_COUNT - 1 - i] * 0.4}
            strokeLinejoin="round"
          />
        ))}

        {/* Cyan main path */}
        <path
          ref={cyanPathRef}
          d={flatPath}
          fill="none"
          stroke="#00ffff"
          strokeWidth="1"
          strokeOpacity="0.4"
          strokeLinejoin="round"
        />
      </svg>

      {/* Top-left labels */}
      <div className="absolute top-4 left-4 text-[10px] text-acid-green/70 z-20">
        <div>CH_01: MASTER_OUT</div>
        <div>AMP: <span className="text-acid-cyan">0.85</span></div>
        <div>PHASE: <span className="text-acid-green">LOCKED</span></div>
      </div>

      {/* Bottom-left: mic toggle */}
      <div className="absolute bottom-4 left-4 text-[10px] text-acid-green/70 z-20 flex items-center gap-3">
        <span>SRC: <span className={micState === MIC_ACTIVE ? 'text-acid-cyan' : 'text-acid-green'}>{micState === MIC_ACTIVE ? 'MIC_LIVE' : 'SIM_VOICE'}</span></span>
        <button
          onClick={toggleMic}
          className={`text-[10px] cursor-pointer transition-all border border-acid-green/20 px-1.5 py-0.5 bg-black/60 hover:border-acid-green hover:shadow-[0_0_6px_rgba(57,255,20,0.4)] ${micColor}`}
        >
          {micLabel}
        </button>
      </div>

      {/* Bottom-right labels */}
      <div className="absolute bottom-4 right-4 text-[10px] text-acid-green/70 text-right">
        <div>SWEEP_RATE: 120Hz</div>
        <div>RESOLUTION: 24BIT</div>
      </div>
    </div>
  )
}
