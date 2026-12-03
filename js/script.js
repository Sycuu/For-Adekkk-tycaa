/* =========================================================
   Birthday Surprise — script.js
   Vanilla JavaScript, no frameworks.

   ✏️  EASY-TO-EDIT PART:  everything between "EDIT ME" and
       "END OF EDIT ME" (name, birth date, animals, letter, etc.)
   ========================================================= */
(() => {
  'use strict';

  /* =====================================================
     EDIT ME — names, dates and all the texts
     ===================================================== */

  const CONFIG = {
    name: 'Adek',                                   // used in greetings: {name}
    birth: { year: 2007, month: 12, day: 5 }        // birthday (month 1-12)
  };

  /* Placeholders you can use inside texts below:
       {name}    → CONFIG.name
       {age}     → age she is turning (19)
       {ordinal} → 19th
       {year}    → year of the birthday being celebrated                */

  // Mini game 1 — message by final score (highest "min" that fits wins)
  const HEART_MESSAGES = [
    { min: 0,  text: 'Did the hearts run away from you? 😆 Try again, I believe in you!' },
    { min: 10, text: 'Not bad! Your basket is just warming up 🧺' },
    { min: 25, text: 'Nice catching! A real heart collector in the making 💗' },
    { min: 45, text: 'Wow! Heart magnet detected 🧲💖' },
    { min: 65, text: 'LEGENDARY! Even Cupid is asking you for tips 🏹💘' }
  ];

  // Mini game 2 — GUESS THE CUTE ANIMAL 🐼
  // Each round shows one animal picture (emoji) and 4 English name choices.
  // The 3 wrong choices are picked automatically from this same list.
  // To add an animal: copy one line and change emoji / name / clue / fun.
  const ANIMAL_ROUNDS = 8;   // how many pictures per game (max = length of ANIMALS)
  const ANIMALS = [
    { emoji: '🐼', name: 'Panda',      clue: 'I love bamboo and I nap all day.',            fun: 'Pandas can eat bamboo for up to 12 hours a day!' },
    { emoji: '🐰', name: 'Rabbit',     clue: 'I hop around and I have long, soft ears.',    fun: 'Happy rabbits do little jumps called "binkies"!' },
    { emoji: '🐧', name: 'Penguin',    clue: 'I am a bird that waddles on the ice.',        fun: 'Penguins can propose with a pebble. So sweet!' },
    { emoji: '🐨', name: 'Koala',      clue: 'I sleep in eucalyptus trees in Australia.',   fun: 'Koalas sleep around 20 hours a day. Relatable!' },
    { emoji: '🦔', name: 'Hedgehog',   clue: 'I am small, round, and covered in spikes.',   fun: 'A baby hedgehog is called a hoglet!' },
    { emoji: '🐹', name: 'Hamster',    clue: 'I store snacks in my chubby cheeks.',         fun: 'Hamsters can stuff their cheeks almost to their shoulders!' },
    { emoji: '🦊', name: 'Fox',        clue: 'I have a fluffy orange tail and pointy ears.', fun: 'Foxes use the Earth\'s magnetic field to hunt!' },
    { emoji: '🐷', name: 'Pig',        clue: 'I say oink and I love rolling in mud.',       fun: 'Pigs are super smart, as clever as dogs!' },
    { emoji: '🐸', name: 'Frog',       clue: 'I jump into ponds and say ribbit.',           fun: 'Frogs drink water through their skin!' },
    { emoji: '🦉', name: 'Owl',        clue: 'I stay awake at night and say hoo-hoo.',      fun: 'Owls can turn their heads almost all the way around!' },
    { emoji: '🐬', name: 'Dolphin',    clue: 'I am a smart, smiley swimmer in the sea.',    fun: 'Dolphins call each other by special whistle names!' },
    { emoji: '🐢', name: 'Turtle',     clue: 'I carry my home on my back.',                 fun: 'Some turtles can live for more than 100 years!' },
    { emoji: '🐘', name: 'Elephant',   clue: 'I have a very long nose called a trunk.',     fun: 'Elephants never forget a friend. Just like me!' },
    { emoji: '🐑', name: 'Sheep',      clue: 'I am fluffy like a cloud and I say baa.',     fun: 'Sheep can remember faces for years!' },
    { emoji: '🐥', name: 'Chick',      clue: 'I am a tiny yellow baby bird. Peep peep!',    fun: 'Chicks start chatting with their mom before they hatch!' },
    { emoji: '🐻', name: 'Bear',       clue: 'I am big and cuddly, and I love honey.',      fun: 'Bears have an amazing sense of smell!' }
  ];

  // Mini game 2 — message by score ratio (0 – 1)
  const QUIZ_MESSAGES = [
    { min: 0,   text: 'Hmm... are you sure those were not aliens? 👽 Try again, cutie!' },
    { min: 0.4, text: 'Not bad! You know your cute animals pretty well 🐾' },
    { min: 0.7, text: 'Wow! A real animal expert, just like a little zookeeper 🦁💗' },
    { min: 1,   text: 'PERFECT! You are the cutest animal expert in the world! 🐼💖' }
  ];


// Birthday letter (typed out letter by letter)
const LETTER = {
  greeting: 'Untuk Adek tersayang,',
  paragraphs: [
    { text: 'Selamat ulang tahun yang ke-{age}, Adekkk! 💗' }, 
        { text: '' }, 
    { text: 'Semoga di usia yang baru ini, adek selalu diberikan kesehatan, kebahagiaan, dan umur yang penuh berkah.' },

    { text: 'Semoga segala urusan adek dipermudah, perjalanan kuliahnya lancar, dan semua cita-cita serta harapan adek bisa tercapai satu per satu.' },

    { text: 'Abang juga berdoa semoga adek selalu dikelilingi orang-orang baik, selalu punya alasan untuk tersenyum, dan tetap semangat dalam menjalani hari-hari.' },

    { text: 'Terima kasih ya, Dek, sudah hadir dan menjadi bagian dari cerita abang selama di kampus. Walaupun kita bukan saudara sedarah, abang senang bisa mengenal adek dan menjadi abang buat adek.' },

    { text: 'Jangan lupa jaga kesehatan, tetap jadi adek yang ceria, dan jangan mudah menyerah. Semoga banyak hal baik menanti adek ke depannya.' },

    { text: 'Sekali lagi, selamat ulang tahun yang ke-19! Stay happy, keep smiling, and always be yourself! 🎂💗' }
  ],
  signature: 'Dengan penuh doa dan harapan,\nAbangmu 💗'
};

 
// Secret gift (opens after BOTH mini games are finished)
const SECRET = {
  title: 'A Little Surprise for You! 🎁',
  paragraphs: [
    'Yeayyy, akhirnya adek berhasil menyelesaikan semua permainannya! Hehehe. Abang sudah menyiapkan sedikit kejutan khusus buat adek. 💗',
    'Nggak banyak sih, cuma ada beberapa hadiah kecil yang bisa adek minta atau tukarkan kapan saja. Anggap saja ini bonus ulang tahun dari abang. Semoga bisa bikin adek senang!'
  ],
  vouchers: [
    { icon: '🍦', title: 'Es Krim dari Abang', text: 'Kalau lagi pengen es krim, boleh nih minta traktir!' },
    { icon: '🍜', title: 'Makan Bareng', text: 'Kapan-kapan kita cari makanan enak bareng, abang yang traktir.' },
    { icon: '☕', title: 'Jajan Bareng', text: 'Boleh pilih jajanan favorit adek, sesekali abang traktir yaa!' }
  ],
  signature: 'Enjoy your little surprise!\n— Abang 💗'
};

  /* =====================================================
     END OF EDIT ME
     ===================================================== */


  /* ---------- Tiny helpers ---------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rand  = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pad   = n => String(n).padStart(2, '0');
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmall = () => window.innerWidth < 700;
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const ordinal = n => {
    const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  // Shared state (updated by the countdown)
  const S = { age: CONFIG.birth.year ? new Date().getFullYear() - CONFIG.birth.year : 19, year: new Date().getFullYear() };
  const fmt = t => String(t)
    .replace(/\{name\}/g, CONFIG.name)
    .replace(/\{age\}/g, S.age)
    .replace(/\{ordinal\}/g, ordinal(S.age))
    .replace(/\{year\}/g, S.year);

  // Testing helper: open index.html?now=2026-12-04T23:59:50 to fake the current time
  const nowParam = new URLSearchParams(location.search).get('now');
  const timeOffset = nowParam && !isNaN(Date.parse(nowParam)) ? Date.parse(nowParam) - Date.now() : 0;
  const now = () => Date.now() + timeOffset;

  function toast(msg, ms = 3400) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove('show'), ms);
  }

  // little emoji sparks (used by the quiz)
  function emojiBurst(x, y, emoji, n = 8) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'emoji-burst';
      s.textContent = emoji;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.setProperty('--bx', rand(-70, 70) + 'px');
      s.style.setProperty('--by', rand(-110, -30) + 'px');
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 950);
    }
  }


  /* =====================================================
     1. FLOATING DECORATION (hearts, sparkles, flowers…)
     ===================================================== */
  function buildDecor(box, count) {
    if (!box || reduceMotion) return;
    const icons = ['💗', '✨', '🌸', '🎀', '🎈', '💖', '🌷', '⭐', '🎀', '✨'];
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.textContent = icons[i % icons.length];
      s.style.left = rand(0, 96) + '%';
      s.style.fontSize = rand(16, 34) + 'px';
      s.style.animationDuration = rand(16, 30) + 's';
      s.style.animationDelay = -rand(0, 30) + 's';
      s.style.setProperty('--dx', rand(-60, 60) + 'px');
      box.appendChild(s);
    }
  }


  /* =====================================================
     2. EFFECTS — confetti & fireworks on one canvas
     ===================================================== */
  const FX = (() => {
    const cv = $('#fx'), ctx = cv.getContext('2d'), night = $('#night');
    const COLORS = ['#F8C8DC', '#F4A6C0', '#D8A0A8', '#FFFFFF', '#FFD6A5', '#FFE08A', '#C9A0DC', '#E96F95'];
    const FW_COLORS = ['#FFB6D0', '#FFE08A', '#FFFFFF', '#F4A6C0', '#C9E4FF', '#FFD6A5', '#E7B8FF'];
    let W = 0, H = 0, parts = [], rockets = [], running = false, last = 0;
    let fwUntil = 0, nextLaunch = 0, nightTimer = 0;
    const MAX = 380;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();

    function scale(n) { return Math.round(n * (isSmall() ? .6 : 1) * (reduceMotion ? .35 : 1)); }

    function confetti(x, y, n = 90, spread = Math.PI * 1.1, power = 1) {
      n = scale(n);
      for (let i = 0; i < n && parts.length < MAX; i++) {
        const a = -Math.PI / 2 + rand(-spread / 2, spread / 2);
        const sp = rand(240, 640) * power;
        parts.push({
          kind: Math.random() < .22 ? 'heart' : (Math.random() < .5 ? 'rect' : 'dot'),
          x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          g: rand(520, 760), drag: rand(.9, .97),
          rot: rand(0, 6.28), vr: rand(-9, 9), s: rand(6, 12),
          color: COLORS[(Math.random() * COLORS.length) | 0],
          life: rand(2.2, 3.6)
        });
      }
      start();
    }

    function rain(ms = 2200) {
      const end = performance.now() + ms;
      (function drop() {
        if (performance.now() > end) return;
        for (let i = 0; i < scale(6); i++) {
          if (parts.length >= MAX) break;
          parts.push({
            kind: Math.random() < .25 ? 'heart' : 'rect',
            x: rand(0, W), y: -12, vx: rand(-50, 50), vy: rand(60, 200),
            g: rand(80, 160), drag: .995, rot: rand(0, 6.28), vr: rand(-6, 6), s: rand(6, 11),
            color: COLORS[(Math.random() * COLORS.length) | 0], life: rand(3, 5)
          });
        }
        start();
        setTimeout(drop, 90);
      })();
    }

    function burst(x, y) {
      const n = scale(52), color = FW_COLORS[(Math.random() * FW_COLORS.length) | 0], alt = FW_COLORS[(Math.random() * FW_COLORS.length) | 0];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-.05, .05), sp = rand(70, 250);
        parts.push({
          kind: 'spark', x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          g: 140, drag: .965, color: i % 3 ? color : alt, life: rand(1.1, 1.8), max: 1.8
        });
      }
    }

    function fireworks(ms = 6500) {
      fwUntil = performance.now() + ms;
      nextLaunch = 0;
      night.classList.add('on');
      clearTimeout(nightTimer);
      nightTimer = setTimeout(() => night.classList.remove('on'), ms + 1800);
      start();
    }

    function start() {
      if (running) return;
      running = true; last = performance.now();
      requestAnimationFrame(frame);
    }

    function frame(t) {
      const dt = Math.min((t - last) / 1000, .033); last = t;
      ctx.clearRect(0, 0, W, H);

      if (t < fwUntil && t >= nextLaunch) {
        rockets.push({ x: rand(W * .12, W * .88), y: H + 10, vy: -rand(520, 760), ty: rand(H * .14, H * .46), color: '#fff' });
        nextLaunch = t + rand(380, 720);
      }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy * dt;
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(255,240,210,.9)';
        ctx.fillRect(r.x - 1.5, r.y, 3, 14);
        if (r.y <= r.ty) { burst(r.x, r.y); rockets.splice(i, 1); }
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= dt;
        if (p.life <= 0 || p.y > H + 30) { parts.splice(i, 1); continue; }
        p.vy += p.g * dt;
        p.vx *= Math.pow(p.drag, dt * 60); p.vy *= p.kind === 'spark' ? Math.pow(p.drag, dt * 60) : 1;
        if (p.kind === 'spark') {
          p.px = p.x; p.py = p.y;
          p.x += p.vx * dt; p.y += p.vy * dt;
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = clamp(p.life / p.max * 1.6, 0, 1);
          ctx.strokeStyle = p.color; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
        } else {
          p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = clamp(p.life * 1.4, 0, 1);
          ctx.fillStyle = p.color;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          if (p.kind === 'rect') ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
          else if (p.kind === 'dot') { ctx.beginPath(); ctx.arc(0, 0, p.s / 3, 0, 6.283); ctx.fill(); }
          else {
            const s = p.s;
            ctx.beginPath();
            ctx.moveTo(0, s * .3);
            ctx.bezierCurveTo(-s * .55, -s * .1, -s * .5, -s * .7, 0, -s * .3);
            ctx.bezierCurveTo(s * .5, -s * .7, s * .55, -s * .1, 0, s * .3);
            ctx.fill();
          }
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';

      if (parts.length || rockets.length || t < fwUntil) requestAnimationFrame(frame);
      else { running = false; ctx.clearRect(0, 0, W, H); }
    }

    // helpers
    const fromEl = (el, n, spread, power) => {
      const r = el.getBoundingClientRect();
      confetti(r.left + r.width / 2, r.top + r.height / 2, n, spread, power);
    };
    const celebrate = () => {
      confetti(W * .5, H * .62, 120, Math.PI * 1.4, 1.1);
      setTimeout(() => confetti(W * .12, H * .8, 80, Math.PI * .7, 1.1), 250);
      setTimeout(() => confetti(W * .88, H * .8, 80, Math.PI * .7, 1.1), 450);
      rain(2600);
      fireworks(7000);
    };

    return { confetti, rain, fireworks, fromEl, celebrate };
  })();


  /* =====================================================
     3. MUSIC PLAYER
     ===================================================== */
  const Music = (() => {
    const audio = $('#bgm'), player = $('#player');
    const playBtn = $('#playBtn'), muteBtn = $('#muteBtn'), text = $('#playerText');
    let available = true, started = false;
    audio.volume = .75;

    function ui() {
      const playing = !audio.paused && !audio.ended;
      player.classList.toggle('is-playing', playing);
      player.classList.toggle('is-muted', audio.muted);
      player.classList.toggle('no-audio', !available);
      playBtn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
      muteBtn.setAttribute('aria-label', audio.muted ? 'Unmute music' : 'Mute music');
      if (!available) text.textContent = 'No song found';
      else if (playing) text.textContent = '♪ Now playing';
      else text.textContent = started ? 'Music paused' : 'Tap play for music';
    }

    async function play() {
      if (!available) return false;
      try { await audio.play(); started = true; ui(); return true; }
      catch (e) { ui(); return false; }
    }
    function toggle() {
      if (!available) { toast('Add a song to assets/music/birthday-song.mp3 🎵'); return; }
      if (audio.paused) play(); else audio.pause();
    }

    audio.addEventListener('play', ui);
    audio.addEventListener('pause', ui);
    audio.addEventListener('error', () => { available = false; ui(); });
    playBtn.addEventListener('click', toggle);
    muteBtn.addEventListener('click', () => {
      if (!available) { toggle(); return; }
      audio.muted = !audio.muted; ui();
    });
    ui();
    return { play };
  })();


  /* =====================================================
     4. OPENING SURPRISE
     ===================================================== */
  const app = $('#app');
  let pendingBirthdayCelebration = false;

  (function intro() {
    const introEl = $('#intro'), gift = $('#introGift'), btn = $('#openBtn');
    let opened = false;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    buildDecor($('#introDecor'), isSmall() ? 9 : 14);
    buildDecor($('#decor'), isSmall() ? 9 : 16);

    btn.addEventListener('click', async () => {
      if (opened) return;
      opened = true;
      btn.disabled = true;
      Music.play();                              // allowed: it happens inside the click
      gift.classList.remove('idle');
      gift.classList.add('shake');
      await sleep(650);
      gift.classList.remove('shake');
      gift.classList.add('open');
      FX.fromEl(gift, 130, Math.PI * 1.5, 1.15);
      await sleep(700);
      FX.fromEl(gift, 80, Math.PI * 1.2, 1);
      await sleep(700);

      app.inert = false;
      introEl.classList.add('leaving');
      document.body.classList.remove('locked');
      window.scrollTo(0, 0);
      document.body.classList.add('entered');
      if (pendingBirthdayCelebration) { pendingBirthdayCelebration = false; setTimeout(FX.celebrate, 700); }
      await sleep(1000);
      introEl.remove();
    });
  })();


  /* =====================================================
     5. NAVIGATION (smooth scroll + active link)
     ===================================================== */
  (function nav() {
    const links = $$('[data-nav]');
    const setActive = id => links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    links.forEach(a => a.addEventListener('click', () => setActive(a.getAttribute('href').slice(1))));
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach(a => { const s = $(a.getAttribute('href')); if (s) io.observe(s); });
  })();


  /* =====================================================
     5b. FINAL SURPRISE — BIRTHDAY CAKE (defined before the countdown uses it)
     ===================================================== */
  const Cake = (() => {
    const cake = $('#cake'), btn = $('#wishBtn'), stage = $('#cakeStage');
    let lit = true;

    function refresh() {
      $('#cakeAge').textContent = S.age;
      $('#finalTitle').textContent = fmt('Happy {ordinal} Birthday, Princess!');
    }
    function blow() {
      lit = false;
      cake.classList.add('blown');
      stage.classList.add('celebrate');
      btn.textContent = 'Light the candles again 🕯️';
      FX.celebrate();
      setTimeout(() => stage.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 300);
    }
    function relight() {
      lit = true;
      cake.classList.remove('blown');
      stage.classList.remove('celebrate');
      btn.textContent = 'Make a Wish ✨';
    }
    btn.addEventListener('click', () => (lit ? blow() : relight()));
    refresh();
    return { refresh };
  })();


  /* =====================================================
     6. COUNTDOWN
     ===================================================== */
  (function countdown() {
    const { month, day, year: birthYear } = CONFIG.birth;
    const grid = $('#cdGrid'), box = $('#cdBirthday'), greet = $('#cdGreeting'), target = $('#cdTarget');
    const els = { days: $('[data-unit="days"]'), hours: $('[data-unit="hours"]'), minutes: $('[data-unit="minutes"]'), seconds: $('[data-unit="seconds"]') };
    const factBorn = $('#factBorn'), factTurning = $('#factTurning');
    let lastMode = null, lastYear = null;

    // Which birthday are we counting to? (rolls over to next year by itself)
    function resolve(t) {
      const y = new Date(t).getFullYear();
      const start = new Date(y, month - 1, day);          // local midnight
      const end = new Date(y, month - 1, day + 1);
      if (t < start.getTime()) return { mode: 'count', target: start, year: y };
      if (t < end.getTime())   return { mode: 'birthday', target: start, year: y };
      return { mode: 'count', target: new Date(y + 1, month - 1, day), year: y + 1 };
    }

    function setNum(key, val) {
      const el = els[key], v = pad(val);
      if (el.textContent !== v) {
        el.textContent = v;
        if (key === 'seconds' && !reduceMotion) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
      }
    }

    function tick() {
      const t = now();
      const r = resolve(t);
      S.year = r.year; S.age = r.year - birthYear;

      if (r.year !== lastYear) {
        lastYear = r.year;
        factBorn.textContent = `Born on ${MONTHS[month - 1]} ${day}, ${birthYear}`;
        target.textContent = `Counting down to ${MONTHS[month - 1]} ${day}, ${r.year}`;
        Cake.refresh();
      }

      if (r.mode === 'birthday') {
        factTurning.textContent = `Turning ${S.age} today!`;
        if (lastMode !== 'birthday') {
          grid.hidden = true; target.hidden = true; box.hidden = false;
          greet.textContent = fmt('Today is your day, {name}! Wishing you the happiest {ordinal} birthday ever. 💗');
          if (lastMode === 'count') FX.celebrate();                 // counted down to zero live
          else if (lastMode === null) {
            if ($('#intro')) pendingBirthdayCelebration = true; else FX.celebrate();
          }
        }
        lastMode = 'birthday';
        return;
      }

      factTurning.textContent = `Turning ${S.age} in ${r.year}`;
      if (lastMode !== 'count') { grid.hidden = false; target.hidden = false; box.hidden = true; }
      lastMode = 'count';

      const diff = Math.max(0, r.target.getTime() - t);
      const secs = Math.floor(diff / 1000);
      setNum('days', Math.floor(secs / 86400));
      setNum('hours', Math.floor(secs % 86400 / 3600));
      setNum('minutes', Math.floor(secs % 3600 / 60));
      setNum('seconds', secs % 60);
    }

    $('#celebrateBtn').addEventListener('click', () => FX.celebrate());
    tick();
    setInterval(tick, 1000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
  })();


  /* =====================================================
     7. PHOTO GALLERY + LIGHTBOX
     ===================================================== */
  (function gallery() {
    const figs = $$('#gallery .polaroid');
    const lb = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCaption'), count = $('#lbCount');
    const items = figs.map(f => ({
      src: $('img', f).getAttribute('src'),
      alt: $('img', f).alt,
      caption: $('figcaption', f).textContent.trim()
    }));
    let index = 0, opener = null, isOpen = false;

    function show(i, animate = true) {
      index = (i + items.length) % items.length;
      const it = items[index];
      const apply = () => {
        img.src = it.src; img.alt = it.alt;
        cap.textContent = it.caption;
        count.textContent = `${index + 1} / ${items.length}`;
        img.classList.remove('swap');
      };
      if (animate && !reduceMotion) { img.classList.add('swap'); setTimeout(apply, 180); } else apply();
    }
    function open(i, from) {
      opener = from || null; isOpen = true;
      show(i, false);
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lb-open');
      $('#lbClose').focus({ preventScroll: true });
    }
    function close() {
      isOpen = false;
      lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lb-open');
      if (opener) opener.focus({ preventScroll: true });
    }

    figs.forEach((f, i) => {
      const b = $('.photo-btn', f);
      b.addEventListener('click', () => open(i, b));
    });
    $('#lbClose').addEventListener('click', close);
    $('#lbPrev').addEventListener('click', () => show(index - 1));
    $('#lbNext').addEventListener('click', () => show(index + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!isOpen) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(index - 1);
      else if (e.key === 'ArrowRight') show(index + 1);
    });
    // swipe on phones
    let sx = 0, sy = 0;
    lb.addEventListener('touchstart', e => { sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY; }, { passive: true });
    lb.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
    }, { passive: true });
  })();


  /* =====================================================
     8. PROGRESS → SECRET SURPRISE UNLOCK
     ===================================================== */
  const Progress = (() => {
    const done = { g1: false, g2: false };
    const gift = $('#secretGift'), btn = $('#secretBtn'), hint = $('#secretHint'), navLink = $('#navSurprise');

    function mark(key) {
      if (!done[key]) {
        done[key] = true;
        $$(`[data-q="${key}"]`).forEach(c => { c.classList.add('done'); $('b', c).textContent = '✓'; });
        if (done.g1 && done.g2) unlock();
        else toast(key === 'g1' ? 'Game 1 complete! Now guess the cute animals 🐼' : 'Animal quiz complete! Now catch some hearts 💗');
      }
    }
    function unlock() {
      gift.classList.remove('locked');
      gift.classList.add('unlocked');
      btn.hidden = false;
      hint.textContent = 'Unlocked! Your brother left something special for you.';
      navLink.classList.add('has-dot');
      toast('🎁 Secret unlocked! Head to the Surprise section.', 5000);
      FX.confetti(window.innerWidth / 2, window.innerHeight * .65, 90, Math.PI * 1.3);
    }

    btn.addEventListener('click', async () => {
      btn.disabled = true;
      gift.classList.remove('unlocked');
      gift.classList.add('shake');
      await sleep(600);
      gift.classList.remove('shake');
      gift.classList.add('open');
      FX.fromEl(gift, 130, Math.PI * 1.5, 1.2);
      FX.fireworks(4500);
      await sleep(1300);
      gift.classList.add('gone');
      btn.hidden = true;
      buildReveal();
      navLink.classList.remove('has-dot');
    });

    function buildReveal() {
      const box = $('#secretReveal');
      box.innerHTML = '';
      const add = (tag, cls, txt) => { const e = document.createElement(tag); e.className = cls; e.textContent = txt; box.appendChild(e); return e; };
      add('h4', 'sr-title', fmt(SECRET.title));
      SECRET.paragraphs.forEach(p => add('p', 'sr-text', fmt(p)));
      const wrap = document.createElement('div'); wrap.className = 'vouchers';
      SECRET.vouchers.forEach(v => {
        const d = document.createElement('div'); d.className = 'voucher';
        [['v-icon', v.icon], ['v-title', fmt(v.title)], ['v-text', fmt(v.text)]].forEach(([c, t]) => {
          const s = document.createElement('span'); s.className = c; s.textContent = t; d.appendChild(s);
        });
        wrap.appendChild(d);
      });
      box.appendChild(wrap);
      add('p', 'sr-sign', fmt(SECRET.signature));
      box.hidden = false;
      box.classList.add('show');
      setTimeout(() => box.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 200);
    }

    return { mark };
  })();


  /* =====================================================
     9. GAME 1 — CATCH THE HEARTS
     ===================================================== */
  (function game1() {
    const arena = $('#arena'), basket = $('#basket'), overlay = $('#arenaOverlay');
    const scoreEl = $('#hScore'), timeEl = $('#hTime'), bestEl = $('#hBest');
    const DURATION = 30;
    const TYPES = [
      { e: '💗', p: 1,  w: 46 },
      { e: '💖', p: 2,  w: 26 },
      { e: '💝', p: 3,  w: 14 },
      { e: '💜', p: 5,  w: 4 },
      { e: '💔', p: -2, w: 10 }
    ];
    let hearts = [], playing = false, score = 0, best = 0;
    let startT = 0, lastT = 0, nextSpawn = 0, raf = 0, W = 0, H = 0, bx = 0, shownTime = -1;

    const bw = () => basket.offsetWidth || 60;
    const measure = () => { const r = arena.getBoundingClientRect(); W = r.width; H = r.height; };
    function setBasket(x) {
      bx = clamp(x, bw() / 2, W - bw() / 2);
      basket.style.transform = `translate3d(${bx - bw() / 2}px,0,0)`;
    }
    function weighted() {
      let r = Math.random() * TYPES.reduce((s, t) => s + t.w, 0);
      for (const t of TYPES) { if ((r -= t.w) < 0) return t; }
      return TYPES[0];
    }

    function showOverlay(html) { overlay.innerHTML = html; overlay.hidden = false; }
    function intro() {
      showOverlay(`
        <p class="ov-title">Ready?</p>
        <p class="ov-text">You have 30 seconds. 💗 = 1 · 💖 = 2 · 💝 = 3 · 💜 = 5.<br>Avoid the broken heart 💔 (−2)!</p>
        <button class="btn btn-primary" type="button" id="g1Start">Start game</button>`);
      $('#g1Start').addEventListener('click', start);
    }

    function spawn(elapsed) {
      const t = weighted();
      const el = document.createElement('span');
      el.className = 'heart'; el.textContent = t.e; el.setAttribute('aria-hidden', 'true');
      const h = { el, t, x: rand(24, W - 24), y: -40, vy: rand(140, 240) * (H / 440) * (1 + elapsed / DURATION * .45) };
      el.style.transform = `translate3d(${h.x - 18}px,${h.y}px,0)`;
      el.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); catchHeart(h); });
      arena.appendChild(el);
      hearts.push(h);
    }

    function pop(x, y, txt, bad) {
      const p = document.createElement('span');
      p.className = 'pop' + (bad ? ' bad' : '');
      p.textContent = txt; p.style.left = x + 'px'; p.style.top = y + 'px';
      arena.appendChild(p);
      setTimeout(() => p.remove(), 850);
    }

    function catchHeart(h) {
      if (h.caught || !playing) return;
      h.caught = true;
      h.el.remove();
      score = Math.max(0, score + h.t.p);
      scoreEl.textContent = score;
      pop(h.x, Math.min(h.y, H - 90), (h.t.p > 0 ? '+' : '') + h.t.p, h.t.p < 0);
      basket.classList.remove('bounce'); void basket.offsetWidth; basket.classList.add('bounce');
    }

    function frame(t) {
      if (!playing) return;
      const dt = Math.min((t - lastT) / 1000, .05); lastT = t;
      const elapsed = (t - startT) / 1000;
      const left = Math.max(0, DURATION - elapsed);
      const sec = Math.ceil(left);
      if (sec !== shownTime) { shownTime = sec; timeEl.textContent = sec; }

      if (t >= nextSpawn && left > .4) {
        spawn(elapsed);
        nextSpawn = t + (650 - 270 * (elapsed / DURATION)) * rand(.8, 1.2);
      }
      const top = H - 62;
      for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        if (h.caught) { hearts.splice(i, 1); continue; }
        h.y += h.vy * dt;
        h.el.style.transform = `translate3d(${h.x - 18}px,${h.y}px,0)`;
        if (h.y + 30 >= top && h.y <= H - 6 && Math.abs(h.x - bx) < bw() / 2 + 8) { catchHeart(h); hearts.splice(i, 1); }
        else if (h.y > H + 10) { h.el.remove(); hearts.splice(i, 1); }
      }
      if (left <= 0) return end();
      raf = requestAnimationFrame(frame);
    }

    function start() {
      measure();
      hearts.forEach(h => h.el.remove()); hearts = [];
      score = 0; scoreEl.textContent = 0; timeEl.textContent = DURATION; shownTime = -1;
      overlay.hidden = true;
      arena.classList.add('playing');
      setBasket(W / 2);
      playing = true;
      startT = lastT = performance.now(); nextSpawn = startT + 300;
      arena.focus({ preventScroll: true });
      raf = requestAnimationFrame(frame);
    }

    function end() {
      playing = false; cancelAnimationFrame(raf);
      arena.classList.remove('playing');
      hearts.forEach(h => h.el.remove()); hearts = [];
      timeEl.textContent = 0;
      best = Math.max(best, score); bestEl.textContent = best;
      const msg = [...HEART_MESSAGES].reverse().find(m => score >= m.min).text;
      showOverlay(`
        <p class="ov-title">Time's up!</p>
        <p class="ov-score">${score}</p>
        <p class="ov-text">${msg}</p>
        <button class="btn btn-primary" type="button" id="g1Again">Play again</button>`);
      $('#g1Again').addEventListener('click', start);
      if (score >= 25) FX.fromEl(overlay, 60, Math.PI * 1.2);
      Progress.mark('g1');
    }

    arena.addEventListener('pointermove', e => { if (playing) setBasket(e.clientX - arena.getBoundingClientRect().left); });
    arena.addEventListener('pointerdown', e => { if (playing) setBasket(e.clientX - arena.getBoundingClientRect().left); });
    arena.addEventListener('keydown', e => {
      if (!playing) return;
      if (e.key === 'ArrowLeft')  { setBasket(bx - 40); e.preventDefault(); }
      if (e.key === 'ArrowRight') { setBasket(bx + 40); e.preventDefault(); }
    });
    window.addEventListener('resize', () => { measure(); if (W) setBasket(bx || W / 2); });
    measure();
    intro();
  })();


  /* =====================================================
     10. GAME 2 — GUESS THE CUTE ANIMAL
     ===================================================== */
  (function game2() {
    const root = $('#quiz');
    let idx = 0, score = 0, locked = false, rounds = [];

    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    const article = n => (/^[aeiou]/i.test(n) ? 'an ' : 'a ') + n;

    // pick random animals and build 4 English choices for each
    function buildRounds() {
      const total = Math.min(ANIMAL_ROUNDS, ANIMALS.length);
      return shuffle([...ANIMALS]).slice(0, total).map(a => {
        const wrong = shuffle(ANIMALS.filter(x => x !== a)).slice(0, 3).map(x => x.name);
        return { animal: a, options: shuffle([a.name, ...wrong]) };
      });
    }

    function intro() {
      root.innerHTML = '';
      const c = mk('div', 'q-center');
      const total = Math.min(ANIMAL_ROUNDS, ANIMALS.length);
      c.append(
        mk('p', 'q-bigpic', '🐼🐰🐧'),
        mk('p', 'ov-title', 'Guess the Cute Animal!'),
        mk('p', 'ov-text', `${total} cute pictures, 4 English names each. Can you guess them all?`)
      );
      const b = mk('button', 'btn btn-primary', 'Start guessing');
      b.type = 'button';
      b.addEventListener('click', () => { idx = 0; score = 0; rounds = buildRounds(); render(); });
      c.append(b);
      root.append(c);
    }

    function render() {
      locked = false;
      const round = rounds[idx], animal = round.animal;
      root.innerHTML = '';
      const prog = mk('div', 'q-progress'); const bar = mk('div', 'q-bar'); prog.append(bar);
      bar.style.width = (idx / rounds.length * 100) + '%';
      requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = ((idx + 1) / rounds.length * 100) + '%'; }));

      const pic = mk('div', 'q-pic', animal.emoji);
      pic.setAttribute('role', 'img');
      pic.setAttribute('aria-label', 'A cute animal. Guess which one!');

      const hintBtn = mk('button', 'q-hint-btn', '💡 Need a hint?'); hintBtn.type = 'button';
      const hint = mk('p', 'q-hint', ''); hint.hidden = true;
      hintBtn.addEventListener('click', () => { hint.textContent = '“' + animal.clue + '”'; hint.hidden = false; hintBtn.hidden = true; });

      const opts = mk('div', 'q-options q-animal-opts');
      const feedback = mk('p', 'q-feedback'); feedback.setAttribute('aria-live', 'polite');
      const next = mk('button', 'btn btn-primary q-next', idx === rounds.length - 1 ? 'See my result' : 'Next animal');
      next.type = 'button'; next.hidden = true;
      next.addEventListener('click', () => { idx++; if (idx >= rounds.length) result(); else render(); });

      round.options.forEach((name, i) => {
        const b = mk('button', 'q-opt'); b.type = 'button';
        b.append(mk('span', 'q-key', 'ABCD'[i]), mk('span', '', name));
        b.addEventListener('click', ev => {
          if (locked) return; locked = true;
          const ok = name === animal.name;
          $$('.q-opt', opts).forEach(bb => {
            bb.disabled = true;
            const n = bb.lastChild.textContent;
            if (n === animal.name) bb.classList.add('correct'); else if (bb !== b) bb.classList.add('dim');
          });
          hintBtn.hidden = true; hint.hidden = true;
          pic.classList.add(ok ? 'is-right' : 'is-wrong');
          if (ok) {
            score++;
            feedback.textContent = `Yes! It's ${article(animal.name)}! ${animal.fun}`;
            const r = b.getBoundingClientRect();
            emojiBurst(ev.clientX || r.left + r.width / 2, ev.clientY || r.top, '💗', 9);
          } else {
            b.classList.remove('dim'); b.classList.add('wrong');
            feedback.textContent = `Oops! It's ${article(animal.name)}. ${animal.fun}`;
          }
          next.hidden = false;
          next.focus({ preventScroll: true });
        });
        opts.append(b);
      });

      root.append(prog, mk('p', 'q-count', `Picture ${idx + 1} of ${rounds.length}`), mk('h4', 'q-text', 'Who is this cutie?'), pic, hintBtn, hint, opts, feedback, next);
    }

    function result() {
      root.innerHTML = '';
      const ratio = score / rounds.length;
      const msg = [...QUIZ_MESSAGES].reverse().find(m => ratio >= m.min).text;
      const c = mk('div', 'q-center');
      const sc = mk('p', 'ov-score', `${score} / ${rounds.length}`);
      const again = mk('button', 'btn btn-primary', 'Play again'); again.type = 'button';
      again.addEventListener('click', intro);
      c.append(mk('p', 'ov-title', 'Your result'), sc, mk('p', 'ov-text', msg), again);
      root.append(c);
      if (ratio >= .7) FX.fromEl(sc, 70, Math.PI * 1.3);
      Progress.mark('g2');
    }

    intro();
  })();


  /* =====================================================
     11. BIRTHDAY LETTER
     ===================================================== */
  (function letter() {
    const env = $('#envelope'), wrap = $('#sheetWrap'), body = $('#letterBody'), skipBtn = $('#skipTyping'), hint = $('#envHint');
    let opened = false, skip = false;

    function open() {
      if (opened) return;
      opened = true;
      env.classList.add('open');
      env.parentElement.classList.add('opened');
      env.setAttribute('aria-expanded', 'true');
      env.removeAttribute('tabindex');
      hint.hidden = true;
      setTimeout(() => { wrap.classList.add('open'); setTimeout(type, reduceMotion ? 0 : 900); }, reduceMotion ? 0 : 1000);
    }

    async function type() {
      const blocks = [{ cls: 'greet', text: LETTER.greeting }, ...LETTER.paragraphs, { cls: 'sign', text: LETTER.signature }];
      const caret = document.createElement('span'); caret.className = 'caret';
      body.innerHTML = '';
      for (const b of blocks) {
        const p = document.createElement('p');
        if (b.cls) p.className = b.cls;
        p.style.whiteSpace = 'pre-line';
        body.appendChild(p);
        const node = document.createTextNode('');
        p.append(node, caret);
        const chars = Array.from(fmt(b.text));
        if (skip || reduceMotion) { node.nodeValue = chars.join(''); continue; }
        // keep the new line visible while it types
        const r = caret.getBoundingClientRect();
        if (r.bottom > window.innerHeight - 120) window.scrollBy({ top: Math.min(160, r.bottom - window.innerHeight + 180), behavior: 'smooth' });
        for (let i = 0; i < chars.length; i++) {
          if (skip) { node.nodeValue = chars.join(''); break; }
          node.nodeValue += chars[i];
          await sleep('.!?,'.includes(chars[i]) ? 140 : 17);
        }
        await sleep(skip ? 0 : 320);
      }
      caret.remove();
      skipBtn.hidden = true;
      FX.confetti(window.innerWidth / 2, window.innerHeight * .75, 50, Math.PI * 1.2, .8);
    }

    skipBtn.addEventListener('click', () => { skip = true; skipBtn.hidden = true; });
    env.addEventListener('click', open);
    env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  })();



})();
