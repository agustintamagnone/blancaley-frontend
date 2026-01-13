"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import api from "@/lib/api";
import Image from "next/image";
import { Button } from "./ui/button";
import { useCart } from "./context/cart-context";

const CATEGORY_ORDER = [
  "LATEX",
  "COLOR",
  "SUPERFICIE",
  "IMPERMEABILIZANTE",
  "TEXTURIZADO",
  "LINEA_VIAL",
];

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const { addToCart } = useCart();

  // 👇 Anchor para scrollear al listado
  const listTopRef = useRef(null);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data || []))
      .catch((err) => console.error("Error al obtener productos:", err));
  }, []);

  const groupedProducts = useMemo(() => {
    return products.reduce((acc, product) => {
      const cat = product.productCategory || "SIN_CATEGORIA";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(product);
      return acc;
    }, {});
  }, [products]);

  const orderedCategories = useMemo(() => {
    return CATEGORY_ORDER.filter((cat) => groupedProducts[cat]?.length);
  }, [groupedProducts]);

  const formatCategory = (category) =>
    (category || "")
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());

  const visibleGroups = useMemo(() => {
    if (activeCategory === "ALL") {
      return orderedCategories.map((cat) => [cat, groupedProducts[cat]]);
    }
    return [[activeCategory, groupedProducts[activeCategory] || []]];
  }, [activeCategory, orderedCategories, groupedProducts]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);

    // Espera mínima para que React aplique el render y luego scrollea
    requestAnimationFrame(() => {
      listTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <section id="products" className="max-w-7xl mx-auto px-4 py-14">
      {/* ===== MAIN TITLE ===== */}
      <div className="flex items-center justify-center gap-6 mb-10">
        <span className="h-px w-20 bg-orange-200" />
        <h2 className="px-10 py-3 rounded-full bg-orange-500 text-white text-4xl font-extrabold shadow-md">
          Nuestros Productos
        </h2>
        <span className="h-px w-20 bg-orange-200" />
      </div>

      {/* ===== CATEGORY FILTER ===== */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <button
          type="button"
          onClick={() => handleCategoryChange("ALL")}
          className={`px-5 py-2 rounded-full border text-sm font-semibold transition
            ${
              activeCategory === "ALL"
                ? "bg-orange-500 text-white border-orange-500"
                : "bg-white text-black border-black hover:bg-gray-100"
            }`}
        >
          Todos ({products.length})
        </button>

        {orderedCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`px-5 py-2 rounded-full border text-sm font-semibold transition
              ${
                activeCategory === cat
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-black border-black hover:bg-gray-100"
              }`}
          >
            {formatCategory(cat)} ({groupedProducts[cat]?.length || 0})
          </button>
        ))}
      </div>

      {/* 👇 ANCHOR DE SCROLL */}
      <div ref={listTopRef} />

      {/* ===== PRODUCTS ===== */}
      {visibleGroups.map(([category, productos]) => (
        <div key={category} className="mb-20">
          {/* CATEGORY TITLE ALWAYS VISIBLE */}
          <div className="flex items-center justify-center gap-4 mb-10">
            <span className="h-px w-16 bg-orange-200" />
            <span className="px-6 py-2 rounded-full bg-orange-500 text-white text-3xl font-extrabold shadow-sm">
              {formatCategory(category)}
            </span>
            <span className="h-px w-16 bg-orange-200" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productos.map((product) => (
              <div
                key={product.productId}
                className="flex flex-col justify-between h-full border p-4 rounded-xl shadow-sm bg-white hover:shadow-md transition"
              >
                <div className="flex justify-center items-center h-56 mb-4">
                  <Image
                    src={`/${product.imageUrl}`}
                    alt={product.productName}
                    width={180}
                    height={220}
                    className="object-contain max-h-56 w-auto"
                  />
                </div>

                <h4 className="text-lg font-semibold mb-1">
                  {product.productName}
                </h4>

                <p className="text-xs text-gray-400 mb-2">{product.productType}</p>

                <p className="text-sm text-gray-600 mb-3 line-clamp-5">
                  {product.productDescription}
                </p>

                <p className="font-bold text-orange-600 text-lg mb-4">
                  ${Number(product.productPrice || 0).toFixed(2)}
                </p>

                <Button onClick={() => addToCart(product)} size="lg" className="w-full">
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