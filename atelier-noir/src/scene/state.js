export const mode = { current: 'hero' }
export const heroP = { current: 0 }
export const pieceP = { current: 0 }
export const stageP = { current: 0 }
export const drag = { current: 0 }
export const dragTarget = { current: 0 }
export const zoom = { current: 0 }
export const zoomTarget = { current: 0 }
export const pointer = { x: 0, y: 0 }
export const REDUCED =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
