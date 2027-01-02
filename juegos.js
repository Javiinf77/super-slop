'use strict';
// ===== JUEGOS: para añadir uno, una línea aquí y su figura en comun/figuras: <figura>.js y su foto <figura>.webp (ejemplo-portada/hornea*.js y foto.js) =====
// alto: tamaño de la figura respecto al panel · x, y: la mueve (en % del panel) · x0: lo mismo que x cuando no está elegido y el panel es estrecho
// vuelta: segundos que dura el movimiento entero, en cámara lenta · quieta: postura de reposo, de 0 a 1 · cam: sitio, adónde mira, ángulo y color del rebote del suelo; o luz: el archivo de comun/figuras con la luz de ese juego
// ruta: en este ordenador · web: en GitHub Pages, junto a la portada
const JUEGOS = [
  { id: 'spin', nombre: 'Tenis', ruta: 'SuperSlopTenisSpin/index.html', web: '../super-slop-tenis/', color: '#ffe100', alto: 112, x: -1, x0: -6, y: 4, figura: 'tenis', vuelta: 4, quieta: .62, cam: { p: [-.8, .8, 6.3], m: [.75, 1.17, 0], f: 20 } },
  { id: 'padel', nombre: 'Pádel', ruta: 'SuperSlopTenis/index.html', web: '../super-slop-padel/', color: '#1e8fff', alto: 112, x: 0, x0: 20, y: 4, figura: 'padel', vuelta: 4, quieta: .25, cam: { p: [-.8, .8, 6.3], m: [0, 1.15, 0], f: 22, suelo: 0x8fb4e0 } },
  { id: 'street', nombre: 'Street', ruta: 'SuperSlopStreet/partido.html', web: '../super-slop-street/', color: '#1fb24a', alto: 112, x: 0, x0: 0, y: 4, figura: 'street', vuelta: 7, quieta: .2, cam: { p: [.9, .9, 6], m: [0, .93, 0], f: 18.6, luz: 'luz-street' } },
].filter(j => !j.privado || location.protocol === 'file:');
