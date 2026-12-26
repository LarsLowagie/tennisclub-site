// What this is: the club's own picture: a tennis court seen from above, drawn in code (SVG), with a
// ball on its way over the net. It is sharp at every size and needs no photo and no licence. It is only
// decoration, so screen readers skip it (aria-hidden). Its colours are the tokens in globals.css.
export function CourtDrawing({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 220" aria-hidden="true" className={className} fill="none">
      <g className="stroke-canvas" strokeWidth="3">
        <rect x="20" y="20" width="360" height="180" />
        {/* The singles lines, the service lines and the line between the service boxes. */}
        <path d="M20 42H380M20 178H380M105 42V178M295 42V178M105 110H295M20 110h9M371 110h9" />
      </g>
      {/* The net reaches past the sidelines. */}
      <path d="M200 8V212" className="stroke-canvas" strokeWidth="5" strokeDasharray="4 3" />
      <path d="M62 150Q190 20 330 84" className="stroke-mint" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
      <circle cx="330" cy="84" r="9" className="fill-mint" />
    </svg>
  )
}
