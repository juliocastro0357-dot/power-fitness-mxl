document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  const form = document.getElementById("gym-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value.trim();
      const objetivo = document.getElementById("objetivo").value;
      const horario = document.getElementById("horario").value;
      const notas = document.getElementById("notas").value.trim();

      const msg = [
        "Hola, me gustaría información para entrenar en *POWER FITNESS MXL* (Condesa, Mexicali).",
        `• *Nombre:* ${nombre}`,
        `• *Objetivo:* ${objetivo}`,
        `• *Horario preferido:* ${horario}`,
        notas ? `• *Comentarios:* ${notas}` : ""
      ].filter(Boolean).join("\n");

      window.open(`https://wa.me/526861526988?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }
});
