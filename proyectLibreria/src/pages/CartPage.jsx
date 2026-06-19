import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

function CartPage() {
  const {
    carrito,
    aumentarCantidad,
    disminuirCantidad,
    eliminarDelCarrito,
    vaciarCarrito,
  } = useCart();

  const totalResumen = carrito
    .map((producto) => Number(producto.precio) * Number(producto.cantidad))
    .reduce((total, subtotal) => total + subtotal, 0);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-8">
        <section className="mb-10 flex flex-wrap items-center justify-center gap-4 text-xl md:text-2xl">
          <div className="flex items-center gap-3 font-medium text-gray-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#12b5b0] text-sm font-bold text-white">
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

          <div className="flex items-center gap-3 text-gray-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300 text-sm font-bold text-white">
              3
            </span>
            <span>Pedido Completado</span>
          </div>
        </section>

        {carrito.length === 0 ? (
          <section className="mx-auto max-w-3xl rounded-xl border border-gray-200 bg-white p-12 text-center">
            <h1 className="text-3xl font-bold text-gray-900">
              Tu carrito está vacío
            </h1>

            <p className="mt-3 text-gray-500">
              Agrega productos para verlos aquí.
            </p>

            <Link
              to="/home"
              className="mt-8 inline-block rounded-full border-2 border-[#12333a] px-8 py-3 font-bold text-[#12333a] hover:bg-[#12333a] hover:text-white"
            >
              ← Seguir comprando
            </Link>
          </section>
        ) : (
          <>
            <section className="grid gap-10 lg:grid-cols-[1fr_480px]">
              <div>
                <div className="grid grid-cols-[1fr_110px_140px_130px] border-b border-gray-200 pb-4 text-sm font-bold uppercase tracking-[0.15em] text-gray-900">
                  <span>Producto</span>
                  <span className="text-center">Precio</span>
                  <span className="text-center">Cantidad</span>
                  <span className="text-right">Total parcial</span>
                </div>

                <div>
                  {carrito.map((producto) => {
                    const precioUnitario = Number(producto.precio);
                    const cantidad = Number(producto.cantidad);
                    const totalParcial = precioUnitario * cantidad;

                    return (
                      <div
                        key={`${producto.id}-${producto.cantidad}`}
                        className="grid grid-cols-[1fr] gap-4 border-b border-gray-200 py-6 md:grid-cols-[1fr_110px_140px_130px] md:items-center"
                      >
                        <div className="flex items-center gap-5">
                          <button
                            type="button"
                            onClick={() => eliminarDelCarrito(producto.id)}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-400 hover:border-red-300 hover:bg-red-50 hover:text-red-500"
                          >
                            ×
                          </button>

                          <img
                            src={producto.imagen}
                            alt={producto.nombre}
                            className="h-20 w-20 shrink-0 object-contain"
                          />

                          <div>
                            <h3 className="text-base font-semibold leading-6 text-gray-900">
                              {producto.nombre}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                              Código: {producto.marca} - {producto.subcategoria}
                            </p>
                          </div>
                        </div>

                        <p className="text-center text-base font-semibold text-gray-700">
                          Bs. {precioUnitario.toFixed(2)}
                        </p>

                        <div className="mx-auto flex overflow-hidden rounded border border-gray-300">
                          <button
                            type="button"
                            onClick={() => disminuirCantidad(producto.id)}
                            className="h-10 w-10 text-gray-600 hover:bg-gray-100"
                          >
                            -
                          </button>

                          <span className="flex h-10 w-12 items-center justify-center border-x border-gray-300 text-gray-900">
                            {cantidad}
                          </span>

                          <button
                            type="button"
                            onClick={() => aumentarCantidad(producto.id)}
                            className="h-10 w-10 text-gray-600 hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>

                        <p className="text-right text-base font-bold text-gray-700">
                          Bs. {totalParcial.toFixed(2)}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/home"
                    className="rounded-full border-2 border-[#12333a] px-8 py-3 text-sm font-bold text-[#12333a] hover:bg-[#12333a] hover:text-white"
                  >
                    ← Seguir comprando
                  </Link>

                  <button
                    type="button"
                    onClick={vaciarCarrito}
                    className="rounded-full bg-gray-100 px-8 py-3 text-sm font-bold text-gray-600 hover:bg-gray-200"
                  >
                    Vaciar carrito
                  </button>
                </div>
              </div>

              <aside
                key={carrito
                  .map((producto) => `${producto.id}-${producto.cantidad}`)
                  .join('-')}
                className="border-l border-gray-200 pl-8"
              >
                <h2 className="border-b border-gray-200 pb-4 text-sm font-bold uppercase tracking-[0.15em] text-gray-900">
                  Totales del carrito
                </h2>

                <div className="border-b border-gray-200 py-6">
                  <div className="flex items-center justify-between gap-8">
                    <h3 className="text-lg font-bold text-gray-900">
                      Opciones de Envío
                    </h3>

                    <p className="max-w-[260px] text-right text-sm text-gray-500">
                      Los costos de envío se calculan al finalizar la compra.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-b border-gray-200 py-5">
                  <span className="text-2xl font-normal text-gray-900">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-gray-700">
                    Bs. {totalResumen.toFixed(2)}
                  </span>
                </div>

                <Link
                  to="/confirmacion"
                  className="mt-7 block w-full rounded-full bg-[#12b5b0] py-4 text-center text-base font-bold text-white transition hover:bg-[#0e9a96]"
                >
                  Finalizar compra
                </Link>

                <div className="mt-7 grid grid-cols-2 gap-3 text-center text-xs font-bold text-gray-500 md:grid-cols-4">
                  <div className="rounded bg-gray-100 p-3">
                    <div className="text-2xl">💵</div>
                    <p>Pago al Recibir</p>
                  </div>

                  <div className="rounded bg-gray-100 p-3">
                    <div className="text-2xl">📱</div>
                    <p>Pago QR</p>
                  </div>

                  <div className="rounded bg-gray-100 p-3">
                    <div className="text-2xl">🏦</div>
                    <p>Transferencia</p>
                  </div>

                  <div className="rounded bg-gray-100 p-3">
                    <div className="text-2xl">💳</div>
                    <p>Pago Seguro</p>
                  </div>
                </div>
              </aside>
            </section>

            <section className="mt-16 grid border-t border-gray-200 pt-10 text-center md:grid-cols-4">
              <div className="px-8 py-6">
                <div className="mb-4 text-5xl">🚚</div>
                <h3 className="text-xl font-bold text-gray-900">
                  Enviamos a todo el país
                </h3>
                <p className="mt-4 leading-7 text-gray-700">
                  Recibe en casa o recoge en las oficinas del Courier en tu
                  ciudad.
                </p>
              </div>

              <div className="px-8 py-6">
                <div className="mb-4 text-5xl">🛡️</div>
                <h3 className="text-xl font-bold text-gray-900">
                  Compra con confianza
                </h3>
                <p className="mt-4 leading-7 text-gray-700">
                  Todos los envíos a nivel nacional cuentan con rastreo online.
                </p>
              </div>

              <div className="px-8 py-6">
                <div className="mb-4 text-5xl">🏷️</div>
                <h3 className="text-xl font-bold text-gray-900">
                  Marcas exclusivas
                </h3>
                <p className="mt-4 leading-7 text-gray-700">
                  Trabajamos directamente para brindarte mejores precios.
                </p>
              </div>

              <div className="px-8 py-6">
                <div className="mb-4 text-5xl">💬</div>
                <h3 className="text-xl font-bold text-gray-900">
                  Atendemos tus dudas
                </h3>
                <p className="mt-4 leading-7 text-gray-700">
                  Escríbenos si tienes alguna consulta mientras realizas tu
                  compra.
                </p>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default CartPage;