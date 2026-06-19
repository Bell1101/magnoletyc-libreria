import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

function OrderCompletedPage() {
  const { vaciarCarrito } = useCart();
  const [pedido, setPedido] = useState(null);

  useEffect(() => {
    const pedidoGuardado = localStorage.getItem('ultimoPedidoMagnoletyc');

    if (pedidoGuardado) {
      setPedido(JSON.parse(pedidoGuardado));
    }
  }, []);

  const volverTienda = () => {
    vaciarCarrito();
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-8">
        <section className="mb-10 flex flex-wrap items-center justify-center gap-4 text-xl md:text-2xl">
          <div className="flex items-center gap-3 text-gray-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300 text-sm font-bold text-white">
              1
            </span>
            <span>Carrito</span>
          </div>

          <span className="text-3xl text-gray-300">›</span>

          <div className="flex items-center gap-3 text-gray-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300 text-sm font-bold text-white">
              2
            </span>
            <span>Detalles del Pedido</span>
          </div>

          <span className="text-3xl text-gray-300">›</span>

          <div className="flex items-center gap-3 font-medium text-gray-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#12b5b0] text-sm font-bold text-white">
              3
            </span>
            <span>Pedido Completado</span>
          </div>
        </section>

        {!pedido ? (
          <section className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gray-200 text-4xl text-gray-500">
              !
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              No se encontró un pedido reciente
            </h1>

            <p className="mt-4 text-gray-600">
              Primero debes confirmar un pedido desde el formulario de compra.
            </p>

            <Link
              to="/home"
              className="mt-8 inline-block rounded-full bg-[#12b5b0] px-8 py-3 text-sm font-bold text-white hover:bg-[#0e9a96]"
            >
              Volver a la tienda
            </Link>
          </section>
        ) : (
          <section className="mx-auto max-w-5xl">
            <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#12b5b0] text-4xl text-white">
                ✓
              </div>

              <h1 className="text-3xl font-bold text-gray-900">
                Pedido realizado correctamente
              </h1>

              <p className="mt-4 text-gray-600">
                Gracias por comprar en Magnoletyc. Hemos recibido tu solicitud y
                nos comunicaremos contigo para confirmar la entrega y el pago.
              </p>

              <div className="mx-auto mt-6 w-fit rounded-full bg-gray-100 px-6 py-3 text-sm font-bold text-gray-700">
                Código de pedido: {pedido.codigo}
              </div>
            </div>

            <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 border-b border-gray-200 pb-4 text-sm font-bold uppercase tracking-[0.15em] text-gray-900">
                  Detalle del pedido
                </h2>

                <div className="divide-y divide-gray-200">
                  {pedido.productos.map((producto) => (
                    <div
                      key={producto.id}
                      className="flex items-center justify-between gap-5 py-4"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={producto.imagen}
                          alt={producto.nombre}
                          className="h-16 w-16 object-contain"
                        />

                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {producto.nombre}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            Cantidad: {producto.cantidad}
                          </p>
                        </div>
                      </div>

                      <p className="font-bold text-gray-800">
                        Bs.{' '}
                        {(
                          Number(producto.precio) * Number(producto.cantidad)
                        ).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex justify-between border-t border-gray-200 pt-5 text-2xl font-bold">
                  <span>Total</span>
                  <span>Bs. {Number(pedido.total).toFixed(2)}</span>
                </div>
              </div>

              <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 border-b border-gray-200 pb-4 text-sm font-bold uppercase tracking-[0.15em] text-gray-900">
                  Datos del cliente
                </h2>

                <div className="space-y-4 text-sm text-gray-700">
                  <div>
                    <p className="font-bold text-gray-900">Cliente</p>
                    <p>{pedido.cliente.nombre}</p>
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">Celular</p>
                    <p>{pedido.cliente.celular}</p>
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">Ciudad</p>
                    <p>{pedido.cliente.ciudad}</p>
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">Dirección</p>
                    <p>{pedido.cliente.direccion}</p>
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">Entrega</p>
                    <p>{pedido.cliente.metodoEntrega}</p>
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">Pago</p>
                    <p>{pedido.cliente.metodoPago}</p>
                  </div>

                  {pedido.cliente.observaciones && (
                    <div>
                      <p className="font-bold text-gray-900">Observaciones</p>
                      <p>{pedido.cliente.observaciones}</p>
                    </div>
                  )}

                  <div>
                    <p className="font-bold text-gray-900">Fecha</p>
                    <p>{pedido.fecha}</p>
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">Estado</p>
                    <p className="font-semibold text-[#12b5b0]">
                      {pedido.estado}
                    </p>
                  </div>
                </div>
              </aside>
            </section>

            <div className="no-print mt-8 flex flex-wrap justify-center gap-4">
  <Link
    to="/home"
    onClick={volverTienda}
    className="rounded-full bg-[#12b5b0] px-8 py-3 text-sm font-bold text-white hover:bg-[#0e9a96]"
  >
    Volver a la tienda
  </Link>

  <button
    type="button"
    onClick={() => window.print()}
    className="rounded-full border-2 border-[#12333a] px-8 py-3 text-sm font-bold text-[#12333a] hover:bg-[#12333a] hover:text-white"
  >
    Imprimir pedido
  </button>
</div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default OrderCompletedPage;