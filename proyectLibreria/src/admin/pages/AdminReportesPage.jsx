import { useEffect, useMemo, useState } from "react";

const API_URL = "http://localhost:3000";

function AdminReportesPage() {
  const [ventas, setVentas] = useState([]);
  const [compras, setCompras] = useState([]);
  const [gastos, setGastos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [arqueos, setArqueos] = useState([]);

  const [filtro, setFiltro] = useState("TODO");
  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const normalizarLista = (datos) => {
    if (Array.isArray(datos)) {
      return datos;
    }

    if (Array.isArray(datos?.data)) {
      return datos.data;
    }

    if (Array.isArray(datos?.items)) {
      return datos.items;
    }

    return [];
  };

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError("");

      const [
        respuestaVentas,
        respuestaCompras,
        respuestaGastos,
        respuestaProductos,
        respuestaStocks,
        respuestaArqueos,
      ] = await Promise.all([
        fetch(`${API_URL}/ventas`),
        fetch(`${API_URL}/compras`),
        fetch(`${API_URL}/gastos`),
        fetch(`${API_URL}/productos`),
        fetch(`${API_URL}/stock-sucursales`),
        fetch(`${API_URL}/arqueos-caja`),
      ]);

      const datosVentas = respuestaVentas.ok
        ? await respuestaVentas.json()
        : [];
      const datosCompras = respuestaCompras.ok
        ? await respuestaCompras.json()
        : [];
      const datosGastos = respuestaGastos.ok
        ? await respuestaGastos.json()
        : [];
      const datosProductos = respuestaProductos.ok
        ? await respuestaProductos.json()
        : [];
      const datosStocks = respuestaStocks.ok
        ? await respuestaStocks.json()
        : [];
      const datosArqueos = respuestaArqueos.ok
        ? await respuestaArqueos.json()
        : [];

      setVentas(normalizarLista(datosVentas));
      setCompras(normalizarLista(datosCompras));
      setGastos(normalizarLista(datosGastos));
      setProductos(normalizarLista(datosProductos));
      setStocks(normalizarLista(datosStocks));
      setArqueos(normalizarLista(datosArqueos));
    } catch (err) {
      setError(err.message || "No se pudieron cargar los reportes.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const obtenerFechaClave = (fecha) => {
    if (!fecha) return "";

    return String(fecha).slice(0, 10);
  };

  const obtenerHoyClave = () => {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
  };

  const estaDentroFiltro = (fecha) => {
    if (filtro === "TODO") return true;

    const fechaClave = obtenerFechaClave(fecha);
    if (!fechaClave) return false;

    const hoyClave = obtenerHoyClave();
    const hoy = new Date(`${hoyClave}T00:00:00`);
    const fechaBase = new Date(`${fechaClave}T00:00:00`);

    if (filtro === "HOY") {
      return fechaClave === hoyClave;
    }

    if (filtro === "SEMANA") {
      const hace7Dias = new Date(hoy);
      hace7Dias.setDate(hace7Dias.getDate() - 7);

      return fechaBase >= hace7Dias && fechaBase <= hoy;
    }

    if (filtro === "MES") {
      const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);

      return fechaBase >= inicioMes && fechaBase <= hoy;
    }

    return true;
  };

  const ventasFiltradas = useMemo(() => {
    return ventas.filter((venta) => {
      const fecha = venta.fecha_venta || venta.fecha_pago || venta.fecha;
      return estaDentroFiltro(fecha);
    });
  }, [ventas, filtro]);

  const comprasFiltradas = useMemo(() => {
    return compras.filter((compra) => {
      const fecha = compra.fecha_compra || compra.fecha_pago || compra.fecha;
      return estaDentroFiltro(fecha);
    });
  }, [compras, filtro]);

  const gastosFiltrados = useMemo(() => {
    return gastos.filter((gasto) => {
      const fecha = gasto.fecha || gasto.fecha_gasto || gasto.fecha_creacion;
      return estaDentroFiltro(fecha);
    });
  }, [gastos, filtro]);

  const totalVentas = ventasFiltradas.reduce((total, venta) => {
    return total + Number(venta.total || 0);
  }, 0);

  const totalVentasPagadas = ventasFiltradas
    .filter((venta) => Number(venta.cliente_por_pagar || 0) === 0)
    .reduce((total, venta) => total + Number(venta.total || 0), 0);

  const totalCuentasCobrar = ventasFiltradas
    .filter((venta) => Number(venta.cliente_por_pagar || 0) === 1)
    .reduce((total, venta) => total + Number(venta.total || 0), 0);

  const totalCompras = comprasFiltradas.reduce((total, compra) => {
    return total + Number(compra.total || 0);
  }, 0);

  const totalComprasPagadas = comprasFiltradas
    .filter((compra) => Number(compra.proveedor_por_pagar || 0) === 0)
    .reduce((total, compra) => total + Number(compra.total || 0), 0);

  const totalCuentasPagar = comprasFiltradas
    .filter((compra) => Number(compra.proveedor_por_pagar || 0) === 1)
    .reduce((total, compra) => total + Number(compra.total || 0), 0);

  const totalGastos = gastosFiltrados.reduce((total, gasto) => {
    return total + Number(gasto.monto || 0);
  }, 0);

  const egresos = totalComprasPagadas + totalGastos;
  const resultadoCaja = totalVentasPagadas - egresos;
  const utilidadAproximada = totalVentas - totalCompras - totalGastos;

  const obtenerStockProducto = (idProducto) => {
    return stocks
      .filter(
        (stock) =>
          Number(stock.id_producto) === Number(idProducto) &&
          Number(stock.activo) === 1,
      )
      .reduce((total, stock) => total + Number(stock.stock || 0), 0);
  };

  const productosConStock = useMemo(() => {
    return productos.map((producto) => {
      const stockActual = obtenerStockProducto(producto.id_producto);
      const stockIdeal = Number(producto.stock_ideal || 0);
      const valorStock = stockActual * Number(producto.precio_compra || 0);

      let estado = "SIN_IDEAL";

      if (stockIdeal > 0 && stockActual <= 0) {
        estado = "AGOTADO";
      } else if (stockIdeal > 0 && stockActual < stockIdeal) {
        estado = "BAJO";
      } else if (stockIdeal > 0 && stockActual >= stockIdeal) {
        estado = "NORMAL";
      }

      return {
        ...producto,
        stock_actual: stockActual,
        valor_stock: valorStock,
        estado_stock: estado,
      };
    });
  }, [productos, stocks]);

  const valorInventario = productosConStock.reduce((total, producto) => {
    return total + Number(producto.valor_stock || 0);
  }, 0);

  const productosBajoStock = productosConStock.filter((producto) => {
    return (
      producto.estado_stock === "BAJO" || producto.estado_stock === "AGOTADO"
    );
  });

  const productosSinStock = productosConStock.filter((producto) => {
    return Number(producto.stock_actual || 0) <= 0;
  });

  const ultimasVentas = ventasFiltradas.slice(0, 5);
  const ultimasCompras = comprasFiltradas.slice(0, 5);
  const ultimosGastos = gastosFiltrados.slice(0, 5);

  const arqueosFiltrados = useMemo(() => {
    return arqueos.filter((arqueo) => {
      return estaDentroFiltro(arqueo.fecha_apertura);
    });
  }, [arqueos, filtro]);

  const totalDiferenciasCaja = arqueosFiltrados.reduce((total, arqueo) => {
    return total + Number(arqueo.diferencia || 0);
  }, 0);

  const reportesFiltradosBusqueda = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    if (!texto) {
      return productosBajoStock.slice(0, 8);
    }

    return productosConStock.filter((producto) => {
      return (
        producto.nombre?.toLowerCase().includes(texto) ||
        producto.marca?.toLowerCase().includes(texto) ||
        producto.categoria_relacion?.nombre_categoria
          ?.toLowerCase()
          .includes(texto) ||
        producto.categoria?.toLowerCase().includes(texto) ||
        producto.codigo_barras?.toLowerCase().includes(texto) ||
        producto.codigo_mercado_virtual?.toLowerCase().includes(texto)
      );
    });
  }, [busqueda, productosConStock, productosBajoStock]);

  const obtenerNombreCliente = (venta) => {
    return (
      venta.cliente?.nombre ||
      venta.cliente?.razon_social ||
      venta.cliente?.nombre_cliente ||
      "Cliente general"
    );
  };

  const obtenerNombreProveedor = (compra) => {
    return (
      compra.proveedor?.nombre ||
      compra.proveedor?.razon_social ||
      compra.proveedor?.empresa ||
      compra.proveedor?.nombre_proveedor ||
      "Proveedor"
    );
  };

  const mostrarFecha = (fecha) => {
    if (!fecha) return "-";

    const clave = obtenerFechaClave(fecha);
    const partes = clave.split("-");

    if (partes.length === 3) {
      return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

    return String(fecha);
  };

  const obtenerTituloFiltro = () => {
    if (filtro === "HOY") return "Hoy";
    if (filtro === "SEMANA") return "Últimos 7 días";
    if (filtro === "MES") return "Mes actual";

    return "Todo el historial";
  };

  return (
    <div className="space-y-6 overflow-x-hidden">
      <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-3xl font-black">Reportes</h1>
            <p className="mt-1 text-sm text-white/80">
              Resumen financiero, inventario, cuentas pendientes y movimientos
              principales.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              className="rounded-2xl border border-white/20 bg-white px-5 py-3 text-sm font-bold text-[#0f4953] outline-none"
            >
              <option value="TODO">Todo</option>
              <option value="HOY">Hoy</option>
              <option value="SEMANA">Últimos 7 días</option>
              <option value="MES">Mes actual</option>
            </select>

            <button
              type="button"
              onClick={cargarDatos}
              disabled={cargando}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#0f4953] transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {cargando ? "Cargando..." : "Actualizar"}
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-bold text-red-700">
          {error}
        </div>
      )}

      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Ventas totales</p>
          <p className="mt-2 text-3xl font-black text-emerald-600">
            Bs {totalVentas.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-slate-500">{obtenerTituloFiltro()}</p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Compras totales</p>
          <p className="mt-2 text-3xl font-black text-red-500">
            Bs {totalCompras.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Incluye pagadas y por pagar.
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Gastos</p>
          <p className="mt-2 text-3xl font-black text-red-500">
            Bs {totalGastos.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Gastos activos registrados.
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Resultado aprox.</p>
          <p
            className={
              utilidadAproximada >= 0
                ? "mt-2 text-3xl font-black text-[#069486]"
                : "mt-2 text-3xl font-black text-red-500"
            }
          >
            Bs {utilidadAproximada.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Ventas - compras - gastos.
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Ingresos cobrados</p>
          <p className="mt-2 text-3xl font-black text-emerald-600">
            Bs {totalVentasPagadas.toFixed(2)}
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Egresos pagados</p>
          <p className="mt-2 text-3xl font-black text-red-500">
            Bs {egresos.toFixed(2)}
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Caja neta</p>
          <p
            className={
              resultadoCaja >= 0
                ? "mt-2 text-3xl font-black text-[#069486]"
                : "mt-2 text-3xl font-black text-red-500"
            }
          >
            Bs {resultadoCaja.toFixed(2)}
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Diferencias caja</p>
          <p
            className={
              totalDiferenciasCaja >= 0
                ? "mt-2 text-3xl font-black text-blue-600"
                : "mt-2 text-3xl font-black text-red-500"
            }
          >
            Bs {totalDiferenciasCaja.toFixed(2)}
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Valor inventario</p>
          <p className="mt-2 text-3xl font-black text-slate-800">
            Bs {valorInventario.toFixed(2)}
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Bajo stock</p>
          <p className="mt-2 text-3xl font-black text-yellow-600">
            {productosBajoStock.length}
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Sin stock</p>
          <p className="mt-2 text-3xl font-black text-red-500">
            {productosSinStock.length}
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Productos</p>
          <p className="mt-2 text-3xl font-black text-[#069486]">
            {productos.length}
          </p>
        </div>
      </section>

      <section className="grid min-w-0 gap-5 xl:grid-cols-2">
        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-slate-800">
            Cuentas pendientes
          </h2>
          <p className="text-sm text-slate-500">
            Clientes por cobrar y proveedores por pagar.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-yellow-50 p-5">
              <p className="text-sm font-black uppercase text-yellow-700">
                Por cobrar
              </p>
              <p className="mt-2 text-3xl font-black text-yellow-700">
                Bs {totalCuentasCobrar.toFixed(2)}
              </p>
            </div>

            <div className="rounded-2xl bg-red-50 p-5">
              <p className="text-sm font-black uppercase text-red-600">
                Por pagar
              </p>
              <p className="mt-2 text-3xl font-black text-red-600">
                Bs {totalCuentasPagar.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-800">
                Productos críticos
              </h2>
              <p className="text-sm text-slate-500">
                Bajo stock, agotados o búsqueda general.
              </p>
            </div>

            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar producto..."
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20 xl:max-w-xs"
            />
          </div>

          <div className="max-h-[260px] space-y-3 overflow-y-auto pr-1">
            {reportesFiltradosBusqueda.map((producto) => (
              <div
                key={producto.id_producto}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-black text-slate-800">
                      {producto.nombre}
                    </p>
                    <p className="text-xs text-slate-500">
                      {producto.categoria_relacion?.nombre_categoria ||
                        producto.categoria ||
                        "Sin categoría"}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-500">Stock</p>
                    <p className="text-xl font-black text-[#069486]">
                      {producto.stock_actual}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {reportesFiltradosBusqueda.length === 0 && (
              <p className="rounded-2xl bg-slate-50 p-4 text-center text-sm text-slate-500">
                No hay productos críticos.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="grid min-w-0 gap-5 xl:grid-cols-3">
        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-black text-slate-800">
            Últimas ventas
          </h2>

          <div className="space-y-3">
            {ultimasVentas.map((venta) => (
              <div
                key={venta.id_venta}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="font-black text-slate-800">
                      Venta N° {venta.id_venta}
                    </p>
                    <p className="text-xs text-slate-500">
                      {obtenerNombreCliente(venta)}
                    </p>
                  </div>

                  <p className="font-black text-emerald-600">
                    Bs {Number(venta.total || 0).toFixed(2)}
                  </p>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  {mostrarFecha(
                    venta.fecha_venta || venta.fecha_pago || venta.fecha,
                  )}
                </p>
              </div>
            ))}

            {ultimasVentas.length === 0 && (
              <p className="rounded-2xl bg-slate-50 p-4 text-center text-sm text-slate-500">
                No hay ventas en este periodo.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-black text-slate-800">
            Últimas compras
          </h2>

          <div className="space-y-3">
            {ultimasCompras.map((compra) => (
              <div
                key={compra.id_compra}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="font-black text-slate-800">
                      Compra N° {compra.id_compra}
                    </p>
                    <p className="text-xs text-slate-500">
                      {obtenerNombreProveedor(compra)}
                    </p>
                  </div>

                  <p className="font-black text-red-500">
                    Bs {Number(compra.total || 0).toFixed(2)}
                  </p>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  {mostrarFecha(
                    compra.fecha_compra || compra.fecha_pago || compra.fecha,
                  )}
                </p>
              </div>
            ))}

            {ultimasCompras.length === 0 && (
              <p className="rounded-2xl bg-slate-50 p-4 text-center text-sm text-slate-500">
                No hay compras en este periodo.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-black text-slate-800">
            Últimos gastos
          </h2>

          <div className="space-y-3">
            {ultimosGastos.map((gasto) => (
              <div
                key={gasto.id_gasto}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="font-black text-slate-800">
                      {gasto.tipo_gasto || "Gasto"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {gasto.descripcion || "-"}
                    </p>
                  </div>

                  <p className="font-black text-red-500">
                    Bs {Number(gasto.monto || 0).toFixed(2)}
                  </p>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  {mostrarFecha(
                    gasto.fecha || gasto.fecha_gasto || gasto.fecha_creacion,
                  )}
                </p>
              </div>
            ))}

            {ultimosGastos.length === 0 && (
              <p className="rounded-2xl bg-slate-50 p-4 text-center text-sm text-slate-500">
                No hay gastos en este periodo.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminReportesPage;