function calcularArea() {
    const base = parseFloat(document.getElementById("base").value);
    const altura = parseFloat(document.getElementById("altura").value);

    const area = base * altura;

    document.getElementById("resultado").textContent =
        "A área do retângulo é: " + area;
}
