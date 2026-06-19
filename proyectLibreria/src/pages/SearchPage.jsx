import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import productos from '../data/productos';

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const texto = query.toLowerCase().trim();

  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('');
  const [subcategoriaSeleccionada, setSubcategoriaSeleccionada] = useState('');
  const [marcaSeleccionada, setMarcaSeleccionada] = useState('');
  const [rangoPrecio, setRangoPrecio] = useState('');
  const [disponibilidad, setDisponibilidad] = useState('');
  const [soloOferta, setSoloOferta] = useState(false);
  const [orden, setOrden] = useState('popularidad');

  const productosBase = productos.filter((producto) => {
    return (
      producto.nombre.toLowerCase().includes(texto) ||
      producto.marca.toLowerCase().includes(texto) ||
      producto.categoria.toLowerCase().includes(texto) ||
      producto.subcategoria.toLowerCase().includes(texto)
    );
  });

  const categorias = [...new Set(productosBase.map((p) => p.categoria))];

  const subcategorias = [
    ...new Set(
      productosBase
        .filter((p) =>
          categoriaSeleccionada ? p.categoria === categoriaSeleccionada : true
        )
        .map((p) => p.subcategoria)
    ),
  ];

  const marcas = [
    ...new Set(
      productosBase
        .filter((p) =>
          categoriaSeleccionada ? p.categoria === categoriaSeleccionada : true
        )
        .filter((p) =>
          subcategoriaSeleccionada
            ? p.subcategoria === subcategoriaSeleccionada
            : true
        )
        .map((p) => p.marca)
    ),
  ];

  let resultados = productosBase.filter((producto) => {
    const coincideCategoria = categoriaSeleccionada
      ? producto.categoria === categoriaSeleccionada
      : true;

    const coincideSubcategoria = subcategoriaSeleccionada
      ? producto.subcategoria === subcategoriaSeleccionada
      : true;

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
      coincideCategoria &&
      coincideSubcategoria &&
      coincideMarca &&
      coincidePrecio &&
      coincideDisponibilidad &&
      coincideOferta
    );
  });

  if (orden === 'precio-menor') {
    resultados = [...resultados].sort((a, b) => a.precio - b.precio);
  }

  if (orden === 'precio-mayor') {
    resultados = [...resultados].sort((a, b) => b.precio - a.precio);
  }

  const limpiarFiltros = () => {
    setCategoriaSeleccionada('');
    setSubcategoriaSeleccionada('');
    setMarcaSeleccionada('');
    setRangoPrecio('');
    setDisponibilidad('');
    setSoloOferta(false);
    setOrden('popularidad');
  };

  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      <Header />

      <section className="bg-[#12333a] py-8 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="text-sm">
            <Link to="/home" className="hover:text-orange-200">
              Inicio
            </Link>
            <span> » </span>
            <span className="font-bold">Búsqueda</span>
          </div>

          <select
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
            className="rounded-full bg-white/20 px-5 py-3 text-sm font-semibold text-white outline-none"
          >
            <option className="text-black" value="popularidad">
              Ordenar por popularidad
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
                  name="precioBusqueda"
                  checked={rangoPrecio === 'menos4'}
                  onChange={() => setRangoPrecio('menos4')}
                />
                menos de Bs. 4.00
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="precioBusqueda"
                  checked={rangoPrecio === '4a40'}
                  onChange={() => setRangoPrecio('4a40')}
                />
                Bs. 4.00 hasta Bs. 40.00
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="precioBusqueda"
                  checked={rangoPrecio === '40a150'}
                  onChange={() => setRangoPrecio('40a150')}
                />
                Bs. 40.00 hasta Bs. 150.00
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="precioBusqueda"
                  checked={rangoPrecio === 'mas150'}
                  onChange={() => setRangoPrecio('mas150')}
                />
                más de Bs. 150.00
              </label>
            </div>
          </div>

          <div className="border-b py-6">
            <h2 className="mb-4 text-2xl font-bold">Categoría</h2>

            {categorias.length > 0 ? (
              <div className="space-y-3 text-gray-700">
                {categorias.map((categoria) => (
                  <label key={categoria} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={categoriaSeleccionada === categoria}
                      onChange={() => {
                        setCategoriaSeleccionada(
                          categoriaSeleccionada === categoria ? '' : categoria
                        );
                        setSubcategoriaSeleccionada('');
                        setMarcaSeleccionada('');
                      }}
                    />
                    {categoria}
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">Sin categorías disponibles</p>
            )}
          </div>

          <div className="border-b py-6">
            <h2 className="mb-4 text-2xl font-bold">Subcategoría</h2>

            {subcategorias.length > 0 ? (
              <div className="space-y-3 text-gray-700">
                {subcategorias.map((subcategoria) => (
                  <label key={subcategoria} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={subcategoriaSeleccionada === subcategoria}
                      onChange={() => {
                        setSubcategoriaSeleccionada(
                          subcategoriaSeleccionada === subcategoria
                            ? ''
                            : subcategoria
                        );
                        setMarcaSeleccionada('');
                      }}
                    />
                    {subcategoria}
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                Sin subcategorías disponibles
              </p>
            )}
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
                  name="disponibilidadBusqueda"
                  checked={disponibilidad === ''}
                  onChange={() => setDisponibilidad('')}
                />
                Cualquiera
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="disponibilidadBusqueda"
                  checked={disponibilidad === 'Disponible'}
                  onChange={() => setDisponibilidad('Disponible')}
                />
                Disponible
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="disponibilidadBusqueda"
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
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Resultados para: “{query}”
            </h1>

            <p className="mt-2 text-gray-500">
              {resultados.length} productos encontrados
            </p>
          </div>

          {resultados.length > 0 ? (
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
              {resultados.map((producto) => (
                <ProductCard key={producto.id} producto={producto} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-white p-10 text-center shadow-sm">
              <h2 className="text-2xl font-bold">No encontramos productos</h2>

              <p className="mt-2 text-gray-500">
                Intenta cambiar los filtros o buscar por otro nombre, marca o
                categoría.
              </p>

              <button
                onClick={limpiarFiltros}
                className="mt-5 inline-block rounded-full bg-[#12b5b0] px-6 py-3 font-bold text-white hover:bg-[#0e9a96]"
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

export default SearchPage;