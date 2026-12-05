import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, caveat, loopOut, out, p } from "../theme";
import { Check, Cursor, Pop, Stage, Window } from "../ui";

export const STEP_DUR = 270;
const crit: [string, string[], number][] = [
  ["Secteur", ["Industrie", "Services B2B"], 26],
  ["Taille", ["50 – 500 salariés"], 46],
  ["Fonction", ["DG", "DAF", "Dir. commercial"], 66],
  ["Zone", ["France"], 86],
];
const steps = [48200, 9400, 2150, 312];

export const Cadrage: React.FC = () => {
  const f = useCurrentFrame();
  const o = loopOut(f, STEP_DUR);
  const idx = Math.min(3, crit.filter((c) => f >= c[2] + 10).length - 1);
  const target = idx < 0 ? 48200 : steps[idx];
  const prev = idx <= 0 ? 48200 : steps[idx - 1];
  const at = idx < 0 ? 0 : crit[idx][2] + 10;
  const val = Math.round(interpolate(f, [at, at + 16], [prev, target], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: out }));
  const bar = Math.max(0.04, Math.log10(val) / Math.log10(48200)) ** 3;
  const validated = f >= 196;
  return (
    <Stage>
      <div style={{ opacity: o, position: "absolute", inset: 0 }}>
        <Window title="Cadrage · votre cible" x={40} y={50} w={1120} h={800}>
          <div style={{ position: "absolute", left: 36, top: 30, width: 560 }}>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: 1.5, color: C.muted, marginBottom: 16 }}>PROFIL CLIENT IDÉAL (ICP)</div>
            {crit.map(([k, vals, a]) => (
              <Pop key={k} at={a} from="left" style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 0", borderBottom: `1.5px solid ${C.soft}` }}>
                <span style={{ width: 110, fontWeight: 700, color: C.muted, fontSize: 18 }}>{k}</span>
                <span style={{ display: "flex", gap: 8, flexWrap: "wrap", flex: 1 }}>
                  {vals.map((v, i) => (
                    <span key={v} style={{ fontSize: 17, fontWeight: 700, padding: "8px 14px", borderRadius: 99, color: C.violet, background: C.soft, border: `1.5px solid ${C.line2}`, opacity: p(f, a + 4 + i * 5, a + 12 + i * 5) }}>{v}</span>
                  ))}
                </span>
                <Check at={a + 10} />
              </Pop>
            ))}
            <div style={{ marginTop: 30, fontSize: 15, fontWeight: 800, letterSpacing: 1.5, color: C.muted, opacity: p(f, 110, 124) }}>UN « RDV QUALIFIÉ », POUR VOUS</div>
            {["Besoin identifié", "Échéance connue", "Rôle dans la décision vérifié"].map((t, i) => (
              <Pop key={t} at={122 + i * 14} style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 14, fontSize: 19, fontWeight: 600 }}>
                <Check at={128 + i * 14} color={C.violet} /> {t}
              </Pop>
            ))}
          </div>

          {/* compteur de comptes */}
          <div style={{ position: "absolute", left: 640, top: 40, width: 430, height: 380, borderRadius: 24, background: `linear-gradient(160deg, ${C.violet}, ${C.violet2})`, color: "#fff", padding: 30, boxShadow: "0 30px 60px -30px rgba(75,57,221,.9)" }}>
            <div style={{ fontSize: 17, fontWeight: 700, opacity: 0.85 }}>Comptes dans votre cible</div>
            <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1.1, marginTop: 10, fontVariantNumeric: "tabular-nums" }}>{val.toLocaleString("fr-FR")}</div>
            <div style={{ height: 14, borderRadius: 7, background: "rgba(255,255,255,.2)", marginTop: 22, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${bar * 100}%`, background: C.yellow, borderRadius: 7 }} />
            </div>
            <div style={{ marginTop: 22, fontSize: 18, lineHeight: 1.4, opacity: 0.92 }}>
              {idx < 3 ? "On resserre, critère par critère." : "312 comptes. Pas un de plus. Ceux qui comptent."}
            </div>
          </div>

          {/* bouton de validation */}
          <div style={{ position: "absolute", left: 640, top: 470, width: 430 }}>
            <div style={{ height: 76, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 21, fontWeight: 800,
              background: validated ? C.green : C.ink, color: "#fff", scale: f >= 190 && f < 196 ? 0.96 : 1, opacity: p(f, 150, 166) }}>
              {validated ? <><Check at={196} color="rgba(255,255,255,.25)" /> Périmètre validé</> : "Valider le périmètre"}
            </div>
            <div style={{ marginTop: 26, fontFamily: caveat, fontSize: 40, color: C.violet, rotate: "-3deg", opacity: p(f, 204, 220), textAlign: "center" }}>
              Rien ne part sans votre accord.
            </div>
          </div>
        </Window>
        <Cursor path={[[0, 1240, 980], [150, 1240, 980], [186, 880, 560], [230, 880, 560], [260, 1240, 980]]} clicks={[190]} />
      </div>
    </Stage>
  );
};
