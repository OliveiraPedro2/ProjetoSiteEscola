document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('movieSelect');
  const textarea = document.getElementById('reviewText');
  const btn = document.getElementById('submitReview');
  const list = document.getElementById('reviewsList');

  const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');

  // Preenche select com os filmes
  window.movies.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = m.title;
    select.appendChild(opt);
  });

  function renderReviews() {
    list.innerHTML = '';
    if (!reviews.length) {
      list.innerHTML = '<p>Ninguém publicou nada ainda.</p>';
      return;
    }
    reviews.slice().reverse().forEach(r => {
      const card = document.createElement('div');
      card.className = 'review-card';
      card.innerHTML = `
        <div class="movie-name">${r.movie}</div>
        <div class="text">${r.text}</div>
      `;
      list.appendChild(card);
    });
  }

  btn.addEventListener('click', () => {
    const movieId = select.value;
    const text = textarea.value.trim();

    if (!movieId || !text) return alert("Escolha um filme e escreva algo.");

    const movie = window.movies.find(m => m.id == movieId);

    reviews.push({ movie: movie.title, text });
    localStorage.setItem('reviews', JSON.stringify(reviews));

    textarea.value = '';
    select.value = '';
    renderReviews();
  });

  renderReviews();
});
