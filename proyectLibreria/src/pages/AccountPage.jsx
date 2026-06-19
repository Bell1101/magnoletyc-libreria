import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function AccountPage() {
  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      <Header />

      <main className="relative min-h-[760px] overflow-hidden">
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-12">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-sm bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-[#b7439c] via-[#12333a] to-[#12b5b0] px-8 py-7 text-center text-white">
              <div className="mb-5 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  className="rounded-full bg-[#4267b2] px-8 py-3 text-sm font-bold text-white shadow hover:bg-[#365899]"
                >
                  f&nbsp;&nbsp; Login con Facebook
                </button>

                <button
                  type="button"
                  className="rounded-full bg-[#ea4335] px-8 py-3 text-sm font-bold text-white shadow hover:bg-[#d93025]"
                >
                  G+&nbsp;&nbsp; Login con Google
                </button>
              </div>

              <p className="mx-auto max-w-3xl text-base leading-7">
                Bienvenido a nuestra tienda online, puedes realizar pedidos sin
                necesidad de crear una cuenta, pero si deseas registrarte podrás
                tener acceso rápido a tu historial de pedidos y seguimiento.
              </p>
            </div>

            <section className="grid lg:grid-cols-2">
              <div className="border-b border-gray-200 px-10 py-10 lg:border-b-0 lg:border-r">
                <h1 className="mb-7 text-2xl font-bold uppercase tracking-[0.18em] text-gray-900">
                  Acceder
                </h1>

                <form className="space-y-6">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Nombre de usuario o correo electrónico *
                    </label>

                    <input
                      type="email"
                      className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Contraseña *
                    </label>

                    <input
                      type="password"
                      className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                    />
                  </div>

                  <label className="flex items-center gap-3 text-sm text-gray-700">
                    <input type="checkbox" />
                    Recuérdame
                  </label>

                  <button
                    type="button"
                    className="rounded-full bg-[#12333a] px-8 py-3 text-sm font-bold text-white transition hover:bg-[#0e9a96]"
                  >
                    Acceso
                  </button>

                  <div>
                    <button
                      type="button"
                      className="text-sm text-gray-700 hover:text-[#12b5b0]"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                </form>
              </div>

              <div className="px-10 py-10">
                <h2 className="mb-7 text-2xl font-bold uppercase tracking-[0.18em] text-gray-900">
                  Registrarse
                </h2>

                <form className="space-y-6">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Dirección de correo electrónico *
                    </label>

                    <input
                      type="email"
                      className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                    />
                  </div>

                  <p className="leading-7 text-gray-700">
                    Se enviará un enlace a tu dirección de correo electrónico
                    para establecer una nueva contraseña.
                  </p>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Celular / WhatsApp
                    </label>

                    <input
                      type="text"
                      className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Nombre completo
                    </label>

                    <input
                      type="text"
                      className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#12b5b0]"
                    />
                  </div>

                  <button
                    type="button"
                    className="rounded-full bg-[#12333a] px-8 py-3 text-sm font-bold text-white transition hover:bg-[#0e9a96]"
                  >
                    Registrarse
                  </button>
                </form>
              </div>
            </section>
          </div>

          <section className="mx-auto mt-8 grid max-w-5xl gap-5 md:grid-cols-3">
            <div className="rounded-xl bg-white/95 p-6 text-center shadow">
              <div className="mb-3 text-4xl">📦</div>
              <h3 className="text-lg font-bold text-gray-900">Mis pedidos</h3>
              <p className="mt-2 text-sm text-gray-500">
                Consulta tus compras realizadas y el estado de tus pedidos.
              </p>
            </div>

            <div className="rounded-xl bg-white/95 p-6 text-center shadow">
              <div className="mb-3 text-4xl">❤️</div>
              <h3 className="text-lg font-bold text-gray-900">
                Lista de deseos
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Guarda productos para comprarlos más adelante.
              </p>
            </div>

            <div className="rounded-xl bg-white/95 p-6 text-center shadow">
              <div className="mb-3 text-4xl">🔒</div>
              <h3 className="text-lg font-bold text-gray-900">
                Cuenta segura
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Más adelante se conectará con backend y base de datos.
              </p>
            </div>
          </section>

          <div className="mt-8 text-center">
            <Link
              to="/home"
              className="inline-block rounded-full border-2 border-white px-8 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#12333a]"
            >
              Volver a la tienda
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default AccountPage;