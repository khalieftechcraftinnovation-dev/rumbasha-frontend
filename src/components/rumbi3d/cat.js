let o, l, h, c // variabel scratch yang dipakai bersama oleh sampler SDF di bawah
import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  Euler,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  Matrix3,
  Matrix4,
  Mesh,
  MeshPhysicalMaterial,
  Object3D,
  Quaternion,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  TubeGeometry,
  Vector3
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
let sm = {
    main: '#F78433',
    secondary: '#E36A20',
    cream: '#FFE7CF',
    earTip: '#E05F05',
    innerEar: '#FDBD91',
    blush: '#FF9C8A',
    stripe: '#E05F05',
    bodyStripe: '#E05F05',
    eye: '#0E1168',
    gown: '#1A1F73',
    tassel: '#F6B93B',
    labcoat: '#F5F7FB',
    scarf: '#4B4FB0',
    glasses: '#2B2D7E'
  },
  sg = (e = 0, t = 0, i = 0) => new Vector3(e, t, i),
  s_ = Object.fromEntries(
    Object.entries(sm).map(([e, t]) => {
      let i
      return [e, [((i = parseInt(t.slice(1), 16)) >> 16) & 255, (i >> 8) & 255, 255 & i]]
    })
  ),
  sv = (e, t = 0, i = 1) => Math.min(i, Math.max(t, e)),
  sx = (e, t, i) => {
    let n = sv((i - e) / (t - e))
    return n * n * (3 - 2 * n)
  },
  sy = (e, t = 0.01) => sx(-t, t, e),
  sM = (e, t, i) =>
    i <= 0
      ? e
      : i >= 1
        ? t
        : [e[0] + (t[0] - e[0]) * i, e[1] + (t[1] - e[1]) * i, e[2] + (t[2] - e[2]) * i],
  sS = (e, t, i, n, r, a) => {
    let s = r - i,
      o = a - n,
      l = sv(((e - i) * s + (t - n) * o) / (s * s + o * o || 1))
    return Math.hypot(e - i - s * l, t - n - o * l)
  },
  sb = (e, t, i) => {
    let n = Math.sin(e)
    return i.set(n * Math.sin(t), Math.cos(e), n * Math.cos(t))
  }
function sT(e, t) {
  let i = t.clone().normalize(),
    n = Math.abs(i.y) > 0.9 ? sg(1, 0, 0) : sg(0, 1, 0),
    r = sg().crossVectors(n, i).normalize(),
    a = sg().crossVectors(i, r).normalize(),
    s = (t) => {
      let i = sg()
      return (e(t.clone().normalize(), i), i)
    },
    o = s(i),
    l = s(i.clone().addScaledVector(r, 0.001)).sub(s(i.clone().addScaledVector(r, -0.001))),
    h = s(i.clone().addScaledVector(a, 0.001)).sub(s(i.clone().addScaledVector(a, -0.001))),
    c = sg().crossVectors(l, h).normalize()
  return (
    0 > c.dot(o) && c.negate(),
    {
      pos: o,
      normal: c
    }
  )
}
let sE = sg(0, 7.5, 0),
  sw = (e, t) => {
    let i = sv(e.y, -1, 1),
      n = Math.sqrt(1 - i * i),
      r = n > 1e-6 ? e.x / n : 0,
      a = n > 1e-6 ? e.z / n : 0,
      s = i >= 0 ? 2.5 : 2.5 + 0.4 * sx(0, -0.6, i),
      o = Math.sign(i) * Math.pow(Math.abs(i), 2 / s),
      l =
        Math.pow(n, 2 / s) *
        (1 - 0.08 * sx(0, 1, o)) *
        (1 + 0.04 * Math.exp(-(((o + 0.2) / 0.4) ** 2)))
    return t.set(l * r * 3.5, o * (o > 0 ? 2.75 : 2.9), l * a * 2.6)
  },
  sA = (e, t, i = 0) => {
    let n,
      r = Math.min(0, e.y + 1.67),
      a = (e.x / 3.6) ** 2 + (r / 1.6) ** 2,
      s = 0.3 + ((e.y + 1.4) * 1.1) / 1.55
    return (
      sy(
        -1.32 +
          0.55 * Math.exp(-((Math.abs((n = e.x)) / 0.78) ** 2.6)) -
          0.3 * sx(2.3, 3.5, Math.abs(n)) -
          i -
          e.y,
        t
      ) *
      sy(1 - a, 0.04) *
      sy(e.z - s, 0.15)
    )
  },
  sR = [
    {
      y: -0.9,
      z: 0.15,
      out: 0.5,
      r: 0.95,
      drop: 0.12
    },
    {
      y: -1.62,
      z: 0.05,
      out: 0.42,
      r: 0.85,
      drop: 0.16
    }
  ],
  sC = (e, t) => {
    sw(e, t)
    let { x: i, y: n, z: r } = t
    if (r > 0) {
      let e = r / 2.6
      ;((r += 0.22 * sA(t, 0.15, 0.15) * e),
        (r += 0.12 * Math.exp(-((i / 0.9) ** 2 + ((n - -1.02 + 0.15) / 0.55) ** 2)) * e))
    }
    for (let e of [-1, 1])
      for (let t of sR) {
        let a = Math.hypot(i - 3.42 * e, n - t.y, r - t.z),
          s = sx(t.r, 0, a) ** 2.4
        ;((i += e * t.out * s), (n -= t.drop * s))
      }
    t.set(i, n, r)
  },
  sP = (e, t, i, n, r, a) => {
    let s = n[0] - i[0],
      o = n[1] - i[1],
      l = sv(((e - i[0]) * s + (t - i[1]) * o) / (s * s + o * o))
    return r + (a - r) * l * l - Math.hypot(e - i[0] - s * l, t - i[1] - o * l)
  },
  sL =
    ((o = sg()),
    (e) => {
      sw(e, o)
      let t = s_.main
      if (o.z > 0)
        for (let e of ((t = sM(
          t,
          s_.stripe,
          sy(sP(o.x, o.y, [0, 2.7], [0, 1.3], 0.24, 0.1), 0.025)
        )),
        [-1, 1]))
          t = sM(
            t,
            s_.stripe,
            sy(sP(o.x, o.y, [0.88 * e, 2.55], [0.64 * e, 1.55], 0.21, 0.09), 0.025)
          )
      for (let e of ((t = sM(t, s_.cream, sA(o, 0.03))), [-1, 1])) {
        if (o.z > 0) {
          let i = ((o.x - 2.2 * e) / 0.4) ** 2 + ((o.y - -1.48) / 0.27) ** 2
          t = sM(t, s_.blush, sy(1 - i, 0.18))
        }
        if (e * o.x > 2.7)
          for (let e of sR)
            t = sM(
              t,
              s_.bodyStripe,
              sy(0.09 - sS(o.z, o.y, e.z - 0.55, e.y + 0.06, e.z + 0.55, e.y - 0.1), 0.025)
            )
      }
      return t
    }),
  sU = (e) => (e.y + 1) / 2,
  sI = (e, t = 0.05) => {
    let i = sU(e)
    return (
      sy(0.78 - 0.3 * i - Math.abs(e.x) / Math.max(0.001, Math.sqrt(1 - e.y * e.y)), t) *
      sy(i - 0.28, t) *
      sy(0.8 - i, t) *
      sy(e.z - 0.05, t)
    )
  },
  sD = (e, t) => {
    let i = sU(e),
      n = e.z * (1 - 0.4 * i) - 0.36 * sI(e, 0.12) * Math.max(e.z, 0)
    t.set(e.x * (1 - 0.62 * i) * 1.5, 1.75 * e.y, 0.72 * n)
  },
  sN = (e) => {
    let t = Math.abs(e.x) / Math.max(0.001, Math.sqrt(1 - e.y * e.y)),
      i = sM(s_.main, s_.innerEar, sI(e, 0.015))
    return sM(i, s_.earTip, sy(sU(e) - (0.76 - 0.05 * t), 0.006))
  },
  sO = (e, t, i, n, r, a) => {
    let s = e / n,
      o = t / r,
      l = i / a,
      h = Math.sqrt(s * s + o * o + l * l),
      c = s / n,
      u = o / r,
      d = l / a,
      p = Math.sqrt(c * c + u * u + d * d)
    return p < 1e-9 ? -Math.min(n, r, a) : (h * (h - 1)) / p
  },
  sF = (e, t, i) => {
    let n = sv(0.5 + (0.5 * (t - e)) / i)
    return t + (e - t) * n - i * n * (1 - n)
  },
  sz = (e, t, i) => -sF(-e, -t, i),
  sB = (e, t, i) => (n) => {
    let r = sv((n - t) / i, 0, e.length - 1),
      a = Math.min(e.length - 2, Math.floor(r)),
      s = r - a,
      o = e[Math.max(0, a - 1)],
      l = e[a],
      h = e[a + 1],
      c = e[Math.min(e.length - 1, a + 2)]
    return (
      0.5 *
      (2 * l +
        (-o + h) * s +
        (2 * o - 5 * l + 4 * h - c) * s * s +
        (-o + 3 * l - 3 * h + c) * s * s * s)
    )
  },
  sV = sB(
    [
      1.66, 1.7, 1.71, 1.7, 1.66, 1.61, 1.56, 1.5, 1.45, 1.4, 1.34, 1.29, 1.23, 1.17, 1.11, 1.07,
      1.04, 1, 0.95
    ],
    1,
    0.25
  ),
  sk = sB(
    [
      0.95, 1, 1.2, 1.42, 1.6, 1.72, 1.78, 1.8, 1.76, 1.68, 1.6, 1.5, 1.38, 1.26, 1.12, 1.02, 0.97,
      0.92, 0.88
    ],
    1,
    0.25
  ),
  sG = sB(
    [
      0.95, 1.1, 1.36, 1.52, 1.6, 1.63, 1.64, 1.61, 1.55, 1.47, 1.38, 1.3, 1.2, 1.12, 1.02, 0.97,
      0.93, 0.9, 0.86
    ],
    1,
    0.25
  ),
  sH = (e, t, i) => {
    let n = e / 0.65,
      r = i / 0.96,
      a = sz((Math.sqrt(n * n + r * r) - 1) * 0.65, t - 2, 0.4)
    if (t > 1.2) return a
    let s = sO(e, t - 0.3, i - 0.12, 0.69, 0.44, 1.06)
    if (i > 0.5 && t < 0.5) {
      let n = 0
      for (let t of [-0.23, 0.23]) n = Math.max(n, Math.exp(-(((e - t) / 0.045) ** 2)))
      s += 0.03 * n * sx(0.5, 0.25, t) * sx(0.6, 0.95, i)
    }
    return sF(a, s, 0.12)
  },
  sW = (e, t, i) => {
    let n = sv(t, 1, 5.5),
      r = sV(n),
      a = i > 0 ? sk(n) : sG(n),
      s = Math.pow(Math.abs(e / r) ** 2.2 + Math.abs(i / a) ** 2.2, 1 / 2.2) - 1
    return 0.9 * Math.min(r, a) * s
  },
  sX = (e = {}) =>
    [-1, 1].map((t) => {
      let i = (t < 0 ? e.left : e.right) ?? {},
        n = Math.PI / 180,
        r = new Matrix4()
          .makeRotationX(-(i.swing ?? 0) * n)
          .multiply(new Matrix4().makeRotationZ(t * (i.splay ?? 0) * n))
          .multiply(new Matrix4().makeRotationY(-t * (i.toeIn ?? 0) * n))
      return {
        sx: t,
        hip: sg(+t, 1.7, 0),
        lift: i.lift ?? 0,
        inv: new Matrix3().setFromMatrix4(r).transpose(),
        posed: !!(i.swing || i.splay || i.toeIn || i.lift)
      }
    }),
  sj = (e) => {
    let t = sX(e),
      i = t.some((e) => e.posed),
      n = Math.max(...t.map((e) => e.lift)),
      r = sg()
    return (e, a, s) => {
      let o = sW(e, a, s)
      if (((o = sz(o, 1.3 - a, 0.22)), i)) {
        if (a < 2.6 + n)
          for (let i of t)
            (r
              .set(e - i.hip.x, a - i.hip.y - i.lift, s - i.hip.z)
              .applyMatrix3(i.inv)
              .add(i.hip),
              (o = sF(o, sH(i.sx * r.x - 1, r.y, r.z - 0), 0.2)))
      } else a < 2.6 && (o = sF(o, sH(Math.sqrt(e * e + 0.01) - 1, a, s - 0), 0.2))
      return Math.max((o = sz(o, -a, 0.05)), a - 6)
    }
  },
  sq = sj()
function sY(e, t, i, n) {
  let r = Math.ceil((i.x - t.x) / n) + 1,
    a = Math.ceil((i.y - t.y) / n) + 1,
    s = Math.ceil((i.z - t.z) / n) + 1,
    o = r * a,
    l = new Float32Array(o * s),
    h = 2.6 * n * Math.sqrt(3),
    c = Math.ceil(r / 4),
    u = Math.ceil(a / 4),
    d = Math.ceil(s / 4),
    p = new Uint8Array(c * u * d)
  for (let i = 0; i < d; i++)
    for (let d = 0; d < u; d++)
      for (let f = 0; f < c; f++) {
        let m = 4 * f,
          g = 4 * d,
          _ = 4 * i,
          v = Math.min(m + 4, r) - 1,
          x = Math.min(g + 4, a) - 1,
          y = Math.min(_ + 4, s) - 1,
          M = e(t.x + ((m + v) / 2) * n, t.y + ((g + x) / 2) * n, t.z + ((_ + y) / 2) * n),
          S = Math.abs(M) < h
        S && (p[f + c * (d + u * i)] = 1)
        for (let i = _; i <= y; i++) {
          let a = t.z + i * n
          for (let s = g; s <= x; s++) {
            let h = t.y + s * n,
              c = r * s + o * i
            for (let i = m; i <= v; i++) l[c + i] = S ? e(t.x + i * n, h, a) : M
          }
        }
      }
  let f = new Uint8Array(p.length)
  for (let e = 0; e < d; e++)
    for (let t = 0; t < u; t++)
      for (let i = 0; i < c; i++)
        if (p[i + c * (t + u * e)])
          for (let n = -1; n <= 1; n++)
            for (let r = -1; r <= 1; r++)
              for (let a = -1; a <= 1; a++) {
                let s = i + a,
                  o = t + r,
                  l = e + n
                s >= 0 &&
                  o >= 0 &&
                  l >= 0 &&
                  s < c &&
                  o < u &&
                  l < d &&
                  (f[s + c * (o + u * l)] = 1)
              }
  let m = r - 1,
    g = (r - 1) * (a - 1),
    _ = new Int32Array(g * (s - 1)).fill(-1),
    v = [],
    x = [],
    y = [
      [0, 0, 0],
      [1, 0, 0],
      [0, 1, 0],
      [1, 1, 0],
      [0, 0, 1],
      [1, 0, 1],
      [0, 1, 1],
      [1, 1, 1]
    ],
    M = [
      [0, 1],
      [2, 3],
      [4, 5],
      [6, 7],
      [0, 2],
      [1, 3],
      [4, 6],
      [5, 7],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7]
    ],
    S = y.map(([e, t, i]) => e + r * t + o * i),
    b = new Float32Array(8)
  for (let e = 0; e < d; e++)
    for (let i = 0; i < u; i++)
      for (let h = 0; h < c; h++)
        if (f[h + c * (i + u * e)])
          for (let c = 4 * e; c < Math.min((e + 1) * 4, s - 1); c++)
            for (let e = 4 * i; e < Math.min((i + 1) * 4, a - 1); e++)
              for (let i = 4 * h; i < Math.min((h + 1) * 4, r - 1); i++) {
                let a = i + r * e + o * c,
                  s = 0
                for (let e = 0; e < 8; e++) {
                  let t = l[a + S[e]]
                  ;((b[e] = t), t < 0 && s++)
                }
                if (0 === s || 8 === s) continue
                let h = 0,
                  u = 0,
                  d = 0,
                  p = 0
                for (let [e, t] of M) {
                  if (b[e] < 0 == b[t] < 0) continue
                  let i = b[e] / (b[e] - b[t])
                  ;((h += y[e][0] + (y[t][0] - y[e][0]) * i),
                    (u += y[e][1] + (y[t][1] - y[e][1]) * i),
                    (d += y[e][2] + (y[t][2] - y[e][2]) * i),
                    p++)
                }
                let f = i + m * e + g * c
                ;((_[f] = v.length / 3),
                  v.push(t.x + (i + h / p) * n, t.y + (e + u / p) * n, t.z + (c + d / p) * n))
                let T = b[0] < 0
                ;(e > 0 && c > 0 && T !== b[1] < 0 && x.push(f - m - g, f - g, f, f - m),
                  i > 0 && c > 0 && T !== b[2] < 0 && x.push(f - 1 - g, f - 1, f, f - g),
                  i > 0 && e > 0 && T !== b[4] < 0 && x.push(f - 1 - m, f - m, f, f - 1))
              }
  let T = new Float32Array(v.length)
  for (let t = 0; t < v.length; t += 3) {
    let i = v[t],
      r = v[t + 1],
      a = v[t + 2],
      s = 0,
      o = 1,
      l = 0
    for (let t = 0; t < 2; t++) {
      let t = e(i, r, a)
      s = (e(i + 0.001, r, a) - t) / 0.001
      let h =
        s * s +
        (o = (e(i, r + 0.001, a) - t) / 0.001) * o +
        (l = (e(i, r, a + 0.001) - t) / 0.001) * l
      if (h < 1e-12) break
      let c = Math.max(-n, Math.min(n, t / h))
      ;((i -= s * c), (r -= o * c), (a -= l * c))
    }
    let h = Math.sqrt(s * s + o * o + l * l) || 1
    ;((v[t] = i),
      (v[t + 1] = r),
      (v[t + 2] = a),
      (T[t] = s / h),
      (T[t + 1] = o / h),
      (T[t + 2] = l / h))
  }
  let E = []
  for (let e = 0; e < x.length; e += 4) {
    let t = _[x[e]],
      i = _[x[e + 1]],
      n = _[x[e + 2]],
      r = _[x[e + 3]]
    if (t < 0 || i < 0 || n < 0 || r < 0) continue
    let a = v[3 * i] - v[3 * t],
      s = v[3 * i + 1] - v[3 * t + 1],
      o = v[3 * i + 2] - v[3 * t + 2],
      l = v[3 * n] - v[3 * t],
      h = v[3 * n + 1] - v[3 * t + 1],
      c = v[3 * n + 2] - v[3 * t + 2]
    ;(s * c - o * h) * (T[3 * t] + T[3 * n]) +
      (o * l - a * c) * (T[3 * t + 1] + T[3 * n + 1]) +
      (a * h - s * l) * (T[3 * t + 2] + T[3 * n + 2]) >
    0
      ? E.push(t, i, n, t, n, r)
      : E.push(t, n, i, t, r, n)
  }
  let w = new BufferGeometry()
  return (
    w.setAttribute('position', new Float32BufferAttribute(v, 3)),
    w.setAttribute('normal', new BufferAttribute(T, 3)),
    w.setIndex(E),
    w
  )
}
let sJ = (e, t, i, n, r) => {
    let a = i.x - t.x,
      s = i.y - t.y,
      o = i.z - t.z,
      l = a * a + s * s + o * o,
      h = n - r,
      c = l - h * h,
      u = 1 / l,
      d = e.x - t.x,
      p = e.y - t.y,
      f = e.z - t.z,
      m = d * a + p * s + f * o,
      g = m - l,
      _ = d * l - a * m,
      v = p * l - s * m,
      x = f * l - o * m,
      y = _ * _ + v * v + x * x,
      M = m * m * l,
      S = g * g * l,
      b = Math.sign(h) * h * h * y
    return Math.sign(g) * c * S > b
      ? Math.sqrt(y + S) * u - r
      : Math.sign(m) * c * M < b
        ? Math.sqrt(y + M) * u - n
        : (Math.sqrt(y * c * u) + m * h) * u - n
  },
  sZ = {
    shoulder: sg(1.12, 4.6, 0),
    mid: sg(1.98, 3.55, 0),
    hand: sg(2.26, 2.36, 0.05)
  },
  sK = (() => {
    let e = []
    for (let t = 0; t <= 10; t++) {
      let i = t / 10,
        n = 1 - i,
        r = sg()
          .addScaledVector(sZ.shoulder, n * n)
          .addScaledVector(sZ.mid, 2 * n * i)
          .addScaledVector(sZ.hand, i * i)
      e.push({
        p: r,
        r: 0.26 + 0.26 * (i * i * (3 - 2 * i) * 0.35 + 0.65 * i)
      })
    }
    return e.slice(1).map((t, i) => ({
      a: e[i].p,
      b: t.p,
      ra: e[i].r,
      rb: t.r
    }))
  })(),
  s$ = {
    c: sg(-0.14, -0.2, 0.18),
    r: sg(0.32, 0.22, 0.32),
    k: 0.035
  },
  sQ =
    ((l = sg()),
    (h = s$.c.clone().add(sZ.hand)),
    (e, t, i) => {
      l.set(e, t, i)
      let n = 1 / 0
      for (let e of sK) n = Math.min(n, sJ(l, e.a, e.b, e.ra, e.rb))
      return t > 3.1 ? n : sF(n, sO(e - h.x, t - h.y, i - h.z, s$.r.x, s$.r.y, s$.r.z), s$.k)
    }),
  s0 = (e, t) => (i, n, r) => {
    let a = 0.07 + t * sx(2.7, e, n),
      s = sW(i, Math.max(n, 1.5), r) - a
    return Math.max((s = sz(s, e - n, 0.05)), n - 6)
  },
  s1 = s0(1.32, 0.2),
  s2 = s0(1.12, 0.1),
  s3 =
    ((c = sg()),
    (e, t, i) => {
      c.set(e, t, i)
      let n = 1 / 0
      for (let e of sK) n = Math.min(n, sJ(c, e.a, e.b, e.ra, e.rb))
      return sz((n -= 0.06 + 0.12 * sx(3.7, 2.95, t)), 2.95 - t, 0.04)
    }),
  s4 = () => {
    let e = (e) => {
      let t = new Color(e)
      return `vec3(${t.r.toFixed(5)}, ${t.g.toFixed(5)}, ${t.b.toFixed(5)})`
    }
    return `
    vec3 bodyPaint(vec3 P) {
      vec3 c = ${e(sm.labcoat)};
      if (P.z > 0.0) {
        float front = smoothstep(0.2, 0.5, P.z);
        // V opening down to the waist, then a straight front edge
        float v = (abs(P.x) - max(0.0, (P.y - 2.6) * 0.42)) ;
        float w = fwidth(v) + 0.003;
        c = mix(c, vec3(0.80, 0.82, 0.88), smoothstep(w, -w, v - 0.07) * front);
        c = mix(c, ${e(sm.cream)}, smoothstep(w, -w, v) * front * step(2.6, P.y));
        c = mix(c, vec3(0.80, 0.82, 0.88), smoothstep(w, -w, abs(P.x) - 0.02) * front * step(P.y, 2.6));
        // breast pocket on the left (viewer's right)
        vec2 q = vec2(P.x - 0.8, P.y - 3.2);
        float pk = max(abs(q.x) - 0.3, abs(q.y) - 0.24);
        float pw = fwidth(pk) + 0.003;
        c = mix(c, vec3(0.80, 0.82, 0.88), smoothstep(pw, -pw, abs(pk) - 0.02) * front);
      }
      return c;
    }`
  },
  s5 = () => {
    let e = (e) => {
      let t = new Color(e)
      return `vec3(${t.r.toFixed(5)}, ${t.g.toFixed(5)}, ${t.b.toFixed(5)})`
    }
    return `
    vec3 bodyPaint(vec3 P) {
      vec3 c = ${e(sm.gown)};
      if (P.z > 0.0) {
        // V from the shoulders down to a point on the chest
        float v = (abs(P.x) - (P.y - 3.7) * 0.9) / 1.345;
        float w = fwidth(v) + 0.003;
        float front = smoothstep(0.2, 0.5, P.z);
        c = mix(c, ${e(sm.main)}, smoothstep(w, -w, v - 0.17) * front);
        c = mix(c, ${e(sm.cream)}, smoothstep(w, -w, v) * front);
      }
      return c;
    }`
  },
  s6 = (e = sm.gown, t = sm.main) => {
    let i = new Color(e),
      n = new Color(t)
    return `
    vec3 bodyPaint(vec3 P) {
      // a thin orange band at the cuff
      float d = P.y - ${(2.95 + 0.12).toFixed(3)};
      float w = fwidth(d) + 0.003;
      return mix(vec3(${n.r.toFixed(5)}, ${n.g.toFixed(5)}, ${n.b.toFixed(5)}), vec3(${i.r.toFixed(5)}, ${i.g.toFixed(5)}, ${i.b.toFixed(5)}), smoothstep(-w, w, d));
    }`
  },
  s8 = sg(0, 4.9, 0),
  s9 = {
    gown: 'graduation',
    hat: 'mortarboard'
  }
