// Servidor del backend
const URL = "http://127.0.0.1:5000";

//servicio 1: peticion para consulta todo
export const obtenerEstudiantes = async()=>{
    const respuesta = await fetch(`${URL}/consultarAlumnos`);
    if(!respuesta.ok){
        throw new Error("No se contesto la consulta")
    }
    return await respuesta.json();
}
//servicio 2: peticion para guardar alumno
export const agregarEstudiante = async(nombre,carrera)=>{
    const formData= new  FormData();
    formData.append("txtNombre",nombre);
    formData.append("txtCarrera",carrera);

    const respuesta=await fetch(`${URL}/guardarAlumno`,
        {method:"POST",body:formData});
    if(!respuesta.ok){
        throw new Error("No se contesto el insert")
    }
    return await respuesta.json();
}
//servicio 2: peticion para eliminar alumno
export const eliminarEstudiante = async(id)=>{
    const respuesta= await fetch(`${URL}/eliminarAlumno/${id}`,{method:"PUT"});
    if(!respuesta.ok){
        throw new Error("No se contesto el delete")
    }
    return await respuesta.json();
}