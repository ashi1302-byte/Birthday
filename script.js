// Secret Password Setup
const SECRET_PASS = "2008";

// Check Password Function
function checkPassword() {
    const input = document.getElementById("passInput").value;
    if (input === SECRET_PASS) {
        document.getElementById("lock-screen").style.display = "none";
        document.getElementById("main-content").style.display = "block";
        
        // Auto play music on unlock
        const music = document.getElementById("bgMusic");
        if (music) {
            music.play().catch(e => console.log("Audio play blocked by browser:", e));
            document.getElementById("visualizer").classList.add("active");
        }
    } else {
        alert("Incorrect Password! Hint: Year 😉");
    }
}

// Background Music Toggle
function toggleMusic() {
    const music = document.getElementById("bgMusic");
    const visualizer = document.getElementById("visualizer");
    
    if (music.paused) {
        music.play();
        visualizer.classList.add("active");
    } else {
        music.pause();
        visualizer.classList.remove("active");
    }
}

// Theme Toggle (Dark / Light)
function toggleTheme() {
    document.body.classList.toggle("dark-theme");
}

// Countdown Timer for August 6th
function updateCountdown() {
    const now = new Date();
    let targetYear = now.getFullYear();
    
    // Target Date: August 6
    let targetDate = new Date(targetYear, 7, 6, 0, 0, 0); // Month is 0-indexed (7 = August)
    
    if (now > targetDate) {
        targetDate = new Date(targetYear + 1, 7, 6, 0, 0, 0);
    }
    
    const diff = targetDate - now;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    
    if (document.getElementById("days")) {
        document.getElementById("days").innerText = String(days).padStart(2, '0');
        document.getElementById("hours").innerText = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
    }
}
setInterval(updateCountdown, 1000);
updateCountdown();

// Slideshow Functionality
let slideIndex = 0;
showSlides(slideIndex);

function moveSlide(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    if (!slides.length) return;
    
    if (n >= slides.length) { slideIndex = 0; }
    if (n < 0) { slideIndex = slides.length - 1; }
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    slides[slideIndex].style.display = "block";
    if (dots[slideIndex]) {
        dots[slideIndex].className += " active";
    }
}

// Lightbox Modal Function
function openLightbox(imgSrc, captionText) {
    const modal = document.getElementById("lightboxModal");
    const modalImg = document.getElementById("modalImg");
    const caption = document.getElementById("modalCaption");
    
    modal.style.display = "flex";
    modalImg.src = imgSrc;
    caption.innerText = captionText;
}

function closeLightbox() {
    document.getElementById("lightboxModal").style.display = "none";
}

// Quick Surprise Quotes Generator
const quotes = [
    "Aapki smile sabse pyaari hai! ✨",
    "Stay shining and keep rockin'! 🌟",
    "May all your dreams come true this year! 🎈",
    "Never stop being as awesome as you are! 💖",
    "You bring so much joy to everyone around! 🌸"
];

function generateSurprise() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const quoteBox = document.getElementById("surpriseQuoteBox");
    quoteBox.innerText = `"${randomQuote}"`;
    quoteBox.style.display = "block";
}

// Candle Blow Feature
function blowCandle() {
    const flame = document.getElementById("candleFlame");
    const cakeText = document.getElementById("cakeText");
    
    flame.style.display = "none";
    cakeText.innerText = "✨ Wish granted! Happy Birthday! 🎉🎈";
}

// Envelope Wish Reveal
function revealWish() {
    const msg = document.getElementById("secretMessage");
    msg.style.display = msg.style.display === "block" ? "none" : "block";
}

// Points Reveal
function revealPoints() {
    const grid = document.getElementById("pointsGrid");
    grid.style.display = grid.style.display === "grid" ? "none" : "grid";
}

// Wish Jar Functionality
function addWishToJar() {
    const input = document.getElementById("userWishInput");
    const display = document.getElementById("wishJarDisplay");
    
    if (input.value.trim() !== "") {
        const newWish = document.createElement("div");
        newWish.className = "wish-item";
        newWish.innerText = "✨ " + input.value;
        display.appendChild(newWish);
        input.value = "";
    }
}

// Scratch Canvas Implementation
window.onload = function() {
    const canvas = document.getElementById("scratchCanvas");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    ctx.fillStyle = "#ccc";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.font = "16px Arial";
    ctx.fillStyle = "#333";
    ctx.textAlign = "center";
    ctx.fillText("Scratch Here! ✨", canvas.width / 2, canvas.height / 2);
    
    let isDrawing = false;
    
    function scratch(e) {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;
        
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 15, 0, Math.PI * 2);
        ctx.fill();
    }
    
    canvas.addEventListener("mousedown", () => isDrawing = true);
    canvas.addEventListener("mouseup", () => isDrawing = false);
    canvas.addEventListener("mousemove", scratch);
    
    canvas.addEventListener("touchstart", () => isDrawing = true);
    canvas.addEventListener("touchend", () => isDrawing = false);
    canvas.addEventListener("touchmove", scratch);
};
