import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, roles }) {

    const usuario = JSON.parse(
        localStorage.getItem("usuario")
    );

    if (!usuario) {
        return <Navigate to="/" />;
    }

    if (!roles.includes(usuario.rol)) {
        return <Navigate to="/dashboard" />;
    }

    return children;
}

export default ProtectedRoute;