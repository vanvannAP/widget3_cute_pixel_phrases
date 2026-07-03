// Lista de frases motivacionales en inglés
const quotes = [
  "Believe you can and you're halfway there.",
  "The only way to do great work is to love what you do.",
  "Dream big, work hard, stay focused.",
  "You are braver than you believe, stronger than you seem.",
  "Every day is a second chance.",
  "Small steps lead to big changes.",
  "Be the change you wish to see.",
  "Your only limit is your mind.",
  "Keep going, you're getting there.",
  "Shine bright like the star you are.",
  "Happiness is not by chance, but by choice.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "You are enough just as you are.",
  "Do what you love, love what you do.",
  "Stay positive, work hard, make it happen."
];

const fraseEl = document.getElementById('frase');
const btnNueva = document.getElementById('btnNueva');

// Función para obtener una frase aleatoria (sin repetir la misma seguida)
let ultimaFrase = '';

function obtenerFrase() {
  let nuevaFrase;
  do {
    nuevaFrase = quotes[Math.floor(Math.random() * quotes.length)];
  } while (nuevaFrase === ultimaFrase && quotes.length > 1);
  ultimaFrase = nuevaFrase;
  return nuevaFrase;
}

// Mostrar una frase (con localStorage)
function mostrarFrase() {
  let frase = localStorage.getItem('rainbowQuote');
  if (!frase) {
    frase = obtenerFrase();
  } else {
    // Verificar que la frase guardada existe en la lista (por si se actualiza la lista)
    if (!quotes.includes(frase)) {
      frase = obtenerFrase();
    }
  }
  fraseEl.textContent = frase;
  localStorage.setItem('rainbowQuote', frase);
}

// Cambiar a una nueva frase (aleatoria)
function nuevaFrase() {
  const frase = obtenerFrase();
  fraseEl.textContent = frase;
  localStorage.setItem('rainbowQuote', frase);
}

// Evento del botón
btnNueva.addEventListener('click', nuevaFrase);

// Inicializar
mostrarFrase();