import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping, AmbientLight, DirectionalLight, Group, Material, Mesh, PMREMGenerator, PerspectiveCamera,
  PointLight, SRGBColorSpace, Scene, WebGLRenderer,
  CylinderGeometry, DoubleSide, LatheGeometry, MeshStandardMaterial, SphereGeometry, TorusGeometry, Vector2,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const ACCENT = 0xffb347;

/** A steaming curry bowl with rising steam puffs. */
function build() {
  const clay = new MeshStandardMaterial({ color: 0x8c2f1c, roughness: 0.55, metalness: 0.1, side: DoubleSide });
  const rim = new MeshStandardMaterial({ color: 0xf5c453, roughness: 0.4, metalness: 0.4 });
  const curry = new MeshStandardMaterial({ color: 0x8f3d0a, roughness: 0.35, emissive: 0x2a0f00, emissiveIntensity: 0.3 });
  const leafMat = new MeshStandardMaterial({ color: 0x3f9a4b, roughness: 0.7 });
  const steam = new MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, roughness: 1, depthWrite: false });

  const profile = [[0, 0], [0.9, 0], [1.5, 0.5], [1.85, 1.15], [1.9, 1.3], [1.8, 1.3], [1.75, 1.15], [1.4, 0.6], [0.85, 0.12], [0, 0.12]].map(([x, y]) => new Vector2(x, y));
  const dish = new Group();
  dish.add(new Mesh(new LatheGeometry(profile, 56), clay));
  const ring = new Mesh(new TorusGeometry(1.85, 0.06, 12, 64), rim);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 1.3;
  const surface = new Mesh(new CylinderGeometry(1.72, 1.72, 0.05, 56), curry);
  surface.position.y = 1.0;
  dish.add(ring, surface);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const leaf = new Mesh(new SphereGeometry(0.1, 8, 6), leafMat);
    leaf.scale.set(1.6, 0.4, 1);
    leaf.position.set(Math.cos(a) * 0.7, 1.06, Math.sin(a) * 0.7);
    leaf.rotation.y = -a;
    dish.add(leaf);
  }
  dish.position.y = -1.2;
  dish.scale.setScalar(0.95);
  const group = new Group();
  group.add(dish);
  const puffs = Array.from({ length: 9 }, (_, i) => {
    const m = new Mesh(new SphereGeometry(0.28, 14, 10), steam.clone());
    group.add(m);
    return { m, o: i / 9, x: Math.sin(i * 2.4), z: Math.cos(i * 1.7) };
  });
  const tick = (t: number, px: number, py: number) => {
    dish.rotation.y = t * 0.3 + px * 0.25;
    dish.rotation.x = 0.28 + py * 0.1;
    for (const p of puffs) {
      const k = (t * 0.22 + p.o) % 1;
      p.m.position.set(p.x * (0.5 + k * 0.4) + Math.sin(t + p.o * 9) * 0.2, -0.1 + k * 3.3, p.z * 0.4);
      p.m.scale.setScalar(0.5 + k * 1.3);
      (p.m.material as MeshStandardMaterial).opacity = 0.22 * Math.sin(Math.PI * k);
    }
  };
  return { group, tick };
}

/** A steaming curry bowl that turns slowly and leans towards the pointer. Drawing stops off screen and in hidden tabs. */
export default function Hero3D() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);

    const scene = new Scene();
    const pmrem = new PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.add(new AmbientLight(0xffffff, 0.45));
    const key = new DirectionalLight(0xffffff, 2.6);
    key.position.set(3, 4, 5);
    scene.add(key);
    const accent = new PointLight(ACCENT, 60, 16);
    accent.position.set(-3.5, -1, 3);
    scene.add(accent);

    const { group, tick } = build();
    scene.add(group);

    const camera = new PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0.4, 11);

    const size = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    size();
    const resize = new ResizeObserver(size);
    resize.observe(host);

    let px = 0;
    let py = 0;
    const move = (e: PointerEvent) => {
      px = (e.clientX / innerWidth - 0.5) * 2;
      py = (e.clientY / innerHeight - 0.5) * 2;
    };
    addEventListener("pointermove", move, { passive: true });

    let onScreen = true;
    const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    seen.observe(host);

    let frame = 0;
    let turn = 0;
    let last = performance.now();
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!onScreen || document.hidden) {
        last = now;
        return;
      }
      turn += (now - last) / 1000;
      last = now;
      tick(turn, px, py);
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      resize.disconnect();
      seen.disconnect();
      scene.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: Material) => m.dispose());
      });
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={box} className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] md:block" aria-hidden />;
}
