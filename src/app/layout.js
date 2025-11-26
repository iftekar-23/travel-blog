import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Providers from "./providers"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "WanderWorld Travel Blog",
  description: "Explore destinations and travel guides",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        {/* Wrap everything inside SessionProvider */}
        <Providers>
          <Navbar />

          <main className="flex-1">
            <div className="max-w-7xl mx-auto px-4">{children}</div>
          </main>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
