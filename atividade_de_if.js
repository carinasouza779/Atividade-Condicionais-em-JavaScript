
//1- Verifique se um número é positivo ou negativo
let numero = 10;
if ( numero == 10){
    console.log ("positivo")
}else {
    console.log("negativo")
}

//2- Maior de idade
let idade = 18;
if (idade >= 18){
    console.log("Você é maior de idade");
} else{
    console.log("Você é menor de idade")
}

//3-Número par ou ímpar
let number = 10
if ( number% 2 == 0){
    console.log ("Par")
}else {
    console.log("Ímpar")
}

//4- Situação do aluno
let nota = 9;

if (nota >= 6) {
    console.log("Aprovado!!")
} else{
    console.log("Reprovado!!")
}

//5-Pode votar?
let idadePessoa = 16;
if (idadePessoa >= 16){
    console.log("Você pode votar");
} else{
    console.log("Você não pode votar")
}

//6- Senha correta
let senha = 123;
if (senha == 1234){
    console.log ("acesso")
}else {
    console.log("Senha incorreta")
}

//7- Temperatura do dia
let temperatura = 25;
if (idade >= 25){
    console.log("Está quente");
} else{
    console.log("Está frio")
}

//8- Altura para brinquedo
let alturaMínima = 1.30;
if (alturaMínima >= 1.30){
    console.log("Você tem altura");
} else{
    console.log("altura insuficiente")
}


//9-Número positivo, negativo ou zero
let num = 10;
if (num >=0){
    console.log("Positivo");
}
else if (num ==0){
     console.log ("Zero")
}
else{
    console.log("Negativo")
}

//10- Classificação de nota
let notas = 10;
if (notas >= 6){
  if (notas ==0){
    console.log("Regular")
  }

  else if (notas == 7 || notas == 8){
    console.log("Bom")
  }

  else if (nota == 9){
    console.log ("Excelente")
  }
  else {
    console.log ("Negativo")
  }
}

//11- Pode dirigir?
let idaade = 20;
let temCNH = true;

if(idade >= 18 && temCNH) {
    console.log("Pode dirigir")
} else{
    console.log("Não pode dirigir")
}

//12- Desconto na compra
let compra = 2000;
if ( compra == 100){
    console.log ("Ganhou desconto")
}else {
    console.log("Sem desconto")
}

//13- Login do sistema
let senhaSecreta = 123;
let usuario = "Admin"
if (senhaSecreta == 1234 && usuario == "admin"){
    console.log ("acesso")
}else {
    console.log("Senha incorreta")
}

//14- Classificação de filme
let filme =  18 ;
if (filme >= 16){
    console.log("Você pode assitir o filme: jogos vorazes");
} else{
    console.log( "Você não pode assitir o filme: jogos vorazes ")
}

//15- Semáforo
let cor = "Amarelo";
if (cor === "Verde"){
    console.log("pode passar")
}
else if (cor === "Amarelo"){
    console.log("pode passar")
}
else {
    console.log("Pare")
}