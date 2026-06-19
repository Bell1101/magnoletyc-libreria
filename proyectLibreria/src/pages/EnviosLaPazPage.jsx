import Header from '../components/Header';
import Footer from '../components/Footer';

function EnviosLaPazPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-5xl px-6 py-12">
        <section className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-[#00a8a8]">
            Política de envíos en La Paz
          </h1>
          <p className="mt-4 text-gray-700">
            Los envíos locales se realizan dentro de la ciudad de La Paz y zonas cercanas,
            según disponibilidad de cobertura.
          </p>
        </section>

        <section className="space-y-8 text-gray-800">
          <div className="border-b pb-6">
            <h2 className="mb-3 text-2xl font-bold text-[#00a8a8]">
              Tiempo de procesamiento de envíos
            </h2>
            <p>
              Recibimos pedidos las 24 horas del día, los 7 días de la semana.
            </p>
            <p className="mt-3">
              Las entregas se realizan de lunes a sábado, desde las 14:00 hasta las 19:00.
            </p>
            <p className="mt-3">
              Si realizas tu pedido antes de las 18:00, tu pedido podrá ser enviado el mismo día.
              Caso contrario, será enviado el siguiente día hábil.
            </p>
          </div>

          <div className="border-b pb-6">
            <h2 className="mb-3 text-2xl font-bold text-[#00a8a8]">
              Reserva y recojo de pedidos
            </h2>
            <p>
              Puedes reservar y recoger tu pedido en nuestra sucursal física.
              Los productos de tu orden serán reservados por 24 horas o 1 día hábil.
            </p>
            <p className="mt-3">
              Los pedidos que no sean recogidos durante este tiempo serán cancelados.
            </p>
          </div>

          <div className="border-b pb-6">
            <h2 className="mb-3 text-2xl font-bold text-[#00a8a8]">
              Costos de envío
            </h2>
            <p>
              El costo de envío será calculado según la zona de entrega y el total de la compra.
            </p>
            <p className="mt-3">
              En pedidos mayores a <strong>Bs. 500</strong>, el envío puede ser gratuito dentro
              del área de cobertura.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-bold text-[#00a8a8]">
              Mapa de cobertura en La Paz
            </h2>

            <div className="overflow-hidden rounded-xl border shadow-md">
              <iframe
                title="Mapa La Paz"
                src="https://www.google.com/maps?q=La%20Paz%20Bolivia&output=embed"
                className="h-[450px] w-full"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default EnviosLaPazPage;