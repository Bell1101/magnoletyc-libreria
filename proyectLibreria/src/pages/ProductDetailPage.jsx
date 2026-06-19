import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import productos from '../data/productos';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

function ProductDetailPage() {
  const { id } = useParams();
  const producto = productos.find((item) => item.id === Number(id));

  const [cantidad, setCantidad] = useState(1);

  const { agregarAlCarrito } = useCart();
  const { alternarLista, estaEnLista } = useWishlist();

  if (!producto) {
    return (
      <div className="min-h-screen bg-white">
        <Header />

        <main className="mx-auto max-w-7xl px-6 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Producto no encontrado
          </h1>

          <p className="mt-3 text-gray-500">
            El producto que buscas no existe o fue eliminado.
          </p>

          <Link
            to="/home"
            className="mt-6 inline-block rounded-full bg-[#12b5b0] px-8 py-3 text-sm font-bold text-white hover:bg-[#0e9a96]"
          >
            Volver al inicio
          </Link>
        </main>

        <Footer />
      </div>
    );
  }

  const favorito = estaEnLista(producto.id);

  const aumentarCantidad = () => {
    setCantidad((valorActual) => valorActual + 1);
  };

  const disminuirCantidad = () => {
    setCantidad((valorActual) => {
      if (valorActual <= 1) return 1;
      return valorActual - 1;
    });
  };

  const agregarProductoAlCarrito = () => {
    agregarAlCarrito(producto, cantidad);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 text-sm text-gray-500">
          <Link to="/home" className="hover:text-[#12b5b0]">
            Inicio
          </Link>

          <span> » </span>

          <Link
            to={`/tienda/${encodeURIComponent(producto.categoria)}`}
            className="hover:text-[#12b5b0]"
          >
            {producto.categoria}
          </Link>

          <span> » </span>

          <span>{producto.nombre}</span>
        </div>

        <section className="grid gap-10 lg:grid-cols-[420px_1fr_328px]">
          <div className="relative rounded-2xl bg-white p-6 shadow-sm">
            <button
              type="button"
              onClick={() => alternarLista(producto)}
              className={`absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border bg-white text-xl shadow-sm transition hover:scale-105 ${
                favorito
                  ? 'border-red-200 text-red-500'
                  : 'border-gray-200 text-gray-400 hover:text-red-500'
              }`}
              title="Añadir a Wishlist"
            >
              {favorito ? '♥' : '♡'}
            </button>

            <div className="flex min-h-[420px] items-center justify-center overflow-hidden">
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="max-h-[420px] w-full scale-[1.25] object-contain"
              />
            </div>
          </div>

          <div>
            <h1 className="max-w-2xl text-3xl font-bold leading-tight text-gray-900">
              {producto.nombre}
            </h1>

            <section className="mt-7">
              <h2 className="mb-4 text-lg font-bold text-gray-900">
                Acerca de este artículo:
              </h2>

              <ul className="space-y-3 text-base leading-7 text-gray-700">
                <li className="flex gap-3">
                  <span>•</span>
                  <span>
                    Producto ideal para uso escolar, oficina o manualidades.
                  </span>
                </li>

                <li className="flex gap-3">
                  <span>•</span>
                  <span>
                    Material práctico, resistente y de buena presentación.
                  </span>
                </li>

                <li className="flex gap-3">
                  <span>•</span>
                  <span>Disponible para compra directa y reserva.</span>
                </li>

                <li className="flex gap-3">
                  <span>•</span>
                  <span>Puede solicitarse con envío dentro de La Paz.</span>
                </li>
              </ul>
            </section>
          </div>

          <aside className="h-fit w-full max-w-[328px] rounded-[10px] border border-gray-300 bg-white px-[15px] py-[18px] text-center shadow-sm">
            <p className="text-[28px] font-bold leading-none text-gray-900">
  Bs. {Number(producto.precio).toFixed(2)}
</p>

<p className="mt-[6px] text-[13px] text-gray-600">
  Código: {String(producto.id).padStart(4, '0')}
</p>

<p
  className={`mt-[7px] text-[16px] font-bold ${
    producto.disponibilidad === 'Agotado'
      ? 'text-red-500'
      : 'text-green-600'
  }`}
>
  {producto.disponibilidad === 'Agotado' ? 'Agotado' : 'Disponible'}
</p>

            <div className="mx-auto mt-[11px] flex w-fit overflow-hidden rounded border border-gray-300">
              <button
                type="button"
                onClick={disminuirCantidad}
                className="h-[38px] w-[42px] bg-gray-50 text-[14px] font-bold text-gray-600 hover:bg-gray-100"
              >
                -
              </button>

              <div className="flex h-[38px] w-[48px] items-center justify-center border-x border-gray-300 text-[15px] font-bold text-gray-800">
                {cantidad}
              </div>

              <button
                type="button"
                onClick={aumentarCantidad}
                className="h-[38px] w-[42px] bg-gray-50 text-[14px] font-bold text-gray-600 hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={agregarProductoAlCarrito}
              disabled={producto.disponibilidad === 'Agotado'}
              className={`mx-auto mt-[18px] block h-[40px] w-[268px] rounded-full text-[15px] font-bold text-white transition ${
                producto.disponibilidad === 'Agotado'
                  ? 'cursor-not-allowed bg-gray-300'
                  : 'bg-[#00aaa6] hover:bg-[#0e9a96]'
              }`}
            >
              Añadir al Carrito
            </button>

            <div className="mx-auto my-[18px] w-[268px] border-t border-gray-300"></div>

            <button
              type="button"
              onClick={() => alternarLista(producto)}
              className={`mx-auto flex h-[36px] w-[210px] items-center justify-center gap-2 rounded border text-[14px] font-bold transition ${
                favorito
                  ? 'border-red-200 bg-red-50 text-red-500 hover:bg-red-100'
                  : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-[#12b5b0] hover:text-[#12b5b0]'
              }`}
            >
              {favorito ? '♡ Quitar de Wishlist' : '♡ Añadir a Wishlist'}
            </button>
          </aside>
        </section>

        <section className="mt-14 border-t border-gray-300 pt-10">
          <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
            <h2 className="text-2xl font-bold uppercase text-gray-900">
              Información adicional
            </h2>

            <table className="w-full max-w-3xl border-collapse text-left text-gray-700">
              <tbody>
                <tr className="border-b">
                  <th className="w-64 bg-gray-100 px-5 py-4 text-gray-900">
                    Peso
                  </th>
                  <td className="px-5 py-4">0,025 kg</td>
                </tr>

                <tr className="border-b">
                  <th className="w-64 bg-gray-100 px-5 py-4 text-gray-900">
                    Dimensiones
                  </th>
                  <td className="px-5 py-4">4 × 4 × 1 cm</td>
                </tr>

                <tr className="border-b">
                  <th className="w-64 bg-gray-100 px-5 py-4 text-gray-900">
                    Marca
                  </th>
                  <td className="px-5 py-4">{producto.marca}</td>
                </tr>

                <tr className="border-b">
                  <th className="w-64 bg-gray-100 px-5 py-4 text-gray-900">
                    Categoría
                  </th>
                  <td className="px-5 py-4">{producto.categoria}</td>
                </tr>

                <tr className="border-b">
                  <th className="w-64 bg-gray-100 px-5 py-4 text-gray-900">
                    Subcategoría
                  </th>
                  <td className="px-5 py-4">{producto.subcategoria}</td>
                </tr>

                <tr className="border-b">
                  <th className="w-64 bg-gray-100 px-5 py-4 text-gray-900">
                    Procedencia
                  </th>
                  <td className="px-5 py-4">{producto.procedencia}</td>
                </tr>

                <tr className="border-b">
                  <th className="w-64 bg-gray-100 px-5 py-4 text-gray-900">
                    Unidad
                  </th>
                  <td className="px-5 py-4">{producto.unidad}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetailPage;