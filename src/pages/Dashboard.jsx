import hero from "../assets/banner/hero.jpg";
import heroVerano from "../assets/banner/hero-verano.png";
import heroHalloween from "../assets/banner/hero-halloween.png";
import heroBlackFriday from "../assets/banner/hero-blackfriday.png";
import heroNavidad from "../assets/banner/hero-navidad.png";

import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";
import "../styles/Admin.css";
import { useState, useEffect } from "react";
import logo from "../assets/xol-logo.png";



function Dashboard() {
  const navigate = useNavigate();
  const [mensaje, setMensaje] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [mensajesUsuario, setMensajesUsuario] = useState([]);
  const [tituloBanner, setTituloBanner] = useState("");
const [subtituloBanner, setSubtituloBanner] = useState("");
const [busqueda, setBusqueda] = useState("");
const [carrito, setCarrito] = useState([]);
const [mostrarCarrito, setMostrarCarrito] = useState(false);

const [banner, setBanner] = useState(hero);


useEffect(() => {

  const mes = 3;

  switch (mes) {

    case 2:
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTituloBanner("❤️ LOVE COLLECTION");
      setSubtituloBanner("Edición Especial San Valentín");
      break;

    case 6:
case 7:
case 8:
  setTituloBanner("☀ SUMMER DROP");
  setSubtituloBanner("Nueva colección Verano");
  setBanner(heroVerano);
  break;

    case 10:
  setTituloBanner("🎃 HALLOWEEN DROP");
  setSubtituloBanner("Edición Limitada");
  setBanner(heroHalloween);
  break;

    case 11:
  setTituloBanner("🛍 BLACK FRIDAY");
  setSubtituloBanner("Hasta 50% OFF");
  setBanner(heroBlackFriday);
  break;

   case 12:
  setTituloBanner("🎄 CHRISTMAS COLLECTION");
  setSubtituloBanner("Colección Navideña");
  setBanner(heroNavidad);
  break;

    default:
  setTituloBanner("NUEVA COLECCIÓN");
  setSubtituloBanner("XOL STREETWEAR");
  // eslint-disable-next-line no-undef
  setBanner(hero);

  }
  

}, []);


const cargarMensajesUsuario = async () => {

  try {

    const usuarioGuardado = localStorage.getItem("usuario");

    if (!usuarioGuardado) {
      return;
    }

    const usuario = JSON.parse(usuarioGuardado);

    const nombreUsuario = usuario.usuario;

    const response = await fetch(
      `https://xol-api-tul9.onrender.com/mensajes/usuario/${nombreUsuario}`
    );

    const data = await response.json();

    setMensajesUsuario(data);

  } catch (error) {

    console.error(
      "Error cargando mensajes del usuario:",
      error
    );

  }

};



useEffect(() => {

 // eslint-disable-next-line react-hooks/set-state-in-effect
  cargarMensajesUsuario();

  const intervalo = setInterval(() => {

    cargarMensajesUsuario();

  }, 5000);

  return () => clearInterval(intervalo);

}, []);


  const enviarMensaje = async () => {

  if (mensaje.trim() === "") {

    setRespuesta("Escribe un mensaje primero.");
    return;

  }

  try {

    setRespuesta("Enviando mensaje...");

    const usuarioGuardado = localStorage.getItem("usuario");

    let usuario = "Cliente";

    if (usuarioGuardado) {
      const usuarioData = JSON.parse(usuarioGuardado);
      usuario = usuarioData.usuario;
    }

    const respuestaServidor = await fetch(
      "https://xol-api-tul9.onrender.com/mensajes",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          nombre_usuario: usuario,
          mensaje: mensaje
        })
      }
    );

    const data = await respuestaServidor.json();

    setRespuesta(data.mensaje);

    setMensaje("");

    // Actualizar inmediatamente la lista
    cargarMensajesUsuario();

  } catch (error) {

    console.log(error);

    setRespuesta("Error al enviar el mensaje.");

  }


};

const agregarAlCarrito = (producto) => {
  setCarrito((carritoActual) => [
    ...carritoActual,
    producto
  ]);
};

const eliminarDelCarrito = (index) => {
  setCarrito((carritoActual) =>
    carritoActual.filter((_, i) => i !== index)
  );
};

