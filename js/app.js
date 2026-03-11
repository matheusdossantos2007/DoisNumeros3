let numero1 = Number(prompt("Digite o primeiro número:"));
let numero2 = Number(prompt("Digite o segundo número:"));

if (numero1 > numero2) {
    document.writeln("O primeiro número é maior.");
} else if (numero2 > numero1) {
    document.writeln("O segundo número é maior.");
} else {
    document.writeln("Os dois números são iguais.");
}