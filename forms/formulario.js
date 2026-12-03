const form = document.getElementById("form");
const obrigado = document.getElementById("obrigado");

form.addEventListener("submit", e => {
    e.preventDefault();
    console.log(Object.fromEntries(new FormData(form)));
    form.hidden = true;
    obrigado.hidden = false;
    scrollTo(0, 0);
});