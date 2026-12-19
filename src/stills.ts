// Dev only, not part of the build. Makes the phone pictures of the 3D dishes: run `npm run dev`, then in the browser
// console `(await import("/src/stills.ts")).shoot()` returns [file name, webp data URL] pairs for public/photos/.
import { ACESFilmicToneMapping, AmbientLight, DirectionalLight, PCFSoftShadowMap, PerspectiveCamera, PMREMGenerator, PointLight, Scene, SRGBColorSpace, WebGLRenderer } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { makeDish } from "./food";
import { PICTURE } from "./dishes";

export function shoot() {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(640, 520);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  scene.add(new AmbientLight(0xffe9c9, 0.35));
  const key = new DirectionalLight(0xfff0da, 1.9);
  key.position.set(3, 7, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.002;
  const warm = new PointLight(0xff9a3c, 16, 14);
  warm.position.set(-3, 2, 2.5);
  scene.add(key, warm);
  const camera = new PerspectiveCamera(30, 640 / 520, 0.1, 50);
  camera.position.set(0, 0.4 + 5.1 * Math.sin(0.66), 5.1 * Math.cos(0.66));
  camera.lookAt(0, 0.4, 0);
  const small = document.createElement("canvas");
  small.width = 240;
  small.height = 195;
  return Object.values(PICTURE).flatMap((id) => {
    const dish = makeDish(id);
    dish.update(1.3);
    scene.add(dish.group);
    renderer.render(scene, camera);
    const url = renderer.domElement.toDataURL("image/webp", 0.86);
    scene.remove(dish.group);
    // A small copy for the menu card.
    const flat = small.getContext("2d")!;
    flat.clearRect(0, 0, 240, 195);
    flat.drawImage(renderer.domElement, 0, 0, 240, 195);
    return [[`dish-${id}`, url], [`dish-${id}-s`, small.toDataURL("image/webp", 0.86)]] as const;
  });
}
