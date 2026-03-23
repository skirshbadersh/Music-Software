const hoverColors = {
  cyan: 'hover:border-acid-cyan',
  magenta: 'hover:border-acid-magenta',
  green: 'hover:border-acid-green',
  white: 'hover:border-white',
}

const iconHoverColors = {
  cyan: 'group-hover:text-acid-cyan',
  magenta: 'group-hover:text-acid-magenta',
  green: 'group-hover:text-white',
  white: 'group-hover:text-white',
}

const badgeHoverColors = {
  cyan: 'group-hover:border-acid-cyan/50',
  magenta: 'group-hover:border-acid-magenta/50',
  green: 'group-hover:border-acid-green/50',
  white: 'group-hover:border-white/50',
}

export default function FeatureCard({ icon, moduleId, title, description, hoverColor = 'green', fullWidth = false, animDelay = 0 }) {
  return (
    <div
      className={`border border-acid-green/40 p-5 bg-acid-dark hover:bg-acid-green/5 ${hoverColors[hoverColor]} transition-all group corner-accent flex flex-col justify-between min-h-[160px] ${fullWidth ? 'xl:col-span-2' : ''}`}
      style={{
        opacity: 0,
        transform: 'translateY(20px)',
        animation: `featureCardIn 0.4s ease-out ${animDelay}ms forwards`,
      }}
    >
      <div className="flex justify-between items-start mb-4">
        <svg
          className={`w-10 h-10 text-acid-green ${iconHoverColors[hoverColor]} transition-colors icon-glow-pulse`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          dangerouslySetInnerHTML={{ __html: icon }}
        />
        <span className={`text-[10px] text-acid-green/40 border border-acid-green/20 px-1 ${badgeHoverColors[hoverColor]}`}>
          {moduleId}
        </span>
      </div>
      <div>
        <h3 className="text-lg font-bold uppercase tracking-wider mb-2 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-xs text-acid-green/70 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
