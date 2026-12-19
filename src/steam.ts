import { CanvasTexture, Sprite, SpriteMaterial } from "three";

/** One soft round puff, shared by every steam sprite. */
function puffTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const fade = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, "rgba(255,255,255,0.9)");
  fade.addColorStop(0.45, "rgba(255,255,255,0.35)");
  fade.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = fade;
  g.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}

/** Rising steam. `move(t, strength)` places every puff; strength 0 hides it. */
export function makeSteam(count: number) {
  const map = puffTexture();
  const puffs = Array.from({ length: count }, (_, i) => {
    const sprite = new Sprite(new SpriteMaterial({ map, transparent: true, opacity: 0, depthWrite: false }));
    return { sprite, o: i / count, x: Math.sin(i * 2.4), z: Math.cos(i * 1.7) };
  });
  return {
    sprites: puffs.map((p) => p.sprite),
    move(t: number, strength = 1, base = 0, height = 3.4, spread = 1) {
      for (const p of puffs) {
        const k = (t * 0.25 + p.o) % 1;
        p.sprite.position.set(p.x * spread * (0.45 + k * 0.6) + Math.sin(t * 1.2 + p.o * 9) * 0.25, base + k * height, p.z * spread * 0.5);
        p.sprite.scale.setScalar(0.7 + k * 1.8);
        p.sprite.material.opacity = 0.42 * Math.sin(Math.PI * k) * strength;
      }
    },
    dispose() {
      map.dispose();
      puffs.forEach((p) => p.sprite.material.dispose());
    },
  };
}
