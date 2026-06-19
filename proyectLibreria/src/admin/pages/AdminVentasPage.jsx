import { useEffect, useMemo, useState } from 'react';

const API_URL = 'http://localhost:3000';

function AdminVentasPage() {
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [ventas, setVentas] = useState([]);

  const [busquedaProducto, setBusquedaProducto] = useState('');
  const [busquedaVenta, setBusquedaVenta] = useState('');

  const [formulario, setFormulario] = useState({
    id_cliente: '',
    descuento: 0,
    observacion: '',
  });

  const [items, setItems] = useState([]);

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const cargarDatos = async () => {
    try {
      setError('');

      let respuestaClientes = await fetch(`${API_URL}/clientes/activos`);

      if (!respuestaClientes.ok) {
        respuestaClientes = await fetch(`${API_URL}/clientes`);
      }

      if (!respuestaClientes.ok) {
        throw new Error('No se pudieron cargar los clientes.');
      }

      const datosClientes = await respuestaClientes.json();

      let respuestaProductos = await fetch(`${API_URL}/productos/activos`);

      if (!respuestaProductos.ok) {
        respuestaProductos = await fetch(`${API_URL}/productos`);
      }

      if (!respuestaProductos.ok) {
        throw new Error('No se pudieron cargar los productos.');
      }

      const datosProductos = await respuestaProductos.json();

      let datosVentas = [];

      try {
        const respuestaVentas = await fetch(`${API_URL}/ventas`);

        if (respuestaVentas.ok) {
          datosVentas = await respuestaVentas.json();
        }
      } catch {
        datosVentas = [];
      }

      setClientes(datosClientes.filter((cliente) => Number(cliente.activo) === 1));
      setProductos(datosProductos.filter((producto) => Number(producto.activo) === 1));
      setVentas(Array.isArray(datosVentas) ? datosVentas : []);
    } catch (err) {
      setError(err.message || 'Ocurrió un error al cargar los datos.');
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const productosFiltrados = useMemo(() => {
    const texto = busquedaProducto.toLowerCase().trim();

    if (!texto) {
      return productos.slice(0, 8);
    }

    return productos.filter((producto) => {
      return (
        producto.nombre?.toLowerCase().includes(texto) ||
        producto.marca?.toLowerCase().includes(texto) ||
        producto.categoria_relacion?.nombre_categoria?.toLowerCase().includes(texto) ||
        producto.categoria?.toLowerCase().includes(texto) ||
        producto.codigo_barras?.toLowerCase().includes(texto) ||
        producto.codigo_mercado_virtual?.toLowerCase().includes(texto)
      );
    });
  }, [busquedaProducto, productos]);

  const ventasFiltradas = useMemo(() => {
    const texto = busquedaVenta.toLowerCase().trim();

    if (!texto) {
      return ventas;
    }

    return ventas.filter((venta) => {
      return (
        String(venta.id_venta || '').includes(texto) ||
        venta.cliente?.nombre?.toLowerCase().includes(texto) ||
        venta.cliente?.razon_social?.toLowerCase().includes(texto)
      );
    });
  }, [busquedaVenta, ventas]);

  const clienteSeleccionado = clientes.find(
    (cliente) => Number(cliente.id_cliente) === Number(formulario.id_cliente)
  );

  const subtotal = items.reduce((acumulado, item) => {
    return acumulado + Number(item.cantidad) * Number(item.precio_unitario);
  }, 0);

  const descuento = Number(formulario.descuento || 0);
  const total = Math.max(subtotal - descuento, 0);

  const manejarCambio = (campo, valor) => {
    setFormulario({
      ...formulario,
      [campo]: valor,
    });
  };

  const agregarProducto = (producto) => {
    setMensaje('');
    setError('');

    const existe = items.find(
      (item) => Number(item.id_producto) === Number(producto.id_producto)
    );

    if (existe) {
      const nuevosItems = items.map((item) => {
        if (Number(item.id_producto) === Number(producto.id_producto)) {
          return {
            ...item,
            cantidad: Number(item.cantidad) + 1,
          };
        }

        return item;
      });

      setItems(nuevosItems);
      return;
    }

    const nuevoItem = {
      id_producto: producto.id_producto,
      nombre: producto.nombre,
      cantidad: 1,
      precio_unitario: Number(producto.precio_venta || 0),
      costo_unitario: Number(producto.precio_compra || 0),
      subtotal: Number(producto.precio_venta || 0),
    };

    setItems([...items, nuevoItem]);
  };

  const cambiarItem = (id_producto, campo, valor) => {
    const nuevosItems = items.map((item) => {
      if (Number(item.id_producto) === Number(id_producto)) {
        const itemActualizado = {
          ...item,
          [campo]: valor,
        };

        const cantidad = Number(itemActualizado.cantidad || 0);
        const precioUnitario = Number(itemActualizado.precio_unitario || 0);

        itemActualizado.subtotal = cantidad * precioUnitario;

        return itemActualizado;
      }

      return item;
    });

    setItems(nuevosItems);
  };

  const quitarItem = (id_producto) => {
    setItems(
      items.filter((item) => Number(item.id_producto) !== Number(id_producto))
    );
  };

  const limpiarVenta = () => {
    setFormulario({
      id_cliente: '',
      descuento: 0,
      observacion: '',
    });

    setItems([]);
    setBusquedaProducto('');
    setMensaje('');
    setError('');
  };

  const guardarVenta = async () => {
    try {
      setCargando(true);
      setMensaje('');
      setError('');

      if (!formulario.id_cliente) {
        throw new Error('Selecciona un cliente.');
      }

      if (items.length === 0) {
        throw new Error('Agrega al menos un producto a la venta.');
      }

      const itemsInvalidos = items.some(
        (item) => Number(item.cantidad) <= 0 || Number(item.precio_unitario) < 0
      );

      if (itemsInvalidos) {
        throw new Error('Revisa las cantidades y precios de los productos.');
      }

      const usuarioGuardado = localStorage.getItem('usuario');
      const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;

      const cuerpo = {
        id_cliente: Number(formulario.id_cliente),
        id_usuario: Number(usuario?.id_usuario || 1),
        descuento: Number(formulario.descuento || 0),
        observacion: formulario.observacion.trim(),
        detalles: items.map((item) => ({
          id_producto: Number(item.id_producto),
          cantidad: Number(item.cantidad),
          precio_unitario: Number(item.precio_unitario),
          costo_unitario: Number(item.costo_unitario || 0),
        })),
      };

      const respuesta = await fetch(`${API_URL}/ventas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cuerpo),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || 'No se pudo guardar la venta.'
        );
      }

      setMensaje(`Venta N° ${datos.id_venta || ''} guardada correctamente.`);
      limpiarVenta();
      await cargarDatos();
    } catch (err) {
      setError(err.message || 'Ocurrió un error al guardar la venta.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="space-y-6 overflow-x-hidden">
      <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-3xl font-black">Ventas</h1>
            <p className="mt-1 text-sm text-white/80">
              Registra ventas, selecciona clientes, agrega productos y calcula el total.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={limpiarVenta}
              className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0f4953]"
            >
              Nueva venta
            </button>

            <button
              type="button"
              onClick={cargarDatos}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#0f4953] transition hover:bg-slate-100"
            >
              Actualizar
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
        <div className="space-y-5">
          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-black text-slate-800">
              Datos de venta
            </h2>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Cliente
                </label>
                <select
                  value={formulario.id_cliente}
                  onChange={(e) => manejarCambio('id_cliente', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                >
                  <option value="">Seleccionar cliente</option>
                  {clientes.map((cliente) => (
                    <option key={cliente.id_cliente} value={cliente.id_cliente}>
                      {cliente.nombre} - {cliente.nit || 'Sin NIT'}
                    </option>
                  ))}
                </select>
              </div>

              {clienteSeleccionado && (
                <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                  <p>
                    <span className="font-black">Razón social:</span>{' '}
                    {clienteSeleccionado.razon_social || '-'}
                  </p>
                  <p>
                    <span className="font-black">NIT/CI:</span>{' '}
                    {clienteSeleccionado.nit || '-'}
                  </p>
                  <p>
                    <span className="font-black">Celular:</span>{' '}
                    {clienteSeleccionado.celular || '-'}
                  </p>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Descuento total Bs
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formulario.descuento}
                  onChange={(e) => manejarCambio('descuento', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Observación
                </label>
                <textarea
                  value={formulario.observacion}
                  onChange={(e) => manejarCambio('observacion', e.target.value)}
                  rows="3"
                  placeholder="Ej. Venta al contado"
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-black text-slate-800">
              Buscar productos
            </h2>

            <input
              type="text"
              value={busquedaProducto}
              onChange={(e) => setBusquedaProducto(e.target.value)}
              placeholder="Buscar producto, código, marca o categoría..."
              className="mb-4 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
            />

            <div className="max-h-[430px] space-y-3 overflow-y-auto pr-1">
              {productosFiltrados.map((producto) => (
                <div
                  key={producto.id_producto}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <p className="font-black text-slate-800">{producto.nombre}</p>
                  <p className="text-xs text-slate-500">
                    {producto.categoria_relacion?.nombre_categoria ||
                      producto.categoria ||
                      'Sin categoría'}{' '}
                    | {producto.marca || 'Sin marca'}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="text-lg font-black text-[#069486]">
                      Bs {Number(producto.precio_venta || 0).toFixed(2)}
                    </p>

                    <button
                      type="button"
                      onClick={() => agregarProducto(producto)}
                      className="rounded-xl bg-[#069486] px-4 py-2 text-xs font-black text-white transition hover:bg-[#0f4953]"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              ))}

              {productosFiltrados.length === 0 && (
                <p className="rounded-2xl bg-slate-50 p-4 text-center text-sm text-slate-500">
                  No se encontraron productos.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Subtotal</p>
              <p className="mt-2 text-3xl font-black text-slate-800">
                Bs {subtotal.toFixed(2)}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Descuento</p>
              <p className="mt-2 text-3xl font-black text-red-500">
                Bs {descuento.toFixed(2)}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Total</p>
              <p className="mt-2 text-3xl font-black text-[#069486]">
                Bs {total.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-800">
                  Detalle de venta
                </h2>
                <p className="text-sm text-slate-500">
                  Productos agregados a la venta actual.
                </p>
              </div>

              <button
                type="button"
                onClick={guardarVenta}
                disabled={cargando}
                className="rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cargando ? 'Guardando...' : 'Guardar venta'}
              </button>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                  <tr>
                    <th className="w-[34%] px-3 py-3">Producto</th>
                    <th className="w-[16%] px-3 py-3">Cantidad</th>
                    <th className="w-[18%] px-3 py-3">Precio</th>
                    <th className="w-[18%] px-3 py-3">Subtotal</th>
                    <th className="w-[14%] px-3 py-3 text-center">Quitar</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {items.map((item) => (
                    <tr key={item.id_producto} className="transition hover:bg-slate-50">
                      <td className="break-words px-3 py-3 font-black text-slate-800">
                        {item.nombre}
                      </td>

                      <td className="px-3 py-3">
                        <input
                          type="number"
                          min="1"
                          value={item.cantidad}
                          onChange={(e) =>
                            cambiarItem(
                              item.id_producto,
                              'cantidad',
                              e.target.value
                            )
                          }
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#069486]"
                        />
                      </td>

                      <td className="px-3 py-3">
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.precio_unitario}
                          onChange={(e) =>
                            cambiarItem(
                              item.id_producto,
                              'precio_unitario',
                              e.target.value
                            )
                          }
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-[#069486] outline-none focus:border-[#069486]"
                        />
                      </td>

                      <td className="px-3 py-3 font-black text-slate-700">
                        Bs {Number(item.subtotal || 0).toFixed(2)}
                      </td>

                      <td className="px-3 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => quitarItem(item.id_producto)}
                          className="rounded-xl bg-red-50 px-3 py-2 text-xs font-black text-red-600 transition hover:bg-red-100"
                        >
                          Quitar
                        </button>
                      </td>
                    </tr>
                  ))}

                  {items.length === 0 && (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        Todavía no agregaste productos a la venta.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-800">
                  Ventas registradas
                </h2>
                <p className="text-sm text-slate-500">
                  Últimas ventas guardadas en el sistema.
                </p>
              </div>

              <input
                type="text"
                value={busquedaVenta}
                onChange={(e) => setBusquedaVenta(e.target.value)}
                placeholder="Buscar venta o cliente..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20 xl:max-w-md"
              />
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                  <tr>
                    <th className="w-[15%] px-3 py-3">N°</th>
                    <th className="w-[35%] px-3 py-3">Cliente</th>
                    <th className="w-[20%] px-3 py-3">Fecha</th>
                    <th className="w-[15%] px-3 py-3">Total</th>
                    <th className="w-[15%] px-3 py-3">Estado</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {ventasFiltradas.map((venta) => (
                    <tr key={venta.id_venta} className="transition hover:bg-slate-50">
                      <td className="px-3 py-3 font-black text-slate-800">
                        {venta.id_venta}
                      </td>

                      <td className="break-words px-3 py-3 text-slate-600">
                        {venta.cliente?.nombre ||
                          venta.cliente?.razon_social ||
                          '-'}
                      </td>

                      <td className="px-3 py-3 text-slate-600">
                        {venta.fecha_venta
                          ? new Date(venta.fecha_venta).toLocaleDateString()
                          : venta.fecha
                            ? new Date(venta.fecha).toLocaleDateString()
                            : '-'}
                      </td>

                      <td className="px-3 py-3 font-black text-[#069486]">
                        Bs {Number(venta.total || 0).toFixed(2)}
                      </td>

                      <td className="px-3 py-3">
                        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-600">
                          Registrada
                        </span>
                      </td>
                    </tr>
                  ))}

                  {ventasFiltradas.length === 0 && (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        No se encontraron ventas registradas.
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

export default AdminVentasPage;