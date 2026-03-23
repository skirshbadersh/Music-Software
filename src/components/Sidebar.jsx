import { NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { label: '> HOME_DASH', path: '/', status: '[ACTV]' },
  { label: '// ABOUT_SYS', path: '/about', status: '[IDLE]' },
  { label: '// DONATE_CORE', path: '/donate', status: '[IDLE]' },
  { label: '// FEATURES_LST', path: '/features', status: '[ OK ]' },
  { label: '// DOCS_MANUAL', path: '/docs', status: '[BETA]', cyan: true },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <div className="col-span-3 flex flex-col h-full">
      {/* Logo */}
      <div className="mb-10 text-glow">
        <h1 className="text-5xl lg:text-6xl font-bold tracking-tighter leading-none mb-2">
          SGNL_<br />LOSS
        </h1>
        <div className="text-[10px] text-acid-green/70 tracking-widest mt-2 border-t border-acid-border/50 pt-2">
          DAW_ENV // BUILD 8.0.8-BETA // STABLE
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col space-y-3 mb-auto">
        <div className="text-[10px] text-acid-green/50 mb-2">&gt; NAVIGATION_CTRL</div>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`group flex items-center justify-between p-2 border transition-all cursor-pointer ${
                isActive
                  ? 'border-acid-green bg-acid-green/10 text-glow'
                  : 'border-transparent hover:border-acid-border hover:bg-acid-green/5'
              }`}
            >
              <span className={isActive ? 'text-acid-green font-bold' : 'text-acid-green/70 group-hover:text-acid-green'}>
                {item.label}
              </span>
              <span
                className={`text-xs ${
                  isActive
                    ? 'text-acid-cyan text-glow-cyan'
                    : item.cyan
                      ? 'text-acid-cyan/50'
                      : 'text-acid-green/50'
                }`}
              >
                {isActive ? '[ACTV]' : item.status}
              </span>
            </NavLink>
          )
        })}
      </nav>

      {/* System Metrics */}
      <div className="mt-8 text-xs space-y-1">
        <div className="text-[10px] text-acid-green/50 mb-2 border-b border-acid-border/50 pb-1">
          &gt; SYSTEM_METRICS
        </div>
        <div className="flex justify-between">
          <span>USERS_ONLINE:</span> <span className="text-acid-cyan">14,092</span>
        </div>
        <div className="flex justify-between">
          <span>TRACKS_RNDR:</span> <span className="text-acid-cyan">2.4M</span>
        </div>
        <div className="flex justify-between">
          <span>LAST_COMMIT:</span> <span className="text-acid-green text-glow">a2f5a8b1</span>
        </div>
      </div>
    </div>
  )
}
