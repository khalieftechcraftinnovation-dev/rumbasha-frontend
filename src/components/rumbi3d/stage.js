import {
  BoxGeometry,
  DirectionalLight,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshLambertMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Scene,
  ShadowMaterial,
  SRGBColorSpace
} from 'three'
class s7 extends Scene {
  constructor() {
    super()
    let e = new BoxGeometry()
    e.deleteAttribute('uv')
    let t = new MeshStandardMaterial({
        side: 1
      }),
      i = new MeshStandardMaterial(),
      n = new PointLight(0xffffff, 900, 28, 2)
    ;(n.position.set(0.418, 16.199, 0.3), this.add(n))
    let r = new Mesh(e, t)
    ;(r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r))
    let a = new InstancedMesh(e, i, 6),
      s = new Object3D()
    ;(s.position.set(-10.906, 2.009, 1.846),
      s.rotation.set(0, -0.195, 0),
      s.scale.set(2.328, 7.905, 4.651),
      s.updateMatrix(),
      a.setMatrixAt(0, s.matrix),
      s.position.set(-5.607, -0.754, -0.758),
      s.rotation.set(0, 0.994, 0),
      s.scale.set(1.97, 1.534, 3.955),
      s.updateMatrix(),
      a.setMatrixAt(1, s.matrix),
      s.position.set(6.167, 0.857, 7.803),
      s.rotation.set(0, 0.561, 0),
      s.scale.set(3.927, 6.285, 3.687),
      s.updateMatrix(),
      a.setMatrixAt(2, s.matrix),
      s.position.set(-2.017, 0.018, 6.124),
      s.rotation.set(0, 0.333, 0),
      s.scale.set(2.002, 4.566, 2.064),
      s.updateMatrix(),
      a.setMatrixAt(3, s.matrix),
      s.position.set(2.291, -0.756, -2.621),
      s.rotation.set(0, -0.286, 0),
      s.scale.set(1.546, 1.552, 1.496),
      s.updateMatrix(),
      a.setMatrixAt(4, s.matrix),
      s.position.set(-2.193, -0.369, -5.547),
      s.rotation.set(0, 0.516, 0),
      s.scale.set(3.875, 3.487, 2.986),
      s.updateMatrix(),
      a.setMatrixAt(5, s.matrix),
      this.add(a))
    let o = new Mesh(e, oe(50))
    ;(o.position.set(-16.116, 14.37, 8.208), o.scale.set(0.1, 2.428, 2.739), this.add(o))
    let l = new Mesh(e, oe(50))
    ;(l.position.set(-16.109, 18.021, -8.207), l.scale.set(0.1, 2.425, 2.751), this.add(l))
    let h = new Mesh(e, oe(17))
    ;(h.position.set(14.904, 12.198, -1.832), h.scale.set(0.15, 4.265, 6.331), this.add(h))
    let c = new Mesh(e, oe(43))
    ;(c.position.set(-0.462, 8.89, 14.52), c.scale.set(4.38, 5.441, 0.088), this.add(c))
    let u = new Mesh(e, oe(20))
    ;(u.position.set(3.235, 11.486, -12.541), u.scale.set(2.5, 2, 0.1), this.add(u))
    let d = new Mesh(e, oe(100))
    ;(d.position.set(0, 20, 0), d.scale.set(1, 0.1, 1), this.add(d))
  }
  dispose() {
    let e = new Set()
    for (let t of (this.traverse((t) => {
      t.isMesh && (e.add(t.geometry), e.add(t.material))
    }),
    e))
      t.dispose()
  }
}
function oe(e) {
  return new MeshLambertMaterial({
    color: 0,
    emissive: 0xffffff,
    emissiveIntensity: e
  })
}
export const createStage = function (e, { shadowOpacity: t = 0.2 } = {}) {
  ;((e.outputColorSpace = SRGBColorSpace),
    (e.toneMapping = 4),
    (e.toneMappingExposure = 0.68),
    (e.shadowMap.enabled = !0),
    (e.shadowMap.type = 2))
  let i = new Scene(),
    n = new PMREMGenerator(e),
    r = n.fromScene(new s7(), 0.04).texture
  ;((i.environment = r),
    (i.environmentIntensity = 0.3),
    i.add(new HemisphereLight('#ffffff', '#8a7f78', 0.45)))
  let a = new DirectionalLight('#fff4ea', 2)
  ;(a.position.set(-5, 22, 10),
    (a.castShadow = !0),
    a.shadow.mapSize.set(2048, 2048),
    Object.assign(a.shadow.camera, {
      left: -10,
      right: 10,
      top: 16,
      bottom: -4,
      near: 1,
      far: 60
    }),
    (a.shadow.bias = -4e-4),
    (a.shadow.normalBias = 0.03),
    i.add(a))
  let s = new DirectionalLight('#ffffff', 0.7)
  ;(s.position.set(6, 5, 16), i.add(s))
  let o = new DirectionalLight('#fff0e0', 1.6)
  ;(o.position.set(7, 12, -14), i.add(o))
  let l = new Mesh(
    new PlaneGeometry(80, 80),
    new ShadowMaterial({
      color: '#000000',
      opacity: t
    })
  )
  return (
    (l.rotation.x = -Math.PI / 2),
    (l.receiveShadow = !0),
    (l.name = 'Ground'),
    i.add(l),
    {
      scene: i,
      ground: l,
      dispose() {
        ;(l.geometry.dispose(), l.material.dispose(), r.dispose(), n.dispose())
      }
    }
  )
}
