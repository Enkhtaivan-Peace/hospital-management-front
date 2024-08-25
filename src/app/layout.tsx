import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "../common/providers";
import "react-quill/dist/quill.snow.css";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Оточ одь эмнэлэг",
  description: "Уламжлалт анагаах ухааны эмнэлэг",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="body" className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
