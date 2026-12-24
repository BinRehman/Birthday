(() => {
  const quotes = [
    "The universe brought forth perfection today.",
    "May your beautiful aura radiate endlessly.",
    "Daughter Of Kashif — the softest star in Shoaib’s sky.",
    "Today the cosmos saved its favorite chapter for you."
  ];

  const gifts = [
    { emoji: "🌸", title: "warm hugs.", coupon: "🌸 warm hugs coupon!", image: "img/warm-hugs.jpeg" },
    { emoji: "🎁", title: "secret wish.", coupon: "🎁 secret wish coupon!", image: "img/secret-wish.jpeg" },
    { emoji: "💗", title: "infinite love.", coupon: "💗 infinite love coupon!", image: "img/infinite-love.jpeg" }
  ];

  const letter = `To the world, you may just be one single person. But to me, you are my universe, the entire cosmic fabric, the gravity holding everything together and the soft ambient light that makes reality infinitely warm.

Happy Birthday, my absolute favorite adventure.

— Shoaib, for Daughter Of Kashif`;

  const $ = (id) => document.getElementById(id);

  window.addEventListener("load", () => {
    setTimeout(() => $("loader").classList.add("hide"), 1800);
  });

  let qi = 0;
  setInterval(() => {
    qi = (qi + 1) % quotes.length;
    const el = $("heroQuote");
    el.style.opacity = 0;
    setTimeout(() => {
      el.textContent = quotes[qi];
      el.style.opacity = 1;
    }, 280);
  }, 3800);
  $("heroQuote").style.transition = "opacity .28s";

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.width = `${(scrollY / max) * 100}%`;
  });

  $("blowBalloonsBtn").onclick = () => {
    $("balloons").scrollIntoView({ behavior: "smooth" });
  };
  document.querySelectorAll(".next-btn").forEach((btn) => {
    btn.onclick = () => {
      $(btn.dataset.next).scrollIntoView({ behavior: "smooth" });
    };
  });

  const sparkles = $("sparkles");
  const sctx = sparkles.getContext("2d");
  const bits = [];
  function sizeCanvas(c) {
    c.width = innerWidth;
    c.height = innerHeight;
  }
  sizeCanvas(sparkles);
  for (let i = 0; i < 70; i++) {
    bits.push({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 2.2 + 0.4,
      s: Math.random() * 0.6 + 0.15,
      a: Math.random(),
      heart: Math.random() > 0.78
    });
  }
  function drawSparkles() {
    sctx.clearRect(0, 0, sparkles.width, sparkles.height);
    bits.forEach((b) => {
      b.y -= b.s;
      b.a += 0.01;
      if (b.y < -8) {
        b.y = innerHeight + 8;
        b.x = Math.random() * innerWidth;
      }
      sctx.globalAlpha = 0.35 + Math.sin(b.a) * 0.25;
      sctx.fillStyle = b.heart ? "#ff6b9d" : "#fff";
      if (b.heart) {
        sctx.font = `${b.r * 8}px serif`;
        sctx.fillText("♥", b.x, b.y);
      } else {
        sctx.beginPath();
        sctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        sctx.fill();
      }
    });
    requestAnimationFrame(drawSparkles);
  }
  drawSparkles();
  window.addEventListener("resize", () => sizeCanvas(sparkles));

  function burst(x, y, n = 40) {
    const layer = document.createElement("canvas");
    layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:60";
    document.body.appendChild(layer);
    sizeCanvas(layer);
    const ctx = layer.getContext("2d");
    const parts = Array.from({ length: n }, () => ({
      x, y,
      vx: (Math.random() - 0.5) * 8,
      vy: Math.random() * -8 - 2,
      g: 0.18,
      w: Math.random() * 8 + 3,
      h: Math.random() * 5 + 2,
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.3,
      c: ["#ff4d7d", "#ffd166", "#fff", "#c77dff", "#80ed99"][Math.floor(Math.random() * 5)]
    }));
    let frames = 0;
    (function tick() {
      ctx.clearRect(0, 0, layer.width, layer.height);
      parts.forEach((p) => {
        p.vy += p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames++;
      if (frames < 70) requestAnimationFrame(tick);
      else layer.remove();
    })();
  }

  const colors = ["#ff4d7d", "#ff8fb3", "#c77dff", "#ff6b6b", "#f72585"];
  const stage = $("balloonStage");
  let left = 8;
  for (let i = 0; i < 8; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.background = colors[i % colors.length];
    b.style.left = `${8 + (i % 4) * 23 + Math.random() * 6}%`;
    b.style.top = `${10 + Math.floor(i / 4) * 42 + Math.random() * 8}%`;
    b.style.animationDelay = `${i * 0.2}s`;
    b.onclick = (e) => {
      if (b.classList.contains("pop")) return;
      b.classList.add("pop");
      burst(e.clientX, e.clientY, 28);
      left--;
      $("balloonStatus").textContent = left
        ? `${left} balloon${left > 1 ? "s" : ""} still dancing`
        : "Beautiful bursts unlocked — keep scrolling!";
    };
    stage.appendChild(b);
  }

  let blown = false;
  let cut = false;
  $("blowBtn").onclick = blowCandle;
  $("flame").onclick = blowCandle;
  function blowCandle() {
    if (blown) return;
    blown = true;
    $("flame").classList.add("out");
    $("cakeStatus").textContent = "🎂 Phase 2: Cut the cake and serve a slice!";
    $("cutBtn").disabled = false;
    $("knife").classList.add("show");
  }
  $("cutBtn").onclick = cutCake;
  $("cakeBody").onclick = () => { if (blown) cutCake(); };
  function cutCake() {
    if (!blown || cut) return;
    cut = true;
    $("cakeBody").classList.add("sliced");
    $("cakeStatus").textContent = "🎂 Your cake slice is served beautifully! Keep scrolling down to play!";
    burst(innerWidth / 2, innerHeight / 2, 55);
  }

  const noBtn = $("noBtn");
  const yesBtn = $("yesBtn");
  function centerYes() {
    yesBtn.classList.add("covering");
  }
  noBtn.addEventListener("mouseenter", centerYes);
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    centerYes();
  }, { passive: false });
  function sayYes() {
    $("choiceStatus").classList.remove("hidden");
    burst(innerWidth / 2, innerHeight / 2, 70);
  }
  yesBtn.onclick = sayYes;
  noBtn.onclick = (e) => {
    e.preventDefault();
    centerYes();
  };

  const grid = $("giftsGrid");
  gifts.forEach((g) => {
    const el = document.createElement("div");
    el.className = "gift";
    el.innerHTML = `<div class="gift-stage"><div class="reveal"><img src="${g.image}" alt="${g.title}" /></div><div class="lid"></div><div class="box"></div></div><div class="gift-label">${g.emoji} ${g.title}</div>`;
    el.onclick = () => {
      if (el.classList.contains("open")) return;
      el.classList.add("open");
      $("giftStatus").textContent = g.coupon;
      const rect = el.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + 20, 30);
    };
    grid.appendChild(el);
  });

  const canvas = $("scratchCanvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  function paintGold() {
    const card = $("scratchCard");
    canvas.width = card.clientWidth;
    canvas.height = card.clientHeight;
    const grd = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grd.addColorStop(0, "#f3d15a");
    grd.addColorStop(1, "#c9a227");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,.25)";
    for (let i = 0; i < 400; i++) {
      ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1.5, 1.5);
    }
    ctx.fillStyle = "rgba(90, 60, 10, .55)";
    ctx.font = "600 18px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH HERE", canvas.width / 2, canvas.height / 2);
  }
  paintGold();
  let scratching = false;
  function scratchAt(x, y) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }
  function pos(e) {
    const r = canvas.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return { x: t.clientX - r.left, y: t.clientY - r.top };
  }
  canvas.addEventListener("pointerdown", (e) => { scratching = true; canvas.setPointerCapture(e.pointerId); const p = pos(e); scratchAt(p.x, p.y); });
  canvas.addEventListener("pointermove", (e) => { if (!scratching) return; const p = pos(e); scratchAt(p.x, p.y); });
  window.addEventListener("pointerup", () => { scratching = false; });

  function normalize(v) {
    return v.toLowerCase().replace(/[^a-z0-9]/g, "");
  }
  $("vaultBtn").onclick = unlockVault;
  $("vaultKey").addEventListener("keydown", (e) => {
    if (e.key === "Enter") unlockVault();
  });
  function unlockVault() {
    const key = normalize($("vaultKey").value);
    if (key === "2512") {
      $("vaultLock").classList.add("hidden");
      $("vaultLetter").classList.remove("hidden");
      typeLetter(letter, $("letterText"));
      burst(innerWidth / 2, innerHeight / 2, 80);
    } else {
      $("vaultError").classList.remove("hidden");
    }
  }
  function typeLetter(text, el) {
    el.textContent = "";
    let i = 0;
    (function step() {
      el.textContent += text[i] || "";
      i++;
      if (i < text.length) setTimeout(step, 22);
    })();
  }

  const hug = $("hugHeart");
  let hugTimer;
  hug.addEventListener("pointerdown", () => {
    hug.style.transform = "scale(1)";
    let s = 1;
    hugTimer = setInterval(() => {
      s += 0.04;
      hug.style.transform = `scale(${Math.min(s, 1.8)})`;
      if (s > 1.55) $("hugStatus").textContent = "Hug delivered from Shoaib ♥";
    }, 40);
  });
  ["pointerup", "pointerleave"].forEach((ev) =>
    hug.addEventListener(ev, () => {
      clearInterval(hugTimer);
      hug.style.transform = "";
    })
  );

  const fw = $("fireworks");
  const fctx = fw.getContext("2d");
  const rockets = [];
  function resizeFw() {
    fw.width = fw.parentElement.clientWidth;
    fw.height = fw.parentElement.clientHeight;
  }
  resizeFw();
  window.addEventListener("resize", resizeFw);
  function launchRocket() {
    rockets.push({
      x: Math.random() * fw.width,
      y: fw.height,
      vy: -(Math.random() * 4 + 5),
      exploded: false,
      color: colors[Math.floor(Math.random() * colors.length)],
      sparks: []
    });
  }
  function fireworksLoop() {
    fctx.clearRect(0, 0, fw.width, fw.height);
    rockets.forEach((r) => {
      if (!r.exploded) {
        r.y += r.vy;
        fctx.fillStyle = r.color;
        fctx.beginPath();
        fctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        fctx.fill();
        if (r.y < fw.height * (0.2 + Math.random() * 0.25)) {
          r.exploded = true;
          for (let i = 0; i < 36; i++) {
            const a = (i / 36) * Math.PI * 2;
            const sp = Math.random() * 3 + 1;
            r.sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1 });
          }
        }
      } else {
        r.sparks.forEach((s) => {
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.04;
          s.life -= 0.016;
          fctx.globalAlpha = Math.max(s.life, 0);
          fctx.fillStyle = r.color;
          fctx.beginPath();
          fctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
          fctx.fill();
          fctx.globalAlpha = 1;
        });
      }
    });
    requestAnimationFrame(fireworksLoop);
  }
  fireworksLoop();
  let fwOn = false;
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !fwOn) {
      fwOn = true;
      setInterval(launchRocket, 420);
    }
  }, { threshold: 0.4 });
  io.observe($("finale"));
  $("replayFireworks").onclick = () => {
    for (let i = 0; i < 8; i++) setTimeout(launchRocket, i * 80);
    burst(innerWidth / 2, innerHeight / 2, 90);
  };

  let audioCtx;
  let musicOn = false;
  let musicNodes = [];
  $("musicBtn").onclick = async () => {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") await audioCtx.resume();
    musicOn = !musicOn;
    $("musicBtn").classList.toggle("on", musicOn);
    $("musicBtn").textContent = musicOn ? "♫" : "♪";
    if (musicOn) startPad();
    else stopPad();
  };
  function startPad() {
    const notes = [261.63, 329.63, 392, 523.25];
    notes.forEach((freq, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      g.gain.value = 0.03;
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start();
      const lfo = audioCtx.createOscillator();
      const lg = audioCtx.createGain();
      lfo.frequency.value = 0.12 + i * 0.04;
      lg.gain.value = 0.012;
      lfo.connect(lg);
      lg.connect(g.gain);
      lfo.start();
      musicNodes.push(o, lfo);
    });
  }
  function stopPad() {
    musicNodes.forEach((n) => { try { n.stop(); } catch (_) {} });
    musicNodes = [];
  }
})();
