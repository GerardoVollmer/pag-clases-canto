/* =============================================
   VALERIA IBARRA · ARTE VOCAL — script.js
   ============================================= */

/* ---- SCROLL REVEAL ---- */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger children of a parent section slightly
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
reveals.forEach(el => revealObserver.observe(el));


/* ---- AUDIO AMBIENTE ---- */
const audio     = document.getElementById('audio');
const audioBtn  = document.getElementById('audioBtn');
const iconPlay  = document.getElementById('iconPlay');
const iconPause = document.getElementById('iconPause');
const audioLabel = document.getElementById('audioLabel');
const audioBars  = document.getElementById('audioBars');

let playing = false;

audio.volume = 0.18;

function setPlayingState(isPlaying) {
  playing = isPlaying;

  iconPlay.style.display  = isPlaying ? 'none'  : 'block';
  iconPause.style.display = isPlaying ? 'block' : 'none';

  audioLabel.textContent = isPlaying ? 'Pausar' : 'Música';

  if (isPlaying) {
    audioBars.classList.add('active');
    audioLabel.classList.add('hidden');
  } else {
    audioBars.classList.remove('active');
    audioLabel.classList.remove('hidden');
  }
}

audioBtn.addEventListener('click', () => {
  if (playing) {
    audio.pause();
    setPlayingState(false);
  } else {
    // play() returns a promise — handle autoplay policy gracefully
    const promise = audio.play();
    if (promise !== undefined) {
      promise
        .then(() => setPlayingState(true))
        .catch(() => {
          // autoplay blocked — still update UI so next click works
          setPlayingState(false);
        });
    } else {
      setPlayingState(true);
    }
  }
});

// Keep state in sync if audio ends (shouldn't with loop, but just in case)
audio.addEventListener('pause', () => { if (playing) setPlayingState(false); });
audio.addEventListener('play',  () => { if (!playing) setPlayingState(true); });


/* ---- MODO DÍA / NOCHE ---- */
const toggle  = document.getElementById('themeToggle');
const iconMoon = document.getElementById('iconMoon');
const iconSun  = document.getElementById('iconSun');

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  iconMoon.style.display = dark ? 'none'  : 'block';
  iconSun.style.display  = dark ? 'block' : 'none';
}

toggle.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark');
  applyTheme(isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Restore saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  applyTheme(true);
}


/* ---- NAV scroll shadow ---- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 20
    ? '0 4px 24px rgba(0,0,0,0.08)'
    : 'none';
}, { passive: true });
