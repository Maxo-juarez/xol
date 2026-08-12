import "../styles/InfoPage.css";

function SobreNosotros() {
  return (
    <div className="info-page">

      <h1>Sobre Nosotros</h1>

      <section className="info-section">

        <h2>Nuestra identidad</h2>

        <p>
          XOL Streetwear nace como una propuesta enfocada en la moda urbana
          contemporánea, combinando diseños modernos, comodidad y una
          identidad visual propia.
        </p>

        <p>
          Nuestra idea es crear prendas que representen diferentes estilos
          y formas de expresión, manteniendo una propuesta accesible,
          auténtica y cercana a nuestra comunidad.
        </p>

        <p>
          Cada colección busca representar una nueva etapa de XOL,
          incorporando tendencias, creatividad y elementos de la cultura
          urbana.
        </p>

        <p className="info-highlight">
          Más que una marca, XOL representa una forma de vestir,
          expresarse y pertenecer.
        </p>

      </section>

    </div>
  );
}

export default SobreNosotros;