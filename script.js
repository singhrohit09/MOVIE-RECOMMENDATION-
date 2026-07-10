/**
 * CineGenie AI — script.js
 * Vanilla JavaScript (ES6+) · Bootstrap 5
 * IBM watsonx Orchestrate embedded chat widget mounted in #root
 */

/* ═══════════════════════════════════════════
   1. MOVIE DATABASE
   Verified publicly accessible poster images
   ═══════════════════════════════════════════ */
const MOVIES = [
  {
    id: 1,
    title: "Interstellar",
    genre: "Sci-Fi",
    year: 2014,
    rating: 8.7,
    director: "Christopher Nolan",
    actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    badge: "Epic",
    poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
  },
  {
    id: 2,
    title: "Inception",
    genre: "Sci-Fi",
    year: 2010,
    rating: 8.8,
    director: "Christopher Nolan",
    actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    description: "A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea.",
    badge: "Mind-bending",
    poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg"
  },
  {
    id: 3,
    title: "Oppenheimer",
    genre: "Drama",
    year: 2023,
    rating: 8.9,
    director: "Christopher Nolan",
    actors: "Cillian Murphy, Emily Blunt, Robert Downey Jr.",
    description: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    badge: "Oscar Winner",
    poster: "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_SX300.jpg"
  },
  {
    id: 4,
    title: "The Dark Knight",
    genre: "Action",
    year: 2008,
    rating: 9.0,
    director: "Christopher Nolan",
    actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
    description: "Batman faces the Joker, a criminal mastermind who seeks to plunge Gotham City into anarchy.",
    badge: "Legendary",
    poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg"
  },
  {
    id: 5,
    title: "Avengers: Endgame",
    genre: "Action",
    year: 2019,
    rating: 8.4,
    director: "Anthony & Joe Russo",
    actors: "Robert Downey Jr., Chris Evans, Mark Ruffalo",
    description: "The Avengers assemble once more to reverse Thanos' catastrophic actions and restore the universe.",
    badge: "Blockbuster",
    poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg"
  },
  {
    id: 6,
    title: "Avatar",
    genre: "Sci-Fi",
    year: 2009,
    rating: 7.9,
    director: "James Cameron",
    actors: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
    description: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following orders and protecting an alien civilization.",
    badge: "Epic",
    poster: "https://m.media-amazon.com/images/M/MV5BZDA0OGQxNTItMDZkMC00N2UyLTg3MzMtYTJmNjg3Nzk5MzRiXkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg"
  },
  {
    id: 7,
    title: "Titanic",
    genre: "Romance",
    year: 1997,
    rating: 7.9,
    director: "James Cameron",
    actors: "Leonardo DiCaprio, Kate Winslet, Billy Zane",
    description: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the ill-fated R.M.S. Titanic.",
    badge: "Classic",
    poster: "https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg"
  },
  {
    id: 8,
    title: "Joker",
    genre: "Drama",
    year: 2019,
    rating: 8.4,
    director: "Todd Phillips",
    actors: "Joaquin Phoenix, Robert De Niro, Zazie Beetz",
    description: "A mentally troubled stand-up comedian embarks on a downward spiral that leads to the creation of an iconic criminal.",
    badge: "Award-winning",
    poster: "https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWE0ZDctN2ZiYTk2YmI3NTYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg"
  },
  {
    id: 9,
    title: "Dune",
    genre: "Sci-Fi",
    year: 2021,
    rating: 8.0,
    director: "Denis Villeneuve",
    actors: "Timothée Chalamet, Rebecca Ferguson, Oscar Isaac",
    description: "Paul Atreides, a brilliant and gifted young man born into a great destiny, must travel to the most dangerous planet.",
    badge: "Epic",
    poster: "https://m.media-amazon.com/images/M/MV5BN2FjNmEyNWMtYzM0ZS00NjIyLTg5YzYtYThlMGVjNzE1OGViXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg"
  },
  {
    id: 10,
    title: "Spider-Man: No Way Home",
    genre: "Action",
    year: 2021,
    rating: 8.2,
    director: "Jon Watts",
    actors: "Tom Holland, Zendaya, Benedict Cumberbatch",
    description: "With Spider-Man's identity revealed, Peter asks Doctor Strange for help — which leads to an unexpected multiverse.",
    badge: "Fan Favourite",
    poster: "https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRiOTdjYWFiZWUyXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg"
  },
  {
    id: 11,
    title: "Top Gun: Maverick",
    genre: "Action",
    year: 2022,
    rating: 8.3,
    director: "Joseph Kosinski",
    actors: "Tom Cruise, Miles Teller, Jennifer Connelly",
    description: "After thirty years, Maverick is still pushing the envelope as a top naval aviator while confronting his past.",
    badge: "Thrilling",
    poster: "https://m.media-amazon.com/images/M/MV5BOWQwMzM1NDMtNWE1MS00ZjYzLWEwYjItNzU5NTYzOWY3MGE3XkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg"
  },
  {
    id: 12,
    title: "Harry Potter and the Sorcerer's Stone",
    genre: "Fantasy",
    year: 2001,
    rating: 7.6,
    director: "Chris Columbus",
    actors: "Daniel Radcliffe, Rupert Grint, Emma Watson",
    description: "An orphaned boy discovers he is a wizard and begins his journey at Hogwarts School of Witchcraft and Wizardry.",
    badge: "Iconic",
    poster: "https://m.media-amazon.com/images/M/MV5BNmQ0ODBhMjUtNDRhOC00MGQzLTk5MTAtZDliODg5NmU5MjZhXkEyXkFqcGdeQXVyNDUyOTg3Njg@._V1_SX300.jpg"
  }
];

