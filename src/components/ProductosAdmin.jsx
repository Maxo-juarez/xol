import { useState, useEffect } from "react";
import "../styles/ProductosAdmin.css";

function ProductosAdmin() {

  const [productos, setProductos] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    categoria: "",
    imagen: null
  });

 const guardarProducto = async () => {

  if (!nuevoProducto.nombre || !nuevoProducto.precio) {

    alert("Completa el nombre y el precio.");
    return;

  }

  try {

    const respuesta = await fetch(
      "https://xol-api-tul9.onrender.com/productos",
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          nombre: nuevoProducto.nombre,
          descripcion: nuevoProducto.descripcion,
          precio: nuevoProducto.precio,
          stock: nuevoProducto.stock,
          categoria: nuevoProducto.categoria,
          imagen: ""

        })

      }
    );

    const data = await respuesta.json();

    alert(data.mensaje);

    cargarProductos();

    setMostrarFormulario(false);

    setNuevoProducto({
      nombre: "",
      descripcion: "",
      precio: "",
      stock: "",
      categoria: "",
      imagen: null
    });

  } catch (error) {

    console.log(error);

    alert("Error al guardar.");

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

  cargarProductos();

}, []);


const eliminarProducto = async (id) => {

  const confirmar = window.confirm(
    "¿Eliminar este producto?"
  );

  if (!confirmar) return;

  try {

    const respuesta = await fetch(
      `https://xol-api-tul9.onrender.com/productos/${id}`,
      {
        method: "DELETE"
      }
    );

    const data = await respuesta.json();

    alert(data.mensaje);

    cargarProductos();

  } catch (error) {

    console.log(error);

    alert("Error al eliminar.");

  }

};

  return (
    <div className="productos-admin">

      <div className="productos-header">

        <h1>📦 Gestión de Productos</h1>

        <button
          className="btn-agregar"
          onClick={() => setMostrarFormulario(true)}
        >
          + Agregar Producto
        </button>

      </div>

      {mostrarFormulario && (

        <div className="modal-producto">

          <div className="modal-contenido">

            <h2>Nuevo Producto</h2>

            <input
              placeholder="Nombre del producto"
              value={nuevoProducto.nombre}
              onChange={(e) =>
                setNuevoProducto({
                  ...nuevoProducto,
                  nombre: e.target.value
                })
              }
            />

            <textarea
              placeholder="Descripción"
              value={nuevoProducto.descripcion}
              onChange={(e) =>
                setNuevoProducto({
                  ...nuevoProducto,
                  descripcion: e.target.value
                })
              }
            />

            <input
              type="number"
              placeholder="Precio"
              value={nuevoProducto.precio}
              onChange={(e) =>
                setNuevoProducto({
                  ...nuevoProducto,
                  precio: e.target.value
                })
              }
            />

            <input
              type="number"
              placeholder="Stock"
              value={nuevoProducto.stock}
              onChange={(e) =>
                setNuevoProducto({
                  ...nuevoProducto,
                  stock: e.target.value
                })
              }
            />

            <input
              placeholder="Categoría"
              value={nuevoProducto.categoria}
              onChange={(e) =>
                setNuevoProducto({
                  ...nuevoProducto,
                  categoria: e.target.value
                })
              }
            />

            <input
              type="file"
              accept="image/*"
               className="input-file"
              onChange={(e) =>
                setNuevoProducto({
                  ...nuevoProducto,
                  imagen: e.target.files[0]
                })
              }
            />

            <div className="acciones-modal">

             <button
  className="btn-editar"
  onClick={guardarProducto}
>
  Guardar
</button>
              <button
                className="btn-eliminar"
                onClick={() => setMostrarFormulario(false)}
              >
                Cancelar
              </button>

            </div>

          </div>

        </div>

      )}

      <div className="resumen">

        <div className="card-mini">
          <h3>Total Productos</h3>
          <p>0</p>
        </div>

        <div className="card-mini">
          <h3>Stock Total</h3>
          <p>0</p>
        </div>

        <div className="card-mini">
          <h3>Categorías</h3>
          <p>0</p>
        </div>

      </div>

      <div className="buscador">

        <input
          type="text"
          placeholder="🔍 Buscar producto..."
        />

      </div>

      <div className="tabla-productos">

        <table>

          <thead>

            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Categoría</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>

          </thead>

          <tbody>

            {productos.map((producto) => (

<tr key={producto.id}>

<td>🖼️</td>

<td>{producto.nombre}</td>

<td>${producto.precio}</td>

<td>{producto.stock}</td>

<td>{producto.categoria}</td>

<td className="estado">

Activo

</td>

<td>

<button className="btn-editar">

✏ Editar

</button>

<button
  className="btn-eliminar"
  onClick={() => eliminarProducto(producto.id)}
>
  🗑 Eliminar
</button>

</td>

</tr>

))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ProductosAdmin;