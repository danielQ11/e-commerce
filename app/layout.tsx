import "./globals.css";
import { I18nProvider } from "@/contexts/I18nProvider";
import ClientLayout from "@/components/ClientLayout";

export const metadata = {
  title: "Dashboard con NextAuth",
  description: "Ejemplo básico de autenticación con Next.js 15",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-gray-50 min-h-screen">
        <I18nProvider>
          <ClientLayout>{children}</ClientLayout>
        </I18nProvider>
      </body>
    </html>
  );
}
