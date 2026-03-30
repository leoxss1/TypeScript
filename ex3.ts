import prompt from "prompt-sync";
const ler = prompt();

console.log(" === Media ===");

console.log("informe a  nota");

let notas: Notas ={n1:0, n2: 0, n3:0}

notas.n1 = Number(ler());

console.log("insira a segunda nota");
notas.n2 = Number(ler());

console.log("insira a terceira nota");
notas.n3 = Number(ler());

let media: Number = calcularMedia1(notas);

console.log(media)


// Definindo as funçoes

function calcularMedia1(notas: Notas) :number{
    let media = (notas.n1 + notas.n2 + notas.n3) /3
    return media;
}

type Notas = {
    aluno?: String,
    n1: number,
    n2: number,
    n3: number
}