document.addEventListener("DOMContentLoaded", () => {
  // Obtener el ID del anime desde los parámetros de la URL
  const urlParams = new URLSearchParams(window.location.search);
  const animeId = urlParams.get('id'); // Recuperamos el 'id' desde la URL

  if (animeId) {
    // Usamos el ID para hacer la solicitud a la API y obtener los detalles del anime
    const animeUrl = `https://api.jikan.moe/v4/anime/${animeId}`;

    fetch(animeUrl)
      .then(response => response.json())
      .then(data => {
        const anime = data.data;

        const animeCard = document.getElementById("anime-details");
        const animeTitulo = document.getElementById("titulo");

        // Mostrar los detalles del anime
        animeCard.innerHTML = `
          <img src="${anime.images.jpg.image_url}" alt="${anime.title}" />
          <h2>${anime.title}</h2>
          <p><strong>Sinopsis:</strong> ${anime.synopsis}</p>
          <p><strong>Géneros:</strong> ${anime.genres.map(genre => genre.name).join(", ")}</p>
        `;
        animeTitulo.textContent = anime.title;
      })
      .catch(error => {
        console.error("Error al obtener los detalles del anime:", error);
        document.getElementById("anime-details").innerHTML = "<p>No se pudo cargar el anime.</p>";
      });
  } else {
    document.getElementById("anime-details").innerHTML = "<p>No se encontró el anime.</p>";
  }
});