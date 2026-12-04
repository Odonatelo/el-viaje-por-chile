const narrations = Array.from(document.querySelectorAll('audio'));
for (const narration of narrations) {
  narration.addEventListener('play', () => {
    for (const other of narrations) {
      if (other !== narration) other.pause();
    }
  });
}
