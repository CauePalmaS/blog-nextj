import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meu Blog",
  description: "Blog sobre tecnologia, programação e inovação.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
