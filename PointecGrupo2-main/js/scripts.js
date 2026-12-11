/*if (a > b) {
    alert('el primer numero es mayor que el segundo');
    }else if (a === b) {
    alert('los numeros son iguales');
}else {
    alert('el segundo numero es mayor que el primero');
}*/


    const pantalla = document.getElementById("pantalla");
    let expresion = "";
    let terminado = false;

    function mostrar() {
        pantalla.value = expresion || "0";
    }

    function agregar(valor) {
        if (terminado) {
            expresion = "";
            terminado = false;
        }

        if (/[+\-*/]/.test(valor) &&
            /[+\-*/]$/.test(expresion)) {
            expresion = expresion.slice(0, -1);
        }

        expresion += valor;
        mostrar();
    }

    function limpiar() {
        expresion = "";
        terminado = false;
        mostrar();
    }

    function borrar() {
        expresion = expresion.slice(0, -1);
        terminado = false;
        mostrar();
    }

    function porcentaje() {
        const numero = expresion.match(/(\d+\.?\d*)$/);

        if (numero) {
            const valor = Number(numero[0]) / 100;
            expresion = expresion.slice(0, -numero[0].length)
                + valor;
            mostrar();
        }
    }

    function cambiarSigno() {
        const numero = expresion.match(/(\d+\.?\d*)$/);

        if (numero) {
            const valor = -Number(numero[0]);
            expresion = expresion.slice(0, -numero[0].length)
                + "(" + valor + ")";
            mostrar();
        }
    }

    function calcular() {
        try {
            if (!expresion ||
                !/^[0-9+\-*/.()\s]+$/.test(expresion)) {
                throw new Error();
            }

            const resultado = Function(
                '"use strict"; return (' + expresion + ')'
            )();

            if (!Number.isFinite(resultado)) {
                throw new Error();
            }

            expresion = String(
                Number(resultado.toPrecision(12))
            );

            terminado = true;
            mostrar();

        } catch (error) {
            pantalla.value = "Error";
            expresion = "";
            terminado = true;
        }
    }
