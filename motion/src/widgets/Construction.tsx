import React from "react";
import { useCurrentFrame } from "remotion";
import { C, caveat, loopOut, p } from "../theme";
import { Check, Cursor, Pop, Stage, Window } from "../ui";
import { STEP_DUR } from "./Cadrage";

const lanes = [
  { n: "Téléphone", c: C.violet, steps: [[0, "Appel"], [4, "Rappel"], [9, "Appel"]] },
  { n: "LinkedIn", c: "#0A66C2", steps: [[1, "Invitation"], [5, "Message"], [11, "Relance"]] },
  { n: "E-mail", c: C.violet2, steps: [[2, "Premier mail"], [7, "Suite"], [12, "Dernier mot"]] },
] as const;
const msg = "Bonjour Claire, vous recrutez trois techniciens de maintenance ce trimestre. La disponibilité de vos lignes est-elle un sujet en ce moment ? Si oui, vingt minutes jeudi pour en parler ?";

export const Construction: React.FC = () => {
  const f = useCurrentFrame();
  const o = loopOut(f, STEP_DUR);
  const typed = Math.floor(msg.length * p(f, 96, 176, (t) => t));
  const ok = f >= 200;
  const x0 = 170, dx = 54;
  return (
    <Stage>
      <div style={{ opacity: o, position: "absolute", inset: 0 }}>
        <Window title="Séquence · 3 canaux · 2 semaines" x={40} y={50} w={1120} h={430}>
          {Array.from({ length: 14 }).map((_, d) => (
            <div key={d} style={{ position: "absolute", left: x0 + d * dx, top: 18, width: dx, textAlign: "center", fontSize: 13, fontWeight: 700, color: C.muted }}>J{d + 1}</div>
          ))}
          {lanes.map((l, i) => (
            <div key={l.n}>
              <div style={{ position: "absolute", left: 26, top: 62 + i * 112, width: 130, fontSize: 18, fontWeight: 800, color: l.c, opacity: p(f, 6 + i * 6, 18 + i * 6) }}>{l.n}</div>
              <div style={{ position: "absolute", left: x0, top: 92 + i * 112, width: 14 * dx, height: 2, background: C.soft }} />
              {l.steps.map(([d, t], k) => (
                <Pop key={k} at={20 + i * 10 + k * 14} from="scale" style={{ position: "absolute", left: x0 + d * dx - 4, top: 66 + i * 112 }}>
                  <div style={{ background: "#fff", border: `2px solid ${l.c}`, color: l.c, borderRadius: 14, padding: "10px 14px", fontSize: 15, fontWeight: 800, whiteSpace: "nowrap", boxShadow: "0 10px 20px -12px rgba(20,16,47,.4)" }}>{t}</div>
                </Pop>
              ))}
            </div>
          ))}
        </Window>

        <Window title="Message · LinkedIn J5" x={40} y={510} w={700} h={350} enter={84}>
          <div style={{ padding: "22px 28px", fontSize: 20, lineHeight: 1.55, color: C.ink, minHeight: 160 }}>
            {msg.slice(0, typed)}<span style={{ opacity: f % 20 < 10 && typed < msg.length ? 1 : 0, color: C.violet }}>|</span>
          </div>
          <div style={{ position: "absolute", left: 28, bottom: 24, display: "flex", gap: 12 }}>
            <div style={{ padding: "14px 22px", borderRadius: 14, fontSize: 18, fontWeight: 800, background: ok ? C.green : C.violet, color: "#fff", display: "flex", gap: 10, alignItems: "center", scale: f >= 194 && f < 200 ? 0.95 : 1 }}>
              {ok ? <><Check at={200} color="rgba(255,255,255,.25)" size={24} /> Validé par vous</> : "Valider avant envoi"}
            </div>
          </div>
        </Window>

        <Pop at={140} style={{ position: "absolute", left: 780, top: 520, width: 380 }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: 24, border: `1.5px solid ${C.line}`, boxShadow: "0 30px 60px -30px rgba(20,16,47,.35)" }}>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: 1.5, color: C.muted, marginBottom: 12 }}>SCRIPT D'OBJECTIONS</div>
            {["« On a déjà un prestataire »", "« Pas le moment »", "« Envoyez-moi une doc »"].map((t, i) => (
              <div key={t} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 0", fontSize: 18, fontWeight: 600, opacity: p(f, 150 + i * 10, 160 + i * 10) }}>
                <Check at={154 + i * 10} size={22} color={C.violet2} /> {t}
              </div>
            ))}
          </div>
          <div style={{ fontFamily: caveat, fontSize: 36, color: C.violet, rotate: "-3deg", marginTop: 18, opacity: p(f, 208, 224) }}>Vous validez chaque mot.</div>
        </Pop>
        <Cursor path={[[0, 1240, 990], [176, 1240, 990], [192, 200, 820], [240, 200, 820], [266, 1240, 990]]} clicks={[194]} />
      </div>
    </Stage>
  );
};
