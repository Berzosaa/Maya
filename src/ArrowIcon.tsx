type Direction = 'diagonal' | 'down' | 'left' | 'right'

const paths: Record<Direction, string> = {
  diagonal: 'M4 12 12 4M5 4h7v7',
  down: 'M8 3v10m-4-4 4 4 4-4',
  left: 'M13 8H3m4-4L3 8l4 4',
  right: 'M3 8h10M9 4l4 4-4 4',
}

export function ArrowIcon({ direction = 'diagonal' }: { direction?: Direction }) {
  return <span className="site-arrow" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d={paths[direction]} /></svg></span>
}
