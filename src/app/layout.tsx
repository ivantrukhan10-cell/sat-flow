import "@fontsource-variable/inter";
import "katex/dist/katex.min.css";
import "./globals.css";
export const metadata = {
  title: "SAT Flow — Подготовка к Digital SAT",
  description: "Small steps. Big results.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/logo.svg", apple: "/192.png" },
  appleWebApp: { capable: true },
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
