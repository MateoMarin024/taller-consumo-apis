const URL_BASE = "https://pokeapi.co/api/v2/pokemon/";

const formulario = document.getElementById("formulario");
const inputPokemon = document.getElementById("inputPokemon");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // Convertimos a minúsculas porque la API es sensible a mayúsculas/minúsculas
  const pokemon = inputPokemon.value.trim().toLowerCase();

  if (pokemon !== "") {
    buscarPokemon(pokemon);
  }
});

// Función asíncrona para buscar el pokémon
async function buscarPokemon(pokemon) {
  resultado.innerHTML = "<p>Buscando...</p>";

  try {
    const respuesta = await fetch(URL_BASE + pokemon);

    if (!respuesta.ok) {
      throw new Error("Pokémon no encontrado. Revisa el nombre o número.");
    }

    const datos = await respuesta.json();

    mostrarPokemon(datos);

  } catch (error) {
    resultado.innerHTML = `<p class="mensaje-error">❌ ${error.message}</p>`;
  }
}

function mostrarPokemon(datos) {
  // Imagen oficial del pokémon
  const imagen = datos.sprites.other["official-artwork"].front_default;

  const tipos = datos.types
    .map(t => `<span class="tipo">${t.type.name}</span>`)
    .join("");

  const habilidades = datos.abilities
    .map(h => h.ability.name)
    .join(", ");

  // Poderes del pokémon
  const estadisticas = datos.stats
    .map(stat => `<p>${stat.stat.name}: <strong>${stat.base_stat}</strong></p>`)
    .join("");

  resultado.innerHTML = `
    <div class="tarjeta-pokemon">
      <p class="numero-pokemon">N.º ${datos.id}</p>
      <img src="${imagen}" alt="${datos.name}">
      <h2>${datos.name}</h2>

      <div class="tipos">${tipos}</div>

      <div class="stats">
        ${estadisticas}
      </div>

      <div class="habilidades">
        <strong>Habilidades:</strong> <span>${habilidades}</span><br>
        <strong>Peso:</strong> ${datos.weight / 10} kg |
        <strong>Altura:</strong> ${datos.height / 10} m
      </div>
    </div>
  `;
}
