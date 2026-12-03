import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, roles }) {

  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  const token =
    localStorage.getItem("token");

  // Sin usuario o sin JWT → regresar al login
  if (!usuario || !token) {

    return (
      <Navigate
        to="/"
        replace
      />
    );

  }

  // Usuario autenticado pero sin permiso
  if (
    roles &&
    !roles.includes(usuario.rol)
  ) {

    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );

  }

  return children;
}

export default ProtectedRoute;