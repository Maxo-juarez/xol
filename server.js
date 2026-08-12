import express from "express";
import mysql from "mysql2";
import cors from "cors";
import bcrypt from "bcrypt";
import process from "node:process";


const app = express();



app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[PETICION] ${req.method} ${req.originalUrl}`);
  next();
});

app.get("/prueba-render", (req, res) => {
  res.json({
    ok: true,
    mensaje: "XOL API funcionando en Render"
  });
});

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT || 3306)
});

db.connect((err) => {

  if (err) {
    console.log("Error MySQL");
    console.log(err);
    return;
  }

  console.log("MySQL Conectado");

});

app.get("/", (req, res) => {
  res.send("Servidor XOL funcionando");
});


// ======================
// REGISTRO
// ======================

app.post("/register", async (req, res) => {

  const {
    nombre,
    correo,
    usuario,
    password
  } = req.body;

  const passwordHash = await bcrypt.hash(password, 10);

  const sql = `
    INSERT INTO usuarios
    (nombre, correo, usuario, password, rol)
    VALUES (?, ?, ?, ?, 'usuario')
  `;

  db.query(
    sql,
    [nombre, correo, usuario, passwordHash],
    (err) => {

      if (err) {

        console.log(err);

        return res.status(500).json({
          mensaje: "Error al registrar usuario"
        });

      }

      res.json({
        mensaje: "Usuario registrado correctamente"
      });

    }
  );

});


// ======================
// LOGIN
// ======================

app.post("/login", async (req, res) => {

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
        async (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    mensaje: "Error servidor"
                });

            }

            if (result.length === 0) {

                return res.status(401).json({
                    mensaje: "Usuario o contraseña incorrectos"
                });

            }

            const passwordCorrecta = await bcrypt.compare(
                password,
                result[0].password
            );

            console.log("Usuario:", usuario);
console.log("Password escrita:", password);
console.log("Hash BD:", result[0].password);
console.log("¿Coincide?:", passwordCorrecta);

            if (!passwordCorrecta) {

                return res.status(401).json({
                    mensaje: "Usuario o contraseña incorrectos"
                });

            }

            res.json({
                mensaje: "Login correcto",
                usuario: result[0]
            });

        }

    );

});


// ENVIAR MENSAJES USUARIO CMUNICACION ASINCRONA


app.post("/mensajes", (req, res) => {

  const {
    nombre_usuario,
    mensaje
  } = req.body;

  const sql = `
    INSERT INTO mensajes
    (nombre_usuario, mensaje)
    VALUES (?, ?)
  `;

  db.query(
    sql,
    [nombre_usuario, mensaje],
    (err) => {

      if (err) {

        console.log(err);

        return res.status(500).json({
          mensaje: "Error al enviar mensaje"
        });

      }

      res.json({
        mensaje: "Mensaje enviado correctamente"
      });

    }
  );

});



// OBTENER MENSAJES EN EL DASHBOARD.ADMIN


app.get("/mensajes", (req, res) => {

  const sql = `
    SELECT *
    FROM mensajes
    ORDER BY fecha_envio DESC
  `;

  db.query(sql, (err, result) => {

    if (err) {

      console.log(err);

      return res.status(500).json({
        mensaje: "Error al obtener mensajes"
      });

    }

    res.json(result);

  });

});



app.get("/mensajes/usuario/:nombreUsuario", (req, res) => {

  const { nombreUsuario } = req.params;

  const sql = `
    SELECT *
    FROM mensajes
    WHERE nombre_usuario = ?
    ORDER BY fecha_envio DESC
  `;

  db.query(sql, [nombreUsuario], (err, result) => {

    if (err) {

      console.error(err);

      return res.status(500).json({
        mensaje: "Error al obtener mensajes del usuario"
      });

    }

    res.json(result);

  });

});




app.put("/mensajes/:id/responder", (req, res) => {

  const { id } = req.params;
  const { respuesta } = req.body;

  if (!respuesta || respuesta.trim() === "") {
    return res.status(400).json({
      mensaje: "La respuesta no puede estar vacía"
    });
  }

  const sql = `
    UPDATE mensajes
    SET respuesta = ?,
        estado = 'respondido'
    WHERE id = ?
  `;

  db.query(
    sql,
    [respuesta.trim(), id],
    (err, resultado) => {

      if (err) {
        console.error("Error al responder mensaje:", err);

        return res.status(500).json({
          mensaje: "Error al responder el mensaje"
        });
      }

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "Mensaje no encontrado"
        });
      }

      res.json({
        mensaje: "Respuesta enviada correctamente"
      });

    }
  );

});








app.get("/usuarios", (req, res) => {

  const sql = `
    SELECT
      id,
      nombre,
      correo,
      usuario,
      rol
    FROM usuarios
  `;

  db.query(sql, (err, result) => {

    if (err) {

      console.log(err);

      return res.status(500).json({
        mensaje: "Error al obtener usuarios"
      });

    }

    res.json(result);

  });

});



app.delete("/usuarios/:id", (req, res) => {

  const { id } = req.params;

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

        return res.status(500).json({
          mensaje: "Error al eliminar"
        });

      }

      res.json({
        mensaje: "Usuario eliminado"
      });

    }
  );

});

// ======================
// PRODUCTOS
// ======================

app.get("/productos", (req, res) => {

  const sql = `
    SELECT *
    FROM productos
    WHERE activo = 1
    ORDER BY id DESC
  `;

  db.query(sql, (err, result) => {

    if (err) {

      console.log(err);

      return res.status(500).json({
        mensaje: "Error al obtener productos"
      });

    }

    res.json(result);

  });

});


app.post("/productos", (req, res) => {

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
    (nombre, descripcion, precio, stock, imagen, categoria)
    VALUES (?, ?, ?, ?, ?, ?)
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
    (err) => {

      if (err) {

        console.log(err);

        return res.status(500).json({
          mensaje: "Error al guardar producto"
        });

      }

      res.json({
        mensaje: "Producto agregado correctamente"
      });

    }

  );

});


app.put("/productos/:id", (req, res) => {

  const { id } = req.params;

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
      nombre=?,
      descripcion=?,
      precio=?,
      stock=?,
      imagen=?,
      categoria=?
    WHERE id=?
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

        return res.status(500).json({
          mensaje:"Error al actualizar"
        });

      }

      res.json({
        mensaje:"Producto actualizado"
      });

    }

  );

});



app.delete("/productos/:id", (req,res)=>{

  const { id } = req.params;

  const sql = `
    UPDATE productos
    SET activo=0
    WHERE id=?
  `;

  db.query(

    sql,

    [id],

    (err)=>{

      if(err){

        console.log(err);

        return res.status(500).json({
          mensaje:"Error al eliminar"
        });

      }

      res.json({
        mensaje:"Producto eliminado"
      });

    }

  );

});


app.put("/usuarios/:id/rol", (req, res) => {

  const { id } = req.params;
  const { rol } = req.body;

  const sql = `
    UPDATE usuarios
    SET rol = ?
    WHERE id = ?
  `;

db.query(
  
    sql,
    [rol, id],
    (err, result) => {

        console.log(result);

        if (err) {

            console.log(err);

            return res.status(500).json({
                mensaje: "Error al actualizar el rol"
            });

        }

        res.json({
            mensaje: "Rol actualizado correctamente"
        });

    }
);

});

const PORT = process.env.PORT || 3001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor XOL iniciado en puerto ${PORT}`);
});


