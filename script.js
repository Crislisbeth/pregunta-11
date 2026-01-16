const btn = document.getElementById("btn");
const status = document.getElementById("status");

/* Micro-interacción 1: Feedback al hacer clic */
btn.addEventListener("click", () => {
    // 1. Evitar clics repetidos deshabilitando el botón
    btn.disabled = true;

    // 2. Feedback visual (clase activa)
    btn.classList.add("active");

    // 3. Feedback de texto
    const textoOriginal = btn.textContent;
    btn.textContent = "Cargando datos..."; // Opcional: cambiar texto del botón también
    status.textContent = "Procesando solicitud..."; // Feedback externo

    // Simular operación asíncrona (ej. petición al servidor)
    setTimeout(() => {
        btn.classList.remove("active");
        btn.disabled = false; // Reactivar botón
        btn.textContent = textoOriginal; // Restaurar texto
        status.textContent = "¡Datos actualizados correctamente!";
    }, 2000); // 2 segundos para que se note el efecto
});

/* Rendimiento: IntersectionObserver */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

document.querySelectorAll(".card").forEach(card => {
    observer.observe(card);
});

/* Rendimiento: debounce en scroll */
let timer;
window.addEventListener("scroll", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
        console.log("scroll procesado sin sobrecargar");
    }, 200);
});

