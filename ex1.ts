import prompt from 'prompt-sync';
const ler = prompt();

console.log(" === Media ===");

console.log("informe a  nota");
let n1: number  = Number(ler());

console.log("insira a segunda nota");
let n2: number  = Number(ler());

console.log("insira a terceira nota");
let n3: number = Number(ler());

let media = (n1+n2+n3) /3;

console.log(media)

