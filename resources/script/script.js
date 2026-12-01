const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    let mensagem = document.getElementById("mensagem");

    if (nome === "" || email === "" || senha === "") {
        mensagem.innerHTML = "O envio não pode ser em branco.";
        mensagem.style.color = "red";
    }

    else if (!email.includes("@") || !email.includes(".")) {
        mensagem.innerHTML = "O email é inválido.";
        mensagem.style.color = "red";
    }

    else if (senha.length > 8) {
        mensagem.innerHTML = "Senha muito extensa.";
        mensagem.style.color = "red";
    }

    else {
        mensagem.innerHTML = "Cadastro realizado com sucesso!";
        mensagem.style.color = "green";
    }

});
