function ejecutarPrograma() {
  let sumaImpares = 0;
  let sumaPares = 0;
  let cantidadPares = 0;
  let numero;

  do {
    numero = Number(prompt("Ingresa un número (0 para terminar):"));

    if (numero !== 0) {
      if (numero % 2 === 0) {
        sumaPares += numero;
        cantidadPares += 1;
      } else {
        sumaImpares += numero;
      }
    }

  } while (numero !== 0);

  let promedioPares = cantidadPares > 0 ? (sumaPares / cantidadPares) : 0;

  let resultado = "Suma de impares: " + sumaImpares +
                  "<br>Promedio de pares: " + promedioPares;

  document.getElementById("resultado").innerHTML = resultado;
}
