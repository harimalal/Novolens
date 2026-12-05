import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, inter, p } from "./theme";

export const Stage: React.FC<{ children: React.ReactNode; tone?: "soft" | "white" }> = ({ children, tone = "soft" }) => (
  <AbsoluteFill style={{ fontFamily: inter, color: C.ink,
    background: tone === "soft"
      ? `radial-gradient(900px 600px at 85% 0%, #E9E3FF 0%, transparent 60%), radial-gradient(700px 500px at 0% 100%, #FFF4C7 0%, transparent 55%), ${C.bg}`
      : C.bg }}>
    {children}
  </AbsoluteFill>
);

/** fenêtre d'application façon produit */
export const Window: React.FC<{ title: string; x: number; y: number; w: number; h: number; children: React.ReactNode; badge?: React.ReactNode; enter?: number }> =
({ title, x, y, w, h, children, badge, enter = 0 }) => {
  const f = useCurrentFrame();
  const k = p(f, enter, enter + 22);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#fff", borderRadius: 26,
      border: `1.5px solid ${C.line}`, boxShadow: "0 40px 90px -40px rgba(75,57,221,.45), 0 8px 24px -12px rgba(20,16,47,.12)",
      overflow: "hidden", opacity: k, translate: `0px ${(1 - k) * 40}px` }}>
      <div style={{ height: 58, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", borderBottom: `1.5px solid ${C.soft}`, background: "#FDFCFF" }}>
        {[C.violet2, "#B9AEFF", C.line2].map((c) => <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />)}
        <span style={{ marginLeft: 10, fontWeight: 800, fontSize: 19, color: C.violet, letterSpacing: -0.2 }}>{title}</span>
        <span style={{ marginLeft: "auto" }}>{badge}</span>
      </div>
      <div style={{ position: "relative", height: h - 58 }}>{children}</div>
    </div>
  );
};

export const Pop: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; from?: "up" | "left" | "scale" }> = ({ at, children, style, from = "up" }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 16, stiffness: 170, mass: 0.7 } });
  const o = interpolate(f, [at, at + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tr = from === "up" ? { translate: `0px ${(1 - s) * 26}px` } : from === "left" ? { translate: `${(1 - s) * -40}px 0px` } : { scale: 0.6 + 0.4 * s };
  return <div style={{ opacity: o, ...tr, ...style }}>{children}</div>;
};

export const Check: React.FC<{ at: number; size?: number; color?: string }> = ({ at, size = 26, color = C.green }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 12, stiffness: 200 } });
  const d = p(f, at + 4, at + 14);
  return (
    <span style={{ display: "inline-grid", placeItems: "center", width: size, height: size, borderRadius: size, background: color, scale: Math.max(0, s), flex: "none" }}>
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={24} strokeDashoffset={24 * (1 - d)} /></svg>
    </span>
  );
};

export const Avatar: React.FC<{ t: string; c?: string; size?: number }> = ({ t, c = C.violet, size = 46 }) => (
  <span style={{ width: size, height: size, borderRadius: size * 0.3, background: `linear-gradient(135deg, ${c}, ${C.violet2})`, color: "#fff", fontWeight: 800, fontSize: size * 0.36, display: "grid", placeItems: "center", flex: "none" }}>{t}</span>
);

export const Chip: React.FC<{ children: React.ReactNode; tone?: "green" | "violet" | "yellow" | "rose"; size?: number }> = ({ children, tone = "green", size = 15 }) => {
  const m = { green: [C.greenSoft, "#137A50"], violet: [C.soft, C.violet], yellow: ["#FFF4C7", "#7A5B00"], rose: [C.roseSoft, "#B0304D"] }[tone];
  return <span style={{ background: m[0], color: m[1], fontWeight: 700, fontSize: size, padding: "6px 12px", borderRadius: 99, whiteSpace: "nowrap" }}>{children}</span>;
};

/** curseur de souris animé entre des points [frame, x, y] */
export const Cursor: React.FC<{ path: [number, number, number][]; clicks?: number[] }> = ({ path, clicks = [] }) => {
  const f = useCurrentFrame();
  const fr = path.map((q) => q[0]);
  const x = interpolate(f, fr, path.map((q) => q[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
  const y = interpolate(f, fr, path.map((q) => q[2]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
  const click = clicks.some((c) => f >= c && f < c + 6);
  const ring = clicks.map((c) => p(f, c, c + 14)).find((v) => v > 0 && v < 1) ?? 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 20, pointerEvents: "none" }}>
      {ring > 0 && <span style={{ position: "absolute", left: -18, top: -18, width: 36, height: 36, borderRadius: 18, border: `3px solid ${C.violet2}`, opacity: 1 - ring, scale: 0.4 + ring }} />}
      <svg width="30" height="36" viewBox="0 0 24 28" style={{ scale: click ? 0.88 : 1, filter: "drop-shadow(0 4px 6px rgba(20,16,47,.3))" }}>
        <path d="M2 2l19 11-8.5 2L9 24z" fill={C.ink} stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

export const Toast: React.FC<{ at: number; until: number; x: number; y: number; title: string; sub: string; icon?: React.ReactNode; w?: number }> = ({ at, until, x, y, title, sub, icon, w = 430 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 14, stiffness: 160 } });
  const o = interpolate(f, [at, at + 6, until, until + 10], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: o, translate: `0px ${(1 - s) * -30}px`, background: "#fff", borderRadius: 20,
      border: `2px solid ${C.yellow}`, boxShadow: "0 26px 60px -26px rgba(20,16,47,.35)", padding: "16px 18px", display: "flex", gap: 14, alignItems: "center", zIndex: 15 }}>
      <span style={{ width: 46, height: 46, borderRadius: 14, background: C.yellow, display: "grid", placeItems: "center", flex: "none" }}>{icon ?? <Bell />}</span>
      <span><b style={{ display: "block", fontSize: 19 }}>{title}</b><span style={{ color: C.violet, fontWeight: 600, fontSize: 16 }}>{sub}</span></span>
    </div>
  );
};

export const Bell = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 16h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v3.5z" /><path d="M10 19a2 2 0 0 0 4 0" /></svg>
);
export const Doc = ({ c = C.ink }: { c?: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h6" /></svg>
);
