import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function AdminPedidosPage() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const pedidosGuardados =
      JSON.parse(localStorage.getItem('pedidosMagnoletyc')) || [];

    setPedidos(pedidosGuardados);
  }, []);

  const cambiarEstado = (codigo, nuevoEstado) => {
    const pedidosActualizados = pedidos.map((pedido) =>
      pedido.codigo === codigo
        ? {
            ...pedido,
            estado: nuevoEstado,
          }
        : pedido
    );

    setPedidos(pedidosActualizados);
    localStorage.setItem(
      'pedidosMagnoletyc',
      JSON.stringify(pedidosActualizados)
    );
  };

  const eliminarPedido = (codigo) => {
    const confirmar = window.confirm(
      '¿Seguro que deseas eliminar este pedido?'
    );

    if (!confirmar) return;

    const pedidosFiltrados = pedidos.filter(
      (pedido) => pedido.codigo !== codigo
    );

    setPedidos(pedidosFiltrados);
    localStorage.setItem('pedidosMagnoletyc', JSON.stringify(pedidosFiltrados));
  };

  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm text-gray-500">
              <Link to="/home" className="hover:text-[#12b5b0]">
                Inicio
              </Link>
              <span> » </span>
              <span>Administrador</span>
            </p>

            <h1 className="mt-3 text-3xl font-bold text-gray-900">
              Pedidos recibidos
            </h1>

            <p className="mt-2 text-gray-500">
              Aquí se muestran los pedidos guardados en el navegador.
            </p>
          </div>

          <div className="rounded-full bg-white px-6 py-3 text-sm font-bold text-gray-700 shadow-sm">
            Total pedidos: {pedidos.length}
          </div>
        </div>

        {pedidos.length === 0 ? (
          <section className="rounded-2xl bg-white p-12 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">
              No hay pedidos registrados
            </h2>

            <p className="mt-2 text-gray-500">
              Cuando un cliente confirme una compra, aparecerá aquí.
            </p>

            <Link
              to="/home"
              className="mt-6 inline-block rounded-full bg-[#12b5b0] px-8 py-3 text-sm font-bold text-white hover:bg-[#0e9a96]"
            >
              Volver a la tienda
            </Link>
          </section>
        ) : (
          <div className="space-y-6">
            {pedidos.map((pedido) => (
              <section
                key={pedido.codigo}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex flex-col justify-between gap-4 border-b border-gray-200 pb-5 md:flex-row md:items-center">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Pedido {pedido.codigo}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Fecha: {pedido.fecha}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <select
                      value={pedido.estado}
                      onChange={(e) =>
                        cambiarEstado(pedido.codigo, e.target.value)
                      }
                      className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold outline-none focus:border-[#12b5b0]"
                    >
                      <option>Pendiente de confirmación</option>
                      <option>Confirmado</option>
                      <option>En preparación</option>
                      <option>Enviado</option>
                      <option>Entregado</option>
                      <option>Cancelado</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => eliminarPedido(pedido.codigo)}
                      className="rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-100"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
                  <div>
                    <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-gray-900">
                      Productos
                    </h3>

                    <div className="divide-y divide-gray-200">
                      {pedido.productos.map((producto) => (
                        <div
                          key={`${pedido.codigo}-${producto.id}`}
                          className="flex items-center justify-between gap-4 py-4"
                        >
                          <div className="flex items-center gap-4">
                            <img
                              src={producto.imagen}
                              alt={producto.nombre}
                              className="h-16 w-16 object-contain"
                            />

                            <div>
                              <p className="font-semibold text-gray-900">
                                {producto.nombre}
                              </p>

                              <p className="mt-1 text-sm text-gray-500">
                                Cantidad: {producto.cantidad} | Precio: Bs.{' '}
                                {Number(producto.precio).toFixed(2)}
                              </p>
                            </div>
                          </div>

                          <p className="font-bold text-gray-900">
                            Bs.{' '}
                            {(
                              Number(producto.precio) *
                              Number(producto.cantidad)
                            ).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex justify-end border-t border-gray-200 pt-5">
                      <p className="text-2xl font-bold text-gray-900">
                        Total: Bs. {Number(pedido.total).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <aside className="rounded-xl bg-gray-50 p-5">
                    <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-gray-900">
                      Cliente
                    </h3>

                    <div className="space-y-3 text-sm text-gray-700">
                      <div>
                        <p className="font-bold text-gray-900">Nombre</p>
                        <p>{pedido.cliente.nombre}</p>
                      </div>

                      <div>
                        <p className="font-bold text-gray-900">Celular</p>
                        <p>{pedido.cliente.celular}</p>
                      </div>

                      <div>
                        <p className="font-bold text-gray-900">Ciudad</p>
                        <p>{pedido.cliente.ciudad}</p>
                      </div>

                      <div>
                        <p className="font-bold text-gray-900">Dirección</p>
                        <p>{pedido.cliente.direccion}</p>
                      </div>

                      <div>
                        <p className="font-bold text-gray-900">Entrega</p>
                        <p>{pedido.cliente.metodoEntrega}</p>
                      </div>

                      <div>
                        <p className="font-bold text-gray-900">Pago</p>
                        <p>{pedido.cliente.metodoPago}</p>
                      </div>

                      {pedido.cliente.observaciones && (
                        <div>
                          <p className="font-bold text-gray-900">
                            Observaciones
                          </p>
                          <p>{pedido.cliente.observaciones}</p>
                        </div>
                      )}

                      <div>
                        <p className="font-bold text-gray-900">Estado</p>
                        <p className="font-bold text-[#12b5b0]">
                          {pedido.estado}
                        </p>
                      </div>
                    </div>
                  </aside>
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default AdminPedidosPage;