import { useState } from "react";

export default function Viajes({ viajes, esFavorito, onToggleFavorito }) {
  const [verDetalles, setVerDetalles] = useState(false);

  return (
    <li className="tarjeta">
      <img src={viajes.imagen} alt={viajes.nombre} />

      <div className="informacion">
        <strong>{viajes.nombre}</strong>
        <span>{viajes.ubicacion}</span>
        <span className="precio">{viajes.precio}</span>

        {verDetalles && <p className="descripcion">{viajes.descripcion}</p>}

        <div className="botones">
          <button
            type="button"
            className={esFavorito ? "activo" : ""}
            onClick={onToggleFavorito}
          >
            {esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}
          </button>
          <button type="button" onClick={() => setVerDetalles(!verDetalles)}>
            {verDetalles ? "Ocultar detalles" : "Ver detalles"}
          </button>
        </div>
      </div>
    </li>
  );
}