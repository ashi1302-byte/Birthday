const bgMusic = document.getElementById('bgMusic');
const visualizer = document.getElementById('visualizer');
let isPlaying = false;

// Password Verification Logic
function checkPassword() {
  const pass = document.getElementById('passInput').value.trim().toLowerCase();
  if (pass === '2026' || pass === 'birthday' || pass === 'bestie') {
    document.getElementById('lock-screen').classList.add('hidden');
    bgMusic.play().then(() => { 
      isPlaying = true; 
      visualizer.classList.add('active');
    }).catch(e => console.log("Autoplay prevented"));
    createConfetti();
  } else {
    alert("Wrong password! Hint: Try 'birthday' or '2026' 😉");
  }
}

// Toggle Music
function toggleMusic() {
  if (isPlaying) {
    bgMusic.pause(); 
    document.getElementById('musicBtn').innerText = '🔇';
    visualizer.classList.remove('active');
  } else {
    bgMusic.play(); 
    document.getElementById('musicBtn').innerText = '🎵';
    visualizer.classList.add('active');
  }
  isPlaying = !isPlaying;
}

// Theme Switcher
function toggleTheme() {
  document.body.classList.toggle('gold-theme');
}

/* --- SLIDESHOW LOGIC --- */
let slideIndex = 0;
let autoSlideTimer;

function showSlides(index) {
  const slides = document.getElementsByClassName("slide");
  const dots = document.getElementsByClassName("dot");
  
  if (index >= slides.length) slideIndex = 0;
  if (index < 0) slideIndex = slides.length - 1;
  
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  slides[slideIndex].style.display = "block";
  if (dots[slideIndex]) dots[slideIndex].className += " active";
}

function moveSlide(n) {
  clearInterval(autoSlideTimer);
  slideIndex += n;
  showSlides(slideIndex);
  startAutoSlide();
}

function currentSlide(n) {
  clearInterval(autoSlideTimer);
  slideIndex = n;
  showSlides(slideIndex);
  startAutoSlide();
}

function startAutoSlide() {
  autoSlideTimer = setInterval(() => {
    slideIndex++;
    showSlides(slideIndex);
  }, 4000);
}

showSlides(slideIndex);
startAutoSlide();

/* --- COUNTDOWN TIMER (FIXED FOR AUGUST 6) --- */
function getNextAugust6th() {
  const now = new Date();
  let targetYear = now.getFullYear();
  let aug6 = new Date(`August 6, ${targetYear} 00:00:00`);
  
  if (now.getTime() > aug6.getTime()) {
    aug6 = new Date(`August 6, ${targetYear + 1} 00:00:00`);
  }
  return aug6.getTime();
}

const targetDate = getNextAugust6th();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff > 0) {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
  }
}
setInterval(updateCountdown, 1000);
updateCountdown();

/* --- QUICK SURPRISE GENERATOR --- */
const cuteQuotes = [
  "\"You bring light and laughter wherever you go! ✨\"",
  "\"Never forget how amazing and uniquely capable you are! 🌟\"",
  "\"Keep shining bright — the world needs your magic! 💖\"",
  "\"May your day be as sweet and bright as your smile! 🎂\"",
  "\"Life is so much more fun with you around! 🎉\""
];

function generateSurprise() {
  const quoteBox = document.getElementById('surpriseQuoteBox');
  const randomIndex = Math.floor(Math.random() * cuteQuotes.length);
  quoteBox.innerText = cuteQuotes[randomIndex];
  quoteBox.style.display = 'block';
  createConfetti();
}

/* --- WISH JAR LOGIC --- */
function addWishToJar() {
  const input = document.getElementById('userWishInput');
  const text = input.value.trim();
  if (text !== '') {
    const jar = document.getElementById('wishJarDisplay');
    const chip = document.createElement('div');
    chip.className = 'wish-chip';
    chip.innerText = '✨ ' + text;
    jar.appendChild(chip);
    input.value = '';
    createConfetti();
  }
}

/* --- INTERACTIVE FUNCTIONS --- */
function blowCandle() {
  const flame = document.getElementById('candleFlame');
  if (flame.style.display !== 'none') {
    flame.style.display = 'none';
    document.getElementById('cakeText').innerText = '🎉 Wish Made! May all your dreams come true! 🎉';
    createBalloons(); 
    createConfetti();
  }
}

function revealWish() {
  document.getElementById('secretMessage').style.display = 'block';
  document.getElementById('wishBtn').style.display = 'none';
  createConfetti();
}

function revealPoints() {
  document.getElementById('pointsGrid').style.display = 'grid';
  document.getElementById('pointsBtn').style.display = 'none';
  createConfetti();
}

function openLightbox(src, caption) {
  document.getElementById('modalImg').src = src;
  document.getElementById('modalCaption').innerText = caption;
  document.getElementById('lightboxModal').style.display = 'flex';
}

function closeLightbox() {
  document.getElementById('lightboxModal').style.display = 'none';
}

/* --- FLOATING ANIMATIONS & CONFETTI --- */
const heartsContainer = document.getElementById('hearts-container');

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerText = ['💖', '✨', '🌸', '⭐'][Math.floor(Math.random() * 4)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = Math.random() * 3 + 4 + 's';
  heart.style.fontSize = Math.random() * 10 + 15 + 'px';
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 450);

function createBalloons() {
  for (let i = 0; i < 20; i++) {
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');
    balloon.innerText = ['🎈', '🎉', '✨', '🎂'][Math.floor(Math.random() * 4)];
    balloon.style.left = Math.random() * 100 + 'vw';
    balloon.style.animationDuration = Math.random() * 2 + 3 + 's';
    balloon.style.fontSize = '30px';
    heartsContainer.appendChild(balloon);
    setTimeout(() => balloon.remove(), 5000);
  }
}

function createConfetti() {
  for (let i = 0; i < 35; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('heart');
    confetti.innerText = ['🎉', '✨', '💖', '🎊', '🌸'][Math.floor(Math.random() * 5)];
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.animationDuration = '3s';
    heartsContainer.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
  }
}

/* --- SCRATCH CANVAS SETUP --- */
const canvas = document.getElementById('scratchCanvas');
const ctx = canvas.getContext('2d');

function initScratch() {
  canvas.width = canvas.offsetWidth; 
  canvas.height = canvas.offsetHeight;
  ctx.fillStyle = '#b0b0b0'; 
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 16px Segoe UI'; 
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center'; 
  ctx.fillText('Scratch Here 🪙', canvas.width / 2, canvas.height / 2 + 5);
}
window.onload = initScratch;

let isScratching = false;

function scratch(e) {
  if (!isScratching) return;
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
  const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath(); 
  ctx.arc(x, y, 18, 0, Math.PI * 2); 
  ctx.fill();
}

canvas.addEventListener('mousedown', () => isScratching = true);
canvas.addEventListener('mouseup', () => isScratching = false);
canvas.addEventListener('mousemove', scratch);
canvas.addEventListener('touchstart', () => isScratching = true);
canvas.addEventListener('touchend', () => isScratching = false);
canvas.addEventListener('touchmove', scratch);
