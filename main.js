const $email = document.getElementById("email");
const $senha = document.getElementById("senha");
const $button = document.getElementById("button");

$email.value = localStorage.getItem("email") || "";
$senha.value = localStorage.getItem("senha") || "";

$button.addEventListener("click", () => {

    if (!$email.value || !$senha.value) {
        alert("Preencha todos os campos");
        return;
    }

    localStorage.setItem("email", $email.value);
    localStorage.setItem("senha", $senha.value);

    window.location.href = "tela_de_filmes.html";
});