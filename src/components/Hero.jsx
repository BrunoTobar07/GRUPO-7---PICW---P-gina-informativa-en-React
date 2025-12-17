import { useState } from "react";

function Hero() {
  
  // Controla la visibilidad del texto adicional
  const [showMore, setShowMore] = useState(false);

  return (
    <section>
      <h2>Catalogo de cursos y talleres</h2>
      <p>Actividad de Programación Integrativa</p>
      {showMore && <p>Este proyecto demuestra el uso correcto de hooks y componentes funcionales en React, evidenciando una arquitectura modular y reutilizable, así como una gestión adecuada del estado y de los efectos del ciclo de vida mediante useState y useEffect, lo que permite construir una interfaz dinámica, mantenible y alineada con el desarrollo moderno de aplicaciones web.</p>}
      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Mostrar menos" : "Mostrar más"}
      </button>
    </section>
  );
}

export default Hero;
