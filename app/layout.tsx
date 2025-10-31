import "./globals.css";
import ClientLayout from "../app/components/ClientLayout";

export const metadata = {
  title: "Dashboard con NextAuth",
  description: "Ejemplo básico de autenticación con Next.js 15",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 min-h-screen">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
