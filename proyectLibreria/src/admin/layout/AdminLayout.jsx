import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';

function AdminLayout() {
  const navigate = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(true);

  const usuarioGuardado = localStorage.getItem('usuario');
  const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    navigate('/');
  };

  const menuItems = [
    {
      nombre: 'Dashboard',
      ruta: '/admin',
      icono: '📊',
      roles: ['admin', 'vendedor', 'contador', 'almacen'],
    },
    {
      nombre: 'Productos',
      ruta: '/admin/productos',
      icono: '📦',
      roles: ['admin', 'almacen'],
    },
    {
      nombre: 'Inventario',
      ruta: '/admin/inventario',
      icono: '📋',
      roles: ['admin', 'almacen'],
    },
    {
      nombre: 'Cotizaciones',
      ruta: '/admin/cotizaciones',
      icono: '🧾',
      roles: ['admin', 'vendedor'],
    },
    {
      nombre: 'Ventas',
      ruta: '/admin/ventas',
      icono: '🛒',
      roles: ['admin', 'vendedor'],
    },
    {
      nombre: 'Compras',
      ruta: '/admin/compras',
      icono: '📥',
      roles: ['admin', 'contador'],
    },
    {
      nombre: 'Clientes',
      ruta: '/admin/clientes',
      icono: '👥',
      roles: ['admin', 'vendedor'],
    },
    {
      nombre: 'Proveedores',
      ruta: '/admin/proveedores',
      icono: '🚚',
      roles: ['admin', 'contador'],
    },
    {
      nombre: 'Gastos',
      ruta: '/admin/gastos',
      icono: '💸',
      roles: ['admin', 'contador'],
    },
    {
      nombre: 'Arqueo de caja',
      ruta: '/admin/arqueo-caja',
      icono: '💰',
      roles: ['admin', 'contador', 'vendedor'],
    },
    {
      nombre: 'Reportes',
      ruta: '/admin/reportes',
      icono: '📈',
      roles: ['admin', 'contador'],
    },
    {
      nombre: 'Configuraciones',
      ruta: '/admin/configuraciones',
      icono: '⚙️',
      roles: ['admin'],
    },
  ];

  const menuVisible = menuItems.filter((item) =>
    item.roles.includes(usuario?.rol)
  );

  return (
    <div className="min-h-screen bg-slate-100">
      {menuAbierto && (
        <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 border-r border-slate-200 bg-[#0f4953] text-white shadow-xl lg:block">
          <div className="flex h-20 items-center border-b border-white/10 px-6">
            <div>
              <h1 className="text-2xl font-black tracking-wide">Magnoletyc</h1>
              <p className="text-xs text-white/70">Panel administrativo</p>
            </div>
          </div>

          <nav className="space-y-1 px-4 py-5">
            {menuVisible.map((item) => (
              <NavLink
                key={item.ruta}
                to={item.ruta}
                end={item.ruta === '/admin'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-white text-[#0f4953] shadow-md'
                      : 'text-white/85 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="text-lg">{item.icono}</span>
                <span>{item.nombre}</span>
              </NavLink>
            ))}
          </nav>
        </aside>
      )}

      <div className={menuAbierto ? 'lg:pl-72' : 'lg:pl-0'}>
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 shadow-sm lg:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuAbierto(!menuAbierto)}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-[#069486] hover:bg-[#069486] hover:text-white"
            >
              {menuAbierto ? '☰ Ocultar menú' : '☰ Mostrar menú'}
            </button>

            <div>
              <h2 className="text-xl font-black text-slate-800">
                Panel administrativo
              </h2>
              <p className="text-sm text-slate-500">
                Gestión interna de la librería
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/home"
              className="hidden rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-600 transition hover:border-[#069486] hover:text-[#069486] md:inline-flex"
            >
              Ver tienda
            </Link>

            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold text-slate-800">
                {usuario?.nombre}
              </p>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                {usuario?.rol}
              </p>
            </div>

            <button
              type="button"
              onClick={cerrarSesion}
              className="rounded-full bg-[#069486] px-4 py-2 text-sm font-bold text-white shadow transition hover:bg-[#0f4953]"
            >
              Cerrar sesión
            </button>
          </div>
        </header>

        <main className="min-h-[calc(100vh-80px)] px-5 py-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;