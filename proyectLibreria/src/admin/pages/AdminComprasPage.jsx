import { useEffect, useMemo, useState } from "react";

const API_URL = "http://localhost:3000";

function AdminComprasPage() {
  const [proveedores, setProveedores] = useState([]);
  const [productos, setProductos] = useState([]);
  const [compras, setCompras] = useState([]);
  const [metodosPago, setMetodosPago] = useState([]);
  const [tiendas, setTiendas] = useState([]);

  const [busquedaProducto, setBusquedaProducto] = useState("");
  const [busquedaCompra, setBusquedaCompra] = useState("");

  const [formulario, setFormulario] = useState({
    id_proveedor: "",
    id_metodo_pago: "",
    id_tienda: "",
    proveedor_por_pagar: 0,
    observacion: "",
  });

  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const cargarDatos = async () => {
    try {
      setError("");

      let respuestaProveedores = await fetch(`${API_URL}/proveedores/activos`);

      if (!respuestaProveedores.ok) {
        respuestaProveedores = await fetch(`${API_URL}/proveedores`);
      }

      if (!respuestaProveedores.ok) {
        throw new Error("No se pudieron cargar los proveedores.");
      }

      const datosProveedores = await respuestaProveedores.json();

      let respuestaProductos = await fetch(`${API_URL}/productos/activos`);

      if (!respuestaProductos.ok) {
        respuestaProductos = await fetch(`${API_URL}/productos`);
      }

      if (!respuestaProductos.ok) {
        throw new Error("No se pudieron cargar los productos.");
      }

      const datosProductos = await respuestaProductos.json();

      let respuestaMetodosPago = await fetch(`${API_URL}/metodos-pago/activos`);

      if (!respuestaMetodosPago.ok) {
        respuestaMetodosPago = await fetch(`${API_URL}/metodos-pago`);
      }

      let datosMetodosPago = [];

      if (respuestaMetodosPago.ok) {
        datosMetodosPago = await respuestaMetodosPago.json();
      }

      let respuestaTiendas = await fetch(`${API_URL}/tiendas/activas`);

      if (!respuestaTiendas.ok) {
        respuestaTiendas = await fetch(`${API_URL}/tiendas`);
      }

      let datosTiendas = [];

      if (respuestaTiendas.ok) {
        datosTiendas = await respuestaTiendas.json();
      }

      let datosCompras = [];

      try {
        const respuestaCompras = await fetch(`${API_URL}/compras`);

        if (respuestaCompras.ok) {
          datosCompras = await respuestaCompras.json();
        }
      } catch {
        datosCompras = [];
      }

      setProveedores(
        Array.isArray(datosProveedores)
          ? datosProveedores.filter((p) => Number(p.activo) === 1)
          : [],
      );

      setProductos(
        Array.isArray(datosProductos)
          ? datosProductos.filter((p) => Number(p.activo) === 1)
          : [],
      );

      setMetodosPago(
        Array.isArray(datosMetodosPago)
          ? datosMetodosPago.filter((m) => Number(m.activo) === 1)
          : [],
      );

      setTiendas(
        Array.isArray(datosTiendas)
          ? datosTiendas.filter((t) => Number(t.activo) === 1)
          : [],
      );

      setCompras(Array.isArray(datosCompras) ? datosCompras : []);
    } catch (err) {
      setError(err.message || "Ocurrió un error al cargar los datos.");
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const obtenerNombreProveedor = (proveedor) => {
    return (
      proveedor?.nombre ||
      proveedor?.razon_social ||
      proveedor?.empresa ||
      proveedor?.nombre_proveedor ||
      "Proveedor sin nombre"
    );
  };

  const obtenerNitProveedor = (proveedor) => {
    return proveedor?.nit || proveedor?.ci || proveedor?.telefono || "Sin dato";
  };

  const obtenerNombreTienda = (tienda) => {
    return tienda?.nombre_tienda || tienda?.nombre || "Tienda sin nombre";
  };

  const obtenerTiendaCompra = (compra) => {
    const detalleConStock = compra.detalles?.find(
      (detalle) => detalle.stock_sucursal,
    );

    return (
      detalleConStock?.stock_sucursal?.tienda?.nombre_tienda ||
      detalleConStock?.stock_sucursal?.nombre_sucursal ||
      "-"
    );
  };

  const productosFiltrados = useMemo(() => {
    const texto = busquedaProducto.toLowerCase().trim();

    if (!texto) {
      return productos.slice(0, 8);
    }

    return productos.filter((producto) => {
      return (
        producto.nombre?.toLowerCase().includes(texto) ||
        producto.marca?.toLowerCase().includes(texto) ||
        producto.categoria_relacion?.nombre_categoria
          ?.toLowerCase()
          .includes(texto) ||
        producto.codigo_barras?.toLowerCase().includes(texto) ||
        producto.codigo_mercado_virtual?.toLowerCase().includes(texto)
      );
    });
  }, [busquedaProducto, productos]);

  const comprasFiltradas = useMemo(() => {
    const texto = busquedaCompra.toLowerCase().trim();

    if (!texto) {
      return compras;
    }

    return compras.filter((compra) => {
      const proveedor = obtenerNombreProveedor(compra.proveedor).toLowerCase();
      const tienda = obtenerTiendaCompra(compra).toLowerCase();

      return (
        String(compra.id_compra || "").includes(texto) ||
        proveedor.includes(texto) ||
        tienda.includes(texto) ||
        String(compra.total || "").includes(texto)
      );
    });
  }, [busquedaCompra, compras]);

  const proveedorSeleccionado = proveedores.find(
    (proveedor) =>
      Number(proveedor.id_proveedor) === Number(formulario.id_proveedor),
  );

  const tiendaSeleccionada = tiendas.find(
    (tienda) => Number(tienda.id_tienda) === Number(formulario.id_tienda),
  );

  const totalCompra = items.reduce((acumulado, item) => {
    return (
      acumulado + Number(item.cantidad || 0) * Number(item.precio_compra || 0)
    );
  }, 0);

  const manejarCambio = (campo, valor) => {
    setFormulario({
      ...formulario,
      [campo]: valor,
    });
  };

  const agregarProducto = (producto) => {
    setMensaje("");
    setError("");

    const existe = items.find(
      (item) => Number(item.id_producto) === Number(producto.id_producto),
    );

    if (existe) {
      const nuevosItems = items.map((item) => {
        if (Number(item.id_producto) === Number(producto.id_producto)) {
          const cantidadNueva = Number(item.cantidad) + 1;

          return {
            ...item,
            cantidad: cantidadNueva,
            subtotal: cantidadNueva * Number(item.precio_compra || 0),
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
      precio_compra: Number(producto.precio_compra || 0),
      subtotal: Number(producto.precio_compra || 0),
    };

    setItems([...items, nuevoItem]);
  };

  const cambiarItem = (id_producto, campo, valor) => {
    const nuevosItems = items.map((item) => {
      if (Number(item.id_producto) === Number(id_producto)) {
        const actualizado = {
          ...item,
          [campo]: valor,
        };

        actualizado.subtotal =
          Number(actualizado.cantidad || 0) *
          Number(actualizado.precio_compra || 0);

        return actualizado;
      }

      return item;
    });

    setItems(nuevosItems);
  };

  const quitarItem = (id_producto) => {
    setItems(
      items.filter((item) => Number(item.id_producto) !== Number(id_producto)),
    );
  };

  const limpiarCompra = () => {
    setFormulario({
      id_proveedor: "",
      id_metodo_pago: "",
      id_tienda: "",
      proveedor_por_pagar: 0,
      observacion: "",
    });
    setItems([]);
    setBusquedaProducto("");
    setMensaje("");
    setError("");
  };

  const guardarCompra = async () => {
    try {
      setCargando(true);
      setMensaje("");
      setError("");

      if (!formulario.id_proveedor) {
        throw new Error("Selecciona un proveedor.");
      }

      if (!formulario.id_tienda) {
        throw new Error("Selecciona la tienda donde ingresará el stock.");
      }

      if (items.length === 0) {
        throw new Error("Agrega al menos un producto a la compra.");
      }

      const itemsInvalidos = items.some(
        (item) => Number(item.cantidad) <= 0 || Number(item.precio_compra) < 0,
      );

      if (itemsInvalidos) {
        throw new Error("Revisa cantidades y precios de compra.");
      }

      const usuarioGuardado = localStorage.getItem("usuario");
      const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;

      const cuerpo = {
        id_proveedor: Number(formulario.id_proveedor),
        id_usuario: Number(usuario?.id_usuario || 1),
        id_metodo_pago: formulario.id_metodo_pago
          ? Number(formulario.id_metodo_pago)
          : undefined,
        id_tienda: Number(formulario.id_tienda),
        proveedor_por_pagar: Number(formulario.proveedor_por_pagar || 0),
        observacion: formulario.observacion.trim(),
        detalles: items.map((item) => ({
          id_producto: Number(item.id_producto),
          cantidad: Number(item.cantidad),
          precio_compra: Number(item.precio_compra),
        })),
      };

      const respuesta = await fetch(`${API_URL}/compras`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(cuerpo),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || "No se pudo guardar la compra.",
        );
      }

      setMensaje(`Compra N° ${datos.id_compra || ""} guardada correctamente.`);
      limpiarCompra();
      await cargarDatos();
    } catch (err) {
      setError(err.message || "Ocurrió un error al guardar la compra.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="space-y-6 overflow-x-hidden">
      <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-3xl font-black">Compras</h1>
            <p className="mt-1 text-sm text-white/80">
              Registra compras, aumenta stock por tienda y actualiza precios de
              productos.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={limpiarCompra}
              className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0f4953]"
            >
              Nueva compra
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
              Datos de compra
            </h2>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Proveedor
                </label>

                <select
                  value={formulario.id_proveedor}
                  onChange={(e) =>
                    manejarCambio("id_proveedor", e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                >
                  <option value="">Seleccionar proveedor</option>
                  {proveedores.map((proveedor) => (
                    <option
                      key={proveedor.id_proveedor}
                      value={proveedor.id_proveedor}
                    >
                      {obtenerNombreProveedor(proveedor)}
                    </option>
                  ))}
                </select>
              </div>

              {proveedorSeleccionado && (
                <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                  <p>
                    <span className="font-black">Proveedor:</span>{" "}
                    {obtenerNombreProveedor(proveedorSeleccionado)}
                  </p>
                  <p>
                    <span className="font-black">Dato:</span>{" "}
                    {obtenerNitProveedor(proveedorSeleccionado)}
                  </p>
                  <p>
                    <span className="font-black">Teléfono:</span>{" "}
                    {proveedorSeleccionado.telefono ||
                      proveedorSeleccionado.celular ||
                      "-"}
                  </p>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Tienda donde ingresará el stock
                </label>

                <select
                  value={formulario.id_tienda}
                  onChange={(e) => manejarCambio("id_tienda", e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                >
                  <option value="">Seleccionar tienda</option>
                  {tiendas.map((tienda) => (
                    <option key={tienda.id_tienda} value={tienda.id_tienda}>
                      {obtenerNombreTienda(tienda)}
                    </option>
                  ))}
                </select>
              </div>

              {tiendaSeleccionada && (
                <div className="rounded-2xl bg-[#069486]/10 p-4 text-sm text-slate-600">
                  <p>
                    <span className="font-black text-[#0f4953]">Tienda:</span>{" "}
                    {obtenerNombreTienda(tiendaSeleccionada)}
                  </p>
                  <p>
                    <span className="font-black text-[#0f4953]">
                      Dirección:
                    </span>{" "}
                    {tiendaSeleccionada.direccion || "-"}
                  </p>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Estado de pago
                </label>

                <select
                  value={formulario.proveedor_por_pagar}
                  onChange={(e) =>
                    manejarCambio("proveedor_por_pagar", e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                >
                  <option value={0}>Pagado</option>
                  <option value={1}>Por pagar</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Método de pago
                </label>

                <select
                  value={formulario.id_metodo_pago}
                  onChange={(e) =>
                    manejarCambio("id_metodo_pago", e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                >
                  <option value="">Sin método de pago</option>
                  {metodosPago.map((metodo) => (
                    <option
                      key={metodo.id_metodo_pago}
                      value={metodo.id_metodo_pago}
                    >
                      {metodo.nombre_metodo ||
                        metodo.nombre ||
                        metodo.descripcion ||
                        "Método de pago"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Observación
                </label>
                <textarea
                  value={formulario.observacion}
                  onChange={(e) => manejarCambio("observacion", e.target.value)}
                  rows="3"
                  placeholder="Ej. Compra de reposición de stock"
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
                      "Sin categoría"}{" "}
                    | {producto.marca || "Sin marca"}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">
                        Precio compra actual
                      </p>
                      <p className="text-lg font-black text-[#069486]">
                        Bs {Number(producto.precio_compra || 0).toFixed(2)}
                      </p>
                    </div>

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
              <p className="text-sm font-bold text-slate-500">Productos</p>
              <p className="mt-2 text-3xl font-black text-slate-800">
                {items.length}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Total compra</p>
              <p className="mt-2 text-3xl font-black text-[#069486]">
                Bs {totalCompra.toFixed(2)}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Estado</p>
              <p className="mt-2 text-xl font-black text-slate-800">
                {Number(formulario.proveedor_por_pagar) === 1
                  ? "Por pagar"
                  : "Pagado"}
              </p>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-800">
                  Detalle de compra
                </h2>
                <p className="text-sm text-slate-500">
                  Productos que ingresarán al inventario de la tienda
                  seleccionada.
                </p>
              </div>

              <button
                type="button"
                onClick={guardarCompra}
                disabled={cargando}
                className="rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cargando ? "Guardando..." : "Guardar compra"}
              </button>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                  <tr>
                    <th className="w-[36%] px-3 py-3">Producto</th>
                    <th className="w-[16%] px-3 py-3">Cantidad</th>
                    <th className="w-[18%] px-3 py-3">P. compra</th>
                    <th className="w-[18%] px-3 py-3">Subtotal</th>
                    <th className="w-[12%] px-3 py-3 text-center">Quitar</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {items.map((item) => (
                    <tr
                      key={item.id_producto}
                      className="transition hover:bg-slate-50"
                    >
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
                              "cantidad",
                              e.target.value,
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
                          value={item.precio_compra}
                          onChange={(e) =>
                            cambiarItem(
                              item.id_producto,
                              "precio_compra",
                              e.target.value,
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
                        Todavía no agregaste productos a la compra.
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
                  Compras registradas
                </h2>
                <p className="text-sm text-slate-500">
                  Últimas compras guardadas.
                </p>
              </div>

              <input
                type="text"
                value={busquedaCompra}
                onChange={(e) => setBusquedaCompra(e.target.value)}
                placeholder="Buscar compra, proveedor o tienda..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20 xl:max-w-md"
              />
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                  <tr>
                    <th className="w-[8%] px-3 py-3">N°</th>
                    <th className="w-[22%] px-3 py-3">Proveedor</th>
                    <th className="w-[14%] px-3 py-3">Tienda</th>
                    <th className="w-[14%] px-3 py-3">Fecha</th>
                    <th className="w-[13%] px-3 py-3">Total</th>
                    <th className="w-[15%] px-3 py-3">Método</th>
                    <th className="w-[14%] px-3 py-3">Pago</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {comprasFiltradas.map((compra) => (
                    <tr
                      key={compra.id_compra}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-3 py-3 font-black text-slate-800">
                        {compra.id_compra}
                      </td>

                      <td className="break-words px-3 py-3 text-slate-600">
                        {obtenerNombreProveedor(compra.proveedor)}
                      </td>

                      <td className="break-words px-3 py-3 text-slate-600">
                        {obtenerTiendaCompra(compra)}
                      </td>

                      <td className="px-3 py-3 text-slate-600">
                        {compra.fecha_compra
                          ? new Date(compra.fecha_compra).toLocaleDateString()
                          : "-"}
                      </td>

                      <td className="px-3 py-3 font-black text-[#069486]">
                        Bs {Number(compra.total || 0).toFixed(2)}
                      </td>

                      <td className="break-words px-3 py-3 text-slate-600">
                        {compra.metodo_pago?.nombre_metodo ||
                          compra.metodo_pago?.nombre ||
                          compra.metodo_pago?.descripcion ||
                          "-"}
                      </td>

                      <td className="px-3 py-3">
                        {Number(compra.proveedor_por_pagar) === 1 ? (
                          <span className="inline-flex rounded-full bg-yellow-50 px-3 py-1 text-xs font-black text-yellow-700">
                            Por pagar
                          </span>
                        ) : (
                          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-600">
                            Pagado
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}

                  {comprasFiltradas.length === 0 && (
                    <tr>
                      <td
                        colSpan="7"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        No se encontraron compras registradas.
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

export default AdminComprasPage;