import "../styles/Register.css";
import logo from "../assets/Xol-Logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {

  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const registrarUsuario = async () => {

    if (password !== confirmPassword) {

      setMensaje("Las contraseñas no coinciden");
      return;

    }

    try {

      const respuesta = await fetch(
        "https://xol-api-tul9.onrender.com/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nombre,
            correo,
            usuario,
            password
          })
        }
      );

      const data = await respuesta.json();

      setMensaje(data.mensaje);

      if (respuesta.ok) {

        setTimeout(() => {
          navigate("/");
        }, 1500);

      }

    } catch (error) {

      console.log(error);

      setMensaje("Error al conectar con el servidor");

    }

  };

  return (
    <div className="register-container">

      <div className="register-card">

        <div className="register-left">

          <img
            src={logo}
            alt="XOL"
            className="register-logo"
          />

          <h1>Crear Cuenta</h1>

          <p>
            Únete a la comunidad XOL
          </p>

          <input
            type="text"
            placeholder="Nombre Completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <input
            type="email"
            placeholder="Correo Electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />

          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirmar Contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button onClick={registrarUsuario}>
            Crear Cuenta
          </button>

          {mensaje && (
            <p style={{ marginTop: "15px", color: "white" }}>
              {mensaje}
            </p>
          )}

        </div>

        <div className="register-right">

          <h2>XOL</h2>

          <p>
            Streetwear Collection
            <br />
            Forma parte de la nueva generación.
          </p>

          <Link
            to="/"
            className="login-btn"
          >
            Volver al Login
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;