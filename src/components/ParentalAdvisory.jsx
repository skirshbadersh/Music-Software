/**
 * Parental Advisory badge with neon styling.
 *
 * @param {string} className - Additional CSS classes
 */
export default function ParentalAdvisory({ className = '' }) {
  return (
    <div className={`border-2 border-acid-green p-2 text-center w-[200px] flex flex-col justify-center bg-black z-20 shrink-0 shadow-neon ${className}`}>
      <div className="font-black text-lg tracking-widest leading-none text-glow">PARENTAL</div>
      <div className="font-black text-2xl tracking-widest leading-none text-glow mt-1">ADVISORY</div>
      <div className="font-normal text-xs tracking-[0.2em] mt-2 border-t border-acid-green pt-1">
        EXPLICIT AUDIO
      </div>
    </div>
  )
}
