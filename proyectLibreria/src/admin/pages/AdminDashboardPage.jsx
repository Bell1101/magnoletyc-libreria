import { Link } from 'react-router-dom';

function AdminDashboardPage() {
  const tarjetas = [
    {
      titulo: 'Productos',
      descripcion: 'Gestionar productos, precios, margen y stock ideal.',
      ruta: '/admin/productos',
      icono: '📦',
    },
    {
      titulo: 'Cotizaciones',
      descripcion: 'Crear presupuestos para clientes con productos y totales.',
      ruta: '/admin/cotizaciones',
      icono: '🧾',
    },
    {
      titulo: 'Ventas',
      descripcion: 'Registrar ventas, clientes por pagar y movimientos.',
      ruta: '/admin/ventas',
      icono: '🛒',
    },
    {
      titulo: 'Gastos',
      descripcion: 'Registrar gastos administrativos, operativos y otros.',
      ruta: '/admin/gastos',
      icono: '💸',
    },
    {
      titulo: 'Inventario',
      descripcion: 'Ver existencias, entradas, salidas y stock ideal.',
      ruta: '/admin/inventario',
      icono: '📋',
    },
    {
      titulo: 'Reportes',
      descripcion: 'Consultar ingresos, inventario y estado de resultados.',
      ruta: '/admin/reportes',
      icono: '📈',
    },
  ];

  return (
    <div>
      <div className="mb-8 rounded-3xl bg-gradient-to-r from-[#0f4953] to-[#069486] p-8 text-white shadow-xl">
        <h1 className="text-3xl font-black">Bienvenido al panel</h1>
        <p className="mt-2 max-w-3xl text-white/80">
          Desde aquí podrás administrar productos, cotizaciones, ventas,
          gastos, inventario, reportes y configuraciones del sistema.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {tarjetas.map((item) => (
          <Link
            key={item.ruta}
            to={item.ruta}
            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#069486] hover:shadow-xl"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#069486]/10 text-3xl">
              {item.icono}
            </div>

            <h2 className="text-xl font-black text-slate-800 group-hover:text-[#069486]">
              {item.titulo}
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {item.descripcion}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboardPage;