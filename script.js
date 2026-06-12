/**
 * Romantic Birthday Website - Client Side Script
 */

// Custom Configurations
const BIRTHDAY_TARGET_DATE = "June 30, 2026 00:00:00"; // Responsive targeted birthday

// Global state variables
let audioContext;
let isPlaying = false;
let heartSpawnInterval;

// Wait for the DOM to load fully
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Setup Event Listeners
  setupWelcomeScreen();
  setupMusicPlayer();
  setupCountdown();
  setupGalleryLightbox();
  setupVideoSection();
  setupLoveSlider();
  setupWishForm();
  setupScrollAnimations();
}

/* ==========================================
   1. Welcome Screen & Confetti Burst
   ========================================== */
function setupWelcomeScreen() {
  const enterBtn = document.getElementById("enter-btn");
  const welcomeScreen = document.getElementById("welcome-screen");
  const audio = document.getElementById("bg-audio");
  const musicBtn = document.getElementById("music-toggle-btn");

  if (!enterBtn || !welcomeScreen) return;

  enterBtn.addEventListener("click", () => {
    // 1. Fade out the cover page
    welcomeScreen.style.opacity = "0";
    welcomeScreen.style.pointerEvents = "none";
    setTimeout(() => {
      welcomeScreen.style.visibility = "hidden";
    }, 1000);

    // 2. Trigger Confetti Blast
    triggerConfettiBlast();

    // 3. Start ambient heart generator
    startHeartSpawner();

    // 4. Try to auto-play background music
    if (audio) {
      audio.volume = 0.5; // Sweet ambient volume
      audio.play()
        .then(() => {
          isPlaying = true;
          musicBtn.classList.add("playing");
          updateMusicIcon(true);
        })
        .catch((err) => {
          console.log("Auto-play blocked by browser. User needs to toggle manually.", err);
        });
    }
  });
}

function startHeartSpawner() {
  // Spawn a heart every 600ms
  heartSpawnInterval = setInterval(() => {
    spawnFloatingHeart();
  }, 600);
}

function spawnFloatingHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  
  // Randomize characteristics
  const designs = ["❤️", "💖", "💝", "🌸", "💕", "💘"];
  heart.innerText = designs[Math.floor(Math.random() * designs.length)];
  
  heart.style.left = Math.random() * 100 + "vw";
  const size = Math.random() * 1.5 + 0.8;
  heart.style.fontSize = size + "rem";
  
  // Dynamic speed and delays
  const duration = Math.random() * 5 + 5; // 5s to 10s
  heart.style.animationDuration = duration + "s";
  
  // Let them layer nicely
  heart.style.zIndex = Math.floor(Math.random() * 5) + 1;
  
  document.body.appendChild(heart);

  // Auto clean up after animation finishes
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

