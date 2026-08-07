
function validarCampos(event) {
    event.preventDefault(); // Impede o envio padrão do formulário

    let nome = document.getElementById("nome").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    if (nome === "" || senha === "") {
        mensagem.textContent = "Por favor, preencha todos os campos.";
        mensagem.style.color = "red";
        return;
    }

    mensagem.textContent = "Concluido com sucesso!"
    mensagem.style.color = "green";
}