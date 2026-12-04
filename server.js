import express from "express";
import mysql from "mysql2";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import process from "node:process";


const app = express();

// ==========================================
// CONFIGURACIÓN JWT
// ==========================================

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error("ERROR: JWT_SECRET no está configurado.");
  process.exit(1);
}


// ==========================================
// GENERAR TOKEN JWT
// ==========================================

const generarToken = (usuario) => {

  return jwt.sign(
    {
      id: usuario.id,
      usuario: usuario.usuario,
      rol: usuario.rol
    },
    JWT_SECRET,
    {
      expiresIn: "2h"
    }
  );

};


// ==========================================
// VERIFICAR TOKEN JWT
// ==========================================

const autenticarToken = (req, res, next) => {

  const authorization =
    req.headers.authorization;

  if (
    !authorization ||
    !authorization.startsWith("Bearer ")
  ) {

    return res.status(401).json({
      mensaje: "Token requerido"
    });

  }

  const token =
    authorization.substring(7);

  try {

    const datos =
      jwt.verify(
        token,
        JWT_SECRET
      );

    req.auth = datos;

    next();

  } catch (error) {

    if (
      error.name ===
      "TokenExpiredError"
    ) {

      return res.status(403).json({
        mensaje: "Token expirado"
      });

    }

    return res.status(403).json({
      mensaje: "Token inválido"
    });

  }

};


// ==========================================
// AUTORIZAR ROLES
// ==========================================

const permitirRoles =
  (...roles) =>
  (req, res, next) => {

    if (
      !req.auth ||
      !roles.includes(req.auth.rol)
    ) {

      return res.status(403).json({
        mensaje:
          "No tienes permisos para realizar esta operación"
      });

    }

    next();

  };

// ==========================================
// ÚLTIMA NOTIFICACIÓN DE XOL
// ==========================================

let ultimaNotificacion = null;


// ==========================================
// CREAR NOTIFICACIÓN
// ==========================================


