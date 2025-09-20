let download = document.getElementById("btn-descargarExcel");
download = document.addEventListener('click',descargarExcel);

function descargarExcel(){ 
       const datos = [
        ["ID", "Nombre", "Edad"],
        [1, "Lucas", 25],
        [2, "Ana", 30],
        [3, "Carlos", 22]
      ];

      // Crear hoja
      const hoja = XLSX.utils.aoa_to_sheet(datos);

      // Crear libro
      const libro = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(libro, hoja, "Personas");

      // Descargar archivo
      XLSX.writeFile(libro, "personas.xlsx");
}