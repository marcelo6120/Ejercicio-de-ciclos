function verificarCifras() {
  // Obtener el valor del input
  const numeroInput = document.getElementById("numero").value;
  const resultado = document.getElementById("resultado");

  // Convertir a número entero
  const numero = parseInt(numeroInput);

  // Verificar si es un número válido y positivo
  if (isNaN(numero) || numero <= 0) {
    resultado.textContent = "Por favor, ingresa un número entero positivo.";
    return;
  }

  // Verificar la cantidad de cifras
  if (numero < 10) {
    resultado.textContent = "El número tiene 1 cifra.";
  } else if (numero < 100) {
    resultado.textContent = "El número tiene 2 cifras.";
  } else if (numero < 1000) {
    resultado.textContent = "El número tiene 3 cifras.";
  } else {
    resultado.textContent = "Error: el número tiene más de 3 cifras.";
  }
}
