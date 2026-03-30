
export class Distancia{

    num1: number = 1;
    num2: number = 2;
    num3: number = 3;
    metros: number = 0;


    calcular(){
        
        
        if(this.metros >= 0 && this.metros <= 800 ){
           console.log(this.num1);
        }
        else if(this.metros > 800 && this.metros <= 1400 ){
           console.log(this.num2);

        }
        if(this.metros > 1400 && this.metros <= 2000 ){
            console.log(this.num3);

        }
    }
}