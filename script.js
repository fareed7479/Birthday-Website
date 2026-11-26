
const TITLES = ["Lock", "Wait", "Hello", "Yes/No", "Pop", "Cake", "Photos", "Wishes", "Letter", "Promise", "Gift"];
const $ = id => document.getElementById(id);
$("nm").textContent = $("nm2").textContent = $("nm3").textContent = NAME;
$("from").textContent = FROM;

// Synthesized Web Audio Sound Effects (Crisp & Delightful)
let audioCtx;
function getAudioCtx() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

const sfx = {
  tap: () => {
    try {
      const ctx = getAudioCtx(); if (!ctx) return;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.04);
      g.gain.setValueAtTime(0.06, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.05);
    } catch (e) {}
  },
  pop: () => {
    try {
      const ctx = getAudioCtx(); if (!ctx) return;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(650, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.08);
      g.gain.setValueAtTime(0.2, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.09);
    } catch (e) {}
  },
  chime: (major = false) => {
    try {
      const ctx = getAudioCtx(); if (!ctx) return;
      const notes = major ? [523.25, 659.25, 783.99, 1046.50] : [659.25, 830.61, 987.77, 1318.51];
      notes.forEach((f, idx) => {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = f;
        const t = ctx.currentTime + idx * 0.07;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.12, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(t); osc.stop(t + 0.6);
      });
    } catch (e) {}
  },
  fanfare: () => {
    try {
      const ctx = getAudioCtx(); if (!ctx) return;
      const chord = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      chord.forEach((f, idx) => {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = f;
        const t = ctx.currentTime + idx * 0.06;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.1, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(t); osc.stop(t + 0.9);
      });
    } catch (e) {}
  },
  swoosh: () => {
    try {
      const ctx = getAudioCtx(); if (!ctx) return;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.16);
      g.gain.setValueAtTime(0.09, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.18);
    } catch (e) {}
  },
  boing: () => {
    try {
      const ctx = getAudioCtx(); if (!ctx) return;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(240, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(480, ctx.currentTime + 0.12);
      osc.frequency.linearRampToValueAtTime(290, ctx.currentTime + 0.22);
      g.gain.setValueAtTime(0.14, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.26);
    } catch (e) {}
  },
  bad: () => {
    try {
      const ctx = getAudioCtx(); if (!ctx) return;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(160, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.22);
      g.gain.setValueAtTime(0.07, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.24);
    } catch (e) {}
  }
};

const IMG = {
  "g": {
    "laugh": "assets/girl-laugh.webp",
    "grump": "assets/girl-grump.webp",
    "chin": "assets/girl-chin.webp",
    "think": "assets/girl-think.webp",
    "kiss": "assets/girl-kiss.webp",
    "wink": "assets/girl-wink.webp",
    "wow": "assets/girl-wow.webp",
    "cute": "assets/girl-cute.webp"
  },
  "b": {
    "laugh": "assets/boy-laugh.webp",
    "cry": "assets/boy-cry.webp",
    "wow": "assets/boy-wow.webp",
    "smirk": "assets/boy-smirk.webp",
    "wave": "assets/boy-wave.webp",
    "grump": "assets/boy-grump.webp",
    "joy": "assets/boy-joy.webp",
    "heart": "assets/boy-heart.webp"
  }
};
const DEF = [
  ["smirk","think"], ["smirk","cute"], ["wave","laugh"], ["wow","think"],
  ["joy","wink"], ["wow","cute"], ["joy","wink"], ["heart","cute"],
  ["heart","chin"], ["smirk","think"], ["smirk","cute"]
];

document.querySelectorAll(".ted").forEach(t => {
  t.innerHTML = '<img class="av" alt=""><div class="bub">' + t.dataset.say + '</div>';
  const g = document.createElement("img");
  g.className = "av gal";
  g.alt = "";
  t.parentNode.appendChild(g);
});

function say(i, t, b, g) {
  const s = screens[i];
  if (t) s.querySelector(".bub").textContent = t;
  s.querySelector(".av").src = IMG.b[b || DEF[i][0]];
  s.querySelector(".gal").src = IMG.g[g || DEF[i][1]];
}

$("popImg").src = IMG.b.wave;

