import { black, blue, enamel, gold, navy, rubber, steel, Studio } from "./studio";

const yellow = ["#fff099", "#ffcc35", "#f7aa08", "#cb7102"];

// Flexible test leads, insulated grips, strain relief and exposed probe tips.
function probe(s: Studio, side: number, red: boolean) {
  const c = s.c;
  const colors = red ? ["#ff9271", "#ed3d23", "#a31216", "#580917"] : rubber;
  const x = side * 235;
  const y = red ? -102 : -51;
  c.save();
  c.beginPath();
  c.moveTo(side * 70, 189);
  c.bezierCurveTo(side * 86, 340, x + side * 50, 324, x, y + 232);
  for (const [i, color] of [colors[3], colors[1], colors[0]].entries()) {
    c.strokeStyle = color;
    c.lineWidth = [13, 9, 2][i];
    c.stroke();
  }
  c.translate(x, y + 232);
  c.rotate(side * 0.12);
  c.translate(0, -232);
  s.rect(-4, -119, 8, 120, 4, s.gradient(-4, 0, 8, 0, steel));
  s.rect(-11, -67, 22, 108, 8, s.gradient(-11, 0, 22, 0, colors));
  s.rect(-13, 148, 26, 87, 9, s.gradient(-13, 0, 26, 0, colors));
  s.rect(-22, 0, 44, 182, 18, s.gradient(-22, 0, 44, 0, colors));
  s.rect(-34, 0, 68, 14, 6, s.shine(0, 14, colors));
  for (let i = 0; i < 8; i++) {
    s.rect(-22, 82 + i * 10, 44, 5, 2, "#140e193b");
    s.rect(-13, 182 + i * 6, 26, 3, 1, "#140e1980");
  }
  c.restore();
}

export function multimeter(s: Studio, value: string, fraction: number) {
  s.case(-163, -273, 326, 502, 45, 8, 78, yellow, ["#c89113", "#ffcb47", "#c98809", "#693a06"]);
  s.case(-145, -256, 290, 467, 32, 15, 8, rubber);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i++) s.rect(side * 154 - 5, -85 + i * 21, 10, 10, 4, "#a5620e");
    s.screw(side * 119, -232);
  }
  s.rect(-89, -246, 178, 43, 6, "#f4f8fb");
  s.brand(0, -224, 139);
  s.screen(0, -136, 236, 102, value, "V", fraction);
  s.text("DC", -99, -171, 13, "#283e3e");
  // The selector stays on DC voltage as the test signal changes.
  for (const [i, label] of ["mV", "V⎓", "V~", "Ω", "Hz", "mA", "A"].entries()) {
    const angle = (i - 3) * 0.61;
    s.text(label, 105 * Math.sin(angle), 48 - 99 * Math.cos(angle), 18, i === 1 ? gold : "#f0f5f7");
  }
  s.ellipse(0, 49, 83, black);
  s.ellipse(0, 46, 79, s.shine(-35, 160, rubber));
  s.plane(30);
  s.ellipse(0, 46, 74, s.shine(-28, 148, ["#687782", "#34404d", "#0a101d"]));
  s.ellipse(0, 46, 68, "#151e28");
  s.c.save();
  s.c.translate(0, 46);
  s.c.rotate(-1.22);
  s.rect(-25, -65, 50, 130, 16, s.gradient(-25, 0, 50, 0, rubber));
  s.rect(-4, -61, 8, 36, 3, gold);
  for (let i = 0; i < 6; i++) s.rect(-17, i * 7, 34, 3, 1, "#070e18");
  s.c.restore();
  s.plane(16);
  for (const side of [-1, 1]) {
    const red = side === 1;
    const x = side * 70;
    s.text(red ? "V Ω" : "COM", x, 137, 16, "#fff");
    s.ellipse(x, 179, 28, red ? "#f04124" : "#7e8a92");
    s.ellipse(x, 179, 22, black);
    probe(s, side, red);
    s.ellipse(x, 179, 16, s.shine(163, 32, red ? ["#ff7653", "#a40e0c"] : rubber));
  }
}

