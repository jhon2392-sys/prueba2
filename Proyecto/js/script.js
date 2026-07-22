
function registrar() {
    let nombres = document.getElementById("nombres").value.trim();
    let apellidos = document.getElementById("apellidos").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let resultadoElement = document.getElementById("resultado");

    // Validamos al menos los campos principales
    if (nombres === "" || apellidos === "" || correo === "") {
        resultadoElement.textContent = "¡Por favor, completa los campos principales! ⚠️";
        resultadoElement.style.color = "#ffcccc";
        return;
    }

    // Animación sencilla al mostrar el resultado
    resultadoElement.style.opacity = 0;
    setTimeout(() => {
        resultadoElement.textContent = "¡Registro exitoso, " + nombres + "! 🎉";
        resultadoElement.style.color = "#ffffff";
        resultadoElement.style.transition = "opacity 0.5s";
        resultadoElement.style.opacity = 1;
    }, 100);
}

