import { useEffect, useMemo, useState } from 'react';

const API_URL = 'http://localhost:3000';

function AdminClientesPage() {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [clienteEditando, setClienteEditando] = useState(null);

  const [formulario, setFormulario] = useState({
    nombre: '',
    razon_social: '',
    nit: '',
    celular: '',
    direccion: '',
  });

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const cargarClientes = async () => {
    try {
      setError('');

      const respuesta = await fetch(`${API_URL}/clientes`);

      if (!respuesta.ok) {
        throw new Error('No se pudieron cargar los clientes.');
      }

      const datos = await respuesta.json();
      setClientes(datos);
    } catch (err) {
      setError(err.message || 'Ocurrió un error al cargar los clientes.');
    }
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  const clientesFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    if (!texto) {
      return clientes;
    }

    return clientes.filter((cliente) => {
      return (
        cliente.nombre?.toLowerCase().includes(texto) ||
        cliente.razon_social?.toLowerCase().includes(texto) ||
        cliente.nit?.toLowerCase().includes(texto) ||
        cliente.celular?.toLowerCase().includes(texto) ||
        cliente.direccion?.toLowerCase().includes(texto)
      );
    });
  }, [busqueda, clientes]);

  const totalClientes = clientes.length;
  const clientesActivos = clientes.filter((c) => Number(c.activo) === 1).length;
  const clientesInactivos = clientes.filter((c) => Number(c.activo) === 0).length;

  const manejarCambio = (campo, valor) => {
    setFormulario({
      ...formulario,
      [campo]: valor,
    });
  };

  const limpiarFormulario = () => {
    setClienteEditando(null);
    setFormulario({
      nombre: '',
      razon_social: '',
      nit: '',
      celular: '',
      direccion: '',
    });
    setMensaje('');
    setError('');
  };

  const editarCliente = (cliente) => {
    setClienteEditando(cliente);

    setFormulario({
      nombre: cliente.nombre || '',
      razon_social: cliente.razon_social || '',
      nit: cliente.nit || '',
      celular: cliente.celular || '',
      direccion: cliente.direccion || '',
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const guardarCliente = async () => {
    try {
      setCargando(true);
      setMensaje('');
      setError('');

      if (!formulario.nombre.trim()) {
        throw new Error('El nombre del cliente es obligatorio.');
      }

      const cuerpo = {
        nombre: formulario.nombre.trim(),
        razon_social: formulario.razon_social.trim(),
        nit: formulario.nit.trim(),
        celular: formulario.celular.trim(),
        direccion: formulario.direccion.trim(),
      };

      const url = clienteEditando
        ? `${API_URL}/clientes/${clienteEditando.id_cliente}`
        : `${API_URL}/clientes`;

      const metodo = clienteEditando ? 'PATCH' : 'POST';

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
          datos.message || datos.error || 'No se pudo guardar el cliente.'
        );
      }

      setMensaje(
        clienteEditando
          ? `Cliente "${datos.nombre}" actualizado correctamente.`
          : `Cliente "${datos.nombre}" creado correctamente.`
      );

      limpiarFormulario();
      await cargarClientes();
    } catch (err) {
      setError(err.message || 'Ocurrió un error al guardar el cliente.');
    } finally {
      setCargando(false);
    }
  };

  const cambiarEstadoCliente = async (cliente) => {
    try {
      setMensaje('');
      setError('');

      const accion = Number(cliente.activo) === 1 ? 'desactivar' : 'activar';

      const respuesta = await fetch(
        `${API_URL}/clientes/${cliente.id_cliente}/${accion}`,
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
      await cargarClientes();
    } catch (err) {
      setError(err.message || 'Ocurrió un error al cambiar el estado.');
    }
  };

  return (
    <div className="space-y-6 overflow-x-hidden">
      <section className="rounded-[28px] bg-gradient-to-r from-[#0f4953] via-[#0b716c] to-[#069486] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-3xl font-black">Clientes</h1>
            <p className="mt-1 text-sm text-white/80">
              Administra clientes para cotizaciones, ventas y facturación.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={limpiarFormulario}
              className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0f4953]"
            >
              Nuevo cliente
            </button>

            <button
              type="button"
              onClick={cargarClientes}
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
            {clienteEditando ? 'Editar cliente' : 'Nuevo cliente'}
          </h2>

          {clienteEditando && (
            <div className="mb-4 rounded-2xl bg-[#069486]/10 px-4 py-3 text-sm font-bold text-[#069486]">
              Editando: {clienteEditando.nombre}
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                Nombre
              </label>
              <input
                type="text"
                value={formulario.nombre}
                onChange={(e) => manejarCambio('nombre', e.target.value)}
                placeholder="Ej. Juan Pérez"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                Razón social
              </label>
              <input
                type="text"
                value={formulario.razon_social}
                onChange={(e) =>
                  manejarCambio('razon_social', e.target.value)
                }
                placeholder="Ej. Empresa ABC S.R.L."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  NIT / CI
                </label>
                <input
                  type="text"
                  value={formulario.nit}
                  onChange={(e) => manejarCambio('nit', e.target.value)}
                  placeholder="Ej. 1234567"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                  Celular
                </label>
                <input
                  type="text"
                  value={formulario.celular}
                  onChange={(e) => manejarCambio('celular', e.target.value)}
                  placeholder="Ej. 70000000"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-black uppercase text-slate-500">
                Dirección
              </label>
              <textarea
                value={formulario.direccion}
                onChange={(e) => manejarCambio('direccion', e.target.value)}
                placeholder="Ej. Av. principal #123"
                rows="3"
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20"
              />
            </div>

            <div className="grid gap-3 pt-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={guardarCliente}
                disabled={cargando}
                className="rounded-2xl bg-[#069486] px-5 py-3 text-sm font-black text-white shadow transition hover:bg-[#0f4953] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cargando
                  ? 'Guardando...'
                  : clienteEditando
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
              <p className="text-sm font-bold text-slate-500">Total clientes</p>
              <p className="mt-2 text-3xl font-black text-slate-800">
                {totalClientes}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Activos</p>
              <p className="mt-2 text-3xl font-black text-[#069486]">
                {clientesActivos}
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">Inactivos</p>
              <p className="mt-2 text-3xl font-black text-red-500">
                {clientesInactivos}
              </p>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-800">
                  Lista de clientes
                </h2>
                <p className="text-sm text-slate-500">
                  Busca, edita o cambia el estado de tus clientes.
                </p>
              </div>

              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar cliente, razón social, NIT o celular..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#069486] focus:ring-2 focus:ring-[#069486]/20 xl:max-w-md"
              />
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="bg-[#5f82e8] text-xs uppercase text-white">
                  <tr>
                    <th className="w-[22%] px-3 py-3">Cliente</th>
                    <th className="w-[22%] px-3 py-3">Razón social</th>
                    <th className="w-[13%] px-3 py-3">NIT / CI</th>
                    <th className="w-[13%] px-3 py-3">Celular</th>
                    <th className="w-[18%] px-3 py-3">Dirección</th>
                    <th className="w-[12%] px-3 py-3 text-center">Acciones</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {clientesFiltrados.map((cliente) => (
                    <tr
                      key={cliente.id_cliente}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-3 py-3 align-top">
                        <p className="line-clamp-2 font-black text-slate-800">
                          {cliente.nombre}
                        </p>

                        <div className="mt-2">
                          {Number(cliente.activo) === 1 ? (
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
                        {cliente.razon_social || '-'}
                      </td>

                      <td className="break-words px-3 py-3 align-top font-bold text-slate-700">
                        {cliente.nit || '-'}
                      </td>

                      <td className="break-words px-3 py-3 align-top text-slate-600">
                        {cliente.celular || '-'}
                      </td>

                      <td className="break-words px-3 py-3 align-top text-slate-600">
                        {cliente.direccion || '-'}
                      </td>

                      <td className="px-3 py-3 align-top">
                        <div className="grid gap-2">
                          <button
                            type="button"
                            onClick={() => editarCliente(cliente)}
                            className="w-full rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-700 transition hover:bg-slate-200"
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            onClick={() => cambiarEstadoCliente(cliente)}
                            className={
                              Number(cliente.activo) === 1
                                ? 'w-full rounded-xl bg-red-50 px-3 py-2 text-xs font-black text-red-600 transition hover:bg-red-100'
                                : 'w-full rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-600 transition hover:bg-emerald-100'
                            }
                          >
                            {Number(cliente.activo) === 1
                              ? 'Desactivar'
                              : 'Activar'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {clientesFiltrados.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-4 py-10 text-center text-slate-500"
                      >
                        No se encontraron clientes.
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

export default AdminClientesPage;