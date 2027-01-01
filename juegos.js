'use strict';
// ===== JUEGOS: para añadir uno, una línea aquí y su portada en comun/portadas/<id>.webp (comun/herramientas/portadas.js) =====
// alto: tamaño de la figura respecto al panel · x, y: la mueve (en % del panel) · x0: lo mismo que x cuando no está elegido y el panel es estrecho
// ruta: en este ordenador · web: en GitHub Pages, junto a la portada
const JUEGOS = [
  { id: 'spin', nombre: 'Tenis', ruta: 'SuperSlopTenisSpin/index.html', web: '../super-slop-tenis-spin/', color: '#e07b39', alto: 112, x: -5, x0: 4, y: 10 },
  { id: 'padel', nombre: 'Pádel', ruta: 'SuperSlopTenis/index.html', web: '../super-slop-tenis/', color: '#c3de35', alto: 118, x: 0, x0: -26, y: 12 },
  { id: 'street', nombre: 'Street', ruta: 'SuperSlopStreet/partido.html', web: '../super-slop-street/', color: '#cfcabd', alto: 116, x: 0, x0: 0, y: 12 },
].filter(j => !j.privado || location.protocol === 'file:');
