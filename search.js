

const button = document.getElementById("searchBtn");
button.addEventListener("click", () => {
    const searchInput = document.getElementById("searchInput");
    const searchTerm = searchInput.value;

    console.log("Término de búsqueda:", searchTerm);

    const Div = document.getElementById("results");
    Div.innerHTML = "";

    const url = `https://api.jikan.moe/v4/anime`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            // Procesar los resultados de búsqueda
            data.data.forEach(anime => {
                if (anime.title.toLowerCase().indexOf(searchTerm.toLowerCase()) !== -1) {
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
                    Div.appendChild(redirectUrl);
                }
            });
        })
        .catch(error => console.error("Error al buscar anime:", error));

});