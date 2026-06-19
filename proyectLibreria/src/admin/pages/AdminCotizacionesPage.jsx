import { useEffect, useMemo, useState } from 'react';

const API_URL = 'http://localhost:3000';

function AdminCotizacionesPage() {
  const usuarioGuardado = localStorage.getItem('usuario');
  const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;

  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);

  const [clienteSeleccionado, setClienteSeleccionado] = useState('');
  const [diasValidez, setDiasValidez] = useState(7);
  const [tiempoEntrega, setTiempoEntrega] = useState('');
  const [lugarEntrega, setLugarEntrega] = useState('');
  const [formaPago, setFormaPago] = useState('');

  const [busquedaProducto, setBusquedaProducto] = useState('');
  const [items, setItems] = useState([]);

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const cargarDatos = async () => {
    try {
      setError('');

      const [respuestaClientes, respuestaProductos] = await Promise.all([
        fetch(`${API_URL}/clientes/activos`),
        fetch(`${API_URL}/productos/activos`),
      ]);

      if (!respuestaClientes.ok) {
        throw new Error('No se pudieron cargar los clientes.');
      }

      if (!respuestaProductos.ok) {
        throw new Error('No se pudieron cargar los productos.');
      }

      const datosClientes = await respuestaClientes.json();
      const datosProductos = await respuestaProductos.json();

      setClientes(datosClientes);
      setProductos(datosProductos);
    } catch (err) {
      setError(err.message || 'Ocurrió un error al cargar los datos.');
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const clienteActual = useMemo(() => {
    return clientes.find(
      (cliente) => Number(cliente.id_cliente) === Number(clienteSeleccionado)
    );
  }, [clientes, clienteSeleccionado]);

  const productosFiltrados = useMemo(() => {
    const texto = busquedaProducto.toLowerCase().trim();

    if (!texto) {
      return productos.slice(0, 30);
    }

    return productos
      .filter((producto) => {
        return (
          producto.nombre?.toLowerCase().includes(texto) ||
          producto.marca?.toLowerCase().includes(texto) ||
          producto.categoria?.toLowerCase().includes(texto) ||
          producto.codigo_barras?.toLowerCase().includes(texto) ||
          producto.codigo_mercado_virtual?.toLowerCase().includes(texto)
        );
      })
      .slice(0, 40);
  }, [busquedaProducto, productos]);

  const obtenerUnidadProducto = (producto) => {
    return (
      producto.unidad?.nombre ||
      producto.unidad?.descripcion ||
      producto.unidad?.unidad ||
      'Unidad'
    );
  };

  const agregarProducto = (producto) => {
    const yaExiste = items.find(
      (item) => Number(item.IdProducto) === Number(producto.id_producto)
    );

    if (yaExiste) {
      setItems((itemsActuales) =>
        itemsActuales.map((item) =>
          Number(item.IdProducto) === Number(producto.id_producto)
            ? {
                ...item,
                Cantidad: Number(item.Cantidad) + 1,
              }
            : item
        )
      );

      return;
    }

    const precio = Number(producto.precio_venta ?? producto.precio_compra ?? 0);

    const nuevoItem = {
      IdProducto: producto.id_producto,
      nombre: producto.nombre,
      unidad: obtenerUnidadProducto(producto),
      codigo_mercado_virtual: producto.codigo_mercado_virtual ?? '',
      Cantidad: 1,
      Precio: precio,
      Descuento: 0,
      IVA: 0,
    };

    setItems((itemsActuales) => [...itemsActuales, nuevoItem]);
  };

  const actualizarItem = (IdProducto, campo, valor) => {
    setItems((itemsActuales) =>
      itemsActuales.map((item) =>
        Number(item.IdProducto) === Number(IdProducto)
          ? {
              ...item,
              [campo]: valor,
            }
          : item
      )
    );
  };

  const quitarItem = (IdProducto) => {
    setItems((itemsActuales) =>
      itemsActuales.filter(
        (item) => Number(item.IdProducto) !== Number(IdProducto)
      )
    );
  };

  const calcularSubtotalItem = (item) => {
    const cantidad = Number(item.Cantidad || 0);
    const precio = Number(item.Precio || 0);
    const descuento = Number(item.Descuento || 0);
    const iva = Number(item.IVA || 0);

    return cantidad * precio - descuento + iva;
  };

  const subtotalGeneral = items.reduce((suma, item) => {
    return suma + Number(item.Cantidad || 0) * Number(item.Precio || 0);
  }, 0);

  const descuentoTotal = items.reduce((suma, item) => {
    return suma + Number(item.Descuento || 0);
  }, 0);

  const ivaTotal = items.reduce((suma, item) => {
    return suma + Number(item.IVA || 0);
  }, 0);

  const totalCotizacion = items.reduce((suma, item) => {
    return suma + calcularSubtotalItem(item);
  }, 0);

  const limpiarFormulario = () => {
    setClienteSeleccionado('');
    setDiasValidez(7);
    setTiempoEntrega('');
    setLugarEntrega('');
    setFormaPago('');
    setBusquedaProducto('');
    setItems([]);
    setMensaje('');
    setError('');
  };

  const guardarCotizacion = async () => {
    try {
      setCargando(true);
      setMensaje('');
      setError('');

      if (!usuario?.id_usuario) {
        throw new Error('No se encontró el usuario de la sesión.');
      }

      if (!clienteSeleccionado) {
        throw new Error('Selecciona un cliente.');
      }

      if (items.length === 0) {
        throw new Error('Agrega al menos un producto a la cotización.');
      }

      const cuerpo = {
        IdUsuario: usuario.id_usuario,
        id_cliente: Number(clienteSeleccionado),
        DiasValidez: Number(diasValidez),
        TiempoEntrega: tiempoEntrega,
        LugarEntrega: lugarEntrega,
        FormaPago: formaPago,
        detalles: items.map((item) => ({
          IdProducto: Number(item.IdProducto),
          Cantidad: Number(item.Cantidad),
          Precio: Number(item.Precio),
          Descuento: Number(item.Descuento || 0),
          IVA: Number(item.IVA || 0),
        })),
      };

      const respuesta = await fetch(`${API_URL}/cotizaciones`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cuerpo),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || 'No se pudo guardar la cotización.'
        );
      }

      setMensaje(`Cotización N° ${datos.IdCotizacion} guardada correctamente.`);
    } catch (err) {
      setError(err.message || 'Ocurrió un error al guardar la cotización.');
    } finally {
      setCargando(false);
    }
  };

  const generarPdfTemporal = () => {
    window.print();
  };

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-5 text-white shadow-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-3xl font-black">Cotizaciones - Presupuesto</h1>
            <p className="mt-1 text-sm text-white/80">
              Busca productos, agrégalos a la cotización y modifica cantidad,
              precio, descuento e IVA.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={limpiarFormulario}
              className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0f4953]"
            >
              Limpiar
            </button>

            <button
              type="button"
              onClick={generarPdfTemporal}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#0f4953] transition hover:bg-slate-100"
            >
              Generar PDF
            </button>

            <button
              type="button"
              onClick={guardarCotizacion}
              disabled={cargando}
              className="rounded-2xl bg-[#f7b731] px-5 py-3 text-sm font-black text-[#0f4953] shadow transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {cargando ? 'Guardando...' : 'Guardar cotización'}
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

      <section className="grid gap-5 2xl:grid-cols-[340px_1fr_300px] xl:grid-cols-[320px_1fr]">
        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-black text-slate-800">
            Datos del cliente
          </h2>

          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                Vendedor
              </label>
              <input
                type="text"
                value={usuario?.nombre ?? ''}
                readOnly
                className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm text-slate-600 outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                Cliente
              </label>
              <select
                value={clienteSeleccionado}
                onChange={(e) => setClienteSeleccionado(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              >
                <option value="">Seleccionar cliente</option>
                {clientes.map((cliente) => (
                  <option key={cliente.id_cliente} value={cliente.id_cliente}>
                    {cliente.nombre} {cliente.nit ? `- NIT: ${cliente.nit}` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              {clienteActual ? (
                <>
                  <p>
                    <span className="font-bold">Razón social:</span>{' '}
                    {clienteActual.razon_social || '-'}
                  </p>
                  <p>
                    <span className="font-bold">NIT / CI:</span>{' '}
                    {clienteActual.nit || '-'}
                  </p>
                  <p>
                    <span className="font-bold">Celular:</span>{' '}
                    {clienteActual.celular || '-'}
                  </p>
                  <p>
                    <span className="font-bold">Dirección:</span>{' '}
                    {clienteActual.direccion || '-'}
                  </p>
                </>
              ) : (
                <p className="text-slate-400">
                  Selecciona un cliente para ver sus datos.
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Días validez
                </label>
                <input
                  type="number"
                  min="1"
                  value={diasValidez}
                  onChange={(e) => setDiasValidez(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Tiempo entrega
                </label>
                <input
                  type="text"
                  value={tiempoEntrega}
                  onChange={(e) => setTiempoEntrega(e.target.value)}
                  placeholder="Ej. 5 días"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                Lugar entrega
              </label>
              <input
                type="text"
                value={lugarEntrega}
                onChange={(e) => setLugarEntrega(e.target.value)}
                placeholder="Ej. Almacenes de la entidad"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                Forma pago
              </label>
              <input
                type="text"
                value={formaPago}
                onChange={(e) => setFormaPago(e.target.value)}
                placeholder="SIGEP, efectivo, transferencia"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              />
            </div>
          </div>
        </div>

        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-col gap-3 2xl:flex-row 2xl:items-center 2xl:justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-800">
                Buscador de productos
              </h2>
              <p className="text-sm text-slate-500">
                Lista de productos disponibles para agregar.
              </p>
            </div>

            <input
              type="text"
              value={busquedaProducto}
              onChange={(e) => setBusquedaProducto(e.target.value)}
              placeholder="Buscar producto, marca o código..."
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20 2xl:max-w-sm"
            />
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="max-h-[620px] overflow-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="sticky top-0 bg-[#5f82e8] text-xs uppercase text-white">
                  <tr>
                    <th className="px-3 py-3">Detalle del producto</th>
                    <th className="px-3 py-3">Unidad</th>
                    <th className="px-3 py-3">Precio</th>
                    <th className="px-3 py-3">Código MV</th>
                    <th className="px-3 py-3 text-right">Agregar</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {productosFiltrados.map((producto) => (
                    <tr
                      key={producto.id_producto}
                      className="transition hover:bg-[#ecf7ff]"
                    >
                      <td className="px-3 py-3">
                        <p className="line-clamp-2 font-bold text-slate-800">
                          {producto.nombre}
                        </p>
                        <p className="text-xs text-slate-400">
                          {producto.categoria || '-'} / {producto.marca || '-'}
                        </p>
                      </td>

                      <td className="px-3 py-3 text-slate-600">
                        {obtenerUnidadProducto(producto)}
                      </td>

                      <td className="px-3 py-3 font-black text-slate-700">
                        Bs {Number(producto.precio_venta || 0).toFixed(2)}
                      </td>

                      <td className="px-3 py-3 text-slate-600">
                        {producto.codigo_mercado_virtual || '-'}
                      </td>

                      <td className="px-3 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => agregarProducto(producto)}
                          className="rounded-xl bg-[#069486] px-3 py-2 text-xs font-black text-white transition hover:bg-[#0f4953]"
                        >
                          +
                        </button>
                      </td>
                    </tr>
                  ))}

                  {productosFiltrados.length === 0 && (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-4 py-8 text-center text-slate-500"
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

        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-slate-800">
            Resumen de cotización
          </h2>

          <div className="mt-4 space-y-3 rounded-2xl bg-slate-50 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Productos</span>
              <span className="font-black text-slate-800">{items.length}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Subtotal bruto</span>
              <span className="font-black text-slate-800">
                Bs {subtotalGeneral.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Descuento</span>
              <span className="font-black text-red-500">
                Bs {descuentoTotal.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">IVA</span>
              <span className="font-black text-slate-800">
                Bs {ivaTotal.toFixed(2)}
              </span>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <div className="flex justify-between text-lg">
                <span className="font-black text-slate-800">Total</span>
                <span className="font-black text-[#069486]">
                  Bs {totalCotizacion.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-3">
            <button
              type="button"
              onClick={guardarCotizacion}
              disabled={cargando}
              className="rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {cargando ? 'Guardando...' : 'Guardar cotización'}
            </button>

            <button
              type="button"
              onClick={generarPdfTemporal}
              className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-black text-slate-700 transition hover:border-[#069486] hover:text-[#069486]"
            >
              Generar PDF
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
      </section>

      <section className="rounded-[26px] bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-col justify-between gap-3 xl:flex-row xl:items-center">
          <div>
            <h2 className="text-lg font-black text-slate-800">
              Productos agregados a la cotización
            </h2>
            <p className="text-sm text-slate-500">
              Modifica precio, cantidad, descuento e IVA antes de guardar.
            </p>
          </div>

          <div className="rounded-2xl bg-[#069486]/10 px-5 py-3 text-sm font-black text-[#069486]">
            Total: Bs {totalCotizacion.toFixed(2)}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <div className="max-h-[430px] overflow-auto">
            <table className="w-full min-w-[1100px] text-left text-sm">
              <thead className="sticky top-0 bg-[#5f82e8] text-xs uppercase text-white">
                <tr>
                  <th className="px-3 py-3">Descripción</th>
                  <th className="px-3 py-3">Unidad</th>
                  <th className="px-3 py-3">Cant.</th>
                  <th className="px-3 py-3">Precio cotización</th>
                  <th className="px-3 py-3">Descuento</th>
                  <th className="px-3 py-3">IVA</th>
                  <th className="px-3 py-3">Subtotal</th>
                  <th className="px-3 py-3 text-right">Quitar</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.IdProducto} className="hover:bg-slate-50">
                    <td className="px-3 py-3">
                      <p className="font-bold text-slate-800">{item.nombre}</p>
                      {item.codigo_mercado_virtual && (
                        <p className="text-xs text-slate-400">
                          Código MV: {item.codigo_mercado_virtual}
                        </p>
                      )}
                    </td>

                    <td className="px-3 py-3 text-slate-600">{item.unidad}</td>

                    <td className="px-3 py-3">
                      <input
                        type="number"
                        min="1"
                        value={item.Cantidad}
                        onChange={(e) =>
                          actualizarItem(
                            item.IdProducto,
                            'Cantidad',
                            e.target.value
                          )
                        }
                        className="w-20 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#069486]"
                      />
                    </td>

                    <td className="px-3 py-3">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.Precio}
                        onChange={(e) =>
                          actualizarItem(
                            item.IdProducto,
                            'Precio',
                            e.target.value
                          )
                        }
                        className="w-28 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#069486]"
                      />
                    </td>

                    <td className="px-3 py-3">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.Descuento}
                        onChange={(e) =>
                          actualizarItem(
                            item.IdProducto,
                            'Descuento',
                            e.target.value
                          )
                        }
                        className="w-28 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#069486]"
                      />
                    </td>

                    <td className="px-3 py-3">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.IVA}
                        onChange={(e) =>
                          actualizarItem(item.IdProducto, 'IVA', e.target.value)
                        }
                        className="w-28 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#069486]"
                      />
                    </td>

                    <td className="px-3 py-3 font-black text-[#069486]">
                      Bs {calcularSubtotalItem(item).toFixed(2)}
                    </td>

                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => quitarItem(item.IdProducto)}
                        className="rounded-xl bg-red-50 px-4 py-2 text-xs font-black text-red-600 transition hover:bg-red-100"
                      >
                        Quitar
                      </button>
                    </td>
                  </tr>
                ))}

                {items.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-slate-500"
                    >
                      Todavía no agregaste productos a la cotización.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminCotizacionesPage;