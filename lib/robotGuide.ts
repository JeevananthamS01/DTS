import * as T from "three";

export type Pose = "wave" | "walk" | "point";

// Original DTS mascot: a glossy hovering robot with the D badge
export function createRobot(badge: T.Texture) {
    const group = new T.Group();
    const body = new T.Group();
    group.add(body);

    const shell = new T.MeshStandardMaterial({ color: 0xf4f1e9, roughness: 0.22, metalness: 0.25 });
    const screen = new T.MeshStandardMaterial({ color: 0x14161c, roughness: 0.1, metalness: 0.6 });
    const pink = new T.MeshBasicMaterial({ color: 0xf30c5a });

    const add = (g: T.BufferGeometry, m: T.Material, x: number, y: number, z: number, p: T.Object3D = body) => {
        const mesh = new T.Mesh(g, m);
        mesh.position.set(x, y, z);
        p.add(mesh);
        return mesh;
    };
    const ball = (r: number, m: T.Material, x: number, y: number, z: number, p?: T.Object3D) =>
        add(new T.SphereGeometry(r, 32, 24), m, x, y, z, p);

    // head, visor, eyes, smile
    ball(0.25, shell, 0, 0.76, 0).scale.set(1.15, 0.92, 1);
    ball(0.21, screen, 0, 0.75, 0.085).scale.set(1.08, 0.72, 0.85);
    const eyes = [-0.075, 0.075].map((x) => ball(0.03, pink, x, 0.775, 0.265));
    add(new T.TorusGeometry(0.05, 0.008, 8, 24, Math.PI), pink, 0, 0.73, 0.265).rotation.z = Math.PI;
    // halo and side caps
    add(new T.TorusGeometry(0.17, 0.014, 12, 48), pink, 0, 1.06, 0).rotation.x = Math.PI / 2;
    for (const x of [-0.29, 0.29]) add(new T.CylinderGeometry(0.06, 0.06, 0.05, 32), pink, x, 0.76, 0).rotation.z = Math.PI / 2;

    // torso, D badge, thruster
    ball(0.18, shell, 0, 0.36, 0).scale.set(1, 1.15, 0.85);
    add(new T.PlaneGeometry(0.19, 0.19), new T.MeshBasicMaterial({ map: badge, transparent: true }), 0.005, 0.38, 0.162);
    add(new T.CylinderGeometry(0.075, 0.045, 0.06, 32), screen, 0, 0.14, 0);
    const flame = add(new T.ConeGeometry(0.045, 0.13, 24), new T.MeshBasicMaterial({ color: 0xff5c93, transparent: true, opacity: 0.75 }), 0, 0.04, 0);
    flame.rotation.x = Math.PI;

    // arms pivot at the shoulders
    const [left, right] = [-1, 1].map((s) => {
        const arm = new T.Group();
        arm.position.set(s * 0.19, 0.45, 0);
        body.add(arm);
        add(new T.CapsuleGeometry(0.035, 0.14, 6, 16), shell, 0, -0.11, 0, arm);
        ball(0.055, pink, 0, -0.23, 0, arm);
        return arm;
    });

    const update = (pose: Pose, t: number, camera: T.Camera) => {
        group.rotation.y = Math.atan2(camera.position.x - group.position.x, camera.position.z - group.position.z);
        body.position.y = 0.05 + Math.sin(t * 2.5) * 0.035; // hover
        body.rotation.x = pose === "walk" ? 0.12 : 0;
        left.rotation.z = pose === "walk" ? -0.4 + Math.sin(t * 8) * 0.15 : -0.3;
        right.rotation.z =
            pose === "wave" ? 2.5 + Math.sin(t * 7) * 0.3 : pose === "point" ? 1.7 : 0.4 - Math.sin(t * 8) * 0.15;
        const blink = t % 4 > 3.85 ? 0.15 : 1;
        eyes.forEach((e) => (e.scale.y = blink));
        flame.scale.y = (pose === "walk" ? 1.5 : 1) + Math.sin(t * 20) * 0.15;
    };

    return { group, update };
}