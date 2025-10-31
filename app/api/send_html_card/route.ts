import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { to, name, orderId, carrier, trackingUrl, eta } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const html = `
      <div style="background: linear-gradient(135deg, #000 40%, #0a0a0a); color: #fff; font-family: 'Segoe UI', sans-serif; padding: 30px; border-radius: 16px; border: 1px solid #00ffff33; max-width: 600px; margin:auto;">
        <h1 style="text-align:center; font-size:28px; background:linear-gradient(90deg,#00ffff,#ff00ff,#00ff88); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">
          🚚 RGB ZONE - Tu pedido está en camino
        </h1>

        <div style="background:#111; border-radius:12px; padding:20px; margin-top:20px;">
          <p style="font-size:16px; line-height:1.6;">
            Hola <strong>${name}</strong>,<br><br>
            ¡Buenas noticias! Tu pedido <strong>#${orderId}</strong> fue enviado con éxito. 
          </p>
          <ul style="font-size:15px; line-height:1.8; list-style:none; padding:0;">
            <li>🚛 <strong>Transportista:</strong> ${carrier}</li>
            <li>📦 <strong>Seguimiento:</strong> <a href="${trackingUrl}" style="color:#00ffff;">Ver tracking</a></li>
            <li>⏱️ <strong>Entrega estimada:</strong> ${eta}</li>
          </ul>
          <p style="margin-top:20px; color:#aaa;">Gracias por comprar en <strong>RGB ZONE</strong>. Esperamos que disfrutes tu compra 😎</p>
        </div>

        <div style="margin-top:25px; text-align:center; font-size:14px; color:#aaa;">
          <p>🔥 Enviado automáticamente desde tu panel RGB ZONE</p>
          <hr style="border:none; border-top:1px solid #333; margin:15px 0;">
          <p style="font-size:12px; color:#666;">No respondas a este correo. Generado por Next.js + Nodemailer ⚡</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"RGB ZONE" <${process.env.EMAIL_USER}>`,
      to,
      subject: "🚚 Tu pedido está en camino",
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const error = err as Error;
    console.error("❌ Error:", error.message);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
