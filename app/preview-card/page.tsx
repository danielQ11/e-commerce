export default function PreviewEmailPage() {
  const name = "Dani";
  const orderId = "RGB-4587";
  const carrier = "FedEx";
  const trackingUrl = "https://www.fedex.com/fedextrack/?trknbr=RGB4587";
  const eta = "2-3 días hábiles";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-6">
      <div
        style={{
          background: "linear-gradient(135deg, #000 40%, #0a0a0a)",
          color: "#fff",
          fontFamily: "'Segoe UI', sans-serif",
          padding: "30px",
          borderRadius: "16px",
          border: "1px solid #00ffff33",
          maxWidth: "600px",
          margin: "auto",
          boxShadow: "0 0 20px rgba(0, 255, 255, 0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "28px",
            background:
              "linear-gradient(90deg,#00ffff,#ff00ff,#00ff88)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          🚚 RGB ZONE - Tu pedido está en camino
        </h1>

        <div
          style={{
            background: "#111",
            borderRadius: "12px",
            padding: "20px",
            marginTop: "20px",
          }}
        >
          <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
            Hola <strong>{name}</strong>,<br />
            <br />
            ¡Buenas noticias! Tu pedido <strong>#{orderId}</strong> fue
            enviado con éxito.
          </p>
          <ul
            style={{
              fontSize: "15px",
              lineHeight: "1.8",
              listStyle: "none",
              padding: 0,
            }}
          >
            <li>
              🚛 <strong>Transportista:</strong> {carrier}
            </li>
            <li>
              📦 <strong>Seguimiento:</strong>{" "}
              <a
                href={trackingUrl}
                style={{ color: "#00ffff" }}
                target="_blank"
              >
                Ver tracking
              </a>
            </li>
            <li>
              ⏱️ <strong>Entrega estimada:</strong> {eta}
            </li>
          </ul>
          <p style={{ marginTop: "20px", color: "#aaa" }}>
            Gracias por comprar en <strong>RGB ZONE</strong>. Esperamos que
            disfrutes tu compra 😎
          </p>
        </div>

        <div
          style={{
            marginTop: "25px",
            textAlign: "center",
            fontSize: "14px",
            color: "#aaa",
          }}
        >
          <p>🔥 Enviado automáticamente desde tu panel RGB ZONE</p>
          <hr
            style={{
              border: "none",
              borderTop: "1px solid #333",
              margin: "15px 0",
            }}
          />
          <p style={{ fontSize: "12px", color: "#666" }}>
            No respondas a este correo. Generado por Next.js + Nodemailer ⚡
          </p>
        </div>
      </div>
    </main>
  );
}
