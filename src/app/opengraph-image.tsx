import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ClinicaSoftware.es — Comparador independiente de software para clínicas y fisioterapia";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #163300 0%, #2e7d32 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 4, color: "#a5d6a7", textTransform: "uppercase" }}>
          Comparador independiente
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>
          Software para clínicas y fisioterapia en España
        </div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#e8f5e9" }}>
          Precios verificados · Coste real por equipo · Sin posiciones pagadas
        </div>
      </div>
    ),
    size
  );
}
