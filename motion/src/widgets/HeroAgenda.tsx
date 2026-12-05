import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, caveat, loopOut, p } from "../theme";
import { Avatar, Check, Chip, Doc, Pop, Stage, Toast, Window } from "../ui";

export const HERO_DUR = 360;
const days = ["Lun", "Mar", "Mer", "Jeu", "Ven"];
const hours = ["9 h", "11 h", "14 h", "16 h"];
// [jour, heure, initiales, fonction, secteur, frame]
const rdv: [number, number, string, string, string, number][] = [
  [0, 0, "DG", "Directeur général", "Industrie", 30],
  [2, 1, "DAF", "Directrice financière", "Distribution", 58],
  [1, 2, "DSI", "DSI", "Éditeur logiciel", 86],
  [3, 0, "DC", "Dir. commercial", "Services B2B", 114],
  [4, 2, "DG", "Dirigeante", "BTP", 142],
  [0, 3, "DO", "Dir. des opérations", "Logistique", 170],
  [2, 3, "DA", "Directeur achats", "Agroalimentaire", 198],
  [4, 0, "CEO", "CEO", "SaaS B2B", 226],
];

export const HeroAgenda: React.FC = () => {
  const f = useCurrentFrame();
  const o = loopOut(f, HERO_DUR);
  const count = rdv.filter((r) => f >= r[5] + 6).length;
  const gx = 40, gy = 76, cw = 146, ch = 128, gap = 10;
  return (
    <Stage>
      <div style={{ opacity: o, position: "absolute", inset: 0 }}>
        <Window title="Mon agenda · semaine 49" x={36} y={70} w={830} h={760}
          badge={<Chip tone="violet" size={16}>{count} RDV qualifiés</Chip>}>
          {days.map((d, i) => (
            <div key={d} style={{ position: "absolute", left: gx + i * (cw + gap), top: 22, width: cw, textAlign: "center", fontSize: 15, fontWeight: 800, letterSpacing: 1.5, color: C.muted, textTransform: "uppercase" }}>{d}</div>
          ))}
          {hours.map((h, j) => (
            <div key={h} style={{ position: "absolute", left: 2, top: gy + j * (ch + gap) + 8, width: 34, fontSize: 13, fontWeight: 700, color: C.muted, textAlign: "right" }}>{h}</div>
          ))}
          {days.map((_, i) => hours.map((_, j) => (
            <div key={`${i}${j}`} style={{ position: "absolute", left: gx + i * (cw + gap), top: gy + j * (ch + gap), width: cw, height: ch, borderRadius: 16, border: `2px dashed ${C.line}`, background: C.bg }} />
          )))}
          {rdv.map(([d, h, ini, role, sec, at], k) => (
            <Pop key={k} at={at} from="scale" style={{ position: "absolute", left: gx + d * (cw + gap), top: gy + h * (ch + gap), width: cw, height: ch }}>
              <div style={{ height: "100%", borderRadius: 16, padding: 12, background: `linear-gradient(150deg, ${C.violet} 0%, ${C.violet2} 100%)`, color: "#fff", boxShadow: "0 14px 28px -14px rgba(75,57,221,.8)", display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 10, background: "rgba(255,255,255,.18)", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>{ini}</span>
                  <Check at={at + 10} size={22} />
                </div>
                <b style={{ fontSize: 15, lineHeight: 1.15 }}>{role}</b>
                <span style={{ fontSize: 13, opacity: 0.85 }}>{sec}</span>
              </div>
            </Pop>
          ))}
        </Window>

        {/* compte-rendu flottant */}
        <Pop at={250} from="left" style={{ position: "absolute", left: 640, top: 420, width: 520 }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: 24, border: `1.5px solid ${C.line}`, boxShadow: "0 40px 80px -30px rgba(20,16,47,.4)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
              <Avatar t="DA" size={52} />
              <div><b style={{ fontSize: 21 }}>Directeur achats</b><div style={{ color: C.muted, fontSize: 16, fontWeight: 600 }}>Agroalimentaire · mercredi 16 h</div></div>
              <span style={{ marginLeft: "auto" }}><Chip>Qualifié</Chip></span>
            </div>
            {[["Besoin identifié", "Fiabiliser ses approvisionnements"], ["Échéance", "Décision avant fin T1"], ["Rôle dans la décision", "Décideur final"]].map(([k, v], i) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderTop: `1.5px solid ${C.soft}`, opacity: p(f, 262 + i * 12, 272 + i * 12) }}>
                <Check at={266 + i * 12} size={24} />
                <span style={{ color: C.muted, fontWeight: 600, fontSize: 16, width: 190 }}>{k}</span>
                <b style={{ fontSize: 16 }}>{v}</b>
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, color: C.violet, fontWeight: 700, fontSize: 15 }}><Doc c={C.violet} /> Compte-rendu partagé 18 h après la prise de RDV</div>
          </div>
        </Pop>

        <Toast at={64} until={150} x={700} y={130} title="Nouveau RDV qualifié" sub="Directrice financière · Distribution" />
        <Toast at={168} until={240} x={700} y={130} title="RDV confirmé la veille" sub="Relance faite · présence assurée" />

        <div style={{ position: "absolute", left: 900, top: 300, fontFamily: caveat, fontSize: 38, color: C.violet, rotate: "-4deg", opacity: interpolate(f, [120, 140, 230, 245], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Vos vrais décideurs,<br />dans votre agenda.
        </div>
        <div style={{ position: "absolute", right: 34, bottom: 22, fontSize: 14, color: C.muted, fontWeight: 600 }}>Exemple illustratif</div>
      </div>
    </Stage>
  );
};
