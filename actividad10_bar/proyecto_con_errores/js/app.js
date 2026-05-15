// Archivo con errores intencionales para la actividad "Caza errores".

const nombreBar = "Origen Bar de Autor";

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

function reservarMesa() {
  const reservas = document.getElementById("reservas");
  if (reservas) {
    reservas.scrollIntoView({ behavior: "smooth" });
  }
}

const form = document.getElementById("reservationForm");
const mensaje = document.getElementById("mensajeReserva");

if (form && mensaje) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombreInput = document.getElementById("nombre");
    const telefonoInput = document.getElementById("telefono");
    const personasInput = document.getElementById("personas");
    const fechaInput = document.getElementById("fecha");

    const nombre = nombreInput ? nombreInput.value.trim() : "";
    const telefono = telefonoInput ? telefonoInput.value.trim() : "";
    const personas = personasInput ? Number(personasInput.value) : 0;
    const fecha = fechaInput ? fechaInput.value : "";

    if (nombre.length < 3) {
      mensaje.textContent = "Escribe un nombre válido.";
      return;
    }

    if (!/^3\d{9}$/.test(telefono)) {
      mensaje.textContent = "El teléfono debe iniciar por 3 y tener 10 dígitos.";
      return;
    }

    if (personas < 1 || personas > 8) {
      mensaje.textContent = "Solo aceptamos reservas entre 1 y 8 personas.";
      return;
    }

    if (!fecha) {
      mensaje.textContent = "Selecciona una fecha para la reserva.";
      return;
    }

    mensaje.textContent = `Reserva registrada para ${nombre}. Te contactaremos al ${telefono}.`;
    form.reset();
  });
}
