
var firstw, secondw, thirdw;
firstw = "Hello";
secondw = "World";
thirdw = firstw.length + secondw.length;
console.log(thirdw);


var text;
text = "One of the best";
text.toUpperCase();
console.log(text.toUpperCase());


var text2;
text2 = "Number of the beast";
text2.substring(0,4);
console.log(text2.substring(0,4));


var text3, result;
text3 = "Back in time";
result = text3.substring(9);
console.log(result);

// Pregunta 4
var text4 = "desarrollo web";
var text4Upper = text4.toUpperCase();
console.log(text4Upper);

// Pregunta 5
var text5 = "programacion";
var first5 = text5.substring(0, 5);
console.log(first5);

// Pregunta 6
var text6 = "computadora";
var last3 = text6.substring(text6.length - 3);
console.log(last3);

// Pregunta 7
var text7 = "universidad";
var capitalized = text7.substring(0, 1).toUpperCase() + text7.substring(1).toLowerCase();
console.log(capitalized);

// Pregunta 8
var text8 = "hola mundo";
var spaceIndex = text8.indexOf(" ");
console.log("Posición del espacio:", spaceIndex);

// Pregunta 9
var text9 = "ingenieria informatica";
var space = text9.indexOf(" ");
var word1 = text9.substring(0, space);
var word2 = text9.substring(space + 1);
var result9 = word1.substring(0, 1).toUpperCase() + word1.substring(1).toLowerCase() + " " + 
              word2.substring(0, 1).toUpperCase() + word2.substring(1).toLowerCase();
console.log(result9);