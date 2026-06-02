// Pregunta 23
function suma(a, b) {
    return a + b;
}
var resultadoSuma = suma(5, 10);
console.log("Resultado de suma:", resultadoSuma);

// Pregunta 24
function sumaConValidacion(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number' || isNaN(a) || isNaN(b)) {
        alert("Error: Uno de los parámetros no es un número");
        return NaN;
    }
    return a + b;
}

// Pregunta 25
function validateInteger(num) {
    return Number.isInteger(num); 
}

// Pregunta 26
function sumaValidandoEnteros(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number' || isNaN(a) || isNaN(b)) {
        alert("Error: Uno de los parámetros no es un número");
        return NaN;
    }
    if (!validateInteger(a)) {
        alert("El primer parámetro tiene decimales, será redondeado.");
        a = Math.round(a);
    }
    if (!validateInteger(b)) {
        alert("El segundo parámetro tiene decimales, será redondeado.");
        b = Math.round(b);
    }
    return a + b;
}

// Pregunta 27
function validateAndRound(num) {
    if (!validateInteger(num)) {
        alert("El número " + num + " no es entero. Se redondeará.");
        return Math.round(num);
    }
    return num;
}

function sumaFinal(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number' || isNaN(a) || isNaN(b)) {
        alert("Error: Uno de los parámetros no es un número");
        return NaN;
    }
    a = validateAndRound(a);
    b = validateAndRound(b);
    return a + b;
}

// Prueba final
console.log("Prueba funcion final:", sumaFinal(5.4, 10.8));