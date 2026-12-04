const player = document.querySelector('#ambiente-mar');
const control = document.querySelector('#ambiente-control');

if (player && control) {
  const label = control.querySelector('.ambiente-label');
  const status = document.querySelector('#ambiente-estado');
  const firstGesture = new AbortController();
  let soundOn = false;
  const update = () => {
    const playing = !player.paused && !player.ended;
    control.setAttribute('aria-pressed', String(playing));
    control.setAttribute('aria-label', playing ? 'Pausar el ambiente marino' : 'Reproducir el ambiente marino');
    label.textContent = soundOn ? 'Sonido on' : 'Activar sonido';
  };

  async function playOnce(reportError = false) {
    if (!player.paused && !player.ended) return;
    if (player.ended) player.currentTime = 0;
    try {
      status.textContent = '';
      await player.play();
    } catch (error) {
      if (reportError && error.name !== 'AbortError') {
        status.textContent = 'No se pudo reproducir el ambiente marino.';
      }
    }
    update();
  }

  function startOnGesture(event) {
    if (control.contains(event.target)) return;
    firstGesture.abort();
    void playOnce();
  }

  control.addEventListener('click', () => {
    firstGesture.abort();
    if (!player.paused && !player.ended) {
      soundOn = false;
      player.pause();
    } else {
      void playOnce(true);
    }
  });

  player.addEventListener('play', () => {
    soundOn = true;
    firstGesture.abort();
    update();
  });
  player.addEventListener('ended', update);
  player.addEventListener('pause', update);
  player.addEventListener('error', () => {
    status.textContent = 'El sonido ambiente no está disponible.';
    update();
  });
  window.addEventListener('pagehide', () => player.pause());
  player.hidden = true;
  control.hidden = false;
  update();
  window.addEventListener('pointerdown', startOnGesture, { signal: firstGesture.signal });
  window.addEventListener('keydown', startOnGesture, { signal: firstGesture.signal });
  void playOnce();
}
