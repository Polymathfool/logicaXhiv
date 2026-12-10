
  const $ = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Title: one <span> per letter */
  [...'LOGICA × HIV AWARENESS'].forEach((c, i) => {
    const s = document.createElement('span');
    s.textContent = c; s.style.setProperty('--i', i);
    if (c === '×') s.className = 'x';
    $('#title').appendChild(s);
  });

  /* 2. Binary typing + replay */
  const svg = $('#logo');
  function play() {
    document.body.classList.remove('go'); svg.classList.remove('done');
    svg.querySelectorAll('.bin').forEach(t => t.textContent = '');
    void document.body.offsetWidth;                  // restart trick
    document.body.classList.add('go');
    svg.querySelectorAll('.bin').forEach(t => [...t.dataset.bin].forEach((b, i) =>
      setTimeout(() => t.textContent += b, 3300 + i * 70)));
    setTimeout(() => svg.classList.add('done'), 4200);
  }
  svg.addEventListener('click', play); play();

  /* 3. Marquee: duplicate the words so the loop is seamless */
  const words = 'KNOW • TEST • PROTECT • SUPPORT • ';
  $('#track').innerHTML = `<span>${words.repeat(3)}</span><span>${words.repeat(3)}</span>`;

  /* 4. Word-by-word text */
  const intro = $('#intro');
  intro.innerHTML = intro.textContent.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${w}&nbsp;</span>`).join('');

  /* 5. Scroll reveal: fade + shift up, replays when you scroll back */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
    else if (e.boundingClientRect.top > 0) e.target.classList.remove('in');   // left via the bottom
  }), { threshold: .2 });
  document.querySelectorAll('.reveal, .big').forEach(el => io.observe(el));

  /* 6. Progress bar */
  addEventListener('scroll', () => {
    const h = document.documentElement;
    $('#bar').style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight)})`;
  }, { passive: true });

  /* 7. Mouse glow + blob parallax (smoothed) */
  let mx = innerWidth / 2, my = innerHeight / 2, gx = mx, gy = my;
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    const dx = (mx / innerWidth - .5) * 60, dy = (my / innerHeight - .5) * 60;
    $('.b1').style.transform = `translate(${dx}px,${dy}px)`;
    $('.b2').style.transform = `translate(${-dx}px,${-dy}px)`;
  });
  (function loop() {
    gx += (mx - gx) * .12; gy += (my - gy) * .12;
    $('#glow').style.transform = `translate(${gx}px,${gy}px)`;
    requestAnimationFrame(loop);
  })();

  /* 8. 3D tilt on cards */
  document.querySelectorAll('.card').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-6px)`;
    });
    c.addEventListener('mouseleave', () => c.style.transform = '');
  });

  /* 9. Falling binary background */
  const cv = $('#rain'), cx = cv.getContext('2d');
  let cols, drops;
  function size() { cv.width = innerWidth; cv.height = innerHeight; cols = Math.ceil(cv.width / 18); drops = Array(cols).fill(0).map(() => Math.random() * -50); }
  size(); addEventListener('resize', size);
  if (!reduce) setInterval(() => {
    cx.fillStyle = 'rgba(10,6,20,.12)'; cx.fillRect(0, 0, cv.width, cv.height);
    cx.fillStyle = '#b98cff'; cx.font = '14px monospace';
    drops.forEach((y, i) => {
      cx.fillText(Math.random() > .5 ? '1' : '0', i * 18, y * 18);
      drops[i] = y * 18 > cv.height && Math.random() > .975 ? 0 : y + 1;
    });
  }, 70);

 /* ===== HIV QUIZ + COUNTERS (paste at the END of script.js; needs pixel-art.js loaded first) ===== */
const SRC = {
  who:    { name: 'WHO',         url: 'https://www.who.int/news-room/fact-sheets/detail/hiv-aids' },
  hivgov: { name: 'HIV.gov',     url: 'https://www.hiv.gov/hiv-basics/overview/about-hiv-and-aids/how-is-hiv-transmitted' },
  nih:    { name: 'NIH HIVinfo', url: 'https://hivinfo.nih.gov/understanding-hiv/fact-sheets/basics-hiv-prevention' },
  unaids: { name: 'UNAIDS',      url: 'https://www.unaids.org/en/2026-zero-discrimination-day' }
};
const QUESTIONS = [
  { q: 'Can you get HIV from hugging or shaking hands with someone who has HIV?',
    options: ['Yes, any touch can spread it', 'No, casual contact is safe', 'Only if they look sick'], answer: 1,
    why: 'HIV is not spread by hugging, shaking hands, sharing dishes or glasses, or sharing toilets.', src: SRC.hivgov },
  { q: 'HIV and AIDS are exactly the same thing.',
    options: ['True', 'False'], answer: 1,
    why: 'HIV is the virus. AIDS occurs at the most advanced stage of infection, and HIV treatment (ART) prevents progression.', src: SRC.who },
  { q: 'Can mosquitoes pass HIV from one person to another?',
    options: ['Yes', 'No'], answer: 1,
    why: 'HIV is not spread by mosquitoes, ticks or other insects.', src: SRC.hivgov },
  { q: 'How can a person find out their HIV status?',
    options: ['By how they look', 'By taking an HIV test', 'By checking for a fever'], answer: 1,
    why: 'Only a test can show it. Many people with HIV look and feel well. Self-tests exist, and a positive result must be confirmed by a trained health worker.', src: SRC.who },
  { q: 'With treatment, can a person living with HIV have a long, healthy life?',
    options: ['Yes', 'No', 'Only for a few years'], answer: 0,
    why: 'With access to prevention, diagnosis, treatment and care, HIV is a manageable chronic condition and people can live long, healthy lives.', src: SRC.who },
  { q: 'What does U = U (Undetectable = Untransmittable) mean?',
    options: ['Treatment cures HIV completely',
              'A person on effective treatment with an undetectable viral load does not pass HIV to sexual partners',
              'HIV can never be found in a test'], answer: 1,
    why: 'People taking ART who have no evidence of virus in the blood will not pass HIV to their sexual partners. It is not a cure, so treatment must continue.', src: SRC.who },
  { q: 'After a possible exposure to HIV, PEP must be started within...',
    options: ['72 hours', '2 weeks', '1 month'], answer: 0,
    why: 'PEP is a 28-day course of HIV medicine that must start within 72 hours of a possible exposure. It is for emergencies, not for everyday use.', src: SRC.nih },
  { q: 'Is it fair to treat someone differently at school or work because they have HIV?',
    options: ['Yes, to stay safe', 'No, it is stigma, not safety'], answer: 1,
    why: 'Stigma and discrimination keep people away from testing and treatment. HIV is a health condition, not a moral failing.', src: SRC.unaids }
];
const SAFE_SCORE = 6;                                   // this many right = "Safe"
const CHEERS = ['Yes! You nailed it!', 'Correct! I feel safer already!', 'Smart one!', 'Right again!'];
const OOPS   = ['Oops, a myth got me...', 'Not quite, but now you know!', 'Good to learn this one!'];
const THINK  = ['Hmm, what do you think?', 'Take your time!', 'You can do this!'];

const quizEl = $('#quiz'), pipBox = $('#pip-box'), bubble = $('#bubble'), meterFill = $('#meter-fill');
let current = 0, score = 0, locked = false, missed = [], mood = 'happy';
const pick = list => list[Math.floor(Math.random() * list.length)];

/* ---- Pip ---- */
function setMood(m, say) { mood = m; drawPip(m); if (say) bubble.textContent = say; }
function react(cls) { pipBox.classList.remove('jump', 'shake'); void pipBox.offsetWidth; pipBox.classList.add(cls); }
pipBox.addEventListener('animationend', e => {          // let the idle bob resume
  if (e.animationName !== 'bob') pipBox.classList.remove('jump', 'shake');
});
(function blinkLoop() {                                 // blink every few seconds
  if (!reduce) setTimeout(() => {
    drawPip(mood, true); setTimeout(() => drawPip(mood), 140); blinkLoop();
  }, 2500 + Math.random() * 3000);
})();

/* ---- helpers ---- */
function setMeter() { meterFill.style.width = (score / QUESTIONS.length * 100) + '%'; }
function paint(html) {
  quizEl.innerHTML = html;
  quizEl.classList.remove('swap'); void quizEl.offsetWidth; quizEl.classList.add('swap');
}
const srcLink = s => `<a class="src" href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`;

/* ---- screens ---- */
function showStart() {
  current = 0; score = 0; missed = []; setMeter();
  setMood('happy', "Hi! I'm Pip. Answer " + QUESTIONS.length + " questions and let's see how well you know the facts!");
  paint(`<div class="steps px">HIV awareness quiz</div>
         <h3>Ready to test your knowledge?</h3>
         <p class="muted">${QUESTIONS.length} quick questions. Every answer comes with a fact and a link to its source.</p>
         <button class="btn" data-act="begin">Take the quiz</button>`);
}
function showQuestion() {
  locked = false;
  const item = QUESTIONS[current];
  paint(`<div class="steps px">Question ${current + 1} / ${QUESTIONS.length}</div>
         <h3>${item.q}</h3>
         <div class="opts">${item.options.map((o, i) => `<button class="opt" data-opt="${i}">${o}</button>`).join('')}</div>
         <div class="feedback"></div>`);
}
function choose(i) {
  if (locked) return; locked = true;
  const item = QUESTIONS[current], ok = i === item.answer;
  quizEl.querySelectorAll('.opt').forEach((b, n) => {
    b.disabled = true;
    if (n === item.answer) b.classList.add('right'); else if (n === i) b.classList.add('wrong');
  });
  if (ok) { score++; setMeter(); setMood('happy', pick(CHEERS)); react('jump'); }
  else    { missed.push(item);   setMood('worried', pick(OOPS)); react('shake'); }
  const last = current === QUESTIONS.length - 1;
  quizEl.querySelector('.feedback').innerHTML =
    `<p><strong>${ok ? 'Correct!' : 'Not quite.'}</strong> ${item.why}</p>
     ${srcLink(item.src)}<br>
     <button class="btn" data-act="next">${last ? 'See my result' : 'Next question'}</button>`;
}
function showResult() {
  const safe = score >= SAFE_SCORE;
  setMood(safe ? 'safe' : 'worried', safe ? 'Yay! I feel totally safe with you around!' : 'Myths are tricky... want to learn the facts together?');
  react(safe ? 'jump' : 'shake');
  const review = missed.length
    ? `<details class="review" ${safe ? '' : 'open'}><summary>Review what you missed (${missed.length})</summary><ul>
         ${missed.map(m => `<li><b>${m.q}</b><br>${m.options[m.answer]}. ${m.why} ${srcLink(m.src)}</li>`).join('')}</ul></details>` : '';
  paint(`<span class="badge px ${safe ? 'is-safe' : 'is-learn'}">${safe ? 'SAFE' : 'NEEDS A BOOST'}</span>
         <h3 class="score">${score} / ${QUESTIONS.length}</h3>
         <p class="muted">${safe ? "You know your facts. You're helping stop myths and stigma!" : 'No worries, everyone starts somewhere. Check the facts below and try again.'}</p>
         ${review}
         <p class="note">This quiz tests knowledge only. It cannot tell anyone's health status. Only an HIV test can do that.</p>
         <div class="row"><button class="btn" data-act="begin">Try again</button><a class="btn ghost" href="#facts">Read the facts</a></div>`);
  if (safe && !reduce) confetti();
}
function confetti() {                                   // square pixels, to match Pip
  const wrap = $('.quiz-wrap'), colors = ['#8b3dff', '#ff4fb8', '#ffe27a', '#37e0a0', '#7fd6ff'];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.setProperty('--x', (Math.random() * 600 - 300) + 'px');
    c.style.setProperty('--y', (Math.random() * 320 + 60) + 'px');
    c.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
    c.style.background = colors[i % colors.length];
    c.style.animationDelay = (Math.random() * .25) + 's';
    wrap.appendChild(c);
    setTimeout(() => c.remove(), 2400);
  }
}

/* one listener handles every button in the quiz (event delegation) */
quizEl.addEventListener('click', e => {
  const t = e.target.closest('[data-opt], [data-act]');
  if (!t) return;
  if (t.dataset.opt !== undefined) return choose(+t.dataset.opt);
  if (t.dataset.act === 'begin') { current = 0; score = 0; missed = []; setMeter(); setMood('neutral', pick(THINK)); showQuestion(); }
  if (t.dataset.act === 'next')  { current++; setMood('neutral', pick(THINK)); current < QUESTIONS.length ? showQuestion() : showResult(); }
});
showStart();

/* ---- numbers that count up when they appear ---- */
function countUp(el) {
  const to = +el.dataset.to, dec = +(el.dataset.dec || 0), suffix = el.dataset.suffix || '';
  if (reduce) { el.textContent = to.toFixed(dec) + suffix; return; }
  const t0 = performance.now(), dur = 1600;
  (function step(now) {
    const k = Math.min(1, (now - t0) / dur), ease = 1 - Math.pow(1 - k, 3);
    el.textContent = (to * ease).toFixed(dec) + suffix;
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}
const countIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { countUp(e.target); countIO.unobserve(e.target); }
}), { threshold: .6 });
document.querySelectorAll('.count').forEach(el => countIO.observe(el));