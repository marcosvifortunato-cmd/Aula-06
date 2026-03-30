let produtos = new Array();

//console.log(produtos);

produtos = ["Sabão", "Amaciante", "Limpa musgo"];

//console.log(produtos);
//console.table(produtos);

/**
 *     | Sabão       |
 *     | Amaciante   |
 *     | Limpa musgo |
 */

let produtos_info = [];

//console.log(produtos_info);

produtos_info = ["Mouse","Teclado","Monitor", "Nobreak"];

//console.log(produtos_info);

//console.table(produtos_info);

/**
 *     | Mouse       |
 *     | Teclado     |
 *     | Monitor     |
 *     | Nobreak     |
 */

//console.log(produtos[2]);
//console.log(produtos_info[0]);

//console.log(produtos.length);
//console.log(produtos_info.length);

let string_qualquer = '123';

produtos_info.push("Placa de video");

//console.log(Array.isArray(produtos));
//console.log(Array.isArray(string_qualquer));

//console.table(produtos_info);

let produtos_multi = [
    ["amaciante","detergente","sabão"],
    ["mouse","teclado","nobreak"],
    ["violão","piano","pandeiro"]
];

console.table(produtos_multi[0][2]);