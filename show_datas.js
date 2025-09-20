const datosPaciente = localStorage.getItem("Datos_Paciente");
const datosRecuperados = JSON.parse(datosPaciente);
const contenedor = document.getElementById("content-datos");

if(datosRecuperados){
    datosRecuperados.forEach((item,index) => {
        const elemento = document.createElement('p');
        elemento.innerHTML = `Item: ${index +1}: <br> <b>Fecha:</b> ${item.fecha} <br> <b>Nombre Doctor:</b> <br> ${item.nDoctor} <br> <b>Consultorio:</b>  <br>${item.consultorio} <br> <b>Nombre Paciente:</b>  ${item.nPaciente} <br> <b>Apellido Paciente:</b> ${item.aPaciente} <br> <b>Edad:</b> ${item.ePaciente} <br> <b>Documento:</b> ${item.dni} <br> <b>Telefono:</b> ${item.telefono}`;
        contenedor.appendChild(elemento);
    });
    
}else{
    contenedor.innerHTML="No se encontraron datos!!";
}
localStorage.removeItem(datosPaciente);