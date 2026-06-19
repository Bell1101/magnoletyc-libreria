import { Navigate } from 'react-router-dom';

function AdminRoute({ children }) {
  const usuarioGuardado = localStorage.getItem('usuario');

  if (!usuarioGuardado) {
    return <Navigate to="/" replace />;
  }

  const usuario = JSON.parse(usuarioGuardado);

  if (usuario.rol !== 'admin') {
    return <Navigate to="/home" replace />;
  }

  return children;
}

export default AdminRoute;