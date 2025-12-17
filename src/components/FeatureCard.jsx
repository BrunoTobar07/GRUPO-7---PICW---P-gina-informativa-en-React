import { useState } from "react";

function FeatureCard({ title, description, category, level, duration }) {
  
  // Estado para marcar el curso como guardado
  const [saved, setSaved] = useState(false);

  return (
    <article className="card">
      <div className="cardTop">
        <h3>{title}</h3>
        <button className="miniBtn" onClick={() => setSaved(!saved)}>
          {saved ? "Guardado" : "Guardar"}
        </button>
      </div>

      <p>{description}</p>

      <div className="chips">
        <span className="chip">{category}</span>
        <span className="chip">{level}</span>
        <span className="chip">{duration}h</span>
      </div>
    </article>
  );
}

export default FeatureCard;
