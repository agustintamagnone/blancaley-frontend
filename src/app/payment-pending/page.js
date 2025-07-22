export default function PaymentPending() {
    return (
      <div className="max-w-xl mx-auto mt-20 p-4 text-center">
        <h1 className="text-3xl font-bold text-orange-600 mb-4">¡Pago Pendiente!</h1>
        <p className="text-lg">
          Tu pedido fue registrado exitosamente, pero el pago aún está pendiente. Una vez que se acredite, te notificaremos por email.
        </p>
        <p className="mt-4">Gracias por elegir Blancaley.</p>
      </div>
    );
  }