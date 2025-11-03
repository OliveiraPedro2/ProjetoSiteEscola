// Lista básica de filmes
const movies = [
  { id:1, title:'O Poderoso Chefão', year:1972, rating:8.7, poster:"img/poderosochefao.jpg", genres:['Ação','Drama'] },
   { id:2, title:'O Poderoso Chefão II', year:1974, rating:9.0, poster:'img/poderosochefao2.jpg', genres:['Crime','Drama'] },
  { id:3, title:'O Poderoso Chefão III', year:1990, rating:7.6, poster:'img/poderosochefao3.jpg', genres:['Crime','Drama'] },
  { id:4, title:'Scarface', year:1983, rating:8.3, poster:'img/scarface.jpg', genres:['Crime','Drama'] },
  { id:5, title:'Os Bons Companheiros', year:1990, rating:8.7, poster:'img/goodfellas.jpg', genres:['Crime','Drama'] },
  { id:6, title:'Cassino', year:1995, rating:8.2, poster:'img/casino.jpg', genres:['Crime','Drama'] },
  { id:7, title:'Um Sonho de Liberdade', year:1994, rating:9.3, poster:'img/shawshank.jpg', genres:['Drama'] },
  { id:8, title:'Clube da Luta', year:1999, rating:8.8, poster:'img/fightclub.jpg', genres:['Drama','Suspense'] },
  { id:9, title:'Pulp Fiction', year:1994, rating:8.9, poster:'img/pulpfiction.jpg', genres:['Crime','Drama'] },
  { id:10, title:'Batman: O Cavaleiro das Trevas', year:2008, rating:9.0, poster:'img/darkknight.jpg', genres:['Ação','Crime'] },
  { id:11, title:'Taxi Driver', year:1976, rating:8.2, poster:'img/taxidriver.jpg', genres:['Crime','Drama'] },
  { id:12, title:'O Irlandês', year:2019, rating:7.8, poster:'img/theirishman.jpg', genres:['Crime','Drama'] },

];

// Cria um elemento já com classe
const el = (tag, cls, txt='') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt) e.textContent = txt;
  return e;
};

// Componentes
function moviePoster(movie){
  const wrap = el('div', 'poster');
  const img = document.createElement('img');
  img.alt = movie.title;
  img.loading = 'lazy';

  if(movie.poster){
    img.src = movie.poster;
    img.onerror = () => wrap.classList.add('fallback');
    wrap.appendChild(img);
  } else {
    wrap.classList.add('fallback');
    wrap.textContent = 'Sem capa';
  }
  
  return wrap;
}

function createMovieCard(movie){
  const card = el('article', 'card');
  card.dataset.id = movie.id;

  const content = el('div', 'content');
  const left = el('div', 'info');
  const rating = el('div', `rating ${movie.rating >= 8.5 ? 'high' : movie.rating >= 7 ? 'mid' : 'low'}`, `${movie.rating.toFixed(1)}/10`);

  left.appendChild(el('div', 'meta-title', movie.title));
  left.appendChild(el('div', 'meta-sub', `${movie.year} • ${movie.genres.join('/')}`));

  content.append(left, rating);
  card.append(moviePoster(movie), content);

  card.addEventListener('click', () => alert(`Abrindo: ${movie.title}`));
  return card;
}

function renderMovies(list){
  const grid = document.getElementById('moviesGrid');
  grid.innerHTML = '';

  if (!list.length){
    const msg = el('div','empty','Nenhum resultado encontrado.');
    grid.appendChild(msg);
    return;
  }

  list.forEach(m => grid.appendChild(createMovieCard(m)));
}

function searchMovies(text){
  if (!text) return [...movies];
  const q = text.toLowerCase();

  return movies.filter(m =>
    m.title.toLowerCase().includes(q) ||
    m.year.toString().includes(q) ||
    m.genres.join(' ').toLowerCase().includes(q)
  );
}

// Mini carrossel
function renderCarousel(){
  const track = document.getElementById('carouselTrack');
  track.innerHTML = '';

  movies.slice(0,3).forEach(m=>{
    const item = el('article','carousel-item');
    const meta = el('div','meta');

    const poster = moviePoster(m);
    poster.className = 'poster-mini'; 

    meta.append(
      el('h3','',m.title),
      el('p','',`${m.year} • ${m.genres[0] ?? ''}`)
    );

    item.append(poster, meta);
    track.appendChild(item);
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  renderMovies(movies);
  renderCarousel();

  const input = document.getElementById('searchInput');
  const btn = document.getElementById('searchBtn');

  const doSearch = () => renderMovies(searchMovies(input.value));

  btn.addEventListener('click', doSearch);
  input.addEventListener('keydown', e => e.key === 'Enter' && doSearch());

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(doSearch, 300);
  });
});

// --- Disponibiliza movies para outras páginas ---
window.movies = movies;
