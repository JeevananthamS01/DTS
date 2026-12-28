import * as T from "three";
import { drawScreen } from "@/lib/monitorScreens";

type Opts = {
  names: string[];
  progress: () => number;
  onCabin: (i: number | null) => void;
  onCaption: (text: string) => void;
  onOpen: (i: number) => void;
  onInside: (inside: boolean) => void;
  onExit: () => void;
  logoSrc: string;
};

export function mountOffice(host: HTMLElement, o: Opts) {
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
      new T.MeshBasicMaterial({
        map,
        transparent: true,
        fog: false,
      }),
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
      const a = i * 2.4;
      const r = 0.17 * s * ((i % 3) * 0.6 + 0.4);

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

  // Brand D emblem texture
  const dMarkCanvas = document.createElement("canvas");
  dMarkCanvas.width = 512;
  dMarkCanvas.height = 512;

  const dMarkContext = dMarkCanvas.getContext("2d")!;
  const dMarkTexture = new T.CanvasTexture(dMarkCanvas);

  dMarkTexture.colorSpace = T.SRGBColorSpace;
  dMarkTexture.anisotropy = 8;

  let dMarkReady = false;

  const dMarkImage = new Image();

  dMarkImage.onload = () => {
    const temp = document.createElement("canvas");
    temp.width = 512;
    temp.height = 512;

    const ctx = temp.getContext("2d")!;
    const scale = Math.min(440 / dMarkImage.width, 440 / dMarkImage.height);

    const width = dMarkImage.width * scale;
    const height = dMarkImage.height * scale;

    ctx.drawImage(
      dMarkImage,
      (512 - width) / 2,
      (512 - height) / 2,
      width,
      height,
    );

    const pixels = ctx.getImageData(0, 0, 512, 512);
    const data = pixels.data;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      if (r > 235 && g > 235 && b > 235) {
        data[i + 3] = 0;
      } else if (data[i + 3] > 0) {
        data[i] = 243;
        data[i + 1] = 12;
        data[i + 2] = 90;
      }
    }

    dMarkContext.putImageData(pixels, 0, 0);
    dMarkReady = true;
    dMarkTexture.needsUpdate = true;
  };

  dMarkImage.src = "/D-logo.webp";

  // Corridor
  box(5, 0.1, 26, M.floor, 0, -0.05, -8);
  box(5, 0.1, 26, M.slat, 0, 3.25, -8);

  for (let z = 4; z > -20; z -= 0.35) {
    box(3, 0.04, 0.12, M.wood, 0, 3.18, z);
  }

  for (const x of [-1.6, 1.6]) {
    box(0.05, 0.03, 24, M.warm, x, 3.17, -8);
  }

  for (const x of [-2.45, 2.45]) {
    box(0.06, 0.03, 24, M.warm, x, 0.02, -8);
  }

  for (const s of [-1, 1]) {
    for (const [a, b] of [
      [0, -2],
      [-8, -10],
      [-16, -20],
    ]) {
      box(0.1, 3.2, a - b, M.wall, s * 2.55, 1.6, (a + b) / 2);

      for (let z = a - 0.1; z > b; z -= 0.18) {
        box(0.05, 3.2, 0.07, M.slat, s * 2.48, 1.6, z);
      }
    }
  }

  // Cabins in tour order: front left, back left, back right, front right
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

    for (const d of [-3, 3]) {
      box(4, 3.2, 0.08, M.wall, s * 4.5, 1.6, z + d);
    }

    for (const d of [-1.85, 1.85]) {
      box(0.03, 3.2, 2.3, M.glass, s * 2.5, 1.6, z + d);

      for (const e of [-1.15, 1.15]) {
        box(0.08, 3.2, 0.06, M.black, s * 2.5, 1.6, z + d + e);
      }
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

    for (let k = 0; k < 7; k++) {
      box(
        0.25,
        0.4,
        0.07,
        k % 2 ? M.white : M.black,
        s * 6.25,
        1.73,
        z + 0.6 + k * 0.09,
      );
    }

    plant(s * 6.2, z - 1, 2.22, 0.55);

    const dx = s * 5.1;
    const dz = z - 0.5;
    const px = dx - s * 0.1;
    const pz = dz + 0.7;

    box(1, 0.06, 2, M.wood, dx, 0.78, dz);

    for (const d of [-0.9, 0.9]) {
      box(0.85, 0.76, 0.06, M.black, dx, 0.39, dz + d);
    }

    // Monitor
    const mz = dz - 0.2;

    box(0.04, 0.86, 1.34, M.black, s * 5.3, 1.36, mz);
    box(0.05, 0.36, 0.1, M.metal, s * 5.34, 0.99, mz);
    box(0.28, 0.02, 0.42, M.metal, s * 5.31, 0.82, mz);

    screens.push(
      sign(screenTex(i), 1.28, 0.8, s * 5.275, 1.36, mz, (-s * Math.PI) / 2),
    );

    // Desk mat, keyboard and mouse
    box(0.42, 0.006, 1.35, M.slat, s * 4.83, 0.813, mz + s * 0.12);
    box(0.24, 0.028, 0.72, M.black, s * 4.83, 0.83, mz);

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 14; col++) {
        add(
          keyGeo,
          M.key,
          s * (4.755 + row * 0.05),
          0.85,
          mz - 0.32 + col * 0.049,
        );
      }
    }

    box(0.035, 0.014, 0.26, M.key, s * 4.72, 0.848, mz);

    const mouse = ball(0.06, M.black, s * 4.83, 0.84, mz + s * 0.53);
    mouse.scale.set(1.3, 0.55, 0.85);

    box(0.035, 0.008, 0.012, M.led, s * 4.8, 0.873, mz + s * 0.53);

    // CPU tower
    const cz = z + 0.15;

    box(0.55, 0.6, 0.27, M.black, s * 4.98, 0.31, cz);
    box(0.012, 0.52, 0.015, M.led, s * 4.7, 0.31, cz - 0.11);

    for (const y of [0.19, 0.42]) {
      add(fanGeo, M.led, s * 4.7, y, cz + 0.015).rotation.y = Math.PI / 2;
    }

    // Chair
    box(0.55, 0.09, 0.55, M.black, s * 4.3, 0.5, z - 1.95);
    box(0.55, 0.75, 0.09, M.black, s * 4.3, 0.95, z - 2.22);
    cyl(0.04, 0.04, 0.45, M.metal, s * 4.3, 0.25, z - 1.95);
    cyl(0.28, 0.3, 0.04, M.black, s * 4.3, 0.04, z - 1.95);
    cyl(0.07, 0.06, 0.15, M.white, s * 5.0, 0.89, z - 1.4);

    if (i === 0) {
      ball(0.26, M.glass, px, 1.07, pz);
      cyl(0.19, 0.19, 0.04, M.white, px, 0.85, pz);

      for (let k = 0; k < 3; k++) {
        ball(
          0.04,
          glow(0xff8a1f),
          px,
          1 + k * 0.07,
          pz - 0.09 + k * 0.09,
        ).scale.set(0.7, 0.7, 1.5);
      }
    }

    if (i === 1) {
      box(0.04, 1.1, 1.8, M.white, s * 6.4, 1.7, z - 2);

      [0xffd966, 0xff9f80, 0x8fd3ff].forEach((c, k) => {
        box(0.02, 0.18, 0.18, glow(c), s * 6.36, 1.9, z - 2.4 + k * 0.4);
      });
    }

    if (i === 2) {
      plant(s * 5.9, z + 1.7, 0, 1.4);
    }

    if (i === 3) {
      ball(0.18, glow(0xffc46b), px, 1.02, pz);
      cyl(0.14, 0.16, 0.06, M.black, px, 0.84, pz);
    }

    box(0.3, 0.14, 1.6, M.black, dx, 2.45, dz);
    box(0.24, 0.02, 1.5, M.warm, dx, 2.37, dz);

    lamp(0xffc98a, 6, 8, s * 4.3, 2.4, z);
  });

  // Logo wall at the end of the corridor
  box(5, 3.2, 0.1, std(0x141211, 0.75, 0.15), 0, 1.6, -20);
  box(4, 1, 0.3, M.slat, 0, 0.5, -19.8);
  box(4, 0.02, 0.02, glow(0x9a7650), 0, 1.02, -19.63);

  for (const x of [-2.1, 2.1]) {
    plant(x, -19.4, 0, 1.2);
  }

  const logo = textTex(1024, 512, () => {});
  const g = (logo.image as HTMLCanvasElement).getContext("2d")!;

  const caption = () => {
    g.textAlign = "center";
    g.fillStyle = "#fff";
    g.font = "600 52px Arial";
    g.fillText("Let's Grow Together", 512, 440);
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

  // Main entrance wall
  for (const s of [-1, 1]) {
    box(1, 3.2, 0.2, M.wall, s * 2.05, 1.6, 0);
  }

  box(3.1, 0.4, 0.2, M.wall, 0, 3.05, 0);

  // Decorative wall extensions around the entrance
  const entranceWall = std(0x211713, 0.48, 0.35);
  const entrancePattern = std(0x493026, 0.38, 0.55);
  const entrancePink = glow(0xf30c5a);
  const entranceGold = glow(0xffc983);

  for (const s of [-1, 1]) {
    const center = s * 3.35;

    box(1.7, 3.2, 0.2, entranceWall, center, 1.6, 0);

    // Vertical geometric wall pattern
    for (let i = -2; i <= 2; i++) {
      const pattern = box(
        0.035,
        2.85,
        0.035,
        entrancePattern,
        center + i * 0.3,
        1.6,
        -0.12,
      );

      pattern.rotation.z = s === -1 ? 0.38 : -0.38;
    }

    // Architectural trims
    box(0.025, 3.05, 0.04, entranceGold, center - s * 0.78, 1.6, 0.12);
    box(0.025, 3.05, 0.04, entranceGold, center + s * 0.78, 1.6, 0.12);
    box(1.45, 0.025, 0.04, entrancePink, center, 2.95, 0.13);
    box(1.45, 0.025, 0.04, entrancePink, center, 0.25, 0.13);
  }

  // Left side: Let's Grow Together
  const welcomeTexture = textTex(1024, 512, (ctx) => {
    ctx.clearRect(0, 0, 1024, 512);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#f5ede7";
    ctx.font = "700 100px Manrope, Arial, sans-serif";
    ctx.fillText("LET'S GROW", 512, 205);

    ctx.fillStyle = "#F30C5A";
    ctx.font = "700 100px Manrope, Arial, sans-serif";
    ctx.fillText("TOGETHER", 512, 310);
  });

  sign(welcomeTexture, 1.55, 0.85, -3.35, 1.65, 0.16);

  // Right side: illuminated D emblem
  box(1.6, 2.0, 0.12, std(0x110b10, 0.35, 0.6), 3.35, 1.6, 0.12);

  box(1.48, 1.88, 0.035, glow(0x4b0b25), 3.35, 1.6, 0.2);

  sign(dMarkTexture, 1.2, 1.45, 3.35, 1.62, 0.23);

  box(1.5, 0.025, 0.04, entrancePink, 3.35, 2.65, 0.25);
  box(1.5, 0.025, 0.04, entrancePink, 3.35, 0.57, 0.25);

  lamp(0xf30c5a, 3.5, 5, 3.35, 1.8, 0.8);

  // Main entrance doors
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

  for (const z of [3, -2, -9]) {
    lamp(0xffd6a0, 5, 9, 0, 2.8, z);
  }

  lamp(0xffd6a0, 2, 9, 0, 2.8, -16);

  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  const ease = (t: number) => t * t * (3 - 2 * t);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let active: number | null = null;
  let text = "";
  let frame = -1;

  let dest: number | null = null;
  let path: [number, number][] = [];
  let smooth = 0;
  let yaw = 0;
  let pitch = 0;
  let last = performance.now();
  let inside = false;

  C.rotation.order = "YXZ";
  C.position.set(0, 1.6, 5.5);

  // Robot guide
  const guideCanvas = document.createElement("canvas");
  guideCanvas.width = 256;
  guideCanvas.height = 384;

  const gc = guideCanvas.getContext("2d")!;
  const guideMap = new T.CanvasTexture(guideCanvas);

  guideMap.colorSpace = T.SRGBColorSpace;

  const guide = new T.Sprite(
    new T.SpriteMaterial({
      map: guideMap,
      fog: false,
    }),
  );

  guide.material.alphaTest = 0.1;
  guide.scale.set(0.8, 1.2, 1);
  guide.position.set(0.8, 0.62, 1.5);
  S.add(guide);

  // Draw robot
  const drawGuide = (pose: "wave" | "walk" | "point", t: number) => {
    const shape = (
      color: string,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number,
    ) => {
      gc.fillStyle = color;
      gc.beginPath();
      gc.roundRect(x, y, w, h, r);
      gc.fill();
    };

    const dot = (color: string, x: number, y: number, r: number) => {
      gc.fillStyle = color;
      gc.beginPath();
      gc.arc(x, y, r, 0, Math.PI * 2);
      gc.fill();
    };

    const arm = (x1: number, y1: number, x2: number, y2: number) => {
      gc.strokeStyle = "#F30C5A";
      gc.lineWidth = 14;
      gc.lineCap = "round";
      gc.beginPath();
      gc.moveTo(x1, y1);
      gc.lineTo(x2, y2);
      gc.stroke();

      dot("#f4efe8", x2, y2, 15);
    };

    gc.clearRect(0, 0, 256, 384);
    gc.save();
    gc.translate(0, Math.sin(t * 3) * 8);

    arm(128, 48, 128, 30);
    dot("#F30C5A", 128, 26, 14);

    shape("#F4F1E9", 48, 52, 160, 126, 48);
    shape("#14161c", 66, 76, 124, 80, 30);

    dot("#F30C5A", 101, 110, 12);
    dot("#F30C5A", 155, 110, 12);

    gc.strokeStyle = "#F30C5A";
    gc.lineWidth = 6;
    gc.beginPath();
    gc.arc(128, 122, 17, 0.3, Math.PI - 0.3);
    gc.stroke();

    if (pose === "wave") {
      arm(84, 218, 48, 262);
      arm(172, 218, 220 + Math.sin(t * 7) * 14, 165);
    } else if (pose === "point") {
      arm(84, 218, 52, 260);
      arm(172, 218, 232, 196);
    } else {
      arm(84, 218, 52, 252);
      arm(172, 218, 204, 252);
    }

    shape("#F4F1E9", 78, 188, 100, 108, 44);

    // D logo on robot chest, followed by TS
    if (dMarkReady) {
      gc.drawImage(dMarkCanvas, 85, 200, 92, 92);
    }

    gc.fillStyle = "#F30C5A";
    gc.font = "900 27px Arial";
    gc.textAlign = "center";
    gc.textBaseline = "alphabetic";

    shape("#F4F1E9", 100, 298, 56, 18, 9);

    dot("#F30C5A", 128, 334, pose === "walk" ? 16 + Math.sin(t * 20) * 4 : 11);

    gc.restore();
    guideMap.needsUpdate = true;
  };

  type P = [number, number];

  let trail: P[] = [];
  let cabin = 0;
  let door = 0;
  let wasClosed = false;
  let exitHandled = false;

  const FOLLOW = 1.7;

  const go = (next: number | null) => {
    if (next === dest) return;

    const q = guide.position;
    path = [];

    // Leave a cabin through its own doorway
    if (Math.abs(q.x) > 2) {
      const [side, z] = cabins[cabin];
      path.push([side * 2.9, z], [0, z]);
    }

    dest = next;

    if (next === 5) {
      exitHandled = false;
    }

    trail = [
      [C.position.x, C.position.z],
      [q.x, q.z],
    ];

    if (next === null) {
      path.push([0, -3.4]);
    } else if (next === 4) {
      path.push([0, -16], [1.3, -18.4]);
    } else if (next === 5) {
      path.push([0, -1.6], [0.8, 1.3]);
    } else {
      cabin = next;

      const [side, z] = cabins[next];

      path.push([0, z], [side * 2.9, z], [side * 4.5, z + 0.6]);
    }
  };

  // Camera position behind the guide
  const behind = (): P => {
    let left = FOLLOW;

    for (let i = trail.length - 1; i > 0; i--) {
      const [ax, az] = trail[i];
      const [bx, bz] = trail[i - 1];

      const d = Math.hypot(bx - ax, bz - az);

      if (d >= left) {
        return [ax + ((bx - ax) * left) / d, az + ((bz - az) * left) / d];
      }

      left -= d;
    }

    return trail[0];
  };

  // Responsive renderer
  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;

    if (!w || !h) return;

    R.setSize(w, h);
    C.aspect = w / h;
    C.fov = C.aspect < 1 ? 82 : 58;
    C.updateProjectionMatrix();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  // Monitor click interaction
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

    if (ray.intersectObject(screens[active]).length) {
      o.onOpen(active);
    }
  };

  R.domElement.addEventListener("click", click);

  // Animation loop
  R.setAnimationLoop(() => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    const t = now / 1000;

    last = now;

    smooth += (clamp(o.progress()) - smooth) * (still ? 1 : 0.08);

    const entered = smooth > 0.45 || dest !== null;

    if (entered !== inside) {
      inside = entered;
      o.onInside(inside);
    }

    const p = C.position;
    const q = guide.position;

    const walkIn = ease(clamp(smooth / 0.6));
    const toLogo = ease(clamp((smooth - 0.7) / 0.3));

    const scrollZ = 5.5 - walkIn * 6.5 - toLogo * 15;
    const scrolling = dest === null && !path.length;

    // Main entrance doors
    const want = path.length
      ? 1
      : dest === 5
        ? 0
        : dest === null
          ? ease(clamp((smooth - 0.1) / 0.3))
          : 1;

    door = still ? want : door + Math.max(-dt, Math.min(dt, want - door));

    main.forEach(({ h, s }) => {
      h.rotation.y = -s * door * 1.7;
    });

    // Guide movement
    let walking = false;
    let waiting = false;

    if (path.length) {
      const [x, z] = path[0];
      const crossing = q.z < 0 !== z < 0;

      if (crossing && door < 0.95) {
        waiting = true;
        wasClosed = true;
      } else {
        walking = true;

        const d = Math.hypot(x - q.x, z - q.z);
        const step = still ? d : 2.4 * dt;

        if (d <= step || d < 0.02) {
          q.x = x;
          q.z = z;
          path.shift();
        } else {
          q.x += ((x - q.x) / d) * step;
          q.z += ((z - q.z) / d) * step;
        }

        const tail = trail[trail.length - 1];

        if (Math.hypot(q.x - tail[0], q.z - tail[1]) > 0.08) {
          trail.push([q.x, q.z]);
        }
      }
    } else if (scrolling) {
      const gz = entered ? p.z - 2.4 : Math.min(p.z - 2.4, 1.2);

      walking = Math.abs(gz - q.z) > 0.15;

      const k = still ? 1 : 1 - Math.exp(-dt * 4);

      q.x += (0.75 - q.x) * k;
      q.z += (gz - q.z) * k;
    }

    // Complete exit after the guide reaches the entrance and the doors close
    if (dest === 5 && path.length === 0 && door <= 0.05 && !exitHandled) {
      exitHandled = true;

      dest = null;
      active = null;
      path = [];
      trail = [];

      smooth = 0;
      door = 0;
      wasClosed = false;
      cabin = 0;

      q.set(0.8, 0.62, 1.5);
      p.set(0, 1.6, 5.5);

      yaw = 0;
      pitch = 0;

      inside = false;

      o.onCabin(null);
      o.onInside(false);
      o.onExit();
    }

    // Camera follow and framing
    const narrow = C.aspect < 1;

    let cx = 0;
    let cz = scrollZ;
    let lx = 0;
    let ly = 1.45;
    let lz = scrollZ - 8;

    if (path.length) {
      [cx, cz] = behind();

      lx = q.x;
      ly = 1.05;
      lz = q.z;
    } else if (dest !== null && dest < 4) {
      const [side, z] = cabins[dest];

      cx = side * (narrow ? 2.65 : 2.95);
      cz = z + 0.3;

      lx = side * 5.2;
      ly = 1.12;
      lz = z - (narrow ? 0.05 : 0.3);
    } else if (dest === 4) {
      cz = narrow ? -14.5 : -15.8;

      lx = 0.3;
      ly = 1.6;
      lz = -20;
    } else if (dest === 5) {
      cz = 5.2;

      lx = 0.2;
      ly = 1.3;
      lz = 0;
    }

    const k = still ? 1 : 1 - Math.exp(-dt * 5);

    p.set(p.x + (cx - p.x) * k, 1.6, p.z + (cz - p.z) * k);

    const wantYaw = Math.atan2(p.x - lx, p.z - lz);

    const wantPitch = Math.atan2(ly - p.y, Math.hypot(lx - p.x, lz - p.z));

    yaw += Math.atan2(Math.sin(wantYaw - yaw), Math.cos(wantYaw - yaw)) * k;

    pitch += (wantPitch - pitch) * k;

    C.rotation.set(pitch, yaw, 0);

    // Fade guide near camera
    guide.material.opacity = clamp(
      (Math.hypot(q.x - p.x, q.z - p.z) - 0.4) / 0.5,
    );

    // Cabin doors
    doors.forEach(({ door: panel, s, z }) => {
      const near = Math.min(
        Math.hypot(p.x - s * 2.5, p.z - z),
        Math.hypot(q.x - s * 2.5, q.z - z),
      );

      panel.position.z = z + ease(clamp(2.6 - near)) * 1.45;
    });

    // Cabin arrival detection
    const arrived =
      !path.length &&
      dest !== null &&
      dest < 4 &&
      Math.hypot(p.x - cx, p.z - cz) < 0.25;

    const next = arrived ? dest : null;

    if (next !== active) {
      active = next;
      o.onCabin(active);
    }

    drawGuide(
      walking ? "walk" : active !== null ? "point" : "wave",
      still ? 0 : t,
    );

    if (dest !== 5) {
      wasClosed = false;
    }

    // Visitor messages
    const label = !entered
      ? "Welcome to Dazzle Tech Solutions. We're delighted to have you here. Scroll to step inside."
      : dest === null
        ? "Welcome in! Which department would you like to explore?"
        : dest === 4
          ? "Thank you for visiting Dazzle Tech Solutions. We look forward to creating something great together!"
          : dest === 5
            ? waiting
              ? "One moment, please. Let me open the entrance for you."
              : path.length
                ? wasClosed
                  ? "The entrance is open. Please come in."
                  : "Right this way. We're happy to show you around."
                : door > 0.05
                  ? "I'll close the entrance behind us. Thank you for visiting."
                  : "We hope you enjoyed your visit. Thank you for stopping by!"
            : active === null
              ? `Please follow me to our ${o.names[dest]} department.`
              : `Welcome to our ${o.names[dest]} department. Let me show you what our team does.`;

    if (label !== text) {
      text = label;
      o.onCaption(text);
    }

    // Animated monitor screens
    const tick = still ? 8 : Math.floor(t / 0.35);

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

    spot.intensity = ease(Math.max(toLogo, dest === 4 ? 1 : 0)) * 2;

    R.render(S, C);
  });

  const destroy = () => {
    R.setAnimationLoop(null);
    observer.disconnect();

    guideMap.dispose();
    guide.material.dispose();

    dMarkTexture.dispose();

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

  return { go, destroy };
}
