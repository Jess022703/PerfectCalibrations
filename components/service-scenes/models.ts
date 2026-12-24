import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const tau = 2 * Math.PI;
type Parent = T.Object3D;
const finish = (color: number, metalness = 0, roughness = 0.36) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });

export function equipment(id: string) {
  const root = new T.Group();
  const steel = finish(0xc5d2da, 0.86),
    polished = finish(0xf1f6fa, 0.94, 0.19);
  const enamel = finish(0xe6ecef, 0.44),
    navy = finish(0x123458, 0.45);
  const rubber = finish(0x202e38),
    amber = finish(0xffb537, 0.22);
  const blue = finish(0x228dba, 0.28),
    paper = finish(0xfffcf2);
  const glass = new T.MeshStandardMaterial({
    color: 0x9ed6e3,
    transparent: true,
    opacity: 0.23,
    metalness: 0.25,
    roughness: 0.12,
    depthWrite: false,
  });
  function mesh(
    p: Parent,
    geo: T.BufferGeometry,
    mat: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    p.add(m);
    return m;
  }
  function box(
    p: Parent,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    mat: T.Material,
    r = 0.035,
  ) {
    return mesh(
      p,
      new RoundedBoxGeometry(w, h, d, 2, Math.min(w / 3, h / 3, d / 3, r)),
      mat,
      x,
      y,
      z,
    );
  }
  function cyl(
    p: Parent,
    x: number,
    y: number,
    z: number,
    top: number,
    bottom: number,
    h: number,
    mat: T.Material,
  ) {
    return mesh(p, new T.CylinderGeometry(top, bottom, h, 48), mat, x, y, z);
  }
  function disk(
    p: Parent,
    x: number,
    y: number,
    z: number,
    r: number,
    d: number,
    mat: T.Material,
  ) {
    const m = cyl(p, x, y, z, r, r, d, mat);
    m.rotation.x = Math.PI / 2;
    return m;
  }
  function ring(
    p: Parent,
    x: number,
    y: number,
    z: number,
    r: number,
    t: number,
    mat: T.Material,
  ) {
    return mesh(p, new T.TorusGeometry(r, t, 12, 64), mat, x, y, z);
  }
  function group(p: Parent, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.position.set(x, y, z);
    p.add(g);
    return g;
  }
  function rod(
    p: Parent,
    a: number[],
    b: number[],
    r: number,
    mat: T.Material,
  ) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b);
    const m = cyl(p, 0, 0, 0, r, r, start.distanceTo(end), mat);
    m.position.copy(start).lerp(end, 0.5);
    m.quaternion.setFromUnitVectors(
      new T.Vector3(0, 1, 0),
      end.sub(start).normalize(),
    );
    return m;
  }
  function plate(
    p: Parent,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    label: string,
    dark = false,
  ) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = dark ? "#123149" : "#e8eef0";
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = dark ? "#bcefff" : "#18344e";
    ctx.font = "bold 82px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 256, 67, 466);
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    return mesh(
      p,
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: texture }),
      x,
      y,
      z,
    );
  }
  function base(w: number, d: number) {
    for (const x of [-1, 1])
      for (const z of [-1, 1]) {
        cyl(
          root,
          x * (w / 2 - 0.2),
          0.15,
          z * (d / 2 - 0.18),
          0.06,
          0.06,
          0.2,
          steel,
        );
        cyl(
          root,
          x * (w / 2 - 0.2),
          0.055,
          z * (d / 2 - 0.18),
          0.13,
          0.15,
          0.09,
          rubber,
        );
      }
    box(root, 0, 0.31, 0, w, 0.23, d, navy);
  }
  function consoleAt(x: number, y: number, z: number) {
    box(root, x, y, z, 0.58, 0.87, 0.16, steel);
    box(root, x, y + 0.14, z + 0.095, 0.45, 0.37, 0.035, navy);
    plate(root, x, y + 0.14, z + 0.116, 0.38, 0.15, "RUN", true);
    disk(root, x - 0.12, y - 0.19, z + 0.12, 0.066, 0.06, blue);
    disk(root, x + 0.11, y - 0.19, z + 0.12, 0.079, 0.06, amber);
  }
  function gauge(p: Parent, x: number, y: number, z: number, r: number) {
    disk(p, x, y, z, r, 0.25, steel);
    disk(p, x, y, z + 0.14, r * 0.92, 0.04, paper);
    ring(p, x, y, z + 0.18, r * 0.95, r * 0.045, polished);
    for (let i = 0; i <= 24; i++) {
      const a = (-0.64 + (i / 24) * 1.28) * Math.PI;
      box(
        p,
        x + Math.sin(a) * r * 0.76,
        y + Math.cos(a) * r * 0.76,
        z + 0.17,
        0.016,
        i % 4 === 0 ? 0.13 : 0.07,
        0.016,
        navy,
      ).rotation.z = -a;
    }
    const pointer = group(p, x, y, z + 0.2);
    box(pointer, 0, r * 0.32, 0, 0.045, r * 0.69, 0.024, navy);
    disk(pointer, 0, 0, 0.02, 0.065, 0.035, amber);
    plate(p, x, y - r * 0.42, z + 0.17, r * 0.43, r * 0.18, "bar");
    return pointer;
  }

  let update: (time: number, detail: number) => void = () => {};
  if (id === "coating-machines") {
    base(3.65, 1.95);
    box(root, 0, 1.56, -0.81, 3.52, 2.35, 0.22, steel, 0.09);
    for (const x of [-1.52, 1.52])
      box(root, x, 1.56, 0.04, 0.43, 2.35, 1.54, steel, 0.08);
    box(root, 0, 2.65, 0, 3.5, 0.25, 1.74, steel, 0.1);
    consoleAt(1.5, 1.73, 0.85);
    for (let i = 0; i < 5; i++)
      box(root, 1.52, 0.76 + i * 0.08, 0.82, 0.28, 0.028, 0.04, rubber);
    const drum = group(root, -0.22, 1.54, 0.05);
    const shell = mesh(
      drum,
      new T.CylinderGeometry(1.01, 1.01, 1.34, 72, 1, true),
      steel,
      0,
      0,
      0,
    );
    shell.rotation.x = Math.PI / 2;
    steel.side = T.DoubleSide;
    disk(drum, 0, 0, -0.64, 0.99, 0.04, navy);
    // Staggered perforations across the back plate and inner wall rotate with the pan.
    const holes = new T.InstancedMesh(
      new T.CircleGeometry(0.023, 8),
      rubber,
      7 * 48,
    );
    const hole = new T.Object3D();
    for (let row = 0; row < 7; row++)
      for (let col = 0; col < 48; col++) {
        const a = ((col + (row % 2) * 0.5) * tau) / 48;
        if (row < 4) {
          const radius = 0.49 + row * 0.145;
          hole.position.set(radius * Math.sin(a), radius * Math.cos(a), -0.614);
          hole.rotation.set(0, 0, 0);
        } else {
          hole.position.set(
            0.995 * Math.sin(a),
            0.995 * Math.cos(a),
            (row - 5) * 0.32,
          );
          hole.lookAt(0, 0, hole.position.z);
        }
        hole.updateMatrix();
        holes.setMatrixAt(row * 48 + col, hole.matrix);
      }
    drum.add(holes);
    ring(drum, 0, 0, 0.67, 1.015, 0.047, polished);
    for (let i = 0; i < 18; i++) {
      const a = (i * tau) / 18;
      rod(
        drum,
        [0.974 * Math.sin(a), 0.974 * Math.cos(a), -0.59],
        [0.974 * Math.sin(a), 0.974 * Math.cos(a), 0.62],
        i % 3 === 0 ? 0.044 : 0.014,
        polished,
      );
    }
    const pills: T.Mesh[] = [];
    const tablet = new T.SphereGeometry(0.09, 12, 8);
    for (let i = 0; i < 72; i++) {
      const p = mesh(root, tablet, i % 4 === 0 ? paper : amber, 0, 0, 0);
      p.scale.set(1.15, 0.55, 0.84);
      pills.push(p);
    }
    rod(root, [-0.69, 1.98, -0.54], [-0.69, 1.98, 0.59], 0.044, polished);
    const jets: T.Mesh[] = [];
    for (const z of [-0.29, 0.14, 0.57]) {
      cyl(root, -0.69, 1.91, z, 0.088, 0.041, 0.12, amber);
      const mist = new T.MeshBasicMaterial({
        color: 0x7bd8ed,
        transparent: true,
        opacity: 0.29,
        depthWrite: false,
      });
      jets.push(cyl(root, -0.69, 1.55, z, 0.018, 0.19, 0.62, mist));
    }
    const door = group(root, -1.44, 1.55, 0.94);
    const doorRim = new T.Shape();
    doorRim.absarc(0, 0, 1.09, 0, tau, false);
    const windowCut = new T.Path();
    windowCut.absarc(0, 0, 0.65, 0, tau, true);
    doorRim.holes.push(windowCut);
    mesh(
      door,
      new T.ExtrudeGeometry(doorRim, {
        depth: 0.11,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2,
        curveSegments: 48,
      }),
      steel,
      1.22,
      0,
      0,
    );
    disk(door, 1.22, 0, 0.12, 0.65, 0.018, glass);
    ring(door, 1.22, 0, 0.15, 0.66, 0.065, polished);
    for (let i = 0; i < 10; i++) {
      const a = (i * tau) / 10;
      disk(
        door,
        1.22 + 0.83 * Math.sin(a),
        0.83 * Math.cos(a),
        0.142,
        0.032,
        0.025,
        rubber,
      );
    }
    for (const y of [-0.46, 0.46])
      cyl(door, 0, y, 0, 0.075, 0.075, 0.33, polished);
    box(door, 2.11, 0, 0.18, 0.09, 0.45, 0.12, rubber);
    update = (t, d) => {
      door.rotation.y = -d * 1.98;
      drum.rotation.z = t * 0.65;
      pills.forEach((p, i) => {
        const lane = i % 12,
          row = Math.floor(i / 12);
        const f = (lane / 12 + t * 0.22 + row * 0.067) % 1;
        const x = (f - 0.5) * 1.5;
        p.position.set(
          -0.22 + x,
          1.54 -
            Math.sqrt(0.9 * 0.9 - x * x) +
            0.085 +
            0.1 * Math.sin(f * Math.PI * 2) +
            0.045 * Math.sin(i + t * 4),
          -0.42 + row * 0.19,
        );
        p.rotation.set(i + t * 2, 0, t + i);
      });
      jets.forEach((j, i) => (j.scale.x = 1 + 0.13 * Math.sin(t * 13 + i)));
    };
  } else if (id === "tablet-presses") {
    base(2.95, 1.88);
    box(root, 0, 0.62, 0, 2.82, 0.43, 1.8, steel);
    for (const x of [-1.2, 1.2])
      cyl(root, x, 1.61, -0.51, 0.09, 0.09, 1.77, polished);
    box(root, 0, 2.53, -0.19, 2.8, 0.22, 1.35, enamel);
    cyl(root, 0.78, 2.98, -0.25, 0.4, 0.085, 0.69, steel);
    const turret = group(root, 0, 1.33, 0);
    cyl(turret, 0, 0, 0, 0.95, 0.95, 0.24, steel);
    cyl(turret, 0, -0.26, 0, 0.69, 0.69, 0.29, navy);
    const punches: T.Group[] = [],
      tablets: T.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * tau) / 8,
        x = 0.72 * Math.sin(a),
        z = 0.72 * Math.cos(a);
      cyl(turret, x, 0.123, z, 0.14, 0.14, 0.025, rubber);
      const punch = group(turret, x, 0.6, z);
      punches.push(punch);
      cyl(punch, 0, 0.15, 0, 0.09, 0.09, 0.43, polished);
      cyl(punch, 0, 0.39, 0, 0.14, 0.14, 0.07, steel);
      tablets.push(cyl(turret, x, 0.14, z, 0.113, 0.113, 0.049, amber));
    }
    update = (t) => {
      turret.rotation.y = t * 0.55;
      punches.forEach((p, i) => {
        const phase = t * 0.55 + (i * tau) / 8;
        p.position.y = 0.35 + 0.22 * Math.cos(phase);
        tablets[i].position.y = 0.12 + 0.1 * Math.max(0, Math.sin(phase));
      });
    };
  } else if (id === "instrument-calibration") {
    base(3.3, 1.66);
    box(root, 0, 0.53, 0, 3.16, 0.26, 1.53, steel);
    for (const x of [-0.69, 0.69]) {
      cyl(root, x, 0.93, 0, 0.1, 0.1, 0.58, polished);
      cyl(root, x, 0.86, 0, 0.16, 0.16, 0.15, amber);
    }
    rod(root, [-0.69, 0.77, 0], [0.69, 0.77, 0], 0.08, steel);
    const ref = gauge(root, -0.69, 1.89, 0, 0.72),
      meter = gauge(root, 0.74, 1.7, 0.08, 0.54);
    update = (t) => {
      ref.rotation.z = Math.cos(t * 0.92) * 1.45;
      meter.rotation.z = Math.cos(t * 0.92 - 0.04) * 1.42;
    };
  } else if (id === "process-control" || id === "equipment-qualification") {
    const qualify = id === "equipment-qualification";
    base(3.35, 1.86);
    const tankX = -0.48;
    cyl(root, tankX, 0.83, 0, 0.79, 0.49, 0.44, steel);
    cyl(root, tankX, 1.61, 0, 0.79, 0.79, 1.12, glass);
    cyl(root, tankX, 2.27, 0, 0.48, 0.8, 0.23, steel);
    for (const y of [1.07, 2.16])
      cyl(root, tankX, y, 0, 0.81, 0.81, 0.075, polished);
    const liquid = cyl(root, tankX, 1.45, 0, 0.75, 0.75, 1, blue);
    rod(root, [-0.48, 2.37, 0], [-0.48, 2.67, 0], 0.075, steel);
    rod(root, [-0.48, 2.67, 0], [1.18, 2.67, 0], 0.075, steel);
    rod(root, [1.18, 2.67, 0], [1.18, 0.55, 0], 0.075, steel);
    const wheel = group(root, 1.18, 1.92, 0.19);
    ring(wheel, 0, 0, 0, 0.22, 0.04, amber);
    for (let i = 0; i < 3; i++)
      box(wheel, 0, 0, 0, 0.038, 0.4, 0.04, amber).rotation.z =
        (i * Math.PI) / 3;
    consoleAt(1.1, 1.02, 0.4);
    const markers = [
      group(root, -0.48, 2.68, 0),
      group(root, 1.18, 1.92, 0.23),
      group(root, -0.48, 1.6, 0.78),
    ];
    for (const m of markers) ring(m, 0, 0, 0, 0.24, 0.022, amber);
    update = (t, d) => {
      const level = qualify
        ? 0.57 + 0.1 * Math.sin(t)
        : 0.49 + 0.4 * Math.sin(t * 0.72);
      liquid.scale.y = level;
      liquid.position.y = 1.065 + level / 2;
      wheel.rotation.z = t * 0.7;
      markers.forEach((m, i) => {
        m.visible = qualify && i === Math.round(d);
        m.scale.setScalar(1 + 0.08 * Math.sin(t * 4));
      });
    };
  } else {
    base(3.4, 1.83);
    cyl(root, -0.91, 1.05, 0, 0.1, 0.1, 1.22, steel);
    const needle = gauge(root, -0.91, 1.83, 0, 0.6);
    plate(root, -0.91, 1.05, 0.14, 0.64, 0.22, "PT-01", true);
    const board = group(root, 0.61, 1.37, 0.07);
    board.rotation.x = -0.2;
    box(board, 0, 0, 0, 1.4, 1.9, 0.14, navy);
    box(board, 0, 0, 0.09, 1.23, 1.68, 0.04, paper);
    box(board, 0, 0.81, 0.14, 0.54, 0.19, 0.06, polished);
    plate(board, 0, 0.52, 0.13, 0.86, 0.2, "PT-01");
    const ticks: T.Group[] = [];
    for (let i = 0; i < 4; i++) {
      const y = 0.23 - i * 0.25;
      box(board, 0.1, y, 0.13, 0.61, 0.038, 0.016, steel);
      const g = group(board, -0.37, y, 0.14);
      ticks.push(g);
      rod(g, [-0.065, 0, 0], [-0.018, -0.049, 0], 0.018, blue);
      rod(g, [-0.018, -0.049, 0], [0.082, 0.072, 0], 0.018, blue);
    }
    update = (t) => {
      needle.rotation.z = -0.45;
      ticks.forEach((g, i) => (g.visible = i <= Math.floor(t * 1.2) % 6));
    };
  }
  return { root, update };
}
