
import prompt from "prompt-sync";
const ler = prompt();

console.log(" === Media ===");

console.log("informe a  nota");

let notas: Notas ={n1:0, n2: 0, n3:0}

let n1 = Number(ler());

console.log("insira a segunda nota");
let n2 = Number(ler());

console.log("insira a terceira nota");
let n3 = Number(ler());

let media: Number = calcularMedia(n1,n2,n3);

console.log(media)


type Notas = {
    aluno?: String,
    n1: number,
    n2: number,
    n3: number
}

function calcularMedia(n1:number, n2:number, n3:number) :number{
    let media = (n1+n2+n3) /3
    return media;
}

function calcularMedia1(notas: Notas) :number{
    let media = (notas.n1 + notas.n2 + notas.n3) /3
    return media;
}