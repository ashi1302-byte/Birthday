<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Happy Birthday! 🎂✨</title>
  
  <!-- Custom CSS -->
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- Background Audio (Default or Naadanaiyan) -->
  <audio id="bgMusic" loop>
    <source src="birthday_song.mp3" type="audio/mpeg">
  </audio>

  <!-- Top Controls with Music Beats Indicator -->
  <div class="top-controls">
    <div class="music-visualizer" id="visualizer">
      <span></span><span></span><span></span><span></span>
    </div>
    <button class="icon-btn" onclick="toggleTheme()" title="Toggle Theme">🌙</button>
    <button class="icon-btn" onclick="toggleMusic()" id="musicBtn" title="Play/Pause Music">🎵</button>
  </div>

  <div id="hearts-container"></div>

  <!-- PASSWORD LOCK SCREEN -->
  <div id="lock-screen">
    <div class="lock-box">
      <h2>Secret Birthday Gift 🔐✨</h2>
      <p>Enter the secret password to unlock your surprise!</p>
      <input type="password" id="passInput" class="pass-input" placeholder="Enter password here..." />
      <br>
      <button class="btn-unlock" onclick="checkPassword()">Unlock Birthday World 🎉</button>
    </div>
  </div>

  <!-- MAIN CONTENT -->
  <div id="main-content">

    <header>
      <h1>Happy Birthday! ✨ 🎉</h1>
      <p class="subtitle">To the most special girl who brings magic into every moment!</p>
    </header>

    <!-- Countdown Timer (Fixed for August 6) -->
    <div class="countdown-card">
      <h3>⏰ Countdown To 6th August Celebration 🎈</h3>
      <div id="countdownTimer" class="timer-grid">
        <div class="time-box"><span id="days">00</span><p>Days</p></div>
        <div class="time-box"><span id="hours">00</span><p>Hours</p></div>
        <div class="time-box"><span id="minutes">00</span><p>Mins</p></div>
        <div class="time-box"><span id="seconds">00</span><p>Secs</p></div>
      </div>
    </div>

    <!-- SPECIAL FEATURE: Dedicated Song Vibe ("Naadanaiyan") -->
    <div class="quick-surprise-card" style="background: rgba(255, 255, 255, 0.85); padding: 20px; border-radius: 20px; box-shadow: 0 8px 25px rgba(0,0,0,0.06);">
      <h3 style="color: var(--accent); margin-bottom: 8px; font-size: 1.1rem;">🎶 Birthday Special Track: Naadanaiyan</h3>
      <p style="font-size: 0.9rem; color: #666; font-style: italic; margin-bottom: 12px;">"Chhoti chhoti baatein, chhoti chhoti yaadein... Teri yeh naadanaiyaan, dil ko lubhaati hain..." 🌸</p>
      <button class="surprise-btn alt-btn" style="font-size: 0.95rem; padding: 10px 22px;" onclick="generateSurprise()">✨ Tap for an Instant Cute Smile/Quote!</button>
      <div id="surpriseQuoteBox" class="quote-box">"You are capable of amazing things!" 🌟</div>
    </div>

    <!-- Interactive Image Slideshow (Full Aspect Ratio Fixed) -->
    <h2 class="section-title">Memories Slideshow 🎞️</h2>
    <div class="slideshow-container">
      <div class="slide fade" onclick="openLightbox('photo1.jpg', 'The Brightest Smile! 😄')">
        <div class="img-wrapper">
          <img src="photo1.jpg" alt="Memory 1">
        </div>
        <div class="slide-caption">The Brightest Smile! 😄 (Tap to zoom)</div>
      </div>
      <div class="slide fade" onclick="openLightbox('photo2.jpg', 'Unforgettable Moments 🌟')">
        <div class="img-wrapper">
          <img src="photo2.jpg" alt="Memory 2">
        </div>
        <div class="slide-caption">Unforgettable Moments 🌟 (Tap to zoom)</div>
      </div>
      <div class="slide fade" onclick="openLightbox('photo3.jpg', 'Pure Joy & Laughs ✨')">
        <div class="img-wrapper">
          <img src="photo3.jpg" alt="Memory 3">
        </div>
        <div class="slide-caption">Pure Joy & Laughs ✨ (Tap to zoom)</div>
      </div>
      <div class="slide fade" onclick="openLightbox('photo4.jpg', 'Always Shining Bright 💖')">
        <div class="img-wrapper">
          <img src="photo4.jpg" alt="Memory 4">
        </div>
        <div class="slide-caption">Always Shining Bright 💖 (Tap to zoom)</div>
      </div>

      <!-- Controls -->
      <a class="prev" onclick="moveSlide(-1)">&#10094;</a>
      <a class="next" onclick="moveSlide(1)">&#10095;</a>

      <!-- Dots -->
      <div class="dots-container">
        <span class="dot" onclick="currentSlide(0)"></span>
        <span class="dot" onclick="currentSlide(1)"></span>
        <span class="dot" onclick="currentSlide(2)"></span>
        <span class="dot" onclick="currentSlide(3)"></span>
      </div>
    </div>

    <!-- Interactive Cake -->
    <div class="cake-container" onclick="blowCandle()">
      <div class="flame" id="candleFlame">🔥</div>
      <div class="cake">🎂</div>
      <div class="cake-instruction" id="cakeText">Tap the flame to blow out the candle & make a wish! 🕯️</div>
    </div>

    <!-- Special Birthday Shayari Card -->
    <div class="envelope-card" style="border-style: solid; background: #fff5f7;">
      <h3 style="color: var(--accent); margin-bottom: 12px; font-size: 1.2rem;">📜 A Little Poem For You ✨</h3>
      <p style="font-size: 1rem; line-height: 1.8; color: #444; font-style: italic;">
        "Khwahishon se bhari ho zindagi aapki,<br>
        Har lamha mehekta rahe muskaan se aapki.<br>
        Rahe sadaa barkaraar yeh chamak chehre ki,<br>
        Saal-girah mubarak ho sabse pyaari dost ko hamari!" 💖
      </p>
    </div>

    <!-- Envelope Wish -->
    <div class="envelope-card">
      <button class="surprise-btn" id="wishBtn" onclick="revealWish()">💌 Click for a Heartfelt Note!</button>
      <div class="secret-message" id="secretMessage">
        <p>Aapki presence aur smile sach me pure magic hai! May this new year bring you endless happiness, beautiful success, and all the magical moments you truly deserve. Keep spreading positivity everywhere. Happy Birthday! 🌟💖</p>
      </div>
    </div>

    <!-- Wish Jar -->
    <div class="wish-jar-card">
      <h3>🏺 Drop a Birthday Wish in the Jar</h3>
      <div class="wish-input-box">
        <input type="text" id="userWishInput" placeholder="Write a short wish or note..." />
        <button onclick="addWishToJar()">Drop Wish ✨</button>
      </div>
      <div id="wishJarDisplay" class="wishes-display"></div>
    </div>

    <!-- Memory Timeline -->
    <h2 class="section-title">Memory Journey ⏳✨</h2>
    <div class="timeline">
      <div class="timeline-item">
        <div class="timeline-content">
          <div class="timeline-title">Chapter 1: Where It All Started 🌟</div>
          <p>Wo pehli baar baat hona aur ek doosre ko samjhna... nostalgia at its finest!</p>
        </div>
      </div>
      <div class="timeline-item">
        <div class="timeline-content">
          <div class="timeline-title">Chapter 2: Endless Jokes & Late Talks 💬</div>
          <p>Uncountable funny moments, late night conversations, aur crazy banter jo din bana deti hain.</p>
        </div>
      </div>
      <div class="timeline-item">
        <div class="timeline-content">
          <div class="timeline-title">Today: Celebrating YOU! 🥳</div>
          <p>Another awesome year of bringing unmatched energy, sweetness, and laughter to everyone!</p>
        </div>
      </div>
    </div>

    <!-- Gallery Grid (Photos Full View Fix) -->
    <h2 class="section-title">Special Moments 📸</h2>
    <div class="gallery">
      <div class="photo-card" style="--rotation: -3deg;" onclick="openLightbox('photo1.jpg', 'The Brightest Smile! 😄')">
        <div class="card-img-wrapper">
          <img src="photo1.jpg" alt="Memory 1" />
        </div>
        <div class="caption">The Brightest Smile! 😄</div>
      </div>
      <div class="photo-card" style="--rotation: 2deg;" onclick="openLightbox('photo2.jpg', 'Unforgettable Times 🌟')">
        <div class="card-img-wrapper">
          <img src="photo2.jpg" alt="Memory 2" />
        </div>
        <div class="caption">Unforgettable Times 🌟</div>
      </div>
      <div class="photo-card" style="--rotation: -2deg;" onclick="openLightbox('photo3.jpg', 'Pure Happiness ✨')">
        <div class="card-img-wrapper">
          <img src="photo3.jpg" alt="Memory 3" />
        </div>
        <div class="caption">Pure Happiness ✨</div>
      </div>
      <div class="photo-card" style="--rotation: 4deg;" onclick="openLightbox('photo4.jpg', 'Always Glowing! 💖')">
        <div class="card-img-wrapper">
          <img src="photo4.jpg" alt="Memory 4" />
        </div>
        <div class="caption">Always Glowing! 💖</div>
      </div>
    </div>

    <!-- Scratch Card -->
    <div class="scratch-container">
      <h3>Scratch to Unlock a Special Gift! 🎟️✨</h3>
      <div class="scratch-card">
        <div class="scratch-content">
          <span>🎁 SPECIAL SURPRISE COUPON 🎁</span>
          <span style="font-size: 0.9rem; margin-top: 5px; color: #555;">Redeemable for 1 Special Birthday Treat / Coffee! ☕🍦</span>
        </div>
        <canvas id="scratchCanvas"></canvas>
      </div>
    </div>

    <!-- Awesome Points Grid -->
    <div class="points-section">
      <button class="surprise-btn" id="pointsBtn" onclick="revealPoints()">🌟 Click to Reveal Why You're The Best!</button>
      <div class="points-grid" id="pointsGrid">
        <div class="point-card"><span>✨</span><p>You have the most contagious and genuine smile!</p></div>
        <div class="point-card"><span>💖</span><p>Your kindness makes everyone feel valued.</p></div>
        <div class="point-card"><span>🌟</span><p>You bring pure positivity wherever you go.</p></div>
        <div class="point-card"><span>🌸</span><p>You are strong, independent, and super inspiring.</p></div>
        <div class="point-card"><span>🌺</span><p>Your humor can instantly brighten even dull days.</p></div>
        <div class="point-card"><span>🎁</span><p>You are wonderfully unique & absolute best!</p></div>
        <div class="point-card"><span>⚡</span><p>Your energy is vibrant and pure gold.</p></div>
        <div class="point-card"><span>👑</span><p>You handle everything with grace.</p></div>
        <div class="point-card"><span>🎨</span><p>You make every single memory ten times better.</p></div>
        <div class="point-card"><span>💌</span><p>You are a true gem of a human being.</p></div>
        <div class="point-card"><span>🚀</span><p>Your potential is limitless—keep shining!</p></div>
        <div class="point-card"><span>🎈</span><p>Simply put: You are just unbeatable!</p></div>
      </div>
    </div>

    <footer>Made with extra care & heart 💖</footer>
  </div>

  <!-- Lightbox Modal -->
  <div class="modal" id="lightboxModal" onclick="closeLightbox()">
    <img id="modalImg" src="" alt="Popup Photo" />
    <div class="modal-caption" id="modalCaption"></div>
  </div>

  <!-- Custom JavaScript -->
  <script src="script.js"></script>
</body>
</html>
