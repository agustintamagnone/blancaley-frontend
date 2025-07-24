"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/context/cart-context";
import PaymentDetails from "@/components/payment-details";

export default function PaymentPending() {
  const [confirmedItems, setConfirmedItems] = useState([]);
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const { clearCart } = useCart();

  useEffect(() => {
    const savedOrder = localStorage.getItem("lastAttemptedOrder");
    if (savedOrder) {
      const parsed = JSON.parse(savedOrder);
      setConfirmedItems(parsed.items || []);
      setConfirmedTotal(parsed.totalPrice || 0);
      localStorage.removeItem("lastAttemptedOrder");
    }

    clearCart();
  }, []);

  return (
    <section className="min-h-screen pt-50 pb-20 flex flex-col items-center justify-center bg-white px-4 py-">
      <div className="bg-gray-100 p-8 rounded-2xl shadow-md max-w-xl w-full text-center">
        <h1 className="text-3xl font-bold text-yellow-500 mb-4">¡Pago Pendiente!</h1>
        <p className="text-gray-700 mb-6">
          Tu pedido fue registrado exitosamente, pero el pago aún está pendiente. Si elegiste abonar en efectivo, por favor acercate a un Rapipago o Pago Fácil dentro de los próximos 7 días con el número de referencia que te brindó Mercado Pago.
        </p>
        <p className="text-gray-700 mb-6">
          Una vez acreditado el pago, recibirás una confirmación automática por correo electrónico y un representante de Blancaley se pondrá en contacto contigo para coordinar el envío.
        </p>

        <div className="text-left mb-6">
          <h2 className="text-xl font-semibold mb-2">Resumen del pedido:</h2>
          <ul className="space-y-4">
            {confirmedItems.map((item, index) => (
              <li key={index} className="flex items-center justify-between border-b pb-2">
                <div className="flex items-center gap-3">
                  <Image
                    src={`/${item.imageUrl}`}
                    width={50}
                    height={50}
                    alt={item.productName}
                    className="rounded"
                  />
                  <span>{item.productName} x{item.quantity}</span>
                </div>
                <span>${(item.productPrice * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between mt-4 font-bold text-lg">
            <span>Total:</span>
            <span>${Number(confirmedTotal || 0).toFixed(2)}</span>
          </div>
        </div>

        <Suspense fallback={null}>
          <PaymentDetails />
        </Suspense>

        <Link
          href="/"
          className="inline-block mt-4 bg-yellow-500 text-white px-6 py-2 rounded-xl hover:bg-yellow-600 transition"
        >
          Volver a la página principal
        </Link>
      </div>
    </section>
  );
}
