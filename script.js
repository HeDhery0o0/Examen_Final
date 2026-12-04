
let parametros = new URLSearchParams(window.location.search);
let palabra = parametros.get("buscar");

if (document.getElementById("resultado")) {
    document.getElementById("resultado").innerText = palabra;
    document.getElementById("texto").value = palabra;
}
