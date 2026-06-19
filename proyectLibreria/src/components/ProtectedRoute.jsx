import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const usuarioGuardado = localStorage.getItem('usuario');

  if (!usuarioGuardado) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;