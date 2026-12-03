import { useState, useEffect } from "react";
import "../styles/ProductosAdmin.css";

function ProductosAdmin() {

  const token =
  localStorage.getItem("token");

  const [productos, setProductos] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);


  // Guarda el ID cuando estamos editando
  const [productoEditando, setProductoEditando] = useState(null);

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    categoria: "",
    imagen: ""
  });


  // ==========================================
  // CARGAR PRODUCTOS
  // ==========================================

  const cargarProductos = async () => {

    try {

      const respuesta = await fetch(
        "https://xol-api-tul9.onrender.com/productos"
      );

      const data = await respuesta.json();

      console.log("PRODUCTOS RECIBIDOS:", data);

      if (Array.isArray(data)) {
        setProductos(data);
      } else {

        console.error(
          "El servidor no devolvió una lista:",
          data
        );

        setProductos([]);
      }

    } catch (error) {

      console.error(
        "Error cargando productos:",
        error
      );

      setProductos([]);
    }
  };


  useEffect(() => {

  let cancelado = false;

  const cargarInicial = async () => {

    try {

      const respuesta = await fetch(
        "https://xol-api-tul9.onrender.com/productos"
      );

      const data = await respuesta.json();

      if (!cancelado) {

        if (Array.isArray(data)) {
          setProductos(data);
        } else {
          setProductos([]);
        }

      }

    } catch (error) {

      console.error(
        "Error cargando productos:",
        error
      );

      if (!cancelado) {
        setProductos([]);
      }

    }

  };

  cargarInicial();

  return () => {
    cancelado = true;
  };
  }, []);


  // ==========================================
  // ABRIR FORMULARIO PARA AGREGAR
  // ==========================================

  const abrirAgregar = () => {

    setProductoEditando(null);

    setNuevoProducto({
      nombre: "",
      descripcion: "",
      precio: "",
      stock: "",
      categoria: "",
      imagen: ""
    });

    setMostrarFormulario(true);
  };


  // ==========================================
  // ABRIR FORMULARIO PARA EDITAR
  // ==========================================

  const abrirEditar = (producto) => {

    setProductoEditando(producto.id);

    setNuevoProducto({
      nombre: producto.nombre || "",
      descripcion: producto.descripcion || "",
      precio: producto.precio || "",
      stock: producto.stock || "",
      categoria: producto.categoria || "",
      imagen: producto.imagen || ""
    });

    setMostrarFormulario(true);
  };


  // ==========================================
  // GUARDAR O ACTUALIZAR PRODUCTO
  // ==========================================

  const guardarProducto = async () => {

    if (!nuevoProducto.nombre || !nuevoProducto.precio) {

      alert("Completa el nombre y el precio.");
      return;
    }

    try {

      const editando = productoEditando !== null;

      const url = editando
        ? `https://xol-api-tul9.onrender.com/productos/${productoEditando}`
        : "https://xol-api-tul9.onrender.com/productos";

      const respuesta = await fetch(
        url,
        {
          method: editando ? "PUT" : "POST",

         headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`
},

          body: JSON.stringify({

            nombre: nuevoProducto.nombre,
            descripcion: nuevoProducto.descripcion,
            precio: nuevoProducto.precio,
            stock: nuevoProducto.stock,
            categoria: nuevoProducto.categoria,

            imagen:
              typeof nuevoProducto.imagen === "string"
                ? nuevoProducto.imagen
                : ""

          })
        }
      );


      const data = await respuesta.json();


      if (!respuesta.ok) {

        alert(
          data.mensaje ||
          "Error al guardar el producto"
        );

        return;
      }


      if (editando) {

        alert("Producto actualizado correctamente");

      } else {

        alert("Producto agregado correctamente");

      }


      await cargarProductos();

      setMostrarFormulario(false);

      setProductoEditando(null);

      setNuevoProducto({
        nombre: "",
        descripcion: "",
        precio: "",
        stock: "",
        categoria: "",
        imagen: ""
      });


    } catch (error) {

      console.error(error);

      alert("Error al guardar.");

    }
  };


  // ==========================================
  // ELIMINAR PRODUCTO
  // ==========================================

  const eliminarProducto = async (id) => {

    const confirmar = window.confirm(
      "¿Eliminar este producto?"
    );

    if (!confirmar) return;

    try {

      const respuesta = await fetch(
        `https://xol-api-tul9.onrender.com/productos/${id}`,
        {
  method: "DELETE",

  headers: {
    Authorization: `Bearer ${token}`
  }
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


  // ==========================================
  // CANCELAR FORMULARIO
  // ==========================================

  const cancelarFormulario = () => {

    setMostrarFormulario(false);

    setProductoEditando(null);

    setNuevoProducto({
      nombre: "",
      descripcion: "",
      precio: "",
      stock: "",
      categoria: "",
      imagen: ""
    });
  };


  return (

    <div className="productos-admin">

      <div className="productos-header">

        <h1>📦 Gestión de Productos</h1>

        <button
          className="btn-agregar"
          onClick={abrirAgregar}
        >
          + Agregar Producto
        </button>

      </div>


      {/* ================================= */}
      {/* MODAL AGREGAR / EDITAR */}
      {/* ================================= */}

      {mostrarFormulario && (

        <div className="modal-producto">

          <div className="modal-contenido">

            <h2>
              {productoEditando
                ? "Editar Producto"
                : "Nuevo Producto"}
            </h2>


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
                  imagen:
                    e.target.files &&
                    e.target.files.length > 0
                      ? e.target.files[0]
                      : ""
                })
              }
            />


            <div className="acciones-modal">

              <button
                className="btn-editar"
                onClick={guardarProducto}
              >
                {productoEditando
                  ? "Actualizar"
                  : "Guardar"}
              </button>


              <button
                className="btn-eliminar"
                onClick={cancelarFormulario}
              >
                Cancelar
              </button>

            </div>

          </div>

        </div>

      )}


      {/* ================================= */}
      {/* RESUMEN */}
      {/* ================================= */}

      <div className="resumen">

        <div className="card-mini">
          <h3>Total Productos</h3>
          <p>{productos.length}</p>
        </div>


        <div className="card-mini">

          <h3>Stock Total</h3>

          <p>
            {productos.reduce(
              (total, producto) =>
                total + Number(producto.stock || 0),
              0
            )}
          </p>

        </div>


        <div className="card-mini">

          <h3>Categorías</h3>

          <p>
            {
              new Set(
                productos.map(
                  (producto) => producto.categoria
                )
              ).size
            }
          </p>

        </div>

      </div>


      {/* ================================= */}
      {/* BUSCADOR */}
      {/* ================================= */}

      <div className="buscador">

        <input
          type="text"
          placeholder="🔍 Buscar producto..."
        />

      </div>


      {/* ================================= */}
      {/* TABLA */}
      {/* ================================= */}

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

                  <button
                    className="btn-editar"
                    onClick={() =>
                      abrirEditar(producto)
                    }
                  >
                    ✏ Editar
                  </button>


                  <button
                    className="btn-eliminar"
                    onClick={() =>
                      eliminarProducto(producto.id)
                    }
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