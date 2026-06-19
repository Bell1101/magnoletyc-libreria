import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function ContactPage() {
  const [mensajeEnviado, setMensajeEnviado] = useState(false);

  const enviarMensaje = (e) => {
    e.preventDefault();
    setMensajeEnviado(true);
  };

  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm text-gray-500">
            <Link to="/home" className="hover:text-[#12b5b0]">
              Inicio
            </Link>
            <span> » </span>
            <span>Contacto</span>
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900">
            Contacto
          </h1>

          <p className="mt-2 max-w-3xl text-gray-500">
            Estamos para ayudarte con tus pedidos, cotizaciones, envíos y
            consultas sobre productos de librería, papelería y oficina.
          </p>
        </div>

        <section className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              Envíanos un mensaje
            </h2>

            <p className="mb-6 text-sm text-gray-500">
              Completa el formulario y nos pondremos en contacto contigo.
            </p>

            {mensajeEnviado && (
              <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                Tu mensaje fue registrado correctamente. Pronto nos
                comunicaremos contigo.
              </div>
            )}

            <form onSubmit={enviarMensaje} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Juan Pérez"
                    className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Celular / WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: 76543210"
                    className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    placeholder="Ej: cliente@gmail.com"
                    className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Asunto *
                  </label>
                  <select
                    required
                    className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                  >
                    <option>Consulta sobre productos</option>
                    <option>Pedido o compra</option>
                    <option>Envíos y entregas</option>
                    <option>Cotización para institución</option>
                    <option>Otro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Mensaje *
                </label>
                <textarea
                  rows="6"
                  required
                  placeholder="Escribe tu consulta o detalle del pedido..."
                  className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="rounded-full bg-[#12b5b0] px-8 py-3 text-sm font-bold text-white hover:bg-[#0e9a96]"
              >
                Enviar mensaje
              </button>
            </form>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-2xl font-bold text-gray-900">
                Atención al cliente
              </h2>

              <div className="space-y-5 text-sm text-gray-700">
                <div>
                  <p className="font-bold text-gray-900">WhatsApp</p>
                  <p>76543210</p>
                </div>

                <div>
                  <p className="font-bold text-gray-900">Correo</p>
                  <p>ventas@magnoletyc.com</p>
                </div>

                <div>
                  <p className="font-bold text-gray-900">Dirección</p>
                  <p>La Paz, Bolivia</p>
                </div>

                <div>
                  <p className="font-bold text-gray-900">Horario de atención</p>
                  <p>Lunes a sábado: 08:30 a 19:00</p>
                  <p>Domingos y feriados: cerrado</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href="https://wa.me/59176543210"
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-full bg-[#12b5b0] px-6 py-3 text-center text-sm font-bold text-white hover:bg-[#0e9a96]"
                >
                  Escribir por WhatsApp
                </a>

                <a
                  href="mailto:ventas@magnoletyc.com"
                  className="block rounded-full border-2 border-[#12333a] px-6 py-3 text-center text-sm font-bold text-[#12333a] hover:bg-[#12333a] hover:text-white"
                >
                  Enviar correo
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[#12333a] p-6 text-white shadow-sm">
              <h3 className="text-xl font-bold">¿Necesitas una cotización?</h3>

              <p className="mt-3 text-sm leading-6 text-white/80">
                Podemos ayudarte con listas escolares, material de oficina,
                pedidos para empresas, colegios e instituciones.
              </p>

              <Link
                to="/home"
                className="mt-5 inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-[#12333a] hover:bg-gray-100"
              >
                Ver productos
              </Link>
            </div>
          </aside>
        </section>

        <section className="mt-10 overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Ubicación referencial
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Puedes ubicar nuestra zona de atención en La Paz, Bolivia.
            </p>
          </div>

          <iframe
            title="Ubicación Magnoletyc"
            src="https://www.google.com/maps?q=La%20Paz%20Bolivia&output=embed"
            className="h-[380px] w-full border-0"
            loading="lazy"
          ></iframe>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <div className="mb-3 text-4xl">🚚</div>
            <h3 className="font-bold text-gray-900">Envíos</h3>
            <p className="mt-2 text-sm text-gray-500">
              Coordinamos entregas dentro y fuera de La Paz.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <div className="mb-3 text-4xl">💳</div>
            <h3 className="font-bold text-gray-900">Pagos</h3>
            <p className="mt-2 text-sm text-gray-500">
              Aceptamos pago al recibir, QR y transferencia.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <div className="mb-3 text-4xl">📦</div>
            <h3 className="font-bold text-gray-900">Pedidos</h3>
            <p className="mt-2 text-sm text-gray-500">
              Realiza tu pedido desde la tienda o carrito.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <div className="mb-3 text-4xl">🏢</div>
            <h3 className="font-bold text-gray-900">Instituciones</h3>
            <p className="mt-2 text-sm text-gray-500">
              Atendemos cotizaciones para oficinas y colegios.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ContactPage;