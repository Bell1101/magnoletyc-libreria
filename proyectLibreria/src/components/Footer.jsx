import { Link } from 'react-router-dom';
import logo from '../assets/logo-magnoletyc.png';

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#4a235a] via-[#142944] to-[#006b61] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-7 py-10 md:grid-cols-4">
        <section>
          <h3 className="mb-5 text-xl font-bold tracking-wide">
            Información
          </h3>

          <ul className="text-[16px] text-white/95">
            <li className="border-b border-white/15 py-3">
              <Link to="/home" className="transition hover:text-[#12b5b0]">
                Inicio
              </Link>
            </li>

            <li className="border-b border-white/15 py-3">
              <Link to="/contacto" className="transition hover:text-[#12b5b0]">
                Contacto
              </Link>
            </li>

            <li className="border-b border-white/15 py-3">
              <Link
                to="/envios-la-paz"
                className="transition hover:text-[#12b5b0]"
              >
                Envíos a La Paz
              </Link>
            </li>

            <li className="border-b border-white/15 py-3">
              <Link
                to="/lista-deseos"
                className="transition hover:text-[#12b5b0]"
              >
                Lista de deseos
              </Link>
            </li>
          </ul>
        </section>

        <section>
          <h3 className="mb-5 text-xl font-bold tracking-wide">
            Estamos para ayudarte
          </h3>

          <ul className="text-[16px] text-white/95">
            <li className="border-b border-white/15 py-3">
              <Link to="/carrito" className="transition hover:text-[#12b5b0]">
                Carrito de compras
              </Link>
            </li>

            <li className="border-b border-white/15 py-3">
              <Link
                to="/confirmacion"
                className="transition hover:text-[#12b5b0]"
              >
                Finalizar compra
              </Link>
            </li>

            <li className="border-b border-white/15 py-3">
              <Link to="/cuenta" className="transition hover:text-[#12b5b0]">
                Mi cuenta
              </Link>
            </li>

            <li className="border-b border-white/15 py-3">
              <Link
                to="/admin/pedidos"
                className="transition hover:text-[#12b5b0]"
              >
                Panel de pedidos
              </Link>
            </li>
          </ul>
        </section>

        <section>
          <h3 className="mb-5 text-xl font-bold tracking-wide">
            Visita la tienda
          </h3>

          <p className="text-[16px] leading-8 text-white/95">
            Av. El Prado, cerca de la Plaza del Estudiante
            <br />
            La Paz - Bolivia
          </p>

          <a
            href="https://www.google.com/maps?q=El%20Prado%20Plaza%20del%20Estudiante%20La%20Paz%20Bolivia"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#12b5b0] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#0e9a96]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
            </svg>
            Ubicación
          </a>

          <div className="mt-6">
            <h4 className="mb-2 font-bold">
              Horario de atención en tienda:
            </h4>

            <p className="text-[16px] leading-8 text-white/95">
              Lunes a Sábado: 14:00 a 19:00
              <br />
              Domingos y feriados: Cerrado
            </p>
          </div>
        </section>

        <section className="text-center">
          <h3 className="mb-5 text-xl font-bold tracking-wide">
            Contáctanos
          </h3>

          <div className="flex justify-center">
            <img
              src={logo}
              alt="Magnoletyc"
              className="mb-4 h-20 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
            />
          </div>

          <h4 className="text-lg font-bold">
            MAGNOLETYC BOLIVIA
          </h4>

          <p className="mx-auto mt-3 max-w-xs text-[16px] leading-8 text-white/95">
            Proveedor de materiales, insumos y herramientas.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-sm font-bold transition hover:border-[#12b5b0] hover:bg-[#12b5b0]"
              title="Facebook"
            >
              f
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:border-[#12b5b0] hover:bg-[#12b5b0]"
              title="Instagram"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 12 16.5 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 12 14.5 2.5 2.5 0 0 0 12 9.5ZM17.5 6.2a1.1 1.1 0 1 1-1.1 1.1 1.1 1.1 0 0 1 1.1-1.1Z" />
              </svg>
            </a>

            <a
              href="https://wa.me/59176543210"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:border-[#12b5b0] hover:bg-[#12b5b0]"
              title="WhatsApp"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M12.04 2A9.94 9.94 0 0 0 2 11.84a9.7 9.7 0 0 0 1.34 4.93L2 22l5.39-1.3A10.08 10.08 0 0 0 12.04 22 9.94 9.94 0 0 0 22 12 9.94 9.94 0 0 0 12.04 2Zm0 18a8.05 8.05 0 0 1-4.1-1.13l-.29-.17-3.2.77.82-3.08-.19-.32A7.86 7.86 0 0 1 4 11.84 8.01 8.01 0 1 1 12.04 20Zm4.47-5.96c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.57.12-.17.25-.65.8-.8.97-.15.17-.3.19-.55.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.38.11-.51.12-.12.25-.3.37-.45.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.12.17 1.77 2.7 4.3 3.78.6.26 1.07.41 1.43.52.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
              </svg>
            </a>

            <a
              href="tel:+59176543210"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:border-[#12b5b0] hover:bg-[#12b5b0]"
              title="Llamar"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1.02l-2.21 2.2Z" />
              </svg>
            </a>

            <a
              href="mailto:ventas@magnoletyc.com"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:border-[#12b5b0] hover:bg-[#12b5b0]"
              title="Correo"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
              </svg>
            </a>
          </div>
        </section>
      </div>

      <div className="bg-black/30 px-6 py-4 text-center text-sm font-semibold text-white/90">
        © 2026 Magnoletyc Bolivia. Todos los derechos reservados.
      </div>
    </footer>
  );
}

export default Footer;