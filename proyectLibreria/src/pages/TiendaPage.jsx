import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import productos from '../data/productos';

function TiendaPage() {
  const { categoria, subcategoria, marca } = useParams();
  const [searchParams] = useSearchParams();

  const ordenUrl = searchParams.get('orden') || '';

  const categoriaLimpia = categoria ? decodeURIComponent(categoria) : '';
  const subcategoriaLimpia = subcategoria ? decodeURIComponent(subcategoria) : '';
  const marcaLimpia = marca ? decodeURIComponent(marca) : '';

  const [marcaSeleccionada, setMarcaSeleccionada] = useState('');
  const [rangoPrecio, setRangoPrecio] = useState('');
  const [disponibilidad, setDisponibilidad] = useState('');
  const [soloOferta, setSoloOferta] = useState(false);
  const [orden, setOrden] = useState(ordenUrl || 'popularidad');

  const productosBase = productos.filter((producto) => {
    if (marcaLimpia) {
      return producto.marca === marcaLimpia;
    }

    if (!categoriaLimpia) {
      return true;
    }

    const coincideCategoria = producto.categoria === categoriaLimpia;

    if (!subcategoriaLimpia) {
      return coincideCategoria;
    }

    return coincideCategoria && producto.subcategoria === subcategoriaLimpia;
  });

  const marcas = [...new Set(productosBase.map((p) => p.marca))];

  let productosFiltrados = productosBase.filter((producto) => {
    const coincideMarca = marcaSeleccionada
      ? producto.marca === marcaSeleccionada
      : true;

    let coincidePrecio = true;

    if (rangoPrecio === 'menos4') {
      coincidePrecio = producto.precio < 4;
    }

    if (rangoPrecio === '4a40') {
      coincidePrecio = producto.precio >= 4 && producto.precio <= 40;
    }

    if (rangoPrecio === '40a150') {
      coincidePrecio = producto.precio > 40 && producto.precio <= 150;
    }

    if (rangoPrecio === 'mas150') {
      coincidePrecio = producto.precio > 150;
    }

    const coincideDisponibilidad = disponibilidad
      ? producto.disponibilidad === disponibilidad
      : true;

    const coincideOferta = soloOferta ? producto.enOferta === true : true;

    return (
      coincideMarca &&
      coincidePrecio &&
      coincideDisponibilidad &&
      coincideOferta
    );
  });

  if (orden === 'novedades') {
    productosFiltrados = productosFiltrados.filter(
      (producto) => producto.etiqueta === 'Nuevo'
    );
  }

  if (orden === 'stock') {
    const productosStockHome = productos.slice(6, 12).map((p) => p.id);

    productosFiltrados = productosFiltrados
      .filter((producto) => producto.disponibilidad === 'Disponible')
      .sort((a, b) => {
        const aHome = productosStockHome.includes(a.id) ? 0 : 1;
        const bHome = productosStockHome.includes(b.id) ? 0 : 1;

        return aHome - bHome;
      });
  }

  if (orden === 'ofertas') {
    productosFiltrados = productosFiltrados.filter(
      (producto) => producto.enOferta === true || producto.descuento
    );
  }

  if (orden === 'precio-menor') {
    productosFiltrados = [...productosFiltrados].sort(
      (a, b) => a.precio - b.precio
    );
  }

  if (orden === 'precio-mayor') {
    productosFiltrados = [...productosFiltrados].sort(
      (a, b) => b.precio - a.precio
    );
  }

  const obtenerTituloPagina = () => {
    if (marcaLimpia) return marcaLimpia;
    if (subcategoriaLimpia) return subcategoriaLimpia;
    if (categoriaLimpia) return categoriaLimpia;
    if (orden === 'novedades') return 'Novedades';
    if (orden === 'stock') return 'De nuevo en stock';
    if (orden === 'ofertas') return 'Ofertas';

    return 'Tienda';
  };

  const obtenerDescripcionPagina = () => {
    if (orden === 'novedades') {
      return 'Productos nuevos y recién agregados a la tienda.';
    }

    if (orden === 'stock') {
      return 'Productos disponibles nuevamente para compra.';
    }

    if (orden === 'ofertas') {
      return 'Productos con descuentos y promociones activas.';
    }

    if (marcaLimpia) {
      return `Productos de la marca ${marcaLimpia}.`;
    }

    if (subcategoriaLimpia) {
      return `Categoría: ${categoriaLimpia}.`;
    }

    return 'Explora todos los productos disponibles.';
  };

  const tituloPagina = obtenerTituloPagina();
  const descripcionPagina = obtenerDescripcionPagina();

  const limpiarFiltros = () => {
    setMarcaSeleccionada('');
    setRangoPrecio('');
    setDisponibilidad('');
    setSoloOferta(false);
    setOrden(ordenUrl || 'popularidad');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="bg-[#12b5b0] py-8 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="text-sm">
            <Link to="/home" className="hover:text-orange-200">
              Inicio
            </Link>

            <span> » </span>

            {marcaLimpia ? (
              <>
                <span className="font-bold">Marca</span>
                <span> » </span>
                <span>{marcaLimpia}</span>
              </>
            ) : categoriaLimpia ? (
              <>
                <span className="font-bold">Tienda</span>
                <span> » </span>

                <Link
                  to={`/tienda/${encodeURIComponent(categoriaLimpia)}`}
                  className="hover:text-orange-200"
                >
                  {categoriaLimpia}
                </Link>

                {subcategoriaLimpia && (
                  <>
                    <span> » </span>
                    <span>{subcategoriaLimpia}</span>
                  </>
                )}
              </>
            ) : (
              <>
                <span className="font-bold">Tienda</span>
                {orden === 'novedades' && (
                  <>
                    <span> » </span>
                    <span>Novedades</span>
                  </>
                )}
                {orden === 'stock' && (
                  <>
                    <span> » </span>
                    <span>De nuevo en stock</span>
                  </>
                )}
                {orden === 'ofertas' && (
                  <>
                    <span> » </span>
                    <span>Ofertas</span>
                  </>
                )}
              </>
            )}
          </div>

          <select
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
            className="rounded-full bg-white/20 px-5 py-3 text-sm font-semibold text-white outline-none"
          >
            <option className="text-black" value="popularidad">
              Ordenar por popularidad
            </option>

            <option className="text-black" value="novedades">
              Ordenar por novedades
            </option>

            <option className="text-black" value="stock">
              Ordenar por stock
            </option>

            <option className="text-black" value="ofertas">
              Ordenar por ofertas
            </option>

            <option className="text-black" value="precio-menor">
              Ordenar por precio menor
            </option>

            <option className="text-black" value="precio-mayor">
              Ordenar por precio mayor
            </option>
          </select>
        </div>
      </section>

      <main className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-[260px_1fr]">
        <aside>
          <div className="border-b pb-6">
            <h2 className="mb-4 text-2xl font-bold">Precio</h2>

            <div className="mb-4 flex gap-2">
              <input
                type="text"
                placeholder="mín."
                className="w-24 rounded border px-3 py-2"
              />

              <input
                type="text"
                placeholder="máx."
                className="w-24 rounded border px-3 py-2"
              />
            </div>

            <div className="space-y-3 text-gray-700">
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="precio"
                  checked={rangoPrecio === 'menos4'}
                  onChange={() => setRangoPrecio('menos4')}
                />
                menos de Bs. 4.00
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="precio"
                  checked={rangoPrecio === '4a40'}
                  onChange={() => setRangoPrecio('4a40')}
                />
                Bs. 4.00 hasta Bs. 40.00
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="precio"
                  checked={rangoPrecio === '40a150'}
                  onChange={() => setRangoPrecio('40a150')}
                />
                Bs. 40.00 hasta Bs. 150.00
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="precio"
                  checked={rangoPrecio === 'mas150'}
                  onChange={() => setRangoPrecio('mas150')}
                />
                más de Bs. 150.00
              </label>
            </div>
          </div>

          <div className="border-b py-6">
            <h2 className="mb-4 text-2xl font-bold">Marca</h2>

            {marcas.length > 0 ? (
              <div className="space-y-3 text-gray-700">
                {marcas.map((marcaItem) => (
                  <label key={marcaItem} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={marcaSeleccionada === marcaItem}
                      onChange={() =>
                        setMarcaSeleccionada(
                          marcaSeleccionada === marcaItem ? '' : marcaItem
                        )
                      }
                    />
                    {marcaItem}
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">Sin marcas disponibles</p>
            )}
          </div>

          <div className="border-b py-6">
            <h2 className="mb-4 text-2xl font-bold">Disponibilidad</h2>

            <div className="space-y-3 text-gray-700">
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="disponibilidad"
                  checked={disponibilidad === ''}
                  onChange={() => setDisponibilidad('')}
                />
                Cualquiera
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="disponibilidad"
                  checked={disponibilidad === 'Disponible'}
                  onChange={() => setDisponibilidad('Disponible')}
                />
                Disponible
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="disponibilidad"
                  checked={disponibilidad === 'Agotado'}
                  onChange={() => setDisponibilidad('Agotado')}
                />
                Agotado
              </label>
            </div>
          </div>

          <div className="border-b py-6">
            <h2 className="mb-4 text-2xl font-bold">En Oferta</h2>

            <label className="flex items-center gap-3 text-gray-700">
              <input
                type="checkbox"
                checked={soloOferta}
                onChange={(e) => setSoloOferta(e.target.checked)}
              />
              En oferta
            </label>
          </div>

          <button
            onClick={limpiarFiltros}
            className="mt-6 rounded-full bg-gray-800 px-5 py-2 text-sm font-bold text-white hover:bg-gray-700"
          >
            Limpiar filtros
          </button>
        </aside>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">{tituloPagina}</h1>

              <p className="mt-1 text-sm text-gray-500">
                {descripcionPagina}
              </p>
            </div>

            <p className="text-gray-500">
              {productosFiltrados.length} productos encontrados
            </p>
          </div>

          {productosFiltrados.length > 0 ? (
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
              {productosFiltrados.map((producto) => (
                <ProductCard key={producto.id} producto={producto} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-gray-100 p-8 text-center">
              <h2 className="text-xl font-bold">
                No hay productos en esta sección
              </h2>

              <p className="mt-2 text-gray-500">
                Prueba cambiando los filtros o revisando otra categoría.
              </p>

              <button
                onClick={limpiarFiltros}
                className="mt-4 rounded-full bg-[#12b5b0] px-6 py-3 font-bold text-white hover:bg-[#0e9a96]"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default TiendaPage;