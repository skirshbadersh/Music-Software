function WindowsIcon() {
  return (
    <svg className="w-6 h-6 fill-current group-hover:text-black text-acid-green" viewBox="0 0 24 24">
      <path d="M0,3.449L9.75,2.1v9.451H0V3.449z M10.25,2.029L24,0v11.551H10.25V2.029z M0,12.449h9.75v9.451L0,20.551V12.449z M10.25,12.449H24V24l-13.75-2.029V12.449z" />
    </svg>
  )
}

function MacIcon() {
  return (
    <svg className="w-6 h-6 fill-current group-hover:text-black text-acid-green" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
    </svg>
  )
}

function LinuxIcon() {
  return (
    <div className="w-6 h-6 flex items-center justify-center font-bold text-lg group-hover:text-black text-acid-green border-2 border-current rounded-sm">
      &gt;_
    </div>
  )
}

const platforms = [
  { name: 'WINDOWS', version: 'V0.0.8 .EXE', Icon: WindowsIcon },
  { name: 'MACOS', version: 'V0.0.8 .DMG', Icon: MacIcon },
  { name: 'LINUX', version: 'V0.0.8 .APPIM', Icon: LinuxIcon },
]

export default function DownloadButtons() {
  return (
    <div className="shrink-0 flex flex-col gap-3">
      <div className="text-[10px] text-center text-acid-green/70 border-b border-acid-border pb-2">
        FREE LICENSE // USE AT OWN RISK
      </div>

      {platforms.map((p) => (
        <button
          key={p.name}
          className="group w-full border border-acid-green p-3 flex items-center justify-between hover:bg-acid-green hover:text-black transition-colors duration-200"
        >
          <div className="flex items-center gap-4">
            <p.Icon />
            <div className="text-left">
              <div className="font-bold tracking-wider text-sm group-hover:font-black">{p.name}</div>
            </div>
          </div>
          <div className="text-xs opacity-70 group-hover:opacity-100 font-bold">{p.version}</div>
        </button>
      ))}
    </div>
  )
}
