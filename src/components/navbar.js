"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Menu, X, ShoppingCart } from "lucide-react";
import Topbar from "./topbar";
import CartDrawer from "./cart-drawer";
import { useCart } from "@/components/context/cart-context";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { cartItems } = useCart();
  const [isClient, setIsClient] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (drawerOpen) setMenuOpen(false);
    if (menuOpen) setDrawerOpen(false);
  }, [drawerOpen, menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white shadow-md">
      <Topbar />
      <div className="flex justify-center">
        <nav className="max-w-[1180px] w-full flex justify-between items-center px-6 py-4">
          <a href="https://blancaley-frontend.vercel.app/">
            <Image
              src="/blancaley-pinturas.png"
              width={150}
              height={150}
              alt="Blancaley Icon"
            />
          </a>

          {/* Menú principal - Desktop */}
          <ul className="hidden md:flex justify-center space-x-6 text-lg">
            <li>
              <a href="https://blancaley-frontend.vercel.app/">Inicio</a>
            </li>
            <li>
              <a href="https://blancaley-frontend.vercel.app/#products">Productos</a>
            </li>
            <li>
              <a href="https://blancaley-frontend.vercel.app/#empresa">Empresa</a>
            </li>
            <li>
              <a href="https://blancaley-frontend.vercel.app/#contacto">Contacto</a>
            </li>
          </ul>

          {/* Botón Hamburguesa - Mobile */}
          <button
            className="md:hidden text-gray-800"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          {/* Ícono carrito */}
          <div
            className="relative cursor-pointer ml-4"
            onClick={() => setDrawerOpen(true)}
          >
            <ShoppingCart size={28} />
            {isClient && cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartItems.length}
              </span>
            )}
          </div>
        </nav>
      </div>

      {/* Menú desplegable - Mobile */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="md:hidden bg-white/90 backdrop-blur-sm shadow-md px-6 pb-6 space-y-3 text-center"
        >
          <a href="/" className="block text-gray-800 hover:text-orange-500">Inicio</a>
          <a href="/#products" className="block text-gray-800 hover:text-orange-500">Productos</a>
          <a href="/#empresa" className="block text-gray-800 hover:text-orange-500">Empresa</a>
          <a href="/#contacto" className="block text-gray-800 hover:text-orange-500">Contacto</a>
        </div>
      )}

      {/* Drawer del carrito */}
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}
