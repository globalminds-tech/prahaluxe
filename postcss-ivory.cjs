/*
 * Two-colour theme: rewrites every gold, tan, cream and brown colour in the built CSS to
 * ivory (light and mid shades) or black (dark shades). Reds, greens and blues keep their
 * meaning (errors, success). Remove this plugin from postcss.config.mjs to get gold back.
 */
const IVORY = [251, 241, 226];
const BLACK = [0, 0, 0];

function warmTarget(r, g, b) {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return null; // greys, white, black
  const s = d / (1 - Math.abs(2 * l - 1));
  const [R, G, B] = [r / 255, g / 255, b / 255];
  let h = max === R ? ((G - B) / d) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  h = (h * 60 + 360) % 360;
  if (h >= 15 && h <= 65 && s >= 0.12) return l >= 0.28 ? IVORY : BLACK;
  if ((h >= 330 || h < 15) && s >= 0.25 && l < 0.3) return BLACK; // maroon
  return null;
}

const hex2 = (n) => n.toString(16).padStart(2, "0");

function convert(value) {
  return value
    .replace(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g, (all, h) => {
      if (h.length < 5) h = [...h].map((c) => c + c).join("");
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
      const to = warmTarget(r, g, b);
      return to ? `#${to.map(hex2).join("")}${h.slice(6)}` : all;
    })
    .replace(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/g, (all, r, g, b) => {
      const to = warmTarget(+r, +g, +b);
      return to ? all.replace(/\d+[\s,]+\d+[\s,]+\d+$/, to.join(", ")) : all;
    })
    // the production build writes see-through shades as oklab() or lab()
    .replace(/\b(ok)?lab\(\s*([\d.]+)(%?)\s+(-?[\d.]+)\s+(-?[\d.]+)(\s*\/\s*[\d.%]+)?\s*\)/g,
      (all, ok, l, pct, a, b, alpha = "") => {
        const chroma = Math.hypot(+a, +b);
        const hue = (Math.atan2(+b, +a) * 180) / Math.PI;
        if (chroma < (ok ? 0.02 : 5) || hue < 35 || hue > 115) return all;
        const light = (pct || !ok ? +l / 100 : +l) >= 0.4;
        return `rgb(${(light ? IVORY : BLACK).join(" ")}${alpha})`;
      })
    .replace(/oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(\s*\/\s*[\d.%]+)?\s*\)/g,
      (all, l, pct, c, h, alpha = "") => {
        if (+c < 0.02 || +h < 35 || +h > 115) return all;
        const light = (pct ? +l / 100 : +l) >= 0.4;
        return `rgb(${(light ? IVORY : BLACK).join(" ")}${alpha})`;
      });
}

const plugin = () => ({
  postcssPlugin: "ivory-theme",
  OnceExit(root) {
    // the home page design keeps its champagne gold
    if (/home-luxe\.css/.test(root.source?.input?.file ?? "")) return;
    root.walkDecls((decl) => {
      if (decl.value.includes("url(\"data:")) return;
      const next = convert(decl.value);
      if (next !== decl.value) decl.value = next;
    });
  },
});
plugin.postcss = true;
module.exports = plugin;
