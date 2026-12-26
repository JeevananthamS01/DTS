export const clients = [
    ["Sample client A", "SEO", "Active", "Follow up Mon"],
    ["Sample client B", "Meta ads", "Proposal", "Call today"],
    ["Sample client C", "Website", "Active", "Review Fri"],
    ["Sample client D", "Branding", "New lead", "Send quote"],
    ["Sample client E", "Social media", "Active", "Report due"],
];
const code = ['import Hero from "@/components/Hero";', "", "export default function Page() {", "  return (", '    <main className="bg-black">', '      <Hero title="Dazzle Tech" />', "      <Services />", "    </main>", "  );", "}"];

export function drawScreen(g: CanvasRenderingContext2D, i: number, t: number) {
    const rect = (c: string, x: number, y: number, w: number, h: number) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    const text = (s: string, x: number, y: number, c = "#e8e8ea", size = 24) => {
        g.fillStyle = c; g.font = `${size}px system-ui`; g.fillText(s, x, y);
    };
    g.textAlign = "left";
    g.textBaseline = "alphabetic";

    if (i === 0) {
        rect("#f2f4f7", 0, 0, 1024, 640); rect("#ffffff", 0, 0, 1024, 70); rect("#1877f2", 0, 0, 14, 640);
        text("Meta Ads Manager · campaign setup", 40, 46, "#1c1e21", 30);
        ["Campaign: Leads", "Audience: Coimbatore, 22-45", "Placements: Feed, Reels", "Daily budget set"].forEach((s, k) => {
            const done = k <= t % 5;
            rect("#ffffff", 40, 100 + k * 78, 560, 62);
            rect(done ? "#31a24c" : "#ccd0d5", 58, 118 + k * 78, 26, 26);
            text(s, 104, 140 + k * 78, "#1c1e21");
        });
        rect("#ffffff", 630, 100, 354, 500);
        text("Results preview", 654, 140, "#65676b");
        for (let k = 0; k < 7; k++) { const h = 60 + ((k * 47 + t * 23) % 300); rect("#1877f2", 660 + k * 44, 570 - h, 30, h); }
        rect("#1877f2", 40, 440, 560 * (((t % 5) + 1) / 5), 16);
        text("Publishing…", 40, 500, "#65676b");
    } else if (i === 1) {
        rect("#323232", 0, 0, 1024, 640); rect("#262626", 0, 0, 1024, 46); rect("#262626", 0, 46, 62, 594); rect("#262626", 800, 46, 224, 594);
        text("Ai   File  Edit  Object  Type  View", 18, 31, "#ff9a00", 22);
        for (let k = 0; k < 9; k++) rect(k === t % 9 ? "#ff9a00" : "#8a8a8a", 20, 66 + k * 48, 22, 22);
        rect("#ffffff", 150, 100, 560, 480);
        ["#ff6b35", "#004e89", "#ffd166"].forEach((c, k) => {
            g.fillStyle = c; g.beginPath(); g.arc(330 + k * 100, 300 + Math.sin(t + k) * 25, 100, 0, Math.PI * 2); g.fill();
        });
        text("Brand poster", 320, 520, "#222222", 40);
        text("Layers", 820, 82);
        ["Headline", "Shapes", "Background"].forEach((s, k) => { rect(k === t % 3 ? "#4a4a4a" : "#303030", 812, 100 + k * 50, 200, 42); text(s, 830, 130 + k * 50, "#dddddd", 20); });
    } else if (i === 2) {
        rect("#1e1e1e", 0, 0, 1024, 640); rect("#333333", 0, 0, 60, 640); rect("#252526", 60, 0, 210, 640); rect("#007acc", 0, 610, 1024, 30);
        text("EXPLORER", 80, 36, "#bbbbbb", 18);
        ["app", "  page.tsx", "components", "  Hero.tsx", "  Services.tsx"].forEach((s, k) => text(s, 80, 76 + k * 34, "#cccccc", 20));
        let left = (t * 14) % (code.join("").length + 40);
        g.font = "22px monospace";
        code.forEach((line, k) => {
            text(String(k + 1), 290, 70 + k * 36, "#6e7681", 20);
            g.font = "22px monospace"; g.fillStyle = k === 0 || k === 2 ? "#c586c0" : "#9cdcfe";
            g.fillText(line.slice(0, Math.max(0, left)), 335, 70 + k * 36);
            left -= line.length;
        });
        rect("#000000", 270, 450, 754, 160);
        text("TERMINAL", 290, 482, "#bbbbbb", 18);
        text("$ npm run dev", 290, 520, "#e8e8ea", 22);
        if (t % 6 > 1) text("✓ Ready on localhost:3000", 290, 556, "#4ec9b0", 22);
    } else {
        rect("#ffffff", 0, 0, 1024, 640); rect("#107c41", 0, 0, 1024, 70);
        text("Excel · Client details (sample)", 30, 46, "#ffffff", 30);
        [["Client", "Service", "Status", "Next step"], ...clients].forEach((row, r) => {
            rect(r === 0 ? "#e2efda" : r === (t % clients.length) + 1 ? "#fff2cc" : "#ffffff", 20, 100 + r * 70, 984, 70);
            row.forEach((cell, c) => {
                g.strokeStyle = "#c8c8c8"; g.strokeRect(20 + c * 246, 100 + r * 70, 246, 70);
                text(cell, 36 + c * 246, 144 + r * 70, "#222222");
            });
        });
    }
}