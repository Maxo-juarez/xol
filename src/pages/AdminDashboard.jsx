/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import "../styles/Admin.css";
import { useNavigate } from "react-router-dom";
import ProductosAdmin from "../components/ProductosAdmin";
import Sidebar from "../components/Sidebar";
import MensajesAdmin from "../components/MensajesAdmin";

function AdminDashboard() {


  const navigate = useNavigate();

  const token =
  localStorage.getItem("token");

const cerrarSesion = () => {

  localStorage.removeItem("usuario");
  localStorage.removeItem("token");

  navigate("/");

};

  const [usuarios, setUsuarios] = useState([]);
  const [vista, setVista] = useState("dashboard");
  const [productos, setProductos] = useState([]);
  const [mensajes, setMensajes] = useState([]);
  const usuario = JSON.parse(
  localStorage.getItem("usuario")
);
  

  
  

  const cargarUsuarios = async () => {

    try {

      const respuesta = await fetch(
  "https://xol-api-tul9.onrender.com/usuarios",
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

      const data = await respuesta.json();
      setUsuarios(data);

    } catch (error) {

      console.log(error);

    }

  };

  const cargarMensajes = async () => {

  try {

    const respuesta = await fetch(
  "https://xol-api-tul9.onrender.com/mensajes",
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

    const data = await respuesta.json();

    setMensajes(data);

  } catch (error) {

    console.log(error);

  }

};

  const eliminarUsuario = async (id) => {

  const confirmar = window.confirm(
    "¿Eliminar usuario?"
  );

  if (!confirmar) return;

  try {

    const respuesta = await fetch(
      `https://xol-api-tul9.onrender.com/usuarios/${id}`,
      {
        method: "DELETE",

        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    cargarUsuarios();

  } catch (error) {

    console.log(error);

  }

};

  const cambiarRol = async (id, nuevoRol) => {

  try {

    const respuesta = await fetch(
  `https://xol-api-tul9.onrender.com/usuarios/${id}/rol`,
  {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },

    body: JSON.stringify({
      rol: nuevoRol
    })
  }
);

    const data = await respuesta.json();

    alert(data.mensaje);

    cargarUsuarios();

  } catch (error) {

    console.log(error);

    alert("Error al actualizar el rol.");

  }

};

  const cargarProductos = async () => {

  try {

    const respuesta = await fetch(
      "https://xol-api-tul9.onrender.com/productos"
    );

    const data = await respuesta.json();

    setProductos(data);

  } catch (error) {

    console.log(error);

  }

};

  useEffect(() => {

  cargarUsuarios();
  cargarMensajes();
  cargarProductos();

}, []);

  return (
    

      <div className="admin-dashboard">

<Sidebar
    usuario={usuario}
    vista={vista}
    setVista={setVista}
    productos={productos}
    cerrarSesion={cerrarSesion}
/>

<main className="admin-content">

  {vista === "dashboard" && (
    <>

      <h1>Dashboard XOL</h1>

      <p>
        Administra productos, usuarios, ventas y mensajes.
      </p>

      <div className="cards">

        <div className="card">
          <h3>💰 Ventas Totales</h3>
          <p>$24,500</p>
        </div>

        <div className="card">
          <h3>👤 Usuarios Registrados</h3>
          <p>{usuarios.length}</p>
        </div>

        <div className="card">
          <h3>📦 Productos Activos</h3>
          <p>{productos.length}</p>
        </div>

        <div className="card">
          <h3>💬 Mensajes Pendientes</h3>
          <p>{mensajes.length}</p>
        </div>

      </div>

      <div className="top-productos">

        <h2> Usuarios Registrados</h2>

        <table className="admin-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Usuario</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>

            {usuarios.map((usuario) => (
               

              <tr key={usuario.id}>

                <td>{usuario.id}</td>
                <td>{usuario.nombre}</td>
                <td>{usuario.correo}</td>
                <td>{usuario.usuario}</td>
                
                <td>

<select
  className={`select-rol ${usuario.rol}`}
  value={usuario.rol}
  onChange={(e) =>
    cambiarRol(usuario.id, e.target.value)
  }
>

  <option value="admin">🛡 Administrador</option>

  <option value="editor">✏ Editor</option>

  <option value="usuario">👤 Usuario</option>

</select>

</td>

                <td>

                  <button
                    onClick={() => eliminarUsuario(usuario.id)}
                  >
                    🗑 Eliminar
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="top-productos">

        <h2>💬 Mensajes de Clientes</h2>

        <table className="admin-table">

          <thead>

            <tr>

              <th>ID</th>
              <th>Usuario</th>
              <th>Mensaje</th>
              <th>Estado</th>
              <th>Fecha</th>

            </tr>

          </thead>

          <tbody>

            {mensajes.map((m) => (

              <tr key={m.id}>

                <td>{m.id}</td>
                <td>{m.nombre_usuario}</td>
                <td>{m.mensaje}</td>
                <td>{m.estado}</td>
                <td>{m.fecha_envio}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </>
  )}

  {vista === "productos" && (
    <ProductosAdmin />
  )}

  {vista === "mensajes" && (
  <MensajesAdmin />
)}

</main>

</div>

);

}



export default AdminDashboard;