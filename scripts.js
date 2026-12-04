const formulario = document.querySelector(".formulario");
const mascara = document.querySelector(".mascara-formulario");

function mostrarform() {
    formulario.style.left = "50%";
    formulario.style.transform = "translate(-50%, -50%)";
    mascara.style.visibility = "visible";
}

function esconderform() {
    formulario.style.left = "-340px";
    formulario.style.transform = "translateY(-50%)";
    mascara.style.visibility = "hidden";
}
