const numero = 7;

const resultado = {
    0: "Par",
    1: "Ímpar"
};

const classificacao = resultado[numero % 2];

console.log(`O número ${numero} é: ${classificacao}`);
    