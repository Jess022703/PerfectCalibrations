import { black, blue, enamel, gold, navy, rubber, steel, Studio } from "./studio";

export function micrometer(s: Studio, value: string, fraction: number) {
  // Rigid C frame, fixed anvil, sliding spindle and graduated thimble.
  const c = s.c;
  for (let z = -49; z <= 7; z += 4) {
    s.plane(z);
    c.beginPath();
    c.moveTo(-250, -72);
    c.lineTo(-250, 48);
    c.bezierCurveTo(-250, 227, -10, 227, -10, 48);
    c.lineTo(-10, -75);
    c.strokeStyle = s.shine(-80, 300, z === 7 ? blue : [navy, "#08283d", "#194c65"]);
    c.lineWidth = 71;
    c.stroke();
  }
  s.rect(-279, -114, 70, 82, 13, s.shine(-114, 82, blue));
  s.rect(-231, -97, 45, 47, 4, s.shine(-97, 47));
  s.rect(-192, -97, 6, 47, 2, black);
  const travel = 114;
  const tip = -186 + travel * fraction;
  s.rect(tip, -94, 10 - tip, 42, 3, s.shine(-94, 42));
  s.rect(tip, -94, 5, 42, 2, "#243444");
  const edge = 8 + travel * fraction;
  s.rect(-44, -122, edge + 46, 98, 5, s.shine(-122, 98));
  s.line(8, -73, edge, -73, 2, navy);
  for (let i = 0; i < 25 * fraction; i++) {
    const x = 8 + i * travel / 25;
    s.line(x, -73, x, i % 5 ? -84 : -94, 1.5, navy);
    if (!(i % 5)) s.text(String(i), x, -104, 12);
  }
  s.rect(edge, -137, 99, 128, 5, s.shine(-137, 128));
  s.rect(edge + 48, -137, 51, 128, 6, s.shine(-137, 128, rubber));
  // Surface lines move with the barrel, compressing toward its silhouette.
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16 + fraction * 100 * Math.PI;
    if (Math.cos(a) < 0) continue;
    const y = -73 + Math.sin(a) * 62;
    s.line(edge + 52, y, edge + 94, y, 2, "#798797");
    s.line(edge, y, edge + (i % 4 ? 14 : 27), y, 1.4, navy);
  }
  s.rect(edge + 99, -107, 22, 68, 4, s.shine(-107, 68));
  s.rect(edge + 119, -112, 38, 78, 6, s.shine(-112, 78, rubber));
  s.case(-46, -135, 54, 178, 15, 20, 15, blue);
  s.case(-156, -10, 229, 115, 18, 45, 30, rubber);
  s.screen(-42, 47, 186, 67, value, "mm", fraction);
  s.plane(47);
  s.rect(-211, 122, 167, 69, 22, s.shine(122, 69, enamel));
  s.brand(-128, 156, 143);
}

export function balance(s: Studio, value: string, fraction: number) {
  s.plane(-30);
  for (const x of [-183, 183]) s.rect(x - 28, 190, 56, 46, 12, s.shine(190, 46, rubber));
  s.case(-244, 34, 488, 181, 42, 24, 150, enamel, ["#cbd7e0", "#a3b5c4", "#52677e"]);
  s.case(-222, 66, 444, 125, 24, 32, 8, rubber);
  s.screen(-52, 129, 265, 83, value, "g", fraction, true);
  s.rect(108, 85, 94, 32, 7, "#fff");
  s.brand(155, 101, 85);
  for (const x of [131, 179]) {
    s.ellipse(x, 152, 20, black);
    s.ellipse(x, 150, 18, x === 131 ? gold : "#4c799b");
    s.text(x === 131 ? "T" : "0", x, 151, 18, x === 131 ? navy : "#fff");
  }

  // Concentric spun-metal pan with its rear edge visible behind the test load.
  s.plane(-25);
  const y = -55 + fraction * 6;
  s.rect(-51, y, 102, 100, 8, s.gradient(-51, 0, 102, 0, steel));
  for (let i = 22; i >= 0; i -= 2) {
    s.ellipse(0, y + i, 214, s.gradient(-214, 0, 428, 0, steel), 59);
  }
  s.ellipse(0, y, 214, "#e8f4ff", 59);
  s.ellipse(0, y, 208, s.gradient(-210, y - 50, 420, 100, steel), 55);
  s.ellipse(0, y, 198, s.shine(y - 52, 104, ["#5d748b", "#edf5fc", "#8fa4b6"]), 51);
  if (fraction <= 0) return;

  const scale = Math.cbrt(fraction);
  s.c.save();
  s.c.translate(0, y);
  s.c.scale(scale, scale);
  s.ellipse(11, 6, 121, "#06162b59", 33);
  function billet(radius: number, top: number, bottom: number) {
    const brushed = s.gradient(-radius, 0, radius * 2, 0, steel);
    s.ellipse(0, bottom, radius, brushed, radius * 0.25);
    s.rect(-radius, top, radius * 2, bottom - top, 0, brushed);
    s.ellipse(0, top, radius, "#e0edf7", radius * 0.25);
    s.ellipse(0, top, radius - 4, s.shine(top - radius / 4, radius / 2, enamel), radius * 0.23);
  }
  billet(99, -126, 0);
  billet(39, -168, -125);
  billet(64, -212, -161);
  s.c.restore();
}

export function tachometer(s: Studio, value: string, fraction: number, phase: number) {
  // An exaggerated time scale keeps the reflective marker visible at high RPM.
  s.plane(-46);
  const c = s.c;
  c.save();
  c.translate(0, -183);
  for (let i = 14; i >= 0; i -= 2) s.ellipse(i * 0.3, i, 123, s.shine(-123, 246));
  s.ellipse(0, 0, 118, s.shine(-118, 236, enamel));
  s.ellipse(0, 0, 105, s.shine(-105, 210, steel));
  c.rotate(phase);
  for (let i = 0; i < 6; i++) {
    s.ellipse(0, -65, 20, navy);
    s.ellipse(3, -61, 15, black);
    c.rotate(Math.PI / 3);
  }
  s.rect(-9, -117, 18, 32, 2, gold);
  s.ellipse(0, 0, 30, navy);
  s.ellipse(0, 0, 20, s.shine(-20, 40));
  s.screw(0, 0);
  c.restore();
  s.line(0, -91, 0, -7, 8, "#ff301c44");
  s.line(0, -91, 0, -7, 3, "#ff664e");
  s.ellipse(0, -91, 5, "#ffd9cf");
  s.rect(-46, -23, 92, 66, 15, s.gradient(-46, 0, 92, 0, rubber));
  s.rect(-34, -23, 68, 10, 5, "#e13e25");
  s.case(-137, 22, 274, 268, 40, 8, 55, blue);
  s.case(-120, 38, 240, 234, 32, 16, 8, enamel);
  s.brand(0, 69, 137);
  s.screen(0, 142, 196, 81, value, "rpm", fraction);
  s.ellipse(0, 229, 29, navy);
  s.ellipse(0, 226, 25, s.shine(198, 54, ["#ffeb90", "#f0890d"]));
  s.text("▲", 0, 226, 21);
}
