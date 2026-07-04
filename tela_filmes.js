const $icon = document.getElementById("icon");
const $button = document.getElementById("buttonIcon");
const $caixaPai = document.getElementById("caixa-pai");
const $carrosselFilmes = document.getElementByClassName("carrosselFilmes");

let dark = false;
let grade = false;

/* DARK MODE */
$button.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");
    dark = !dark;

    $icon.src = dark
        ? "assets/lua.svg"
        : "assets/sol.svg";
});

/* LISTA / GRADE */
$viewButton.addEventListener("click", () => {

    document.body.classList.toggle("grade");
    grade = !grade;

    $viewIcon.src = grade
        ? "assets/grade.svg"
        : "assets/lista.svg";
});