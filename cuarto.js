function calcularAumentos() {
  let totalSueldosAntiguos = 0;
  let totalSueldosNuevos = 0;
  let detalles = "";

  while (true) {
    let input = prompt("Ingrese el sueldo del empleado (o -1 para terminar):");
    let sueldo = Number(input);

    if (sueldo === -1) {
      break;
    }

    let aumento = 0;
    if (sueldo < 1000) {
      aumento = sueldo * 0.15;
    } else {
      aumento = sueldo * 0.12;
    }

    let nuevoSueldo = sueldo + aumento;

    detalles += `Sueldo actual: Q${sueldo.toFixed(2)}<br>`;
    detalles += `Aumento: Q${aumento.toFixed(2)}<br>`;
    detalles += `Nuevo sueldo: Q${nuevoSueldo.toFixed(2)}<br><br>`;

    totalSueldosAntiguos += sueldo;
    totalSueldosNuevos += nuevoSueldo;
  }

  document.getElementById("detalles").innerHTML = detalles;

  document.getElementById("totales").innerHTML =
    `Total sueldos antiguos: Q${totalSueldosAntiguos.toFixed(2)}<br>` +
    `Total sueldos nuevos: Q${totalSueldosNuevos.toFixed(2)}`;
}
