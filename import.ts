
import {Bondinho} from "./export.ts";

import prompt from 'prompt-sync'
const ler = prompt();

console.log(" Exercicio 9 ")


let calc = new Bondinho();
console.log("Qual a  quantidade de alunos? " )
calc.numeroA = Number (ler());
console.log("Qual a quantidade de professores? ")
calc.numeroM = Number (ler());

console.log();
calc.quantidade();




