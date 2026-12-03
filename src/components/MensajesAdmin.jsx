/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

function MensajesAdmin() {

  const token =
  localStorage.getItem("token");

  const [mensajes, setMensajes] = useState([]);
  const [respuesta, setRespuesta] = useState({});
  const [cargando, setCargando] = useState(false);

  const cargarMensajes = async () => {

    try {

      const response = await fetch(
  "https://xol-api-tul9.onrender.com/mensajes",
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);
      const data = await response.json();

      setMensajes(data);

    } catch (error) {

      console.error("Error cargando mensajes:", error);

    }

  };

  useEffect(() => {

    cargarMensajes();

  }, []);

  const responderMensaje = async (id) => {

    const texto = respuesta[id];

    if (!texto || texto.trim() === "") {
      alert("Escribe una respuesta primero.");
      return;
    }

    setCargando(true);

    try {

      const response = await fetch(
  `https://xol-api-tul9.onrender.com/mensajes/${id}/responder`,
  {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },

    body: JSON.stringify({
      respuesta: texto
    })
  }
);

      const data = await response.json();

      if (!response.ok) {
        alert(data.mensaje);
        return;
      }

      alert("Respuesta enviada correctamente.");

      setRespuesta({
        ...respuesta,
        [id]: ""
      });

      cargarMensajes();

    } catch (error) {

      console.error(error);

      alert("Error al enviar la respuesta.");

    } finally {

      setCargando(false);

    }

  };

  return (

    <div className="top-productos">

      <h2>💬 Mensajes de Clientes</h2>

      {mensajes.length === 0 ? (

        <p>No hay mensajes.</p>

      ) : (

        mensajes.map((m) => (

          <div
            key={m.id}
            className="mensaje-admin"
          >

            <div>

              <strong>
                👤 {m.nombre_usuario}
              </strong>

            </div>

            <p>
              <strong>Pregunta:</strong>
            </p>

            <p>
              {m.mensaje}
            </p>

            <p>

              <strong>Estado:</strong>{" "}

              {m.estado === "pendiente" ? (
                <span> Pendiente</span>
              ) : (
                <span>✅ Respondido</span>
              )}

            </p>

            {m.estado === "respondido" && (

              <div>

                <p>
                  <strong>Respuesta:</strong>
                </p>

                <p>
                  {m.respuesta}
                </p>

              </div>

            )}

            {m.estado === "pendiente" && (

              <div>

                <textarea
                  placeholder="Escribe una respuesta..."
                  value={respuesta[m.id] || ""}
                  onChange={(e) =>
                    setRespuesta({
                      ...respuesta,
                      [m.id]: e.target.value
                    })
                  }
                />

                <button
                  onClick={() =>
                    responderMensaje(m.id)
                  }
                  disabled={cargando}
                >
                  {cargando
                    ? "Enviando..."
                    : "Responder"}
                </button>

              </div>

            )}

          </div>

        ))

      )}

    </div>

  );

}

export default MensajesAdmin;