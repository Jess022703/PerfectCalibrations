// The same orthographic projection as the home gauge. Parts are built
// back-to-front in model space; Z is distance toward the front panel.
type Paint = string | CanvasGradient;
export const navy = "#0b2037";
export const black = "#09111c";
export const gold = "#ffbf30";
export const steel = ["#526679", "#bccdd9", "#fcffff", "#afbfd0", "#697d90", "#35485c", "#9eb1c1"];
export const rubber = ["#485762", "#283340", "#151e2b", "#0b1520"];
export const enamel = ["#fcffff", "#e2eaf1", "#afc0d1"];
export const blue = ["#439bce", "#12669e", "#0a416a", "#062d50"];

export class Studio {
  private base: DOMMatrix;
  private dx: number;
  private dy: number;

  constructor(readonly c: CanvasRenderingContext2D, readonly logo: HTMLImageElement,
              yaw: number, pitch: number, roll: number) {
    c.translate(330, 325);
    c.rotate(roll);
    c.transform(Math.cos(yaw), 0, -Math.sin(yaw) * Math.sin(pitch), Math.cos(pitch), 0, 0);
    this.base = c.getTransform();
    this.dx = Math.tan(yaw) / Math.cos(pitch);
    this.dy = Math.tan(pitch);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.lineCap = "round";
  }

  plane(z: number) {
    this.c.setTransform(this.base);
    this.c.translate(z * this.dx, z * this.dy);
  }

  gradient(x: number, y: number, w: number, h: number, colors: string[]) {
    const g = this.c.createLinearGradient(x, y, x + w, y + h);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }

  shine(y: number, height: number, colors = steel) {
    return this.gradient(0, y, 0, height, colors);
  }

  rect(x: number, y: number, w: number, h: number, r: number, fill: Paint) {
    const c = this.c;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = fill;
    c.fill();
  }

  ellipse(x: number, y: number, r: number, fill: Paint, ry = r) {
    const c = this.c;
    c.beginPath();
    c.ellipse(x, y, r, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
  }

  line(x: number, y: number, x2: number, y2: number, width: number, color: Paint) {
    const c = this.c;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x2, y2);
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }

  text(label: string, x: number, y: number, size: number, color: Paint = navy, mono = false) {
    this.c.fillStyle = color;
    this.c.font = "bold " + size + "px " + (mono ? "monospace" : "Arial, sans-serif");
    this.c.fillText(label, x, y);
  }

  // Extrude a rounded enclosure and finish the edge with a narrow bevel.
  case(x: number, y: number, w: number, h: number, r: number, z: number, depth: number,
       face: string[], side = rubber) {
    for (let d = depth; d > 0; d -= 4) {
      this.plane(z - d);
      this.rect(x, y, w, h, r, this.shine(y, h, side));
    }
    this.plane(z);
    this.rect(x, y, w, h, r, this.shine(y, h, ["#ffffffce", "#354557", black]));
    this.rect(x + 2, y + 2, w - 4, h - 4, r - 2, this.gradient(x, y, w, h, face));
  }

  brand(x: number, y: number, width: number) {
    if (!this.logo.naturalWidth) return;
    this.c.imageSmoothingQuality = "high";
    this.c.drawImage(this.logo, x - width / 2, y - width * 3 / 22, width, width * 3 / 11);
  }

  screw(x: number, y: number) {
    this.ellipse(x, y + 1, 7, black);
    this.ellipse(x, y, 6, this.shine(y - 6, 12));
    this.line(x - 3, y + 2, x + 3, y - 2, 2, navy);
    this.line(x + 2, y + 3, x - 2, y - 3, 2, navy);
  }

  screen(x: number, y: number, w: number, h: number, value: string, unit: string, fraction: number, dark = false) {
    const left = x - w / 2;
    const top = y - h / 2;
    this.rect(left - 9, top - 9, w + 18, h + 18, 15, this.shine(top, h, [black, "#5d6b75"]));
    this.rect(left - 5, top - 5, w + 10, h + 10, 12, "#050916");
    const ink = dark ? "#b8f5ff" : "#172626";
    this.rect(left, top, w, h, 9, this.shine(top, h, dark ? ["#081727", "#0d3349"] : ["#87988a", "#d2dec7", "#bdcdbb"]));
    const size = Math.min(h * 0.61, (w - 56) / (0.61 * Math.max(4, value.length)));
    this.text(value, x - 15, y - h * 0.06, size, ink, true);
    this.text(unit, x + w / 2 - 25, y - h * 0.06, Math.min(22, h / 3, 54 / unit.length), ink);
    for (let i = 0; i < 30; i++) {
      this.rect(left + 14 + i * (w - 28) / 30, top + h * 0.82, (w - 28) / 42, h * 0.075, 1,
        i < Math.round(30 * fraction) ? (dark ? gold : ink) : ink + "25");
    }
  }
}
