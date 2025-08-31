fetch('noticias.json')
  .then(response => response.json())
  .then(data => {
    const contenedor = document.getElementById('contenedor-noticias');

    if (!data.noticias || data.noticias.length === 0) {
      contenedor.innerHTML = "<p>No hay noticias disponibles.</p>";
      return;
    }

    data.noticias.forEach(noticia => {
      const card = document.createElement('article');
      card.classList.add('card');

      card.innerHTML = `
        <img src="${noticia.imagen}" alt="${noticia.titulo}">
        <div class="contenido">
          <h3>${noticia.titulo}</h3>
          <p>${noticia.descripcion}</p>
        </div>
      `;

      contenedor.appendChild(card);
    });
  })
  .catch(error => console.error("Error cargando noticias:", error));
