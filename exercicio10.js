function calcularMedia(nota1, nota2, nota3) {
  const soma = nota1 + nota2 + nota3;
  const media = soma / 3;
  
  return media.toFixed(2); // Retorna com 2 casas decimais
}

console.log(calcularMedia(7.5, 8.0, 9.5)); // Saída: "8.33"