const crearNotificacion = ({
  titulo,
  mensaje,
  productoId = null,
  tipo = "general"
}) => {

  const notificacionId =
    Date.now().toString();

  ultimaNotificacion = {
    id: notificacionId,
    titulo,
    mensaje,
    productoId,
    tipo,
    fecha: new Date().toISOString()
  };

  console.log(
    `[NOTIFICACION ${tipo.toUpperCase()}]`,
    ultimaNotificacion
  );

  const sql = `
    INSERT INTO notificaciones
    (
      notificacion_id,
      titulo,
      mensaje,
      producto_id,
      tipo
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      notificacionId,
      titulo,
      mensaje,
      productoId,
      tipo
    ],
    (error) => {

      if (error) {

        console.error(
          "[ERROR GUARDANDO NOTIFICACION]",
          error
        );

        return;
      }

      console.log(
        "[NOTIFICACION GUARDADA EN MYSQL]"
      );

    }
  );

  return ultimaNotificacion;
};

// ==========================================
// MIDDLEWARES
// ==========================================

app.use(cors());

app.use(express.json());

app.use((req, res, next) => {

  console.log(
    `[PETICION] ${req.method} ${req.originalUrl}`
  );

  next();
});


// ==========================================
// PRUEBA SERVIDOR
// ==========================================

app.get("/prueba-render", (req, res) => {

  res.json({
    ok: true,
    mensaje: "XOL API funcionando"
  });

});


// ==========================================
// MYSQL
// ==========================================

const db = mysql.createConnection({

  host:
    process.env.DB_HOST ||
    "127.0.0.1",

  user:
    process.env.DB_USER ||
    "root",

  password:
    process.env.DB_PASSWORD ||
    "",

  database:
    process.env.DB_NAME ||
    "xolbd",

  port:
    Number(
      process.env.DB_PORT ||
      3306
    )
});


db.connect((err) => {

  if (err) {

    console.log("Error MySQL");

    console.log(err);

    return;
  }


  console.log(
    "MySQL Conectado"
  );


  // ==========================================
  // PREPARAR TABLA DE CONFIRMACIONES
  // ==========================================

  const sqlConfirmaciones = `

    CREATE TABLE IF NOT EXISTS confirmaciones_notificacion (

      id INT AUTO_INCREMENT PRIMARY KEY,

      notificacion_id VARCHAR(50) NOT NULL,

      titulo VARCHAR(255) NOT NULL,

      estado VARCHAR(50) NOT NULL,

      dispositivo VARCHAR(100) NOT NULL,

      fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

      UNIQUE (notificacion_id)

    )

  `;


  db.query(
    sqlConfirmaciones,
    (error) => {

      if (error) {

        console.error(
          "[ERROR TABLA CONFIRMACIONES]",
          error
        );

        return;
      }


      console.log(
        "Tabla confirmaciones_notificacion lista"
      );

    }
  );

});

// ==========================================
// PREPARAR TABLA DE NOTIFICACIONES
// ==========================================

const sqlNotificaciones = `
  CREATE TABLE IF NOT EXISTS notificaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    notificacion_id VARCHAR(50) NOT NULL UNIQUE,
    titulo VARCHAR(255) NOT NULL,
    mensaje TEXT NOT NULL,
    producto_id INT NULL,
    tipo VARCHAR(50) NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`;

db.query(
  sqlNotificaciones,
  (error) => {

    if (error) {

      console.error(
        "[ERROR TABLA NOTIFICACIONES]",
        error
      );

      return;
    }

    console.log(
      "Tabla notificaciones lista"
    );
  }
);


// ==========================================
// INICIO
// ==========================================

app.get("/", (req, res) => {

  res.send(
    "Servidor XOL funcionando"
  );

});


// ==========================================
// NOTIFICACIONES
// ==========================================

app.get(
  "/notificaciones/ultima",
  (req, res) => {

    res.set(
      "Cache-Control",
      "no-store"
    );

    const sql = `
      SELECT
        notificacion_id,
        titulo,
        mensaje,
        producto_id,
        tipo,
        fecha
      FROM notificaciones
      ORDER BY id DESC
      LIMIT 1
    `;

    db.query(
      sql,
      (error, resultados) => {

        if (error) {

          console.error(
            "[ERROR CONSULTANDO ULTIMA NOTIFICACION]",
            error
          );

          return res.status(500).json({
            hayNotificacion: false,
            mensaje:
              "Error al consultar la última notificación"
          });
        }

        if (
          resultados.length === 0
        ) {

          return res.json({
            hayNotificacion: false
          });
        }

        const ultima =
          resultados[0];

        res.json({
          hayNotificacion: true,

          notificacion: {
            id:
              ultima.notificacion_id,

            titulo:
              ultima.titulo,

            mensaje:
              ultima.mensaje,

            productoId:
              ultima.producto_id,

            tipo:
              ultima.tipo,

            fecha:
              ultima.fecha
          }
        });

      }
    );

  }
);

// ==========================================
// REGISTRO
// ==========================================

app.post(
  "/register",
  async (req, res) => {

    const {
      nombre,
      correo,
      usuario,
      password
    } = req.body;


    const passwordHash =
      await bcrypt.hash(
        password,
        10
      );


    const sql = `

      INSERT INTO usuarios
      (
        nombre,
        correo,
        usuario,
        password,
        rol
      )

      VALUES
      (?, ?, ?, ?, 'usuario')

    `;


    db.query(

      sql,

      [
        nombre,
        correo,
        usuario,
        passwordHash
      ],

      (err) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error al registrar usuario"

            });

        }


        res.json({

          mensaje:
            "Usuario registrado correctamente"

        });

      }

    );

  }
);


// ==========================================
// LOGIN
// ==========================================

app.post(
  "/login",
  async (req, res) => {

    const {
      usuario,
      password
    } = req.body;


    const sql = `

      SELECT *

      FROM usuarios

      WHERE usuario = ?

    `;


    db.query(

      sql,

      [usuario],

      async (
        err,
        result
      ) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error servidor"

            });

        }


        if (
          result.length === 0
        ) {

          return res
            .status(401)
            .json({

              mensaje:
                "Usuario o contraseña incorrectos"

            });

        }


        const passwordCorrecta =
          await bcrypt.compare(

            password,

            result[0].password

          );


        console.log(
          "Usuario:",
          usuario
        );


        console.log(
          "¿Coincide?:",
          passwordCorrecta
        );


        if (
          !passwordCorrecta
        ) {

          return res
            .status(401)
            .json({

              mensaje:
                "Usuario o contraseña incorrectos"

            });

        }


        const usuarioSeguro = {

  id:
    result[0].id,

  nombre:
    result[0].nombre,

  correo:
    result[0].correo,

  usuario:
    result[0].usuario,

  rol:
    result[0].rol

};


const token =
  generarToken(
    usuarioSeguro
  );


res.json({

  mensaje:
    "Login correcto",

  token,

  usuario:
    usuarioSeguro

});

      }

    );

  }
);


// ==========================================
// ENVIAR MENSAJE
// ==========================================

app.post(
  "/mensajes",
  (req, res) => {

    const {
      nombre_usuario,
      mensaje
    } = req.body || {};

    if (
      !nombre_usuario ||
      !mensaje ||
      mensaje.trim() === ""
    ) {

      return res
        .status(400)
        .json({
          mensaje:
            "Usuario y mensaje son requeridos"
        });

    }

    const sql = `
      INSERT INTO mensajes
      (
        nombre_usuario,
        mensaje
      )
      VALUES (?, ?)
    `;

    db.query(
      sql,
      [
        nombre_usuario,
        mensaje.trim()
      ],
      (error, resultado) => {

        if (error) {

          console.error(
            "Error al enviar mensaje:",
            error
          );

          return res
            .status(500)
            .json({
              mensaje:
                "Error al enviar mensaje"
            });

        }

        res.json({
          mensaje:
            "Mensaje enviado correctamente",
          id:
            resultado.insertId
        });

      }
    );

  }
);


// ==========================================
// OBTENER MENSAJES
// ==========================================

app.get(
  "/mensajes",
  autenticarToken,
  permitirRoles("admin", "editor"),
  (req, res) => {

    const sql = `
      SELECT *
      FROM mensajes
      ORDER BY fecha_envio DESC
    `;

    db.query(
      sql,
      (error, resultados) => {

        if (error) {

          console.error(
            "Error obteniendo mensajes:",
            error
          );

          return res
            .status(500)
            .json({
              mensaje:
                "Error al obtener mensajes"
            });

        }

        res.json(resultados);

      }
    );

  }
);

// ==========================================
// MENSAJES DE USUARIO
// ==========================================

app.get(
  "/mensajes/usuario/:nombreUsuario",
  (req, res) => {

    const {
      nombreUsuario
    } = req.params;


    const sql = `

      SELECT *

      FROM mensajes

      WHERE nombre_usuario = ?

      ORDER BY fecha_envio DESC

    `;


    db.query(

      sql,

      [nombreUsuario],

      (
        err,
        result
      ) => {

        if (err) {

          console.error(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error al obtener mensajes del usuario"

            });

        }


        res.json(
          result
        );

      }

    );

  }
);


// ==========================================
// RESPONDER MENSAJE
// + NOTIFICACIÓN AL RELOJ
// ==========================================

app.put(
  "/mensajes/:id/responder",
  autenticarToken,
  permitirRoles("admin", "editor"),
  (req, res) => {

    const {
      id
    } = req.params;


    const {
      respuesta
    } = req.body;


    if (
      !respuesta ||
      respuesta.trim() === ""
    ) {

      return res
        .status(400)
        .json({

          mensaje:
            "La respuesta no puede estar vacía"

        });

    }


    const sql = `

      UPDATE mensajes

      SET
        respuesta = ?,
        estado = 'respondido'

      WHERE id = ?

    `;


    db.query(

      sql,

      [
        respuesta.trim(),
        id
      ],

      (
        err,
        resultado
      ) => {

        if (err) {

          console.error(
            "Error al responder mensaje:",
            err
          );


          return res
            .status(500)
            .json({

              mensaje:
                "Error al responder el mensaje"

            });

        }


        if (
          resultado.affectedRows === 0
        ) {

          return res
            .status(404)
            .json({

              mensaje:
                "Mensaje no encontrado"

            });

        }


        // =====================================
        // NUEVA NOTIFICACIÓN:
        // RESPUESTA DEL ADMIN
        // =====================================

        crearNotificacion({

          titulo:
            "Respuesta de XOL",

          mensaje:
            respuesta.trim(),

          tipo:
            "respuesta_mensaje"

        });


        res.json({

          mensaje:
            "Respuesta enviada correctamente"

        });

      }

    );

  }
);


// ==========================================
// USUARIOS
// ==========================================

app.get(
  "/usuarios",
  autenticarToken,
  permitirRoles("admin"),
  (req, res) => {

    const sql = `

      SELECT

        id,
        nombre,
        correo,
        usuario,
        rol

      FROM usuarios

    `;


    db.query(
      sql,
      (
        err,
        result
      ) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error al obtener usuarios"

            });

        }


        res.json(
          result
        );

      }
    );

  }
);


// ==========================================
// ELIMINAR USUARIO
// ==========================================

app.delete(
  "/usuarios/:id",
  autenticarToken,
  permitirRoles("admin"),
  (req, res) => {

    const {
      id
    } = req.params;


    const sql = `

      DELETE FROM usuarios

      WHERE id = ?

    `;


    db.query(

      sql,

      [id],

      (err) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error al eliminar"

            });

        }


        res.json({

          mensaje:
            "Usuario eliminado"

        });

      }

    );

  }
);


// ==========================================
// PRODUCTOS
// ==========================================

app.get(
  "/productos",
  (req, res) => {

    const sql = `

      SELECT *

      FROM productos

      WHERE activo = 1

      ORDER BY id DESC

    `;


    db.query(
      sql,
      (
        err,
        result
      ) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error al obtener productos"

            });

        }


        res.json(
          result
        );

      }
    );

  }
);


// ==========================================
// AGREGAR PRODUCTO
// + CREAR NOTIFICACIÓN
// ==========================================

app.post(
  "/productos",
  autenticarToken,
  permitirRoles("admin", "editor"),
  (req, res) => {

    const {
      nombre,
      descripcion,
      precio,
      stock,
      imagen,
      categoria
    } = req.body;


    const sql = `

      INSERT INTO productos
      (
        nombre,
        descripcion,
        precio,
        stock,
        imagen,
        categoria
      )

      VALUES
      (?, ?, ?, ?, ?, ?)

    `;


    db.query(

      sql,

      [
        nombre,
        descripcion,
        precio,
        stock,
        imagen,
        categoria
      ],

      (
        err,
        result
      ) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error al guardar producto"

            });

        }


        // ==========================================
        // NOTIFICACIÓN PRODUCTO NUEVO
        // ==========================================

        crearNotificacion({

          titulo:
            "Nuevo producto en XOL",

          mensaje:
            `${nombre} ha sido agregado a la tienda`,

          productoId:
            result.insertId,

          tipo:
            "producto_nuevo"

        });


        res.json({

          mensaje:
            "Producto agregado correctamente",

          notificacion:
            ultimaNotificacion

        });

      }

    );

  }
);


// ==========================================
// ACTUALIZAR PRODUCTO
// + STOCK BAJO
// ==========================================

app.put(
  "/productos/:id",
  autenticarToken,
  permitirRoles("admin", "editor"),
  (req, res) => {

    const {
      id
    } = req.params;


    const {
      nombre,
      descripcion,
      precio,
      stock,
      imagen,
      categoria
    } = req.body;


    const sql = `

      UPDATE productos

      SET

        nombre = ?,
        descripcion = ?,
        precio = ?,
        stock = ?,
        imagen = ?,
        categoria = ?

      WHERE id = ?

    `;


    db.query(

      sql,

      [
        nombre,
        descripcion,
        precio,
        stock,
        imagen,
        categoria,
        id
      ],

      (err) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error al actualizar"

            });

        }


        // ==========================================
        // NOTIFICACIÓN DE STOCK BAJO
        // ==========================================

        const stockNumero =
          Number(stock);


        if (
          stockNumero >= 0 &&
          stockNumero <= 5
        ) {

          crearNotificacion({

            titulo:
              "Stock bajo en XOL",

            mensaje:
              `${nombre} tiene solamente ${stockNumero} piezas disponibles`,

            productoId:
              id,

            tipo:
              "stock_bajo"

          });

        }


        res.json({

          mensaje:
            "Producto actualizado"

        });

      }

    );

  }
);


// ==========================================
// ELIMINAR PRODUCTO
// ==========================================

app.delete(
  "/productos/:id",
  autenticarToken,
  permitirRoles("admin", "editor"),
  (req, res) => {

    const {
      id
    } = req.params;


    // Primero obtenemos el producto
    // para conocer su nombre.

    const buscarSql = `

      SELECT nombre

      FROM productos

      WHERE id = ?

    `;


    db.query(

      buscarSql,

      [id],

      (
        err,
        resultados
      ) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error al buscar producto"

            });

        }


        if (
          resultados.length === 0
        ) {

          return res
            .status(404)
            .json({

              mensaje:
                "Producto no encontrado"

            });

        }


        const nombreProducto =
          resultados[0].nombre;


        const eliminarSql = `

          UPDATE productos

          SET activo = 0

          WHERE id = ?

        `;


        db.query(

          eliminarSql,

          [id],

          (err) => {

            if (err) {

              console.log(err);

              return res
                .status(500)
                .json({

                  mensaje:
                    "Error al eliminar"

                });

            }


            // ======================================
            // NOTIFICACIÓN PRODUCTO ELIMINADO
            // ======================================

            crearNotificacion({

              titulo:
                "Producto eliminado de XOL",

              mensaje:
                `${nombreProducto} ha sido eliminado de la tienda`,

              productoId:
                id,

              tipo:
                "producto_eliminado"

            });


            res.json({

              mensaje:
                "Producto eliminado"

            });

          }

        );

      }

    );

  }
);


// ==========================================
// CAMBIAR ROL
// ==========================================

app.put(
  "/usuarios/:id/rol",
  autenticarToken,
  permitirRoles("admin"),
  (req, res) => {

    const {
      id
    } = req.params;


    const {
      rol
    } = req.body;


    const sql = `

      UPDATE usuarios

      SET rol = ?

      WHERE id = ?

    `;


    db.query(

      sql,

      [
        rol,
        id
      ],

      (
        err,
        result
      ) => {

        console.log(
          result
        );


        if (err) {

          console.log(err);

          return res
            .status(500)
            .json({

              mensaje:
                "Error al actualizar el rol"

            });

        }


        res.json({

          mensaje:
            "Rol actualizado correctamente"

        });

      }

    );

  }
);


// =====================================================
// CONFIRMAR RECEPCIÓN DE NOTIFICACIÓN
// POST /confirmaciones
// =====================================================

app.post(
  "/confirmaciones",
  (req, res) => {

    const {

      notificacion_id,
      titulo,
      estado,
      dispositivo

    } = req.body;


    // Validar campos

    if (
      !notificacion_id ||
      !titulo ||
      !estado ||
      !dispositivo
    ) {

      return res
        .status(400)
        .json({

          ok:
            false,

          mensaje:
            "Faltan datos obligatorios"

        });

    }


    const sql = `

      INSERT INTO confirmaciones_notificacion

      (
        notificacion_id,
        titulo,
        estado,
        dispositivo
      )

      VALUES
      (?, ?, ?, ?)

    `;


    db.query(

      sql,

      [
        notificacion_id,
        titulo,
        estado,
        dispositivo
      ],

      (
        err,
        resultado
      ) => {

        if (err) {

          console.log(

            "[ERROR CONFIRMACION]",

            err

          );


          // Evitar duplicados

          if (
            err.code ===
            "ER_DUP_ENTRY"
          ) {

            return res
              .status(409)
              .json({

                ok:
                  false,

                mensaje:
                  "Esta notificación ya fue confirmada"

              });

          }


          return res
            .status(500)
            .json({

              ok:
                false,

              mensaje:
                "Error al guardar confirmación"

            });

        }


        console.log(

          "[CONFIRMACION RECIBIDA]",

          {

            notificacion_id,
            titulo,
            estado,
            dispositivo

          }

        );


        res
          .status(201)
          .json({

            ok:
              true,

            mensaje:
              "Confirmación guardada correctamente",

            id:
              resultado.insertId

          });

      }

    );

  }
);


// =====================================================
// CONSULTAR CONFIRMACIONES
// GET /confirmaciones
// =====================================================

app.get(
  "/confirmaciones",
  (req, res) => {

    const sql = `

      SELECT

        id,
        notificacion_id,
        titulo,
        estado,
        dispositivo,
        fecha

      FROM confirmaciones_notificacion

      ORDER BY id DESC

    `;


    db.query(

      sql,

      (
        err,
        resultados
      ) => {

        if (err) {

          console.log(

            "[ERROR CONSULTA CONFIRMACIONES]",

            err

          );


          return res
            .status(500)
            .json({

              ok:
                false,

              mensaje:
                "Error al consultar confirmaciones"

            });

        }


        res.json({

          ok:
            true,

          total:
            resultados.length,

          confirmaciones:
            resultados

        });

      }

    );

  }
);


// ==========================================
// SERVIDOR
// ==========================================

const PORT =
  process.env.PORT ||
  3001;


app.listen(

  PORT,

  "0.0.0.0",

  () => {

    console.log(

      `Servidor XOL iniciado en puerto ${PORT}`

    );

  }

);