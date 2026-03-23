export default function StatusBar() {
  return (
    <header className="flex justify-between items-center text-xs pb-3 border-b border-acid-border mb-6 z-10 w-full shrink-0">
      <div className="flex gap-4">
        <span className="flex items-center gap-2">
          <div className="w-2 h-2 bg-acid-green rounded-full animate-pulse" />
          SYS.OP // RUNNING
        </span>
        <span className="text-acid-green/60 hidden md:inline">UPTIME: 99.99%</span>
      </div>
      <div className="flex gap-8">
        <span>
          MEM: <span className="text-acid-cyan">0X7FFF5FBFF4A8</span>
        </span>
        <span>
          CPU_LOAD: <span className="text-acid-green text-glow">OPTIMAL</span>
        </span>
        <span>
          NET: <span className="text-acid-cyan text-glow-cyan">CONNECTED</span>
        </span>
      </div>
    </header>
  )
}
