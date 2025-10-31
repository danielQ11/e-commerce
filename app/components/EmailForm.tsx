"use client";
import { useState } from "react";
import OrderEmailButton from "./OrderEmailButton";

export default function EmailForm() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (endpoint: string) => {
    if (!to || !subject || !message) {
      alert("Por favor completa todos los campos");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, subject, message }),
      });

      const data = await res.json();
      alert(data.success ? "✅ Correo enviado correctamente" : `❌ Error: ${data.error}`);
    } catch (err) {
      alert("❌ Error al enviar el correo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="w-full max-w-md bg-gray-900/70 backdrop-blur-lg p-8 rounded-2xl border border-cyan-500/30 shadow-lg space-y-5"
    >
      <div>
        <label className="block text-sm font-semibold mb-1 text-cyan-300">Destinatario</label>
        <input
          type="email"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="w-full p-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-cyan-400 outline-none"
          placeholder="correo@ejemplo.com"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1 text-cyan-300">Asunto</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full p-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-cyan-400 outline-none"
          placeholder="Asunto del mensaje"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1 text-cyan-300">Mensaje</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-cyan-400 outline-none resize-none"
          rows={5}
          placeholder="Escribe tu mensaje aquí..."
        />
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={() => handleSend("/api/send_email")}
          disabled={loading}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 text-white py-2.5 rounded-lg font-bold shadow-md transition disabled:opacity-50"
        >
          {loading ? "Enviando..." : "📧 Enviar mensaje normal"}
        </button>

         <OrderEmailButton />
      </div>
    </form>
  );
}
