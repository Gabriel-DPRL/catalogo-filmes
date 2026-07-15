import { useState } from "react";
import "./filme.css";
import Selo from "./selo.jsx";



export default function Filme({titulo, nota, sinopse, poster, lancamento}) {
  const [sinopseVisivel, setSinopseVisivel] = useState(false);

  return (
    <article className="filme-card">
      <div className="filme-poster-wrap">
        <img className="filme-poster" src={poster} alt={titulo} />
        <Selo lancamento={lancamento} />
      </div>

      <div className="filme-body">
        <h3 className="filme-titulo">{titulo}</h3>
        <p className="filme-nota">★ {nota}</p>

        <div className="filme-horarios">
          <span className="horario">14:30</span>
          <span className="horario">17:00</span>
          <span className="horario">19:30</span>
          <span className="horario">22:00</span>
        </div>
        

        {sinopseVisivel && <p className="filme-sinopse">{sinopse}</p>}

        <button className="filme-btn" 
        onClick={() => setSinopseVisivel(!sinopseVisivel)}
        >
          {sinopseVisivel ? "Ocultar sinopse" : "Ver sinopse"}
        </button>
      </div>
    </article>
  );
}
