
import prompt from "prompt-sync";
const ler = prompt();




class boletim {
    notas1: number = 0
    notas2: number = 0
    notas3: number = 0

    calcmedia(){
        return (this.notas1 + this.notas2 + this.notas3) /3;
    }
}

let bo = new boletim()


console.log(" === Media ===");

console.log("informe a  nota");

bo.notas1 = Number(ler());

console.log("insira a segunda nota");
bo.notas2 = Number(ler());

console.log("insira a terceira nota");
bo.notas3 = Number(ler());

let media  = bo.calcmedia()


console.log(media)