import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import productos from '../data/productos';

function HomePage() {
  const categorias = ['Papelería', 'Escolar', 'Oficina', 'Manualidades'];

  const novedades = productos.slice(0, 6);
  const stock = productos.slice(6, 12);

  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      <Header />

      <main className="mx-auto max-w-[1500px] px-6 py-8">
        <section className="mb-6 grid gap-4 md:grid-cols-2">
          <Link
            to="/envios-la-paz"
            className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <h2 className="text-3xl font-bold text-gray-700">
              ¿Lo necesitas hoy?
            </h2>
            <p className="font-bold text-[#00aaa6]">
              Realiza tu pedido ahora y paga al recibirlo
            </p>
            <p className="text-sm text-gray-500">
              Válido para pedidos en La Paz antes de las 18:00
            </p>
          </Link>

          <Link
            to="/envios-la-paz"
            className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <h2 className="text-3xl font-bold text-gray-700">
              Envío gratuito
            </h2>
            <p className="font-bold text-[#00aaa6]">
              En pedidos mayores a Bs. 500
            </p>
            <p className="text-sm text-gray-500">
              Válido para zonas de cobertura en La Paz
            </p>
          </Link>
        </section>

        <section className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categorias.map((cat) => (
            <Link
              key={cat}
              to={`/tienda/${encodeURIComponent(cat)}`}
              className="rounded-lg bg-white p-4 text-center font-semibold shadow transition hover:bg-[#e8fffb] hover:text-[#069486] hover:shadow-lg"
            >
              {cat}
            </Link>
          ))}
        </section>

        <section className="mb-8 rounded-xl bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">Novedades</h2>

            <Link
              to="/tienda?orden=novedades"
              className="rounded-full bg-[#00aaa6] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#0e9a96]"
            >
              Ver más
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6 lg:gap-6">
            {novedades.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">
              De nuevo en stock
            </h2>

            <Link
              to="/tienda?orden=stock"
              className="rounded-full bg-[#00aaa6] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#0e9a96]"
            >
              Ver más
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6 lg:gap-6">
            {stock.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;