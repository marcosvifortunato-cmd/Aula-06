const par_impar    = require('../Aula 03/par_impar.js');
const readlinesync = require('readline-sync');

let arrayPar            = [];
let arrayImpar          = [];
let verificadorReadLine = false;
let numero              = "";

for (let i=0; i<10; i++) {

    verificadorReadLine = false;

    while(verificadorReadLine == false) {
        numero = readlinesync.question("Por favor insira um numero inteiro: ");

        if (isNaN(numero)) {
            console.log("Nao e numero inteiro.\n");
        } else {
            numero = Number(numero);
                if (Number.isInteger(numero)) {
                    verificadorReadLine = true;
                } else {
                    console.log("O numero precisa ser inteiro");
                }
        }

    }

    let resultadoParImpar = par_impar.verificaParOuImpar(numero);

    if (resultadoParImpar == "Par") {
        arrayPar.push(numero);
    } else if(resultadoParImpar == "Impar") {
        arrayImpar.push(numero);
    }

}

console.table(arrayPar);
console.table(arrayImpar);



