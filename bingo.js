const readline = require("readline");
 
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
 
const TOTAL_NUMEROS = 75;
let numerosSorteados = [];
 
function menu() {
console.log("\n===== BINGO COMUNITÁRIO =====");
console.log("1 - Sortear número");
console.log("2 - Consultar número sorteado ")
console.log("3 - Exibir números sorteados");
console.log("4 - Encerrar");
 
rl.question("Digite uma opção: ", function (opcao) {
    if (opcao == 1) {
    if (numerosSorteados.length == TOTAL_NUMEROS) {
        console.log("Todos os números já foram sorteados!");
        menu();
        return;
    }
 
    let numeroSorteado;
    let repetido = true;
 
    while (repetido) {
        numeroSorteado = Math.floor(Math.random() * TOTAL_NUMEROS)+  1;
 
        repetido = false;
 
        let i = 0;
 
        while (i < numerosSorteados.length) {
        if (numerosSorteados[i] == numeroSorteado) {
            repetido = true;
        }
 
        i++;
        }
    }
    numerosSorteados[numerosSorteados.length] = numeroSorteado;
 
    console.log("Número sorteado: " + numeroSorteado);
    console.log("Total sorteados: " + numerosSorteados.length);
    console.log(
        "Números disponíveis: " + (TOTAL_NUMEROS - numerosSorteados.length),
    );
    menu();
    } else if (opcao == 2) {
        rl.question("Digite o número que deseja consultar: ", function(opcaoO) {
 
        let encontrado = false;
 
        for (let i = 0; i < numerosSorteados.length; i++) {
            if (numerosSorteados[i] == Number(opcaoO)) {
                encontrado = true;
            }
        }
 
        if (encontrado) {
            console.log("O número", opcaoO, "já foi sorteado.");
        } else {
            console.log("O número", opcaoO, "não foi sorteado.");
        }
 
        menu();
    });
 
} else if (opcao == 3) {
    if (numerosSorteados.length == 0) {
        console.log("Nenhum número foi sorteado.");
    } else {
        console.log("\nNúmeros sorteados:");
 
        let i = 0;
 
        while (i < numerosSorteados.length) {
        console.log(numerosSorteados[i]);
        i++;
        }
    }
 
    menu();
        } else if (opcao == 4) {
        console.log("Jogo encerrado!");
        rl.close();
        }   else {
            console.log("Opção inválida!");
            menu();
        }
 
    })};
 
menu()