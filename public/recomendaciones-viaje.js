'use strict';
(function () {
  const profiles = globalThis.arquetiposViaje || [];
  const categories = {history:'Historia y cultura',food:'Gastronomía',nature:'Naturaleza',museum:'Museos',walking:'Caminatas',secrets:'Historias locales'};
  const catalog = Array.isArray(globalThis.catalogoPatrimonio) ? globalThis.catalogoPatrimonio : [];
  const extras = [{id:'villa-ohiggins',title:'Villa O’Higgins',category:'history',city:'Aysén · Carretera Austral',coverImage:'/audioguias/villa-ohiggins/paisaje-16.jpg',stops:10,url:'/audioguias/villa-ohiggins/'}];
  const all = new Map([...catalog, ...extras].map(tour => [tour.id,tour]));
  const params = new URLSearchParams(location.search);
  const chosen = profiles.find(p => p.code === (params.get('arq') || '').toUpperCase());
  const byId = id => document.getElementById(id);
  const create = (tag, className, value) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (value !== undefined) el.textContent = value;
    return el;
  };
  const imageFor = (tour) => {
    const fallback = tour.category === 'food' || tour.id === 'tour-los-muermos-paraiso-perdido' ? '/landing/assets/congrio.webp' : '/landing/assets/oficios.webp';
    if (tour.id === 'tour-los-muermos-paraiso-perdido') return fallback;
    if (tour.id === 'tour-puerto-montt-bizarro') return '/images/puerto-montt-bizarro-juego.jpg';
    if (typeof tour.coverImage === 'string' && (/^https:\/\//.test(tour.coverImage) || /^\/(?!\/)/.test(tour.coverImage))) return tour.coverImage;
    return fallback;
  };
  function card(tour, reason) {
    const article = create('article','recommend-card');
    const image = create('img');
    image.alt = '';
    image.loading = 'lazy';
    image.src = imageFor(tour);
    image.addEventListener('error', () => { image.src = '/landing/assets/oficios.webp'; }, {once:true});
    const content = create('div','recommend-body');
    const meta = create('p','recommend-meta',[categories[tour.category] || 'Patrimonio',tour.city,tour.stops ? tour.stops+' paradas' : ''].filter(Boolean).join(' · '));
    const title = create('h3',null,tour.title);
    const text = create('p','recommend-reason',reason);
    const link = create('a','recommend-link',tour.id === 'tour-puerto-montt-bizarro' ? 'Explorar audioguía y juego →' : 'Escuchar audioguía →');
    link.href = tour.url || '/tour/'+encodeURIComponent(tour.id);
    link.setAttribute('aria-label', (tour.id === 'tour-puerto-montt-bizarro' ? 'Explorar audioguía y juego: ' : 'Escuchar audioguía: ')+tour.title);
    content.append(meta,title,text,link);
    article.append(image,content);
    return article;
  }
  const pillContainer = byId('other-films');
  profiles.forEach(profile => {
    const link = create('a',null,profile.title);
    link.href = '/sistema_arquetipos_experiencias.html?arq='+encodeURIComponent(profile.code);
    if (chosen?.code === profile.code) link.setAttribute('aria-current','page');
    pillContainer.append(link);
  });
  if (!chosen) {
    byId('recommend-subtitle').textContent = 'Selecciona una de las seis historias para ver las experiencias recomendadas.';
    const p = create('p','recommend-empty','Puedes elegir una historia en la sección de estilos de viaje.');
    byId('recommend-cards').append(p);
    const link = create('a','journey-button','Elegir mi estilo de viaje');
    link.href = '/cual-es-tu-estilo-de-viaje.html';
    byId('recommend-cards').append(link);
    return;
  }
  document.title = chosen.title+' · Experiencias para tu estilo de viaje';
  byId('profile-style').textContent = chosen.style;
  byId('profile-title').textContent = chosen.title;
  byId('profile-name').textContent = chosen.profile;
  byId('profile-description').textContent = chosen.description;
  byId('profile-image').src = chosen.image;
  byId('profile-image').alt = 'Portada original inspirada en '+chosen.title;
  byId('profile-poster').hidden = false;
  if (chosen.primaryAction) {
    byId('profile-action').href = chosen.primaryAction.href;
    byId('profile-action').textContent = chosen.primaryAction.label;
  }
  byId('profile-action').hidden = false;
  const matches = chosen.routes.map(([id,reason])=>({tour:all.get(id),reason})).filter(x=>x.tour);
  byId('recommend-subtitle').textContent = matches.length ? matches.length+' audioguías elegidas por su afinidad con tus motivaciones de viaje.' : 'El catálogo no está disponible en este momento. Puedes entrar al catálogo completo.';
  byId('recommend-cards').replaceChildren(...matches.map(({tour,reason})=>card(tour,reason)));
  if (!matches.length) byId('recommend-cards').append(create('p','recommend-empty','No hay recomendaciones disponibles. Revisa el catálogo oficial.'));
})();
