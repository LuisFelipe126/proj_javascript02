function calcularIdade() {
    const nascimento = parseInt(document.getElementById("nascimento").value);
    const atual = parseInt(document.getElementById("atual").value);

    const idade = atual - nascimento;

    document.getElementById("resultado").textContent =
        "Você tem ou fará " + idade + " anos neste ano.";
}
