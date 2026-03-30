import {Distancia } from "./funcao7.ts";

import prompt from 'prompt-sync'
const ler = prompt();


console.log(" Exercicio 7 ")


let calc = new Distancia();
console.log("Qual a  distância " )
calc.metros = Number (ler());

console.log("Pontos: ");
calc.calcular();



