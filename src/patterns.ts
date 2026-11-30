// Resonance: target positions for the sculpture cubes, relative to the sculpture centre.
// Shapes come from Argent's Unreal "Cube Particles" visualizer: Gather, Branch, Lattice, Ring.

type P = { x: number; y: number; z: number }

const v = (x: number, y: number, z: number): P => ({ x, y, z })
const add = (a: P, b: P): P => v(a.x + b.x, a.y + b.y, a.z + b.z)
const mul = (a: P, s: number): P => v(a.x * s, a.y * s, a.z * s)
const len = (a: P): number => Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z)
const lerp = (a: P, b: P, t: number): P => v(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t)

/** Deterministic pseudo-random so every client builds the same shapes. */
function seeded(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

/** Spread n points along a list of segments, proportional to segment length. */
function alongSegments(segs: [P, P][], n: number, skipEnds: boolean): P[] {
  const total = segs.reduce((acc, [a, b]) => acc + len(add(b, mul(a, -1))), 0)
  const out: P[] = []
  let carry = 0
  for (const [a, b] of segs) {
    const l = len(add(b, mul(a, -1)))
    const exact = (l / total) * n + carry
    const k = Math.floor(exact)
    carry = exact - k
    for (let i = 0; i < k; i++) {
      const t = skipEnds ? (i + 1) / (k + 1) : (i + 0.5) / k
      out.push(lerp(a, b, t))
    }
  }
  while (out.length < n) out.push(segs[out.length % segs.length][0])
  return out.slice(0, n)
}

export function gather(n: number, r = 1.4): P[] {
  const out: P[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n
    const rr = Math.sqrt(1 - y * y)
    const phi = i * golden
    out.push(v(Math.cos(phi) * rr * r, y * r, Math.sin(phi) * rr * r))
  }
  return out
}

export function branch(n: number): P[] {
  const segs: [P, P][] = []
  const grow = (from: P, dir: P, length: number, depth: number, twist: number) => {
    const to = add(from, mul(dir, length))
    segs.push([from, to])
    if (depth === 0) return
    for (let k = 0; k < 3; k++) {
      const yaw = twist + (k * 2 * Math.PI) / 3
      const tilt = 0.62
      // new direction: tilt the parent direction outward around a yaw angle
      const side = v(Math.cos(yaw), 0, Math.sin(yaw))
      const nd = add(mul(dir, Math.cos(tilt)), mul(side, Math.sin(tilt)))
      const nl = len(nd)
      grow(to, mul(nd, 1 / nl), length * 0.62, depth - 1, twist + 0.7)
    }
  }
  grow(v(0, -2.6, 0), v(0, 1, 0), 1.7, 3, 0)
  // scale up and centre the tree on the sculpture
  return alongSegments(segs, n, false).map((p) => v(p.x * 1.4, p.y * 1.3 + 0.8, p.z * 1.4))
}

export function lattice(n: number): P[] {
  // Ten nodes and twenty-two paths (Sephirot), drawn in a vertical plane.
  const s = 1.15
  const nodes: P[] = [
    v(0, 0, 0), v(1, -0.58, 0), v(-1, -0.58, 0), v(1, -1.73, 0), v(-1, -1.73, 0),
    v(0, -2.31, 0), v(1, -2.89, 0), v(-1, -2.89, 0), v(0, -3.46, 0), v(0, -4.62, 0)
  ].map((p) => v(p.x * s, (p.y + 2.31) * s, 0))
  const paths: [number, number][] = [
    [0, 1], [0, 2], [0, 5], [1, 2], [1, 5], [1, 3], [2, 5], [2, 4], [3, 4], [3, 5], [3, 6],
    [4, 5], [4, 7], [5, 6], [5, 8], [5, 7], [6, 7], [6, 8], [6, 9], [7, 8], [7, 9], [8, 9]
  ]
  const out = nodes.slice()
  const rest = alongSegments(
    paths.map(([a, b]) => [nodes[a], nodes[b]] as [P, P]),
    n - nodes.length,
    true
  )
  return out.concat(rest)
}

export function ring(n: number, r = 2.5): P[] {
  const out: P[] = []
  const tilt = 0.35
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 * 0.96 // small gap: the serpent's head and tail
    const p = v(Math.cos(a) * r, Math.sin(a * 3) * 0.15, Math.sin(a) * r)
    // tilt around X
    out.push(v(p.x, p.y * Math.cos(tilt) - p.z * Math.sin(tilt), p.y * Math.sin(tilt) + p.z * Math.cos(tilt)))
  }
  return out
}

export function drift(n: number): P[] {
  const rnd = seeded(2109)
  const out: P[] = []
  for (let i = 0; i < n; i++) {
    const u = rnd() * 2 - 1
    const t = rnd() * Math.PI * 2
    const r = 1.2 + rnd() * 2.2
    const q = Math.sqrt(1 - u * u)
    out.push(v(q * Math.cos(t) * r, u * r * 0.7, q * Math.sin(t) * r))
  }
  return out
}

/** One seed per cube, used for drift noise and per-cube size. */
export function seeds(n: number): number[] {
  const rnd = seeded(77)
  return Array.from({ length: n }, () => rnd())
}
