function mostrar(texto) {
  document.write(texto + "<br>");
}

let numero = parseInt(prompt("Digite um número de 1 a 12:"));
let mes;

switch (numero) {
  case 1: mes = "Janeiro"; break;
  case 2: mes = "Fevereiro"; break;
  case 3: mes = "Março"; break;
  case 4: mes = "Abril"; break;
  case 5: mes = "Maio"; break;
  case 6: mes = "Junho"; break;
  case 7: mes = "Julho"; break;
  case 8: mes = "Agosto"; break;
  case 9: mes = "Setembro"; break;
  case 10: mes = "Outubro"; break;
  case 11: mes = "Novembro"; break;
  case 12: mes = "Dezembro"; break;
  default: mes = "Número inválido!";
}

mostrar("1️⃣ O mês é: " + mes);
mostrar("<hr>");


try {
  let resultado = numeroNaoDeclarado + 10; 
} catch (erro) {
  mostrar("2️⃣ Ocorreu um erro: variável não declarada!");
}

mostrar("<hr>");

mostrar("3️⃣ Números de 1 a 10:");
let i = 1;
while (i <= 10) {
  mostrar(i);
  i++;
}

mostrar("<hr>");

mostrar("4️⃣ Tabuada do 7:");
for (let i = 1; i <= 10; i++) {
  mostrar('7 x ${i} = ${7 * i}');
}

mostrar("<hr>");

let carro = {
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2022
};

mostrar("5️⃣ Propriedades do carro:");
for (let chave in carro) {
  mostrar('${chave}: ${carro[chave]}');
}

mostrar("<hr>");

let nomes = ["Ana", "Bruno", "Carlos", "Diana"];
mostrar("6️⃣ Lista de nomes:");
for (let nome of nomes) {
  mostrar(nome);
}