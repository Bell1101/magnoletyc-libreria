import { useEffect, useMemo, useState } from "react";

const API_URL = "http://localhost:3000";

function AdminArqueoCajaPage() {
  const [arqueos, setArqueos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const [formAbrir, setFormAbrir] = useState({
    monto_inicial: "",
    observacion: "",
  });

  const [formCerrar, setFormCerrar] = useState({
    monto_final: "",
    observacion: "",
  });

  const [arqueoSeleccionado, setArqueoSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const cargarArqueos = async () => {
    try {
      setError("");

      const respuesta = await fetch(`${API_URL}/arqueos-caja`);

      if (!respuesta.ok) {
        throw new Error("No se pudieron cargar los arqueos de caja.");
      }

      const datos = await respuesta.json();
      setArqueos(Array.isArray(datos) ? datos : []);
    } catch (err) {
      setError(err.message || "Ocurrió un error al cargar los arqueos.");
    }
  };

  useEffect(() => {
    cargarArqueos();
  }, []);

  const arqueoAbierto = useMemo(() => {
    return arqueos.find((arqueo) => Number(arqueo.activo) === 1) || null;
  }, [arqueos]);

  const arqueosFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    if (!texto) {
      return arqueos;
    }

    return arqueos.filter((arqueo) => {
      return (
        String(arqueo.id_arqueo || "").includes(texto) ||
        arqueo.usuario?.nombre?.toLowerCase().includes(texto) ||
        arqueo.usuario?.usuario?.toLowerCase().includes(texto) ||
        arqueo.observacion?.toLowerCase().includes(texto)
      );
    });
  }, [arqueos, busqueda]);

  const abrirCaja = async () => {
    try {
      setCargando(true);
      setMensaje("");
      setError("");

      if (arqueoAbierto) {
        throw new Error("Ya existe una caja abierta. Debes cerrarla primero.");
      }

      if (
        Number(formAbrir.monto_inicial) < 0 ||
        formAbrir.monto_inicial === ""
      ) {
        throw new Error("El monto inicial debe ser válido.");
      }

      const usuarioGuardado = localStorage.getItem("usuario");
      const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;

      const cuerpo = {
        id_usuario: Number(usuario?.id_usuario || 1),
        monto_inicial: Number(formAbrir.monto_inicial || 0),
        observacion: formAbrir.observacion.trim(),
      };

      const respuesta = await fetch(`${API_URL}/arqueos-caja/abrir`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(cuerpo),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || "No se pudo abrir la caja.",
        );
      }

      setMensaje(`Caja N° ${datos.id_arqueo} abierta correctamente.`);
      setFormAbrir({
        monto_inicial: "",
        observacion: "",
      });

      await cargarArqueos();
    } catch (err) {
      setError(err.message || "Ocurrió un error al abrir caja.");
    } finally {
      setCargando(false);
    }
  };

  const prepararCerrarCaja = (arqueo) => {
    setArqueoSeleccionado(arqueo);
    setFormCerrar({
      monto_final: "",
      observacion: arqueo.observacion || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const cerrarCaja = async (arqueoParaCerrar = null) => {
    try {
      setCargando(true);
      setMensaje("");
      setError("");

      const cajaParaCerrar =
        arqueoParaCerrar || arqueoSeleccionado || arqueoAbierto;

      if (!cajaParaCerrar) {
        throw new Error("Selecciona una caja abierta para cerrar.");
      }

      if (Number(formCerrar.monto_final) < 0 || formCerrar.monto_final === "") {
        throw new Error("El monto final contado debe ser válido.");
      }

      const cuerpo = {
        monto_final: Number(formCerrar.monto_final || 0),
        observacion: formCerrar.observacion.trim(),
      };

      const respuesta = await fetch(
        `${API_URL}/arqueos-caja/${cajaParaCerrar.id_arqueo}/cerrar`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(cuerpo),
        },
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || "No se pudo cerrar la caja.",
        );
      }

      setMensaje(
        `Caja N° ${datos.id_arqueo} cerrada correctamente. Diferencia: Bs ${Number(
          datos.diferencia || 0,
        ).toFixed(2)}`,
      );

      setArqueoSeleccionado(null);
      setFormCerrar({
        monto_final: "",
        observacion: "",
      });

      await cargarArqueos();
    } catch (err) {
      setError(err.message || "Ocurrió un error al cerrar caja.");
    } finally {
      setCargando(false);
    }
  };

  const calcularEsperadoVisual = (arqueo) => {
    if (!arqueo) {
      return 0;
    }

    return (
      Number(arqueo.monto_inicial || 0) +
      Number(arqueo.total_ventas || 0) -
      Number(arqueo.total_compras || 0) -
      Number(arqueo.total_gastos || 0)
    );
  };

  const mostrarFecha = (fecha) => {
    if (!fecha) {
      return "-";
    }

    return new Date(fecha).toLocaleString();
  };

  return (
    <div className="space-y-6 overflow-x-hidden">
      <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-3xl font-black">Arqueo de caja</h1>
            <p className="mt-1 text-sm text-white/80">
              Abre y cierra caja calculando ventas, compras, gastos y
              diferencias.
            </p>
          </div>

          <button
            type="button"
            onClick={cargarArqueos}
            className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#0f4953] transition hover:bg-slate-100"
          >
            Actualizar
          </button>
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
              Abrir caja
            </h2>

            {arqueoAbierto ? (
              <div className="rounded-2xl bg-yellow-50 p-4 text-sm text-yellow-800">
                <p className="font-black">Ya existe una caja abierta.</p>
                <p className="mt-1">
                  Caja N° {arqueoAbierto.id_arqueo} abierta el{" "}
                  {mostrarFecha(arqueoAbierto.fecha_apertura)}.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                    Monto inicial Bs
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formAbrir.monto_inicial}
                    onChange={(e) =>
                      setFormAbrir({
                        ...formAbrir,
                        monto_inicial: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                    Observación
                  </label>
                  <textarea
                    value={formAbrir.observacion}
                    onChange={(e) =>
                      setFormAbrir({
                        ...formAbrir,
                        observacion: e.target.value,
                      })
                    }
                    rows="3"
                    placeholder="Ej. Apertura de caja turno mañana"
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                  />
                </div>

                <button
                  type="button"
                  onClick={abrirCaja}
                  disabled={cargando}
                  className="w-full rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {cargando ? "Abriendo..." : "Abrir caja"}
                </button>
              </div>
            )}
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-black text-slate-800">
              Cerrar caja
            </h2>

            {!arqueoAbierto && !arqueoSeleccionado ? (
              <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                No hay caja abierta para cerrar.
              </p>
            ) : (
              <div className="space-y-3">
                <div className="rounded-2xl bg-[#069486]/10 p-4 text-sm">
                  <p className="font-black text-[#0f4953]">
                    Caja seleccionada: N°{" "}
                    {(arqueoSeleccionado || arqueoAbierto)?.id_arqueo}
                  </p>
                  <p className="mt-1 text-slate-600">
                    Apertura:{" "}
                    {mostrarFecha(
                      (arqueoSeleccionado || arqueoAbierto)?.fecha_apertura,
                    )}
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                    Monto final contado Bs
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formCerrar.monto_final}
                    onChange={(e) =>
                      setFormCerrar({
                        ...formCerrar,
                        monto_final: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                    Observación de cierre
                  </label>
                  <textarea
                    value={formCerrar.observacion}
                    onChange={(e) =>
                      setFormCerrar({
                        ...formCerrar,
                        observacion: e.target.value,
                      })
                    }
                    rows="3"
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    cerrarCaja(arqueoSeleccionado || arqueoAbierto)
                  }
                  disabled={cargando}
                  className="w-full rounded-2xl bg-red-500 px-5 py-3 text-sm font-black text-white shadow transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {cargando ? "Cerrando..." : "Cerrar caja"}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 space-y-5">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Caja abierta</p>
              <p className="mt-2 text-3xl font-black text-[#069486]">
                {arqueoAbierto ? "Sí" : "No"}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Monto inicial</p>
              <p className="mt-2 text-3xl font-black text-slate-800">
                Bs {Number(arqueoAbierto?.monto_inicial || 0).toFixed(2)}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Ventas</p>
              <p className="mt-2 text-3xl font-black text-emerald-600">
                Bs {Number(arqueoAbierto?.total_ventas || 0).toFixed(2)}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Esperado</p>
              <p className="mt-2 text-3xl font-black text-[#069486]">
                Bs {calcularEsperadoVisual(arqueoAbierto).toFixed(2)}
              </p>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-800">
                  Historial de arqueos
                </h2>
                <p className="text-sm text-slate-500">
                  Cajas abiertas y cerradas del sistema.
                </p>
              </div>

              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar caja, usuario u observación..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20 xl:max-w-md"
              />
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                  <tr>
                    <th className="w-[8%] px-3 py-3">N°</th>
                    <th className="w-[15%] px-3 py-3">Usuario</th>
                    <th className="w-[16%] px-3 py-3">Apertura</th>
                    <th className="w-[16%] px-3 py-3">Cierre</th>
                    <th className="w-[11%] px-3 py-3">Inicial</th>
                    <th className="w-[11%] px-3 py-3">Final</th>
                    <th className="w-[11%] px-3 py-3">Diferencia</th>
                    <th className="w-[12%] px-3 py-3">Estado</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {arqueosFiltrados.map((arqueo) => (
                    <tr
                      key={arqueo.id_arqueo}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-3 py-3 font-black text-slate-800">
                        {arqueo.id_arqueo}
                      </td>

                      <td className="break-words px-3 py-3 text-slate-600">
                        {arqueo.usuario?.nombre ||
                          arqueo.usuario?.usuario ||
                          "-"}
                      </td>

                      <td className="px-3 py-3 text-slate-600">
                        {mostrarFecha(arqueo.fecha_apertura)}
                      </td>

                      <td className="px-3 py-3 text-slate-600">
                        {mostrarFecha(arqueo.fecha_cierre)}
                      </td>

                      <td className="px-3 py-3 font-bold text-slate-700">
                        Bs {Number(arqueo.monto_inicial || 0).toFixed(2)}
                      </td>

                      <td className="px-3 py-3 font-bold text-slate-700">
                        Bs {Number(arqueo.monto_final || 0).toFixed(2)}
                      </td>

                      <td
                        className={
                          Number(arqueo.diferencia || 0) === 0
                            ? "px-3 py-3 font-black text-emerald-600"
                            : Number(arqueo.diferencia || 0) > 0
                              ? "px-3 py-3 font-black text-blue-600"
                              : "px-3 py-3 font-black text-red-500"
                        }
                      >
                        Bs {Number(arqueo.diferencia || 0).toFixed(2)}
                      </td>

                      <td className="px-3 py-3">
                        {Number(arqueo.activo) === 1 ? (
                          <button
                            type="button"
                            onClick={() => prepararCerrarCaja(arqueo)}
                            className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-black text-yellow-700 transition hover:bg-yellow-100"
                          >
                            Abierta
                          </button>
                        ) : (
                          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-600">
                            Cerrada
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}

                  {arqueosFiltrados.length === 0 && (
                    <tr>
                      <td
                        colSpan="8"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        No se encontraron arqueos de caja.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-black text-slate-800">
              Cálculo de cierre
            </h2>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-black uppercase text-slate-500">
                  Total compras
                </p>
                <p className="mt-1 text-2xl font-black text-red-500">
                  Bs {Number(arqueoAbierto?.total_compras || 0).toFixed(2)}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-black uppercase text-slate-500">
                  Total gastos
                </p>
                <p className="mt-1 text-2xl font-black text-red-500">
                  Bs {Number(arqueoAbierto?.total_gastos || 0).toFixed(2)}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 md:col-span-2">
                <p className="text-xs font-black uppercase text-slate-500">
                  Fórmula
                </p>
                <p className="mt-1 text-sm font-bold text-slate-700">
                  Monto esperado = monto inicial + ventas - compras - gastos
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminArqueoCajaPage;
