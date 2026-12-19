import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CapsuleGeometry,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Euler,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  Object3D,
  Quaternion,
  Shape,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

import { CAT_PALETTE, createCat, x931_H, x931_U, x931_W, x931_Y, x931_y } from './cat.js'
let t, a, o, l, n, r, i, s, d, h, c, p, w, m, u
let k = {
    blue: '#5EB2EC',
    cream: '#F7F3EE',
    blush: '#F49A8C',
    mouth: '#A83038',
    tongue: '#EE7F72',
    eye: '#1D1616',
    bag: '#CDBBA8',
    bagSide: '#B5A493',
    flap: '#DE9F63',
    trim: '#F3C567',
    strap: '#DD6A3A',
    buckle: '#8E8F99'
  },
  b = (e = 0, t = 0, a = 0) => new Vector3(e, t, a),
  x = (e, t = 0, a = 1) => Math.min(a, Math.max(t, e)),
  M =
    ((t = b(2.95, 6, 0.1)),
    (a = b(0.8, -0.26, -0.54).normalize()),
    (o = b()
      .crossVectors(a, b(0, 1, 0))
      .normalize()),
    (l = b().crossVectors(o, a).normalize()),
    (n = o.clone().multiplyScalar(0.955336489125606).addScaledVector(l, 0.29552020666133955)),
    (r = b().crossVectors(n, a).normalize()),
    {
      root: t,
      dir: a,
      n,
      w: r,
      len: 1.75,
      r0: 0.66,
      r1: 0.42,
      flat: 0.62
    }),
  v =
    ((i = b()),
    (s = b().copy(M.root).addScaledVector(M.dir, M.len)),
    (e, t, a) => {
      i.set(Math.abs(e), t, a).sub(M.root)
      let o = i.dot(M.dir),
        l = i.dot(M.n),
        n = i.dot(M.w)
      return (
        i
          .copy(M.root)
          .addScaledVector(M.dir, o)
          .addScaledVector(M.n, l / M.flat)
          .addScaledVector(M.w, n),
        x931_H(i, M.root, s, M.r0, M.r1) * M.flat
      )
    }),
  E = (e) => (t, a, o) => {
    let l = x931_Y(
      x931_W(t, a - 7.4, o - 0, 3.24, 2.95, 3),
      x931_W(t, a - 6.45, o - 0.25, 3.3, 1.68, 2.85),
      1
    )
    ;((l = x931_Y(l, x931_W(Math.abs(t) - 1.7, a - 6.42, o - 1.7, 1.25, 0.95, 1.15), 0.8)),
      (l = x931_Y(l, x931_W(Math.abs(t) - 1.95, a - 5.95, o - 2, 1, 0.68, 0.95), 0.42)))
    let n = Math.min(1, (t / 1.32) ** 2)
    if (
      ((l = x931_Y(l, x931_W(t, a - 6.72 + 0.22 * n, o - 2.98, 1.32, 0.42, 1), 0.35)),
      e && o > 1.4 && a > 5.4 && a < 6.9 && 1.3 > Math.abs(t))
    ) {
      var r
      let e,
        n,
        i,
        s,
        d,
        h = x931_y(
          ((r = a - 6.24),
          (i = Math.hypot((e = t / 0.74), (n = r / 0.54))),
          (s = Math.hypot(e / 0.74, n / 0.54)) < 1e-9 ? -0.54 : (i * (i - 1)) / s),
          a - (6.24 + 0.1 * (1 - Math.sqrt(x(1 - ((Math.abs(t) - (d = 0.37)) / d) ** 2)))),
          0.05
        )
      l = Math.min(
        (l = x931_y(l, -x931_y(h, -x931_W(t, a - 6.45, o - 0.25, 2.75, 1.38, 2.3), 0.1), 0.06)),
        Math.max(x931_W(t, a - 5.86, o - 2.3, 0.62, 0.3, 0.55), h + 0.04)
      )
    }
    if (a > 9.3) {
      let e = 0.3 - 0.08 * x((a - 9.9) / 2)
      l = x931_Y(
        l,
        x931_y(
          x931_y(
            x931_y(
              Math.hypot(o - -2.043, a - 8.9) - 3.203,
              1.275 - Math.hypot(o - -2.15, a - 10.85),
              0.45
            ),
            -(o + 2),
            0.3
          ) - 0.1,
          Math.abs(t) - e,
          0.1
        ),
        0.25
      )
    }
    return (Math.abs(t) > 2 && a < 7.2 && a > 4.4 && (l = x931_Y(l, v(t, a, o), 0.3)), l)
  },
  F = E(!0),
  P = E(!1),
  z =
    ((d = b()),
    (h = b(0.98, 1.45, 0.05)),
    (c = b(0.98, 0.5, 0.1)),
    (p = [b(0, 1.95, -1.15), b(0, 1.05, -2.15), b(0, 0.5, -2.85)]),
    (e, t, a) => {
      let o = x931_Y(
        x931_W(e, t - 2.25, a - 0.05, 2.2, 1.85, 1.85),
        x931_W(e, t - 4, a, 1.72, 1.5, 1.55),
        0.8
      )
      if (t < 2.4) {
        d.set(Math.sqrt(e * e + 0.01), t, a)
        let l = x931_H(d, h, c, 0.62, 0.64),
          n = x931_W(d.x - 0.98, t - 0.32, a - 0.28, 0.72, 0.38, 0.92)
        o = x931_Y(o, x931_Y(l, n, 0.25), 0.35)
      }
      if (a < -0.6 && t < 2.8) {
        d.set(e, t, a)
        let l = Math.min(x931_H(d, p[0], p[1], 0.72, 0.46), x931_H(d, p[1], p[2], 0.46, 0.28))
        for (let n of ((o = x931_Y(o, l, 0.35)), [-1, 1])) {
          let l = e - 0.78 * n,
            r = a + 3.2,
            i = 0.5 * n,
            s = l * Math.cos(i) - r * Math.sin(i),
            d = l * Math.sin(i) + r * Math.cos(i)
          o = x931_Y(o, x931_W(s, t - 0.34, d, 0.98, 0.15, 0.4), 0.2)
        }
      }
      return Math.max((o = x931_y(o, -t, 0.05)), t - 5.6)
    }),
  C = {
    a: b(1.9, 3.88, 0.05),
    b: b(3.12, 2.66, 0.2),
    ra: 0.7,
    rb: 0.4,
    flat: 0.9
  },
  S =
    ((w = b().subVectors(C.b, C.a).normalize()),
    (m = b()
      .crossVectors(w, b(0, 0, 1))
      .normalize()
      .negate()),
    (u = b()),
    (e, t, a) => {
      u.set(e, t, a).sub(C.a)
      let o = u.dot(m)
      return (
        u.addScaledVector(m, o / C.flat - o).add(C.a),
        x931_H(u, C.a, C.b, C.ra, C.rb) * C.flat
      )
    }),
  B = (e) => {
    let t = new Color(e)
    return `vec3(${t.r.toFixed(5)}, ${t.g.toFixed(5)}, ${t.b.toFixed(5)})`
  },
  I = (e) => `vec3(${e.x.toFixed(4)}, ${e.y.toFixed(4)}, ${e.z.toFixed(4)})`,
  V = (e) => `
  vec3 bodyPaint(vec3 P) {
    vec3 c = ${B(k.blue)};
    float ax = abs(P.x);
    // white lower face: from the snout's lip, its edge curving up at the sides round the cheeks
    float yb = 6.52 + 0.14 * smoothstep(1.5, 2.8, ax) - 1.5 * smoothstep(0.3, -1.3, P.z);
    float g0 = yb - P.y;
    float w0 = fwidth(g0) + 0.004;
    float cream = smoothstep(-w0, w0, g0);
    // the side fins: white along the lower half, past the root
    vec3 fd = vec3(ax, P.y, P.z) - ${I(M.root)};
    float fu = dot(fd, ${I(M.dir)});
    float fv = dot(fd, ${I(M.w)});
    float fperp = length(fd - fu * ${I(M.dir)});
    float onFin = smoothstep(0.3, 0.6, fu) * (1.0 - smoothstep(0.62, 0.75, fperp));
    float fw = fwidth(fv) + 0.004;
    cream = mix(cream, smoothstep(fw, -fw, fv + 0.04), onFin);
    // two little white freckles up on each side
    vec2 s1 = vec2(ax - 2.82, P.y - 7.05), s2 = vec2(ax - 2.9, P.y - 6.86);
    float fr = max(1.0 - smoothstep(0.075, 0.095, length(s1)), 1.0 - smoothstep(0.055, 0.075, length(s2)));
    cream = max(cream, fr * step(0.0, P.z));
    c = mix(c, ${B(k.cream)}, cream);
    // blush: soft ovals on the white cheeks
    vec2 q = vec2((ax - 2.02) / 0.46, (P.y - 6.05) / 0.3);
    float bl = 1.0 - smoothstep(0.85, 1.0, length(q));
    c = mix(c, ${B(k.blush)}, bl * 0.9 * step(0.8, P.z));
    ${
      e
        ? `// the mouth: dark red inside, coral tongue on the floor
    float mh = 0.3700;
    float ma = clamp(1.0 - pow((ax - mh) / mh, 2.0), 0.0, 1.0);
    float mtop = 6.2400 + 0.1000 * (1.0 - sqrt(ma));
    vec2 me = vec2(P.x / 0.7400, (P.y - 6.2400) / 0.5400);
    float m2 = max((length(me) - 1.0) * 0.5400, P.y - mtop);
    float inMouth = (1.0 - smoothstep(-0.005, 0.03, m2)) * step(1.6, P.z);
    vec3 inside = mix(${B(k.mouth)}, ${B(k.tongue)}, smoothstep(6.07, 5.98, P.y));
    c = mix(c, inside, inMouth);`
        : ''
    }
    return c;
  }`,
  $ = `
  vec3 bodyPaint(vec3 P) {
    vec3 c = ${B(k.blue)};
    // big white belly on the front
    vec2 q = vec2(P.x / 1.8, (P.y - 2.95) / 2.0);
    float e = 1.0 - dot(q, q);
    float w = fwidth(e) + 0.004;
    c = mix(c, ${B(k.cream)}, smoothstep(-w, w, e) * smoothstep(0.3, 0.7, P.z));
    return c;
  }`,
  T = ['mortarboard', 'beret', 'explorer', 'headphones', 'goggles'],
  A = ['open', 'happy', 'wink', 'sleep', 'sad'],
  q = ['open', 'smile', 'o', 'sad']
