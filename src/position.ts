// Both pointer coordinates and submenu anchors use viewport coordinates.
export function fitAxis(start: number, reverse: number, size: number, limit: number) {
  const edge = 6
  const end = limit - size - edge
  if (start <= end) return Math.max(edge, start)
  return Math.max(edge, reverse >= edge ? Math.min(reverse, end) : end)
}
