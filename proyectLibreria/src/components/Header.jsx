import { Link, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import logo from '../assets/logo-magnoletyc.png';
import categoriasMenu from '../data/categorias';
import productos from '../data/productos';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

function ChevronDown() {
  return (
    <svg
      className="h-3 w-3 opacity-80 transition-transform duration-200 group-hover:rotate-180"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.51a.75.75 0 0 1-1.08 0l-4.25-4.51a.75.75 0 0 1 .02-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Header() {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState('');
  const [buscadorActivo, setBuscadorActivo] = useState(false);
  const { totalProductos } = useCart();
  const { totalDeseos } = useWishlist();

  const usuarioGuardado = localStorage.getItem('usuario');
  const usuarioActual = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    navigate('/');
  };

  const rutasEspeciales = {
    'Papel Bond': ['Papelería', 'Papel Bond'],
    'Hojas Cuadriculadas': ['Papelería', 'Hojas Cuadriculadas'],
    Pliegos: ['Papelería', 'Pliegos'],
    Cartulinas: ['Papelería', 'Cartulinas'],
    Cartulina: ['Papelería', 'Cartulinas'],
    Cartón: ['Papelería', 'Cartón'],
    Cuadernos: ['Papelería', 'Cuadernos'],
    'Sketchbooks / Cuadernos de Dibujo': [
      'Papelería',
      'Sketchbooks / Cuadernos de Dibujo',
    ],
    Agendas: ['Papelería', 'Agendas'],
    Fólderes: ['Oficina', 'Archivo'],

    'Borradores / Gomas de Borrar': ['Escolar', 'Borradores'],
    Borradores: ['Escolar', 'Borradores'],
    Reglas: ['Escolar', 'Reglas'],
    Escuadras: ['Escolar', 'Escuadras'],
    'Estuches Geométricos': ['Escolar', 'Estuches Geométricos'],
    'Lápices Escolares': ['Escolar', 'Lápices'],
    Lápices: ['Escolar', 'Lápices'],
    'Lápices de Colores': ['Escolar', 'Lápices'],
    Portaminas: ['Escolar', 'Portaminas'],
    Minas: ['Escolar', 'Minas'],
    Resaltadores: ['Escolar', 'Resaltadores'],
    Crayones: ['Escolar', 'Crayones'],
    Tizas: ['Escolar', 'Tizas'],
    Compases: ['Escolar', 'Compases'],

    'Sobres de Papel': ['Oficina', 'Sobres'],
    Sobres: ['Oficina', 'Sobres'],
    'Archivadores de Palanca': ['Oficina', 'Archivo'],
    'Carpetas / Trapper': ['Oficina', 'Archivo'],
    'Fundas Plásticas': ['Oficina', 'Archivo'],
    'Nepacos / Fastener': ['Oficina', 'Archivo'],
    'Clips y Sujetadores': ['Oficina', 'Organización'],
    'Organizadores & Bandejas': ['Oficina', 'Organización'],
    'Notas Adhesivas': ['Oficina', 'Organización'],
    Correctores: ['Oficina', 'Correctores'],
    'Marcadores de Pizarra': ['Oficina', 'Marcadores'],
    'Marcadores Permanentes': ['Oficina', 'Marcadores'],
    'Bolígrafos / Lapiceros Tradicionales': ['Oficina', 'Escritura'],
    'Bolígrafos / Lapiceros Gel': ['Oficina', 'Escritura'],
    'Bolígrafos / Lapiceros Borrables': ['Oficina', 'Escritura'],

    'Cintas Adhesivas': ['Manualidades', 'Cintas Adhesivas'],
    Pegamento: ['Manualidades', 'Pegamento'],
    'Goma EVA': ['Manualidades', 'Goma EVA'],
    Plastilinas: ['Manualidades', 'Plastilinas'],
    'Pistolas para Silicona': ['Manualidades', 'Pistolas para Silicona'],
    Tijeras: ['Manualidades', 'Tijeras'],
    'Cortadores / Estiletes': ['Manualidades', 'Cortadores / Estiletes'],

    Acuarelas: ['Arte y Diseño', 'Acuarelas'],
    Acrílicos: ['Arte y Diseño', 'Acrílicos'],
    'Pinturas al Óleo': ['Arte y Diseño', 'Pinturas al Óleo'],
    Pinceles: ['Arte y Diseño', 'Pinceles'],
    Lienzos: ['Arte y Diseño', 'Lienzos'],
    'Marcadores Artísticos': ['Arte y Diseño', 'Marcadores Artísticos'],
    'Micropuntas / Estilógrafos': ['Arte y Diseño', 'Micropuntas / Estilógrafos'],
    'Papel para Acuarela': ['Arte y Diseño', 'Papel para Acuarela'],
    'Papel para Dibujo': ['Arte y Diseño', 'Papel para Dibujo'],
    'Papel para Marcadores / Layout': [
      'Arte y Diseño',
      'Papel para Marcadores / Layout',
    ],
  };

  const crearRutaMenu = (menuTitulo, item) => {
    if (menuTitulo === 'Marcas') {
      return `/marca/${encodeURIComponent(item)}`;
    }

    if (rutasEspeciales[item]) {
      const [categoria, subcategoria] = rutasEspeciales[item];

      return `/tienda/${encodeURIComponent(categoria)}/${encodeURIComponent(
        subcategoria
      )}`;
    }

    return `/tienda/${encodeURIComponent(menuTitulo)}/${encodeURIComponent(
      item
    )}`;
  };

  const categoriasBusqueda = useMemo(() => {
    const mapa = new Map();

    productos.forEach((producto) => {
      const clave = `${producto.categoria}-${producto.subcategoria}`;

      if (!mapa.has(clave)) {
        mapa.set(clave, {
          categoria: producto.categoria,
          subcategoria: producto.subcategoria,
        });
      }
    });

    return Array.from(mapa.values());
  }, []);

  const texto = busqueda.toLowerCase().trim();

  const productosEncontrados = productos
    .filter((producto) => {
      if (!texto) return false;

      return (
        producto.nombre.toLowerCase().includes(texto) ||
        producto.marca.toLowerCase().includes(texto) ||
        producto.categoria.toLowerCase().includes(texto) ||
        producto.subcategoria.toLowerCase().includes(texto)
      );
    })
    .slice(0, 4);

  const categoriasEncontradas = categoriasBusqueda
    .filter((item) => {
      if (!texto) return false;

      return (
        item.categoria.toLowerCase().includes(texto) ||
        item.subcategoria.toLowerCase().includes(texto)
      );
    })
    .slice(0, 4);

  const enviarBusqueda = (e) => {
    e.preventDefault();

    if (busqueda.trim() === '') return;

    setBuscadorActivo(false);
    navigate(`/buscar?q=${encodeURIComponent(busqueda.trim())}`);
  };

  const limpiarBusqueda = () => {
    setBusqueda('');
    setBuscadorActivo(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#069486] text-white shadow-md">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-4 px-4 py-4 md:flex-nowrap md:justify-between md:gap-5 lg:px-6">
        <Link
          to="/home"
          className="flex shrink-0 items-center justify-center md:min-w-[165px] lg:min-w-[210px]"
        >
          <img
            src={logo}
            alt="Magnoletyc"
            className="h-[56px] w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)] md:h-[60px] lg:h-[70px]"
          />
        </Link>

        <div className="relative order-3 w-full min-w-0 max-w-[780px] md:order-none md:flex-1">
          <form onSubmit={enviarBusqueda}>
            <input
              type="text"
              placeholder="Buscar en Magnoletyc..."
              value={busqueda}
              onFocus={() => setBuscadorActivo(true)}
              onChange={(e) => {
                setBusqueda(e.target.value);
                setBuscadorActivo(true);
              }}
              className="w-full rounded-full bg-white px-6 py-3 pr-20 text-sm text-gray-800 outline-none placeholder:text-gray-500 focus:ring-2 focus:ring-[#17bebb] md:px-7 md:py-3.5 md:pr-24 md:text-base"
            />

            {busqueda && (
              <button
                type="button"
                onClick={limpiarBusqueda}
                className="absolute right-12 top-1/2 -translate-y-1/2 text-2xl text-gray-500 hover:text-gray-900 md:right-14"
              >
                ×
              </button>
            )}

            <button
              type="submit"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-gray-700 hover:text-[#17bebb] md:right-5"
            >
              🔍
            </button>
          </form>

          {buscadorActivo && busqueda.trim() !== '' && (
            <div className="absolute left-0 top-[58px] z-[60] w-full overflow-hidden rounded-[24px] bg-white text-gray-700 shadow-2xl ring-1 ring-black/5 md:top-[62px]">
              <div className="max-h-[560px] overflow-y-auto px-6 py-5">
                {categoriasEncontradas.length > 0 && (
                  <div className="mb-6">
                    <h3 className="mb-3 border-b border-gray-300 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Categorías
                    </h3>

                    <div className="space-y-3">
                      {categoriasEncontradas.map((item) => (
                        <Link
                          key={`${item.categoria}-${item.subcategoria}`}
                          to={`/tienda/${encodeURIComponent(
                            item.categoria
                          )}/${encodeURIComponent(item.subcategoria)}`}
                          onClick={() => setBuscadorActivo(false)}
                          className="group block"
                        >
                          <p className="text-base font-semibold text-gray-700 underline underline-offset-2 group-hover:text-[#17bebb]">
                            {item.subcategoria}
                          </p>

                          <p className="mt-0.5 text-sm text-gray-400">
                            en {item.categoria}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {productosEncontrados.length > 0 && (
                  <div>
                    <h3 className="mb-3 border-b border-gray-300 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Productos
                    </h3>

                    <div className="space-y-4">
                      {productosEncontrados.map((producto) => (
                        <Link
                          key={producto.id}
                          to={`/producto/${producto.id}`}
                          onClick={() => setBuscadorActivo(false)}
                          className="group flex items-center gap-4"
                        >
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded border border-gray-200 bg-white">
                            <img
                              src={producto.imagen}
                              alt={producto.nombre}
                              className="h-12 w-12 object-contain"
                            />
                          </div>

                          <div className="min-w-0">
                            <p className="line-clamp-1 text-base font-medium text-gray-700 group-hover:text-[#17bebb]">
                              {producto.nombre}
                            </p>

                            <p className="mt-0.5 text-sm text-gray-400">
                              {producto.categoria} » {producto.subcategoria}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {categoriasEncontradas.length === 0 &&
                  productosEncontrados.length === 0 && (
                    <p className="py-8 text-center text-gray-500">
                      No se encontraron resultados.
                    </p>
                  )}
              </div>

              <button
                type="button"
                onClick={enviarBusqueda}
                className="w-full border-t border-gray-200 bg-white px-6 py-4 text-center text-sm font-bold uppercase tracking-wide text-gray-500 transition hover:bg-gray-50 hover:text-[#17bebb]"
              >
                Ver todos los resultados
              </button>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-center gap-4 whitespace-nowrap text-sm font-semibold md:gap-4 lg:gap-5 lg:text-base">
          {usuarioActual ? (
            <>
              <Link to="/cuenta" className="hover:text-[#d6fff9]">
                Hola, {usuarioActual.nombre}
              </Link>

              {usuarioActual.rol === 'admin' && (
                <Link to="/admin" className="hover:text-[#d6fff9]">
                  Admin
                </Link>
              )}

              <button
                type="button"
                onClick={cerrarSesion}
                className="rounded-full bg-white/15 px-3 py-1.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#069486]"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/" className="hover:text-[#d6fff9]">
              Acceder
            </Link>
          )}

          <Link to="/lista-deseos" className="relative hover:text-[#d6fff9]">
            Wishlist ❤
            {totalDeseos > 0 && (
              <span className="absolute -right-4 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#17bebb] text-xs font-bold text-white">
                {totalDeseos}
              </span>
            )}
          </Link>

          <Link to="/carrito" className="relative hover:text-[#d6fff9]">
            Carrito 🛒
            {totalProductos > 0 && (
              <span
                key={totalProductos}
                className="absolute -right-4 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#17bebb] text-xs font-bold text-white"
              >
                {totalProductos}
              </span>
            )}
          </Link>
        </div>
      </div>

      <nav className="border-t border-white/10 bg-[#0f4953]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-1 gap-y-0 px-3 lg:justify-between lg:px-6">
          <Link
            to="/envios-la-paz"
            className="whitespace-nowrap px-2.5 py-3.5 text-[13px] font-semibold text-white/95 transition hover:text-[#7de2d1] md:px-3 md:py-4 md:text-[14px]"
          >
            Información
          </Link>

          <Link
            to="/contacto"
            className="whitespace-nowrap px-2.5 py-3.5 text-[13px] font-semibold text-white/95 transition hover:text-[#7de2d1] md:px-3 md:py-4 md:text-[14px]"
          >
            Contacto
          </Link>

          <Link
            to="/tienda?orden=novedades"
            className="whitespace-nowrap px-2.5 py-3.5 text-[13px] font-semibold text-white/95 transition hover:text-[#7de2d1] md:px-3 md:py-4 md:text-[14px]"
          >
            Novedades
          </Link>

          <Link
            to="/tienda?orden=ofertas"
            className="whitespace-nowrap px-2.5 py-3.5 text-[13px] font-semibold text-white/95 transition hover:text-[#7de2d1] md:px-3 md:py-4 md:text-[14px]"
          >
            Ofertas
          </Link>

          {categoriasMenu.map((menu) => (
            <div key={menu.titulo} className="group relative">
              <Link
                to={
                  menu.titulo === 'Marcas'
                    ? '/home'
                    : `/tienda/${encodeURIComponent(menu.titulo)}`
                }
                className="flex items-center whitespace-nowrap px-2.5 py-3.5 text-[13px] font-semibold text-white/95 transition hover:text-[#7de2d1] md:px-3 md:py-4 md:text-[14px]"
              >
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  {menu.titulo}
                  <ChevronDown />
                </span>
              </Link>

              {menu.tipo === 'simple' ? (
                <div className="pointer-events-none absolute left-0 top-full z-50 w-80 translate-y-2 rounded-b-lg bg-[#f4f4f4] p-5 text-gray-700 opacity-0 shadow-xl transition-all duration-200 delay-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-[600ms]">
                  <div className="space-y-4 text-base">
                    {menu.items.map((item) => (
                      <Link
                        key={item}
                        to={crearRutaMenu(menu.titulo, item)}
                        className="block hover:text-[#17bebb]"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="pointer-events-none fixed left-1/2 top-[190px] z-50 w-[calc(100vw-40px)] max-w-7xl -translate-x-1/2 translate-y-2 rounded-b-lg bg-[#f4f4f4] p-8 text-gray-600 opacity-0 shadow-xl transition-all duration-200 delay-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-[600ms] lg:top-[138px]">
                  <div
                    className={`grid gap-10 ${
                      menu.tipo === 'marcas' ? 'grid-cols-6' : 'grid-cols-5'
                    }`}
                  >
                    {menu.columnas.map((columna, index) => (
                      <div key={index}>
                        {columna.titulo && (
                          <h3 className="mb-4 text-lg font-bold text-gray-700">
                            {columna.titulo}
                          </h3>
                        )}

                        <div className="space-y-4">
                          {columna.items.map((item) => (
                            <Link
                              key={item}
                              to={crearRutaMenu(menu.titulo, item)}
                              className="block text-base hover:text-[#17bebb]"
                            >
                              {item}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Header;