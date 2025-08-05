function exibirMensagem(){
    console.log('Olá, Mundo!')
}

let nome = 'João';

function exibirNome(nome){
    console.log(`Olá, ${nome}!`)
}

let numero = 5;

function exibirDobroNumero(numero){
    console.log(numero * 2)
}

exibirMensagem();
exibirNome(nome);
exibirDobroNumero(numero);

function exibirMediaTresnumeros(num1, num2, num3){
    let media = (num1 + num2 + num3) / 3;
    console.log(`A média dos números ${num1}, ${num2} e ${num3} é ${media}.`)
}

exibirMediaTresnumeros(1, 5, 3);

function exibirMaiornumero(numero1, numero2){
    if(numero1 > numero2){
        console.log(numero1)
    } else {
        console.log(numero2)
    }
}

exibirMaiornumero(1, 2);

function multiplicacaoPeloMesmoNumero(numeroParaMultiplicar){
    let resultado = numeroParaMultiplicar * numeroParaMultiplicar;
    console.log(resultado)
}

multiplicacaoPeloMesmoNumero(2);