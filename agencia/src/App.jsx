import { useState } from "react";
import Viajes from "./components/Viajes";
import cancun from "./assets/cancun.png";
import paris from "./assets/paris.png";
import "./App.css";

export default function App(){
  const viajess = [
    {id:1,nombre:"Cancun",ubicacion:"Mexico",precio:"$5,500",imagen:cancun,descripcion:"Playas de arena blanca y mar turquesa en el Caribe mexicano."},
    {id:2,nombre:"Paris",ubicacion:"Francia",precio:"$18,500",imagen:paris,descripcion:"La ciudad del amor, con la Torre Eiffel, museos y gastronomia."},
  ];

  const [busqueda, setBusqueda] = useState("");
  const [favoritos, setFavoritos] = useState([]);
  const [soloFavoritos, setSoloFavoritos] = useState(false);

  const toggleFavorito = (id) => {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((favId) => favId !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  };

  const destinosFiltrados = viajess
    .filter((v) => v.nombre.toLowerCase().includes(busqueda.toLowerCase()))
    .filter((v) => (soloFavoritos ? favoritos.includes(v.id) : true));

  return(
    <>
      <header className="encabezado">
        <span className="logo">Viajes APP</span>
        <nav>
          <a href="#">Inicio</a>
          <a href="#">Destinos</a>
          <a href="#">Favoritos</a>
        </nav>
      </header>

      <main className="contenedor">
        <h1>Destinos favoritos</h1>
        <h2>Explora destinos turisticos</h2>

        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Busca destino"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <button type="button">Buscar</button>
        </form>

        <form>
          <button type="button" onClick={() => setSoloFavoritos(!soloFavoritos)}>
            {soloFavoritos ? "Mostrar todos" : "Mostrar favoritos"}
          </button>
        </form>

        <h2>Destinos turisticos</h2>
        <ul>
          {destinosFiltrados.map((viajes)=>(
            <Viajes
              key={viajes.id}
              viajes={viajes}
              esFavorito={favoritos.includes(viajes.id)}
              onToggleFavorito={() => toggleFavorito(viajes.id)}
            />
          ))}
        </ul>

        <p>Total de favoritos: {favoritos.length}</p>
      </main>
    </>
  );
}