const totalCarrito = carrito.reduce(
  (total, producto) => total + producto.precio,
  0
);



  return (
    <div className="dashboard">

      <nav className="navbar">

        <img
          src={logo}
          alt="XOL"
          className="logo-navbar"
        />

        <input
          type="text"
          placeholder="Buscar productos..."
        />

      

        <div className="nav-icons">

<div className="nav-icons">

  <span>👤</span>

  <div className="carrito-container">
    <button
      className="carrito-btn"
      onClick={() => setMostrarCarrito(!mostrarCarrito)}
    >
      🛒
      {carrito.length > 0 && (
        <span className="carrito-contador">
          {carrito.length}
        </span>
      )}
    </button>

    {mostrarCarrito && (
      <div className="carrito-panel">

        <h3>Mi carrito</h3>

        {carrito.length === 0 ? (
          <p>Tu carrito está vacío.</p>
        ) : (
          <>
            {carrito.map((producto, index) => (
              <div className="carrito-producto" key={index}>

                <div>
                  <strong>{producto.nombre}</strong>
                  <p>${producto.precio}</p>
                </div>

                <button
                  onClick={() => eliminarDelCarrito(index)}
                >
                  ✕
                </button>

              </div>
            ))}

            <div className="carrito-total">
              <strong>Total: ${totalCarrito}</strong>
            </div>

            <button
  className="btn-finalizar-compra"
  onClick={() => {
    alert("¡Compra simulada realizada correctamente! Gracias por comprar en XOL.");
    setCarrito([]);
    setMostrarCarrito(false);
  }}
>
  Finalizar compra
</button>
          </>
        )}

      </div>
    )}

  </div>

</div>
  
  <button
    className="logout-btn"
    onClick={() => navigate("/")}
  >
    Cerrar Sesión
  </button>

</div>



      </nav>

      <section
  className="banner"
 style={{
  backgroundImage: `url(${banner})`
}}
>

  <div className="banner-content">

    <h2>{tituloBanner}</h2>

<p>{subtituloBanner}</p>

    <button>
      Comprar Ahora
    </button>

  </div>

</section>

      <section className="categorias">

        <div className="categoria">
          
          <h3>Playeras</h3>
        </div>

        <div className="categoria">
          
          <h3>Pantalones</h3>
        </div>

        <div className="categoria">
          
          <h3>Gorras</h3>
        </div>

      </section>

      <h2 className="titulo-productos">
        Productos Destacados
      </h2>

      <section className="productos">

      <div className="producto">

  <p>Playera XOL Black</p>

  <span>$399</span>

  <button
    className="btn-hover"
    onClick={() =>
      agregarAlCarrito({
        nombre: "Playera XOL Black",
        precio: 399
      })
    }
  >
    Agregar al carrito
  </button>

</div>

       <div className="producto">

  <p>Pantalón Cargo Black</p>

  <span>$699</span>

  <button
    className="btn-hover"
    onClick={() =>
      agregarAlCarrito({
        nombre: "Pantalón Cargo Black",
        precio: 699
      })
    }
  >
    Agregar al carrito
  </button>

</div>

       <div className="producto">

  <p>Gorra XOL Classic</p>

  <span>$299</span>

  <button
    className="btn-hover"
    onClick={() =>
      agregarAlCarrito({
        nombre: "Gorra XOL Classic",
        precio: 299
      })
    }
  >
    Agregar al carrito
  </button>

</div>
      </section>

      <section className="contacto">

        <h2> Centro de Atención al Cliente</h2>

        <p>
          ¿Tienes dudas sobre tallas, colores o disponibilidad?
        </p>

        <textarea
          placeholder="Escribe tu consulta..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />

        <button onClick={enviarMensaje}>
          Enviar Mensaje
        </button>

        {respuesta && (
          <p className="respuesta">
            {respuesta}
          </p>
        )}

      </section>


      <section className="mis-mensajes">

  <div className="mis-mensajes-header">

    <h2> Mis mensajes</h2>

    <button
      className="btn-actualizar-mensajes"
      onClick={cargarMensajesUsuario}
    >
       Actualizar
    </button>

  </div>

  {mensajesUsuario.length === 0 ? (

    <p className="sin-mensajes">
      No tienes mensajes todavía.
    </p>

  ) : (

    <div className="lista-mensajes">

      {mensajesUsuario.map((item) => (

        <div
          className="mensaje-card"
          key={item.id}
        >

          <div className="mensaje-pregunta">

            <span className="mensaje-label">
              Tu pregunta
            </span>

            <p>
              {item.mensaje}
            </p>

          </div>

          <div className="mensaje-estado">

            {item.estado === "respondido" ? (

              <span className="estado respondido">
                ✅ Respondido
              </span>

            ) : (

              <span className="estado pendiente">
                 Pendiente
              </span>

            )}

          </div>

          {item.estado === "respondido" && item.respuesta && (

            <div className="mensaje-respuesta">

              <span className="mensaje-label">
                Respuesta de XOL
              </span>

              <p>
                {item.respuesta}
              </p>

            </div>

          )}

          {item.estado === "pendiente" && (

            <p className="esperando-respuesta">
              Estamos revisando tu consulta...
            </p>

          )}

        </div>

      ))}

    </div>

  )}

</section>

    </div>
  );
}


export default Dashboard;