function triggerConfettiBlast() {
  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement("div");
    // Standard style inlined or style customized
    confetti.style.position = "fixed";
    confetti.style.width = Math.random() * 10 + 5 + "px";
    confetti.style.height = Math.random() * 10 + 5 + "px";
    
    const colors = ["#ff6b8b", "#c084fc", "#ffd166", "#06d6a0", "#118ab2"];
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.borderRadius = "50%";
    confetti.style.left = "50vw";
    confetti.style.top = "50vh";
    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "9998";
    
    // Animate out from center
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 200 + 100;
    const destX = Math.cos(angle) * distance;
    const destY = Math.sin(angle) * distance;
    
    document.body.appendChild(confetti);

    const anim = confetti.animate([
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${destX}px, ${destY}px) scale(0)`, opacity: 0 }
    ], {
      duration: Math.random() * 1500 + 1000,
      easing: "cubic-bezier(0.1, 0.8, 0.3, 1)"
    });

    anim.onfinish = () => confetti.remove();
  }
}

/* ==========================================
   2. Floating Music Player Controller
   ========================================== */
function setupMusicPlayer() {
  const musicBtn = document.getElementById("music-toggle-btn");
  const audio = document.getElementById("bg-audio");

  if (!musicBtn || !audio) return;

  musicBtn.addEventListener("click", () => {
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      musicBtn.classList.remove("playing");
      updateMusicIcon(false);
    } else {
      audio.play()
        .then(() => {
          isPlaying = true;
          musicBtn.classList.add("playing");
          updateMusicIcon(true);
        })
        .catch(err => console.log("Music play error: ", err));
    }
  });
}

function updateMusicIcon(playing) {
  const pulseBadge = document.getElementById("music-icon-badge");
  if (!pulseBadge) return;
  pulseBadge.innerText = playing ? "🔊" : "🔇";
}

/* ==========================================
   3. Birthday Countdown Calculation
   ========================================== */
function setupCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  // Compute countdown target timestamp
  const targetTime = new Date(BIRTHDAY_TARGET_DATE).getTime();

  function update() {
    const now = new Date().getTime();
    const difference = targetTime - now;

    if (difference <= 0) {
      daysEl.innerText = "00";
      hoursEl.innerText = "00";
      minutesEl.innerText = "00";
      secondsEl.innerText = "00";
      
      const headline = document.querySelector(".section-subtitle");
      if (headline) headline.innerText = "🎉 TODAY IS THE SPECIAL DAY! Let's celebrate our pure love! 🎉";
      return;
    }

    // Days, hours, minutes, seconds calculations
    const d = Math.floor(difference / (1000 * 60 * 60 * 24));
    const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((difference % (1000 * 60)) / 1000);

    daysEl.innerText = String(d).padStart(2, "0");
    hoursEl.innerText = String(h).padStart(2, "0");
    minutesEl.innerText = String(m).padStart(2, "0");
    secondsEl.innerText = String(s).padStart(2, "0");
  }

  // Update once initially and set interval
  update();
  setInterval(update, 1000);
}

/* ==========================================
   4. Polaroid Photo Lightbox Handler
   ========================================== */
function setupGalleryLightbox() {
  const polaroids = document.querySelectorAll(".polaroid-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");

  if (!lightbox || !lightboxImg || !lightboxCaption || !closeBtn) return;

  polaroids.forEach(item => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.querySelector(".polaroid-caption");
      
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || "Loved Couple Photo";
      }
      if (caption) {
        lightboxCaption.innerText = caption.innerText;
      }
      
      lightbox.classList.add("active");
    });
  });

  // Closing listeners
  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Escape key support
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  function closeLightbox() {
    lightbox.classList.remove("active");
  }
}

/* ==========================================
   5. Mock Video Embed Handler
   ========================================== */
function setupVideoSection() {
  const playBtn = document.getElementById("video-play-btn");
  const placeholder = document.getElementById("video-placeholder");
  const frameContainer = document.getElementById("video-frame-container");

  if (!playBtn || !placeholder || !frameContainer) return;

  playBtn.addEventListener("click", () => {
    // Reveal a beautiful romance stock video clip / fireplace / ocean or custom embed
    placeholder.style.opacity = "0";
    setTimeout(() => {
      placeholder.style.display = "none";
    }, 500);

    // Embed beautiful romantic backdrop piano lofi looping video
    // We leverage a copyright free stock couple video or scenic rose clip
    frameContainer.innerHTML = `
      <iframe 
        class="video-iframe-content" 
        src="https://www.youtube.com/embed/9X5zre2r7_o?autoplay=1&mute=0" 
        title="Beautiful Scenic Love"
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowfullscreen>
      </iframe>`;
  });
}

/* ==========================================
   6. Interactive Love Level Slider
   ========================================== */
function setupLoveSlider() {
  const slider = document.getElementById("love-slider");
  const heart = document.getElementById("slider-heart");
  const text = document.getElementById("slider-status");
  const reward = document.getElementById("love-reward");

  if (!slider || !heart || !text || !reward) return;

  const messages = {
    0: "Select your love level... 💕",
    20: "Sweet friendship feel 🌸",
    40: "Butterflies in my stomach! 🦋",
    60: "Fell completely in love with you! 💘",
    80: "Thinking of you every second, every hour! 💞",
    100: "Forever and always! To infinity and beyond! 💖🔒"
  };

  slider.addEventListener("input", (e) => {
    const val = parseInt(e.target.value);
    
    // Scale heart size with value
    const scale = 1 + (val / 100) * 1.5;
    heart.style.transform = `scale(${scale})`;
    
    // Pick the message nearest to the value
    let closestMsgKey = 0;
    Object.keys(messages).forEach(k => {
      if (val >= parseInt(k)) {
        closestMsgKey = k;
      }
    });
    
    text.innerText = messages[closestMsgKey];

    // Glow effect
    if (val > 80) {
      heart.style.filter = "drop-shadow(0 0 15px rgba(255,107,139,0.8))";
    } else {
      heart.style.filter = "none";
    }

    // Trigger reward at 100%
    if (val === 100) {
      reward.classList.add("visible");
      triggerConfettiBlast();
    } else {
      reward.classList.remove("visible");
    }
  });
}

/* ==========================================
   7. Virtual wishes & Flying bubbles
   ========================================== */
function setupWishForm() {
  const form = document.getElementById("wish-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById("sender-name");
    const textInput = document.getElementById("wish-message");

    if (!nameInput || !textInput) return;

    const name = nameInput.value.trim() || "An Admirer";
    const message = textInput.value.trim() || "Happy Birthday!";

    // Create a floating wish bubble
    createFloatingWishBubble(name, message);

    // Reset Form and show custom success feeling
    form.reset();
  });
}

function createFloatingWishBubble(sender, message) {
  const bubble = document.createElement("div");
  bubble.classList.add("floating-wish-bubble");

  const textEl = document.createElement("span");
  textEl.classList.add("wish-bubble-text");
  textEl.innerText = `"${message}"`;

  const senderEl = document.createElement("span");
  senderEl.classList.add("wish-bubble-sender");
  senderEl.innerText = `— ${sender}`;

  bubble.appendChild(textEl);
  bubble.appendChild(senderEl);

  // Random horizontal layout
  bubble.style.left = Math.random() * 60 + 10 + "vw";
  bubble.style.bottom = "50px";

  document.body.appendChild(bubble);

  // Trigger mini bursts at launch
  triggerConfettiBlast();

  // Automatic cleanup
  setTimeout(() => {
    bubble.remove();
  }, 7000);
}

/* ==========================================
   8. Sweet letter modal toggle
   ========================================== */
// Expose toggle functions to window for onclick handlers
window.toggleLetterModal = function() {
  const modal = document.getElementById("letter-modal");
  if (modal) {
    modal.classList.toggle("active");
  }
};

/* ==========================================
   9. Scroll Transition Animations
   ========================================== */
function setupScrollAnimations() {
  const elements = document.querySelectorAll("section, .timeline-item, .polaroid-item, .interactive-card");
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        // Optional unobserve
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  elements.forEach(el => {
    // Prepare styles for fade-in effect nicely
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.8s cubic-bezier(0.165, 0.84, 0.44, 1), transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)";
    observer.observe(el);
  });
}
