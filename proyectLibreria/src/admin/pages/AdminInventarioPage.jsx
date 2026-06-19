import { useEffect, useMemo, useState } from 'react';

const API_URL = 'http://localhost:3000';

function AdminInventarioPage() {
  const [productos, setProductos] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [movimientos, setMovimientos] = useState([]);

  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('TODOS');
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const cargarDatos = async () => {
    try {
      setError('');
      setMensaje('');

      const respuestaProductos = await fetch(`${API_URL}/productos`);

      if (!respuestaProductos.ok) {
        throw new Error('No se pudieron cargar los productos.');
      }

      const datosProductos = await respuestaProductos.json();

      let respuestaStocks = await fetch(`${API_URL}/stock-sucursales/activos`);

      if (!respuestaStocks.ok) {
        respuestaStocks = await fetch(`${API_URL}/stock-sucursales`);
      }

      if (!respuestaStocks.ok) {
        throw new Error('No se pudieron cargar los stocks.');
      }

      const datosStocks = await respuestaStocks.json();

      let datosMovimientos = [];

      try {
        const respuestaMovimientos = await fetch(`${API_URL}/movimientos-inventario`);

        if (respuestaMovimientos.ok) {
          datosMovimientos = await respuestaMovimientos.json();
        }
      } catch {
        datosMovimientos = [];
      }

      setProductos(Array.isArray(datosProductos) ? datosProductos : []);
      setStocks(Array.isArray(datosStocks) ? datosStocks : []);
      setMovimientos(Array.isArray(datosMovimientos) ? datosMovimientos : []);
    } catch (err) {
      setError(err.message || 'Ocurrió un error al cargar el inventario.');
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const obtenerCategoriaProducto = (producto) => {
    return (
      producto.categoria_relacion?.nombre_categoria ||
      producto.categoria ||
      '-'
    );
  };

  const obtenerUnidadProducto = (producto) => {
    return (
      producto.unidad?.nombre_unidad ||
      producto.unidad?.nombre ||
      producto.unidad?.descripcion ||
      '-'
    );
  };

  const obtenerStockProducto = (idProducto) => {
    const registros = stocks.filter(
      (stock) => Number(stock.id_producto) === Number(idProducto) && Number(stock.activo) === 1
    );

    return registros.reduce((total, stock) => {
      return total + Number(stock.stock || 0);
    }, 0);
  };

  const obtenerEntradasProducto = (idProducto) => {
    return movimientos
      .filter(
        (movimiento) =>
          Number(movimiento.id_producto) === Number(idProducto) &&
          Number(movimiento.cantidad) > 0
      )
      .reduce((total, movimiento) => total + Number(movimiento.cantidad || 0), 0);
  };

  const obtenerSalidasProducto = (idProducto) => {
    return movimientos
      .filter(
        (movimiento) =>
          Number(movimiento.id_producto) === Number(idProducto) &&
          Number(movimiento.cantidad) < 0
      )
      .reduce((total, movimiento) => total + Math.abs(Number(movimiento.cantidad || 0)), 0);
  };

  const obtenerEstadoStock = (producto) => {
    const stockActual = obtenerStockProducto(producto.id_producto);
    const stockIdeal = Number(producto.stock_ideal || 0);

    if (stockIdeal <= 0) {
      return 'SIN_IDEAL';
    }

    if (stockActual <= 0) {
      return 'AGOTADO';
    }

    if (stockActual < stockIdeal) {
      return 'BAJO';
    }

    return 'NORMAL';
  };

  const productosInventario = useMemo(() => {
    return productos.map((producto) => {
      const stockActual = obtenerStockProducto(producto.id_producto);
      const entradas = obtenerEntradasProducto(producto.id_producto);
      const salidas = obtenerSalidasProducto(producto.id_producto);
      const estado = obtenerEstadoStock(producto);

      return {
        ...producto,
        stock_actual: stockActual,
        entradas,
        salidas,
        estado_stock: estado,
      };
    });
  }, [productos, stocks, movimientos]);

  const productosFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    return productosInventario.filter((producto) => {
      const categoria = obtenerCategoriaProducto(producto).toLowerCase();
      const unidad = obtenerUnidadProducto(producto).toLowerCase();

      const cumpleBusqueda =
        !texto ||
        producto.nombre?.toLowerCase().includes(texto) ||
        producto.marca?.toLowerCase().includes(texto) ||
        categoria.includes(texto) ||
        unidad.includes(texto) ||
        producto.codigo_barras?.toLowerCase().includes(texto) ||
        producto.codigo_mercado_virtual?.toLowerCase().includes(texto);

      const cumpleEstado =
        filtroEstado === 'TODOS' || producto.estado_stock === filtroEstado;

      return cumpleBusqueda && cumpleEstado;
    });
  }, [productosInventario, busqueda, filtroEstado]);

  const totalProductos = productosInventario.length;

  const totalStock = productosInventario.reduce((total, producto) => {
    return total + Number(producto.stock_actual || 0);
  }, 0);

  const productosBajoStock = productosInventario.filter((producto) => {
    return producto.estado_stock === 'BAJO' || producto.estado_stock === 'AGOTADO';
  }).length;

  const valorInventario = productosInventario.reduce((total, producto) => {
    return total + Number(producto.stock_actual || 0) * Number(producto.precio_compra || 0);
  }, 0);

  const movimientosProductoSeleccionado = useMemo(() => {
    if (!productoSeleccionado) {
      return [];
    }

    return movimientos
      .filter(
        (movimiento) =>
          Number(movimiento.id_producto) === Number(productoSeleccionado.id_producto)
      )
      .slice(0, 20);
  }, [movimientos, productoSeleccionado]);

  const stocksProductoSeleccionado = useMemo(() => {
    if (!productoSeleccionado) {
      return [];
    }

    return stocks.filter(
      (stock) => Number(stock.id_producto) === Number(productoSeleccionado.id_producto)
    );
  }, [stocks, productoSeleccionado]);

  const etiquetaEstado = (estado) => {
    if (estado === 'AGOTADO') {
      return (
        <span className="inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-600">
          Agotado
        </span>
      );
    }

    if (estado === 'BAJO') {
      return (
        <span className="inline-flex rounded-full bg-yellow-50 px-3 py-1 text-xs font-black text-yellow-700">
          Bajo
        </span>
      );
    }

    if (estado === 'NORMAL') {
      return (
        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-600">
          Normal
        </span>
      );
    }

    return (
      <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600">
        Sin ideal
      </span>
    );
  };

  const mostrarFecha = (fecha) => {
    if (!fecha) {
      return '-';
    }

    return new Date(fecha).toLocaleString();
  };

  return (
    <div className="space-y-6 overflow-x-hidden">
      <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-3xl font-black">Inventario</h1>
            <p className="mt-1 text-sm text-white/80">
              Consulta existencias, entradas, salidas, valor de inventario y productos con bajo stock.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={cargarDatos}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#0f4953] transition hover:bg-slate-100"
            >
              Actualizar inventario
            </button>
          </div>
        </div>
      </section>

      {mensaje && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-bold text-emerald-700">
          {mensaje}
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-bold text-red-700">
          {error}
        </div>
      )}

      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Productos</p>
          <p className="mt-2 text-3xl font-black text-slate-800">
            {totalProductos}
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Stock total</p>
          <p className="mt-2 text-3xl font-black text-[#069486]">
            {totalStock}
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Bajo stock</p>
          <p className="mt-2 text-3xl font-black text-red-500">
            {productosBajoStock}
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Valor inventario</p>
          <p className="mt-2 text-3xl font-black text-slate-800">
            Bs {valorInventario.toFixed(2)}
          </p>
        </div>
      </section>

      <section className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-800">
                Resumen de inventario
              </h2>
              <p className="text-sm text-slate-500">
                Entradas por compras y salidas por ventas.
              </p>
            </div>

            <div className="flex w-full flex-col gap-2 xl:max-w-xl xl:flex-row">
              <select
                value={filtroEstado}
                onChange={(e) => setFiltroEstado(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              >
                <option value="TODOS">Todos</option>
                <option value="NORMAL">Stock normal</option>
                <option value="BAJO">Stock bajo</option>
                <option value="AGOTADO">Agotados</option>
                <option value="SIN_IDEAL">Sin stock ideal</option>
              </select>

              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar producto, marca, categoría o código..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              />
            </div>
          </div>

          <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full table-fixed text-left text-sm">
              <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                <tr>
                  <th className="w-[22%] px-3 py-3">Producto</th>
                  <th className="w-[10%] px-3 py-3">Categoría</th>
                  <th className="w-[9%] px-3 py-3">P. compra</th>
                  <th className="w-[8%] px-3 py-3">Margen</th>
                  <th className="w-[9%] px-3 py-3">P. venta</th>
                  <th className="w-[8%] px-3 py-3">Ideal</th>
                  <th className="w-[8%] px-3 py-3">Entradas</th>
                  <th className="w-[8%] px-3 py-3">Salidas</th>
                  <th className="w-[8%] px-3 py-3">Stock</th>
                  <th className="w-[10%] px-3 py-3">Estado</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {productosFiltrados.map((producto) => (
                  <tr
                    key={producto.id_producto}
                    onClick={() => setProductoSeleccionado(producto)}
                    className="cursor-pointer transition hover:bg-slate-50"
                  >
                    <td className="px-3 py-3 align-top">
                      <p className="line-clamp-2 font-black text-slate-800">
                        {producto.nombre}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {producto.marca || 'Sin marca'} | {obtenerUnidadProducto(producto)}
                      </p>
                    </td>

                    <td className="break-words px-3 py-3 align-top text-slate-600">
                      {obtenerCategoriaProducto(producto)}
                    </td>

                    <td className="px-3 py-3 align-top font-bold text-slate-700">
                      Bs {Number(producto.precio_compra || 0).toFixed(2)}
                    </td>

                    <td className="px-3 py-3 align-top text-slate-600">
                      {Number(producto.margen_ganancia || 0).toFixed(2)}%
                    </td>

                    <td className="px-3 py-3 align-top font-black text-[#069486]">
                      Bs {Number(producto.precio_venta || 0).toFixed(2)}
                    </td>

                    <td className="px-3 py-3 align-top text-slate-600">
                      {producto.stock_ideal || 0}
                    </td>

                    <td className="px-3 py-3 align-top font-bold text-emerald-600">
                      +{producto.entradas}
                    </td>

                    <td className="px-3 py-3 align-top font-bold text-red-500">
                      -{producto.salidas}
                    </td>

                    <td className="px-3 py-3 align-top font-black text-slate-800">
                      {producto.stock_actual}
                    </td>

                    <td className="px-3 py-3 align-top">
                      {etiquetaEstado(producto.estado_stock)}
                    </td>
                  </tr>
                ))}

                {productosFiltrados.length === 0 && (
                  <tr>
                    <td
                      colSpan="10"
                      className="px-4 py-10 text-center text-slate-500"
                    >
                      No se encontraron productos en inventario.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-black text-slate-800">
              Detalle del producto
            </h2>

            {!productoSeleccionado ? (
              <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                Selecciona un producto de la tabla para ver su stock y movimientos.
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl bg-[#069486]/10 p-4">
                  <p className="font-black text-[#0f4953]">
                    {productoSeleccionado.nombre}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {obtenerCategoriaProducto(productoSeleccionado)} |{' '}
                    {productoSeleccionado.marca || 'Sin marca'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-black uppercase text-slate-500">
                      Stock actual
                    </p>
                    <p className="mt-1 text-2xl font-black text-[#069486]">
                      {productoSeleccionado.stock_actual}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-black uppercase text-slate-500">
                      Stock ideal
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-800">
                      {productoSeleccionado.stock_ideal || 0}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-black text-slate-700">
                    Stock por sucursal
                  </h3>

                  <div className="space-y-2">
                    {stocksProductoSeleccionado.map((stock) => (
                      <div
                        key={stock.id_stock}
                        className="rounded-2xl border border-slate-100 bg-slate-50 p-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="font-black text-slate-800">
                              {stock.nombre_sucursal}
                            </p>
                            <p className="text-xs text-slate-500">
                              Área: {stock.area || '-'}
                            </p>
                          </div>

                          <p className="text-xl font-black text-[#069486]">
                            {stock.stock}
                          </p>
                        </div>
                      </div>
                    ))}

                    {stocksProductoSeleccionado.length === 0 && (
                      <p className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-500">
                        Este producto todavía no tiene stock registrado.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-black text-slate-800">
              Últimos movimientos
            </h2>

            {!productoSeleccionado ? (
              <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                Selecciona un producto para ver sus últimos movimientos.
              </p>
            ) : (
              <div className="mt-4 max-h-[420px] space-y-3 overflow-y-auto pr-1">
                {movimientosProductoSeleccionado.map((movimiento) => (
                  <div
                    key={movimiento.id_movimiento}
                    className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-black text-slate-800">
                          {movimiento.motivo}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {mostrarFecha(movimiento.fecha)}
                        </p>
                      </div>

                      <span
                        className={
                          Number(movimiento.cantidad) >= 0
                            ? 'rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-600'
                            : 'rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-600'
                        }
                      >
                        {Number(movimiento.cantidad) >= 0
                          ? `+${movimiento.cantidad}`
                          : movimiento.cantidad}
                      </span>
                    </div>
                  </div>
                ))}

                {movimientosProductoSeleccionado.length === 0 && (
                  <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                    Este producto todavía no tiene movimientos.
                  </p>
                )}
              </div>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}

export default AdminInventarioPage;