(() => {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my;

  addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });

  document.querySelectorAll("a").forEach((el) => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });

  const heroSection = document.querySelector(".hero");
  const heroVideo = document.getElementById("hero-video");
  let heroDuration = 0;
  heroVideo.addEventListener("loadedmetadata", () => {
    heroDuration = heroVideo.duration;
  });
  heroVideo.addEventListener("error", () => {
    heroVideo.style.display = "none";
    document.querySelector(".hero-sticky").style.background =
      "radial-gradient(ellipse 60% 55% at 50% 45%, #1c1c1e 0%, #060606 75%)";
  });

  const peopleVideo = document.querySelector(".people-video");
  peopleVideo.addEventListener("error", () => {
    peopleVideo.style.display = "none";
  });
  document.querySelectorAll(".case-media video").forEach((v) => {
    v.addEventListener("error", () => {
      v.closest(".case-media").style.background =
        "linear-gradient(135deg, #141414 0%, #060606 100%)";
      v.remove();
    });
  });

  document.querySelectorAll(".case").forEach((c) => {
    const v = c.querySelector("video");
    c.addEventListener("mouseenter", () => {
      if (v && v.isConnected) v.play().catch(() => {});
      c.classList.add("reveal");
    });
    c.addEventListener("mouseleave", () => {
      if (v && v.isConnected) v.pause();
      c.classList.remove("reveal");
    });
  });

  const LINE = "We design brands for companies that refuse to be ignored.";
  const typeEl = document.getElementById("typeline");
  let typed = 0;
  function typeTick() {
    if (typed <= LINE.length) {
      typeEl.textContent = LINE.slice(0, typed);
      typed++;
      setTimeout(typeTick, typed < 4 ? 700 : 34 + Math.random() * 40);
    }
  }
  typeTick();

  const kinetic = document.querySelector(".kinetic");
  const words = [...document.querySelectorAll(".kinetic-word")];

  function sectionProgress(el) {
    const rect = el.getBoundingClientRect();
    const total = rect.height - innerHeight;
    if (total <= 0) return 0;
    return Math.min(1, Math.max(0, -rect.top / total));
  }

  function updateKinetic(p) {
    const n = words.length;
    words.forEach((w, i) => {
      const slot = 1 / n;
      const local = (p - i * slot) / slot;
      if (local < -0.15 || local > 1.15) {
        w.style.opacity = "0";
        return;
      }
      const inT = Math.min(1, Math.max(0, local / 0.3));
      const outT = i === n - 1 ? 0 : Math.min(1, Math.max(0, (local - 0.75) / 0.25));
      const scale = 2.6 - inT * 1.6 + outT * -0.35;
      w.style.opacity = String(inT * (1 - outT));
      w.style.transform = `scale(${Math.max(0.6, scale)})`;
      w.style.filter = `blur(${(1 - inT) * 14}px)`;
    });
  }

  function updateHero(p) {
    if (heroDuration && Number.isFinite(heroDuration)) {
      const t = p * heroDuration * 0.98;
      if (Math.abs(heroVideo.currentTime - t) > 0.02) heroVideo.currentTime = t;
    }
    const content = document.querySelector(".hero-content");
    content.style.opacity = String(1 - Math.max(0, (p - 0.65) / 0.35));
    content.style.transform = `translateY(${p * -8}vh)`;
  }

  function frame() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    updateHero(sectionProgress(heroSection));
    updateKinetic(sectionProgress(kinetic));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.__noir = {
    kineticAt(p) {
      updateKinetic(p);
      return words.map((w) => ({
        word: w.textContent,
        opacity: w.style.opacity,
        transform: w.style.transform,
      }));
    },
    heroAt(p) {
      updateHero(p);
      return { duration: heroDuration, currentTime: heroVideo.currentTime };
    },
  };
})();
