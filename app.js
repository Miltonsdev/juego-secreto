//document.querySelecto() => selecciona del html el o la etiqueta
//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Juego del número secreto'; // innerHTML es para agregar un STRING;

//let parrafo = document.querySelector('p');
//parrafo.innerHTML = 'Indica un número del 1 al 10';

/*para hacer el llamado del numero secreto se tiene que generar fuera de la function
una nueva variable llamando a la function asignarNumeroSecreto();*/
let numeroSecreto = 0;
//console.log(numeroSecreto);
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

//Uso de function para los botones y luego definir en el HTML onclick()
function verificarIntento() {
  let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);// Se pone al final .value para traer el valor
  //console.log(intentos);
  if (numeroUsuario === numeroSecreto) {
    asignarTextoElemento('p', `¡Acertaste el número en ${intentos} ${intentos == 1 ? 'vez' : 'veces'} ! `);
    document.querySelector('#reiniciar').removeAttribute('disabled'); // este codigo hace para remover el disabled
  }
  else {
    if (numeroUsuario > numeroSecreto) {
      asignarTextoElemento('p', 'El número secreto es menor');
    } else {
      asignarTextoElemento('p', 'El número secreto es mayor');
    }
    intentos++;//cada intento que no sea adivinado o correcto, sumara.
    limpiarCaja(); //hace el llamado de dicha function
  }
  return;
}

//vamos a limpiar la caja donde pide numero
function limpiarCaja() {
  document.querySelector('#valorUsuario').value = ''; //esto hace borrar la caja de numero y este vacio el input
}
//Haremos de otra manera para agregar el titulo y parrafo con function
function asignarTextoElemento(elemento, texto) { // se asigna variables elemento y texto
  let elementoHTML = document.querySelector(elemento);//elemento es para una etiqueta de HTML
  elementoHTML.innerHTML = texto;//El texto que desea escribir
  return;
}
//function de numero secreto aleatorio
function asignarNumeroSecreto() {
  let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1; //esto va retornar una vez llamado fuera de la function
  console.log(numeroGenerado);
  console.log(listaNumerosSorteados);
  //vamos a crear una condicional si cumple la lista en tener el numero maximo
  if (listaNumerosSorteados.length == numeroMaximo) {
    asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles!');

  }
  else {
    //aplicar la condicion
    if (listaNumerosSorteados.includes(numeroGenerado)) {
      return asignarNumeroSecreto();
    }
    else {
      listaNumerosSorteados.push(numeroGenerado);
      return numeroGenerado;
    }
  }
}
//creamos una fucntion para encapsular los mensajes creados de una function
function condicionalInciales() {
  asignarTextoElemento('h1', 'Juego del número secreto');
  asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
  numeroSecreto = asignarNumeroSecreto();
  intentos = 1;
}

//function para reiniciar el juego con el boton nuevo juego
function reiniciarJuego() {
  // limpiar datos
  limpiarCaja();
  // Indicar el intervalo de numeros
  // Generar numero aleatorio
  // Inicializar el número intentos
  condicionalInciales();
  // Deshabilitar el boton de nuevo juego
  document.querySelector('#reiniciar').setAttribute('disabled', true);
}
condicionalInciales();




//practicas propuestas

/*function hallarValor(numero) {
  let valor = numero > 0 ? 'Positivo' :
    numero < 0 ? 'Negativo' : 'Cero';
  console.log(valor);
}
hallarValor('0');*/
//crear function
//1. mostrar por console
/*function mensajeConsole() {
  console.log('¡Hola, mundooo!');
}
mensajeConsole();
//2. pedir nombre y mostrar el nombre con un mensaje
function mensajeNombre(nombre) {
  console.log(`¡Hola ${nombre}!`);
}
mensajeNombre('Fernando');
mensajeNombre('Thiago');
//3. pedir numero y luego duplicar numero
function numeroDuplicado(numero) {
  let duplicado = numero * 2;
  console.log(`El número ${numero} se duplica a ${duplicado}`);
}
numeroDuplicado(2);
numeroDuplicado(6);
//4. pedir 3 numeros para sacar su promedio
function promedioNumero(p1, p2, p3) {
  let result = (p1 + p2 + p3) / 3;
  console.log(`El promedio es ${result}`);
}
promedioNumero(10, 10, 10);
promedioNumero(5, 5, 5);
//5. pedir 2 numeros y hallar el mayor
function mayorNumero(n1, n2) {
  let maximo = n1 > n2 ? n1 : n2;
  console.log(`El número mayor es ${maximo}`);
}
mayorNumero(12, 4);
mayorNumero(4, 22);
//6. multplicar el mismo numero
function multiplicarNumero(num) {
  let result = num * num;
  console.log(`${num} * ${num} es ${result}`);
}
multiplicarNumero(7);
multiplicarNumero(9);*/

//hacer una function de calculador de 5 notas y si la nota es mayor o igual a 5 es aprobado, sino es desaprobado
/*function calcularPromedio(n1, n2, n3, n4) {
  return (n1 + n2 + n3 + n4) / 4;
}
let promedio = calcularPromedio(7, 6, 3, 5);
console.log(`El promedio es ${promedio}`)

function verificarAprobacion(promedio) {
  return promedio >= 5 ? 'Aprobado' : 'Desaprobado';
}
let verificarNota = verificarAprobacion(promedio);
console.log(`El alumno esta ${verificarNota}`);*/

//practica un numero debe tener el doble y triple
// function calcularDobleTriple(num) {
//   let n1 = num * 2;
//   let n2 = num * 3;
//   console.log(`El doble de ${num} es ${n1}, y el triple de ${num} es ${n2}`);
// }
// calcularDobleTriple(5);

//sorteo de libros
let numeroLimite = 10;
let listaDeLibros = [];
function sorteoLibro() {
  let numeroSorteado = Math.floor(Math.random() * numeroLimite) + 1;
  console.log(numeroSorteado);
  console.log(listaDeLibros);
  if (!listaDeLibros.includes(numeroSorteado)) {
    listaDeLibros.push(numeroSorteado);
    sorteoLibro();
  }
  else {
  }
}
sorteoLibro();