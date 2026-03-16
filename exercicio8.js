const numeros = [5, 8, 2, 10, 3];
let maior = numeros[0]; // Começamos assumindo que o primeiro é o maior

for (let i = 1; i < numeros.length; i++) {
  if (numeros[i] > maior) {
    maior = numeros[i]; // Se acharmos um número maior, atualizamos a variável
  }
}

console.log(maior); // Saída: 10