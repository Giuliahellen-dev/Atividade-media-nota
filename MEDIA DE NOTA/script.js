function calcularMedia() {

    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);

    let resultado = document.getElementById("resultado");

    // Validação
    if (isNaN(nota1) || isNaN(nota2)) {
        resultado.innerHTML = "Digite as duas notas corretamente.";
        return;
    }

    if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
        resultado.innerHTML = "As notas devem ser entre 0 e 10.";
        return;
    }

    let media = (nota1 + nota2) / 2;
    let situacao = "";

    if (media >= 0 && media <= 4.5) {
        situacao = "Aluno Reprovado";
    }
    else if (media >= 5 && media <= 6.5) {
        situacao = "Aluno em Recuperação";
    }
    else if (media >= 7 && media <= 10) {
        situacao = "Aluno Aprovado";
    }

    resultado.innerHTML =
        "Média: " + media.toFixed(2) + "<br>" +
        "Situação: " + situacao;
}