/* ═══════════════════════════════════════════
   2. GENRE DATA
   ═══════════════════════════════════════════ */
const GENRES = [
  { name: "Action",   icon: "bi-lightning-fill",       bg: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=70" },
  { name: "Sci-Fi",   icon: "bi-stars",                bg: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=70" },
  { name: "Drama",    icon: "bi-masks",                bg: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=70" },
  { name: "Romance",  icon: "bi-heart-fill",           bg: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&q=70" },
  { name: "Fantasy",  icon: "bi-magic",                bg: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=70" },
  { name: "Thriller", icon: "bi-eye-fill",             bg: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=70" },
  { name: "Comedy",   icon: "bi-emoji-laughing-fill",  bg: "https://images.unsplash.com/photo-1543600098-8f8c63e07f4e?w=400&q=70" },
  { name: "Horror",   icon: "bi-moon-fill",            bg: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&q=70" },
];

/* ═══════════════════════════════════════════
   3. STATE
   ═══════════════════════════════════════════ */
let favorites  = JSON.parse(localStorage.getItem('cg_favorites')  || '[]');
let watchlist  = JSON.parse(localStorage.getItem('cg_watchlist')  || '[]');
let currentTheme = localStorage.getItem('cg_theme') || 'dark';

/* ═══════════════════════════════════════════
   4. DOM HELPERS
   ═══════════════════════════════════════════ */
const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ═══════════════════════════════════════════
   5. LOADING SCREEN
   ═══════════════════════════════════════════ */
function initLoadingScreen() {
  const screen = qs('#loadingScreen');
  window.addEventListener('load', () => {
    setTimeout(() => {
      screen.classList.add('fade-out');
      setTimeout(() => screen.remove(), 700);
    }, 1800);
  });
}

/* ═══════════════════════════════════════════
   6. THEME TOGGLE
   ═══════════════════════════════════════════ */
function initTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon();
  qs('#themeToggle').addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('cg_theme', currentTheme);
    updateThemeIcon();
    showToast('Theme switched to ' + currentTheme + ' mode', 'info');
  });
}
function updateThemeIcon() {
  const icon = qs('#themeIcon');
  icon.className = currentTheme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
}

/* ═══════════════════════════════════════════
   7. NAVBAR SCROLL EFFECT
   ═══════════════════════════════════════════ */
function initNavbar() {
  const nav = qs('#mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* Active link tracking */
  const sections = qsa('section[id]');
  const navLinks  = qsa('.nav-pill');
  const observer  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const match = navLinks.find(l => l.getAttribute('href') === '#' + e.target.id);
        if (match) match.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => observer.observe(s));
}

/* ═══════════════════════════════════════════
   8. BACK-TO-TOP
   ═══════════════════════════════════════════ */
function initBackToTop() {
  const btn = qs('#backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ═══════════════════════════════════════════
   9. SCROLL REVEAL
   ═══════════════════════════════════════════ */
function initScrollReveal() {
  const els = qsa('.reveal-up, .reveal-right');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ═══════════════════════════════════════════
   10. HERO PARTICLES
   ═══════════════════════════════════════════ */
function initParticles() {
  const container = qs('#heroParticles');
  const COUNT = 18;
  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 4 + Math.random() * 10;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      bottom:${Math.random()*30}%;
      animation-duration:${8 + Math.random()*14}s;
      animation-delay:${Math.random()*8}s;
      opacity:${0.2 + Math.random()*0.5};
    `;
    container.appendChild(p);
  }
}

/* ═══════════════════════════════════════════
   11. ANIMATED COUNTERS
   ═══════════════════════════════════════════ */
function animateCounter(el) {
  const target  = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const step     = 16;
  const increment = target / (duration / step);
  let current = 0;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = formatNumber(Math.floor(current));
  }, step);
}
function formatNumber(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(0) + 'K';
  return n.toString();
}
function initCounters() {
  const counters = qsa('[data-target]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounter(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

/* ═══════════════════════════════════════════
   12. MOVIE CARD BUILDER
   ═══════════════════════════════════════════ */
function buildMovieCard(movie) {
  const isFav = favorites.includes(movie.id);
  const isWL  = watchlist.includes(movie.id);
  const stars  = '★'.repeat(Math.round(movie.rating / 2)) + '☆'.repeat(5 - Math.round(movie.rating / 2));

  const card = document.createElement('div');
  card.className = 'movie-card';
  card.dataset.id = movie.id;
  card.innerHTML = `
    <div class="movie-poster-wrap">
      <img src="${movie.poster}" alt="${movie.title} poster" loading="lazy" />
      <span class="movie-badge">${movie.badge}</span>
      <button class="movie-fav-btn ${isFav ? 'active' : ''}" title="Add to Favourites" data-id="${movie.id}">
        <i class="bi bi-heart${isFav ? '-fill' : ''}"></i>
      </button>
      <button class="movie-wl-btn ${isWL ? 'active' : ''}" title="Add to Watchlist" data-id="${movie.id}">
        <i class="bi bi-bookmark${isWL ? '-fill' : ''}"></i>
      </button>
      <div class="movie-overlay">
        <div class="movie-overlay-actions">
          <button class="btn-glass quick-view-btn" data-id="${movie.id}">
            <i class="bi bi-eye me-1"></i>Quick View
          </button>
        </div>
      </div>
    </div>
    <div class="movie-info">
      <div class="movie-genre">${movie.genre}</div>
      <div class="movie-title">${movie.title}</div>
      <div class="movie-meta">
        <span class="movie-rating"><i class="bi bi-star-fill"></i> ${movie.rating}</span>
        <span class="movie-year">${movie.year}</span>
      </div>
      <div class="movie-desc">${movie.description}</div>
      <button class="movie-details-btn" data-id="${movie.id}">
        <i class="bi bi-info-circle me-1"></i>View Details
      </button>
    </div>
  `;

  /* Favourite toggle */
  card.querySelector('.movie-fav-btn').addEventListener('click', e => {
    e.stopPropagation();
    toggleFavorite(movie.id);
  });
  /* Watchlist toggle */
  card.querySelector('.movie-wl-btn').addEventListener('click', e => {
    e.stopPropagation();
    toggleWatchlist(movie.id);
  });
  /* Details button */
  card.querySelector('.movie-details-btn').addEventListener('click', () => openMovieModal(movie));
  /* Quick view */
  card.querySelector('.quick-view-btn').addEventListener('click', () => openMovieModal(movie));

  return card;
}

/* ═══════════════════════════════════════════
   13. RENDER SECTIONS
   ═══════════════════════════════════════════ */
function renderMovieGrid(containerId, movies) {
  const grid = qs('#' + containerId);
  if (!grid) return;
  grid.innerHTML = '';
  movies.forEach((m, i) => {
    const card = buildMovieCard(m);
    card.style.animationDelay = (i * 0.07) + 's';
    grid.appendChild(card);
  });
}

function renderTrending()    { renderMovieGrid('trendingGrid',    MOVIES.slice(0, 8)); }
function renderTopRated()    { renderMovieGrid('topRatedGrid',    [...MOVIES].sort((a,b) => b.rating - a.rating).slice(0, 8)); }
function renderRecommended() { renderMovieGrid('recommendedGrid', [...MOVIES].sort(() => 0.5 - Math.random()).slice(0, 6)); }

/* ── Genre Grid ── */
function renderGenres() {
  const grid = qs('#genreGrid');
  GENRES.forEach(g => {
    const card = document.createElement('div');
    card.className = 'genre-card';
    card.innerHTML = `
      <div class="genre-card-bg" style="background-image:url('${g.bg}')"></div>
      <div class="genre-card-overlay">
        <i class="bi ${g.icon} genre-icon"></i>
        <span class="genre-name">${g.name}</span>
      </div>
    `;
    card.addEventListener('click', () => {
      const results = MOVIES.filter(m => m.genre === g.name);
      showSearchResults(results, `Genre: ${g.name}`);
    });
    grid.appendChild(card);
  });
}

/* ── Featured Carousel ── */
function renderCarousel() {
  const inner    = qs('#carouselInner');
  const featured = MOVIES.slice(0, 3);
  featured.forEach((m, i) => {
    const item = document.createElement('div');
    item.className = 'carousel-item' + (i === 0 ? ' active' : '');
    item.innerHTML = `
      <div class="carousel-item-custom">
        <img src="${m.poster}" alt="${m.title}" style="object-position:top center;" />
        <div class="carousel-caption-custom">
          <span class="section-badge mb-2"><i class="bi bi-star-fill"></i> ${m.rating} / 10</span>
          <h3 class="gradient-text">${m.title}</h3>
          <p>${m.description}</p>
          <button class="btn btn-primary-glow mt-2" onclick="openMovieModalById(${m.id})">
            <i class="bi bi-play-fill me-1"></i>View Details
          </button>
        </div>
      </div>
    `;
    inner.appendChild(item);
  });
}

/* ═══════════════════════════════════════════
   14. FAVORITES & WATCHLIST
   ═══════════════════════════════════════════ */
function toggleFavorite(id) {
  const idx = favorites.indexOf(id);
  if (idx === -1) {
    favorites.push(id);
    showToast('Added to Favourites ❤️', 'success');
  } else {
    favorites.splice(idx, 1);
    showToast('Removed from Favourites', 'info');
  }
  localStorage.setItem('cg_favorites', JSON.stringify(favorites));
  refreshAllCards();
  renderFavorites();
}

function toggleWatchlist(id) {
  const idx = watchlist.indexOf(id);
  if (idx === -1) {
    watchlist.push(id);
    showToast('Added to Watchlist 🔖', 'success');
  } else {
    watchlist.splice(idx, 1);
    showToast('Removed from Watchlist', 'info');
  }
  localStorage.setItem('cg_watchlist', JSON.stringify(watchlist));
  refreshAllCards();
  renderWatchlist();
}

function renderFavorites() {
  const grid  = qs('#favoritesGrid');
  const empty = qs('#favoritesEmpty');
  const movies = MOVIES.filter(m => favorites.includes(m.id));
  if (movies.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('d-none');
  } else {
    empty.classList.add('d-none');
    renderMovieGrid('favoritesGrid', movies);
  }
}

function renderWatchlist() {
  const grid  = qs('#watchlistGrid');
  const empty = qs('#watchlistEmpty');
  const movies = MOVIES.filter(m => watchlist.includes(m.id));
  if (movies.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('d-none');
  } else {
    empty.classList.add('d-none');
    renderMovieGrid('watchlistGrid', movies);
  }
}

/* Sync heart/bookmark icons across all rendered cards after state change */
function refreshAllCards() {
  qsa('.movie-card').forEach(card => {
    const id  = parseInt(card.dataset.id, 10);
    const favBtn = card.querySelector('.movie-fav-btn');
    const wlBtn  = card.querySelector('.movie-wl-btn');
    if (favBtn) {
      const active = favorites.includes(id);
      favBtn.classList.toggle('active', active);
      favBtn.querySelector('i').className = 'bi bi-heart' + (active ? '-fill' : '');
    }
    if (wlBtn) {
      const active = watchlist.includes(id);
      wlBtn.classList.toggle('active', active);
      wlBtn.querySelector('i').className = 'bi bi-bookmark' + (active ? '-fill' : '');
    }
  });
}

/* ═══════════════════════════════════════════
   15. MOVIE DETAIL MODAL
   ═══════════════════════════════════════════ */
function openMovieModal(movie) {
  qs('#modalTitle').textContent = movie.title;
  qs('#modalBody').innerHTML = `
    <div class="modal-detail-grid">
      <img src="${movie.poster}" alt="${movie.title}" />
      <div class="modal-detail-info">
        <span class="section-badge mb-2">${movie.genre} · ${movie.year}</span>
        <div class="movie-rating mt-2 mb-3">
          <i class="bi bi-star-fill"></i> ${movie.rating} <small class="text-muted ms-2">/ 10 IMDb</small>
        </div>
        <h6>Synopsis</h6>
        <p>${movie.description}</p>
        <h6>Director</h6>
        <p>${movie.director}</p>
        <h6>Cast</h6>
        <p>${movie.actors}</p>
        <div class="d-flex gap-2 mt-4 flex-wrap">
          <button class="btn btn-primary-glow" onclick="toggleFavorite(${movie.id})">
            <i class="bi bi-heart${favorites.includes(movie.id) ? '-fill' : ''} me-1"></i>
            ${favorites.includes(movie.id) ? 'Unfavourite' : 'Favourite'}
          </button>
          <button class="btn btn-glass-outline" onclick="toggleWatchlist(${movie.id})">
            <i class="bi bi-bookmark${watchlist.includes(movie.id) ? '-fill' : ''} me-1"></i>
            ${watchlist.includes(movie.id) ? 'Remove from Watchlist' : 'Add to Watchlist'}
          </button>
        </div>
      </div>
    </div>
  `;
  new bootstrap.Modal(qs('#movieModal')).show();
}

/* Global helper used from carousel inline onclick */
window.openMovieModalById = (id) => {
  const movie = MOVIES.find(m => m.id === id);
  if (movie) openMovieModal(movie);
};

/* ═══════════════════════════════════════════
   16. SEARCH
   ═══════════════════════════════════════════ */
function searchMovies(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return MOVIES.filter(m =>
    m.title.toLowerCase().includes(q)    ||
    m.genre.toLowerCase().includes(q)    ||
    m.director.toLowerCase().includes(q) ||
    m.actors.toLowerCase().includes(q)
  );
}

function showSearchResults(results, label) {
  const section  = qs('#searchResultsSection');
  const grid     = qs('#searchResultsGrid');
  const labelEl  = qs('#searchResultsLabel');

  /* Hide all regular sections */
  qsa('section:not(#searchResultsSection)').forEach(s => s.style.display = 'none');
  section.classList.remove('d-none');
  labelEl.textContent = results.length
    ? `Found ${results.length} movie${results.length > 1 ? 's' : ''} for "${label}"`
    : `No results found for "${label}"`;

  grid.innerHTML = '';
  if (results.length === 0) {
    grid.innerHTML = `<p class="text-muted">Try a different search term or browse genres above.</p>`;
  } else {
    results.forEach(m => grid.appendChild(buildMovieCard(m)));
  }
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function clearSearch() {
  qs('#searchResultsSection').classList.add('d-none');
  qsa('section:not(#searchResultsSection)').forEach(s => s.style.display = '');
  qs('#heroSearchInput').value = '';
  qs('#heroSearchDropdown').classList.add('d-none');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initSearch() {
  const input    = qs('#heroSearchInput');
  const dropdown = qs('#heroSearchDropdown');
  const searchBtn= qs('#heroSearchBtn');

  /* Live dropdown */
  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (q.length < 2) { dropdown.classList.add('d-none'); return; }
    const results = searchMovies(q);
    if (results.length === 0) { dropdown.classList.add('d-none'); return; }
    dropdown.innerHTML = results.slice(0, 5).map(m => `
      <div class="search-drop-item" data-id="${m.id}">
        <img src="${m.poster}" alt="${m.title}" loading="lazy" />
        <div class="search-drop-info">
          <div class="drop-title">${m.title}</div>
          <div class="drop-sub">${m.genre} · ${m.year} · ★ ${m.rating}</div>
        </div>
      </div>
    `).join('');
    dropdown.classList.remove('d-none');
    dropdown.querySelectorAll('.search-drop-item').forEach(item => {
      item.addEventListener('click', () => {
        const movie = MOVIES.find(m => m.id === parseInt(item.dataset.id));
        dropdown.classList.add('d-none');
        if (movie) openMovieModal(movie);
      });
    });
  });

  /* Search button click */
  searchBtn.addEventListener('click', () => {
    const q = input.value.trim();
    if (!q) { showToast('Please enter a search term', 'warning'); return; }
    dropdown.classList.add('d-none');
    showSearchResults(searchMovies(q), q);
  });

  /* Enter key */
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') searchBtn.click();
  });

  /* Clear search button */
  qs('#clearSearchBtn').addEventListener('click', clearSearch);

  /* Close dropdown on outside click */
  document.addEventListener('click', e => {
    if (!qs('.hero-search-wrap').contains(e.target)) {
      dropdown.classList.add('d-none');
    }
  });
}

/* ═══════════════════════════════════════════
   17. TOAST NOTIFICATIONS
   ═══════════════════════════════════════════ */
function showToast(message, type = 'info') {
  const container = qs('#toastContainer');
  const icons = { success:'check-circle-fill', info:'info-circle-fill', warning:'exclamation-triangle-fill', error:'x-circle-fill' };
  const colors = { success:'#22c55e', info:'#6366f1', warning:'#f59e0b', error:'#ef4444' };

  const id    = 'toast_' + Date.now();
  const toast = document.createElement('div');
  toast.id    = id;
  toast.className = 'toast toast-custom show align-items-center';
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body d-flex align-items-center gap-2">
        <i class="bi bi-${icons[type]}" style="color:${colors[type]};font-size:1rem;"></i>
        <span>${message}</span>
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 3200);
}

/* ═══════════════════════════════════════════
   18. IBM watsonx Orchestrate
       Widget is loaded & configured in index.html.
       This function wires the decorative prompt chips
       that sit above the #root mount — no AI logic.
   ═══════════════════════════════════════════ */
function initWatsonxChat() {
  /* Prompt chips — clicking copies the suggestion text
     into the watsonx widget's input if it is available,
     otherwise scrolls the chat panel into view.       */
  qsa('.prompt-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      /* Attempt to forward the prompt into the widget's
         visible text input (works when widget is loaded) */
      const widgetInput = qs('#root input[type="text"], #root textarea');
      if (widgetInput) {
        widgetInput.value = chip.dataset.prompt || chip.textContent.trim();
        widgetInput.dispatchEvent(new Event('input', { bubbles: true }));
        widgetInput.focus();
      }
      /* Visual feedback on the chip itself */
      chip.classList.add('chip-active');
      setTimeout(() => chip.classList.remove('chip-active'), 900);
      /* Scroll the chat panel into view */
      qs('#aiChat').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('💬 Prompt sent to CineGenie AI', 'info');
    });
  });
}

/* ═══════════════════════════════════════════
   19. SMOOTH SCROLL for hash links
   ═══════════════════════════════════════════ */
function initSmoothScroll() {
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = qs(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: offset, behavior: 'smooth' });
    /* Close mobile nav if open */
    const nav = qs('#navMenu');
    if (nav.classList.contains('show')) {
      bootstrap.Collapse.getInstance(nav)?.hide();
    }
  });
}

/* ═══════════════════════════════════════════
   20. INIT
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initTheme();
  initNavbar();
  initBackToTop();
  initParticles();
  initCounters();
  initSearch();
  initSmoothScroll();

  /* Render all sections */
  renderCarousel();
  renderTrending();
  renderTopRated();
  renderGenres();
  renderRecommended();
  renderFavorites();
  renderWatchlist();

  /* IBM watsonx Orchestrate mount */
  initWatsonxChat();

  /* Kick off scroll reveal after a short delay so elements are painted */
  setTimeout(initScrollReveal, 200);

  /* Welcome toast */
  setTimeout(() => showToast('Welcome to CineGenie AI 🎬 — powered by IBM watsonx Orchestrate', 'success'), 2400);
});
