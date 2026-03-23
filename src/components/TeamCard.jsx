export default function TeamCard({ initials, initialsColors, name, role, roleColor, roleBorderColor, hoverBorderColor, bio }) {
  return (
    <div className="border border-acid-green/30 p-5 bg-acid-green/5 hover:bg-acid-green/10 transition-all group relative overflow-hidden">
      <div className={`absolute inset-0 border-2 border-transparent ${hoverBorderColor} transition-colors pointer-events-none`} />
      <div className="flex items-start gap-5 mb-4 relative z-10">
        <div className="w-20 h-20 shrink-0 bg-black border-2 border-acid-green flex items-center justify-center text-3xl font-bold relative">
          <span className={`${initialsColors[0]} absolute -translate-x-1`}>{initials[0]}</span>
          <span className={`${initialsColors[1]} absolute translate-x-1`}>{initials[1]}</span>
        </div>
        <div>
          <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-acid-green transition-colors">
            {name}
          </h4>
          <div className={`text-sm ${roleColor} uppercase bg-current/10 inline-block px-2 py-0.5 border ${roleBorderColor}`}
            style={{ backgroundColor: `color-mix(in srgb, currentColor 10%, transparent)` }}
          >
            {role}
          </div>
        </div>
      </div>
      <p className="text-xl text-acid-green/80 relative z-10">{bio}</p>
    </div>
  )
}
