// Pregunta 10
var meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
console.log("Mes 5:", meses[4]);
console.log("Mes 11:", meses[10]);

// Pregunta 11

console.log("Ordenados:", mesesOrdenados);

// Pregunta 12
meses.unshift("Inicio");
meses.push("Fin");
console.log("Agregados al inicio y fin:", meses);

// Pregunta 13
meses.shift();
meses.pop();
console.log("Quitados del inicio y fin:", meses);

// Pregunta 14
meses.reverse();
console.log("Invertidos:", meses);

// Pregunta 15
var mesesUnidos = meses.join("-");
console.log("Unidos por guión:", mesesUnidos);

// Pregunta 16

meses.reverse(); 
var mesesRecorte = meses.slice(4, 11);
console.log("De Mayo a Noviembre:", mesesRecorte);