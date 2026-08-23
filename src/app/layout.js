import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

import Header from "./components/header/Header";

const playFairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Apex Electrical | Reliable Domestic Electricians in West Midlands",
  description:
    "Certified domestic electrical services across the West Midlands. Specialising in fuse board upgrades, full rewires, EV charger installation, lighting, and EICR testing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playFairDisplay.variable} ${inter.variable}`}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
