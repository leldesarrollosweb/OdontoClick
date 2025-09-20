const pacientes = document.addEventListener("submit",ingrearPacientes);

let fecha = document.getElementById('fecha');
let nDoctor = document.getElementById('nDoctor');
let consultorio = document.getElementById('consultorio');
let nPaciente = document.getElementById('nPaciente');
let aPaciente = document.getElementById('aPaciente');
let ePaciente = document.getElementById('ePaciente');
let dni = document.getElementById('dni');
let telefono = document.getElementById('telefono');

function ingrearPacientes(e){
    const guardarPaciente = [];
    const datos = {
        fecha: fecha.value,
        nDoctor : nDoctor.value,
        consultorio: consultorio.value,
        nPaciente: nPaciente.value,
        aPaciente: aPaciente.value,
        ePaciente: ePaciente.value,
        dni: dni.value,
        telefono: telefono.value
    }
    guardarPaciente.push(datos);
    console.log(guardarPaciente);
    localStorage.setItem("Datos_Paciente",JSON.stringify(guardarPaciente));
    window.location.href="index.html";
    e.preventDefault();
}