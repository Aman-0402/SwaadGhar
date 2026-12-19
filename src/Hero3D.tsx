import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping, AmbientLight, DirectionalLight, Group, Material, Mesh, PMREMGenerator, PerspectiveCamera,
  PointLight, SRGBColorSpace, Scene, WebGLRenderer,
  BoxGeometry, ConeGeometry, CylinderGeometry, DoubleSide, LatheGeometry, MeshStandardMaterial, SphereGeometry, TorusGeometry, Vector2,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { makeSteam } from "./steam";

const ACCENT = 0xffb347;

/** A steaming curry in a porcelain bowl with a gold rim. */
function build() {
  const clay = new MeshStandardMaterial({ color: 0xf1ead9, roughness: 0.22, metalness: 0.05, side: DoubleSide });
  const rim = new MeshStandardMaterial({ color: 0xd9b063, roughness: 0.22, metalness: 1 });
  const curry = new MeshStandardMaterial({ color: 0x8f3d0a, roughness: 0.35, emissive: 0x2a0f00, emissiveIntensity: 0.3 });
  const leafMat = new MeshStandardMaterial({ color: 0x3f9a4b, roughness: 0.7 });
  const paneer = new MeshStandardMaterial({ color: 0xf6d9a0, roughness: 0.6 });
  const cream = new MeshStandardMaterial({ color: 0xfff1d8, roughness: 0.3 });
  const royal = new MeshStandardMaterial({ color: 0xc3200f, roughness: 0.35 });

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
  const cube = new BoxGeometry(0.36, 0.24, 0.36);
  [[0.9, 0.5], [-0.8, 0.8], [-1.05, -0.45], [0.25, -1.05], [0.1, 0.35], [-0.2, -0.3]].forEach(([x, z], i) => {
    const p = new Mesh(cube, paneer);
    p.position.set(x, 1.07, z);
    p.rotation.set(0.2 * Math.sin(i), i * 1.1, 0.2 * Math.cos(i));
    dish.add(p);
  });
  const swirl = new Mesh(new TorusGeometry(0.62, 0.045, 8, 48, Math.PI * 1.5), cream);
  swirl.rotation.x = Math.PI / 2;
  swirl.position.y = 1.04;
  dish.add(swirl);
  for (const [x, z, a] of [[1.15, -0.55, 0.7], [-0.45, 1.15, 2.4]]) {
    const c = new Mesh(new ConeGeometry(0.11, 0.85, 16), royal);
    c.position.set(x, 1.16, z);
    c.rotation.set(Math.PI / 2, 0, a);
    dish.add(c);
  }
  dish.position.y = -1.2;
  dish.scale.setScalar(0.95);
  const group = new Group();
  group.add(dish);
  const steam = makeSteam(18);
  steam.sprites.forEach((s) => group.add(s));
  const tick = (t: number, px: number, py: number) => {
    dish.rotation.y = t * 0.3 + px * 0.25;
    dish.rotation.x = 0.28 + py * 0.1;
    steam.move(t * 0.9, 0.8, -0.1, 3.4);
  };
  return { group, tick, steam };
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

    const { group, tick, steam } = build();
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
      // Also rests while the intro covers the page.
      if (!onScreen || document.hidden || document.documentElement.classList.contains("intro")) {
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
      steam.dispose();
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={box} className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] md:block" aria-hidden />;
}
