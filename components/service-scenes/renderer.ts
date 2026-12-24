import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { equipment } from "./models";

export function mount(canvas: HTMLCanvasElement, id: string) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.91;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-3, 3, 2, -2, 0.1, 50);
  const studio = new RoomEnvironment(),
    pmrem = new T.PMREMGenerator(renderer);
  const reflections = pmrem.fromScene(studio, 0.04);
  studio.dispose();
  pmrem.dispose();
  scene.environment = reflections.texture;
  scene.environmentIntensity = 0.8;
  const light = new T.DirectionalLight(0xfff4df, 2.7);
  light.position.set(-3, 7, 5);
  scene.add(light);
  const fill = new T.HemisphereLight(0xeef8ff, 0x97adbd, 1.45);
  scene.add(fill);
  const model = equipment(id);
  scene.add(model.root);
  let yaw = 0.4,
    frame = 0,
    time = 0.65,
    last = 0,
    playing = false,
    visible = true,
    detail = 0,
    target = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function render(now = 0) {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, 0.06) : 0;
    last = now;
    if (playing) time += dt;
    detail = reduced.matches ? target : T.MathUtils.damp(detail, target, 8, dt);
    if (Math.abs(target - detail) < 0.002) detail = target;
    const inside = id === "coating-machines" ? detail : 0;
    const aim = new T.Vector3(-0.22 * inside, 1.43, 0);
    camera.position.set(
      aim.x + 7 * Math.sin(yaw - 0.17 * inside),
      3.62 - 0.83 * inside,
      7 * Math.cos(yaw - 0.17 * inside),
    );
    camera.lookAt(aim);
    camera.zoom = 1 + 0.13 * inside;
    camera.updateProjectionMatrix();
    model.update(time, detail);
    renderer.render(scene, camera);
    if (visible && (playing || detail !== target))
      frame = requestAnimationFrame(render);
  }
  function invalidate() {
    if (!frame && visible) {
      last = 0;
      frame = requestAnimationFrame(render);
    }
  }
  const resize = new ResizeObserver(() => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    const aspect = width / height,
      half = Math.max(2.06, 2.6 / aspect);
    camera.left = -half * aspect;
    camera.right = half * aspect;
    camera.top = half;
    camera.bottom = -half;
    invalidate();
  });
  resize.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) invalidate();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });
  visibility.observe(canvas);
  invalidate();
  return {
    play(value: boolean) {
      playing = value;
      invalidate();
    },
    detail(value: number) {
      target = value;
      invalidate();
    },
    rotate(delta: number) {
      yaw += delta;
      invalidate();
    },
    destroy() {
      resize.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      const materials = new Set<T.Material>(),
        geometries = new Set<T.BufferGeometry>();
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          geometries.add(o.geometry);
          for (const m of [o.material].flat()) materials.add(m);
        }
      });
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => {
        if ("map" in m && m.map instanceof T.Texture) m.map.dispose();
        m.dispose();
      });
      reflections.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
