"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import Image from "next/image";
import { Button } from "./ui/button";
import { useCart } from "./context/cart-context";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const { addToCart } = useCart();

  // ✅ Orden fijo de categorías (según tu pedido)
  const CATEGORY_ORDER = useMemo(
    () => ["LATEX", "COLOR", "SUPERFICIE", "IMPERMEABILIZANTE", "TEXTURIZADO", "LINEA_VIAL"],
    []
  );

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data || []))
      .catch((err) => console.error("Error al obtener productos:", err));
  }, []);

  const formatCategory = (category) => {
    return (category || "")
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const groupedProducts = useMemo(() => {
    return (products || []).reduce((acc, product) => {
      const cat = product.productCategory || "Sin_Categoría";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(product);
      return acc;
    }, {});
  }, [products]);

  // ✅ Ordena categorías usando CATEGORY_ORDER primero; lo que no esté, va al final (alfabético)
  const categories = useMemo(() => {
    const keys = Object.keys(groupedProducts);

    const rank = (cat) => {
      const idx = CATEGORY_ORDER.indexOf(cat);
      return idx === -1 ? 999 : idx;
    };

    return keys.sort((a, b) => {
      const ra = rank(a);
      const rb = rank(b);
      if (ra !== rb) return ra - rb;
      return formatCategory(a).localeCompare(formatCategory(b));
    });
  }, [groupedProducts, CATEGORY_ORDER]);

  // ✅ Productos visibles + orden de grupos (mismo orden que categorías)
  const visibleGroups = useMemo(() => {
    const entries = Object.entries(groupedProducts);

    const rank = (cat) => {
      const idx = CATEGORY_ORDER.indexOf(cat);
      return idx === -1 ? 999 : idx;
    };

    const sorted = entries.sort(([a], [b]) => {
      const ra = rank(a);
      const rb = rank(b);
      if (ra !== rb) return ra - rb;
      return formatCategory(a).localeCompare(formatCategory(b));
    });

    if (activeCategory === "ALL") return sorted;

    return sorted.filter(([category]) => category === activeCategory);
  }, [groupedProducts, activeCategory, CATEGORY_ORDER]);

  const chipBase =
    "px-5 py-2 rounded-full border text-sm font-semibold transition";
  const chipActive = "bg-orange-500 text-white border-orange-500";
  const chipInactive =
    "bg-white text-gray-800 border-orange-400 hover:bg-orange-50";

  return (
    <section id="products" className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-5xl text-orange-500 font-extrabold mb-6 text-center">
        Nuestros Productos
      </h2>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <button
          type="button"
          onClick={() => setActiveCategory("ALL")}
          className={`${chipBase} ${
            activeCategory === "ALL" ? chipActive : chipInactive
          }`}
        >
          Todos ({products.length})
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`${chipBase} ${
              activeCategory === cat ? chipActive : chipInactive
            }`}
          >
            {formatCategory(cat)} ({groupedProducts[cat]?.length || 0})
          </button>
        ))}
      </div>

      {/* Products */}
      {visibleGroups.map(([category, productos]) => (
        <div key={category} className="mb-16">
          <h3 className="text-3xl font-bold mb-6 text-center text-orange-500">
            {activeCategory === "ALL"
              ? formatCategory(category)
              : formatCategory(activeCategory)}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch text-center md:text-left">
            {productos.map((product) => (
              <div
                key={product.productId}
                className="flex flex-col justify-between h-full border p-4 rounded shadow-sm bg-white"
              >
                <div className="flex justify-center items-center h-56 mb-4">
                  <Image
                    src={`/${product.imageUrl}`}
                    alt={product.productName}
                    width={180}
                    height={220}
                    className="object-contain max-h-56 w-auto"
                    priority={false}
                  />
                </div>

                <h4 className="text-lg font-semibold text-center md:text-left mb-1">
                  {product.productName}
                </h4>

                <p className="text-xs text-gray-400 mb-2 text-center md:text-left">
                  {product.productType}
                </p>

                <p className="text-sm text-gray-600 mb-2 text-center md:text-left line-clamp-6">
                  {product.productDescription}
                </p>

                <p className="font-bold text-orange-600 mb-4 text-center md:text-left">
                  ${Number(product.productPrice || 0).toFixed(2)}
                </p>

                <Button
                  onClick={() => addToCart(product)}
                  variant="default"
                  size="lg"
                >
                  Agregar a Carrito
                </Button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}