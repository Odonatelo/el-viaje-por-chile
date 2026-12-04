const status = document.querySelector('#player-status');
let active;
let utterance;
for (const button of document.querySelectorAll('[data-listen]')) {
  button.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) {
      status.textContent = 'Audio playback is unavailable in this browser. The transcript is below each play button.';
      return;
    }
    const wasPlaying = active === button;
    if (active) active.textContent = 'Play narration';
    active = undefined;
    utterance = undefined;
    window.speechSynthesis.cancel();
    if (wasPlaying) {
      status.textContent = 'Narration stopped.';
      return;
    }
    const speech = new SpeechSynthesisUtterance(button.parentElement.querySelector('.story').textContent);
    speech.lang = 'en';
    speech.voice = window.speechSynthesis.getVoices().find((voice) => /^en\b/i.test(voice.lang)) ?? null;
    speech.rate = 0.93;
    active = button;
    utterance = speech;
    button.textContent = 'Stop narration';
    status.textContent = 'Playing narration.';
    speech.onend = () => finish('Narration finished.');
    speech.onerror = () => finish('Audio playback failed. Read the transcript below the play button.');
    function finish(message) {
      if (utterance !== speech) return;
      button.textContent = 'Play narration';
      status.textContent = message;
      utterance = undefined;
      active = undefined;
    }
    window.speechSynthesis.speak(speech);
  });
}
