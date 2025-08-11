/*1. Crea una función que calcule el índice de masa corporal(IMC) de una persona a
partir de su altura en metros y peso en kilogramos, que se recibirán como parámetros.*/
function masaCorporal(altura, peso) {
  return parseFloat((peso) / altura ** 2);
}
let imc = masaCorporal(1.75, 70);
console.log(`El imc es ${imc.toFixed(2)}`);// el .toFixed(2) devuelve solo 2 decimales
//2. Crea una función que calcule el valor del factorial de un número pasado como parámetro.
function valorFactorial(num) {
  if (num == 0 || num == 1)
    console.log(num);


  for (let i = num - 1; i >= 1; i--) {
    num = num * i;
    console.log(num);
  }
  return num;
}
valorFactorial(4);

/*3. Crea una función que convierta un valor en dólares, pasado como parámetro, y devuelva el valor
 equivalente en reales(moneda brasileña, si deseas puedes hacerlo con el valor del dólar en tu país).
 Para esto, considera la cotización del dólar igual a R$4, 80.*/
function ValorDolares(valor) {
  let convertir = parseInt(valor);
  convertir = valor * 3.59;
  console.log(`${valor} dolar equivale a S/${convertir.toFixed(2)} soles`);
}
ValorDolares(10);
/*4. Crea una función que muestre en pantalla el área y el perímetro de una sala rectangular, utilizando la altura y
la anchura que se proporcionarán como parámetros.*/
function perimetroRectangular(base, altura) {
  let area = base * altura;
  let perimetro = 2 * (base * altura);
  console.log('El área es: ' + area);
  console.log('El perimetro es: ' + perimetro);
  return;
}
perimetroRectangular(5, 3);

/*5. Crea una función que muestre en pantalla el área y el perímetro de una sala circular, utilizando su radio
que se proporcionará como parámetro.Considera Pi = 3, 14.*/
function perimetroCircular(radio) {
  let areaCircular = (radio ** 2) * Math.PI;
  let perimetroCir = 2 * Math.PI * radio;
  console.log('El area circular es: ' + areaCircular.toFixed(2));
  console.log('El perimetro circular es: ' + perimetroCir.toFixed(2));
}
perimetroCircular(5);
//6. Crea una función que muestre en pantalla la tabla de multiplicar de un número dado como parámetro.
function tablaMultiplicar(numero) {
  for (i = 0; i <= 12; i++) {
    let number = numero * i
    console.log(numero + '*' + i + '= ' + number);
  }
}
tablaMultiplicar(9);