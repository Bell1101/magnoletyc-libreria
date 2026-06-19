import { useEffect, useMemo, useState } from 'react';

const API_URL = 'http://localhost:3000';

function AdminGastosPage() {
    const [gastos, setGastos] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [filtro, setFiltro] = useState('TODOS');
    const [gastoEditando, setGastoEditando] = useState(null);

    const [formulario, setFormulario] = useState({
        tipo_gasto: '',
        monto: '',
        fecha: new Date().toISOString().slice(0, 10),
        descripcion: '',
    });

    const [cargando, setCargando] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    const cargarGastos = async () => {
        try {
            setError('');

            const respuesta = await fetch(`${API_URL}/gastos`);

            if (!respuesta.ok) {
                throw new Error('No se pudieron cargar los gastos.');
            }

            const datos = await respuesta.json();
            setGastos(Array.isArray(datos) ? datos : []);
        } catch (err) {
            setError(err.message || 'Ocurrió un error al cargar los gastos.');
        }
    };

    useEffect(() => {
        cargarGastos();
    }, []);

    const manejarCambio = (campo, valor) => {
        setFormulario({
            ...formulario,
            [campo]: valor,
        });
    };

    const limpiarFormulario = () => {
        setGastoEditando(null);
        setFormulario({
            tipo_gasto: '',
            monto: '',
            fecha: new Date().toISOString().slice(0, 10),
            descripcion: '',
        });
        setMensaje('');
        setError('');
    };

    const obtenerFechaGasto = (gasto) => {
        return gasto.fecha || gasto.fecha_gasto || gasto.fecha_creacion || null;
    };

    const obtenerFechaClave = (fecha) => {
        if (!fecha) {
            return '';
        }

        const textoFecha = String(fecha);

        // Si viene como "2026-06-12" o "2026-06-12T00:00:00.000Z"
        return textoFecha.slice(0, 10);
    };

    const obtenerFechaHoyClave = () => {
        const hoy = new Date();
        const anio = hoy.getFullYear();
        const mes = String(hoy.getMonth() + 1).padStart(2, '0');
        const dia = String(hoy.getDate()).padStart(2, '0');

        return `${anio}-${mes}-${dia}`;
    };

    const mostrarFecha = (fecha) => {
        const clave = obtenerFechaClave(fecha);

        if (!clave) {
            return '-';
        }

        const [anio, mes, dia] = clave.split('-');

        return `${dia}/${mes}/${anio}`;
    };

    const gastosFiltrados = useMemo(() => {
        const texto = busqueda.toLowerCase().trim();
        const hoyClave = obtenerFechaHoyClave();

        const hoy = new Date(`${hoyClave}T00:00:00`);
        const hace7Dias = new Date(hoy);
        hace7Dias.setDate(hace7Dias.getDate() - 7);

        const hace15Dias = new Date(hoy);
        hace15Dias.setDate(hace15Dias.getDate() - 15);

        return gastos.filter((gasto) => {
            const fechaClave = obtenerFechaClave(obtenerFechaGasto(gasto));

            let cumpleFiltro = true;

            if (filtro === 'HOY') {
                cumpleFiltro = fechaClave === hoyClave;
            }

            if (filtro === 'SEMANA') {
                const fechaGasto = new Date(`${fechaClave}T00:00:00`);
                cumpleFiltro = fechaClave && fechaGasto >= hace7Dias && fechaGasto <= hoy;
            }

            if (filtro === '15DIAS') {
                const fechaGasto = new Date(`${fechaClave}T00:00:00`);
                cumpleFiltro = fechaClave && fechaGasto >= hace15Dias && fechaGasto <= hoy;
            }

            if (!cumpleFiltro) {
                return false;
            }

            if (!texto) {
                return true;
            }

            return (
                gasto.tipo_gasto?.toLowerCase().includes(texto) ||
                gasto.descripcion?.toLowerCase().includes(texto) ||
                String(gasto.monto || '').includes(texto)
            );
        });
    }, [gastos, busqueda, filtro]);

    const totalGastos = gastosFiltrados.reduce((acumulado, gasto) => {
        return acumulado + Number(gasto.monto || 0);
    }, 0);

    const gastosActivos = gastos.filter((g) => Number(g.activo) === 1).length;
    const gastosInactivos = gastos.filter((g) => Number(g.activo) === 0).length;

    const editarGasto = (gasto) => {
        setGastoEditando(gasto);

        const fecha = obtenerFechaGasto(gasto);

        setFormulario({
            tipo_gasto: gasto.tipo_gasto || '',
            monto: Number(gasto.monto || 0),
            fecha: fecha ? new Date(fecha).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10),
            descripcion: gasto.descripcion || '',
        });

        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    const guardarGasto = async () => {
        try {
            setCargando(true);
            setMensaje('');
            setError('');

            if (!formulario.tipo_gasto.trim()) {
                throw new Error('El tipo de gasto es obligatorio.');
            }

            if (Number(formulario.monto) <= 0) {
                throw new Error('El monto debe ser mayor a 0.');
            }

            const usuarioGuardado = localStorage.getItem('usuario');
            const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;

            const cuerpo = gastoEditando
                ? {
                    tipo_gasto: formulario.tipo_gasto.trim(),
                    monto: Number(formulario.monto || 0),
                    fecha: formulario.fecha,
                    descripcion: formulario.descripcion.trim(),
                }
                : {
                    id_usuario: Number(usuario?.id_usuario || 1),
                    tipo_gasto: formulario.tipo_gasto.trim(),
                    monto: Number(formulario.monto || 0),
                    fecha: formulario.fecha,
                    descripcion: formulario.descripcion.trim(),
                };

            const url = gastoEditando
                ? `${API_URL}/gastos/${gastoEditando.id_gasto}`
                : `${API_URL}/gastos`;

            const metodo = gastoEditando ? 'PATCH' : 'POST';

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
                    datos.message || datos.error || 'No se pudo guardar el gasto.'
                );
            }

            setMensaje(
                gastoEditando
                    ? 'Gasto actualizado correctamente.'
                    : 'Gasto registrado correctamente.'
            );

            limpiarFormulario();
            await cargarGastos();
        } catch (err) {
            setError(err.message || 'Ocurrió un error al guardar el gasto.');
        } finally {
            setCargando(false);
        }
    };

    const cambiarEstadoGasto = async (gasto) => {
        try {
            setMensaje('');
            setError('');

            const accion = Number(gasto.activo) === 1 ? 'desactivar' : 'activar';

            const respuesta = await fetch(`${API_URL}/gastos/${gasto.id_gasto}/${accion}`, {
                method: 'PATCH',
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.message || datos.error || 'No se pudo cambiar el estado del gasto.'
                );
            }

            setMensaje(datos.mensaje || 'Estado actualizado correctamente.');
            await cargarGastos();
        } catch (err) {
            setError(err.message || 'Ocurrió un error al cambiar el estado.');
        }
    };

    return (
        <div className="space-y-6 overflow-x-hidden">
            <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-6 text-white shadow-xl">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                    <div>
                        <h1 className="text-3xl font-black">Gastos</h1>
                        <p className="mt-1 text-sm text-white/80">
                            Registra gastos operativos para caja, arqueos y reportes.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={limpiarFormulario}
                            className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0f4953]"
                        >
                            Nuevo gasto
                        </button>

                        <button
                            type="button"
                            onClick={cargarGastos}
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
                <div className="rounded-[26px] bg-white p-5 shadow-sm">
                    <h2 className="mb-4 text-lg font-black text-slate-800">
                        {gastoEditando ? 'Editar gasto' : 'Nuevo gasto'}
                    </h2>

                    {gastoEditando && (
                        <div className="mb-4 rounded-2xl bg-[#069486]/10 px-4 py-3 text-sm font-bold text-[#069486]">
                            Editando gasto #{gastoEditando.id_gasto}
                        </div>
                    )}

                    <div className="space-y-3">
                        <div>
                            <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                                Tipo de gasto
                            </label>
                            <input
                                type="text"
                                value={formulario.tipo_gasto}
                                onChange={(e) => manejarCambio('tipo_gasto', e.target.value)}
                                placeholder="Ej. Transporte, alquiler, limpieza"
                                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                                    Monto Bs
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={formulario.monto}
                                    onChange={(e) => manejarCambio('monto', e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                                    Fecha
                                </label>
                                <input
                                    type="date"
                                    value={formulario.fecha}
                                    onChange={(e) => manejarCambio('fecha', e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                                Descripción
                            </label>
                            <textarea
                                value={formulario.descripcion}
                                onChange={(e) => manejarCambio('descripcion', e.target.value)}
                                placeholder="Detalle del gasto..."
                                rows="4"
                                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                            />
                        </div>

                        <div className="grid gap-3 pt-3 sm:grid-cols-2">
                            <button
                                type="button"
                                onClick={guardarGasto}
                                disabled={cargando}
                                className="rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {cargando
                                    ? 'Guardando...'
                                    : gastoEditando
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
                            <p className="text-sm font-bold text-slate-500">Total filtrado</p>
                            <p className="mt-2 text-3xl font-black text-slate-800">
                                Bs {totalGastos.toFixed(2)}
                            </p>
                        </div>

                        <div className="rounded-[24px] bg-white p-5 shadow-sm">
                            <p className="text-sm font-bold text-slate-500">Activos</p>
                            <p className="mt-2 text-3xl font-black text-[#069486]">
                                {gastosActivos}
                            </p>
                        </div>

                        <div className="rounded-[24px] bg-white p-5 shadow-sm">
                            <p className="text-sm font-bold text-slate-500">Inactivos</p>
                            <p className="mt-2 text-3xl font-black text-red-500">
                                {gastosInactivos}
                            </p>
                        </div>
                    </div>

                    <div className="rounded-[26px] bg-white p-5 shadow-sm">
                        <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
                            <div>
                                <h2 className="text-lg font-black text-slate-800">
                                    Lista de gastos
                                </h2>
                                <p className="text-sm text-slate-500">
                                    Filtra gastos por fecha, descripción o tipo.
                                </p>
                            </div>

                            <input
                                type="text"
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                                placeholder="Buscar tipo, monto o descripción..."
                                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20 xl:max-w-md"
                            />
                        </div>

                        <div className="mb-4 flex flex-wrap gap-2">
                            {[
                                { id: 'HOY', texto: 'Hoy' },
                                { id: 'SEMANA', texto: 'Esta semana' },
                                { id: '15DIAS', texto: '15 días' },
                                { id: 'TODOS', texto: 'Todos' },
                            ].map((opcion) => (
                                <button
                                    key={opcion.id}
                                    type="button"
                                    onClick={() => setFiltro(opcion.id)}
                                    className={
                                        filtro === opcion.id
                                            ? 'rounded-xl bg-[#069486] px-4 py-2 text-xs font-black text-white'
                                            : 'rounded-xl bg-slate-100 px-4 py-2 text-xs font-black text-slate-600 transition hover:bg-slate-200'
                                    }
                                >
                                    {opcion.texto}
                                </button>
                            ))}
                        </div>

                        <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
                            <table className="w-full table-fixed text-left text-sm">
                                <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                                    <tr>
                                        <th className="w-[16%] px-3 py-3">Fecha</th>
                                        <th className="w-[20%] px-3 py-3">Tipo</th>
                                        <th className="w-[16%] px-3 py-3">Monto</th>
                                        <th className="w-[28%] px-3 py-3">Descripción</th>
                                        <th className="w-[8%] px-3 py-3">Estado</th>
                                        <th className="w-[12%] px-3 py-3 text-center">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {gastosFiltrados.map((gasto) => (
                                        <tr key={gasto.id_gasto} className="transition hover:bg-slate-50">
                                            <td className="px-3 py-3 text-slate-600">
                                                {mostrarFecha(obtenerFechaGasto(gasto))}
                                            </td>

                                            <td className="break-words px-3 py-3 font-black text-slate-800">
                                                {gasto.tipo_gasto || '-'}
                                            </td>

                                            <td className="px-3 py-3 font-black text-red-500">
                                                Bs {Number(gasto.monto || 0).toFixed(2)}
                                            </td>

                                            <td className="break-words px-3 py-3 text-slate-600">
                                                {gasto.descripcion || '-'}
                                            </td>

                                            <td className="px-3 py-3">
                                                {Number(gasto.activo) === 1 ? (
                                                    <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-600">
                                                        Activo
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-600">
                                                        Inactivo
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-3 py-3 align-top">
                                                <div className="grid gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => editarGasto(gasto)}
                                                        className="w-full rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-700 transition hover:bg-slate-200"
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => cambiarEstadoGasto(gasto)}
                                                        className={
                                                            Number(gasto.activo) === 1
                                                                ? 'w-full rounded-xl bg-red-50 px-3 py-2 text-xs font-black text-red-600 transition hover:bg-red-100'
                                                                : 'w-full rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-600 transition hover:bg-emerald-100'
                                                        }
                                                    >
                                                        {Number(gasto.activo) === 1 ? 'Desactivar' : 'Activar'}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}

                                    {gastosFiltrados.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="6"
                                                className="px-4 py-10 text-center text-slate-500"
                                            >
                                                No se encontraron gastos.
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

export default AdminGastosPage;