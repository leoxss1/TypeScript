
export class Bondinho{

    numeroA : number = 0;
    numeroM: number = 0;

    quantidade(){
        let soma = this.numeroA + this.numeroM;
       
        if(soma <= 50){
            console.log("S");
        }else{
            console.log("N");
        }
    }
}