export function thermometer(s: Studio, value: string, fraction: number) {
  s.plane(-24);
  s.rect(-14, 61, 28, 251, 14, s.gradient(-14, 0, 28, 0, steel));
  s.rect(-37, 54, 74, 68, 9, s.gradient(-37, 0, 74, 0, steel));
  for (let i = 0; i < 6; i++) s.rect(-30, 119 + i * 5, 60, 6, 2, s.shine(119 + i * 5, 6));
  for (let z = -75; z <= 15; z += 4) {
    s.plane(z);
    s.ellipse(0, -98, 176, s.shine(-274, 352));
  }
  s.ellipse(0, -98, 172, navy);
  s.ellipse(0, -98, 162, s.shine(-260, 324, enamel));
  s.ellipse(0, -98, 152, s.shine(-250, 304, ["#20384c", "#071323"]));
  for (let i = 0; i <= 56; i++) {
    const angle = (i / 56 - 0.5) * 3.6;
    const x = Math.sin(angle), y = -Math.cos(angle);
    const r = i % 4 === 0 ? 115 : 123;
    s.line(x * r, -94 + y * r, x * 137, -94 + y * 137, 5,
      i <= fraction * 56 ? (i < 26 ? "#79ddff" : "#ffba37") : "#42576b");
  }
  s.screen(0, -94, 207, 88, value, "°C", fraction, true);
  s.rect(-73, -31, 146, 39, 9, "#fff");
  s.brand(0, -11, 123);
  s.screw(-105, -12);
  s.screw(105, -12);
}

function powerKey(s: Studio, y: number) {
  s.ellipse(0, y + 3, 30, black);
  s.ellipse(0, y, 28, s.shine(y - 28, 56, ["#5e7487", "#172639"]));
  s.c.beginPath();
  s.c.arc(0, y, 12, -1, Math.PI + 1);
  s.c.strokeStyle = "#fff";
  s.c.lineWidth = 3;
  s.c.stroke();
  s.line(0, y - 14, 0, y - 3, 3, "#fff");
}

export function hygrometer(s: Studio, value: string, fraction: number) {
  s.plane(-22);
  s.rect(-45, -297, 90, 233, 24, s.gradient(-45, 0, 90, 0, rubber));
  for (let i = 0; i < 10; i++) s.rect(-38, -275 + i * 11, 76, 7, 3, black);
  s.rect(-54, -149, 108, 32, 8, s.gradient(-54, 0, 108, 0, steel));
  s.case(-153, -128, 306, 410, 66, 12, 78, blue);
  s.case(-131, -111, 262, 375, 54, 17, 5, enamel);
  s.brand(0, -74, 150);
  s.ellipse(0, 68, 119, s.shine(-50, 236));
  s.ellipse(0, 68, 114, navy);
  for (let i = 0; i < 50; i++) {
    const angle = (i / 49 - 0.5) * 4.6;
    const x = Math.sin(angle), y = -Math.cos(angle);
    s.line(x * 92, 68 + y * 92, x * 102, 68 + y * 102, 5, i < Math.round(fraction * 50) ? "#60dfff" : "#304f69");
  }
  s.text(value, 0, 65, 52, "#f1fbff", true);
  s.text("% RH", 0, 111, 24, "#87daff");
  powerKey(s, 219);
}

export function gasMeter(s: Studio, value: string, fraction: number) {
  s.case(-189, -224, 378, 448, 58, 0, 96, rubber);
  s.case(-177, -212, 354, 424, 51, 9, 9, ["#ffdb77", "#ed9818", "#ce6915"]);
  s.case(-160, -195, 320, 390, 40, 15, 6, rubber);
  for (const x of [-135, 135]) {
    for (const y of [-161, 161]) s.screw(x, y);
    for (let i = 0; i < 7; i++) s.rect(x - 14, 57 + i * 11, 28, 6, 3, black);
  }
  s.rect(-89, -177, 178, 47, 6, "#fff");
  s.brand(0, -154, 145);
  s.screen(0, -54, 259, 103, value, "ppm", fraction, true);
  s.text("CO₂", 0, 38, 33, "#fff");
  s.plane(25);
  s.rect(-99, 76, 198, 90, 20, s.shine(76, 90));
  s.rect(-95, 80, 190, 82, 17, "#455463");
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 16; j++) s.ellipse(-84 + 11 * j + (i % 2) * 5, 91 + i * 10, 4, black);
  }
}
