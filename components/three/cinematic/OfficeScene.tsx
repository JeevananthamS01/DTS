import * as T from "three";
import { drawScreen } from "@/lib/monitorScreens";

type Opts = {
  names: string[];
  progress: () => number;
  onCabin: (i: number | null) => void;
  onCaption: (text: string) => void;
  onOpen: (i: number) => void;
  logoSrc: string;
};
type Key = [number, number, number, number, number, number, string];

export function mountOffice(host: HTMLElement, o: Opts) {
  // Keeps colours identical to the canvas preview (global three.js setting)
  T.ColorManagement.enabled = false;
  const R = new T.WebGLRenderer({ antialias: true });
  R.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  R.outputColorSpace = T.SRGBColorSpace;
  host.appendChild(R.domElement);
  const S = new T.Scene();
  S.background = new T.Color(0x0d0a08);
  S.fog = new T.Fog(0x0d0a08, 14, 32);
  const C = new T.PerspectiveCamera(58, 1, 0.05, 60);

  const std = (color: number, roughness = 0.7, metalness = 0.1) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const glow = (color: number) => new T.MeshBasicMaterial({ color });
  const M = {
    wall: std(0x241c17),
    slat: std(0x17110e),
    floor: std(0x5a4b42, 0.35, 0.3),
    wood: std(0x8a6344, 0.5),
    black: std(0x111012, 0.4, 0.5),
    metal: std(0xb9ada0, 0.25, 0.8),
    leaf: std(0x3f6b2a, 0.8),
    warm: glow(0xffd29a),
    white: std(0xeeeae4, 0.4),
    key: std(0x3a373c, 0.5, 0.3),
    led: glow(0x7fd8ff),
    glass: new T.MeshStandardMaterial({
      color: 0x9fb4bd,
      transparent: true,
      opacity: 0.12,
      roughness: 0.05,
      metalness: 0.6,
      depthWrite: false,
    }),
  };
  const add = (
    g: T.BufferGeometry,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    p: T.Object3D = S,
  ) => {
    const mesh = new T.Mesh(g, m);
    mesh.position.set(x, y, z);
    p.add(mesh);
    return mesh;
  };
  const box = (
    w: number,
    h: number,
    d: number,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    p?: T.Object3D,
  ) => add(new T.BoxGeometry(w, h, d), m, x, y, z, p);
  const ball = (r: number, m: T.Material, x: number, y: number, z: number) =>
    add(new T.SphereGeometry(r, 18, 14), m, x, y, z);
  const cyl = (
    a: number,
    b: number,
    h: number,
    m: T.Material,
    x: number,
    y: number,
    z: number,
  ) => add(new T.CylinderGeometry(a, b, h, 18), m, x, y, z);
  const lamp = (
    color: number,
    intensity: number,
    dist: number,
    x: number,
    y: number,
    z: number,
  ) => {
    const l = new T.PointLight(color, intensity, dist, 2);
    l.position.set(x, y, z);
    S.add(l);
    return l;
  };
  const textTex = (
    w: number,
    h: number,
    draw: (g: CanvasRenderingContext2D) => void,
  ) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d")!);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  const sign = (
    map: T.Texture,
    w: number,
    h: number,
    x: number,
    y: number,
    z: number,
    ry = 0,
    p?: T.Object3D,
  ) => {
    const mesh = add(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, transparent: true, fog: false }),
      x,
      y,
      z,
      p,
    );
    mesh.rotation.y = ry;
    return mesh;
  };
  const plant = (x: number, z: number, y = 0, s = 1) => {
    cyl(0.17 * s, 0.13 * s, 0.6 * s, M.black, x, y + 0.3 * s, z);
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4,
        r = 0.17 * s * ((i % 3) * 0.6 + 0.4);
      const leaf = ball(
        0.11 * s,
        M.leaf,
        x + Math.cos(a) * r,
        y + (0.65 + i * 0.018) * s,
        z + Math.sin(a) * r,
      );
      leaf.scale.set(1, 0.25, 0.55);
      leaf.rotation.set(0.5, a, 0.4);
    }
  };

  const keyGeo = new T.BoxGeometry(0.038, 0.014, 0.038);
  const fanGeo = new T.TorusGeometry(0.075, 0.009, 8, 32);

  const screenTex = (i: number) =>
    textTex(1024, 640, (g) => drawScreen(g, i, 8));

  // corridor
  box(5, 0.1, 26, M.floor, 0, -0.05, -8);
  box(5, 0.1, 26, M.slat, 0, 3.25, -8);
  for (let z = 4; z > -20; z -= 0.35) box(3, 0.04, 0.12, M.wood, 0, 3.18, z);
  for (const x of [-1.6, 1.6]) box(0.05, 0.03, 24, M.warm, x, 3.17, -8);
  for (const x of [-2.45, 2.45]) box(0.06, 0.03, 24, M.warm, x, 0.02, -8);
  for (const s of [-1, 1])
    for (const [a, b] of [
      [0, -2],
      [-8, -10],
      [-16, -20],
    ]) {
      box(0.1, 3.2, a - b, M.wall, s * 2.55, 1.6, (a + b) / 2);
      for (let z = a - 0.1; z > b; z -= 0.18)
        box(0.05, 3.2, 0.07, M.slat, s * 2.48, 1.6, z);
    }

  // cabins in tour order: front left, back left, back right, front right
  const cabins: [number, number][] = [
    [-1, -5],
    [-1, -13],
    [1, -13],
    [1, -5],
  ];
  const doors: { door: T.Mesh; s: number; z: number }[] = [];
  const screens: T.Mesh[] = [];
  cabins.forEach(([s, z], i) => {
    box(4, 0.1, 6, M.slat, s * 4.5, -0.04, z);
    box(4, 0.1, 6, M.wall, s * 4.5, 3.25, z);
    box(0.1, 3.2, 6, M.wall, s * 6.5, 1.6, z);
    for (const d of [-3, 3]) box(4, 3.2, 0.08, M.wall, s * 4.5, 1.6, z + d);
    for (const d of [-1.85, 1.85]) {
      box(0.03, 3.2, 2.3, M.glass, s * 2.5, 1.6, z + d);
      for (const e of [-1.15, 1.15])
        box(0.08, 3.2, 0.06, M.black, s * 2.5, 1.6, z + d + e);
    }
    box(0.1, 0.5, 1.4, M.black, s * 2.5, 2.95, z);
    const door = box(0.06, 2.7, 1.38, M.black, s * 2.62, 1.35, z);
    box(0.05, 0.9, 0.04, M.metal, -s * 0.06, 0, -0.5, door);
    doors.push({ door, s, z });
    sign(
      textTex(256, 256, (g) => {
        g.fillStyle = "#ffd29a";
        g.font = "300 120px system-ui";
        g.textAlign = "center";
        g.fillText(`0${i + 1}`, 128, 150);
        g.fillRect(80, 185, 96, 7);
      }),
      0.6,
      0.6,
      -s * 0.04,
      0.6,
      0,
      (-s * Math.PI) / 2,
      door,
    );

    for (const y of [1.5, 2.2]) {
      box(0.4, 0.05, 3.4, M.wood, s * 6.25, y, z);
      box(0.02, 0.02, 3.4, M.warm, s * 6.08, y - 0.04, z);
    }
    for (let k = 0; k < 7; k++)
      box(
        0.25,
        0.4,
        0.07,
        k % 2 ? M.white : M.black,
        s * 6.25,
        1.73,
        z + 0.6 + k * 0.09,
      );
    plant(s * 6.2, z - 1, 2.22, 0.55);

    const dx = s * 5.1,
      dz = z - 0.5,
      px = dx - s * 0.1,
      pz = dz + 0.7;
    box(1, 0.06, 2, M.wood, dx, 0.78, dz);
    for (const d of [-0.9, 0.9])
      box(0.85, 0.76, 0.06, M.black, dx, 0.39, dz + d);
    // monitor: thin bezel, neck and base
    const mz = dz - 0.2;
    box(0.04, 0.86, 1.34, M.black, s * 5.3, 1.36, mz);
    box(0.05, 0.36, 0.1, M.metal, s * 5.34, 0.99, mz);
    box(0.28, 0.02, 0.42, M.metal, s * 5.31, 0.82, mz);
    screens.push(
      sign(screenTex(i), 1.28, 0.8, s * 5.275, 1.36, mz, (-s * Math.PI) / 2),
    );

    // desk mat, keyboard with keys, mouse
    box(0.42, 0.006, 1.35, M.slat, s * 4.83, 0.813, mz + s * 0.12);
    box(0.24, 0.028, 0.72, M.black, s * 4.83, 0.83, mz);
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 14; col++)
        add(
          keyGeo,
          M.key,
          s * (4.755 + row * 0.05),
          0.85,
          mz - 0.32 + col * 0.049,
        );
    box(0.035, 0.014, 0.26, M.key, s * 4.72, 0.848, mz);
    const mouse = ball(0.06, M.black, s * 4.83, 0.84, mz + s * 0.53);
    mouse.scale.set(1.3, 0.55, 0.85);
    box(0.035, 0.008, 0.012, M.led, s * 4.8, 0.873, mz + s * 0.53);

    // CPU tower under the desk, with fans and LED strip facing the camera
    const cz = z + 0.15;
    box(0.55, 0.6, 0.27, M.black, s * 4.98, 0.31, cz);
    box(0.012, 0.52, 0.015, M.led, s * 4.7, 0.31, cz - 0.11);
    for (const y of [0.19, 0.42])
      add(fanGeo, M.led, s * 4.7, y, cz + 0.015).rotation.y = Math.PI / 2;

    // chair, turned aside so it does not block the screen
    box(0.55, 0.09, 0.55, M.black, s * 4.3, 0.5, z - 1.95);
    box(0.55, 0.75, 0.09, M.black, s * 4.3, 0.95, z - 2.22);
    cyl(0.04, 0.04, 0.45, M.metal, s * 4.3, 0.25, z - 1.95);
    cyl(0.28, 0.3, 0.04, M.black, s * 4.3, 0.04, z - 1.95);
    cyl(0.07, 0.06, 0.15, M.white, s * 5.0, 0.89, z - 1.4);

    if (i === 0) {
      ball(0.26, M.glass, px, 1.07, pz);
      cyl(0.19, 0.19, 0.04, M.white, px, 0.85, pz);
      for (let k = 0; k < 3; k++)
        ball(
          0.04,
          glow(0xff8a1f),
          px,
          1 + k * 0.07,
          pz - 0.09 + k * 0.09,
        ).scale.set(0.7, 0.7, 1.5);
    }
    if (i === 1) {
      box(0.04, 1.1, 1.8, M.white, s * 6.4, 1.7, z - 2);
      [0xffd966, 0xff9f80, 0x8fd3ff].forEach((c, k) =>
        box(0.02, 0.18, 0.18, glow(c), s * 6.36, 1.9, z - 2.4 + k * 0.4),
      );
    }
    if (i === 2) plant(s * 5.9, z + 1.7, 0, 1.4);
    if (i === 3) {
      ball(0.18, glow(0xffc46b), px, 1.02, pz);
      cyl(0.14, 0.16, 0.06, M.black, px, 0.84, pz);
    }
    box(0.3, 0.14, 1.6, M.black, dx, 2.45, dz);
    box(0.24, 0.02, 1.5, M.warm, dx, 2.37, dz);
    lamp(0xffc98a, 6, 8, s * 4.3, 2.4, z);
  });

  // logo wall
  box(5, 3.2, 0.1, std(0x141211, 0.75, 0.15), 0, 1.6, -20);
  box(4, 1, 0.3, M.slat, 0, 0.5, -19.8);
  box(4, 0.02, 0.02, glow(0x9a7650), 0, 1.02, -19.63);
  for (const x of [-2.1, 2.1]) plant(x, -19.4, 0, 1.2);
  const logo = textTex(1024, 512, () => {});
  const g = (logo.image as HTMLCanvasElement).getContext("2d")!;
  const caption = () => {
    g.textAlign = "center";
    g.fillStyle = "#fff";
    g.font = "600 52px Arial";
    g.fillText("DAZZLE TECH SOLUTIONS", 512, 440);
  };
  caption();
  const img = new Image();
  img.onload = () => {
    const k = Math.min(700 / img.width, 320 / img.height);
    g.drawImage(
      img,
      512 - (img.width * k) / 2,
      200 - (img.height * k) / 2,
      img.width * k,
      img.height * k,
    );
    logo.needsUpdate = true;
  };
  img.src = o.logoSrc;
  sign(logo, 3.8, 1.9, 0, 2, -19.9);
  const spot = lamp(0xffe2b8, 0, 7, 0, 2.8, -18.6);

  // main door
  for (const s of [-1, 1]) box(1, 3.2, 0.2, M.wall, s * 2.05, 1.6, 0);
  box(3.1, 0.4, 0.2, M.wall, 0, 3.05, 0);
  const main = [-1, 1].map((s) => {
    const h = new T.Group();
    h.position.set(s * 1.55, 0, 0);
    S.add(h);
    box(1.54, 2.85, 0.1, M.black, -s * 0.775, 1.42, 0, h);
    box(0.05, 1.3, 0.07, M.metal, -s * 1.38, 1.35, 0.1, h);
    box(0.03, 2.85, 0.02, M.warm, -s * 0.08, 1.42, 0.06, h);
    return { h, s };
  });
  S.add(new T.HemisphereLight(0xfff0dd, 0x1a1210, 1.7));
  for (const z of [3, -2, -9]) lamp(0xffd6a0, 5, 9, 0, 2.8, z);
  lamp(0xffd6a0, 2, 9, 0, 2.8, -16);

  // camera path: progress, x, z, lookX, lookY, lookZ, caption
  const K: Key[] = [
    [0, 0, 5.5, 0, 1.5, 0, "Scroll to open the door"],
    [0.06, 0, 5, 0, 1.5, 0, "Scroll to open the door"],
    [0.13, 0, -1, 0, 1.5, -20, "Welcome to DTS"],
  ];
  let p = 0.13;
  cabins.forEach(([s, z], i) => {
    const cap = `Cabin 0${i + 1}: ${o.names[i]}`;
    K.push(
      [p + 0.05, 0, z, s * 5, 1.3, z, cap],
      [p + 0.1, s * 3.1, z + 0.3, s * 6, 1.05, z - 0.6, cap],
      [p + 0.14, s * 3.1, z + 0.3, s * 6, 1.05, z - 0.6, cap],
      [p + 0.175, 0, z, 0, 1.45, i === 1 ? -20 : z - (i > 1 ? -6 : 6), cap],
    );
    p += 0.175;
  });
  K.push(
    [0.86, 0, -5, -5, 1.5, -5, "Back to the center"],
    [0.91, 0, -7, 0, 1.7, -20, "Back to the center"],
    [0.97, 0, -16, 0, 1.85, -20, ""],
    [1, 0, -16, 0, 1.85, -20, ""],
  );

  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  const ease = (t: number) => t * t * (3 - 2 * t);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const look = new T.Vector3();
  let cur = 0,
    active: number | null = null,
    text = "",
    frame = -1;

  const resize = () => {
    const w = host.clientWidth,
      h = host.clientHeight;
    R.setSize(w, h);
    C.aspect = w / h;
    C.fov = C.aspect < 1 ? 82 : 58;
    C.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  const ray = new T.Raycaster();
  const click = (e: MouseEvent) => {
    if (active === null) return;
    const r = R.domElement.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        1 - ((e.clientY - r.top) / r.height) * 2,
      ),
      C,
    );
    if (ray.intersectObject(screens[active]).length) o.onOpen(active);
  };
  R.domElement.addEventListener("click", click);

  R.setAnimationLoop(() => {
    cur += (clamp(o.progress()) - cur) * (still ? 1 : 0.08);
    let i = 0;
    while (i < K.length - 2 && cur > K[i + 1][0]) i++;
    const a = K[i],
      b = K[i + 1];
    const t = ease(clamp((cur - a[0]) / (b[0] - a[0])));
    const m = (j: 1 | 2 | 3 | 4 | 5) => a[j] + (b[j] - a[j]) * t;
    C.position.set(m(1), 1.6, m(2));
    C.lookAt(look.set(m(3), m(4), m(5)));
    const open = ease(clamp((cur - 0.02) / 0.09));
    main.forEach(({ h, s }) => (h.rotation.y = -s * open * 1.7));
    doors.forEach(({ door, s, z }) => {
      door.position.z =
        z +
        ease(
          clamp(2.6 - Math.hypot(C.position.x - s * 2.5, C.position.z - z)),
        ) *
          1.45;
    });
    const found = cabins.findIndex(
      ([s, z]) =>
        Math.abs(C.position.x) > 2.6 &&
        Math.sign(C.position.x) === s &&
        Math.abs(z - C.position.z) < 3,
    );
    const next = found < 0 ? null : found;
    if (next !== active) o.onCabin((active = next));
    const label = (t < 0.5 ? a : b)[6];
    if (label !== text) o.onCaption((text = label));
    spot.intensity = ease(clamp((cur - 0.9) / 0.07)) * 2;
    const tick = still ? 8 : Math.floor(performance.now() / 350);
    if (active !== null && tick !== frame) {
      frame = tick;
      const map = (screens[active].material as T.MeshBasicMaterial)
        .map as T.CanvasTexture;
      drawScreen(
        (map.image as HTMLCanvasElement).getContext("2d")!,
        active,
        tick,
      );
      map.needsUpdate = true;
    }
    R.render(S, C);
  });

  return () => {
    R.setAnimationLoop(null);
    observer.disconnect();
    R.domElement.removeEventListener("click", click);
    S.traverse((obj) => {
      if (!(obj instanceof T.Mesh)) return;
      obj.geometry.dispose();
      const mat = obj.material as T.MeshBasicMaterial;
      mat.map?.dispose();
      mat.dispose();
    });
    R.dispose();
    R.domElement.remove();
  };
}
