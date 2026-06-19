import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();

  const generarCaptcha = () => {
    const caracteres = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let resultado = '';

    for (let i = 0; i < 5; i++) {
      const indice = Math.floor(Math.random() * caracteres.length);
      resultado += caracteres[indice];
    }

    return resultado;
  };

  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState(generarCaptcha());
  const [captchaIngresado, setCaptchaIngresado] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const validarLogin = async (e) => {
    e.preventDefault();

    if (!usuario || !password || !captchaIngresado) {
      setMensaje('Completa todos los campos.');
      return;
    }

    if (captchaIngresado.trim() !== captcha) {
      setMensaje('El captcha es incorrecto.');
      setCaptcha(generarCaptcha());
      setCaptchaIngresado('');
      return;
    }

    try {
      setCargando(true);
      setMensaje('');

      const respuesta = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          usuario: usuario.trim(),
          password,
        }),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setMensaje(datos.message || 'Usuario o contraseña incorrectos.');
        setCaptcha(generarCaptcha());
        setCaptchaIngresado('');
        return;
      }

      localStorage.setItem('usuario', JSON.stringify(datos.usuario));

      setMensaje('Acceso correcto.');

      setTimeout(() => {
        navigate('/home');
      }, 700);
    } catch (error) {
      console.error(error);
      setMensaje('No se pudo conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-black">
      <section className="flex w-full items-center justify-center px-6 py-10 lg:w-1/2">
        <div className="w-full max-w-xl text-white">
          <h1 className="text-4xl font-bold">Iniciar sesión</h1>

          <p className="mt-3 text-gray-300">
            Ingresa a tu cuenta para explorar libros, gestionar tu carrito y administrar la librería.
          </p>

          <button
            type="button"
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-black transition hover:bg-gray-200"
          >
            <img
              src="https://freesvg.org/img/1534129544.png"
              alt="Google"
              className="h-6 w-6"
            />
            Iniciar sesión con Google
          </button>

          <div className="my-8 flex items-center gap-4 text-sm text-gray-400">
            <div className="h-px flex-1 bg-gray-700"></div>
            <span>O usa tu cuenta registrada</span>
            <div className="h-px flex-1 bg-gray-700"></div>
          </div>

          <form onSubmit={validarLogin} className="space-y-5">
            <div>
              <label className="mb-2 block font-semibold">
                Usuario o correo electrónico
              </label>

              <input
                type="text"
                value={usuario}
                onChange={(e) => {
                  setUsuario(e.target.value);
                  setMensaje('');
                }}
                placeholder="admin o admin.general@magnoletyc.com"
                className="w-full rounded-full bg-white px-5 py-4 text-black outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Contraseña</label>

              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setMensaje('');
                }}
                placeholder="Escribe tu contraseña"
                className="w-full rounded-full bg-white px-5 py-4 text-black outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Captcha</label>

              <div className="mb-3 flex items-center gap-3">
                <div className="rounded-lg bg-gray-800 px-5 py-3 font-mono text-2xl font-bold tracking-[0.3em] text-orange-400">
                  {captcha}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCaptcha(generarCaptcha());
                    setCaptchaIngresado('');
                    setMensaje('');
                  }}
                  className="rounded-lg bg-gray-700 px-4 py-3 text-sm text-white hover:bg-gray-600"
                >
                  Cambiar
                </button>
              </div>

              <input
                type="text"
                value={captchaIngresado}
                onChange={(e) => {
                  setCaptchaIngresado(e.target.value);
                  setMensaje('');
                }}
                placeholder="Escribe el captcha"
                className="w-full rounded-full bg-white px-5 py-4 text-black outline-none"
              />
            </div>

            {mensaje && (
              <p
                className={`text-sm font-medium ${
                  mensaje === 'Acceso correcto.' ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {mensaje}
              </p>
            )}

            <button
              type="submit"
              disabled={cargando}
              className={`w-full rounded-full py-4 text-lg font-semibold text-white transition ${
                cargando
                  ? 'cursor-not-allowed bg-gray-600'
                  : 'bg-orange-600 hover:bg-orange-700'
              }`}
            >
              {cargando ? 'Ingresando...' : 'Acceso'}
            </button>
          </form>

          <div className="mt-6 rounded-xl bg-white/10 p-4 text-sm text-gray-300">
            <p className="font-semibold text-white">Usuario de prueba:</p>
            <p>Usuario: admin</p>
            <p>Correo: admin.general@magnoletyc.com</p>
            <p>Contraseña: 123456</p>
          </div>
        </div>
      </section>

      <section className="hidden min-h-screen w-1/2 lg:block">
        <img
          src="https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg"
          alt="Librería"
          className="h-full w-full object-cover"
        />
      </section>
    </div>
  );
}

export default LoginPage;