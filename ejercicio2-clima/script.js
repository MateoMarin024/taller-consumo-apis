const API_KEY = "981e45627e04b621def6b139ad752f74";

const formulario = document.getElementById("formulario");
const inputCiudad = document.getElementById("inputCiudad");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const ciudad = inputCiudad.value.trim();

  if (ciudad !== "") {
    obtenerClima(ciudad);
  }
});

// Función asíncrona que consulta la API del clima
async function obtenerClima(ciudad) {
  resultado.innerHTML = "<p>Buscando...</p>";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`;

  try {
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error("Ciudad no encontrada. Verifica el nombre e intenta de nuevo.");
    }

    const datos = await respuesta.json();

    mostrarClima(datos);

  } catch (error) {
    resultado.innerHTML = `<p class="mensaje-error"> ${error.message}</p>`;
  }
}

function mostrarClima(datos) {
  const nombreCiudad = datos.name;
  const pais = datos.sys.country;
  const temperatura = Math.round(datos.main.temp);
  const sensacion = Math.round(datos.main.feels_like);
  const descripcion = datos.weather[0].description;
  const icono = datos.weather[0].icon;
  const humedad = datos.main.humidity;
  const viento = datos.wind.speed;

  resultado.innerHTML = `
    <div class="tarjeta-clima">
      <h2>${nombreCiudad}, ${pais}</h2>
      <img src="https://openweathermap.org/img/wn/${icono}@2x.png" alt="${descripcion}">
      <p class="temperatura">${temperatura}°C</p>
      <p class="descripcion">${descripcion}</p>
      <p>Sensación térmica: ${sensacion}°C</p>
      <div class="detalles">
        <span> Humedad: ${humedad}%</span>
        <span> Viento: ${viento} m/s</span>
      </div>
    </div>
  `;
}
