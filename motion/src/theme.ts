import { loadFont } from "@remotion/fonts";
import { Easing, interpolate, staticFile } from "remotion";

for (const w of [400, 500, 600, 700, 800]) loadFont({ family: "Inter", url: staticFile(`fonts/inter-${w}.woff2`), weight: String(w) });
loadFont({ family: "Newsreader", url: staticFile("fonts/news-i400.woff2"), style: "italic", weight: "400" });
loadFont({ family: "Caveat", url: staticFile("fonts/caveat-600.woff2"), weight: "600" });
export const inter = "Inter, sans-serif";
export const news = "Newsreader, serif";
export const caveat = "Caveat, cursive";

// Charte V5
export const C = {
  bg: "#FCFBFF", soft: "#F4F1FF", line: "#E4DCFF", line2: "#D9D0FF",
  ink: "#14102F", muted: "#8A83B8", body: "#4a4566",
  violet: "#4B39DD", violet2: "#7656F5", lav: "#E8E2FF",
  yellow: "#FFD84D", green: "#1F9D6B", greenSoft: "#DFF5EA", rose: "#FF8CA3", roseSoft: "#FFE8EE",
};

export const out = Easing.bezier(0.16, 1, 0.3, 1);
/** progression 0→1 entre deux frames, easing "out expo" */
export const p = (f: number, a: number, b: number, e = out) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
/** fondu de sortie commun pour boucler proprement */
export const loopOut = (f: number, total: number, len = 18) =>
  interpolate(f, [total - len, total - 2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