// Background twinkle dots
for (let i = 0; i < 75; i++) {
  const s = document.createElement("i");
  s.className = "s";
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 4}s;animation-duration:${3 + Math.random() * 3}s`;
  document.body.prepend(s);
}

const screens = [...document.querySelectorAll(".screen")], nav = $("nav");
TITLES.forEach((t, i) => {
  const b = document.createElement("button");
  b.textContent = t;
  b.className = "pg";
  b.onclick = () => { sfx.tap(); show(i); };
  nav.appendChild(b);
});

let typed, timers = [];
function show(i) {
  timers.forEach(clearTimeout); timers = []; clearInterval(typed);
  screens.forEach((s, k) => s.classList.toggle("on", k === i));
  say(i, screens[i].querySelector(".ted").dataset.say);
  const pgs = [...nav.querySelectorAll(".pg")];
  pgs.forEach((b, k) => b.classList.toggle("on", k === i));
  pgs[i].scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  $("wish").classList.remove("on");
  document.querySelectorAll(".balloon,.fall").forEach(e => e.remove());

  if (i === 2) balloons();
  if (i === 3) {
    const n = $("no"); n.style.cssText = ""; n.textContent = "No"; nn = 0; $("yes").style.transform = "";
  }
  if (i === 4) {
    popped = 0; $("cnt").textContent = "0/4 popped"; $("toCake").hidden = true;
    document.querySelectorAll("#bgrid .cell").forEach(c => {
      c.classList.remove("on");
      c.querySelector(".bl").classList.remove("pop");
    });
  }
  if (i === 5) startCake();
  if (i === 7) {
    $("wb").classList.remove("on");
    later(() => $("wb").classList.add("on"), 200);
  }
  if (i === 8) { sparkles(); resetEnv(); }
  if (i === 9) {
    if (sealed >= total) {
      const tg = $("toGift");
      if (tg) tg.hidden = false;
    }
  }
}

document.querySelectorAll("[data-go]").forEach(b => {
  b.onclick = () => { sfx.tap(); show(+b.dataset.go); };
});

const later = (f, ms) => timers.push(setTimeout(f, ms));

function balloons() {
  const c = ["#ffd66b", "#ff8fa3", "#72e4ca", "#c39bd3"];
  for (let i = 0; i < 9; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.cssText = `left:${5 + Math.random() * 88}%;background:${c[i % 4]};animation-duration:${8 + Math.random() * 6}s;animation-delay:${-Math.random() * 10}s`;
    screens[2].appendChild(b);
  }
}

function sparkles() {
  for (let i = 0; i < 14; i++) {
    const h = document.createElement("span");
    h.className = "fall";
    h.textContent = Math.random() > 0.4 ? "✦" : "💖";
    h.style.cssText = `left:${Math.random() * 100}%;font-size:${12 + Math.random() * 16}px;animation-duration:${6 + Math.random() * 7}s;animation-delay:${-Math.random() * 8}s`;
    screens[8].appendChild(h);
  }
}

function typeMsg() {
  const el = $("msg"); el.textContent = ""; let n = 0;
  typed = setInterval(() => {
    el.textContent = MESSAGE.slice(0, ++n);
    if (n % 4 === 0) sfx.tap();
    if (n >= MESSAGE.length) clearInterval(typed);
  }, 40);
}

// Secret Lock Screen
let code = "";
const dials = $("dials");
function drawDots() {
  dials.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    const d = document.createElement("i");
    d.className = "dot" + (i < code.length ? " f" : "");
    dials.appendChild(d);
  }
}
drawDots();

function key(k) {
  if (code.length >= 4 && k !== "x") return;
  sfx.tap();
  code = k === "x" ? code.slice(0, -1) : code + k;
  drawDots();
  if (code.length === 4) setTimeout(check4, 220);
}

function check4() {
  if (code === CODE) {
    sfx.chime(true);
    $("lock").classList.add("open");
    say(0, "Unlocked! Come in!", "laugh", "laugh");
    confetti();
    later(() => show(1), 1800);
  } else {
    sfx.bad();
    dials.classList.add("bad", "shake");
    say(0, "Nope! Try again.", "cry", "grump");
    later(() => {
      dials.classList.remove("bad", "shake");
      code = "";
      drawDots();
    }, 650);
  }
}

["1","2","3","4","5","6","7","8","9","","0","x"].forEach(k => {
  if (!k) { $("pad").appendChild(document.createElement("span")); return; }
  const b = document.createElement("button");
  b.textContent = k === "x" ? "⌫" : k;
  b.onclick = () => key(k);
  $("pad").appendChild(b);
});

$("hint").onclick = () => { sfx.tap(); $("hintTxt").textContent = HINT; };
addEventListener("keydown", e => {
  if (!screens[0].classList.contains("on")) return;
  if (/^\d$/.test(e.key)) key(e.key);
  if (e.key === "Backspace") key("x");
});

// Cake Screen
const cw = $("candles");
for (let i = 0; i < 3; i++) {
  const c = document.createElement("div");
  c.className = "candle";
  c.innerHTML = '<div class="flame"></div><div class="smoke"></div>';
  c.onclick = () => {
    if (!cw.classList.contains("show") || c.classList.contains("out")) return;
    sfx.chime();
    c.classList.add("lit");
    if ([...cw.children].every(x => x.classList.contains("lit"))) {
      $("cakeTitle").textContent = "Make a wish…";
      say(5, "Make a wish!", "smirk", "kiss");
      $("cakeHint").textContent = "Blow into your mic, or tap the button.";
      $("blow").hidden = false;
      listen();
    }
  };
  cw.appendChild(c);
}

function startCake() {
  cw.classList.remove("show");
  [...cw.children].forEach(c => c.className = "candle");
  $("blow").hidden = $("toPhotos").hidden = true;
  $("spr").style.opacity = 0;
  $("cakeTitle").textContent = "Pouring the good stuff…";
  $("cakeHint").textContent = "";
  ["rv", "sd", "so"].forEach(id => $(id).beginElement());
  later(() => {
    $("spr").style.opacity = 1;
    $("cakeTitle").textContent = "Made with a pure heart, for you";
  }, 3000);
  later(() => {
    cw.classList.add("show");
    $("cakeHint").textContent = "Tap each candle to light it.";
  }, 4000);
}

let done = false;
function out() {
  if (done) return;
  done = true;
  sfx.swoosh();
  sfx.fanfare();
  [...cw.children].forEach(c => {
    c.classList.remove("lit");
    c.classList.add("out");
  });
  $("cakeTitle").textContent = "Wish made!";
  $("cakeHint").textContent = "Now, party time.";
  say(5, "Yaaay!", "joy", "laugh");
  $("blow").hidden = true;
  confetti();
  $("wish").classList.add("on");
  later(() => {
    $("wish").classList.remove("on");
    $("toPhotos").hidden = false;
  }, 3600);
  later(() => done = false, 1500);
}
$("blow").onclick = () => { sfx.tap(); out(); };

async function listen() {
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ac = new AudioContext(), an = ac.createAnalyser();
    ac.createMediaStreamSource(s).connect(an);
    const d = new Uint8Array(an.fftSize);
    const t = setInterval(() => {
      an.getByteTimeDomainData(d);
      let m = 0;
      d.forEach(v => m = Math.max(m, Math.abs(v - 128)));
      if (m > 70) {
        clearInterval(t);
        s.getTracks().forEach(x => x.stop());
        out();
      }
    }, 80);
  } catch (e) {}
}

// Memories / 3D Polaroid stack
const stack = $("stack"); let idx = 0;
CAPS.forEach((c, i) => {
  const p = document.createElement("div");
  p.className = "pol";
  p.style.zIndex = 10 - i;
  p.style.rotate = (i % 2 ? 3 : -3) + "deg";
  p.innerHTML = `<div class="ph"><img src="${PHOTOS[i] || ""}" alt="" onerror="this.remove()">Photo ${i + 1}</div><div class="cap">${c}</div>`;
  p.onclick = () => {
    if (i !== idx) return;
    sfx.swoosh();
    p.classList.add("gone");
    idx++;
    $("count").textContent = idx < CAPS.length ? `${CAPS.length - idx} more` : "that’s all of them";
    if (idx >= CAPS.length) {
      sfx.chime(true);
      $("toLetter").hidden = false;
    }
  };
  stack.appendChild(p);
});

// Interactive perspective tilt on hover for Polaroid stack
stack.addEventListener("pointermove", e => {
  const topPol = stack.querySelector(".pol:not(.gone)");
  if (!topPol) return;
  const rect = topPol.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;
  topPol.style.transform = `perspective(600px) rotateY(${px * 16}deg) rotateX(${-py * 16}deg) translateY(-6px) scale(1.02)`;
});
stack.addEventListener("pointerleave", () => {
  const topPol = stack.querySelector(".pol:not(.gone)");
  if (topPol) topPol.style.transform = "";
});

// Promises Screen
let sealed = 0; const total = MINE.length + YOURS.length;
const pCount = $("pCount");
function updatePCount() {
  if (pCount) {
    pCount.textContent = sealed < total ? `Tap each one to seal it (${sealed}/${total})` : "All promises sealed forever! 💖";
  }
}
updatePCount();

function sealAllPromises() {
  document.querySelectorAll(".pr").forEach(b => {
    if (!b.classList.contains("sealed")) {
      b.classList.add("sealed");
      const icon = b.querySelector("i");
      if (icon) icon.textContent = "✓";
      sealed++;
    }
  });
  updatePCount();
  say(9, "Sealed forever!", "joy", "laugh");
  sfx.fanfare();
  confetti();
  const tg = $("toGift");
  if (tg) {
    tg.hidden = false;
    tg.classList.add("pulse-gold");
    setTimeout(() => tg.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
  }
}

if (pCount) {
  pCount.onclick = () => {
    if (sealed < total) sealAllPromises();
  };
}

[["g1", MINE], ["g2", YOURS]].forEach(([g, arr]) => arr.forEach(t => {
  const b = document.createElement("button");
  b.className = "pr";
  b.innerHTML = "<i></i><span>" + t + "</span>";
  b.onclick = () => {
    if (b.classList.contains("sealed")) return;
    sfx.chime();
    b.classList.add("sealed");
    const icon = b.querySelector("i");
    if (icon) icon.textContent = "✓";
    sealed++;
    updatePCount();
    say(9, 0, 0, "wink");
    if (sealed >= total) {
      say(9, "Sealed forever!", "joy", "laugh");
      sfx.fanfare();
      confetti();
      const tg = $("toGift");
      if (tg) {
        tg.hidden = false;
        tg.classList.add("pulse-gold");
        setTimeout(() => tg.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
      }
    }
  };
  $(g).appendChild(b);
}));

const tg = $("toGift");
if (tg) {
  tg.onclick = (e) => {
    e.stopPropagation();
    sfx.tap();
    show(10);
  };
}

// Gift Box Screen
let gt = 0;
$("box").onclick = () => {
  const bx2 = $("box");
  if (bx2.classList.contains("open")) return;
  gt++;
  sfx.boing();
  $("tapTxt").textContent = gt < 3 ? `tap ${3 - gt} more` : "";
  bx2.classList.remove("wob");
  void bx2.offsetWidth;
  bx2.classList.add("wob");
  if (gt >= 3) {
    sfx.fanfare();
    bx2.classList.add("open");
    $("tapTxt").hidden = true;
    $("rev").classList.add("on");
    say(10, "Surprise!! It’s me!", "laugh", "laugh");
    confetti();
  }
};
$("replay").onclick = () => { sfx.tap(); location.reload(); };

// Confetti System
const cv = $("conf"), cx = cv.getContext("2d");
let parts = [], raf;
function size() { cv.width = innerWidth; cv.height = innerHeight; }
size();
addEventListener("resize", size);

function confetti() {
  const col = ["#ffd66b", "#ff8fa3", "#72e4ca", "#c39bd3", "#ffffff"];
  for (let i = 0; i < 160; i++) {
    parts.push({
      x: cv.width / 2,
      y: cv.height * 0.45,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 15 - 4,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      r: Math.random() * 6,
      c: col[i % col.length]
    });
  }
  cancelAnimationFrame(raf);
  (function f() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach(p => {
      p.vy += 0.28;
      p.x += p.vx;
      p.y += p.vy;
      p.r += 0.15;
      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.r);
      cx.fillStyle = p.c;
      cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cx.restore();
    });
    parts = parts.filter(p => p.y < cv.height + 20);
    if (parts.length) raf = requestAnimationFrame(f);
  })();
}

// Cake Backdrop Halo & Sprinkles
const ck = document.querySelector(".cake"), hl = document.createElement("div");
hl.className = "halo";
ck.prepend(hl);
[[-34,24,22,0],[252,38,28,1],[-18,170,16,2],[266,156,20,3],[34,-18,14,1],[214,-14,18,0],[118,232,14,2],[236,206,16,3]].forEach(([x,y,z,c], i) => {
  const d = document.createElement("i");
  d.className = "drop";
  d.style.cssText = `left:${x}px;top:${y}px;width:${z}px;height:${z}px;background:${["#ecd3b8","#dcb896","#f4e0c9","#caa07f"][c]};animation-delay:${-i * 0.6}s`;
  ck.appendChild(d);
});

// Bunting Ribbon
function bunt() {
  const w = innerWidth, c = ["#ffd66b", "#ff8fa3", "#72e4ca", "#c39bd3"];
  let h = `<path d="M0 6Q${w / 2} 30 ${w} 6" fill="none" stroke="#ffd66b" stroke-opacity=".45" stroke-width="1.5"/>`;
  for (let x = 14, i = 0; x < w - 20; x += 38, i++) {
    const y = 6 + 24 * Math.sin(Math.PI * x / w) * 1.0;
    h += `<path d="M${x} ${y}h26l-13 28z" fill="${c[i % 4]}" fill-opacity=".85"/>`;
  }
  $("bunt").innerHTML = h;
}
bunt();
addEventListener("resize", bunt);

// Dynamic Ambient Bokeh Canvas & Pointer Fairy Dust Canvas
const bg = $("bg"), bx = bg.getContext("2d");
const fCv = $("fairy"), fCx = fCv.getContext("2d");
let W, H, orbs = [], fairySparks = [], mx = -999, my = -999;
const CL = ["255,214,107", "255,143,163", "114,228,202", "195,155,211"];

function rs() {
  W = bg.width = fCv.width = innerWidth;
  H = bg.height = fCv.height = innerHeight;
}
rs();
addEventListener("resize", rs);

for (let i = 0; i < 34; i++) {
  orbs.push({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 10 + Math.random() * 38,
    v: 0.12 + Math.random() * 0.35,
    c: CL[i % CL.length],
    a: 0.05 + Math.random() * 0.1,
    p: Math.random() * 6
  });
}
const flk = Array.from({ length: 30 }, (_, i) => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  v: 0.4 + Math.random() * 0.6,
  p: Math.random() * 6,
  r: Math.random() * 6,
  c: CL[i % CL.length]
}));

function addFairySpark(x, y, count = 2) {
  for (let i = 0; i < count; i++) {
    fairySparks.push({
      x: x + (Math.random() - 0.5) * 12,
      y: y + (Math.random() - 0.5) * 12,
      vx: (Math.random() - 0.5) * 1.6,
      vy: (Math.random() - 0.5) * 1.6 - 0.4,
      size: 2 + Math.random() * 3,
      alpha: 1,
      decay: 0.02 + Math.random() * 0.025,
      c: CL[Math.floor(Math.random() * CL.length)]
    });
  }
}

function loop(t) {
  bx.clearRect(0, 0, W, H);
  fCx.clearRect(0, 0, W, H);

  // Floating ambient micro-flakes
  flk.forEach(f => {
    f.y += f.v;
    f.x += Math.sin(t / 900 + f.p) * 0.5;
    f.r += 0.03;
    if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
    bx.save();
    bx.translate(f.x, f.y);
    bx.rotate(f.r);
    bx.fillStyle = `rgba(${f.c},.35)`;
    bx.fillRect(-2, -4, 4, 8);
    bx.restore();
  });

  // Ambient Bokeh Orbs
  orbs.forEach(o => {
    o.y -= o.v;
    o.x += Math.sin(t / 2000 + o.p) * 0.3;
    const dx = o.x - mx, dy = o.y - my, d = Math.hypot(dx, dy);
    if (d < 140) { o.x += dx / d * 1.4; o.y += dy / d * 1.4; }
    if (o.y < -50) { o.y = H + 50; o.x = Math.random() * W; }
    const g = bx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
    g.addColorStop(0, `rgba(${o.c},${o.a * 2})`);
    g.addColorStop(1, `rgba(${o.c},0)`);
    bx.fillStyle = g;
    bx.beginPath();
    bx.arc(o.x, o.y, o.r, 0, 7);
    bx.fill();
  });

  // Fairy dust sparkles
  fairySparks = fairySparks.filter(s => s.alpha > 0);
  fairySparks.forEach(s => {
    s.x += s.vx;
    s.y += s.vy;
    s.alpha -= s.decay;
    fCx.save();
    fCx.beginPath();
    fCx.arc(s.x, s.y, s.size * Math.max(0.1, s.alpha), 0, Math.PI * 2);
    fCx.fillStyle = `rgba(${s.c},${Math.max(0, s.alpha)})`;
    fCx.shadowColor = `rgba(${s.c},0.8)`;
    fCx.shadowBlur = 8;
    fCx.fill();
    fCx.restore();
  });

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

addEventListener("pointermove", e => {
  mx = e.clientX;
  my = e.clientY;
  $("glow").style.setProperty("--x", mx + "px");
  $("glow").style.setProperty("--y", my + "px");
  addFairySpark(mx, my, 2);
});

addEventListener("pointerdown", e => {
  addFairySpark(e.clientX, e.clientY, 12);
});

// Countdown
function tick() {
  const d = Math.max(0, BDAY - Date.now()) / 1000;
  const v = [d / 86400, d / 3600 % 24, d / 60 % 60, d % 60].map(x => String(Math.floor(x)).padStart(2, "0"));
  $("cd").innerHTML = ["days", "hrs", "min", "sec"].map((l, i) => `<div><b>${v[i]}</b><span>${l}</span></div>`).join("");
}
tick();
setInterval(tick, 1000);

// Yes / No Screen
$("ynB").src = IMG.b.laugh; $("ynG").src = IMG.g.laugh; $("wImg").src = IMG.g.laugh;
const NOS = ["No", "Nope?", "Sure?", "Think again!", "Pretty please?", "Just say yes"];
let nn = 0;
function dodge(e) {
  e.preventDefault();
  sfx.bad();
  nn++;
  const n = $("no");
  n.style.position = "fixed";
  n.textContent = NOS[nn % NOS.length];
  n.style.left = (20 + Math.random() * (innerWidth - 140)) + "px";
  n.style.top = (130 + Math.random() * (innerHeight - 300)) + "px";
  $("yes").style.transform = `scale(${Math.min(1 + nn * 0.1, 1.8)})`;
  say(3, ["Hey!", "Rude!", "Ouch…", "Come on!"][nn % 4], "grump", "grump");
}
["pointerenter", "pointerdown", "click"].forEach(ev => $("no").addEventListener(ev, dodge));
$("yes").onclick = () => {
  sfx.chime(true);
  say(3, "Knew it!", "laugh", "laugh");
  confetti();
  later(() => show(4), 1100);
};

// Balloons Minigame
const BC = ["#ffd66b", "#ff8fa3", "#72e4ca", "#c39bd3"];
let popped = 0;
POP.forEach((w, i) => {
  const c = document.createElement("div");
  c.className = "cell";
  c.innerHTML = `<div class="bl" style="--c:${BC[i]};animation-delay:${-i * 0.7}s"></div><span class="word">${w}</span>`;
  c.querySelector(".bl").onclick = e => {
    const b = e.currentTarget;
    if (b.classList.contains("pop")) return;
    sfx.pop();
    b.classList.add("pop");
    c.classList.add("on");
    popped++;
    $("cnt").textContent = popped + "/4 popped";
    say(4, popped < 4 ? "Nice!" : "Aww, so true!", popped < 4 ? "joy" : "heart", "wink");
    if (popped === 4) {
      sfx.chime(true);
      confetti();
      $("toCake").hidden = false;
    }
  };
  $("bgrid").appendChild(c);
});

// Wishes Screen
[["l",3],["r",15],["l",34],["r",50],["l",66],["r",82]].forEach(([sd, t], i) => {
  const d = document.createElement("div");
  d.className = "wbub";
  d.textContent = BUBBLES[i];
  d.style.cssText = `${sd === "l" ? "left" : "right"}:0;top:${t}%;transition-delay:${i * 0.3}s;animation-delay:${-i * 0.5}s`;
  $("wb").appendChild(d);
});

// Envelope & Letter
function resetEnv() {
  $("env").classList.remove("open", "gone");
  $("envHint").hidden = false;
  $("lcard").hidden = true;
  $("lnext").hidden = true;
}

$("env").onclick = () => {
  sfx.chime();
  $("env").classList.add("open");
  later(() => {
    $("env").classList.add("gone");
    $("envHint").hidden = true;
    $("lcard").hidden = false;
    $("lnext").hidden = false;
    typeMsg();
  }, 750);
};

// Music Box
const mus = document.createElement("button");
mus.innerHTML = "✨ Music off";
nav.prepend(mus);
let on = false, loopT;
const SEQ = [
  [392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],
  [392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],
  [392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],
  [698,.75],[698,.25],[659,1],[523,1],[587,1],[523,2]
];

function playTune() {
  if (!on) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  let t = ctx.currentTime + 0.1;
  SEQ.forEach(([f, d]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.09, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.48 + 0.35);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + d * 0.48 + 0.4);
    t += d * 0.48;
  });
  loopT = setTimeout(playTune, (t - ctx.currentTime + 1.2) * 1000);
}

mus.onclick = () => {
  on = !on;
  mus.innerHTML = on ? "🎶 Music on" : "✨ Music off";
  if (on) {
    playTune();
  } else {
    clearTimeout(loopT);
  }
};

show(0);
