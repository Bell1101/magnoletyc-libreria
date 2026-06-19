import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

function WishlistPage() {
  const { listaDeseos, vaciarLista, quitarDeLista } = useWishlist();
  const { agregarAlCarrito } = useCart();

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-wide text-gray-900">
            Wishlist
          </h1>

          <div className="mx-auto mt-4 h-1 w-10 bg-gray-200"></div>
        </div>

        <section className="mb-8">
          <h2 className="text-2xl font-bold tracking-[0.12em] text-gray-900">
            Mi lista de deseos en Magnoletyc
          </h2>
        </section>

        {listaDeseos.length === 0 ? (
          <section className="rounded-xl border border-gray-200 bg-white p-12 text-center">
            <div className="mb-4 text-6xl text-gray-300">♡</div>

            <h2 className="text-2xl font-bold text-gray-900">
              Tu lista de deseos está vacía
            </h2>

            <p className="mt-2 text-gray-500">
              Presiona el corazón en un producto para guardarlo aquí.
            </p>

            <Link
              to="/home"
              className="mt-6 inline-block rounded-full bg-[#12b5b0] px-8 py-3 text-sm font-bold text-white hover:bg-[#0e9a96]"
            >
              Ver productos
            </Link>
          </section>
        ) : (
          <>
            <section className="overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="w-[70px] py-4 text-left"></th>
                    <th className="w-[90px] py-4 text-left"></th>
                    <th className="py-4 text-left text-sm font-bold uppercase tracking-[0.18em] text-gray-900">
                      Nombre del producto
                    </th>
                    <th className="w-[180px] py-4 text-left text-sm font-bold uppercase tracking-[0.18em] text-gray-900">
                      Precio por unidad
                    </th>
                    <th className="w-[210px] py-4 text-left text-sm font-bold uppercase tracking-[0.18em] text-gray-900">
                      Estado de inventario
                    </th>
                    <th className="w-[190px] py-4 text-right"></th>
                  </tr>
                </thead>

                <tbody>
                  {listaDeseos.map((producto) => (
                    <tr
                      key={producto.id}
                      className="border-b border-gray-200 transition hover:bg-gray-50"
                    >
                      <td className="py-5">
                        <button
                          type="button"
                          onClick={() => quitarDeLista(producto.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 text-gray-400 hover:border-red-300 hover:bg-red-50 hover:text-red-500"
                          title="Quitar de la lista"
                        >
                          ×
                        </button>
                      </td>

                      <td className="py-5">
                        <Link to={`/producto/${producto.id}`}>
                          <img
                            src={producto.imagen}
                            alt={producto.nombre}
                            className="h-20 w-20 object-contain"
                          />
                        </Link>
                      </td>

                      <td className="py-5 pr-6">
                        <Link
                          to={`/producto/${producto.id}`}
                          className="text-base font-medium leading-6 text-gray-900 hover:text-[#12b5b0]"
                        >
                          {producto.nombre}
                        </Link>

                        <p className="mt-1 text-sm text-gray-500">
                          {producto.categoria} » {producto.subcategoria}
                        </p>
                      </td>

                      <td className="py-5">
                        <span className="text-base font-bold text-gray-900">
                          Bs. {Number(producto.precio).toFixed(2)}
                        </span>
                      </td>

                      <td className="py-5">
                        <span
                          className={`font-medium ${
                            producto.disponibilidad === 'Agotado'
                              ? 'text-red-500'
                              : 'text-gray-700'
                          }`}
                        >
                          {producto.disponibilidad === 'Agotado'
                            ? 'Agotado'
                            : 'En stock'}
                        </span>
                      </td>

                      <td className="py-5 text-right">
                        <button
                          type="button"
                          onClick={() => agregarAlCarrito(producto)}
                          disabled={producto.disponibilidad === 'Agotado'}
                          className={`rounded-full px-7 py-3 text-sm font-bold text-white transition ${
                            producto.disponibilidad === 'Agotado'
                              ? 'cursor-not-allowed bg-gray-300'
                              : 'bg-[#12b5b0] hover:bg-[#0e9a96]'
                          }`}
                        >
                          Añadir al Carrito
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="mt-8">
              <div className="mb-4 flex flex-wrap items-center gap-4 text-gray-500">
                <span className="font-semibold">Compartir en:</span>

                <button className="text-xl hover:text-[#12b5b0]">f</button>
                <button className="text-xl hover:text-[#12b5b0]">𝕏</button>
                <button className="text-xl hover:text-[#12b5b0]">p</button>
                <button className="text-xl hover:text-[#12b5b0]">✉</button>
              </div>

              <div className="max-w-xl">
                <input
                  type="text"
                  readOnly
                  value="https://magnoletyc.com/mi-cuenta/wishlist/view/demo"
                  className="w-full border border-gray-300 px-4 py-3 text-sm text-gray-600"
                />

                <p className="mt-3 text-xs text-gray-400">
                  Ahora copia este enlace de la lista de deseos y compártelo en
                  cualquier parte.
                </p>
              </div>
            </section>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/home"
                className="rounded-full border-2 border-[#12333a] px-8 py-3 text-sm font-bold text-[#12333a] hover:bg-[#12333a] hover:text-white"
              >
                ← Seguir comprando
              </Link>

              <button
                type="button"
                onClick={vaciarLista}
                className="rounded-full bg-gray-100 px-8 py-3 text-sm font-bold text-gray-600 hover:bg-gray-200"
              >
                Vaciar lista
              </button>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default WishlistPage;