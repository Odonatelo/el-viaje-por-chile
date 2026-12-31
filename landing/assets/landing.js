const official = 'https://www.interpretaciondelpatrimonio.cl';
const featuredId = 'tour-los-muermos-paraiso-perdido';
const categories = {
  history: 'Historia y cultura', food: 'Gastronomía', nature: 'Naturaleza',
  museum: 'Museos', walking: 'Caminatas', secrets: 'Historias locales'
};
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const cards = document.querySelector('#cards');
const results = document.querySelector('#results');
const more = document.querySelector('#more');
const fold = (value) => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
let catalog = globalThis.catalogoPatrimonio ?? [];
let maximum = 6;

function createCard(tour) {
  const card = document.createElement('article');
  card.className = 'card';
  const cover = document.createElement('div');
  cover.className = 'card-photo';
  const image = document.createElement('img');
  image.alt = '';
  image.loading = 'lazy';
  const fallback = tour.category === 'food' || tour.id === featuredId
    ? '/landing/assets/congrio.webp' : '/landing/assets/oficios.webp';
  image.src = fallback;
  if (tour.id !== featuredId && typeof tour.coverImage === 'string' && /^(https:\/\/|\/(?!\/))/.test(tour.coverImage)) {
    image.addEventListener('error', () => { image.src = fallback; }, { once: true });
    image.src = new URL(tour.coverImage, official).href;
  }
  cover.append(image);

  const content = document.createElement('div');
  content.className = 'card-content';
  const meta = document.createElement('p');
  meta.className = 'card-meta';
  const theme = categories[tour.category] ?? 'Patrimonio';
  meta.textContent = [theme, tour.city].filter(Boolean).join(' · ');
  const title = document.createElement('h3');
  title.textContent = tour.title;
  const credit = document.createElement('p');
  credit.className = 'card-author';
  credit.textContent = [tour.author, tour.stops ? tour.stops + ' paradas' : ''].filter(Boolean).join(' · ');
  const link = document.createElement('a');
  link.className = 'card-link';
  link.href = '/tour/' + encodeURIComponent(tour.id);
  link.textContent = 'Abrir audioguía';
  link.setAttribute('aria-label', 'Abrir audioguía: ' + tour.title);
  content.append(meta, title, credit, link);
  card.append(cover, content);
  return card;
}

function render() {
  const words = fold(search.value).trim().split(/\s+/).filter(Boolean);
  const matching = catalog.filter((tour) => {
    const searchable = fold([tour.title, tour.city, tour.author, categories[tour.category]].join(' '));
    return (!category.value || tour.category === category.value) && words.every((word) => searchable.includes(word));
  });
  const ordered = matching.toSorted((a, b) => Number(b.id === featuredId) - Number(a.id === featuredId));
  results.textContent = matching.length === 0 ? 'No hay audioguías que coincidan con la búsqueda.'
    : matching.length === 1 ? '1 audioguía' : matching.length + ' audioguías';
  cards.replaceChildren(...ordered.slice(0, maximum).map(createCard));
  more.hidden = ordered.length <= maximum;
}

function refreshCategories() {
  const selection = category.value;
  const themes = [...new Set(catalog.map((tour) => tour.category))]
    .filter((key) => Object.hasOwn(categories, key))
    .sort((a, b) => categories[a].localeCompare(categories[b], 'es'));
  category.replaceChildren(new Option('Todos los temas', ''), ...themes.map((key) => new Option(categories[key], key)));
  category.value = themes.includes(selection) ? selection : '';
}

function resetResults() {
  maximum = 6;
  render();
}

// El buscador permanece compatible con las variantes del catálogo; la portada usa películas.
if (search && category && cards && results && more) {
  search.addEventListener('input', resetResults);
  category.addEventListener('change', resetResults);
  more.addEventListener('click', () => {
    const firstNew = cards.children.length;
    maximum = Infinity;
    render();
    cards.children[firstNew]?.querySelector('a').focus();
  });
  refreshCategories();
  render();
}


const incoming = new URLSearchParams(location.search);
if (incoming.has('tourId') || incoming.has('stopId')) {
  location.replace('/tours' + location.search + location.hash);
}
