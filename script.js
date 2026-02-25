let pantalla = document.getElementById("pantalla");

function agregar(valor) {
    pantalla.value += valor;
}

function calcular() {
    try {
        pantalla.value = eval(pantalla.value);
    } catch {
        pantalla.value = "Error";
    }
}

function limpiar() {
    pantalla.value = "";
}

document.addEventListener("keydown", function(event) {

    const tecla = event.key;

    if (!isNaN(tecla)) {
        agregar(tecla);
    }

    if (tecla === "+") agregar("+");
    if (tecla === "-") agregar("-");
    if (tecla === "*") agregar("*");
    if (tecla === "/") agregar("/");

    if (tecla === "Enter") calcular();

    if (tecla === "Backspace") limpiar();
    if (tecla === "Escape") limpiar();

});