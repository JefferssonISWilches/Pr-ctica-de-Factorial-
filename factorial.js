
function factorial(n) {
    if (n < 0) {
        console.log("No existe el factorial de un numero negativo");
        return;
    }

    let resultado = 1;

    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }

    return resultado;
}

// Pruebas
console.log("Factorial de 4: " + factorial(4));
console.log("Factorial de 5: " + factorial(5));
console.log("Factorial de 7: " + factorial(7));
