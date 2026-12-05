import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, caveat, loopOut, out, p } from "../theme";
import { Check, Chip, Pop, Stage, Window } from "../ui";
import { STEP_DUR } from "./Cadrage";

const kpis: [string, number, string, number][] = [
  ["RDV pris", 11, "", 20], ["RDV honorés", 10, "", 30], ["Taux honoré", 91, " %", 40], ["1er RDV", 14, " j", 50],
];
const weeks = [2, 3, 2, 3];
const obj: [string, number][] = [["« Déjà un prestataire »", 0.72], ["« Pas le moment »", 0.48], ["« Envoyez une doc »", 0.3]];

export const Revue: React.FC = () => {
  const f = useCurrentFrame();
  const o = loopOut(f, STEP_DUR);
  return (
    <Stage>
      <div style={{ opacity: o, position: "absolute", inset: 0 }}>
        <Window title="Revue hebdomadaire · mois en cours" x={40} y={50} w={1120} h={800} badge={<Chip tone="yellow" size={16}>Jeudi 9 h 30 · 30 min</Chip>}>
          <div style={{ position: "absolute", left: 32, top: 28, right: 32, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {kpis.map(([k, v, u, at]) => (
              <Pop key={k} at={at} style={{ background: C.bg, border: `1.5px solid ${C.soft}`, borderRadius: 20, padding: "18px 20px" }}>
                <div style={{ color: C.muted, fontWeight: 700, fontSize: 16 }}>{k}</div>
                <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2, color: k === "Taux honoré" ? C.green : C.ink, fontVariantNumeric: "tabular-nums" }}>
                  {Math.round(interpolate(f, [at, at + 30], [0, v], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: out }))}{u}
                </div>
              </Pop>
            ))}
          </div>
          {/* barres RDV honorés / semaine */}
          <div style={{ position: "absolute", left: 32, top: 210, width: 560, height: 420, background: C.bg, border: `1.5px solid ${C.soft}`, borderRadius: 20, padding: 22 }}>
            <div style={{ fontWeight: 800, fontSize: 18 }}>RDV honorés par semaine</div>
            <div style={{ position: "absolute", left: 30, right: 30, bottom: 56, height: 280, display: "flex", alignItems: "flex-end", gap: 40 }}>
              {weeks.map((w, i) => (
                <div key={i} style={{ flex: 1, height: `${(w / 3.4) * 100 * p(f, 70 + i * 8, 100 + i * 8)}%`, borderRadius: "12px 12px 4px 4px", background: i === weeks.length - 1 ? `linear-gradient(180deg, ${C.yellow}, #FFC21A)` : `linear-gradient(180deg, ${C.violet2}, ${C.violet})` }} />
              ))}
            </div>
            <div style={{ position: "absolute", left: 30, right: 30, bottom: 22, display: "flex", gap: 40 }}>
              {weeks.map((_, i) => <span key={i} style={{ flex: 1, textAlign: "center", fontSize: 14, fontWeight: 700, color: C.muted }}>S{i + 1}</span>)}
            </div>
          </div>
          {/* objections + ajustements */}
          <div style={{ position: "absolute", left: 620, top: 210, width: 468, height: 420, background: C.bg, border: `1.5px solid ${C.soft}`, borderRadius: 20, padding: 22 }}>
            <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 14 }}>Objections rencontrées</div>
            {obj.map(([t, v], i) => (
              <div key={t} style={{ marginBottom: 16, opacity: p(f, 110 + i * 10, 122 + i * 10) }}>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>{t}</div>
                <div style={{ height: 10, borderRadius: 5, background: C.lav }}><div style={{ height: "100%", borderRadius: 5, width: `${v * 100 * p(f, 116 + i * 10, 140 + i * 10)}%`, background: C.violet2 }} /></div>
              </div>
            ))}
            <div style={{ fontWeight: 800, fontSize: 18, margin: "22px 0 10px", opacity: p(f, 150, 162) }}>Ce qu'on ajuste</div>
            {["Nouvel angle pour la logistique", "Relance J+3 au lieu de J+5"].map((t, i) => (
              <Pop key={t} at={160 + i * 12} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 16, fontWeight: 600, marginBottom: 10 }}>
                <Check at={164 + i * 12} size={22} color={C.violet} /> {t}
              </Pop>
            ))}
          </div>
          <div style={{ position: "absolute", left: 40, bottom: 34, fontFamily: caveat, fontSize: 40, color: C.violet, rotate: "-2deg", opacity: p(f, 196, 214) }}>
            Vous gardez la main sur la stratégie. On exécute.
          </div>
          <div style={{ position: "absolute", right: 34, bottom: 30, fontSize: 14, color: C.muted, fontWeight: 600 }}>Exemple illustratif</div>
        </Window>
      </div>
    </Stage>
  );
};
