"use client";

import { CreditCard, PaintbrushVertical, Truck } from "lucide-react";
import { motion } from "framer-motion";

export default function Banner() {
  return (
    <section className="w-full bg-gray-200 border border-orange-400 py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* ITEM 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center gap-3"
        >
          <CreditCard color="#f05b40" size={40} />
          <h4 className="text-lg md:text-xl font-bold text-orange-600">
            TODOS LOS MEDIOS DE PAGO
          </h4>
          <p className="text-sm md:text-base">
            Tarjetas de débito y crédito<br />Efectivo en Pago Fácil y Rapipago
          </p>
        </motion.div>

        {/* ITEM 2 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="flex flex-col items-center text-center gap-3"
        >
          <Truck color="#f05b40" size={40} />
          <h4 className="text-lg md:text-xl font-bold text-orange-600">ENVIOS GRATIS</h4>
          <p className="text-sm md:text-base">
            En todas nuestras compras contamos con servicio de ENVIO GRATIS
          </p>
        </motion.div>

        {/* ITEM 3 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="flex flex-col items-center text-center gap-3"
        >
          <PaintbrushVertical color="#f05b40" size={40} />
          <h4 className="text-lg md:text-xl font-bold text-orange-600">ASESORAMIENTO</h4>
          <p className="text-sm md:text-base">
            Te asesoramos con nuestros representantes para satisfacer tus necesidades
          </p>
        </motion.div>
      </div>
    </section>
  );
}