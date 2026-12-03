import Estudiante from "./components/Estudiante";
import "./App.css";
import { useState,useEffect } from "react";
import { obtenerEstudiantes, agregarEstudiante, eliminarEstudiante } from "../src/services/estudianteService";

export default function App(){
  const [estudiantes,setEstudiantes] = useState([]);
  const [nombre,setNombre] = useState("");
  const [carrera,setCarrera] = useState("");

  //manejador de carga de usuarios
  const cargaEstudiantes = async()=>{
    try{
      const datos= await obtenerEstudiantes();
      setEstudiantes(datos)
    }catch(error){
    console.error(error)
    }
  };
  useEffect(()=>{cargaEstudiantes()},[])
  //manejador del envio del formulario
  const handlerAgregar = async(e)=>{
    e.preventDefault();
    if(!nombre.trim() || !carrera.trim()){
alert("Completa nombre y carrera");
return;
    }
    try{
      await agregarEstudiante(nombre,carrera);
      setNombre("");
      setCarrera("");
      cargaEstudiantes();
    }
    catch(error){
      console.error(error);
    }
  };
//manejador para eliminar
const handlerEliminar = async(estudiante)=>{
  const confirmar = window.confirm(`¿estas seguro que borras: ${estudiante.nombre}?`);
  if(!confirmar) return;

  try{
    await eliminarEstudiante(estudiante.id);
    cargaEstudiantes();
  }
  catch(error){
    console.error(error);
  }
}

  return(
      <main className ="contenedor">
        <h1>Listado de estudiantes</h1>
        <form onSubmit={handlerAgregar}>
          <input type="text" placeholder="Escribe el nombre" value={nombre} onChange={(e)=>setNombre(e.target.value)}/>
          <input type="text" placeholder="Escribe la carrera" value={carrera} onChange={(e)=>setCarrera(e.target.value)}
          />

          <button type="submit">Agregar estudiante</button>
        </form>
        <h2>Estudiantes Registrados</h2>
        <ul>
          {estudiantes.map((estudiante)=>(
            <Estudiante 
            key={estudiante.id}
            estudiante={estudiante}
            onEliminar={handlerEliminar}
            />
          ))
          }

        </ul>
        <p>Total de estudiantes: {estudiantes.length}</p>
      </main>
  );
}