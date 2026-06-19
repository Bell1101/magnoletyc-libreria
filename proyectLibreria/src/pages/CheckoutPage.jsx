import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

function CheckoutPage() {
  const navigate = useNavigate();
  const { carrito } = useCart();

  const [datosPedido, setDatosPedido] = useState({
    nombre: '',
    celular: '',
    ciudad: 'La Paz',
    metodoEntrega: 'Entrega a domicilio',
    direccion: '',
    observaciones: '',
    metodoPago: 'Pago al recibir',
  });

  const [error, setError] = useState('');

  const totalResumen = carrito
    .map((producto) => Number(producto.precio) * Number(producto.cantidad))
    .reduce((total, subtotal) => total + subtotal, 0);

  const cambiarDato = (e) => {
    const { name, value } = e.target;

    setDatosPedido({
      ...datosPedido,
      [name]: value,
    });
  };

  const confirmarPedido = (e) => {
  e.preventDefault();

  if (
    datosPedido.nombre.trim() === '' ||
    datosPedido.celular.trim() === '' ||
    datosPedido.direccion.trim() === ''
  ) {
    setError('Por favor completa nombre, celular y dirección.');
    return;
  }

  const nuevoPedido = {
    codigo: `MAG-${Date.now()}`,
    fecha: new Date().toLocaleString('es-BO'),
    cliente: datosPedido,
    productos: carrito,
    total: totalResumen,
    estado: 'Pendiente de confirmación',
  };

  localStorage.setItem('ultimoPedidoMagnoletyc', JSON.stringify(nuevoPedido));

  const pedidosGuardados =
    JSON.parse(localStorage.getItem('pedidosMagnoletyc')) || [];

  const nuevosPedidos = [nuevoPedido, ...pedidosGuardados];

  localStorage.setItem('pedidosMagnoletyc', JSON.stringify(nuevosPedidos));

  navigate('/pedido-completado');
};

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-8">
        <section className="mb-10 flex flex-wrap items-center justify-center gap-4 text-xl md:text-2xl">
          <div className="flex items-center gap-3 text-gray-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300 text-sm font-bold text-white">
              1
            </span>
            <span>Carrito</span>
          </div>

          <span className="text-3xl text-gray-300">›</span>

          <div className="flex items-center gap-3 font-medium text-gray-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#12b5b0] text-sm font-bold text-white">
              2
            </span>
            <span>Detalles del Pedido</span>
          </div>

          <span className="text-3xl text-gray-300">›</span>

          <div className="flex items-center gap-3 text-gray-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300 text-sm font-bold text-white">
              3
            </span>
            <span>Pedido Completado</span>
          </div>
        </section>

        {carrito.length === 0 ? (
          <section className="mx-auto max-w-3xl rounded-xl border border-gray-200 bg-white p-12 text-center">
            <h1 className="text-3xl font-bold text-gray-900">
              No hay productos en el carrito
            </h1>

            <p className="mt-3 text-gray-500">
              Agrega productos antes de continuar con el pedido.
            </p>

            <Link
              to="/home"
              className="mt-8 inline-block rounded-full border-2 border-[#12333a] px-8 py-3 font-bold text-[#12333a] hover:bg-[#12333a] hover:text-white"
            >
              ← Volver a la tienda
            </Link>
          </section>
        ) : (
          <section className="grid gap-10 lg:grid-cols-[1fr_420px]">
            <form onSubmit={confirmarPedido} className="space-y-8">
              <div>
                <h1 className="mb-5 text-2xl font-bold text-gray-900">
                  Datos de facturación y entrega
                </h1>

                {error && (
                  <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                    {error}
                  </div>
                )}

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={datosPedido.nombre}
                      onChange={cambiarDato}
                      className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                      placeholder="Ej: Juan Pérez"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Celular / WhatsApp *
                    </label>
                    <input
                      type="text"
                      name="celular"
                      value={datosPedido.celular}
                      onChange={cambiarDato}
                      className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                      placeholder="Ej: 76543210"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Ciudad *
                    </label>
                    <select
                      name="ciudad"
                      value={datosPedido.ciudad}
                      onChange={cambiarDato}
                      className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                    >
                      <option>La Paz</option>
                      <option>El Alto</option>
                      <option>Cochabamba</option>
                      <option>Santa Cruz</option>
                      <option>Oruro</option>
                      <option>Potosí</option>
                      <option>Sucre</option>
                      <option>Tarija</option>
                      <option>Beni</option>
                      <option>Pando</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Método de entrega *
                    </label>
                    <select
                      name="metodoEntrega"
                      value={datosPedido.metodoEntrega}
                      onChange={cambiarDato}
                      className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                    >
                      <option>Entrega a domicilio</option>
                      <option>Recojo en tienda</option>
                      <option>Envío por courier</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Dirección *
                    </label>
                    <input
                      type="text"
                      name="direccion"
                      value={datosPedido.direccion}
                      onChange={cambiarDato}
                      className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                      placeholder="Zona, calle, número de puerta o referencia"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Observaciones
                    </label>
                    <textarea
                      rows="4"
                      name="observaciones"
                      value={datosPedido.observaciones}
                      onChange={cambiarDato}
                      className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                      placeholder="Puedes agregar una referencia, horario de entrega o detalle adicional."
                    ></textarea>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="mb-5 text-2xl font-bold text-gray-900">
                  Método de pago
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="flex cursor-pointer items-center gap-3 rounded border border-gray-300 p-4 hover:border-[#12b5b0]">
                    <input
                      type="radio"
                      name="metodoPago"
                      value="Pago al recibir"
                      checked={datosPedido.metodoPago === 'Pago al recibir'}
                      onChange={cambiarDato}
                    />
                    <span className="font-semibold text-gray-700">
                      Pago al recibir
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded border border-gray-300 p-4 hover:border-[#12b5b0]">
                    <input
                      type="radio"
                      name="metodoPago"
                      value="Pago QR"
                      checked={datosPedido.metodoPago === 'Pago QR'}
                      onChange={cambiarDato}
                    />
                    <span className="font-semibold text-gray-700">Pago QR</span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded border border-gray-300 p-4 hover:border-[#12b5b0]">
                    <input
                      type="radio"
                      name="metodoPago"
                      value="Transferencia bancaria"
                      checked={
                        datosPedido.metodoPago === 'Transferencia bancaria'
                      }
                      onChange={cambiarDato}
                    />
                    <span className="font-semibold text-gray-700">
                      Transferencia bancaria
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded border border-gray-300 p-4 hover:border-[#12b5b0]">
                    <input
                      type="radio"
                      name="metodoPago"
                      value="Tarjeta"
                      checked={datosPedido.metodoPago === 'Tarjeta'}
                      onChange={cambiarDato}
                    />
                    <span className="font-semibold text-gray-700">Tarjeta</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/carrito"
                  className="rounded-full border-2 border-[#12333a] px-8 py-3 text-sm font-bold text-[#12333a] hover:bg-[#12333a] hover:text-white"
                >
                  ← Volver al carrito
                </Link>

                <button
                  type="submit"
                  className="rounded-full bg-[#12b5b0] px-8 py-3 text-sm font-bold text-white hover:bg-[#0e9a96]"
                >
                  Confirmar pedido
                </button>
              </div>
            </form>

            <aside className="h-fit border-l border-gray-200 pl-8">
              <h2 className="border-b border-gray-200 pb-4 text-sm font-bold uppercase tracking-[0.15em] text-gray-900">
                Tu pedido
              </h2>

              <div className="divide-y divide-gray-200">
                {carrito.map((producto) => (
                  <div
                    key={producto.id}
                    className="flex items-start justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">
                        {producto.nombre}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Cantidad: {producto.cantidad}
                      </p>
                    </div>

                    <p className="font-bold text-gray-800">
                      Bs.{' '}
                      {(
                        Number(producto.precio) * Number(producto.cantidad)
                      ).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-gray-200 pt-5">
                <div className="flex justify-between text-lg">
                  <span>Subtotal</span>
                  <span className="font-bold">
                    Bs. {totalResumen.toFixed(2)}
                  </span>
                </div>

                <div className="mt-3 flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span>A coordinar</span>
                </div>

                <div className="mt-5 flex justify-between border-t border-gray-200 pt-5 text-2xl font-bold">
                  <span>Total</span>
                  <span>Bs. {totalResumen.toFixed(2)}</span>
                </div>
              </div>
            </aside>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default CheckoutPage;