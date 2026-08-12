import "../styles/InfoPage.css";
import { useState } from "react";

function Contacto() {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [asunto, setAsunto] = useState("");
  const [mensaje, setMensaje] = useState("");

  const enviarFormulario = (e) => {
    e.preventDefault();

    console.log({
      nombre,
      correo,
      asunto,
      mensaje
    });

    alert("Mensaje enviado correctamente.");
  };

  return (
    <div className="info-page">

      <h1>Contacto</h1>

      <section className="contacto-intro">

        <h2>Hablemos.</h2>

        <p>
          ¿Tienes alguna pregunta sobre nuestros productos, tallas,
          disponibilidad o algún pedido?
        </p>

        <p>
          En XOL estamos para escucharte. Escríbenos y nos pondremos
          en contacto contigo lo antes posible.
        </p>

      </section>

      <div className="contacto-grid">

        {/* FORMULARIO */}

        <section className="contacto-card">

          <h2>Envíanos un mensaje</h2>

          <form
            className="contacto-form"
            onSubmit={enviarFormulario}
          >

            <div>
              <label>Nombre</label>

              <input
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Correo electrónico</label>

              <input
                type="email"
                placeholder="tu@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Asunto</label>

              <input
                type="text"
                placeholder="¿En qué podemos ayudarte?"
                value={asunto}
                onChange={(e) => setAsunto(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Mensaje</label>

              <textarea
                placeholder="Escribe tu mensaje..."
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                required
              />
            </div>

            <button type="submit">
              Enviar mensaje
            </button>

          </form>

        </section>


        {/* INFORMACIÓN DE CONTACTO */}

        <section className="contacto-card">

          <h2>Información</h2>

          <div className="contacto-dato">

            <strong>📧 Correo</strong>

            <span>
              contacto@xol.com
            </span>

          </div>

          <div className="contacto-dato">

            <strong>📱 Teléfono</strong>

            <span>
              +52 55 1234 5678
            </span>

          </div>

          <div className="contacto-dato">

            <strong>📍 Ubicación</strong>

            <span>
              Querétaro, México
            </span>

          </div>

          <div className="contacto-horario">

            <h3>Horario de atención</h3>

            <p>
              Lunes a Viernes
            </p>

            <p>
              9:00 AM - 6:00 PM
            </p>

          </div>

        </section>

      </div>


      {/* FRASE FINAL */}

      <div className="info-highlight">

        <strong>
          ¿Tienes algo que decirnos?
        </strong>

        <br />

        Estamos a un mensaje de distancia.

      </div>

    </div>
  );
}

export default Contacto;