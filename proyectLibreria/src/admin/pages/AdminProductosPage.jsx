import { useEffect, useMemo, useState } from 'react';

const API_URL = 'http://localhost:3000';

function AdminProductosPage() {
  const [productos, setProductos] = useState([]);
  const [unidades, setUnidades] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const [busqueda, setBusqueda] = useState('');
  const [productoEditando, setProductoEditando] = useState(null);

  const [formulario, setFormulario] = useState({
    nombre: '',
    precio_compra: '',
    margen_ganancia: '',
    precio_venta: '',
    iva: 0,
    stock_ideal: 0,
    imagen: '',
    id_categoria: '',
    marca: '',
    codigo_mercado_virtual: '',
    codigo_barras: '',
    id_unidad: '',
  });

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const cargarDatos = async () => {
    try {
      setError('');

      const respuestaProductos = await fetch(`${API_URL}/productos`);

      if (!respuestaProductos.ok) {
        throw new Error('No se pudieron cargar los productos.');
      }

      const datosProductos = await respuestaProductos.json();

      let respuestaUnidades = await fetch(`${API_URL}/unidades/activos`);

      if (!respuestaUnidades.ok) {
        respuestaUnidades = await fetch(`${API_URL}/unidades`);
      }

      if (!respuestaUnidades.ok) {
        throw new Error('No se pudieron cargar las unidades.');
      }

      const datosUnidades = await respuestaUnidades.json();

      let respuestaCategorias = await fetch(`${API_URL}/categorias/activas`);

      if (!respuestaCategorias.ok) {
        respuestaCategorias = await fetch(`${API_URL}/categorias`);
      }

      if (!respuestaCategorias.ok) {
        throw new Error('No se pudieron cargar las categorías.');
      }

      const datosCategorias = await respuestaCategorias.json();

      setProductos(datosProductos);
      setUnidades(datosUnidades);
      setCategorias(datosCategorias);
    } catch (err) {
      setError(err.message || 'Ocurrió un error al cargar los datos.');
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const obtenerNombreCategoria = (categoria) => {
    return (
      categoria?.nombre_categoria ||
      categoria?.nombre ||
      categoria?.descripcion ||
      '-'
    );
  };

  const obtenerCategoriaProducto = (producto) => {
    return (
      producto.categoria_relacion?.nombre_categoria ||
      producto.categoria ||
      '-'
    );
  };

  const productosFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    if (!texto) {
      return productos;
    }

    return productos.filter((producto) => {
      const categoriaTexto = obtenerCategoriaProducto(producto);

      return (
        producto.nombre?.toLowerCase().includes(texto) ||
        producto.marca?.toLowerCase().includes(texto) ||
        categoriaTexto?.toLowerCase().includes(texto) ||
        producto.codigo_barras?.toLowerCase().includes(texto) ||
        producto.codigo_mercado_virtual?.toLowerCase().includes(texto)
      );
    });
  }, [busqueda, productos]);

  const totalProductos = productos.length;
  const productosActivos = productos.filter((p) => Number(p.activo) === 1).length;
  const productosInactivos = productos.filter((p) => Number(p.activo) === 0).length;

  const calcularPrecioVenta = (precioCompra, margenGanancia) => {
    const compra = Number(precioCompra || 0);
    const margen = Number(margenGanancia || 0);
    const precioVenta = compra + (compra * margen) / 100;

    return Number(precioVenta.toFixed(2));
  };

  const manejarCambio = (campo, valor) => {
    const nuevoFormulario = {
      ...formulario,
      [campo]: valor,
    };

    if (campo === 'precio_compra' || campo === 'margen_ganancia') {
      const nuevoPrecioVenta = calcularPrecioVenta(
        campo === 'precio_compra' ? valor : nuevoFormulario.precio_compra,
        campo === 'margen_ganancia' ? valor : nuevoFormulario.margen_ganancia
      );

      nuevoFormulario.precio_venta = nuevoPrecioVenta;
    }

    setFormulario(nuevoFormulario);
  };

  const limpiarFormulario = () => {
    setProductoEditando(null);
    setFormulario({
      nombre: '',
      precio_compra: '',
      margen_ganancia: '',
      precio_venta: '',
      iva: 0,
      stock_ideal: 0,
      imagen: '',
      id_categoria: '',
      marca: '',
      codigo_mercado_virtual: '',
      codigo_barras: '',
      id_unidad: '',
    });
    setMensaje('');
    setError('');
  };

  const editarProducto = (producto) => {
    setProductoEditando(producto);

    setFormulario({
      nombre: producto.nombre || '',
      precio_compra: Number(producto.precio_compra || 0),
      margen_ganancia: Number(producto.margen_ganancia || 0),
      precio_venta: Number(producto.precio_venta || 0),
      iva: Number(producto.iva || 0),
      stock_ideal: Number(producto.stock_ideal || 0),
      imagen: producto.imagen || '',
      id_categoria: producto.id_categoria || '',
      marca: producto.marca || '',
      codigo_mercado_virtual: producto.codigo_mercado_virtual || '',
      codigo_barras: producto.codigo_barras || '',
      id_unidad: producto.id_unidad || '',
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const guardarProducto = async () => {
    try {
      setCargando(true);
      setMensaje('');
      setError('');

      if (!formulario.nombre.trim()) {
        throw new Error('El nombre del producto es obligatorio.');
      }

      if (!formulario.id_unidad) {
        throw new Error('Selecciona una unidad.');
      }

      if (!formulario.id_categoria) {
        throw new Error('Selecciona una categoría.');
      }

      if (Number(formulario.precio_compra) < 0) {
        throw new Error('El precio de compra no puede ser negativo.');
      }

      const cuerpo = {
        nombre: formulario.nombre,
        precio_compra: Number(formulario.precio_compra || 0),
        margen_ganancia: Number(formulario.margen_ganancia || 0),
        precio_venta: Number(formulario.precio_venta || 0),
        iva: Number(formulario.iva || 0),
        stock_ideal: Number(formulario.stock_ideal || 0),
        imagen: formulario.imagen,
        id_categoria: Number(formulario.id_categoria),
        marca: formulario.marca,
        codigo_mercado_virtual: formulario.codigo_mercado_virtual,
        codigo_barras: formulario.codigo_barras,
        id_unidad: Number(formulario.id_unidad),
      };

      const url = productoEditando
        ? `${API_URL}/productos/${productoEditando.id_producto}`
        : `${API_URL}/productos`;

      const metodo = productoEditando ? 'PATCH' : 'POST';

      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cuerpo),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || 'No se pudo guardar el producto.'
        );
      }

      setMensaje(
        productoEditando
          ? `Producto "${datos.nombre}" actualizado correctamente.`
          : `Producto "${datos.nombre}" creado correctamente.`
      );

      limpiarFormulario();
      await cargarDatos();
    } catch (err) {
      setError(err.message || 'Ocurrió un error al guardar el producto.');
    } finally {
      setCargando(false);
    }
  };

  const cambiarEstadoProducto = async (producto) => {
    try {
      setMensaje('');
      setError('');

      const accion = Number(producto.activo) === 1 ? 'desactivar' : 'activar';

      const respuesta = await fetch(
        `${API_URL}/productos/${producto.id_producto}/${accion}`,
        {
          method: 'PATCH',
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || 'No se pudo cambiar el estado.'
        );
      }

      setMensaje(datos.mensaje || 'Estado actualizado correctamente.');
      await cargarDatos();
    } catch (err) {
      setError(err.message || 'Ocurrió un error al cambiar el estado.');
    }
  };

  const obtenerNombreUnidad = (unidad) => {
    return (
      unidad?.nombre_unidad ||
      unidad?.nombre ||
      unidad?.descripcion ||
      unidad?.unidad ||
      '-'
    );
  };

  const obtenerUnidadProducto = (producto) => {
    return (
      producto.unidad?.nombre_unidad ||
      producto.unidad?.nombre ||
      producto.unidad?.descripcion ||
      producto.unidad?.unidad ||
      '-'
    );
  };

  return (
    <div className="space-y-6 overflow-x-hidden">
      <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-3xl font-black">Productos</h1>
            <p className="mt-1 text-sm text-white/80">
              Administra productos, precios, margen de ganancia, unidades,
              categorías, marcas y códigos.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={limpiarFormulario}
              className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0f4953]"
            >
              Nuevo producto
            </button>

            <button
              type="button"
              onClick={cargarDatos}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#0f4953] transition hover:bg-slate-100"
            >
              Actualizar lista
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

      <section className="grid min-w-0 gap-5 xl:grid-cols-[420px_minmax(0,1fr)]">
        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-black text-slate-800">
            {productoEditando ? 'Editar producto' : 'Nuevo producto'}
          </h2>

          {productoEditando && (
            <div className="mb-4 rounded-2xl bg-[#069486]/10 px-4 py-3 text-sm font-bold text-[#069486]">
              Editando: {productoEditando.nombre}
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                Nombre del producto
              </label>
              <input
                type="text"
                value={formulario.nombre}
                onChange={(e) => manejarCambio('nombre', e.target.value)}
                placeholder="Ej. Papel bond carta 75 gr"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Precio compra
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formulario.precio_compra}
                  onChange={(e) =>
                    manejarCambio('precio_compra', e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Margen %
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formulario.margen_ganancia}
                  onChange={(e) =>
                    manejarCambio('margen_ganancia', e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Precio venta
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formulario.precio_venta}
                  onChange={(e) =>
                    manejarCambio('precio_venta', e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-[#069486] outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  IVA
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formulario.iva}
                  onChange={(e) => manejarCambio('iva', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Stock ideal
                </label>
                <input
                  type="number"
                  min="0"
                  value={formulario.stock_ideal}
                  onChange={(e) =>
                    manejarCambio('stock_ideal', e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Unidad
                </label>
                <select
                  value={formulario.id_unidad}
                  onChange={(e) => manejarCambio('id_unidad', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                >
                  <option value="">Seleccionar</option>
                  {unidades.map((unidad) => (
                    <option key={unidad.id_unidad} value={unidad.id_unidad}>
                      {obtenerNombreUnidad(unidad)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Categoría
                </label>
                <select
                  value={formulario.id_categoria}
                  onChange={(e) => manejarCambio('id_categoria', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                >
                  <option value="">Seleccionar</option>
                  {categorias.map((categoria) => (
                    <option
                      key={categoria.id_categoria}
                      value={categoria.id_categoria}
                    >
                      {obtenerNombreCategoria(categoria)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Marca
                </label>
                <input
                  type="text"
                  value={formulario.marca}
                  onChange={(e) => manejarCambio('marca', e.target.value)}
                  placeholder="Ej. Artwork"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                Imagen
              </label>
              <input
                type="text"
                value={formulario.imagen}
                onChange={(e) => manejarCambio('imagen', e.target.value)}
                placeholder="/img/img1.jpg"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Código mercado virtual
                </label>
                <input
                  type="text"
                  value={formulario.codigo_mercado_virtual}
                  onChange={(e) =>
                    manejarCambio('codigo_mercado_virtual', e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Código barras
                </label>
                <input
                  type="text"
                  value={formulario.codigo_barras}
                  onChange={(e) =>
                    manejarCambio('codigo_barras', e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>
            </div>

            <div className="grid gap-3 pt-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={guardarProducto}
                disabled={cargando}
                className="rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cargando
                  ? 'Guardando...'
                  : productoEditando
                    ? 'Actualizar'
                    : 'Guardar'}
              </button>

              <button
                type="button"
                onClick={limpiarFormulario}
                className="rounded-2xl bg-slate-100 px-5 py-3 text-sm font-black text-slate-600 transition hover:bg-slate-200"
              >
                Limpiar
              </button>
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Total productos</p>
              <p className="mt-2 text-3xl font-black text-slate-800">
                {totalProductos}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Activos</p>
              <p className="mt-2 text-3xl font-black text-[#069486]">
                {productosActivos}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Inactivos</p>
              <p className="mt-2 text-3xl font-black text-red-500">
                {productosInactivos}
              </p>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-800">
                  Lista de productos
                </h2>
                <p className="text-sm text-slate-500">
                  Busca, edita o cambia el estado de tus productos.
                </p>
              </div>

              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar producto, marca, categoría o código..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20 xl:max-w-md"
              />
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                  <tr>
                    <th className="w-[24%] px-3 py-3">Producto</th>
                    <th className="w-[10%] px-3 py-3">Categoría</th>
                    <th className="w-[9%] px-3 py-3">Unidad</th>
                    <th className="w-[10%] px-3 py-3">P. compra</th>
                    <th className="w-[8%] px-3 py-3">Margen</th>
                    <th className="w-[10%] px-3 py-3">P. venta</th>
                    <th className="w-[7%] px-3 py-3">Stock</th>
                    <th className="w-[12%] px-3 py-3">Códigos</th>
                    <th className="w-[10%] px-3 py-3 text-center">Acciones</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {productosFiltrados.map((producto) => (
                    <tr
                      key={producto.id_producto}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-3 py-3 align-top">
                        <p className="line-clamp-2 font-black text-slate-800">
                          {producto.nombre}
                        </p>

                        <div className="mt-2">
                          {Number(producto.activo) === 1 ? (
                            <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-600">
                              Activo
                            </span>
                          ) : (
                            <span className="inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-600">
                              Inactivo
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="break-words px-3 py-3 align-top text-slate-600">
                        {obtenerCategoriaProducto(producto)}
                      </td>

                      <td className="break-words px-3 py-3 align-top text-slate-600">
                        {obtenerUnidadProducto(producto)}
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
                        {producto.stock_ideal}
                      </td>

                      <td className="break-words px-3 py-3 align-top text-xs text-slate-500">
                        <p>MV: {producto.codigo_mercado_virtual || '-'}</p>
                        <p>Barra: {producto.codigo_barras || '-'}</p>
                      </td>

                      <td className="px-3 py-3 align-top">
                        <div className="grid gap-2">
                          <button
                            type="button"
                            onClick={() => editarProducto(producto)}
                            className="w-full rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-700 transition hover:bg-slate-200"
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            onClick={() => cambiarEstadoProducto(producto)}
                            className={
                              Number(producto.activo) === 1
                                ? 'w-full rounded-xl bg-red-50 px-3 py-2 text-xs font-black text-red-600 transition hover:bg-red-100'
                                : 'w-full rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-600 transition hover:bg-emerald-100'
                            }
                          >
                            {Number(producto.activo) === 1
                              ? 'Desactivar'
                              : 'Activar'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {productosFiltrados.length === 0 && (
                    <tr>
                      <td
                        colSpan="9"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        No se encontraron productos.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminProductosPage;