const installHelp = document.querySelector('#install-help');
const standalone = matchMedia('(display-mode: standalone)');
function updateInstallHelp() {
  installHelp.hidden = standalone.matches || navigator.standalone === true;
}
standalone.addEventListener('change', updateInstallHelp);
updateInstallHelp();

if ('serviceWorker' in navigator) {
  const status = document.querySelector('#offline-status');
  const update = document.querySelector('#update');
  const previous = navigator.serviceWorker.controller;

  // Offer a refresh without interrupting a recipe in progress.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (previous) update.hidden = false;
  });
  update.querySelector('button').onclick = () => location.reload();

  navigator.serviceWorker.register('./sw.js', {updateViaCache: 'none'})
    .then(() => navigator.serviceWorker.ready)
    .then(() => { status.textContent = 'Recipes available offline'; })
    .catch(error => {
      console.warn('Could not start offline support', error);
      status.textContent = 'Offline storage unavailable';
    });
}
