export default function DocEntry({ number, title, description, volume, variant = 'cyan', animDelay = 0 }) {
  const isCyan = variant === 'cyan'
  const hoverBorder = isCyan ? 'hover:border-acid-cyan' : 'hover:border-acid-magenta'
  const numberBase = isCyan ? 'text-acid-magenta' : 'text-acid-cyan'
  const numberHover = isCyan ? 'group-hover:text-acid-cyan' : 'group-hover:text-acid-magenta'
  const titleHover = isCyan ? 'group-hover:text-acid-cyan' : 'group-hover:text-acid-magenta'
  const readBg = isCyan ? 'bg-acid-green' : 'bg-acid-magenta'
  const lineHover = isCyan ? 'group-hover:bg-acid-cyan' : 'group-hover:bg-acid-magenta'
  const volHover = isCyan ? 'group-hover:text-acid-cyan' : 'group-hover:text-acid-magenta'

  return (
    <button
      className={`w-full text-left border border-acid-green p-4 flex flex-col group hover:bg-acid-green/5 ${hoverBorder} transition-all relative overflow-hidden`}
      style={{
        opacity: 0,
        transform: 'translateY(20px)',
        animation: `featureCardIn 0.4s ease-out ${animDelay}ms forwards`,
      }}
    >
      <div className={`absolute top-0 right-0 px-2 py-1 ${readBg} text-black text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity`}>
        READ
      </div>
      <div className="flex items-center gap-3 mb-2">
        <div className={`text-3xl font-bold ${numberBase} opacity-50 group-hover:opacity-100 ${numberHover} transition-colors`}>
          {number}
        </div>
        <h3 className={`text-xl text-acid-green ${titleHover} transition-colors`}>{title}</h3>
      </div>
      <p className="text-acid-green/70 mb-4 pl-12 line-clamp-2">{description}</p>
      <div className="flex items-center gap-2 mt-auto pl-12">
        <div className={`h-[2px] w-16 bg-acid-green/30 ${lineHover}`} />
        <span className={`text-[10px] text-acid-green/50 ${volHover}`}>{volume}</span>
      </div>
    </button>
  )
}
