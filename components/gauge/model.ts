// Orthographic model. The rim, dial, hand and glass sit on separate planes
// along the case axis. All dimensions are in the same 660 x 650 design space.
type Context = CanvasRenderingContext2D;
type Finish = string | CanvasGradient;
const turn = 2 * Math.PI;
const degree = Math.PI / 180;
const sweep = 270 * degree;
const ink = "#0b213a";

function stops(gradient: CanvasGradient, colors: string[]) {
  colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
  return gradient;
}

function disc(ctx: Context, radius: number, fill: Finish) {
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, turn);
  ctx.fillStyle = fill;
  ctx.fill();
}

// Alternating light panels and dark flags reflected in the polished steel.
function steel(ctx: Context, angle: number) {
  return stops(ctx.createConicGradient(angle, 0, 0), [
    "#344355", "#9fb4c9", "#fff", "#a5b6c8", "#354357", "#101e2e",
    "#536479", "#d7e4f3", "#fff", "#718599", "#1a2a3f", "#506174",
    "#e1eeff", "#fff", "#a1afbd", "#495c70", "#172737", "#344355",
  ]);
}

function connection(ctx: Context) {
  ctx.save();
  const brass = stops(ctx.createLinearGradient(-38, 0, 38, 0), [
    "#683612", "#bd7d2b", "#ffd980", "#fff0b3", "#e9b854", "#ae7023", "#63390d", "#a66a1c", "#ffda74",
  ]);
  ctx.fillStyle = brass;
  ctx.fillRect(-37, 205, 74, 144);
  // Thread crests and hexagonal wrench flats.
  for (let y = 309; y <= 348; y += 4) {
    ctx.save();
    ctx.translate(0, y);
    ctx.transform(1, -0.035, 0, 1, 0, 0);
    ctx.fillStyle = brass;
    ctx.fillRect(-39, -1, 78, 4);
    ctx.fillStyle = "#391701bf";
    ctx.fillRect(-39, -1, 78, 1.6);
    ctx.fillStyle = "#fff1b28c";
    ctx.fillRect(-39, 1, 78, 1);
    ctx.restore();
  }
  ctx.fillStyle = brass;
  ctx.beginPath();
  ctx.roundRect(-49, 253, 98, 60, 8);
  ctx.fill();
  ctx.fillStyle = stops(ctx.createLinearGradient(-47, 0, 49, 0), [
    "#81501a", "#ba7a24", "#ffe399", "#ffd577", "#d2993e", "#73410e", "#462607", "#c58731",
  ]);
  ctx.fillRect(-49, 260, 98, 45);
  ctx.fillStyle = "#fff5ba66";
  ctx.fillRect(-35, 260, 50, 45);
  ctx.fillStyle = "#fff6c7";
  ctx.fillRect(-35, 260, 1.3, 45);
  ctx.fillRect(15, 260, 1, 45);
  ctx.fillStyle = "#472709";
  ctx.fillRect(-49, 305, 98, 1.5);
  ctx.fillRect(-38, 252, 76, 1.5);
  ctx.fillStyle = stops(ctx.createLinearGradient(0, 224, 0, 269), ["#271403", "#48230488", "#48230400"]);
  ctx.fillRect(-37, 218, 74, 36);
  ctx.restore();
}

function dial(ctx: Context, logo: HTMLImageElement) {
  disc(ctx, 208, stops(ctx.createLinearGradient(-80, -170, 90, 208), ["#fff", "#f6f9fc", "#dfe7ef"]));
  const shade = ctx.createRadialGradient(-4, 6, 171, -4, 6, 217);
  shade.addColorStop(0, "#08253f00");
  shade.addColorStop(0.58, "#08253f0c");
  shade.addColorStop(1, "#0518308f");
  disc(ctx, 208, shade);
  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 29px Arial, sans-serif";
  for (let i = 0; i <= 100; i++) {
    const angle = (i / 100 - 0.5) * sweep;
    const major = i % 10 === 0;
    const length = major ? 25 : i % 5 === 0 ? 17 : 10;
    const width = major ? 4.4 : i % 5 === 0 ? 2.8 : 1.7;
    ctx.save();
    ctx.rotate(angle);
    ctx.fillRect(-width / 2, -192, width, length);
    ctx.restore();
    if (major) ctx.fillText(String(i / 10), Math.sin(angle) * 144, -Math.cos(angle) * 144 + 1);
  }
  // Print the full mark inside the unused 90° sector below the pivot.
  if (logo.naturalWidth) {
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(logo, -77, 78, 154, 42);
  }
  for (const x of [-1, 1]) {
    ctx.save();
    ctx.translate(x * 95, 139);
    ctx.rotate(x * 0.68);
    disc(ctx, 8, "#ffffff");
    disc(ctx, 7, "#26354b");
    disc(ctx, 6, steel(ctx, 1));
    ctx.fillStyle = "#1c3144";
    ctx.fillRect(-5, -1, 10, 2);
    ctx.restore();
  }
}

