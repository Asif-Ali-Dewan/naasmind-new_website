import { useEffect, useRef } from "react"

/**
 * Interactive 3D Logo built with Three.js (loaded via CDN) from 4 simple
 * rounded-polygon extruded shapes. Renders transparently over the Hero
 * background and plays a staggered assembly animation once after a brief delay.
 */
export function HeroLogo3D() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let disposed = false
    let rafId = 0
    let renderer: any = null
    let cleanupListeners: (() => void) | null = null

    async function initThree() {
      const threeCdnUrl: string =
        "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
      const THREE: any = await import(/* @vite-ignore */ threeCdnUrl)
      if (disposed || !container) return

      const width = container.clientWidth || 480
      const height = container.clientHeight || 480

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
      camera.position.set(0.2, 0.08, 5.0)

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setClearColor(0x000000, 0)
      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.08
      container.appendChild(renderer.domElement)

      // Studio Lighting tuned for light Hero background
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.95)
      scene.add(ambientLight)

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.8)
      keyLight.position.set(3.5, 4.5, 5)
      scene.add(keyLight)

      const rimLight = new THREE.DirectionalLight(0x00d664, 1.1)
      rimLight.position.set(-4, -2, -3)
      scene.add(rimLight)

      const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.85)
      fillLight.position.set(-3, 2, 3)
      scene.add(fillLight)

      function createRoundedShape(points: number[][], radius = 0.09) {
        const shape = new THREE.Shape()
        const len = points.length

        for (let i = 0; i < len; i++) {
          const prev = points[(i - 1 + len) % len]
          const curr = points[i]
          const next = points[(i + 1) % len]

          const v1 = new THREE.Vector2(prev[0] - curr[0], prev[1] - curr[1])
          const v2 = new THREE.Vector2(next[0] - curr[0], next[1] - curr[1])

          const d1 = Math.min(radius, v1.length() * 0.42)
          const d2 = Math.min(radius, v2.length() * 0.42)

          v1.normalize().multiplyScalar(d1)
          v2.normalize().multiplyScalar(d2)

          const pStart = new THREE.Vector2(curr[0] + v1.x, curr[1] + v1.y)
          const pEnd = new THREE.Vector2(curr[0] + v2.x, curr[1] + v2.y)

          if (i === 0) {
            shape.moveTo(pStart.x, pStart.y)
          } else {
            shape.lineTo(pStart.x, pStart.y)
          }
          shape.quadraticCurveTo(curr[0], curr[1], pEnd.x, pEnd.y)
        }

        shape.closePath()
        return shape
      }

      const extrudeSettings = {
        depth: 0.34,
        bevelEnabled: true,
        bevelSegments: 5,
        steps: 1,
        bevelSize: 0.045,
        bevelThickness: 0.045,
      }

      // Two-tone materials (face + deeper 3D bevel/side) so white pieces pop on light bg
      const whiteFaceMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.2,
        metalness: 0.05,
      })
      const whiteSideMat = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        roughness: 0.35,
        metalness: 0.12,
      })

      const greenFaceMat = new THREE.MeshStandardMaterial({
        color: 0x38e517,
        emissive: 0x059624,
        emissiveIntensity: 0.16,
        roughness: 0.24,
        metalness: 0.12,
      })
      const greenSideMat = new THREE.MeshStandardMaterial({
        color: 0x15803d,
        roughness: 0.34,
        metalness: 0.16,
      })

      const logoGroup = new THREE.Group()
      scene.add(logoGroup)

      // Initial delay before assembly starts (seconds) + staggered per-piece delay
      const INITIAL_DELAY = 0.55
      const ASSEMBLY_DURATION = 1.45

      const partsConfig = [
        {
          points: [
            [-1.0, 0.96],
            [-0.78, 0.96],
            [0.04, 0.14],
            [-0.42, -0.32],
            [-1.0, 0.26],
          ],
          materials: [whiteFaceMat, whiteSideMat],
          scatterPos: new THREE.Vector3(-2.6, 2.1, 1.5),
          scatterRot: new THREE.Euler(-0.95, -1.25, 0.75),
          delay: INITIAL_DELAY + 0.0,
        },
        {
          points: [
            [-1.0, -0.14],
            [-1.0, -1.0],
            [-0.14, -1.0],
          ],
          materials: [greenFaceMat, greenSideMat],
          scatterPos: new THREE.Vector3(-2.3, -2.2, -1.3),
          scatterRot: new THREE.Euler(1.15, -0.85, -0.9),
          delay: INITIAL_DELAY + 0.14,
        },
        {
          points: [
            [0.9, 1.0],
            [1.0, 1.0],
            [1.0, 0.28],
            [-0.02, -0.74],
            [-0.38, -0.38],
            [0.9, 0.9],
          ],
          materials: [greenFaceMat, greenSideMat],
          scatterPos: new THREE.Vector3(2.5, 2.2, 1.7),
          scatterRot: new THREE.Euler(0.85, 1.35, -0.65),
          delay: INITIAL_DELAY + 0.28,
        },
        {
          points: [
            [0.0, -1.0],
            [1.0, -1.0],
            [1.0, 0.0],
          ],
          materials: [whiteFaceMat, whiteSideMat],
          scatterPos: new THREE.Vector3(2.4, -2.1, -1.5),
          scatterRot: new THREE.Euler(-1.05, 1.15, 0.8),
          delay: INITIAL_DELAY + 0.42,
        },
      ]

      const origin = new THREE.Vector3(0, 0, 0)

      const meshes = partsConfig.map((cfg) => {
        const shape = createRoundedShape(cfg.points, 0.09)
        const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings)
        geometry.translate(0, 0, -extrudeSettings.depth / 2)

        const mesh = new THREE.Mesh(geometry, cfg.materials)
        mesh.userData = {
          scatterPos: cfg.scatterPos,
          scatterRot: cfg.scatterRot,
          delay: cfg.delay,
          assembled: false,
        }
        mesh.position.copy(cfg.scatterPos)
        mesh.rotation.copy(cfg.scatterRot)
        logoGroup.add(mesh)
        return mesh
      })

      const assemblyStart = performance.now()
      const targetPointer = { x: 0, y: 0 }
      const currentPointer = { x: 0, y: 0 }

      const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5)

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        targetPointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        targetPointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      }

      const onPointerLeave = () => {
        targetPointer.x = 0
        targetPointer.y = 0
      }

      const onResize = () => {
        if (!container || !renderer) return
        const w = container.clientWidth || 480
        const h = container.clientHeight || 480
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }

      container.addEventListener("pointermove", onPointerMove)
      container.addEventListener("pointerleave", onPointerLeave)
      window.addEventListener("resize", onResize)

      cleanupListeners = () => {
        container.removeEventListener("pointermove", onPointerMove)
        container.removeEventListener("pointerleave", onPointerLeave)
        window.removeEventListener("resize", onResize)
      }

      const animate = (now: number) => {
        if (disposed) return
        rafId = requestAnimationFrame(animate)

        const elapsed = (now - assemblyStart) / 1000

        // One-time staggered assembly
        meshes.forEach((mesh: any) => {
          if (mesh.userData.assembled) return
          const { scatterPos, scatterRot, delay } = mesh.userData
          const rawT = Math.max(0, Math.min(1, (elapsed - delay) / ASSEMBLY_DURATION))
          const t = easeOutQuint(rawT)

          mesh.position.lerpVectors(scatterPos, origin, t)
          mesh.rotation.x = THREE.MathUtils.lerp(scatterRot.x, 0, t)
          mesh.rotation.y = THREE.MathUtils.lerp(scatterRot.y, 0, t)
          mesh.rotation.z = THREE.MathUtils.lerp(scatterRot.z, 0, t)

          if (rawT >= 1) {
            mesh.position.copy(origin)
            mesh.rotation.set(0, 0, 0)
            mesh.userData.assembled = true
          }
        })

        // Smooth pointer tilt + gentle ambient float
        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06

        logoGroup.rotation.y = Math.sin(now * 0.0008) * 0.2 + currentPointer.x * 0.35
        logoGroup.rotation.x = Math.cos(now * 0.0006) * 0.08 + currentPointer.y * 0.25
        logoGroup.position.y = Math.sin(now * 0.0015) * 0.06

        renderer.render(scene, camera)
      }

      rafId = requestAnimationFrame(animate)
    }

    initThree()

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      cleanupListeners?.()
      if (renderer) {
        renderer.dispose()
        renderer.domElement?.remove()
      }
    }
  }, [])

  return (
    <div className="relative flex h-[380px] w-full items-center justify-center sm:h-[440px] lg:h-[490px]">
      <div ref={mountRef} className="h-full w-full" />
    </div>
  )
}
