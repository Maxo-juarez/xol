import xol1 from "../assets/gallery/xol1.jpg";
import xol2 from "../assets/gallery/xol2.jpg";
import "../styles/Login.css";
import logo from "../assets/Xol-Logo.png";
import { useNavigate, Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import { useState } from "react";
import {
  FiSearch,
  FiUser,
  FiShoppingBag
} from "react-icons/fi";
import {
  FaInstagram,
  FaTiktok,
  FaFacebook
} from "react-icons/fa";



function Login() {

  const navigate = useNavigate();

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  

  const iniciarSesion = async () => {

    try {

      const respuesta = await fetch(
      " https://xol-api-tul9.onrender.com/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            usuario,
            password
          })
        }
      );

      const data = await respuesta.json();

      if (!respuesta.ok) {

        setError(data.mensaje);
        return;

      }

      localStorage.setItem(
  "token",
  data.token
);

localStorage.setItem(
  "usuario",
  JSON.stringify(data.usuario)
);

if (
    data.usuario.rol === "admin" ||
    data.usuario.rol === "editor"
) {

    navigate("/admin");

} else {

    navigate("/dashboard");

}

    } catch (error) {

      console.log(error);

      setError("Error de conexión");

    }

  };

  return (
  <>

    <div
  // eslint-disable-next-line no-undef
  className="auth-container"
>

      <nav className="top-navbar">

  <div className="nav-logo">
    XOL
  </div>

  <ul className="nav-menu">

    <ul className="nav-menu">

  <li className="dropdown">

    HOMBRE

    <ul className="dropdown-menu">
       <li>
    <a href="#playeras">
      Playeras Oversize
    </a>
  </li>

  <li>
    <a href="#hoodies">
      Hoodies
    </a>
  </li>

  <li>
    <a href="#pantalones">
      Pantalones
    </a>
  </li>

  <li>
    <a href="#accesorios">
      Accesorios
    </a>
  </li>
</ul>


  </li>

  <li className="dropdown">

    MUJER

   <ul className="dropdown-menu">

  <li>
    <a href="#mujer-playeras">
      Playeras
    </a>
  </li>

  <li>
    <a href="#crop-tops">
      Crop Tops
    </a>
  </li>

  <li>
    <a href="#mujer-oversize">
      Oversize
    </a>
  </li>

  <li>
    <a href="#mujer-accesorios">
      Accesorios
    </a>
  </li>

</ul>

  </li>

  

 

  <li className="dropdown">

    PRÓXIMO DROP

    <ul className="dropdown-menu">
      <li>Drop Summer 2026</li>
      <li>West Coast</li>
      <li>Muy Pronto...</li>
    </ul>

  </li>

</ul>

  </ul>

  

  <div className="nav-icons">

    <div className="nav-icons">

      <div className="nav-icons">

  <FiSearch />

  <FiUser />

  <FiShoppingBag />

  <ThemeToggle />

</div>

      


</div>

  </div>

</nav>

      <div className="auth-card">

        <div className="auth-left">

          <img
            src={logo}
            alt="XOL"
            className="auth-logo"
          />

          <h1>XOL</h1>

          <p>
            Streetwear Collection
          </p>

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

          <button onClick={iniciarSesion}>
            Iniciar Sesión
          </button>

          {error && (
            <p className="error-msg">
              {error}
            </p>
          )}

        </div>

        <div className="auth-right">

          <h2>Bienvenido a XOL</h2>

          <p>
            Viste diferente.
            <br />
            Viste XOL.
          </p>

          <Link
            to="/register"
            className="auth-register-btn"
          >
            Crear Cuenta
          </Link>

        </div>

      </div>

    </div>

    <footer className="login-footer">

      <div className="footer-columns">


        <div>
          <h3>Colecciones</h3>
          <p>Playeras</p>
          <p>Pantalones</p>
          <p>Gorras</p>
        </div>

        <div>
          <h3>Empresa</h3>
          <Link
  to="/sobre-nosotros"
  className="footer-link"
>
  Sobre Nosotros
</Link>
          
<Link
  to="/nuestra-historia"
  className="footer-link"
>
  Nuestra Historia
</Link>

          <Link to="/streetwear-culture" className="footer-link">
    Streetwear Culture
  </Link>
        </div>

        <div>
          <h3>Ayuda</h3>
          <Link
  to="/contacto"
  className="footer-link"
>
  Contacto
</Link>
         <Link
        to="/privacy"
  className="footer-link"
        >
       Política de Privacidad
      </Link>

      <Link
      to="/terms"
      className="footer-link"
     >
       Términos y Condiciones
      </Link>
        </div>

      </div>

      <div className="footer-social">

  <a
    href="https://www.instagram.com/xol_._?igsh=aTZzMWRhcTh3M3cx"
    target="_blank"
    rel="noreferrer"
  >
    <FaInstagram />
  </a>

  <a
    href="#"
    target="_blank"
    rel="noreferrer"
  >
    <FaTiktok />
  </a>

  <a
    href="#"
    target="_blank"
    rel="noreferrer"
  >
    <FaFacebook />
  </a>

</div>

    <a href="tel:+525512345678" className="footer-contact">
  📞 +52 4426179429
</a>
      <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@xol.com"
  target="_blank"
  rel="noreferrer"
  className="footer-contact"
>
  xol123444@gmail.com
</a>

      <p>
        © 2026 XOL Streetwear.
        Todos los derechos reservados.
      </p>

    </footer>
    
<section className="xol-gallery">

  <h2>VISTE FINO.</h2>

  <p>
    No es solo ropa. Es actitud.
  </p>

  <div className="gallery-container">

    <div className="gallery-card">
      <img
        src={xol1}
        alt="Drop XOL 1"
      />
    </div>

    <div className="gallery-card">
      <img
        src={xol2}
        alt="Drop XOL 2"
      />
    </div>

  </div>

</section>

<section className="productos-login">

  <h2>COLECCIÓN XOL</h2>

  <p>
    Descubre nuestras piezas.
  </p>


  <div
    className="categoria-productos"
    id="playeras"
  >

    <h3>PLAYERAS OVERSIZE</h3>

    <div className="productos-grid">

      <div className="producto-card">
        <img
          src="/productos/playera1.jpg"
          alt="Playera Oversize XOL"
        />
        <h4>Playera XOL Black</h4>
        <p>$499</p>
      </div>

      <div className="producto-card">
        <img
          src="/productos/playera2.jpg"
          alt="Playera Oversize XOL"
        />
        <h4>Playera XOL White</h4>
        <p>$499</p>
      </div>

    </div>

  </div>


  <div
    className="categoria-productos"
    id="hoodies"
  >

    <h3>HOODIES</h3>

    <div className="productos-grid">

      <div className="producto-card">
        <img
          src="/productos/hoodie1.jpg"
          alt="Hoodie XOL"
        />
        <h4>Hoodie XOL Black</h4>
        <p>$799</p>
      </div>

      <div className="producto-card">
        <img
          src="/productos/hoodie2.jpg"
          alt="Hoodie XOL"
        />
        <h4>Hoodie XOL Grey</h4>
        <p>$799</p>
      </div>

    </div>

  </div>


  <div
    className="categoria-productos"
    id="pantalones"
  >

    <h3>PANTALONES</h3>

    <div className="productos-grid">

      <div className="producto-card">
        <img
          src="/productos/pantalon1.jpg"
          alt="Pantalón XOL"
        />
        <h4>Pantalón XOL Black</h4>
        <p>$699</p>
      </div>

      <div className="producto-card">
        <img
          src="/productos/pantalon2.jpg"
          alt="Pantalón XOL"
        />
        <h4>Pantalón XOL Cargo</h4>
        <p>$749</p>
      </div>

    </div>

  </div>


  <div
    className="categoria-productos"
    id="accesorios"
  >

    <h3>ACCESORIOS</h3>

    <div className="productos-grid">

      <div className="producto-card">
        <img
          src="/productos/accesorio1.jpg"
          alt="Accesorio XOL"
        />
        <h4>Accesorio XOL</h4>
        <p>$299</p>
      </div>

      <div className="producto-card">
        <img
          src="/productos/accesorio2.jpg"
          alt="Accesorio XOL"
        />
        <h4>Accesorio XOL</h4>
        <p>$299</p>
      </div>

    </div>

  </div>




{/* ================= MUJER ================= */}

<div
  className="categoria-productos"
  id="mujer-playeras"
>

  <h3>PLAYERAS MUJER</h3>

  <div className="productos-grid">

    <div className="producto-card">
      <img
        src="/productos/mujer-playera1.jpg"
        alt="Playera Mujer XOL"
      />

      <h4>Playera XOL Mujer</h4>
      <p>$499</p>
    </div>


    <div className="producto-card">
      <img
        src="/productos/mujer-playera2.jpg"
        alt="Playera Mujer XOL"
      />

      <h4>Playera XOL White Mujer</h4>
      <p>$499</p>
    </div>

  </div>

</div>


<div
  className="categoria-productos"
  id="crop-tops"
>

  <h3>CROP TOPS</h3>

  <div className="productos-grid">

    <div className="producto-card">
      <img
        src="/productos/crop1.jpg"
        alt="Crop Top XOL"
      />

      <h4>Crop Top XOL Black</h4>
      <p>$449</p>
    </div>


    <div className="producto-card">
      <img
        src="/productos/crop2.jpg"
        alt="Crop Top XOL"
      />

      <h4>Crop Top XOL White</h4>
      <p>$449</p>
    </div>

  </div>

</div>


<div
  className="categoria-productos"
  id="mujer-oversize"
>

  <h3>OVERSIZE MUJER</h3>

  <div className="productos-grid">

    <div className="producto-card">
      <img
        src="/productos/mujer-oversize1.jpg"
        alt="Oversize Mujer XOL"
      />

      <h4>Oversize XOL Black</h4>
      <p>$599</p>
    </div>


    <div className="producto-card">
      <img
        src="/productos/mujer-oversize2.jpg"
        alt="Oversize Mujer XOL"
      />

      <h4>Oversize XOL Grey</h4>
      <p>$599</p>
    </div>

  </div>

</div>


<div
  className="categoria-productos"
  id="mujer-accesorios"
>

  <h3>ACCESORIOS MUJER</h3>

  <div className="productos-grid">

    <div className="producto-card">
      <img
        src="/productos/mujer-accesorio1.jpg"
        alt="Accesorio Mujer XOL"
      />

      <h4>Accesorio XOL</h4>
      <p>$299</p>
    </div>


    <div className="producto-card">
      <img
        src="/productos/mujer-accesorio2.jpg"
        alt="Accesorio Mujer XOL"
      />

      <h4>Accesorio XOL</h4>
      <p>$299</p>
    </div>

  </div>

</div>
</section>

  </>
);

}
export default Login;