function hand(ctx: Context, pressure: number) {
  ctx.save();
  ctx.rotate((pressure / 10 - 0.5) * sweep);
  // One bevel catches the light along the entire tapered pointer.
  ctx.beginPath();
  ctx.moveTo(0, -185);
  ctx.lineTo(8, 18);
  ctx.lineTo(13, 51);
  ctx.quadraticCurveTo(0, 56, -13, 51);
  ctx.lineTo(-8, 18);
  ctx.closePath();
  ctx.fillStyle = "#e08b03";
  ctx.strokeStyle = "#8b4a03";
  ctx.lineWidth = 1.8;
  ctx.shadowColor = "#00132988";
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 7;
  ctx.shadowBlur = 5;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.stroke();
  ctx.clip();
  ctx.fillStyle = stops(ctx.createLinearGradient(0, -180, 0, 50), ["#f39e0b", "#ffd252", "#fff0a2", "#ffc646"]);
  ctx.fillRect(-13, -185, 13, 240);
  ctx.restore();
  disc(ctx, 23, "#09192a");
  disc(ctx, 21, steel(ctx, -0.5));
  disc(ctx, 18, ink);
  disc(ctx, 12, "#06111f");
  disc(ctx, 11, steel(ctx, 1.3));
  disc(ctx, 8.5, steel(ctx, -0.5));
}

export function drawGauge(ctx: Context, logo: HTMLImageElement, pressure: number, yaw: number, pitch: number) {
  ctx.save();
  ctx.translate(330, 282);
  ctx.rotate(6 * degree);
  const y = yaw * degree;
  const p = pitch * degree;
  // Project the local X and Y axes and express depth in that basis.
  ctx.transform(Math.cos(y), 0, -Math.sin(y) * Math.sin(p), Math.cos(p), 0, 0);
  const dx = Math.tan(y) / Math.cos(p);
  const dy = Math.tan(p);
  const base = ctx.getTransform();
  function plane(z: number) {
    ctx.setTransform(base);
    ctx.translate(dx * z, dy * z);
  }

  plane(-22);
  connection(ctx);
  const light = steel(ctx, -0.35 + y);
  const dark = steel(ctx, 1.5 + y);
  const wall = stops(ctx.createLinearGradient(0, -237, 0, 237), [
    "#fff", "#75889e", "#283e53", "#8599ac", "#f5faff", "#afbdcc", "#62788d",
    "#324253", "#142338", "#091524", "#1d3044", "#364d60", "#a2bacb", "#213449",
  ]);

  // Extrude each cylindrical section between its two tangent lines.
  function cylinder(radius: number, back: number, front: number, finish: Finish) {
    plane(back);
    disc(ctx, radius, finish);
    const a = Math.atan2(dy, dx);
    const h = Math.sin(a) * radius;
    const v = -Math.cos(a) * radius;
    const w = dx * (front - back);
    const t = dy * (front - back);
    ctx.beginPath();
    ctx.moveTo(h, v);
    ctx.lineTo(h + w, v + t);
    ctx.lineTo(-h + w, -v + t);
    ctx.lineTo(-h, -v);
    ctx.fill();
  }
  cylinder(230, -86, -77, ink);
  cylinder(233, -78, -68, dark);
  cylinder(232, -69, 22, wall);
  cylinder(233, 17, 21, ink);
  cylinder(240, 21, 43, wall);
  plane(43);
  disc(ctx, 240, ink);
  disc(ctx, 238.5, light);
  plane(48);
  disc(ctx, 235, dark);
  disc(ctx, 233, light);
  disc(ctx, 225, dark);
  disc(ctx, 223.5, "#213143");
  disc(ctx, 218, light);
  disc(ctx, 212, ink);
  ctx.beginPath();
  ctx.arc(0, 0, 211, 0, turn);
  ctx.clip();
  plane(32);
  dial(ctx, logo);
  ctx.beginPath();
  ctx.roundRect(-65, 132, 130, 48, 7);
  ctx.fillStyle = "#10263b";
  ctx.strokeStyle = "#a8b6c2";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 34px monospace";
  const value = pressure.toFixed(1);
  ctx.fillText(value, value === "10.0" ? -21 : -17, 157);
  ctx.fillStyle = "#f0c866";
  ctx.font = "bold 20px Arial, sans-serif";
  ctx.fillText("bar", 42, 160);
  plane(38);
  const inverse = ctx.getTransform().inverse();
  hand(ctx, pressure);
  plane(46);
  const glass = ctx.createLinearGradient(-70, -190, 80, 160);
  glass.addColorStop(0, "#fff6");
  glass.addColorStop(0.42 + y / 4, "#ffffff12");
  glass.addColorStop(0.425 + y / 4, "#ffffff00");
  glass.addColorStop(1, "#ffffff0a");
  disc(ctx, 211, glass);
  ctx.restore();
  return inverse;
}

export function pressureAt(point: DOMPoint) {
  const angle = Math.atan2(point.x, -point.y);
  return Math.max(0, Math.min(10, Math.round((angle / sweep + 0.5) * 100) / 10));
}
