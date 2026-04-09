

const url = `https://api.jikan.moe/v4/anime`;

fetch(url)
  .then(response => response.json())
  .then(data => {
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    data.data.forEach(anime => {
      const redirectUrl = document.createElement("a");
      redirectUrl.href = "./detalles.html?id=" + anime.mal_id;

      const card = document.createElement("div");
      card.className = "anime-card";

      redirectUrl.appendChild(card);

      card.innerHTML = `
              <img src="${anime.images.jpg.image_url}" alt="${anime.title}" />
              <h3 id="titulo_anime">${anime.title}</h3>
              <p>${anime.synopsis ? anime.synopsis.substring(0, 150) + "..." : "Sin sinopsis disponible"}</p>
            `;
      resultsDiv.appendChild(redirectUrl);
    });
  })
  .catch(error => console.error("Error al buscar anime:", error));