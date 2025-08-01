"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "LA BASE PERFECTA",
    subtitle: "PARA UN ACABADO IMPECABLE",
    image: "/masilla.png",
    alt: "Producto Masilla",
    type: "single",
  },
  {
    title: "EL LÁTEX",
    subtitle: "QUE MARCA LA DIFERENCIA",
    image: ["/blancaplus.png", "/blancatop.png", "/blancamat.png"],
    alt: "Productos Línea Látex",
    type: "multiple",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const { title, subtitle, image, alt, type } = slides[currentSlide];

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden py-10 px-4 md:h-[95vh] min-h-[580px] md:min-h-auto"
    >
      {/* Overlay para contraste */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-[#f5f5f5] to-white opacity-70 z-0" />

      {/* Fondo pared */}
      <Image
        src="/pared-blanca.png"
        alt="Pared Blanca"
        fill
        className="bg-cover bg-center bg-no-repeat object-cover -z-10"
        priority
      />

      {/* Contenido */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-0 h-full max-w-6xl mx-auto relative z-10">
        {/* Texto */}
        <motion.div
          key={title}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full md:w-1/2 text-center md:text-left space-y-6"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-orange-500 leading-snug drop-shadow-md">
            {title}
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold text-black">
            {subtitle}
          </h2>
          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center md:justify-start">
            <Link href="https://wa.me/5493547504126">
              <Button variant="default" size="lg" className="w-full md:w-auto">
                Contactanos
              </Button>
            </Link>
            <Link href="#contacto">
              <Button variant="primary" size="lg" className="w-full md:w-auto">
                Pedi tu Presupuesto
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Imagen o grupo de imágenes */}
        <motion.div
          key={Array.isArray(image) ? image.join(",") : image}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className={`w-full md:w-1/2 flex justify-center items-center ${
            Array.isArray(image) ? "gap-3 md:gap-6" : ""
          }`}
        >
          {Array.isArray(image) ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Image
                  src={image[0]}
                  alt={`${alt} 1`}
                  width={200}
                  height={200}
                  className="drop-shadow-xl"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="hidden lg:block"
              >
                <Image
                  src={image[1]}
                  alt={`${alt} 2`}
                  width={200}
                  height={200}
                  className="drop-shadow-xl"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="hidden lg:block"
              >
                <Image
                  src={image[2]}
                  alt={`${alt} 3`}
                  width={200}
                  height={200}
                  className="drop-shadow-xl"
                />
              </motion.div>
            </>
          ) : (
            <div className="relative w-[200px] h-[300px] md:w-[300px] md:h-[300px]">
                <Image
                    src={image}
                    alt={alt}
                    fill
                    className="object-contain drop-shadow-xl"
                />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