export { s9 as DEFAULT_WARDROBE }
export { sm as CAT_PALETTE }
export const idleMotion = function (e, t, i) {
  ;((e.head.rotation.z = 0.035 * Math.sin(0.9 * t)),
    (e.head.position.y = s8.y + 0.04 * Math.sin(1.8 * t)),
    (e.body.scale.y = 1 + 0.006 * Math.sin(1.8 * t)))
  let n = t - i.nextBlink,
    r = n >= 0 && n < 0.16 ? Math.max(0.08, Math.abs(n - 0.08) / 0.08) : 1
  ;(e.eyes.forEach((e) => (e.scale.y = e.userData.baseScaleY * r)),
    n >= 0.16 && (i.nextBlink = t + 2.5 + 3 * Math.random()))
}
export const createCat = function (e = s9, t = {}) {
  let i,
    n,
    r,
    a,
    s = !!t.wardrobe,
    o = [],
    l = {},
    h = (e, t, i, n) => {
      if (!i && !s) return
      let r = new Set(t.children)
      n()
      let a = new Group()
      for (let i of ((a.name = e), [...t.children])) r.has(i) || a.add(i)
      ;(t.add(a), (a.visible = i), (l[e] = a))
    },
    c = (e) => (o.push(e), e),
    d = (e, t = '#ffffff') =>
      c(
        new MeshPhysicalMaterial({
          ...(e && { map: e }),
          color: t,
          roughness: 0.32,
          metalness: 0,
          clearcoat: 0.25,
          clearcoatRoughness: 0.3
        })
      ),
    p = (e, t, i, n, r) => {
      let a = new Mesh(
        c(
          (function (e, t = 128, i = 96) {
            let n = (t + 1) * (i + 1),
              r = new Float32Array(3 * n),
              a = new Float32Array(3 * n),
              s = new Float32Array(2 * n),
              o = sg(),
              l = sg(),
              h = sg(),
              c = sg(),
              u = sg(),
              d = sg(),
              p = sg(),
              f = (t, i, n) => (e(sb(t, i, o), n), n),
              m = 0
            for (let e = 0; e <= i; e++) {
              let n = e / i,
                o = n * Math.PI
              for (let e = 0; e <= t; e++) {
                let i = e / t,
                  g = -Math.PI + 2 * i * Math.PI
                ;(f(o, g, l),
                  u.subVectors(f(o + 0.001, g, h), f(o - 0.001, g, c)),
                  d.subVectors(f(o, g + 0.001, h), f(o, g - 0.001, c)),
                  p.crossVectors(u, d),
                  1e-14 > p.lengthSq() && p.set(0, Math.cos(o) > 0 ? 1 : -1, 0),
                  p.normalize(),
                  r.set([l.x, l.y, l.z], 3 * m),
                  a.set([p.x, p.y, p.z], 3 * m),
                  s.set([i, 1 - n], 2 * m),
                  m++)
              }
            }
            let g = []
            for (let e = 0; e < i; e++)
              for (let i = 0; i < t; i++) {
                let n = e * (t + 1) + i,
                  r = n + t + 1,
                  a = r + 1,
                  s = n + 1
                g.push(n, r, s, r, a, s)
              }
            let _ = new BufferGeometry()
            return (
              _.setAttribute('position', new BufferAttribute(r, 3)),
              _.setAttribute('normal', new BufferAttribute(a, 3)),
              _.setAttribute('uv', new BufferAttribute(s, 2)),
              _.setIndex(g),
              _
            )
          })(t, r?.[0], r?.[1])
        ),
        d(
          c(
            (function (e, t, i) {
              let n = document.createElement('canvas')
              ;((n.width = t), (n.height = i))
              let r = n.getContext('2d'),
                a = r.createImageData(t, i),
                s = sg()
              for (let n = 0; n < i; n++) {
                let r = ((n + 0.5) / i) * Math.PI
                for (let i = 0; i < t; i++) {
                  let o = e(sb(r, -Math.PI + ((i + 0.5) / t) * 2 * Math.PI, s)),
                    l = (n * t + i) * 4
                  ;((a.data[l] = o[0]),
                    (a.data[l + 1] = o[1]),
                    (a.data[l + 2] = o[2]),
                    (a.data[l + 3] = 255))
                }
              }
              r.putImageData(a, 0, 0)
              let o = new CanvasTexture(n)
              return ((o.colorSpace = SRGBColorSpace), (o.anisotropy = 8), o)
            })(i, n[0], n[1])
          )
        )
      )
      return ((a.name = e), a)
    },
    f = new Group()
  f.name = 'OrangeCat'
  let m = new Group()
  ;((m.name = 'Figure'), f.add(m))
  let g = new Group()
  ;((g.name = 'HeadGroup'), g.position.copy(s8), m.add(g))
  let _ = (e, t) => (e.position.copy(t).sub(s8), g.add(e), e),
    v = (e, t) => {
      let i = t > 0 ? 2.75 : 2.9,
        n = sg(e / 3.5, t / i, 0),
        r = sg()
      for (let a = 0; a < 40; a++)
        ((n.z = Math.sqrt(Math.max(0.01, 1 - n.x * n.x - n.y * n.y))),
          sC(n.clone().normalize(), r),
          (n.x += ((e - r.x) / 3.5) * 0.8),
          (n.y += ((t - r.y) / i) * 0.8))
      n.z = Math.sqrt(Math.max(0.01, 1 - n.x * n.x - n.y * n.y))
      let a = sT(sC, n)
      return (a.pos.add(sE), a)
    }
  for (let e of (_(p('HeadMesh', sC, sL, [1536, 768], [192, 144]), sE), [-1, 1])) {
    let t = e < 0 ? 'Left' : 'Right',
      i = new Group()
    ;((i.name = `${t}Ear`),
      i.rotation.set(-0.08, 0.12 * e, -(0.1 * e)),
      _(i, sg(1.68 * e, 10.3, -0.15)),
      i.add(p(`${t}EarShell`, sD, sN, [512, 512], [96, 96])))
    let n = new Object3D()
    ;((n.name = `${t}InnerEar`), n.position.set(0, 0.15, 0.25), i.add(n))
    let r = new Object3D()
    ;((r.name = `${t}EarTip`), r.position.set(0, 1.35, 0), i.add(r))
  }
  let x = c(
      new MeshPhysicalMaterial({
        color: sm.tassel,
        roughness: 0.4,
        clearcoat: 0.3
      })
    ),
    y = (e) => ((e.roughness = 0.55), (e.clearcoat = 0.08), e),
    M = (e, t = 0.45, i = 0.15) =>
      c(
        new MeshPhysicalMaterial({
          color: e,
          roughness: t,
          clearcoat: i
        })
      ),
    S = (e, t, i, n = 48) => new Mesh(c(new TubeGeometry(new CatmullRomCurve3(e), n, t, 12)), i),
    b = (e, t, i, n) => {
      let r = sT(sC, sg(e, t, i))
      return r.pos.add(sE).addScaledVector(r.normal, n)
    }
  ;(h('Hat:mortarboard', g, 'mortarboard' === e.hat, () => {
    let e = c(
        new MeshPhysicalMaterial({
          color: sm.gown,
          roughness: 0.5,
          clearcoat: 0.1
        })
      ),
      t = new Group()
    ;((t.name = 'GradCap'), t.rotation.set(-0.03, 0, -0.05), _(t, sg(0, 10.25, 0.95)))
    let i = new Mesh(c(new CylinderGeometry(0.6, 0.68, 0.75, 40)), e)
    ;((i.name = 'CapSkull'), t.add(i))
    let n = new Mesh(
      c(new RoundedBoxGeometry(1.25 * Math.SQRT2, 0.13, 1.25 * Math.SQRT2, 3, 0.045)),
      e
    )
    ;((n.name = 'CapBoard'), (n.position.y = 0.42), (n.rotation.y = Math.PI / 4), t.add(n))
    let r = new Mesh(c(new SphereGeometry(0.1, 24, 16)), x)
    ;((r.position.y = 0.49), (r.scale.y = 0.6), t.add(r))
    let a = new Mesh(
      c(
        new TubeGeometry(
          new CatmullRomCurve3([
            sg(0, 0.51, 0),
            sg(0.15, 0.51, 0.475),
            sg(0.3, 0.5, 0.95 - 0.04),
            sg(0.3, 0.42, 1.03),
            sg(0.3, 0.1, 1.05),
            sg(0.3, -0.15, 1.05)
          ]),
          48,
          0.028,
          8
        )
      ),
      x
    )
    ;((a.name = 'CapCord'), t.add(a))
    let s = new Group()
    ;((s.name = 'CapTassel'),
      s.position.set(0.3, -0.15, 1.05),
      t.add(s),
      s.add(new Mesh(c(new SphereGeometry(0.07, 16, 12)), x)))
    let o = new Mesh(c(new CylinderGeometry(0.05, 0.12, 0.34, 20)), x)
    ;((o.position.y = -0.22), s.add(o))
  }),
    h('Hat:beret', g, 'beret' === e.hat, () => {
      let e = new Group()
      ;((e.name = 'Beret'), e.rotation.set(0.32, 0, -0.16), _(e, sg(0.12, 10.05, 1.45)))
      let t = M('#E5574D', 0.6, 0.05),
        i = new Mesh(c(new SphereGeometry(1, 48, 24)), t)
      ;(i.scale.set(1.35, 0.4, 1.15), e.add(i))
      let n = new Mesh(c(new CylinderGeometry(0.05, 0.07, 0.2, 12)), t)
      ;((n.position.y = 0.46), e.add(n))
    }),
    h('Hat:explorer', g, 'explorer' === e.hat, () => {
      let e = new Group()
      ;((e.name = 'ExplorerHat'), e.rotation.set(0.45, 0, -0.06), _(e, sg(0, 9.9, 1.6)))
      let t = M('#D2A869', 0.65, 0.05),
        i = new Mesh(c(new CylinderGeometry(1.36, 1.4, 0.08, 48)), t)
      e.add(i)
      let n = new Mesh(c(new SphereGeometry(1, 40, 20, 0, 2 * Math.PI, 0, Math.PI / 2)), t)
      ;(n.scale.set(0.85, 0.72, 0.8), e.add(n))
      let r = new Mesh(
        c(new CylinderGeometry(0.835, 0.855, 0.16, 40, 1, !0)),
        M('#7B5532', 0.6, 0.05)
      )
      ;((r.position.y = 0.11), e.add(r))
    }),
    h('Hat:headphones', g, 'headphones' === e.hat, () => {
      let e = M(sm.glasses, 0.35, 0.4),
        t = []
      for (let e = 0; e <= 16; e++) {
        let i = -1.32 + (2.64 * e) / 16
        t.push(b(Math.sin(i), Math.cos(i), 0.26, 0.2))
      }
      let i = S(t, 0.13, e, 64)
      for (let t of ((i.name = 'HeadphoneBand'), g.add(i), i.position.sub(s8), [-1, 1])) {
        let i = b(0.97 * t, 0.22, 0.15, 0.1),
          n = new Group()
        ;((n.name = t < 0 ? 'LeftHeadphone' : 'RightHeadphone'),
          _(n, i),
          (n.rotation.z = Math.PI / 2))
        let r = new Mesh(c(new CylinderGeometry(0.78, 0.78, 0.5, 40)), e)
        ;((r.position.y = -(0.18 * t)), n.add(r))
        let a = new Mesh(c(new TorusGeometry(0.62, 0.17, 16, 40)), M('#6C6FD0', 0.5, 0.1))
        ;((a.rotation.x = Math.PI / 2), (a.position.y = 0.1 * t), n.add(a))
      }
    }))
  let T = new Object3D()
  ;((T.name = 'ForeheadStripes'), _(T, v(0, 1.8).pos))
  let E = c(new SphereGeometry(1, 48, 32)),
    w = c(
      new MeshPhysicalMaterial({
        color: sm.eye,
        roughness: 0.12,
        clearcoat: 1,
        clearcoatRoughness: 0.08
      })
    ),
    A = [],
    R = (e) => {
      let t = 'happy' === e || 'sleep' === e ? [-1, 1] : 'wink' === e ? [1] : []
      for (let i of t) {
        let t = [],
          n = 'sleep' === e ? -1 : 1
        for (let e = 0; e <= 12; e++) {
          let r = -1 + (2 * e) / 12,
            a = v(1.45 * i + 0.34 * r, -0.86 - 0.06 * n + 0.22 * n * (1 - r * r))
          t.push(a.pos.addScaledVector(a.normal, 0.04).sub(s8))
        }
        let r = S(t, 0.075, w)
        for (let e of ((r.name = i < 0 ? 'LeftEye' : 'RightEye'),
        g.add(r),
        [t[0], t[t.length - 1]])) {
          let t = new Mesh(c(new SphereGeometry(0.075, 16, 12)), w)
          ;(t.position.copy(e), g.add(t))
        }
      }
      for (let e of [-1, 1].filter((e) => !t.includes(e))) {
        let { pos: t, normal: i } = v(1.45 * e, -0.86),
          n = new Mesh(E, w)
        ;((n.name = e < 0 ? 'LeftEye' : 'RightEye'),
          n.scale.set(0.41, 0.47, 0.25),
          n.quaternion.setFromUnitVectors(sg(0, 0, 1), i),
          (n.userData.baseScaleY = 0.47),
          _(n, t.addScaledVector(i, -0.02)),
          A.push(n))
      }
      if ('sad' === e) {
        for (let e of [-1, 1]) {
          let t = [
            [1.03, 0.12],
            [1.45, -0.86 + 0.9],
            [1.85, -0.86 + 0.78]
          ].map(([t, i]) => {
            let n = v(e * t, i)
            return n.pos.addScaledVector(n.normal, 0.05).sub(s8)
          })
          g.add(S(t, 0.06, w, 16))
        }
        let e = v(1.95, -0.86 - 0.5),
          t = new Mesh(c(new SphereGeometry(1, 24, 16)), M('#62C2F2', 0.15, 0.8))
        ;(t.scale.set(0.15, 0.22, 0.1),
          t.quaternion.setFromUnitVectors(sg(0, 0, 1), e.normal),
          _(t, e.pos.clone().addScaledVector(e.normal, 0.06)),
          (t.name = 'Tear'))
      }
    }
  for (let t of s ? ['open', 'happy', 'sleep'] : [e.eyes ?? 'open'])
    h(`Eyes:${t}`, g, t === (e.eyes ?? 'open'), () => R(t))
  let C = new Object3D()
  ;((C.name = 'Muzzle'), _(C, v(0, -1.6).pos))
  let P = new Shape()
  ;(P.moveTo(-0.2, 0.08),
    P.quadraticCurveTo(0, 0.15, 0.2, 0.08),
    P.quadraticCurveTo(0.26, 0.04, 0.2, -0.02),
    P.lineTo(0.05, -0.15),
    P.quadraticCurveTo(0, -0.19, -0.05, -0.15),
    P.lineTo(-0.2, -0.02),
    P.quadraticCurveTo(-0.26, 0.04, -0.2, 0.08))
  let L = c(
    new ExtrudeGeometry(P, {
      depth: 0.04,
      bevelEnabled: !0,
      bevelThickness: 0.07,
      bevelSize: 0.05,
      bevelSegments: 8,
      curveSegments: 24
    })
  )
  L.center()
  let U = v(0, -1.02),
    I = new Mesh(L, w)
  ;((I.name = 'Nose'),
    I.scale.setScalar(0.85),
    I.quaternion.setFromUnitVectors(sg(0, 0, 1), U.normal),
    _(I, U.pos.clone().addScaledVector(U.normal, 0.04)))
  let D = c(
      new MeshPhysicalMaterial({
        color: sm.eye,
        roughness: 0.3,
        clearcoat: 0.5
      })
    ),
    N = c(new SphereGeometry(0.034, 16, 12)),
    O = (e) => {
      if ('o' === e || 'open' === e) {
        let t = 'open' === e,
          i = v(0, -1.02 - (t ? 0.27 : 0.34))
        if (t) {
          let e = new Shape()
          ;(e.moveTo(-0.27, 0), e.lineTo(0.27, 0), e.absellipse(0, 0, 0.27, 0.27, 0, Math.PI, !0))
          let t = new Mesh(
            c(
              new ExtrudeGeometry(e, {
                depth: 0.02,
                bevelEnabled: !0,
                bevelThickness: 0.03,
                bevelSize: 0.03,
                bevelSegments: 4,
                curveSegments: 32
              })
            ),
            D
          )
          ;(t.quaternion.setFromUnitVectors(sg(0, 0, 1), i.normal),
            _(t, i.pos.clone().addScaledVector(i.normal, 0)),
            (t.name = 'MouthOpen'))
          let n = new Mesh(c(new SphereGeometry(1, 24, 12)), M('#F2888B', 0.4, 0.2))
          ;(n.scale.set(0.15, 0.09, 0.03), n.position.set(0, -0.17, 0.06), t.add(n))
        } else {
          let e = new Mesh(c(new SphereGeometry(1, 32, 16)), D)
          ;(e.scale.set(0.12, 0.15, 0.05),
            e.quaternion.setFromUnitVectors(sg(0, 0, 1), i.normal),
            _(e, i.pos.clone().addScaledVector(i.normal, 0.01)),
            (e.name = 'MouthOpen'))
        }
      }
      if ('sad' === e) {
        let e = []
        for (let t = 0; t <= 10; t++) {
          let i = -1 + (2 * t) / 10,
            n = v(0.24 * i, -1.38 + 0.09 * (1 - i * i))
          e.push(n.pos.addScaledVector(n.normal, 0.01).sub(s8))
        }
        for (let t of (g.add(S(e, 0.036, D, 24)), [e[0], e[e.length - 1]])) {
          let e = new Mesh(N, D)
          ;(e.position.copy(t), g.add(e))
        }
      }
      let t = new Group()
      for (let i of ((t.name = 'Mouth'),
      'o' !== e && 'open' !== e && 'sad' !== e && g.add(t),
      'o' === e || 'open' === e || 'sad' === e ? [] : [-1, 1])) {
        let e = [
          [0, -1.02 - 0.12],
          [0, -1.24],
          [0.1 * i, -1.34],
          [0.23 * i, -1.34],
          [0.33 * i, -1.25]
        ].map(([e, t]) => {
          let i = v(e, t)
          return i.pos.addScaledVector(i.normal, 0.01).sub(s8)
        })
        for (let i of (t.add(
          new Mesh(c(new TubeGeometry(new CatmullRomCurve3(e), 48, 0.034, 12)), D)
        ),
        [e[0], e[e.length - 1]])) {
          let e = new Mesh(N, D)
          ;(e.position.copy(i), t.add(e))
        }
      }
    }
  for (let t of s ? ['smile', 'open', 'o'] : [e.mouth ?? 'smile'])
    h(`Mouth:${t}`, g, t === (e.mouth ?? 'smile'), () => O(t))
  let z = []
  for (let e of [-1, 1]) {
    let t = new Object3D()
    t.name = e < 0 ? 'LeftCheek' : 'RightCheek'
    let i = v(2.2 * e, -1.48).pos
    ;(z.push(i.clone()), _(t, i))
    let n = new Object3D()
    ;((n.name = e < 0 ? 'LeftSideCheek' : 'RightSideCheek'),
      _(n, sg(3.82 * e, sR[0].y, sR[0].z).add(sE)))
  }
  h('Glasses', g, !!e.glasses, () => {
    let e = M(sm.glasses, 0.3, 0.5),
      t = new Group()
    for (let i of ((t.name = 'Glasses'), g.add(t), [-1, 1])) {
      let n = v(1.45 * i, -0.84),
        r = new Mesh(c(new TorusGeometry(0.66, 0.065, 16, 64)), e)
      ;(r.quaternion.setFromUnitVectors(sg(0, 0, 1), n.normal),
        r.position.copy(n.pos).addScaledVector(n.normal, 0.2).sub(s8),
        t.add(r))
      let a = []
      for (let [e, t, n] of [
        [2.09, -0.74, 0.2],
        [2.56, -0.86 + 0.2, 0.1]
      ]) {
        let r = v(i * e, t)
        a.push(r.pos.addScaledVector(r.normal, n).sub(s8))
      }
      ;(a.push(b(0.9 * i, -0.17, 0.45, 0.03).sub(s8), b(0.97 * i, -0.15, 0.12, -0.04).sub(s8)),
        t.add(S(a, 0.05, e, 24)))
    }
    let i = []
    for (let [e, t] of [
      [-(1.45 - 0.66 + 0.02), -0.74],
      [0, -0.86 + 0.2],
      [1.45 - 0.66 + 0.02, -0.74]
    ]) {
      let n = v(e, t)
      i.push(n.pos.addScaledVector(n.normal, 0.2).sub(s8))
    }
    t.add(S(i, 0.05, e, 16))
  })
  let B = new Group()
  ;((B.name = 'BodyGroup'), m.add(B))
  let V = (e, t) => {
      let i = d()
      return (
        (i.onBeforeCompile = (t) => {
          ;((t.vertexShader = t.vertexShader
            .replace('#include <common>', '#include <common>\nvarying vec3 vBodyPos;')
            .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBodyPos = position;')),
            (t.fragmentShader = t.fragmentShader
              .replace(
                '#include <common>',
                `#include <common>
varying vec3 vBodyPos;
${e}`
              )
              .replace(
                '#include <color_fragment>',
                '#include <color_fragment>\ndiffuseColor.rgb = bodyPaint(vBodyPos);'
              )))
        }),
        (i.customProgramCacheKey = () => t),
        i
      )
    },
    k = e.legs ? JSON.stringify(e.legs) : '',
    G = new Mesh(
      c(sY(e.legs ? sj(e.legs) : sq, sg(-2.4, -0.08, -2.3), sg(2.4, 6.08, 2.6), 0.04)),
      V(
        ((i = sX(e.legs)),
        (n = (e) => `mat3(${e.elements.map((e) => e.toFixed(5)).join(', ')})`),
        (r = (e) => {
          let t = new Color(e)
          return `vec3(${t.r.toFixed(5)}, ${t.g.toFixed(5)}, ${t.b.toFixed(5)})`
        }),
        (a = new Color(sm.secondary).lerp(new Color(sm.earTip), 0.5)),
        `
    vec3 bodyPaint(vec3 P) {
      vec3 c = ${r(sm.main)};
      // cream belly on the front: round bottom, widest low down, narrowing up under the chin
      float by = P.y - 2.700;
      float e = by < 0.0
        ? 0.5 * (1.0 - pow(P.x / 1.130, 2.0) - pow(by / 1.060, 2.0))
        : 1.130 - ${(1.13 - 0.72).toFixed(3)} * pow(clamp(by / ${(4.6 - 2.7).toFixed(3)}, 0.0, 1.0), 1.4) - abs(P.x);
      float fw = fwidth(e) + 0.003;
      c = mix(c, ${r(sm.cream)}, smoothstep(-fw, fw, e) * smoothstep(0.1, 0.4, P.z));
      // two broad stripes across the upper back
      if (P.z < 0.0) {
        for (int i = 0; i < 2; i++) {
          float yc = i == 0 ? 3.75 : 3.0;
          vec2 q = vec2(max(abs(P.x) - 0.72, 0.0), P.y - yc);
          float d = 0.2 - length(q);
          float w = fwidth(d) + 0.002;
          c = mix(c, ${r(sm.bodyStripe)}, smoothstep(-w, w, d));
        }
      }
      // socks, feet and toe lines are painted in the leg's own (rest) frame, so they follow a posed leg
      ${
        i.some((e) => e.posed)
          ? `
      bool right = P.x > 0.0;
      vec3 H = right ? vec3(${i[1].hip.x.toFixed(3)}, 1.700, 0.000) : vec3(${i[0].hip.x.toFixed(3)}, 1.700, 0.000);
      float L = right ? ${i[1].lift.toFixed(3)} : ${i[0].lift.toFixed(3)};
      mat3 Minv = right ? ${n(i[1].inv)} : ${n(i[0].inv)};
      vec3 R = Minv * (P - H - vec3(0.0, L, 0.0)) + H;
      if (R.y < 1.25) P = R;`
          : ''
      }
      // dark socks around the ankles, the feet below a lighter brown-orange
      float sd = 0.95 - P.y;
      float sw = fwidth(sd) + 0.004;
      c = mix(c, vec3(${a.r.toFixed(5)}, ${a.g.toFixed(5)}, ${a.b.toFixed(5)}), smoothstep(-sw, sw, sd));
      float fd = 0.55 + 0.04 * smoothstep(0.4, 1.0, P.z) - P.y;
      float fw2 = fwidth(fd) + 0.004;
      c = mix(c, ${r(sm.secondary)}, smoothstep(-fw2, fw2, fd));
      // toe lines
      float tl = min(abs(abs(P.x) - 1.000 - 0.23), abs(abs(P.x) - 1.000 + 0.23));
      float td = 0.025 - tl;
      float tw = fwidth(td) + 0.003;
      c = mix(c, vec3(${a.r.toFixed(5)}, ${a.g.toFixed(5)}, ${a.b.toFixed(5)}), 0.8 * smoothstep(-tw, tw, td) * step(0.75, P.z) * step(P.y, 0.32));
      return c;
    }`),
        `rumbi-body${k}`
      )
    )
  ;((G.name = 'Torso'), B.add(G))
  let H = new Object3D()
  ;((H.name = 'BellyPatch'), H.position.set(0, 2.7, 1.75), B.add(H))
  let W = new Object3D()
  ;((W.name = 'BodyStripes'), W.position.set(0, 3.3, -1.4), B.add(W))
  let X = s ? ['graduation', 'labcoat'] : e.gown ? [e.gown] : [],
    j = X.length ? c(sY(s3, sg(0.6, 2.75, -0.95), sg(3.2, 5, 0.95), 0.035)) : null,
    q = {}
  for (let t of X) {
    let i = 'labcoat' === t
    ;(h(`Gown:${t}`, B, e.gown === t, () => {
      let e = new Mesh(
        c(sY(i ? s2 : s1, sg(-2.3, 1, -2), sg(2.3, 6.08, 2.3), 0.045)),
        y(V(i ? s4() : s5(), i ? 'rumbi-labcoat' : 'rumbi-gown'))
      )
      ;((e.name = i ? 'LabCoat' : 'Gown'), B.add(e))
    }),
      (q[t] = y(V(i ? s6(sm.labcoat, '#D3D7E2') : s6(), i ? 'rumbi-coat-sleeve' : 'rumbi-sleeve'))))
  }
  h('Scarf', B, !!e.scarf, () => {
    let e = y(M(sm.scarf, 0.5, 0.1)),
      t = new Group()
    ;((t.name = 'Scarf'),
      B.add(t),
      t.add(
        new Mesh(
          c(
            sY(
              (e, t, i) => sz(sW(e, t, i) - 0.075, Math.abs(t - 4.42) - 0.13, 0.05),
              sg(-1.6, 4.12, -1.5),
              sg(1.6, 4.72, 1.6),
              0.025
            )
          ),
          e
        )
      ))
    let i = (e, t) =>
        ((e) => {
          let t = 0.2,
            i = 3
          for (let n = 0; n < 30; n++) {
            let n = (t + i) / 2
            0 > sW(0 * n, e, +n) ? (t = n) : (i = n)
          }
          return t
        })(e) + t,
      n = new Mesh(c(new SphereGeometry(0.19, 24, 16)), e)
    ;(n.position.set(0, 4.3, i(4.3, 0.12)), n.scale.set(1.2, 0.9, 0.6), t.add(n))
    let r = new Shape()
    ;(r.moveTo(-0.5, 0),
      r.lineTo(0.5, 0),
      r.quadraticCurveTo(0.42, -0.2, 0.12, -0.66),
      r.quadraticCurveTo(0, -0.8, -0.12, -0.66),
      r.quadraticCurveTo(-0.42, -0.2, -0.5, 0))
    let a = new Mesh(
        c(
          new ExtrudeGeometry(r, {
            depth: 0.04,
            bevelEnabled: !0,
            bevelThickness: 0.03,
            bevelSize: 0.03,
            bevelSegments: 3,
            curveSegments: 16
          })
        ),
        e
      ),
      s = 4.3 - 0.78,
      o = i(4.3, 0.06),
      l = i(s, 0.06)
    ;(a.position.set(0, 4.3, o), (a.rotation.x = -Math.atan2(l - o, 4.3 - s)), t.add(a))
  })
  let Y = c(sY(sQ, sg(0.7, 1.6, -0.75), sg(3, 5, 0.8), 0.03)),
    J = V(
      (() => {
        let e = (e) => {
            let t = new Color(e)
            return `vec3(${t.r.toFixed(5)}, ${t.g.toFixed(5)}, ${t.b.toFixed(5)})`
          },
          { shoulder: t, mid: i } = sZ
        return `
    vec3 bodyPaint(vec3 P) {
      vec3 c = ${e(sm.main)};
      float ax = mix(${i.x.toFixed(3)}, ${t.x.toFixed(3)}, clamp((P.y - ${i.y.toFixed(3)}) / ${(t.y - i.y).toFixed(3)}, 0.0, 1.0));
      float outer = smoothstep(0.1, 0.2, abs(P.x) - ax);
      for (int i = 0; i < 2; i++) {
        float d = 0.05 - abs(P.y - (i == 0 ? 3.66 : 3.46));
        float w = fwidth(d) + 0.002;
        c = mix(c, ${e(sm.bodyStripe)}, smoothstep(-w, w, d) * outer);
      }
      return c;
    }`
      })(),
      'rumbi-arm'
    ),
    Z = sg(sZ.shoulder.x, 4.45, 0),
    K = {},
    $ = {},
    Q = (e, t = {}) => {
      let i = 'left' === e ? -1 : 1,
        n = Math.PI / 180
      if (t.reach) {
        let e = sg(i * (sZ.hand.x - Z.x), sZ.hand.y - Z.y, sZ.hand.z - Z.z).normalize(),
          r = sg(i * (t.reach[0] - Z.x), t.reach[1] - Z.y, t.reach[2] - Z.z).normalize()
        return new Quaternion()
          .setFromUnitVectors(e, r)
          .premultiply(new Quaternion().setFromAxisAngle(r, i * (t.twist ?? 0) * n))
      }
      return new Quaternion().setFromEuler(
        new Euler(-(t.forward ?? 0) * n, i * (t.twist ?? 0) * n, i * (t.raise ?? 0) * n)
      )
    },
    ee = []
  for (let t of [-1, 1]) {
    let i = t < 0 ? 'Left' : 'Right',
      n = t < 0 ? 'left' : 'right',
      r = new Group()
    ;((r.name = `${i}Shoulder`),
      r.position.set(t * Z.x, Z.y, Z.z),
      r.quaternion.copy(Q(n, e.arms?.[n])),
      B.add(r))
    let a = new Group()
    ;(a.position.set(-t * Z.x, -Z.y, -Z.z), r.add(a))
    let s = new Mesh(Y, J)
    for (let n of ((s.name = `${i}Arm`), (s.scale.x = t), a.add(s), X)) {
      let r = new Mesh(j, q[n])
      ;((r.name = `${i}Sleeve`),
        (r.scale.x = t),
        (r.visible = e.gown === n),
        a.add(r),
        ee.push({
          mesh: r,
          kind: n
        }))
    }
    let o = new Object3D()
    ;((o.name = `${i}Hand`),
      o.position.set(t * sZ.hand.x, sZ.hand.y, sZ.hand.z),
      a.add(o),
      (K[n] = o),
      ($[n] = r))
    let l = new Object3D()
    ;((l.name = `${i}Leg`), l.position.set(+t, 1, 0), B.add(l))
    let h = new Object3D()
    ;((h.name = `${i}Foot`), h.position.set(+t, 0.3, 1), B.add(h))
  }
  f.traverse((e) => {
    e.isMesh && ((e.castShadow = !0), (e.receiveShadow = !0))
  })
  {
    let t = Math.PI / 180,
      i = e.head ?? {},
      n = e.body ?? {}
    ;(g.rotation.set((i.nod ?? 0) * t, (i.turn ?? 0) * t, -(i.tilt ?? 0) * t),
      (g.userData.base = g.rotation.clone()),
      m.rotation.set((n.pitch ?? 0) * t, (n.turn ?? 0) * t, -(n.lean ?? 0) * t),
      (m.position.y = n.lift ?? 0))
  }
  f.updateMatrixWorld(!0)
  let et = {
    head: sg(0, 8.2, 0),
    eye: v(1.45, -0.86).pos,
    nose: I.getWorldPosition(sg()).add(sg(0, -0.15, 0)),
    cheek: z[1],
    ear: f.getObjectByName('RightEar').getWorldPosition(sg()),
    arm: sZ.hand.clone().add(sg(0, 0.1, 0)),
    belly: sg(0, 2.8, 1.5),
    foot: sg(1, 0.35, 0.85),
    back: sg(0, 3.3, -1.4)
  }
  return {
    root: f,
    figure: m,
    parts: l,
    setLook: (e) => {
      for (let [t, i] of Object.entries(l)) {
        let [n, r] = t.split(':')
        i.visible =
          'Hat' === n
            ? e.hat === r
            : 'Eyes' === n
              ? r === (e.eyes ?? 'open')
              : 'Mouth' === n
                ? r === (e.mouth ?? 'smile')
                : 'Gown' === n
                  ? e.gown === r
                  : 'Glasses' === n
                    ? !!e.glasses
                    : 'Scarf' === n
                      ? !!e.scarf
                      : i.visible
      }
      for (let t of ee) t.mesh.visible = e.gown === t.kind
    },
    setFace: (e, t) => {
      for (let [i, n] of Object.entries(l)) {
        let [r, a] = i.split(':')
        ;('Eyes' === r && (n.visible = a === (e ?? 'open')),
          'Mouth' === r && (n.visible = a === (t ?? 'smile')))
      }
    },
    armQuat: Q,
    head: g,
    body: B,
    eyes: A,
    hands: K,
    arms: $,
    anchors: et,
    kit: {
      keep: c,
      plain: M,
      tube: S,
      onHead: v,
      toHead: _,
      offHead: b
    },
    size: {
      height: 12,
      width: 6.5,
      depth: 5
    },
    dispose: () => o.forEach((e) => e.dispose())
  }
}
export const resetPose = function (e) {
  let t = e.head.userData.base
  ;(t ? e.head.rotation.copy(t) : e.head.rotation.set(0, 0, 0),
    e.head.position.copy(s8),
    e.body.scale.set(1, 1, 1),
    e.eyes.forEach((e) => (e.scale.y = e.userData.baseScaleY)))
}
export { sO as x931_W }
export { sJ as x931_H }
export { sY as x931_U }
export { sz as x931_y }
export { sF as x931_Y }
