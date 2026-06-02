// Pregunta 19
var palabras = ["html", "css", "javascript", "react", "node"];
for (var i = 0; i < palabras.length; i++) {
    alert(palabras[i]);
}

// Pregunta 20
for (var i = 0; i < palabras.length; i++) {
    var palabraModificada = palabras[i].substring(0, 1).toUpperCase() + palabras[i].substring(1).toLowerCase();
    alert(palabraModificada);
}

// Pregunta 21
var sentence = "";
for (var i = 0; i < palabras.length; i++) {
    sentence += palabras[i] + " ";
}
alert(sentence);

// Pregunta 22
var arrayNumeros = [];
for (var i = 0; i < 10; i++) {
    arrayNumeros.push(i);
}
console.log("Array del 0 al 9:", arrayNumeros);