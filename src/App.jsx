import { useState, useCallback } from "react";

const f = (n) => `$${new Intl.NumberFormat("es-CO", { minimumFractionDigits: 0 }).format(n)}`;

const TIERS = [
  { min: 0, max: 700000, estudio: 40000 },
  { min: 701000, max: 1200000, estudio: 60000 },
  { min: 1201000, max: Infinity, estudio: 80000 },
];

const getEstudio = (c) => (TIERS.find((t) => c >= t.min && c <= t.max) || {}).estudio || 0;

export default function App() {
  const [canonNum, setCanonNum] = useState(0);
  const [canonDisplay, setCanonDisplay] = useState("");
  const [depNum, setDepNum] = useState(200000);
  const [depDisplay, setDepDisplay] = useState(f(200000));
  const [toast, setToast] = useState("");

  const estudio = getEstudio(canonNum);
  const servicio = Math.round(canonNum * 0.2);
  const totalPaso2 = canonNum + depNum + servicio;
  const totalGeneral = estudio + totalPaso2;
  const ingresoMin = canonNum * 2;

  const handleCanon = (e) => {
    const num = parseInt(e.target.value.replace(/\D/g, ""), 10) || 0;
    setCanonNum(num);
    setCanonDisplay(num > 0 ? f(num) : "");
  };

  const handleDep = (e) => {
    const num = parseInt(e.target.value.replace(/\D/g, ""), 10) || 0;
    setDepNum(num);
    setDepDisplay(num > 0 ? f(num) : "");
  };

  const msg = useCallback(() => {
    if (canonNum <= 0) return "";
    return [
      `🏠 *INFORMACIÓN DE ARRENDAMIENTO*`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━`,
      `1️⃣ *PASO 1 — ESTUDIO*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `📋 Estudio Afianzadora: *${f(estudio)}*`,
      ``,
      `_Este es el primer pago. Se realiza un estudio con la afianzadora para verificar que se cumplen los requisitos. Si no es aprobado, no se generan costos adicionales._`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━`,
      `✅ *SI EL ESTUDIO ES APROBADO:*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `2️⃣ *PASO 2 — COSTOS PARA TOMAR EL INMUEBLE*`,
      ``,
      `🏷️ Canon (1er mes): *${f(canonNum)}*`,
      `🔒 Depósito Reintegrable: *${f(depNum)}*`,
      `🏢 Servicio Inmobiliario (20%): *${f(servicio)}*`,
      ``,
      `💰 *TOTAL PASO 2: ${f(totalPaso2)}*`,
      `✅ *TOTAL GENERAL: ${f(totalGeneral)}*`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📌 *MESES SIGUIENTES*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `Solo se paga el canon de *${f(canonNum)}*`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📋 *REQUISITOS PARA EL ESTUDIO*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `👥 *2 personas* (tomador + codeudor)`,
      `💵 Ingresos mínimos: *${f(ingresoMin)}* (el doble del canon)`,
      `🚫 No estar reportados en centrales de riesgo`,
      ``,
      `📄 *Datos por persona:*`,
      `• Nombre completo`,
      `• # Cédula`,
      `• # Celular`,
      `• Correo electrónico`,
      `• Dirección`,
      `• Situación laboral (Empleado o Independiente)`,
      ``,
      `🔒 _El depósito se devuelve al finalizar si se encuentra a paz y salvo._`,
      ``,
      `💬 _¿Preguntas? Estamos para ayudarte._`,
    ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
  }, [canonNum, depNum, estudio, servicio, totalPaso2, totalGeneral, ingresoMin]);

  const show = (m) => { setToast(m); setTimeout(() => setToast(""), 2000); };

  const copy = async () => {
    try { await navigator.clipboard.writeText(msg()); } catch {
      const t = document.createElement("textarea"); t.value = msg();
      document.body.appendChild(t); t.select(); document.execCommand("copy"); document.body.removeChild(t);
    }
    show("✅ Copiado");
  };

  const wa = () => window.open(`https://wa.me/?text=${encodeURIComponent(msg())}`, "_blank");

  const renderMsg = () => {
    return msg().split("\n").map((line, i) => {
      let h = line.replace(/\*([^*]+)\*/g, "<b>$1</b>").replace(/_([^_]+)_/g, "<i style='color:#888'>$1</i>");
      return <div key={i} dangerouslySetInnerHTML={{ __html: h || "&nbsp;" }} />;
    });
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0a", fontFamily: "-apple-system, sans-serif",
      color: "#e5e5e5", maxWidth: 480, margin: "0 auto",
    }}>
      {toast && (
        <div style={{
          position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)",
          background: "#22c55e", color: "#fff", padding: "8px 20px", borderRadius: 8,
          fontSize: 13, fontWeight: 700, zIndex: 99,
        }}>{toast}</div>
      )}

      {/* Header */}
      <div style={{ padding: "20px 16px 12px" }}>
        <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: "0.1em" }}>Calculadora</p>
        <h1 style={{ margin: "2px 0 0", fontSize: 22, fontWeight: 800, color: "#fff" }}>Arrendamiento</h1>
      </div>

      <div style={{ padding: "0 16px 40px" }}>
        {/* Canon */}
        <label style={{ display: "block", marginBottom: 6, fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase" }}>
          Canon mensual
        </label>
        <input type="text" inputMode="numeric" placeholder="$0" value={canonDisplay} onChange={handleCanon}
          style={{
            width: "100%", padding: "14px", borderRadius: 10,
            border: "1px solid #2a2a2a", background: "#111", color: "#fff",
            fontSize: 24, fontWeight: 700, outline: "none", boxSizing: "border-box",
            textAlign: "center", transition: "border 0.2s",
          }}
          onFocus={(e) => e.target.style.borderColor = "#555"}
          onBlur={(e) => e.target.style.borderColor = "#2a2a2a"}
        />
        <div style={{ display: "flex", gap: 6, marginTop: 8, marginBottom: 16 }}>
          {[500000, 780000, 1000000, 1500000].map((v) => (
            <button key={v} onClick={() => { setCanonNum(v); setCanonDisplay(f(v)); }} style={{
              flex: 1, padding: "7px 0", borderRadius: 8, fontSize: 10, fontWeight: 600, cursor: "pointer",
              border: canonNum === v ? "1px solid #444" : "1px solid #1a1a1a",
              background: canonNum === v ? "#1a1a1a" : "transparent",
              color: canonNum === v ? "#fff" : "#555", transition: "all 0.15s",
            }}>{f(v)}</button>
          ))}
        </div>

        {/* Deposito */}
        <label style={{ display: "block", marginBottom: 6, fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase" }}>
          Depósito reintegrable
        </label>
        <input type="text" inputMode="numeric" placeholder="$200.000" value={depDisplay} onChange={handleDep}
          style={{
            width: "100%", padding: "10px 14px", borderRadius: 10,
            border: "1px solid #2a2a2a", background: "#111", color: "#fff",
            fontSize: 15, fontWeight: 700, outline: "none", boxSizing: "border-box",
            textAlign: "center", transition: "border 0.2s",
          }}
          onFocus={(e) => e.target.style.borderColor = "#555"}
          onBlur={(e) => e.target.style.borderColor = "#2a2a2a"}
        />

        {/* Mensaje generado */}
        {canonNum > 0 && (
          <div style={{ marginTop: 20 }}>
            {/* Acciones arriba */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#555", textTransform: "uppercase" }}>
                Mensaje listo
              </p>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={copy} style={{
                  padding: "6px 12px", borderRadius: 6, border: "1px solid #2a2a2a",
                  background: "#111", color: "#ccc", fontSize: 11, fontWeight: 600, cursor: "pointer",
                }}>📋 Copiar</button>
                <button onClick={wa} style={{
                  padding: "6px 12px", borderRadius: 6, border: "none",
                  background: "#25d366", color: "#fff", fontSize: 11, fontWeight: 600, cursor: "pointer",
                }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.356 0-4.543-.676-6.396-1.845l-.446-.293-2.632.882.882-2.632-.293-.446A9.958 9.958 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
                    WhatsApp
                  </span>
                </button>
              </div>
            </div>

            {/* Preview */}
            <div style={{
              background: "#111", borderRadius: 12, padding: 14,
              border: "1px solid #1a1a1a", fontSize: 13, lineHeight: 1.65, color: "#bbb",
              whiteSpace: "pre-wrap", maxHeight: "55vh", overflowY: "auto",
              WebkitOverflowScrolling: "touch",
            }}>
              {renderMsg()}
            </div>

            {/* Botones grandes abajo */}
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button onClick={copy} style={{
                flex: 1, padding: "14px 0", borderRadius: 10, border: "1px solid #2a2a2a",
                background: "#111", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer",
              }}>📋 Copiar</button>
              <button onClick={wa} style={{
                flex: 1, padding: "14px 0", borderRadius: 10, border: "none",
                background: "#25d366", color: "#fff", fontSize: 14, fontWeight: 700,
                cursor: "pointer", boxShadow: "0 2px 12px rgba(37,211,102,0.2)",
              }}>WhatsApp</button>
            </div>
          </div>
        )}

        {/* Tabla referencia cuando no hay canon */}
        {canonNum <= 0 && (
          <div style={{ marginTop: 24, padding: 14, background: "#111", borderRadius: 12, border: "1px solid #1a1a1a" }}>
            <p style={{ margin: "0 0 10px", fontSize: 11, fontWeight: 600, color: "#555", textTransform: "uppercase" }}>Tarifas estudio según canon</p>
            {TIERS.map((t, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 2 ? "1px solid #1a1a1a" : "none" }}>
                <span style={{ fontSize: 12, color: "#666" }}>{t.max === Infinity ? `${f(t.min)}+` : `${f(t.min)} – ${f(t.max)}`}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#999" }}>{f(t.estudio)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        input::placeholder { color: #333; }
        * { -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #222; border-radius: 3px; }
      `}</style>
    </div>
  );
}
