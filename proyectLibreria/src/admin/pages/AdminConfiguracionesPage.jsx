import { useEffect, useMemo, useState } from "react";

const API_URL = "http://localhost:3000";

function AdminConfiguracionesPage() {
  const [seccionActiva, setSeccionActiva] = useState("categorias");

  const [categorias, setCategorias] = useState([]);
  const [unidades, setUnidades] = useState([]);
  const [metodosPago, setMetodosPago] = useState([]);
  const [tiendas, setTiendas] = useState([]);

  const [busqueda, setBusqueda] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const [formCategoria, setFormCategoria] = useState({
    id_categoria: null,
    nombre_categoria: "",
  });

  const [formUnidad, setFormUnidad] = useState({
    id_unidad: null,
    nombre_unidad: "",
  });

  const [formMetodoPago, setFormMetodoPago] = useState({
    id_metodo_pago: null,
    nombre: "",
  });

  const [formTienda, setFormTienda] = useState({
    id_tienda: null,
    nombre_tienda: "",
    direccion: "",
  });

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
        respuestaCategorias,
        respuestaUnidades,
        respuestaMetodosPago,
        respuestaTiendas,
      ] = await Promise.all([
        fetch(`${API_URL}/categorias`),
        fetch(`${API_URL}/unidades`),
        fetch(`${API_URL}/metodos-pago`),
        fetch(`${API_URL}/tiendas`),
      ]);

      const datosCategorias = respuestaCategorias.ok
        ? await respuestaCategorias.json()
        : [];
      const datosUnidades = respuestaUnidades.ok
        ? await respuestaUnidades.json()
        : [];
      const datosMetodosPago = respuestaMetodosPago.ok
        ? await respuestaMetodosPago.json()
        : [];
      const datosTiendas = respuestaTiendas.ok
        ? await respuestaTiendas.json()
        : [];

      setCategorias(normalizarLista(datosCategorias));
      setUnidades(normalizarLista(datosUnidades));
      setMetodosPago(normalizarLista(datosMetodosPago));
      setTiendas(normalizarLista(datosTiendas));
    } catch (err) {
      setError(err.message || "No se pudieron cargar las configuraciones.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const limpiarMensajes = () => {
    setMensaje("");
    setError("");
  };

  const limpiarCategoria = () => {
    setFormCategoria({
      id_categoria: null,
      nombre_categoria: "",
    });
  };

  const limpiarUnidad = () => {
    setFormUnidad({
      id_unidad: null,
      nombre_unidad: "",
    });
  };

  const limpiarMetodoPago = () => {
    setFormMetodoPago({
      id_metodo_pago: null,
      nombre: "",
    });
  };

  const limpiarTienda = () => {
    setFormTienda({
      id_tienda: null,
      nombre_tienda: "",
      direccion: "",
    });
  };

  const guardarCategoria = async () => {
    try {
      setCargando(true);
      limpiarMensajes();

      if (!formCategoria.nombre_categoria.trim()) {
        throw new Error("Escribe el nombre de la categoría.");
      }

      const editando = Boolean(formCategoria.id_categoria);

      const respuesta = await fetch(
        editando
          ? `${API_URL}/categorias/${formCategoria.id_categoria}`
          : `${API_URL}/categorias`,
        {
          method: editando ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre_categoria: formCategoria.nombre_categoria.trim(),
          }),
        },
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || "No se pudo guardar la categoría.",
        );
      }

      setMensaje(
        editando
          ? "Categoría actualizada correctamente."
          : "Categoría creada correctamente.",
      );

      limpiarCategoria();
      await cargarDatos();
    } catch (err) {
      setError(err.message || "Ocurrió un error al guardar la categoría.");
    } finally {
      setCargando(false);
    }
  };

  const guardarUnidad = async () => {
    try {
      setCargando(true);
      limpiarMensajes();

      if (!formUnidad.nombre_unidad.trim()) {
        throw new Error("Escribe el nombre de la unidad.");
      }

      const editando = Boolean(formUnidad.id_unidad);

      const respuesta = await fetch(
        editando
          ? `${API_URL}/unidades/${formUnidad.id_unidad}`
          : `${API_URL}/unidades`,
        {
          method: editando ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre_unidad: formUnidad.nombre_unidad.trim(),
          }),
        },
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || "No se pudo guardar la unidad.",
        );
      }

      setMensaje(
        editando
          ? "Unidad actualizada correctamente."
          : "Unidad creada correctamente.",
      );

      limpiarUnidad();
      await cargarDatos();
    } catch (err) {
      setError(err.message || "Ocurrió un error al guardar la unidad.");
    } finally {
      setCargando(false);
    }
  };

  const guardarMetodoPago = async () => {
    try {
      setCargando(true);
      limpiarMensajes();

      if (!formMetodoPago.nombre.trim()) {
        throw new Error("Escribe el nombre del método de pago.");
      }

      const editando = Boolean(formMetodoPago.id_metodo_pago);

      const respuesta = await fetch(
        editando
          ? `${API_URL}/metodos-pago/${formMetodoPago.id_metodo_pago}`
          : `${API_URL}/metodos-pago`,
        {
          method: editando ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre: formMetodoPago.nombre.trim(),
          }),
        },
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message ||
            datos.error ||
            "No se pudo guardar el método de pago.",
        );
      }

      setMensaje(
        editando
          ? "Método de pago actualizado correctamente."
          : "Método de pago creado correctamente.",
      );

      limpiarMetodoPago();
      await cargarDatos();
    } catch (err) {
      setError(err.message || "Ocurrió un error al guardar el método de pago.");
    } finally {
      setCargando(false);
    }
  };

  const guardarTienda = async () => {
    try {
      setCargando(true);
      limpiarMensajes();

      if (!formTienda.nombre_tienda.trim()) {
        throw new Error("Escribe el nombre de la tienda.");
      }

      const editando = Boolean(formTienda.id_tienda);

      const respuesta = await fetch(
        editando
          ? `${API_URL}/tiendas/${formTienda.id_tienda}`
          : `${API_URL}/tiendas`,
        {
          method: editando ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre_tienda: formTienda.nombre_tienda.trim(),
            direccion: formTienda.direccion.trim(),
          }),
        },
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || "No se pudo guardar la tienda.",
        );
      }

      setMensaje(
        editando
          ? "Tienda actualizada correctamente."
          : "Tienda creada correctamente.",
      );

      limpiarTienda();
      await cargarDatos();
    } catch (err) {
      setError(err.message || "Ocurrió un error al guardar la tienda.");
    } finally {
      setCargando(false);
    }
  };

  const cambiarEstado = async (tipo, id, activo) => {
    try {
      setCargando(true);
      limpiarMensajes();

      let url = "";

      if (tipo === "categorias") {
        url = `${API_URL}/categorias/${id}/${activo ? "desactivar" : "activar"}`;
      }

      if (tipo === "unidades") {
        url = `${API_URL}/unidades/${id}/${activo ? "desactivar" : "activar"}`;
      }

      if (tipo === "metodos-pago") {
        url = `${API_URL}/metodos-pago/${id}/${activo ? "desactivar" : "activar"}`;
      }

      if (tipo === "tiendas") {
        url = `${API_URL}/tiendas/${id}/${activo ? "desactivar" : "activar"}`;
      }

      const respuesta = await fetch(url, {
        method: "PATCH",
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.message || datos.error || "No se pudo cambiar el estado.",
        );
      }

      setMensaje(
        activo
          ? "Registro desactivado correctamente."
          : "Registro activado correctamente.",
      );

      await cargarDatos();
    } catch (err) {
      setError(err.message || "Ocurrió un error al cambiar el estado.");
    } finally {
      setCargando(false);
    }
  };

  const categoriasFiltradas = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    return categorias.filter((categoria) => {
      if (seccionActiva !== "categorias") {
        return true;
      }

      if (!texto) {
        return true;
      }

      return categoria.nombre_categoria?.toLowerCase().includes(texto);
    });
  }, [categorias, busqueda, seccionActiva]);

  const unidadesFiltradas = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    return unidades.filter((unidad) => {
      if (seccionActiva !== "unidades") {
        return true;
      }

      if (!texto) {
        return true;
      }

      return unidad.nombre_unidad?.toLowerCase().includes(texto);
    });
  }, [unidades, busqueda, seccionActiva]);

  const metodosPagoFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    return metodosPago.filter((metodo) => {
      if (seccionActiva !== "metodos-pago") {
        return true;
      }

      if (!texto) {
        return true;
      }

      return metodo.nombre?.toLowerCase().includes(texto);
    });
  }, [metodosPago, busqueda, seccionActiva]);

  const tiendasFiltradas = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    return tiendas.filter((tienda) => {
      if (seccionActiva !== "tiendas") {
        return true;
      }

      if (!texto) {
        return true;
      }

      return (
        tienda.nombre_tienda?.toLowerCase().includes(texto) ||
        tienda.direccion?.toLowerCase().includes(texto)
      );
    });
  }, [tiendas, busqueda, seccionActiva]);

  const seleccionarSeccion = (seccion) => {
    setSeccionActiva(seccion);
    setBusqueda("");
    limpiarMensajes();
  };

  const editarCategoria = (categoria) => {
    setFormCategoria({
      id_categoria: categoria.id_categoria,
      nombre_categoria: categoria.nombre_categoria || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const editarUnidad = (unidad) => {
    setFormUnidad({
      id_unidad: unidad.id_unidad,
      nombre_unidad: unidad.nombre_unidad || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const editarMetodoPago = (metodo) => {
    setFormMetodoPago({
      id_metodo_pago: metodo.id_metodo_pago,
      nombre: metodo.nombre || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const editarTienda = (tienda) => {
    setFormTienda({
      id_tienda: tienda.id_tienda,
      nombre_tienda: tienda.nombre_tienda || "",
      direccion: tienda.direccion || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const etiquetaEstado = (activo) => {
    if (Number(activo) === 1) {
      return (
        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-600">
          Activo
        </span>
      );
    }

    return (
      <span className="inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-600">
        Inactivo
      </span>
    );
  };

  return (
    <div className="space-y-6 overflow-x-hidden" translate="no">
      <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-3xl font-black">Configuraciones</h1>
            <p className="mt-1 text-sm text-white/80">
              Administra categorías, unidades, métodos de pago y tiendas del sistema.
            </p>
          </div>

          <button
            type="button"
            onClick={cargarDatos}
            disabled={cargando}
            className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#0f4953] transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {cargando ? "Cargando..." : "Actualizar"}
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

      <section className="grid gap-4 md:grid-cols-4">
        <button
          type="button"
          onClick={() => seleccionarSeccion("categorias")}
          className={
            seccionActiva === "categorias"
              ? "rounded-[24px] bg-[#069486] p-5 text-left text-white shadow-sm"
              : "rounded-[24px] bg-white p-5 text-left text-slate-800 shadow-sm transition hover:bg-slate-50"
          }
        >
          <p className="text-sm font-bold opacity-80">Gestión</p>
          <p className="mt-2 text-2xl font-black">Categorías</p>
          <p className="mt-1 text-sm opacity-80">
            {categorias.length} registradas
          </p>
        </button>

        <button
          type="button"
          onClick={() => seleccionarSeccion("unidades")}
          className={
            seccionActiva === "unidades"
              ? "rounded-[24px] bg-[#069486] p-5 text-left text-white shadow-sm"
              : "rounded-[24px] bg-white p-5 text-left text-slate-800 shadow-sm transition hover:bg-slate-50"
          }
        >
          <p className="text-sm font-bold opacity-80">Gestión</p>
          <p className="mt-2 text-2xl font-black">Unidades</p>
          <p className="mt-1 text-sm opacity-80">
            {unidades.length} registradas
          </p>
        </button>

        <button
          type="button"
          onClick={() => seleccionarSeccion("metodos-pago")}
          className={
            seccionActiva === "metodos-pago"
              ? "rounded-[24px] bg-[#069486] p-5 text-left text-white shadow-sm"
              : "rounded-[24px] bg-white p-5 text-left text-slate-800 shadow-sm transition hover:bg-slate-50"
          }
        >
          <p className="text-sm font-bold opacity-80">Gestión</p>
          <p className="mt-2 text-2xl font-black">Métodos de pago</p>
          <p className="mt-1 text-sm opacity-80">
            {metodosPago.length} registrados
          </p>
        </button>

        <button
          type="button"
          onClick={() => seleccionarSeccion("tiendas")}
          className={
            seccionActiva === "tiendas"
              ? "rounded-[24px] bg-[#069486] p-5 text-left text-white shadow-sm"
              : "rounded-[24px] bg-white p-5 text-left text-slate-800 shadow-sm transition hover:bg-slate-50"
          }
        >
          <p className="text-sm font-bold opacity-80">Gestión</p>
          <p className="mt-2 text-2xl font-black">Tiendas</p>
          <p className="mt-1 text-sm opacity-80">
            {tiendas.length} registradas
          </p>
        </button>
      </section>

      <section className="grid min-w-0 gap-5 xl:grid-cols-[420px_minmax(0,1fr)]">
        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          {seccionActiva === "categorias" && (
            <>
              <h2 className="mb-4 text-lg font-black text-slate-800">
                {formCategoria.id_categoria
                  ? "Editar categoría"
                  : "Nueva categoría"}
              </h2>

              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                    Nombre categoría
                  </label>
                  <input
                    type="text"
                    value={formCategoria.nombre_categoria}
                    onChange={(e) =>
                      setFormCategoria({
                        ...formCategoria,
                        nombre_categoria: e.target.value,
                      })
                    }
                    placeholder="Ej. PAPELERIA"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={guardarCategoria}
                    disabled={cargando}
                    className="flex-1 rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {formCategoria.id_categoria ? "Actualizar" : "Guardar"}
                  </button>

                  {formCategoria.id_categoria && (
                    <button
                      type="button"
                      onClick={limpiarCategoria}
                      className="rounded-2xl bg-slate-100 px-5 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-200"
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {seccionActiva === "unidades" && (
            <>
              <h2 className="mb-4 text-lg font-black text-slate-800">
                {formUnidad.id_unidad ? "Editar unidad" : "Nueva unidad"}
              </h2>

              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                    Nombre unidad
                  </label>
                  <input
                    type="text"
                    value={formUnidad.nombre_unidad}
                    onChange={(e) =>
                      setFormUnidad({
                        ...formUnidad,
                        nombre_unidad: e.target.value,
                      })
                    }
                    placeholder="Ej. UNIDAD"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={guardarUnidad}
                    disabled={cargando}
                    className="flex-1 rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {formUnidad.id_unidad ? "Actualizar" : "Guardar"}
                  </button>

                  {formUnidad.id_unidad && (
                    <button
                      type="button"
                      onClick={limpiarUnidad}
                      className="rounded-2xl bg-slate-100 px-5 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-200"
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {seccionActiva === "metodos-pago" && (
            <>
              <h2 className="mb-4 text-lg font-black text-slate-800">
                {formMetodoPago.id_metodo_pago
                  ? "Editar método de pago"
                  : "Nuevo método de pago"}
              </h2>

              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                    Nombre método
                  </label>
                  <input
                    type="text"
                    value={formMetodoPago.nombre}
                    onChange={(e) =>
                      setFormMetodoPago({
                        ...formMetodoPago,
                        nombre: e.target.value,
                      })
                    }
                    placeholder="Ej. EFECTIVO"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={guardarMetodoPago}
                    disabled={cargando}
                    className="flex-1 rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {formMetodoPago.id_metodo_pago ? "Actualizar" : "Guardar"}
                  </button>

                  {formMetodoPago.id_metodo_pago && (
                    <button
                      type="button"
                      onClick={limpiarMetodoPago}
                      className="rounded-2xl bg-slate-100 px-5 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-200"
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {seccionActiva === "tiendas" && (
            <>
              <h2 className="mb-4 text-lg font-black text-slate-800">
                {formTienda.id_tienda ? "Editar tienda" : "Nueva tienda"}
              </h2>

              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                    Nombre tienda
                  </label>
                  <input
                    type="text"
                    value={formTienda.nombre_tienda}
                    onChange={(e) =>
                      setFormTienda({
                        ...formTienda,
                        nombre_tienda: e.target.value,
                      })
                    }
                    placeholder="Ej. TIENDA PRINCIPAL"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                    Dirección
                  </label>
                  <textarea
                    value={formTienda.direccion}
                    onChange={(e) =>
                      setFormTienda({
                        ...formTienda,
                        direccion: e.target.value,
                      })
                    }
                    rows="3"
                    placeholder="Ej. Avenida Campero, El Prado, La Paz"
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={guardarTienda}
                    disabled={cargando}
                    className="flex-1 rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {formTienda.id_tienda ? "Actualizar" : "Guardar"}
                  </button>

                  {formTienda.id_tienda && (
                    <button
                      type="button"
                      onClick={limpiarTienda}
                      className="rounded-2xl bg-slate-100 px-5 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-200"
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="rounded-[26px] bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-800">
                {seccionActiva === "categorias" && "Listado de categorías"}
                {seccionActiva === "unidades" && "Listado de unidades"}
                {seccionActiva === "metodos-pago" &&
                  "Listado de métodos de pago"}
                {seccionActiva === "tiendas" && "Listado de tiendas"}
              </h2>
              <p className="text-sm text-slate-500">
                Puedes editar, activar o desactivar registros.
              </p>
            </div>

            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar..."
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20 xl:max-w-xs"
            />
          </div>

          <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full table-fixed text-left text-sm">
              <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                <tr>
                  <th className="w-[12%] px-3 py-3">ID</th>
                  <th className="w-[33%] px-3 py-3">Nombre</th>
                  {seccionActiva === "tiendas" && (
                    <th className="w-[25%] px-3 py-3">Dirección</th>
                  )}
                  <th className="w-[20%] px-3 py-3">Estado</th>
                  <th className="w-[25%] px-3 py-3 text-center">Acciones</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {seccionActiva === "categorias" &&
                  categoriasFiltradas.map((categoria) => (
                    <tr
                      key={categoria.id_categoria}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-3 py-3 font-black text-slate-800">
                        {categoria.id_categoria}
                      </td>

                      <td className="break-words px-3 py-3 font-bold text-slate-700">
                        {categoria.nombre_categoria}
                      </td>

                      <td className="px-3 py-3">
                        {etiquetaEstado(categoria.activo)}
                      </td>

                      <td className="px-3 py-3">
                        <div className="flex flex-wrap justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => editarCategoria(categoria)}
                            className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-700 transition hover:bg-slate-200"
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              cambiarEstado(
                                "categorias",
                                categoria.id_categoria,
                                Number(categoria.activo) === 1,
                              )
                            }
                            className={
                              Number(categoria.activo) === 1
                                ? "rounded-xl bg-red-50 px-3 py-2 text-xs font-black text-red-600 transition hover:bg-red-100"
                                : "rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-600 transition hover:bg-emerald-100"
                            }
                          >
                            {Number(categoria.activo) === 1
                              ? "Desactivar"
                              : "Activar"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {seccionActiva === "unidades" &&
                  unidadesFiltradas.map((unidad) => (
                    <tr
                      key={unidad.id_unidad}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-3 py-3 font-black text-slate-800">
                        {unidad.id_unidad}
                      </td>

                      <td className="break-words px-3 py-3 font-bold text-slate-700">
                        {unidad.nombre_unidad}
                      </td>

                      <td className="px-3 py-3">
                        {etiquetaEstado(unidad.activo)}
                      </td>

                      <td className="px-3 py-3">
                        <div className="flex flex-wrap justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => editarUnidad(unidad)}
                            className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-700 transition hover:bg-slate-200"
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              cambiarEstado(
                                "unidades",
                                unidad.id_unidad,
                                Number(unidad.activo) === 1,
                              )
                            }
                            className={
                              Number(unidad.activo) === 1
                                ? "rounded-xl bg-red-50 px-3 py-2 text-xs font-black text-red-600 transition hover:bg-red-100"
                                : "rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-600 transition hover:bg-emerald-100"
                            }
                          >
                            {Number(unidad.activo) === 1
                              ? "Desactivar"
                              : "Activar"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {seccionActiva === "metodos-pago" &&
                  metodosPagoFiltrados.map((metodo) => (
                    <tr
                      key={metodo.id_metodo_pago}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-3 py-3 font-black text-slate-800">
                        {metodo.id_metodo_pago}
                      </td>

                      <td className="break-words px-3 py-3 font-bold text-slate-700">
                        {metodo.nombre}
                      </td>

                      <td className="px-3 py-3">
                        {etiquetaEstado(metodo.activo)}
                      </td>

                      <td className="px-3 py-3">
                        <div className="flex flex-wrap justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => editarMetodoPago(metodo)}
                            className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-700 transition hover:bg-slate-200"
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              cambiarEstado(
                                "metodos-pago",
                                metodo.id_metodo_pago,
                                Number(metodo.activo) === 1,
                              )
                            }
                            className={
                              Number(metodo.activo) === 1
                                ? "rounded-xl bg-red-50 px-3 py-2 text-xs font-black text-red-600 transition hover:bg-red-100"
                                : "rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-600 transition hover:bg-emerald-100"
                            }
                          >
                            {Number(metodo.activo) === 1
                              ? "Desactivar"
                              : "Activar"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {seccionActiva === "tiendas" &&
                  tiendasFiltradas.map((tienda) => (
                    <tr
                      key={tienda.id_tienda}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-3 py-3 font-black text-slate-800">
                        {tienda.id_tienda}
                      </td>

                      <td className="break-words px-3 py-3 font-bold text-slate-700">
                        {tienda.nombre_tienda}
                      </td>

                      <td className="break-words px-3 py-3 text-slate-600">
                        {tienda.direccion || "-"}
                      </td>

                      <td className="px-3 py-3">
                        {etiquetaEstado(tienda.activo)}
                      </td>

                      <td className="px-3 py-3">
                        <div className="flex flex-wrap justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => editarTienda(tienda)}
                            className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-700 transition hover:bg-slate-200"
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              cambiarEstado(
                                "tiendas",
                                tienda.id_tienda,
                                Number(tienda.activo) === 1,
                              )
                            }
                            className={
                              Number(tienda.activo) === 1
                                ? "rounded-xl bg-red-50 px-3 py-2 text-xs font-black text-red-600 transition hover:bg-red-100"
                                : "rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-600 transition hover:bg-emerald-100"
                            }
                          >
                            {Number(tienda.activo) === 1
                              ? "Desactivar"
                              : "Activar"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {seccionActiva === "categorias" &&
                  categoriasFiltradas.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        No se encontraron categorías.
                      </td>
                    </tr>
                  )}

                {seccionActiva === "unidades" &&
                  unidadesFiltradas.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        No se encontraron unidades.
                      </td>
                    </tr>
                  )}

                {seccionActiva === "metodos-pago" &&
                  metodosPagoFiltrados.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        No se encontraron métodos de pago.
                      </td>
                    </tr>
                  )}

                {seccionActiva === "tiendas" &&
                  tiendasFiltradas.length === 0 && (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        No se encontraron tiendas.
                      </td>
                    </tr>
                  )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="rounded-[26px] border border-yellow-200 bg-yellow-50 p-5 text-sm text-yellow-800">
        <p className="font-black"></p>
        <p className="mt-1">
         {" "}
          <span className="font-black"></span> {" "}
          <span className="font-black"></span>.
        </p>
      </section>
    </div>
  );
}

export default AdminConfiguracionesPage;