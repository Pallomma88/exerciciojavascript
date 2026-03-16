const produtos = [
  { nome: "Teclado Mecânico", preco: 250 },
  { nome: "Mouse Gamer", preco: 180 },
  { nome: "Monitor 4K", preco: 2500 },
  { nome: "Headset USB", preco: 320 }
];

// O reduce vai comparar o 'acumulador' com o 'produto' atual
const produtoMaisCaro = produtos.reduce((anterior, atual) => {
  return (atual.preco > anterior.preco) ? atual : anterior;
});

console.log(`O produto mais caro é: ${produtoMaisCaro.nome}`);
// Saída: "O produto mais caro é: Monitor 4K"