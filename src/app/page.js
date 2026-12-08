"use client";

import Banner from "@/components/banner";
import BannerCTA from "@/components/banner-cta";
import QuienesSomos from "@/components/quienes-somos";
import HeroSlider from "@/components/hero-slider";
import ProductList from "@/components/product-list";

// The product list is hidden in production at the client's request.
// Set NEXT_PUBLIC_SHOW_PRODUCTS=true (Vercel Preview / develop) to show it.
const showProducts = process.env.NEXT_PUBLIC_SHOW_PRODUCTS === "true";

export default function Home() {
  return (
    <div className="home-bg bg-cover bg-center min-h-screen">
      <div className="">
        {/* ------------ Hero Section ------------ */}
        <div className="pt-30 md:pt-10">
          <HeroSlider />
        </div>
        <div>
          <Banner />
        </div>
        {showProducts && (
          <div>
            <ProductList />
          </div>
        )}
        <div>
          <QuienesSomos />
        </div>
        <div>
          <BannerCTA />
        </div>
      </div>
    </div>
  );
}