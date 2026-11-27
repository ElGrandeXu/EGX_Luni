const dialog = document.querySelector('#player');
const video = document.querySelector('#video');
const title = document.querySelector('#player-title');
const errorMessage = document.querySelector('#player-error');
let trigger;
document.querySelectorAll('[data-video]').forEach(button => button.addEventListener('click', () => {
  trigger = button;
  errorMessage.hidden = true;
  title.textContent = button.dataset.title;
  video.src = button.dataset.video;
  dialog.showModal();
  video.load();
  video.play().catch(() => {});
}));
video.addEventListener('error', () => { if (video.hasAttribute('src')) errorMessage.hidden = false; });
document.querySelector('#close-player').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); trigger?.focus(); });
