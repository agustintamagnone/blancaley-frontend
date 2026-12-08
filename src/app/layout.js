// No next/font/google: those fonts were never applied (the site uses the system font)
// and downloading them from Google on every build made CI builds fail at random.
import "./globals.css";

import { SpeedInsights } from "@vercel/speed-insights/next"; 

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CartProvider } from "@/components/context/cart-context";

export const metadata = {
  title: "Blancaley Pinturas",
  description: "Pintureria Blancaley"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
