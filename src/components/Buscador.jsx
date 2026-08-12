import { useState } from "react";

function Buscador({ productos = [] }) {
  const [abierto, setAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState("");

  const resultados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="buscador-container">

      <button
        className="buscador-btn"
        onClick={() => setAbierto(!abierto)}
        aria-label="Buscar"
      >
        🔍
      </button>

      {abierto && (
        <div className="buscador-panel">

          <input
            type="text"
            autoFocus
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {busqueda.trim() !== "" && (
            <div className="resultados-busqueda">

              {resultados.length > 0 ? (
                resultados.map((producto) => (
                  <div
                    className="resultado-producto"
                    key={producto.id}
                  >
                    <span>{producto.nombre}</span>
                    <strong>${producto.precio}</strong>
                  </div>
                ))
              ) : (
                <p>No encontramos ese producto 😕</p>
              )}

            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default Buscador;