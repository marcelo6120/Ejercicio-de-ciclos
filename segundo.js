function calcularPromedio() {
      let suma = 0;

      for (let i = 1; i <= 4; i++) {
        let nota = prompt("Ingresa la calificación " + i);
        suma = suma + Number(nota);
      }

      let promedio = suma / 4;
      let mensaje = "";

      if (promedio >= 60) {
        mensaje = "Aprobado. Promedio: " + promedio;
      } else {
        mensaje = "Reprobado. Promedio: " + promedio;
      }

      document.getElementById("resultado").textContent = mensaje;
    }