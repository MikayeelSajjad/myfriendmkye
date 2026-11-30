import type { Metadata } from "next";
import { Chakra_Petch, Kalam, Space_Grotesk } from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-anime",
  display: "swap",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-hand",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-main",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Level Up! Happy Birthday ⚡",
  description: "A dark anime birthday surprise for the bro",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${chakraPetch.variable} ${kalam.variable} ${spaceGrotesk.variable}`}
    >
      <body className="bg-[#05070e] text-slate-100 font-quicksand antialiased selection:bg-cyan-500/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
