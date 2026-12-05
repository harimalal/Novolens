import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, loopOut, out, p } from "../theme";
import { Avatar, Check, Chip, Doc, Pop, Stage, Toast, Window } from "../ui";
import { STEP_DUR } from "./Cadrage";

const cols = ["Contactés", "En échange", "Qualifiés"];
const colX = [36, 400, 764];
// [initiales, fonction, entreprise, étape finale (0..2), rejet?, frame départ]
const leads: [string, string, string, number, string | null, number][] = [
  ["CM", "Claire M.", "DG · Industrie", 2, null, 20],
  ["PL", "Paul L.", "DAF · Négoce", 1, "Pas de budget", 30],
  ["SB", "Sarah B.", "DSI · Assurance", 2, null, 40],
  ["TR", "Thomas R.", "Dir. commercial · BTP", 1, "Pas décideur", 50],
  ["NK", "Nadia K.", "DG · Logistique", 0, null, 60],
];

export const Prospection: React.FC = () => {
  const f = useCurrentFrame();
  const o = loopOut(f, STEP_DUR);
  return (
    <Stage>
      <div style={{ opacity: o, position: "absolute", inset: 0 }}>
        <Window title="Prospection · qualification" x={40} y={50} w={1120} h={560}
          badge={<Chip tone="violet" size={16}>On contacte, on relance, on qualifie</Chip>}>
          {cols.map((c, i) => (
            <div key={c} style={{ position: "absolute", left: colX[i], top: 22, width: 330, height: 460, borderRadius: 20, background: i === 2 ? "#F1FBF6" : C.bg, border: `1.5px solid ${i === 2 ? "#BFE8D3" : C.soft}` }}>
              <div style={{ padding: "16px 18px", fontWeight: 800, fontSize: 18, color: i === 2 ? C.green : C.muted, display: "flex", justifyContent: "space-between" }}>
                {c}
              </div>
            </div>
          ))}
          {[0, 1, 2].map((g) => (
            <div key={g} style={{ position: "absolute", left: colX[0] + 14, top: 196 + g * 84, width: 302, height: 70, borderRadius: 16, border: `1.5px dashed ${C.line}`, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", color: C.muted, fontSize: 14, fontWeight: 600, opacity: p(f, 70 + g * 12, 84 + g * 12) }}>
              <span style={{ width: 42, height: 42, borderRadius: 13, background: C.soft }} /> Relance J+{3 + g * 2} programmée
            </div>
          ))}
          {leads.map(([ini, n, r, end, rej, at], k) => {
            const m1 = at + 50, m2 = at + 100;
            const step = interpolate(f, [m1, m1 + 18, m2, m2 + 18], [0, Math.min(1, end), Math.min(1, end), end], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: out });
            const x = interpolate(step, [0, 1, 2], colX) + 14;
            const slotY = 80 + (end === 2 ? (k === 0 ? 0 : 1) : end === 1 ? (k === 1 ? 0 : 1) : 0) * 104;
            const y0 = end === 0 ? 80 : 80 + k * 76;
            const y = interpolate(step, [0, Math.max(end, 0.001)], [y0, slotY], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const rejected = rej && f > m2 + 6;
            return (
              <Pop key={k} at={at} style={{ position: "absolute", left: x, top: y, width: 302, zIndex: 3 }}>
                <div style={{ background: "#fff", borderRadius: 16, padding: "12px 14px", display: "flex", gap: 12, alignItems: "center", border: `1.5px solid ${end === 2 && step > 1.9 ? "#9EDBBE" : C.line}`, boxShadow: "0 12px 24px -16px rgba(20,16,47,.45)", opacity: rejected ? 0.55 : 1 }}>
                  <Avatar t={ini} size={42} c={end === 2 && step > 1.9 ? C.green : C.violet} />
                  <span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 17 }}>{n}</b><span style={{ color: C.muted, fontSize: 14, fontWeight: 600, whiteSpace: "nowrap" }}>{r}</span>
                    {rejected ? <span style={{ display: "block", marginTop: 6 }}><Chip tone="rose" size={13}>Écarté · {rej}</Chip></span> : null}</span>
                  {end === 2 && step > 1.9 ? <Check at={m2 + 14} /> : null}
                </div>
              </Pop>
            );
          })}
        </Window>

        <Pop at={190} from="up" style={{ position: "absolute", left: 300, top: 560, width: 600 }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: 24, border: `2px solid ${C.green}`, boxShadow: "0 40px 80px -30px rgba(20,16,47,.45)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Avatar t="CM" size={52} c={C.green} />
              <div><b style={{ fontSize: 21 }}>Claire M. · Directrice générale</b><div style={{ color: C.muted, fontSize: 16, fontWeight: 600 }}>Industrie · RDV jeudi 10 h, dans votre agenda</div></div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
              {["Besoin identifié", "Échéance : T1", "Décideuse finale"].map((t, i) => (
                <span key={t} style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 700, fontSize: 16, padding: "8px 12px", borderRadius: 12, background: C.greenSoft, color: "#137A50", opacity: p(f, 200 + i * 9, 208 + i * 9) }}>
                  <Check at={202 + i * 9} size={20} /> {t}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 14, color: C.violet, fontWeight: 700, fontSize: 15, opacity: p(f, 232, 244) }}><Doc c={C.violet} /> Compte-rendu de qualification envoyé sous 24 h</div>
          </div>
        </Pop>
        <Toast at={150} until={230} x={720} y={20} w={440} title="2 contacts écartés" sub="Ils ne passent pas vos critères" />
      </div>
    </Stage>
  );
};
