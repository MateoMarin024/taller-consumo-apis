const API_KEY = "gDaa2ChlQrT5szhgXBsNvdSAoqe9EWaJQbXZC8Vxo04qbIDvghHkbD1v";
const URL_API = "https://api.pexels.com/v1/curated?per_page=12";
const galeria = document.getElementById("galeria");

// Función asíncrona para traer las fotos
async function obtenerFotos() {
  try {
    // Hacer la petición a la API en PEXELS
    const respuesta = await fetch(URL_API, {
      headers: {
        Authorization: API_KEY
      }
    });

    if (!respuesta.ok) {
      throw new Error("No se pudo conectar con Pexels. Revisa tu API Key.");
    }

    // Convertir respuesta a JSON
    const datos = await respuesta.json();
    const fotos = datos.photos; // Pexels devuelve las fotos dentro de "photos"
    galeria.innerHTML = "";
    fotos.forEach(foto => {
      const carta = document.createElement("div");
      carta.classList.add("carta-foto");

      carta.innerHTML = `
        <img src="${foto.src.medium}" alt="${foto.alt || 'Foto de ' + foto.photographer}">
        <div class="info-foto">
          <h3>${foto.alt ? foto.alt : "Sin descripción"}</h3>
          <span>📸 ${foto.photographer}</span>
        </div>
      `;

      galeria.appendChild(carta);
    });

  } catch (error) {
    galeria.innerHTML = `<p> Error al cargar las fotos: ${error.message}</p>`;
    console.error("Error al obtener las fotos:", error);
  }
}
obtenerFotos();
