// /gato: deja la marca para que la chica TV de la página principal lo note, intenta cargar un video "gato.mp4"
// (si existe, reemplaza al dibujo) y de vez en cuando la imagen falla y los ojos se ponen rojos un instante.
(function () {
  'use strict';
  try { localStorage.setItem('lyo_gato', '1'); } catch (e) {}

  var marco = document.querySelector('.marco');
  var dibujo = document.getElementById('dibujo');
  var reducir = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // video opcional: basta con subir gato.mp4 a esta carpeta
  var v = document.createElement('video');
  v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
  v.setAttribute('aria-label', 'Video de un gato');
  v.addEventListener('loadeddata', function () {
    dibujo.remove();
    marco.insertBefore(v, marco.firstChild);
    v.play().catch(function () {});
  });
  v.src = 'gato.mp4';

  if (reducir) return;
  function falla() {
    marco.classList.add('falla');
    if (dibujo && Math.random() < 0.35) dibujo.classList.add('rojo');
    setTimeout(function () {
      marco.classList.remove('falla');
      if (dibujo) dibujo.classList.remove('rojo');
    }, 90 + Math.random() * 160);
    setTimeout(falla, 4000 + Math.random() * 7000);
  }
  setTimeout(falla, 3000);
})();
