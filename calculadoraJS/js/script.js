function calcularMedia() {
    const n1 = parseFloat(document.getElementById("nota1").value);
    const n2 = parseFloat(document.getElementById("nota2").value);
    const n3 = parseFloat(document.getElementById("nota3").value);

    const media = (n1 + n2 + n3) / 3;

    document.getElementById("resultado").textContent =
        "A média final é: " + media;
}