function D(e = {}, t = {}) {
  let a,
    o = !!t.wardrobe,
    l = [],
    n = (e) => (l.push(e), e),
    r = (e = '#ffffff', t = 0.3, a = 0.3) =>
      n(
        new MeshPhysicalMaterial({
          color: e,
          roughness: t,
          metalness: 0,
          clearcoat: a,
          clearcoatRoughness: 0.3
        })
      ),
    i = (e, t = 0.45, a = 0.15) =>
      n(
        new MeshPhysicalMaterial({
          color: e,
          roughness: t,
          clearcoat: a
        })
      ),
    s = (e, t, a, o = 48) => new Mesh(n(new TubeGeometry(new CatmullRomCurve3(e), o, t, 12)), a),
    d = (e, t) => {
      let a = r()
      return (
        (a.onBeforeCompile = (t) => {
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
        (a.customProgramCacheKey = () => t),
        a
      )
    },
    h = (e, t, a, o, l, r, i) => {
      let s = new Mesh(n(new RoundedBoxGeometry(e, t, a, 3, o)), l)
      return (s.position.copy(r), i.add(s), s)
    },
    c = {},
    p = (e, t, a, l) => {
      if (!a && !o) return
      let n = new Set(t.children)
      l()
      let r = new Group()
      for (let a of ((r.name = e), [...t.children])) n.has(a) || r.add(a)
      ;(t.add(r), (r.visible = a), (c[e] = r))
    },
    w = new Group()
  w.name = 'dolphin'
  let m = new Group()
  ;((m.name = 'figure'), w.add(m))
  let u = new Group()
  ;((u.name = 'body'), m.add(u))
  let x = new Mesh(n(x931_U(z, b(-2.5, -0.1, -4), b(2.5, 5.7, 2.3), 0.04)), d($, 'dolphin-body'))
  ;((x.name = 'bodyMesh'), u.add(x))
  let M = n(x931_U(S, b(0.9, 1.8, -0.7), b(3.8, 4.7, 1), 0.03)),
    v = d(((a = k.blue), `vec3 bodyPaint(vec3 P) { return ${B(a)}; }`), 'dolphin-blue'),
    E = (e, t = {}) => {
      let a = 'left' === e ? -1 : 1,
        o = Math.PI / 180
      if (t.reach) {
        let e = b(a * (C.b.x - C.a.x), C.b.y - C.a.y, C.b.z - C.a.z).normalize(),
          l = b(a * (t.reach[0] - C.a.x), t.reach[1] - C.a.y, t.reach[2] - C.a.z).normalize()
        return new Quaternion()
          .setFromUnitVectors(e, l)
          .premultiply(new Quaternion().setFromAxisAngle(l, a * (t.twist ?? 0) * o))
      }
      return new Quaternion().setFromEuler(
        new Euler(-(t.forward ?? 0) * o, a * (t.twist ?? 0) * o, a * (t.raise ?? 0) * o)
      )
    },
    I = {},
    G = {}
  for (let t of ['left', 'right']) {
    let a = 'left' === t ? -1 : 1,
      o = new Group()
    ;((o.name = `${t}Flipper`),
      o.position.set(a * C.a.x, C.a.y, C.a.z),
      o.quaternion.copy(E(t, e.arms?.[t])),
      u.add(o))
    let l = new Group()
    ;(l.position.set(-a * C.a.x, -C.a.y, -C.a.z), o.add(l))
    let n = new Mesh(M, v)
    ;((n.name = `${t}FlipperMesh`), (n.scale.x = a), l.add(n))
    let r = new Object3D()
    ;((r.name = `${t}Hand`),
      r.position.set(a * C.b.x, C.b.y, C.b.z),
      l.add(r),
      (I[t] = r),
      (G[t] = o))
  }
  let W = (e, t, a) => x931_Y(z(e, t, a), S(Math.abs(e), t, a), 0.35),
    j = (e, t, a) => {
      let o = (a) => W(Math.sin(e) * a, t, Math.cos(e) * a),
        l = 0.1
      for (; l < 4 && 0 > o(l + 0.02);) l += 0.02
      let n = l + 0.02
      for (let e = 0; e < 20; e++) {
        let e = (l + n) / 2
        0 > o(e) ? (l = e) : (n = e)
      }
      return b(a * Math.sin(e) * l, t, Math.cos(e) * l)
    },
    H = new Group()
  ;((H.name = 'backpack'), u.add(H))
  let Y =
      ((e, t = 1) => {
        let a = 0.1,
          o = 3
        for (let t = 0; t < 28; t++) {
          let t = (a + o) / 2
          0 > z(Math.sin(e) * t, 2.95, Math.cos(e) * t) ? (a = t) : (o = t)
        }
        return b(t * Math.sin(e) * a, 2.95, Math.cos(e) * a)
      })(Math.PI).z -
      0.6 +
      0.08,
    O = Y - 0.6,
    U = r(k.bag, 0.55, 0.1),
    _ = r(k.flap, 0.45, 0.2),
    Z = r(k.trim, 0.4, 0.25),
    N = r(k.buckle, 0.35, 0.4),
    R = r(k.bagSide, 0.55, 0.1)
  h(3.15, 2.6, 1.2, 0.36, U, b(0, 2.95, Y), H)
  for (let e of (h(3.25, 1.25, 1.3, 0.36, _, b(0, 3.685, Y - 0.01), H),
  h(3.21, 0.12, 0.1, 0.05, Z, b(0, 3.1, O - 0.03), H),
  [-1, 1]))
    (h(0.1, 0.12, 0.95, 0.05, Z, b(1.605 * e, 3.1, Y), H),
      h(0.24, 0.8, 0.06, 0.03, _, b(0.72 * e, 3.06 - 0.3, O - 0.02), H),
      h(0.34, 0.24, 0.08, 0.035, N, b(0.72 * e, 2.64, O - 0.05), H),
      h(0.12, 0.95, 1.2 - 0.4, 0.05, R, b(1.595 * e, 2.5, Y), H))
  let K = new Mesh(n(new TorusGeometry(0.36, 0.085, 12, 32, Math.PI)), _)
  ;(K.position.set(0, 4.29, Y), H.add(K))
  let L = r(k.strap, 0.45, 0.2),
    J = (e) =>
      b(
        W(e.x + 0.001, e.y, e.z) - W(e.x - 0.001, e.y, e.z),
        W(e.x, e.y + 0.001, e.z) - W(e.x, e.y - 0.001, e.z),
        W(e.x, e.y, e.z + 0.001) - W(e.x, e.y, e.z - 0.001)
      ).normalize()
  for (let e of [-1, 1]) {
    let { geometry: t, curve: a } = (function (e, t) {
        let a = new CatmullRomCurve3(e, !1, 'centripetal'),
          o = [],
          l = [],
          n = b(),
          r = b(),
          i = b(),
          s = b()
        for (let e = 0; e <= 180; e++) {
          let l = e / 180
          ;(a.getPointAt(l, n),
            a.getTangentAt(l, r),
            i
              .set(
                t(n.x + 0.001, n.y, n.z) - t(n.x - 0.001, n.y, n.z),
                t(n.x, n.y + 0.001, n.z) - t(n.x, n.y - 0.001, n.z),
                t(n.x, n.y, n.z + 0.001) - t(n.x, n.y, n.z - 0.001)
              )
              .normalize(),
            s.crossVectors(r, i).normalize(),
            i.crossVectors(s, r).normalize())
          for (let e = 0; e < 24; e++) {
            let t = (e / 24) * Math.PI * 2,
              a = Math.cos(t),
              l = Math.sin(t),
              r = Math.sign(a) * Math.abs(a) ** 0.5,
              d = 0.085 * (1 + Math.sign(l) * Math.abs(l) ** 0.6) - 0.03
            o.push(
              n.x + 0.31 * s.x * r + i.x * d,
              n.y + 0.31 * s.y * r + i.y * d,
              n.z + 0.31 * s.z * r + i.z * d
            )
          }
        }
        for (let e = 0; e < 180; e++)
          for (let t = 0; t < 24; t++) {
            let a = 24 * e + t,
              o = 24 * e + ((t + 1) % 24),
              n = a + 24,
              r = o + 24
            l.push(a, n, o, o, n, r)
          }
        let d = new BufferGeometry()
        return (
          d.setAttribute('position', new Float32BufferAttribute(o, 3)),
          d.setIndex(l),
          d.computeVertexNormals(),
          {
            geometry: d,
            curve: a
          }
        )
      })(
        [
          [Math.PI - 0.35, 4.05],
          [Math.PI - 0.95, 4.38],
          [Math.PI / 2 + 0.15, 4.45],
          [1.25, 4.36],
          [1.08, 4],
          [1.02, 3.5],
          [1.05, 3],
          [1.25, 2.72],
          [1.65, 2.58],
          [2.15, 2.45],
          [Math.PI - 0.65, 2.25],
          [Math.PI - 0.35, 2]
        ].map(([t, a]) => j(t, a, e)),
        W
      ),
      o = new Mesh(n(t), L)
    ;((o.name = e < 0 ? 'leftStrap' : 'rightStrap'), H.add(o))
    let l = 0,
      r = 1 / 0
    for (let e = 0; e <= 100; e++) {
      let t = a.getPointAt(e / 100),
        o = Math.abs(t.y - 3.85) + 9 * (t.z < 0.3)
      o < r && ((r = o), (l = e / 100))
    }
    let i = a.getPointAt(l),
      s = a.getTangentAt(l),
      d = J(i),
      c = b().crossVectors(s, d).normalize()
    ;(d.crossVectors(c, s).normalize(),
      h(
        0.72,
        0.22,
        0.08,
        0.035,
        Z,
        i.clone().addScaledVector(d, 0.17),
        H
      ).quaternion.setFromRotationMatrix(new Matrix4().makeBasis(c, s.clone().negate(), d)))
  }
  let Q = b(0, 5, 0),
    X = new Group()
  ;((X.name = 'head'),
    X.position.copy(Q),
    (X.position.y -= 0.25),
    (X.userData.baseY = X.position.y),
    m.add(X))
  let ee = (e, t) => (e.position.copy(t).sub(Q), X.add(e), e),
    et = [b(-5, 4.4, -3.5), b(5, 12.5, 4.6)],
    ea = (e.mouth ?? 'open') === 'open'
  ;(p('Head:open', X, ea, () => {
    let e = new Mesh(n(x931_U(F, et[0], et[1], 0.04)), d(V(!0), 'dolphin-head-open'))
    ;((e.name = 'headMesh'), ee(e, b()))
  }),
    p('Head:closed', X, !ea, () => {
      let e = new Mesh(n(x931_U(P, et[0], et[1], 0.04)), d(V(!1), 'dolphin-head-closed'))
      ;((e.name = 'headMesh'), ee(e, b()))
    }))
  let eo = b(0, 7.4, 0.1),
    el = (e) => {
      let t = e.clone().normalize(),
        a = (e) => P(eo.x + t.x * e, eo.y + t.y * e, eo.z + t.z * e),
        o = 0.2,
        l = 6
      for (let e = 0; e < 40; e++) {
        let e = (o + l) / 2
        0 > a(e) ? (o = e) : (l = e)
      }
      let n = eo.clone().addScaledVector(t, o)
      return {
        p: n,
        n: en(P, n)
      }
    },
    en = (e, t) =>
      b(
        e(t.x + 0.001, t.y, t.z) - e(t.x - 0.001, t.y, t.z),
        e(t.x, t.y + 0.001, t.z) - e(t.x, t.y - 0.001, t.z),
        e(t.x, t.y, t.z + 0.001) - e(t.x, t.y, t.z - 0.001)
      ).normalize(),
    er = (e, t) => {
      let a = -1,
        o = 4.5
      for (let l = 0; l < 40; l++) {
        let l = (a + o) / 2
        0 > P(e, t, l) ? (a = l) : (o = l)
      }
      let l = b(e, t, a)
      return {
        p: l,
        n: en(P, l)
      }
    },
    ei = (e, t = 0.03) =>
      e.map(([e, a]) => {
        let o = er(e, a)
        return o.p.addScaledVector(o.n, t).sub(Q)
      }),
    es = n(
      new MeshPhysicalMaterial({
        color: k.eye,
        roughness: 0.35,
        clearcoat: 0.35,
        clearcoatRoughness: 0.35
      })
    ),
    ed = n(new SphereGeometry(1, 40, 24)),
    eh = n(
      new MeshBasicMaterial({
        color: '#FFFFFF'
      })
    ),
    ec = [],
    ep = (e, t, a, o) => {
      let l = new Mesh(ed, a)
      return (l.scale.setScalar(t), l.position.copy(e), o.add(l), l)
    },
    ew = (e) => {
      let { p: t, n: a } = er(1.52 * e, 7.08),
        o = new Group()
      ;((o.name = e < 0 ? 'leftEye' : 'rightEye'),
        ee(o, t.clone().addScaledVector(a, -0.05)),
        o.quaternion.setFromUnitVectors(
          b(0, 0, 1),
          a
            .clone()
            .lerp(b(0, 0, 1), 0.35)
            .normalize()
        ))
      let l = new Mesh(ed, es)
      ;(l.scale.set(0.45, 0.57, 0.22), o.add(l))
      let n = new Mesh(ed, eh)
      ;(n.scale.set(0.095, 0.095, 0.04),
        n.position.set(0.17, 0.25, 0.2),
        o.add(n),
        (o.userData.baseScaleY = 1),
        ec.push(o))
    },
    em = (e, t) => {
      let a = []
      for (let o = 0; o <= 10; o++) {
        let l = -1 + o / 5
        a.push([
          1.52 * e + 0.36 * l,
          7.08 + (t ? 0.16 * (1 - l * l) - 0.04 : -0.12 * (1 - l * l) - 0.06)
        ])
      }
      let o = ei(a, 0.05)
      ;(X.add(s(o, 0.075, es, 24)), ep(o[0], 0.075, es, X), ep(o[o.length - 1], 0.075, es, X))
    },
    eu = (e, t = !1) => {
      let a = []
      for (let o = 0; o <= 6; o++) {
        let l = -1 + o / 3
        a.push([e * (1.6 + 0.24 * l), 8.28 + 0.06 * (1 - l * l) - (t ? 0.14 : 0.01) * l])
      }
      let o = ei(a),
        l = new Group()
      ;((l.name = e < 0 ? 'leftEyebrow' : 'rightEyebrow'),
        X.add(l),
        l.add(
          new Mesh(
            n(
              (function (e) {
                let t = new TubeGeometry(e, 24, 1, 12),
                  a = t.getAttribute('position'),
                  o = b(),
                  l = b()
                for (let t = 0; t <= 24; t++) {
                  let n = t / 24,
                    r = 0.06 + (0.085 - 0.06) * (1 - n) ** 0.8
                  e.getPointAt(n, o)
                  for (let e = 0; e <= 12; e++) {
                    let n = 13 * t + e
                    ;(l.fromBufferAttribute(a, n).sub(o).multiplyScalar(r).add(o),
                      a.setXYZ(n, l.x, l.y, l.z))
                  }
                }
                return (t.computeVertexNormals(), t)
              })(new CatmullRomCurve3(o))
            ),
            es
          )
        ),
        ep(o[0], 0.085, es, l),
        ep(o[o.length - 1], 0.06, es, l))
    },
    ef = e.eyes ?? 'open'
  for (let e of A)
    p(`Eyes:${e}`, X, e === ef, () => {
      for (let t of [-1, 1])
        ('happy' === e || ('wink' === e && t > 0) ? em(t, !0) : 'sleep' === e ? em(t, !1) : ew(t),
          eu(t, 'sad' === e))
    })
  let ey = i('#5A2B30', 0.4, 0.2),
    eg = e.mouth ?? 'open'
  for (let e of q)
    'open' !== e &&
      p(`Mouth:${e}`, X, e === eg, () => {
        if ('smile' === e) {
          let e = []
          for (let t = 0; t <= 16; t++) {
            let a = -0.56 + (1.12 * t) / 16
            e.push([a, 6.3 - 0.12 * Math.sin((Math.PI * Math.abs(a)) / 0.56)])
          }
          let t = ei(e, 0.02)
          ;(X.add(s(t, 0.045, ey, 48)), ep(t[0], 0.045, ey, X), ep(t[t.length - 1], 0.045, ey, X))
        } else if ('o' === e) {
          let { p: e, n: t } = er(0, 6.02),
            a = new Group()
          ;(ee(a, e.clone().addScaledVector(t, -0.04)),
            a.quaternion.setFromUnitVectors(b(0, 0, 1), t))
          let o = new Mesh(ed, i(k.mouth, 0.5, 0.1))
          ;(o.scale.set(0.24, 0.29, 0.08), a.add(o))
          let l = new Mesh(n(new TorusGeometry(1, 0.16, 12, 40)), ey)
          ;(l.scale.set(0.24, 0.29, 0.3), (l.position.z = 0.03), a.add(l))
        } else {
          let e = []
          for (let t = 0; t <= 10; t++) {
            let a = -0.42 + (0.84 * t) / 10
            e.push([a, 6 + 0.11 * (1 - (a / 0.42) ** 2)])
          }
          let t = ei(e, 0.02)
          ;(X.add(s(t, 0.045, ey, 32)), ep(t[0], 0.045, ey, X), ep(t[t.length - 1], 0.045, ey, X))
        }
      })
  let ek = (e, t, a, o, l = 0) => {
      let { p: n, n: r } = er(t, a),
        i = b(0, 1, 0).lerp(r, o).normalize()
      ;(e.quaternion.setFromUnitVectors(b(0, 1, 0), i), ee(e, n.addScaledVector(i, l)))
    },
    eb = '#2E3274',
    ex = e.hat ?? null
  for (let e of T)
    p(`Hat:${e}`, X, e === ex, () => {
      if ('mortarboard' === e) {
        let e = i(eb, 0.5, 0.1),
          t = i('#F2B33D', 0.4, 0.3),
          a = new Group()
        ;((a.name = 'gradCap'),
          ek(a, 0, 9.45, 0.55, 0.2),
          a.add(new Mesh(n(new CylinderGeometry(0.85, 0.95, 0.75, 40)), e)))
        let o = new Mesh(n(new RoundedBoxGeometry(2.2, 0.14, 2.2, 3, 0.05)), e)
        ;((o.position.y = 0.44), a.add(o))
        let l = new Mesh(n(new SphereGeometry(0.12, 24, 16)), t)
        ;((l.position.y = 0.52), (l.scale.y = 0.6), a.add(l))
        let r = [
          b(0, 0.53, 0),
          b(0.5, 0.53, 0.5),
          b(0.95, 0.52, 0.95),
          b(1.02, 0.38, 1.02),
          b(1.02, 0, 1.02)
        ]
        a.add(s(r, 0.035, t, 32))
        let d = new Mesh(n(new CylinderGeometry(0.06, 0.14, 0.4, 20)), t)
        ;(d.position.set(1.02, -0.2, 1.02), a.add(d))
      } else if ('beret' === e) {
        let e = new Group()
        ;((e.name = 'beret'), ek(e, 0.8, 9.55, 0.55, 0.22), e.rotateZ(-0.25))
        let t = i('#E5574D', 0.6, 0.05),
          a = new Mesh(ed, t)
        ;(a.scale.set(1.3, 0.62, 1.18), (a.position.y = 0.12), e.add(a))
        let o = new Mesh(n(new TorusGeometry(0.88, 0.13, 12, 40)), i('#C9443B', 0.6, 0.05))
        ;((o.rotation.x = Math.PI / 2), (o.position.y = -0.18), e.add(o))
        let l = new Mesh(n(new CylinderGeometry(0.06, 0.08, 0.24, 12)), t)
        ;((l.position.y = 0.78), e.add(l))
      } else if ('explorer' === e) {
        let e = new Group()
        ;((e.name = 'explorerHat'), ek(e, 0, 9.5, 0.6, -0.12))
        let t = i('#D2A869', 0.65, 0.05)
        e.add(new Mesh(n(new CylinderGeometry(1.42, 1.46, 0.1, 48)), t))
        let a = new Mesh(n(new SphereGeometry(1, 40, 20, 0, 2 * Math.PI, 0, Math.PI / 2)), t)
        ;(a.scale.set(0.95, 0.85, 0.9), e.add(a))
        let o = new Mesh(
          n(new CylinderGeometry(0.94, 0.95, 0.2, 40, 1, !0)),
          i('#7B5532', 0.6, 0.05)
        )
        ;((o.position.y = 0.13), e.add(o))
      } else if ('headphones' === e) {
        let e = i(eb, 0.35, 0.4),
          t = i('#6C6FD0', 0.5, 0.1),
          a = (e) =>
            el(b(Math.sin(e), 0.8775825618903728 * Math.cos(e), 0.479425538604203 * Math.cos(e))),
          o = []
        for (let e = 0; e <= 16; e++) {
          let t = a(-1.3 + (2.6 * e) / 16)
          o.push(t.p.addScaledVector(t.n, 0.2).sub(Q))
        }
        let l = s(o, 0.15, e, 64)
        for (let o of ((l.name = 'headphoneBand'), X.add(l), [-1, 1])) {
          let l = a(1.42 * o),
            r = new Group()
          ;(ee(r, l.p.addScaledVector(l.n, 0.18)), r.quaternion.setFromUnitVectors(b(0, 1, 0), l.n))
          let i = new Mesh(n(new CylinderGeometry(0.85, 0.85, 0.55, 40)), e)
          ;((i.position.y = 0.12), r.add(i))
          let s = new Mesh(n(new TorusGeometry(0.68, 0.19, 16, 40)), t)
          ;((s.rotation.x = Math.PI / 2), (s.position.y = -0.12), r.add(s))
        }
      } else {
        let e = i('#2BB3A3', 0.5, 0.15),
          t = i(eb, 0.35, 0.4),
          a = n(
            new MeshPhysicalMaterial({
              color: '#CDEFFF',
              roughness: 0.05,
              clearcoat: 1,
              transmission: 0.2,
              transparent: !0,
              opacity: 0.75
            })
          ),
          o = []
        for (let e = 0; e <= 40; e++) {
          let t = (e / 40) * Math.PI * 2,
            a = el(b(Math.sin(t), 0.42 + 0.1 * Math.cos(t), Math.cos(t)))
          o.push(a.p.addScaledVector(a.n, 0.06).sub(Q))
        }
        for (let l of (X.add(s(o, 0.1, e, 96)), [-1, 1])) {
          let { p: e, n: o } = er(0.78 * l, 8.95),
            r = new Group()
          ;(ee(r, e.addScaledVector(o, 0.12)), r.quaternion.setFromUnitVectors(b(0, 1, 0), o))
          let i = new Mesh(n(new CylinderGeometry(0.55, 0.6, 0.3, 40)), t)
          r.add(i)
          let s = new Mesh(n(new CylinderGeometry(0.44, 0.44, 0.32, 40)), a)
          ;((s.position.y = 0.02), r.add(s))
        }
        let { p: l, n: r } = er(0, 8.98)
        ee(
          new Mesh(n(new RoundedBoxGeometry(0.5, 0.2, 0.2, 2, 0.06)), t),
          l.addScaledVector(r, 0.12)
        )
      }
    })
  p('Glasses', X, !!e.glasses, () => {
    let e = i(eb, 0.3, 0.5),
      t = []
    for (let a of [-1, 1]) {
      let { p: o, n: l } = er(1.52 * a, 7.08),
        r = l
          .clone()
          .lerp(b(0, 0, 1), 0.35)
          .normalize(),
        i = o.addScaledVector(r, 0.28),
        d = new Mesh(n(new TorusGeometry(0.72, 0.075, 12, 48)), e)
      ;(d.quaternion.setFromUnitVectors(b(0, 0, 1), r),
        ee(d, i),
        t.push({
          c: i,
          n: r
        }))
      let h = i.clone().add(b(0.7 * a, 0.05, 0)),
        c = el(b(0.95 * a, -0.08, 0.3)),
        p = el(b(0.95 * a, -0.08, -0.25))
      X.add(
        s(
          [h, c.p.addScaledVector(c.n, 0.08), p.p.addScaledVector(p.n, 0.06)].map((e) => e.sub(Q)),
          0.06,
          e,
          24
        )
      )
    }
    let a = t[0].c.clone().add(b(0.7, 0.05, 0)),
      o = t[1].c.clone().add(b(-0.7, 0.05, 0)),
      l = er(0, 7.4)
    X.add(
      s(
        [a, l.p.addScaledVector(l.n, 0.12), o].map((e) => e.sub(Q)),
        0.065,
        e,
        24
      )
    )
  })
  {
    let t = Math.PI / 180,
      a = e.head ?? {},
      o = e.body ?? {}
    ;(X.rotation.set((a.nod ?? 0) * t, (a.turn ?? 0) * t, -(a.tilt ?? 0) * t),
      (X.userData.base = X.rotation.clone()),
      m.rotation.set((o.pitch ?? 0) * t, (o.turn ?? 0) * t, -(o.lean ?? 0) * t),
      (m.position.y = o.lift ?? 0))
  }
  ;(w.traverse((e) => {
    e.isMesh && (e.castShadow = e.receiveShadow = !0)
  }),
    w.updateMatrixWorld(!0))
  let eM = (e, t) => {
    let a = t ?? 'open'
    for (let [t, o] of Object.entries(c)) {
      let [l, n] = t.split(':')
      ;('Eyes' === l && (o.visible = n === (e ?? 'open')),
        'Mouth' === l && (o.visible = n === a),
        'Head' === l && (o.visible = n === ('open' === a ? 'open' : 'closed')))
    }
  }
  return {
    root: w,
    figure: m,
    parts: c,
    setLook: (e) => {
      for (let [t, a] of Object.entries(c)) {
        let [o, l] = t.split(':')
        ;('Hat' === o && (a.visible = (e.hat ?? null) === l),
          'Glasses' === o && (a.visible = !!e.glasses))
      }
      eM(e.eyes, e.mouth)
    },
    setFace: eM,
    armQuat: E,
    head: X,
    body: u,
    eyes: ec,
    hands: I,
    arms: G,
    kit: {
      keep: n,
      plain: i,
      tube: s,
      onFace: er,
      toHead: ee
    },
    dispose: () => l.forEach((e) => e.dispose())
  }
}
let G = (e = 0, t = 0, a = 0) => new Vector3(e, t, a),
  W = (e, t) => (e.root.updateMatrixWorld(!0), e.hands[t].getWorldPosition(G())),
  j = (e, t, a, o = G()) => {
    ;(e.figure.add(t), t.position.copy(e.figure.worldToLocal(a.clone())).add(o))
  }
function H(e, t = G()) {
  let { keep: a, plain: o } = e.kit,
    l = new Group()
  l.name = 'Pencil'
  let n = new Mesh(a(new CylinderGeometry(0.15, 0.15, 1.7, 6)), o('#F6C343', 0.4, 0.3))
  l.add(n)
  let r = new Mesh(a(new CylinderGeometry(0.16, 0.16, 0.16, 24)), o('#B8BCC8', 0.3, 0.4))
  ;((r.position.y = 0.93), l.add(r))
  let i = new Mesh(a(new CapsuleGeometry(0.15, 0.12, 6, 16)), o('#F28C9C', 0.5, 0.1))
  ;((i.position.y = 1.1), l.add(i))
  let s = new Mesh(a(new ConeGeometry(0.15, 0.36, 6)), o('#F2D3A6', 0.6, 0.05))
  ;((s.rotation.x = Math.PI), (s.position.y = -1.03), l.add(s))
  let d = new Mesh(a(new ConeGeometry(0.055, 0.13, 12)), o('#3A3A48', 0.4, 0.2))
  ;((d.rotation.x = Math.PI), (d.position.y = -1.18), l.add(d))
  let h = W(e, 'right')
  ;(l.scale.setScalar(1.35), l.rotation.set(0.2, 0, 2.45), j(e, l, h, G(0.2, 0.55, 0.45).add(t)))
}
function Y(e, t = G()) {
  let { keep: a, plain: o } = e.kit,
    l = new Group()
  l.name = 'Flask'
  let n = [
      G(0, 0),
      G(0.52, 0),
      G(0.6, 0.08),
      G(0.6, 0.14),
      G(0.2, 0.86),
      G(0.17, 0.95),
      G(0.17, 1.22),
      G(0.22, 1.28),
      G(0.22, 1.33)
    ].map((e) => new Vector2(e.x, e.y)),
    r = new Mesh(
      a(new LatheGeometry(n, 48)),
      a(
        new MeshPhysicalMaterial({
          color: '#EAF6FF',
          roughness: 0.05,
          clearcoat: 1,
          transparent: !0,
          opacity: 0.35,
          side: DoubleSide
        })
      )
    )
  l.add(r)
  let i = new Mesh(
    a(
      new LatheGeometry(
        [G(0, 0.02), G(0.5, 0.02), G(0.56, 0.1), G(0.56, 0.14), G(0.37, 0.46), G(0, 0.46)].map(
          (e) => new Vector2(e.x, e.y)
        ),
        48
      )
    ),
    o('#4FC3F7', 0.2, 0.6)
  )
  for (let [e, t, n] of (l.add(i),
  [
    [0.05, 1.55, 0.07],
    [-0.08, 1.8, 0.05]
  ])) {
    let r = new Mesh(a(new SphereGeometry(n, 16, 12)), o('#8ED8FA', 0.2, 0.6))
    ;(r.position.set(e, t, 0), l.add(r))
  }
  let s = W(e, 'right')
  ;(l.scale.setScalar(1.5), (l.rotation.z = 0.1), j(e, l, s, G(-0.15, -0.55, 0.55).add(t)))
}
function O(e, t = G()) {
  let { keep: a, plain: o } = e.kit,
    l = new Group()
  l.name = 'Book'
  let n = o('#5B5FC7', 0.45, 0.2),
    r = o('#FBFAF6', 0.6, 0.05)
  for (let e of [-1, 1]) {
    let t = new Group()
    ;((t.rotation.y = -(0.32 * e)), l.add(t))
    let i = new Mesh(a(new BoxGeometry(1.15, 1.45, 0.06)), n)
    ;(i.position.set(0.58 * e, 0, -0.06), t.add(i))
    let s = new Mesh(a(new BoxGeometry(1.06, 1.36, 0.1)), r)
    ;(s.position.set(0.55 * e, 0, 0.02), t.add(s))
    for (let l = 0; l < 4; l++) {
      let n = new Mesh(a(new BoxGeometry(0.66, 0.05, 0.01)), o('#C9CBE8', 0.6, 0))
      ;(n.position.set(0.55 * e, 0.36 - 0.22 * l, 0.075), t.add(n))
    }
  }
  let i = W(e, 'left'),
    s = W(e, 'right')
  ;(l.scale.setScalar(0.9),
    (l.rotation.x = -0.32),
    j(e, l, i.clone().add(s).multiplyScalar(0.5), G(0, 0.08, 0.12).add(t)))
}
function U(e, t = G()) {
  let { keep: a, plain: o } = e.kit,
    l = new Group()
  l.name = 'Globe'
  let n = document.createElement('canvas')
  ;((n.width = 256), (n.height = 128))
  let r = n.getContext('2d')
  for (let [e, t, a, o] of ((r.fillStyle = '#58B9F0'),
  r.fillRect(0, 0, 256, 128),
  (r.fillStyle = '#56C271'),
  [
    [40, 45, 28, 22],
    [62, 85, 16, 22],
    [130, 40, 30, 18],
    [140, 78, 18, 26],
    [205, 50, 34, 20],
    [215, 92, 16, 12]
  ]))
    (r.beginPath(), r.ellipse(e, t, a, o, 0.4, 0, 2 * Math.PI), r.fill())
  let i = a(new CanvasTexture(n))
  i.colorSpace = SRGBColorSpace
  let s = new Mesh(
    a(new SphereGeometry(0.72, 48, 32)),
    a(
      new MeshPhysicalMaterial({
        ...(i && { map: i }),
        roughness: 0.35,
        clearcoat: 0.4
      })
    )
  )
  ;(s.rotation.set(0.2, -0.9, 0.38), l.add(s))
  let d = o(CAT_PALETTE.glasses, 0.35, 0.3),
    h = new Mesh(a(new TorusGeometry(0.86, 0.045, 12, 48, 1.1 * Math.PI)), d)
  ;(h.rotation.set(0, Math.PI / 2, -(0.55 * Math.PI) + 0.38), l.add(h))
  let c = new Mesh(a(new CylinderGeometry(0.06, 0.06, 0.45, 12)), d)
  ;((c.position.y = -1), l.add(c))
  let p = new Mesh(a(new CylinderGeometry(0.42, 0.5, 0.12, 32)), d)
  ;((p.position.y = -1.24), l.add(p))
  let w = W(e, 'right')
  ;(l.scale.setScalar(1.3), j(e, l, w, G(0.45, 0.2, 0.75).add(t)))
}
function _(e) {
  let { keep: t, plain: a } = e.kit,
    o = (e, a) => new Mesh(t(new BoxGeometry(e, 0.16, 0.16)), a),
    l = (t, a, o, l = 0) => {
      ;(t.position.set(a, o, 1.2), (t.rotation.z = l), e.root.add(t))
    },
    n = a('#3F4197', 0.4, 0.3),
    r = a(CAT_PALETTE.main, 0.4, 0.3),
    i = a('#22B573', 0.4, 0.3),
    s = a('#7C70E0', 0.4, 0.3),
    d = new Group()
  ;(d.add(o(0.62, n), o(0.62, n).rotateZ(Math.PI / 2)), l(d, -4.55, 8.6))
  let h = new Group()
  ;(h.add(o(0.56, i), o(0.56, i).rotateZ(Math.PI / 2)),
    l(h, 4.55, 8.3, Math.PI / 4),
    l(o(0.56, r), 4.15, 10.3))
  let c = new Group()
  for (let e of (c.add(o(0.56, s)), [-0.24, 0.24])) {
    let a = new Mesh(t(new SphereGeometry(0.09, 16, 12)), s)
    ;((a.position.y = e), c.add(a))
  }
  l(c, -4.4, 7.2)
}
function Z(e, t, a = G(3.75, 11.1, 1.4)) {
  let o = document.createElement('canvas')
  ;((o.width = 1200), (o.height = 760))
  let l = o.getContext('2d'),
    n = 1164,
    r = 552
  ;(l.beginPath(),
    l.moveTo(220, 36),
    l.lineTo(n - 184, 36),
    l.quadraticCurveTo(n, 36, n, 220),
    l.lineTo(n, r - 184),
    l.quadraticCurveTo(n, r, n - 184, r),
    l.lineTo(508, r),
    l.quadraticCurveTo(316, r + 56, 172, 760 - 1.2 * 36),
    l.quadraticCurveTo(244, r + 32, 284, r),
    l.lineTo(220, r),
    l.quadraticCurveTo(36, r, 36, r - 184),
    l.lineTo(36, 220),
    l.quadraticCurveTo(36, 36, 220, 36),
    l.closePath(),
    (l.fillStyle = '#FFFFFF'),
    l.fill(),
    (l.lineJoin = 'round'),
    (l.lineWidth = 36),
    (l.strokeStyle = '#3F4197'),
    l.stroke())
  let i = getComputedStyle(document.body).fontFamily || 'system-ui, sans-serif',
    s = t.endsWith('!'),
    d = s ? t.slice(0, -1) : t,
    h = 384,
    c = () => (
      (l.font = `800 ${h}px ${i}`),
      [l.measureText(d).width, s ? l.measureText('!').width : 0]
    )
  for (; c()[0] + c()[1] > (n - 36) * 0.78;) h -= 8
  let [p, w] = c(),
    m = l.measureText(t),
    u = (36 + r) / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
    y = (36 + n) / 2 - (p + w + 0.02 * h) / 2
  ;((l.fillStyle = '#3F4197'),
    l.fillText(d, y, u),
    s && ((l.fillStyle = CAT_PALETTE.main), l.fillText('!', y + p + 0.02 * h, u)))
  let k = e.kit.keep(new CanvasTexture(o))
  ;((k.colorSpace = SRGBColorSpace), (k.anisotropy = 8))
  let b = new Sprite(
    e.kit.keep(
      new SpriteMaterial({
        ...(k && { map: k }),
        toneMapped: !1
      })
    )
  )
  ;(b.scale.set(2.9, 2204 / 1200, 1), b.position.copy(a), (b.name = 'SpeechBubble'), e.root.add(b))
}
let N = (e) =>
    e.kit.keep(
      new MeshPhysicalMaterial({
        color: '#F6B93B',
        roughness: 0.28,
        metalness: 0.35,
        clearcoat: 0.6
      })
    ),
  R = (e) => W(e, 'left').add(W(e, 'right')).multiplyScalar(0.5)
function K(e, t = G()) {
  let { keep: a, plain: o } = e.kit,
    l = new Group()
  l.name = 'Trophy'
  let n = N(e),
    r = new Mesh(
      a(
        new LatheGeometry(
          [
            [0, 0.35],
            [0.18, 0.35],
            [0.22, 0.5],
            [0.55, 0.75],
            [0.72, 1.15],
            [0.78, 1.5],
            [0.72, 1.52],
            [0.66, 1.18],
            [0.5, 0.85],
            [0, 0.82]
          ].map(([e, t]) => new Vector2(e, t)),
          48
        )
      ),
      n
    )
  l.add(r)
  let i = new Mesh(a(new CylinderGeometry(0.12, 0.2, 0.4, 24)), n)
  ;((i.position.y = 0.2), l.add(i))
  let s = new Mesh(a(new BoxGeometry(0.9, 0.22, 0.6)), o(CAT_PALETTE.glasses, 0.35, 0.3))
  for (let e of ((s.position.y = -0.08), l.add(s), [-1, 1])) {
    let t = new Mesh(a(new TorusGeometry(0.26, 0.06, 12, 32, Math.PI)), n)
    ;(t.position.set(0.72 * e, 1.18, 0), (t.rotation.z = (-e * Math.PI) / 2), l.add(t))
  }
  let d = L(e, 0.22, o('#FFF3C4', 0.3, 0.5))
  ;(d.position.set(0, 1.12, 0.66),
    (d.rotation.x = -0.25),
    l.add(d),
    l.scale.setScalar(1.4),
    j(e, l, R(e), G(0, -0.95, 0.8).add(t)))
}
function L(e, t, a, o = 5, l = 0.45) {
  let n = new Shape()
  for (let e = 0; e <= 2 * o; e++) {
    let a = Math.PI / 2 + (e * Math.PI) / o,
      r = e % 2 ? t * l : t
    0 === e
      ? n.moveTo(Math.cos(a) * r, Math.sin(a) * r)
      : n.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  let r = e.kit.keep(
    new ExtrudeGeometry(n, {
      depth: 0.04,
      bevelEnabled: !0,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3
    })
  )
  return (r.center(), new Mesh(r, a))
}
function J(e, t = G()) {
  let { keep: a } = e.kit,
    o = new Group()
  o.name = 'Coin'
  let l = N(e),
    n = new Mesh(a(new CylinderGeometry(0.95, 0.95, 0.2, 64)), l)
  ;((n.rotation.x = Math.PI / 2), o.add(n))
  let r = new Mesh(a(new TorusGeometry(0.78, 0.05, 12, 64)), e.kit.plain('#E09B1C', 0.3, 0.5))
  ;((r.position.z = 0.1), o.add(r))
  let i = L(e, 0.48, e.kit.plain('#E09B1C', 0.3, 0.5))
  ;((i.position.z = 0.12),
    o.add(i),
    (o.rotation.x = -0.15),
    o.scale.setScalar(1.45),
    j(e, o, R(e), G(0, 0.1, 0.8).add(t)))
}
function Q(e, t = G()) {
  let { keep: a, plain: o } = e.kit,
    l = new Group()
  l.name = 'Stopwatch'
  let n = o(CAT_PALETTE.glasses, 0.35, 0.4),
    r = new Mesh(a(new CylinderGeometry(0.9, 0.9, 0.3, 64)), n)
  ;((r.rotation.x = Math.PI / 2), l.add(r))
  let i = new Mesh(a(new CircleGeometry(0.76, 64)), o('#FFFFFF', 0.5, 0.2))
  ;((i.position.z = 0.16), l.add(i))
  let s = (e, t, o) => {
    let n = new Mesh(a(new BoxGeometry(0.07, e, 0.03)), o)
    ;(n.geometry.translate(0, e / 2, 0), (n.rotation.z = t), (n.position.z = 0.18), l.add(n))
  }
  ;(s(0.5, 0, n), s(0.42, -2.1, o(CAT_PALETTE.main, 0.4, 0.3)))
  let d = new Mesh(a(new SphereGeometry(0.07, 16, 12)), n)
  ;((d.position.z = 0.2), l.add(d))
  let h = new Mesh(a(new CylinderGeometry(0.13, 0.13, 0.22, 20)), n)
  ;((h.position.y = 1), l.add(h))
  let c = new Mesh(a(new BoxGeometry(0.42, 0.12, 0.2)), n)
  ;((c.position.y = 1.14),
    l.add(c),
    (l.rotation.x = -0.12),
    l.scale.setScalar(1.4),
    j(e, l, R(e), G(0, 0.1, 0.82).add(t)))
}
function X(e, t = G(4.1, 11, 1.2)) {
  let { plain: a, tube: o } = e.kit,
    l = a('#6C6FD0', 0.4, 0.3),
    n = new Group()
  n.name = 'QuestionMark'
  let r = []
  for (let e = 0; e <= 14; e++) {
    let t = (Math.PI / 180) * (160 - (e / 14) * 230)
    r.push(G(0.38 * Math.cos(t), 0.6 + 0.38 * Math.sin(t), 0))
  }
  ;(r.push(G(0.02, 0.12, 0), G(0, -0.12, 0)), n.add(o(r, 0.1, l, 48)))
  let i = new Mesh(e.kit.keep(new SphereGeometry(0.12, 16, 12)), l)
  ;(i.position.set(0, -0.45, 0),
    n.add(i),
    n.position.copy(t),
    (n.rotation.z = -0.15),
    e.root.add(n))
}
function ee(e) {
  let { plain: t } = e.kit,
    a = t('#F6C343', 0.35, 0.4)
  for (let [o, l, n, r] of [
    [-4.2, 9.6, 0.42, a],
    [-3.4, 11.3, 0.26, t('#7C70E0', 0.35, 0.4)],
    [4.1, 10.8, 0.36, t(CAT_PALETTE.main, 0.35, 0.4)],
    [4.4, 8.6, 0.42, a]
  ]) {
    let t = L(e, n, r, 4, 0.32)
    ;(t.position.set(o, l, 1), e.root.add(t))
  }
}
function et(e, t, a, o, l = '#6C6FD0') {
  let n = document.createElement('canvas')
  ;((n.width = 256), (n.height = 256))
  let r = n.getContext('2d')
  ;((r.fillStyle = l),
    (r.font = '800 120px Inter, system-ui, sans-serif'),
    (r.textBaseline = 'alphabetic'),
    r.fillText(t[0], 30, 200),
    (r.font = '800 160px Inter, system-ui, sans-serif'),
    r.fillText(t.slice(1).trim(), 120, 130))
  let i = e.kit.keep(new CanvasTexture(n))
  i.colorSpace = SRGBColorSpace
  let s = new Sprite(
    e.kit.keep(
      new SpriteMaterial({
        ...(i && { map: i }),
        toneMapped: !1
      })
    )
  )
  ;(s.scale.set(o, o, 1), s.position.copy(a), e.root.add(s))
}
let ea = {
    reach: [2.9, 4.9, 1.4]
  },
  eo = {
    reach: [3.3, 5, 1]
  },
  el = {
    glasses: !0,
    scarf: !0
  },
  en = {
    hai: {
      look: {
        ...el,
        mouth: 'open',
        arms: {
          right: ea
        },
        head: {
          tilt: 12
        },
        body: {
          turn: 12
        },
        legs: {
          left: {
            toeIn: 10
          }
        }
      }
    },
    intip: {
      look: {
        ...el,
        mouth: 'open',
        arms: {
          right: {
            reach: [2.5, 4.3, 1.7]
          }
        },
        head: {
          tilt: -18
        },
        body: {
          lean: 12
        },
        legs: {
          right: {
            splay: 6
          }
        }
      },
      view: 4
    },
    yey: {
      look: {
        ...el,
        hat: 'mortarboard',
        eyes: 'happy',
        mouth: 'open',
        arms: {
          left: eo,
          right: eo
        },
        head: {
          tilt: 6
        },
        body: {
          lift: 0.8
        },
        legs: {
          left: {
            swing: -28
          },
          right: {
            swing: -22
          }
        }
      },
      extras: ee,
      view: 12
    },
    juara: {
      look: {
        ...el,
        hat: 'mortarboard',
        eyes: 'happy',
        mouth: 'open',
        arms: {
          left: {
            reach: [0.55, 3.3, 2.4]
          },
          right: {
            reach: [0.55, 3.3, 2.4]
          }
        },
        head: {
          nod: -8,
          tilt: 6
        },
        legs: {
          left: {
            splay: 10
          },
          right: {
            splay: 10
          }
        }
      },
      extras: (e) => (K(e), ee(e)),
      view: 8
    },
    mikir: {
      look: {
        ...el,
        arms: {
          right: {
            reach: [0.75, 4.7, 2.1]
          },
          left: {
            reach: [0.3, 3, 1.8]
          }
        },
        head: {
          tilt: 14,
          nod: -4
        },
        body: {
          turn: 6
        },
        legs: {
          right: {
            toeIn: 12,
            swing: 6
          }
        }
      },
      extras: X,
      view: 10
    },
    baca: {
      look: {
        ...el,
        arms: {
          left: {
            reach: [1.05, 3.15, 2.1]
          },
          right: {
            reach: [1.05, 3.15, 2.1]
          }
        },
        head: {
          nod: 14
        },
        body: {
          turn: 15
        },
        legs: {
          left: {
            swing: 10
          }
        }
      },
      extras: O
    },
    waktu: {
      look: {
        ...el,
        mouth: 'o',
        arms: {
          left: {
            reach: [0.8, 3.1, 2]
          },
          right: {
            reach: [0.8, 3.1, 2]
          }
        },
        head: {
          nod: 6,
          tilt: -8
        },
        body: {
          pitch: 6,
          turn: -12
        },
        legs: {
          left: {
            swing: 22
          },
          right: {
            swing: -18,
            lift: 0.1
          }
        }
      },
      extras: Q,
      view: 26
    },
    koin: {
      look: {
        ...el,
        eyes: 'wink',
        mouth: 'open',
        arms: {
          left: {
            reach: [0.8, 3.1, 2]
          },
          right: {
            reach: [0.8, 3.1, 2]
          }
        },
        head: {
          tilt: 14
        },
        body: {
          turn: -20
        },
        legs: {
          right: {
            swing: -32,
            lift: 0.25
          }
        }
      },
      extras: J,
      view: 6,
      bust: 1.9
    },
    tunjuk: {
      look: {
        ...el,
        mouth: 'open',
        arms: {
          right: {
            reach: [3.8, 4.25, 0.7]
          }
        },
        head: {
          turn: 22,
          tilt: -6
        },
        body: {
          turn: 18
        },
        legs: {
          left: {
            splay: 8
          },
          right: {
            splay: 12
          }
        }
      },
      view: 0
    },
    sedih: {
      look: {
        ...el,
        eyes: 'sad',
        mouth: 'sad',
        arms: {
          left: {
            reach: [0.45, 2.5, 1.5]
          },
          right: {
            reach: [0.45, 2.5, 1.5]
          }
        },
        head: {
          nod: 16,
          tilt: 8
        },
        legs: {
          left: {
            toeIn: 18
          },
          right: {
            toeIn: 18
          }
        }
      },
      view: 10
    },
    tidur: {
      look: {
        ...el,
        eyes: 'sleep',
        arms: {
          left: {
            reach: [0.55, 2.6, 1.9]
          },
          right: {
            reach: [0.55, 2.6, 1.9]
          }
        },
        head: {
          tilt: 22,
          nod: 10
        },
        body: {
          lean: 5
        },
        legs: {
          left: {
            toeIn: 8
          },
          right: {
            toeIn: 8
          }
        }
      },
      extras: (e) => et(e, 'z Z', G(3.6, 11, 1), 2.2)
    }
  },
  er = {
    matematika: {
      look: {
        ...el,
        arms: {
          right: {
            reach: [2.4, 4.5, 2]
          }
        },
        head: {
          tilt: 8
        },
        body: {
          turn: -15
        },
        legs: {
          left: {
            swing: -10
          },
          right: {
            swing: 12
          }
        }
      },
      extras: (e) => (H(e), _(e)),
      view: 10
    },
    ipa: {
      look: {
        ...el,
        scarf: !1,
        gown: 'labcoat',
        mouth: 'o',
        arms: {
          right: {
            reach: [1.6, 4.4, 2.2]
          },
          left: {
            reach: [1.4, 3, 1]
          }
        },
        head: {
          tilt: -10,
          nod: 5
        },
        body: {
          turn: 20,
          lean: 3
        }
      },
      extras: Y,
      view: 22
    },
    'b-inggris': {
      look: {
        ...el,
        hat: 'headphones',
        eyes: 'happy',
        mouth: 'open',
        arms: {
          right: ea
        },
        head: {
          tilt: -12
        },
        body: {
          turn: 10,
          lean: -4
        },
        legs: {
          left: {
            swing: -35,
            lift: 0.3
          }
        }
      },
      extras: (e) => Z(e, 'Hi!')
    },
    'b-indonesia': {
      look: {
        ...el,
        hat: 'beret',
        arms: {
          left: {
            reach: [1.05, 3.15, 2.1]
          },
          right: {
            reach: [1.05, 3.15, 2.1]
          }
        },
        head: {
          nod: 12,
          tilt: 6
        },
        body: {
          turn: -18
        },
        legs: {
          right: {
            swing: 8
          }
        }
      },
      extras: O,
      view: 8
    },
    ips: {
      look: {
        ...el,
        hat: 'explorer',
        arms: {
          right: {
            reach: [2.1, 3, 1.6]
          }
        },
        head: {
          tilt: 10,
          turn: 10
        },
        body: {
          turn: 25
        },
        legs: {
          left: {
            splay: 8
          },
          right: {
            splay: 8
          }
        }
      },
      extras: U,
      view: 22
    },
    semua: {
      look: {
        ...el,
        hat: 'mortarboard',
        eyes: 'happy',
        mouth: 'open',
        arms: {
          left: eo,
          right: eo
        },
        head: {
          tilt: 6
        },
        body: {
          lift: 0.7
        },
        legs: {
          left: {
            swing: -25
          },
          right: {
            swing: -25
          }
        }
      },
      view: 12
    }
  }
let ei = (e = 0, t = 0, a = 0) => new Vector3(e, t, a),
  es = (e, t) => (
    e.root.updateMatrixWorld(!0),
    e.figure.worldToLocal(e.hands[t].getWorldPosition(ei()))
  ),
  ed = (e, t, a, o) => {
    let l = e.figure.getObjectByName(t)
    l && (l.position.copy(a), o && l.scale.setScalar(o))
  },
  eh = {
    reach: [4.3, 4.9, 1.3]
  },
  ec = {
    reach: [3.5, 5.4, 0.4]
  },
  ep = {
    reach: [1, 3.5, 2.8]
  },
  ew = {
    reach: [2.3, 2, 1.1]
  },
  em = {
    reach: [1.6, 2.5, 1.9]
  },
  eu = {
    hai: {
      look: {
        arms: {
          right: eh
        },
        head: {
          tilt: 10
        },
        body: {
          turn: 12
        }
      }
    },
    intip: {
      look: {
        arms: {
          right: {
            reach: [2.7, 4.7, 1.9]
          }
        },
        head: {
          tilt: -16
        },
        body: {
          lean: 10
        }
      },
      view: 4
    },
    yey: {
      look: {
        hat: 'mortarboard',
        eyes: 'happy',
        arms: {
          left: ec,
          right: ec
        },
        head: {
          tilt: 6
        },
        body: {
          lift: 0.8
        }
      },
      extras: ee,
      view: 12
    },
    juara: {
      look: {
        hat: 'mortarboard',
        eyes: 'happy',
        arms: {
          left: ep,
          right: ep
        },
        head: {
          nod: -8,
          tilt: 6
        }
      },
      extras: (e) => (K(e), ed(e, 'Trophy', ei(0, 2.5, 2.5), 1.2), ee(e)),
      view: 8
    },
    mikir: {
      look: {
        mouth: 'smile',
        arms: {
          right: {
            reach: [0.6, 4.6, 2.6]
          }
        },
        head: {
          tilt: 14,
          nod: -4
        },
        body: {
          turn: 6
        }
      },
      extras: (e) => X(e, ei(4, 11.4, 1.2)),
      view: 10
    },
    baca: {
      look: {
        glasses: !0,
        mouth: 'smile',
        arms: {
          left: ep,
          right: ep
        },
        head: {
          nod: 14
        },
        body: {
          turn: 15
        }
      },
      extras: (e) => (O(e), ed(e, 'Book', ei(0, 3.55, 2.32)))
    },
    waktu: {
      look: {
        mouth: 'o',
        arms: {
          left: ep,
          right: ep
        },
        head: {
          nod: 6,
          tilt: -8
        },
        body: {
          pitch: 6,
          turn: -12
        }
      },
      extras: (e) => (Q(e), ed(e, 'Stopwatch', ei(0, 3.4, 2.38), 1.2)),
      view: 26
    },
    koin: {
      look: {
        eyes: 'wink',
        arms: {
          left: ep,
          right: ep
        },
        head: {
          tilt: 14
        },
        body: {
          turn: -20
        }
      },
      extras: (e) => (J(e), ed(e, 'Coin', ei(0, 3.5, 2.3), 1.2)),
      view: 6,
      bust: 1.9
    },
    tunjuk: {
      look: {
        arms: {
          right: {
            reach: [4.4, 4.4, 1]
          }
        },
        head: {
          turn: 22,
          tilt: -6
        },
        body: {
          turn: 18
        }
      },
      view: 0
    },
    sedih: {
      look: {
        eyes: 'sad',
        mouth: 'sad',
        arms: {
          left: ew,
          right: ew
        },
        head: {
          nod: 16,
          tilt: 8
        }
      },
      view: 10
    },
    tidur: {
      look: {
        eyes: 'sleep',
        mouth: 'smile',
        arms: {
          left: em,
          right: em
        },
        head: {
          tilt: 22,
          nod: 10
        },
        body: {
          lean: 5
        }
      },
      extras: (e) => et(e, 'z Z', ei(3.8, 11.2, 1), 2.2)
    }
  },
  ef = {
    matematika: {
      look: {
        glasses: !0,
        mouth: 'smile',
        arms: {
          right: {
            reach: [2.6, 4.9, 2.2]
          }
        },
        head: {
          tilt: 8
        },
        body: {
          turn: -15
        }
      },
      extras: (e) => (H(e), ed(e, 'Pencil', es(e, 'right').add(ei(0.35, 0.3, 0.62))), _(e)),
      view: 10
    },
    ipa: {
      look: {
        hat: 'goggles',
        mouth: 'o',
        arms: {
          right: {
            reach: [2.1, 4, 2.9]
          }
        },
        head: {
          tilt: -10,
          nod: 5
        },
        body: {
          turn: 20
        }
      },
      extras: (e) => (Y(e), ed(e, 'Flask', es(e, 'right').add(ei(0.3, -0.95, 1.05)), 1.35)),
      view: 22
    },
    'b-inggris': {
      look: {
        hat: 'headphones',
        eyes: 'happy',
        arms: {
          right: eh
        },
        head: {
          tilt: -12
        },
        body: {
          turn: 10,
          lean: -4
        }
      },
      extras: (e) => Z(e, 'Hi!', ei(4, 11.4, 1.4))
    },
    'b-indonesia': {
      look: {
        hat: 'beret',
        mouth: 'smile',
        arms: {
          left: ep,
          right: ep
        },
        head: {
          nod: 12,
          tilt: 6
        },
        body: {
          turn: -18
        }
      },
      extras: (e) => (O(e), ed(e, 'Book', ei(0, 3.55, 2.32))),
      view: 8
    },
    ips: {
      look: {
        hat: 'explorer',
        arms: {
          right: {
            reach: [2.9, 3.7, 2.4]
          }
        },
        head: {
          tilt: 10,
          turn: 10
        },
        body: {
          turn: 25
        }
      },
      extras: (e) => (U(e), ed(e, 'Globe', es(e, 'right').add(ei(0.2, 0.62, 0.72)))),
      view: 22
    },
    semua: {
      look: {
        hat: 'mortarboard',
        eyes: 'happy',
        arms: {
          left: ec,
          right: ec
        },
        head: {
          tilt: 6
        },
        body: {
          lift: 0.7
        }
      },
      view: 12
    }
  },
  ey = (e) => {
    let t = D(e.look)
    return (
      e.extras?.(t),
      t.root.traverse((e) => {
        e.isMesh && (e.castShadow = e.receiveShadow = !0)
      }),
      t
    )
  }
export { k as DOLPHIN_PALETTE }
export { D as createDolphin }
export { eo as CAT_ARMS_REST }
export { er as CAT_LOOKS }
export { en as x688_p }
export { ea as CAT_ARMS_WAVE }
export { O as x688_O }
export const x688_v = function (e) {
  let t = er[e] ?? er.semua,
    a = createCat(t.look)
  return (
    t.extras?.(a),
    a.root.traverse((e) => {
      e.isMesh && (e.castShadow = e.receiveShadow = !0)
    }),
    a
  )
}
export const x688_E = function (e) {
  let t = en[e] ?? en.hai,
    a = createCat(t.look)
  return (
    t.extras?.(a),
    a.root.traverse((e) => {
      e.isMesh && (e.castShadow = e.receiveShadow = !0)
    }),
    a
  )
}
export { J as x688_H }
export { Y as x688_L }
export { et as x688_x }
export { U as x688_N }
export { _ as x688_y }
export { H as x688_T }
export { X as x688_u }
export { ee as x688_q }
export { Z as addBubble }
export { L as makeSparkle }
export { Q as x688_Z }
export { K as x688_F }
export { ef as DOLPHIN_LOOKS }
export { eu as x684_j }
export { ec as DOLPHIN_ARMS_REST }
export { eh as DOLPHIN_ARMS_WAVE }
export const x684_i = (e) => ey(ef[e] ?? ef.semua)
export const x684_P = (e) => ey(eu[e] ?? eu.hai)
