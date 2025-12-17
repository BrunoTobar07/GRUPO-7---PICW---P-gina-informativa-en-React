import { useState } from "react";

function Stats({ total }) {

  // Contador de likes global
  const [likes, setLikes] = useState(0);

  return (
    <section>
      <h2>Estadísticas</h2>
      <p>Cursos visibles: {total}</p>
      <p>Likes: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>Me gusta</button>
    </section>
  );
}

export default Stats;
