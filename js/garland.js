(() => {
  const host = document.querySelector(".garland");
  if (!host) return;
  const bulbs = [
    [36, 15, 17, "#ff1815"],
    [98, 20, -7, "#ffae15", 0.96],
    [157, 24.8, 9, "#009bff"],
    [211, 25.8, -14, "#ff1768", 0.95],
    [264, 25.5, 4, "#04db80"],
    [328, 22, -22, "#ff7910"],
    [386, 15, -6, "#346aff"],
    [452, 15.7, 6, "#ff2846"],
    [509, 22, 23, "#00c976", 0.96],
    [564, 26, -6, "#ffad15"],
    [618, 27, 6, "#008aff"],
    [674, 27.5, -16, "#ff1513"],
    [724, 25, 8, "#ff9b0a", 0.94],
    [785, 17.6, -11, "#02d892"],
    [873, 15.4, 15, "#ff2577"],
    [931, 19.5, -10, "#147cff"],
    [986, 23, 5, "#ff8411"],
    [1043, 24.6, 19, "#02cb72", 0.97],
    [1103, 24, -8, "#ff180a"],
    [1167, 20.6, -20, "#137aff"],
    [1224, 15.3, 6, "#ffbd22"]
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const random = (lo, hi) => lo + Math.random() * (hi - lo);
  const broken = /* @__PURE__ */ new Set();
  let popSound;
  // Inline the SVG sprite so local file:// browsing can resolve all <use> references.
  const spriteStore = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  spriteStore.setAttribute("aria-hidden", "true");
  spriteStore.setAttribute("width", "0");
  spriteStore.setAttribute("height", "0");
  spriteStore.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
  spriteStore.innerHTML = "<defs>\n    <linearGradient id=\"bakelite\">\n      <stop stop-color=\"#050c0b\"/>\n      <stop offset=\".13\" stop-color=\"#162625\"/>\n      <stop offset=\".29\" stop-color=\"#45544c\"/>\n      <stop offset=\".56\" stop-color=\"#20312f\"/>\n      <stop offset=\".89\" stop-color=\"#060f11\"/>\n      <stop offset=\"1\" stop-color=\"#283431\"/>\n    </linearGradient>\n    <pattern id=\"ribs\" width=\"1.15\" height=\"10\" patternUnits=\"userSpaceOnUse\">\n      <path d=\"M.2 0V10\" stroke=\"#010507\" stroke-width=\".45\" opacity=\".8\"/>\n      <path d=\"M.65 0V10\" stroke=\"#acbda9\" stroke-width=\".23\" opacity=\".56\"/>\n    </pattern>\n    <radialGradient id=\"bloom\">\n      <stop stop-color=\"white\"/>\n      <stop offset=\".09\" stop-color=\"white\" stop-opacity=\".85\"/>\n      <stop offset=\".2\" stop-color=\"white\" stop-opacity=\".41\"/>\n      <stop offset=\".37\" stop-color=\"white\" stop-opacity=\".18\"/>\n      <stop offset=\".64\" stop-color=\"white\" stop-opacity=\".055\"/>\n      <stop offset=\"1\" stop-color=\"white\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <mask id=\"air\" maskUnits=\"userSpaceOnUse\" x=\"-32\" y=\"-17\" width=\"64\" height=\"64\">\n      <circle cy=\"15\" r=\"31\" fill=\"url(#bloom)\"/>\n    </mask>\n    <radialGradient id=\"tint\" cx=\".49\" cy=\".49\" r=\".57\">\n      <stop stop-color=\"#fff\" stop-opacity=\".5\"/>\n      <stop offset=\".39\" stop-color=\"#fff\" stop-opacity=\".07\"/>\n      <stop offset=\".7\" stop-color=\"#140005\" stop-opacity=\".24\"/>\n      <stop offset=\".9\" stop-color=\"#12000a\" stop-opacity=\".64\"/>\n      <stop offset=\"1\" stop-color=\"#14010d\" stop-opacity=\".12\"/>\n    </radialGradient>\n    <radialGradient id=\"hot\">\n      <stop stop-color=\"#fffde1\"/>\n      <stop offset=\".29\" stop-color=\"#fff5c3\" stop-opacity=\".8\"/>\n      <stop offset=\".56\" stop-color=\"#ffe9ad\" stop-opacity=\".37\"/>\n      <stop offset=\"1\" stop-color=\"#fff1d2\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <path id=\"glass\" d=\"M-3.1 7.3C-5 10.1-5.8 13.2-4.6 16.8Q-3.4 20.5-.65 22.8Q.05 23.45.87 22.7C5.7 18.1 6.35 12.8 3.15 7.3Z\"/>\n    <g id=\"socket\">\n      <!-- Пластмассовый патрон, утолщение ободка и тень под ним. -->\n      <path d=\"M-3.3 7.5L-3.6.1Q-3.7-1.6-2-1.6H2Q3.4-1.6 3.4 0L3.55 7.5Z\" fill=\"url(#bakelite)\" stroke=\"#05080b\" stroke-width=\".6\"/>\n      <path d=\"M-3.35-.4H3.2V6H-3.35Z\" fill=\"url(#ribs)\"/>\n      <path d=\"M-3.35-.75Q-1.3-1.45 2.8-1\" fill=\"none\" stroke=\"#a9b5b1\" stroke-width=\".5\" opacity=\".55\"/>\n      <path d=\"M-3.6 5.55L-4.45 7.7Q-.1 8.3 4.4 7.7L3.6 5.55Z\" fill=\"url(#bakelite)\" stroke=\"#020604\" stroke-width=\".35\"/>\n    </g>\n    <g id=\"broken\">\n      <path d=\"M-3 7L-3.7 11.6 -1.6 9.2 -.5 10 1.4 8.4 3.2 10.4 3 7Z\" fill=\"currentColor\" fill-opacity=\".26\" stroke=\"#dfeaff\" stroke-opacity=\".46\" stroke-width=\".5\"/>\n      <path d=\"M-1 8L-1.5 12.5 M.8 8L1 11 2.4 11.8\" fill=\"none\" stroke=\"#978678\" stroke-width=\".6\"/>\n      <use href=\"#socket\"/>\n    </g>\n    <g id=\"lamp\">\n      <use href=\"#glass\" fill=\"currentColor\"/>\n      <use href=\"#glass\" fill=\"url(#tint)\" stroke=\"#0c050c\" stroke-opacity=\".44\" stroke-width=\".45\"/>\n      <path d=\"M-3.5 8Q0 9.5 3.5 8L4.2 6H-4.3Z\" fill=\"#13040c\" opacity=\".64\"/>\n      <use href=\"#socket\"/>\n      <path d=\"M-3.8 7.4Q-.1 7.9 4.1 7.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\".65\" opacity=\".64\"/>\n      <!-- Внутренние выводы и отражения на изогнутом стекле. -->\n      <path d=\"M-1 8L-1.4 12.2 -2 14M.5 8L.7 12.6 1.95 14.3\" stroke=\"#260d0f\" opacity=\".63\" stroke-width=\".46\" fill=\"none\"/>\n      <path d=\"M-3 9Q-5.5 13-3.4 17.4Q-4 14-2.7 11Z\" fill=\"#fffdf3\" opacity=\".55\"/>\n      <path d=\"M2.65 10Q4.95 12.1 3.65 16.6L3.3 12.55Z\" fill=\"#fff\" opacity=\".32\"/>\n      <path d=\"M-2.1 18Q-1.2 20.5.2 21.65M-3 10.7L-3.4 11.9M1.5 9.8L2 11\" fill=\"none\" stroke=\"#fff9ee\" stroke-opacity=\".73\" stroke-width=\".47\"/>\n    </g>\n    <g id=\"light\">      <circle cy=\"15\" r=\"31\" fill=\"currentColor\" mask=\"url(#air)\"/>      <ellipse cy=\"15.3\" rx=\"4.85\" ry=\"5.1\" fill=\"url(#hot)\"/>      <path d=\"M-2.2 13.8L-.5 16.25 .45 14.9 1.6 16.1 2.12 14\" stroke=\"#fff\" stroke-width=\".88\" stroke-linejoin=\"round\" fill=\"none\"/>      <path d=\"M-3.8 14.3L-2.6 15.7M2.9 16.4L3.9 15.2\" stroke=\"#fff9c9\" stroke-width=\".46\"/>\n    </g>\n    <!-- Две жилы немного расходятся у патронов, как у витого шнура. -->\n    <path id=\"wire\" d=\"M0 10 Q37 16 81 19 T151 24 Q177 26.4 205 26 T264 25 Q301 23.7 325 22 T387 15.4 L420 10\n      Q464 17 510 22.6 T591 26.8 Q619 28.5 668 27 Q717 26.2 761 21 T840 10\n      Q874 17.5 915 18.5 Q948 22 979 22.2 Q1026 25.3 1061 24.3 Q1100 25.2 1136 23 T1212 16.5 L1260 10\"/>\n    <path id=\"return\" d=\"M0 11 Q23 10.2 36 15 Q70 21.8 98 18.8 Q118 22.5 157 25.1 Q174 26.8 211 24.5 Q231 27.1 264 26.7 Q309 20.2 328 23.1 Q367 20 386 14 L420 11\n      Q441 11.5 452 16.4 Q478 21 509 20.8 Q533 25.2 564 26.9 Q586 28 618 26.2 Q652 29.5 674 28 Q702 24.1 724 25.1 Q763 23.1 785 16.2 L840 11\n      Q861 11.4 873 15.9 Q907 21.7 931 18.8 Q950 23 986 23.8 Q1024 22.7 1043 25.8 Q1076 24.4 1103 23.3 Q1130 26 1167 21 Q1192 15.9 1224 16.3 L1260 11\"/>\n    <g id=\"hook\">\n      <path d=\"M-5 4V10Q-4 15 0 14Q4 14 5 10V4\" stroke=\"#06070a\" stroke-width=\"2.6\" fill=\"none\"/>\n      <path d=\"M-5 4V10Q-4 14 0 14Q4 14 5 10V4\" stroke=\"#888588\" stroke-width=\".8\" fill=\"none\"/>\n    </g>\n  </defs>\n  <g id=\"cord\">\n    <g fill=\"none\" stroke-linecap=\"round\">\n      <use href=\"#return\" stroke=\"#06090d\" stroke-width=\"2.3\"/>\n      <use href=\"#return\" stroke=\"#535d5c\" stroke-width=\".66\" y=\"-.45\"/>\n      <use href=\"#wire\" stroke=\"#040808\" stroke-width=\"2.25\"/>\n      <use href=\"#wire\" stroke=\"#253734\" stroke-width=\"1.35\"/>\n      <use href=\"#wire\" stroke=\"#afb8ad\" stroke-opacity=\".62\" stroke-width=\".5\" y=\"-.5\"/>\n    </g>\n    <use href=\"#hook\"/><use href=\"#hook\" x=\"420\"/><use href=\"#hook\" x=\"840\"/><use href=\"#hook\" x=\"1260\"/>\n  </g>";
  document.body.append(spriteStore);
  const sprite = "#";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("preserveAspectRatio", "none");
  host.append(svg);
  function part(parent, id) {
    const node = document.createElementNS(svg.namespaceURI, id ? "use" : "g");
    if (id) node.setAttribute("href", sprite + id);
    parent.append(node);
    return node;
  }
  let visible = false;
  let spans = 0;
  let lamps = [];
  const animations = /* @__PURE__ */ new Set();
  function stop(active = animations) {
    for (const animation of active) {
      animation.onfinish = null;
      animation.cancel();
      animations.delete(animation);
    }
  }
  function scatter(hit, color) {
    const box = hit.getBoundingClientRect();
    const originX = box.left + box.width / 2;
    const originY = box.top + box.height / 2;
    const burst = document.createElement("div");
    burst.className = "garland-burst";
    burst.setAttribute("aria-hidden", "true");
    burst.style.color = color;
    const shards = Array.from({ length: 10 }, (_, i) => {
      const shard = document.createElement("i");
      burst.append(shard);
      const angle = (i + Math.random()) * Math.PI / 5;
      const speed = random(70, 145);
      return {
        shard,
        vx: speed * Math.cos(angle),
        vy: speed * Math.sin(angle),
        spin: random(-460, 460),
        size: random(0.5, 1)
      };
    });
    document.body.append(burst);
    const start = performance.now();
    function fall(now) {
      if (reduced.matches || !document.body.classList.contains("snowing")) {
        burst.remove();
        return;
      }
      const t = (now - start) / 1e3;
      const width = burst.clientWidth;
      const height = burst.clientHeight;
      const spread = 1 - Math.exp(-t / 0.7);
      let falling = false;
      for (const { shard, vx, vy, spin, size } of shards) {
        const endX = Math.max(5, Math.min(width - 5, originX + vx * 0.7));
        const x = originX + (endX - originX) * spread;
        const y = originY + vy * t + 600 * t * t;
        shard.style.transform = `translate(${x}px, ${y}px) rotate(${spin * t}deg) scale(${size})`;
        if (y < height + 5) falling = true;
      }
      if (falling) requestAnimationFrame(fall);
      else burst.remove();
    }
    fall(start);
  }
  function makeInteractive(lamp, index) {
    const { pivot, body, mount } = lamp;
    const hit = document.createElementNS(svg.namespaceURI, "circle");
    hit.classList.add("bulb-hit");
    hit.setAttribute("cy", 13);
    hit.setAttribute("r", 15);
    hit.setAttribute("role", "button");
    hit.setAttribute("aria-label", "Лопнуть лампочку " + (index + 1));
    hit.tabIndex = svg.querySelector(".bulb-hit") ? -1 : 0;
    mount.append(hit);
    function pop() {
      if (broken.has(index)) return;
      broken.add(index);
      if (!sheet.src && !reduced.matches) sheet.src = "img/garland-cat.png?v=3";
      if (!reduced.matches) scatter(hit, mount.getAttribute("color"));
      stop(pivot.getAnimations({ subtree: true }));
      body.setAttribute("href", sprite + "broken");
      lamp.light.remove();
      lamp.light = null;
      const focused = document.activeElement === hit && hit.matches(":focus-visible");
      const targets = [...svg.querySelectorAll(".bulb-hit")];
      const pos = targets.indexOf(hit);
      const next = targets[pos + 1] || targets[pos - 1];
      if (next && (hit.tabIndex === 0 || focused)) {
        next.tabIndex = 0;
        if (focused) next.focus({ preventScroll: true });
      }
      hit.remove();
      startRepair();
      popSound.currentTime = 0;
      popSound.play().catch(() => {
      });
    }
    hit.addEventListener("click", pop);
    hit.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (!event.repeat) pop();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const targets = [...svg.querySelectorAll(".bulb-hit")];
        const step = event.key === "ArrowLeft" ? -1 : 1;
        const next = targets[(targets.indexOf(hit) + step + targets.length) % targets.length];
        hit.tabIndex = -1;
        next.tabIndex = 0;
        next.focus({ preventScroll: true });
      }
    });
  }
  function animateLamp({ pivot, light }) {
    if (!light || !visible || reduced.matches || document.hidden) return;
    const angle = random(3, 6);
    const period = random(2600, 4500);
    const swing = pivot.animate([
      { transform: "rotate(-" + angle + "deg)" },
      { transform: "rotate(" + angle + "deg)" }
    ], {
      duration: period / 2,
      delay: -random(0, period),
      direction: "alternate",
      iterations: Infinity,
      easing: "ease-in-out"
    });
    animations.add(swing);
    function dim(delay) {
      if (!light.isConnected) return;
      const fade = light.animate([
        { opacity: 1, easing: "ease-in-out" },
        { opacity: random(0.52, 0.72), easing: "ease-in-out" },
        { opacity: 1 }
      ], { delay, duration: random(1600, 2700) });
      animations.add(fade);
      fade.onfinish = () => {
        animations.delete(fade);
        dim(random(5e3, 15e3));
      };
    }
    dim(random(0, 1e4));
  }
  function motion() {
    stop();
    lamps.forEach(animateLamp);
    repair?.sync();
  }
  const sheet = new Image();
  let repair = null;
  let retired = false;
  function crackedGlass() {
    const glass = document.createElement("canvas");
    glass.className = "garland-glass";
    glass.setAttribute("aria-hidden", "true");
    const w = innerWidth, h = innerHeight;
    const dpr = Math.min(2, devicePixelRatio || 1, Math.sqrt(32e5 / (w * h)));
    glass.width = Math.round(w * dpr);
    glass.height = Math.round(h * dpr);
    const ctx = glass.getContext("2d");
    if (!ctx) return glass;
    ctx.setTransform(dpr, 0, 0, dpr, glass.width / 2, glass.height / 2);
    const unit = Math.min(1.6, Math.max(0.74, Math.min(w, h) / 700));
    const offset = ([x, y], a, r) => [x + r * Math.cos(a), y + r * Math.sin(a)];
    const origin = [0, 0];
    const axis = random(0, Math.PI * 2);
    ctx.lineJoin = "round";
    function facet(a, b, c, alpha, color = "#d9f5ff") {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(...b);
      ctx.lineTo(...c);
      ctx.fill();
    }
    function fissure(a, b, width, light) {
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const length = Math.hypot(dx, dy);
      if (length < 0.1) return;
      const nx = -dy / length, ny = dx / length;
      const point = (t, d) => [a[0] + dx * t + nx * d, a[1] + dy * t + ny * d];
      const path = new Path2D();
      path.moveTo(...a);
      const steps = Math.ceil(length / (9 * unit));
      for (let i = 1; i < steps; i++) {
        path.lineTo(...point(i / steps, random(-0.65, 0.65) * unit));
      }
      path.lineTo(...b);
      ctx.globalAlpha = 0.67;
      ctx.lineWidth = width + 0.75;
      ctx.strokeStyle = "#08091a";
      ctx.stroke(path);
      ctx.save();
      const shift = (nx - ny > 0 ? 1 : -1) * width * 0.73;
      ctx.translate(nx * shift, ny * shift);
      ctx.lineWidth = width;
      ctx.globalAlpha = light;
      ctx.strokeStyle = "#c9e6f9";
      ctx.stroke(path);
      ctx.restore();
      if (Math.random() < light) {
        const t = random(0, 0.68);
        const color = Math.random() < 0.18 ? "#ffebd4" : "#f6ffff";
        facet(
          point(t, shift),
          point(t + random(0.12, 0.32), shift),
          point(t + 0.06, shift * random(1.8, 3.8)),
          random(0.45, 1),
          color
        );
      }
    }
    function split(start, angle, length, width) {
      let a = start;
      for (let i = 0; i < 5; i++) {
        angle += random(-0.19, 0.19);
        const b = offset(a, angle, random(0.11, 0.28) * length);
        fissure(a, b, width * (1 - i * 0.14), random(0.35, 0.95));
        a = b;
      }
    }
    const angles = [
      0,
      0.055,
      0.16,
      0.29,
      0.7,
      1.08,
      1.28,
      1.95,
      2.4,
      2.52,
      2.94,
      3.13,
      3.24,
      3.3,
      3.58,
      4.34,
      4.69,
      5.25,
      5.43,
      5.97
    ];
    const rays = angles.map((angle, i) => {
      const direction = axis + angle + random(-0.023, 0.023);
      const edge = 0.5 * Math.min(w / Math.abs(Math.cos(direction)), h / Math.abs(Math.sin(direction)));
      const end = edge * (i % 3 === 0 ? 1.4 : random(0.35, 1.2));
      const ray = [origin];
      let drift = 0;
      const thickness = random(0.62, 1.18) * Math.sqrt(unit);
      for (let r = 5 * unit; r < end; r += random(3, 9) * unit + r * random(0.08, 0.26)) {
        drift = 0.84 * drift + random(-0.016, 0.016);
        const a = ray[ray.length - 1], b = offset(origin, direction + drift, r);
        const width = thickness * (0.63 + 13 * unit / (r + 14 * unit)) * Math.min(1, (end - r) / (end * 0.22));
        fissure(a, b, width, random(0.32, 0.98));
        ray.push(b);
        if (r > unit * 22 && Math.random() < 0.17) {
          const side = Math.random() < 0.5 ? 1 : -1;
          split(b, direction + side * random(0.12, 0.82), random(0.16, 0.68) * r, width * 0.87);
        }
      }
      return ray;
    });
    rays.forEach((ray, i) => {
      const next = rays[(i + 1) % rays.length];
      for (let j = 1; j < Math.min(ray.length, next.length); j++) {
        if (Math.random() > 2.4 / (j + 1)) continue;
        const a = ray[j], b = next[j];
        const gap = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (gap > 90 * unit) continue;
        const mid = offset([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], axis + angles[i], gap * random(-0.29, 0.21));
        fissure(a, mid, random(0.4, 1), random(0.2, 0.8));
        fissure(mid, b, random(0.35, 0.85), random(0.2, 0.9));
        facet(a, mid, ray[j - 1], random(0.03, 0.44) / Math.sqrt(j) * Math.min(1, 21 / gap));
      }
    });
    for (let i = 0; i < 155; i++) {
      const angle = axis + (i < 50 ? random(-0.5, 0.4) : random(0, 2 * Math.PI));
      const a = offset(origin, angle, unit * random(0.8, 4.8) ** 2);
      const size = unit * random(1, 4) ** 2;
      const b = offset(a, angle + random(-0.36, 0.36), size * (i < 50 ? 2.8 : 1.4));
      const c = offset(a, angle + 1.5, random(0.4, 3.5) * unit);
      facet(a, b, c, random(0.2, 0.85), i % 4 ? "#eefaff" : "#101320");
      if (i < 45) fissure(c, b, random(0.38, 0.86), random(0.5, 1));
    }
    for (let i = 0; i < 180; i++) {
      const a = offset(origin, random(0, 2 * Math.PI), random(0, 3.8) ** 2 * unit);
      const angle = random(0, 2 * Math.PI);
      facet(
        a,
        offset(a, angle, random(0.4, 4) * unit),
        offset(a, angle + 1.5, random(0.5, 2.4) * unit),
        random(0.36, 1),
        i % 7 ? "#f5ffff" : "#2d3556"
      );
    }
    return glass;
  }
  function catReaction() {
    const button = document.createElement("button");
    button.className = "garland-cat";
    button.type = "button";
    button.hidden = true;
    button.setAttribute("aria-label", "Кот-мастер");
    const flight = document.createElement("div");
    flight.className = "garland-flight";
    flight.setAttribute("aria-hidden", "true");
    const wrench = new Image();
    wrench.alt = "";
    wrench.src = "img/garland-wrench.svg?v=2";
    let model, glass, hitSound;
    function prepareWrench() {
      import("./garland-wrench.js?v=2").then(({ getWrench }) => {
        if (button.isConnected) model = getWrench();
      }).catch(() => {
      });
    }
    let taps = 0, time = -1, flinch = 0;
    button.addEventListener("click", () => {
      if (time >= 0 || reduced.matches) return;
      if (!taps && (!model || model.lost())) prepareWrench();
      hitSound ??= new Audio("audio/wrench-impact.mp3?v=1");
      if (++taps === 3) {
        retired = true;
        button.disabled = true;
        glass = crackedGlass();
        taps = 0;
        time = 0;
        flinch = 0;
      } else {
        flinch = 170;
      }
    });
    const release = 455, impact = 1255, drop = 470, exit = 620, fade = 2850;
    function update(dt) {
      flinch = Math.max(0, flinch - dt);
      if (time < 0) return null;
      time += dt;
      if (time < release) return 24 + Math.floor(time / 65);
      const since = time - impact;
      if (since < 0) return 31 + Math.floor(7 * (time - release) / (impact - release));
      if (!glass.isConnected) {
        hitSound.play().catch(() => {
        });
        document.body.append(glass);
      }
      const reveal = Math.min(1, since / 120);
      glass.style.clipPath = reveal < 1 ? `circle(${reveal * 75}% at center)` : "none";
      const progress = Math.max(0, Math.min(1, (since - 850) / (fade - 850)));
      glass.style.opacity = 1 - progress * progress * (3 - 2 * progress);
      if (since >= fade) {
        finishRepair();
        return null;
      }
      if (since < exit) return since < 150 ? 34 : 36;
      return 42 + Math.floor((since - exit) / 31) % 12;
    }
    function draw(left, top, scale) {
      button.hidden = retired;
      button.style.width = 124 * scale + "px";
      button.style.height = 140 * scale + "px";
      button.style.transform = `translate(${left + 36 * scale}px, ${top + 9 * scale}px)`;
      if (time < release) return;
      const recoil = Math.max(0, time - impact);
      if (recoil >= drop) {
        if (flight.isConnected) flight.remove();
        return;
      }
      if (!flight.isConnected) document.body.append(flight);
      const rect = host.getBoundingClientRect();
      const w = innerWidth, h = innerHeight;
      const u = Math.min(1, (time - release) / (impact - release));
      const fall = Math.max(0, (recoil - 65) / (drop - 65));
      const handX = rect.left + left + 52 * scale;
      const handY = rect.top + top + 54 * scale;
      const arc = Math.sin(Math.PI * u);
      const shake = Math.sin(recoil * 0.087) * Math.exp(-recoil / 64);
      const x = handX + (w / 2 - handX) * u - 38 * arc + shake * 11;
      const y = handY + (h / 2 - handY) * u - Math.min(85, h * 0.14) * arc + shake * 16 + Math.max(w, h) * 2.2 * fall * fall;
      const focus = Math.max(w, h) * 0.94;
      const distance = 7 + (focus / scale - 7) * (1 - u) ** 3 + 24 * fall;
      const pivot = -30 * (1 - u * u * (3 - 2 * u));
      const pitch = 0.08 + 0.72 * Math.sin(2 * Math.PI * u) * (1 - u * u) + 0.57 * arc;
      const yaw = 2 * Math.PI * u + 0.36 * arc;
      const roll = -0.58 + 6.8 * (1 - u) - 0.72 * fall;
      if (model && !model.lost()) {
        if (!model.canvas.isConnected) flight.replaceChildren(model.canvas);
        model.draw(w, h, x, y, distance, pitch, yaw, roll, pivot);
      } else {
        if (!wrench.isConnected) flight.replaceChildren(wrench);
        // The SVG fallback has a 24x68 intrinsic size (unlike the full-screen
        // WebGL canvas). Scale it down so it behaves like a small flying wrench
        // instead of expanding into a red full-screen overlay on file:// pages.
        const zoom = focus / (distance - 3.3) * 0.012;
        wrench.style.width = "24px";
        wrench.style.height = "68px";
        wrench.style.transform = `translate(${x}px, ${y}px) perspective(${focus}px) scale3d(${zoom},${zoom},${zoom})
          rotateZ(${-roll}rad) rotateX(${-pitch}rad) rotateY(${yaw}rad) translateY(${18.5 + pivot * 0.92}px)`;
      }
      const close = Math.max(0, 1 - (distance - 7) / 19);
      flight.style.setProperty("--defocus", 1.5 * close + "px");
      flight.style.setProperty("--overscan", 1 + 36 * close / Math.min(w, h));
      flight.style.backgroundColor = "transparent";
    }
    return {
      button,
      update,
      draw,
      hide() {
        flight.remove();
        glass?.remove();
      },
      get leaving() {
        return Math.max(0, time - impact - exit);
      },
      get hop() {
        return 4 * Math.sin(Math.PI * flinch / 170);
      }
    };
  }
  function relight(index) {
    const lamp = lamps[index];
    broken.delete(index);
    lamp.body.setAttribute("href", sprite + "lamp");
    lamp.light = part(lamp.pivot, "light");
    makeInteractive(lamp, index);
    animateLamp(lamp);
  }
  function finishRepair() {
    if (!repair) return;
    cancelAnimationFrame(repair.frame);
    repair.cat.hide();
    repair.cat.button.remove();
    repair.canvas.remove();
    repair = null;
  }
  function startRepair() {
    if (retired || repair || !lamps.length || lamps.some((lamp) => lamp.light)) return;
    const canvas = document.createElement("canvas");
    canvas.className = "garland-repair";
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d");
    const cat = catReaction();
    const job = { canvas, cat, frame: 0, sync };
    repair = job;
    function restore() {
      if (repair !== job) return;
      lamps.forEach((lamp, i) => {
        if (!lamp.light) relight(i);
      });
      finishRepair();
    }
    let index = lamps.length - 1;
    let elapsed = -300, last = 0, fixed = false;
    function sync() {
      cancelAnimationFrame(job.frame);
      if (retired && (reduced.matches || document.hidden)) return finishRepair();
      if (reduced.matches) return restore();
      last = 0;
      if ((visible || retired) && !document.hidden && canvas.isConnected) job.frame = requestAnimationFrame(tick);
      else cat.hide();
    }
    function socket(i) {
      return new DOMPoint(0, 7).matrixTransform(lamps[i].mount.getCTM());
    }
    function tick(now) {
      const dt = last ? Math.min(64, now - last) : 0;
      const reaction = cat.update(dt);
      if (repair !== job) return;
      if (reaction === null) elapsed += dt;
      last = now;
      job.frame = requestAnimationFrame(tick);
      if (elapsed < 0) return;
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      const scale = h / 144;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const height = h + 64;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, height);
      const from = index === lamps.length - 1 ? { x: w + 12, y: 12 } : socket(index + 1);
      const to = index < 0 ? { x: -158 * scale, y: from.y } : socket(index);
      const walk = (from.x - to.x) / (0.32 * scale);
      const progress = Math.min(1, elapsed / walk);
      const x = from.x + (to.x - from.x) * progress;
      const y = from.y + (to.y - from.y) * progress;
      const work = (elapsed - walk) / 510;
      if (index < 0 && progress === 1) {
        finishRepair();
        startRepair();
        return;
      }
      const cycles = Math.max(1, Math.round((from.x - to.x) / (105 * scale)));
      const frame = work < 0 ? (6 + Math.floor(progress * cycles * 12)) % 12 : 12 + Math.min(11, Math.floor(work * 12));
      const pose = reaction ?? frame;
      const base = x - 21 * scale;
      const inset = Math.max(-28 * scale, Math.min(w - 147 * scale, base));
      const turn = reaction === null ? 0 : Math.min(1, (reaction - 23) / 3);
      const left = base + (inset - base) * turn, top = y - 13 * scale - cat.hop;
      if (pose >= 42) {
        const position = left + cat.leaving * Math.max(0.36 * scale, (w - left) / 1950);
        if (position < w) {
          ctx.save();
          ctx.translate(position + 168 * scale, top);
          ctx.scale(-1, 1);
          ctx.drawImage(
            sheet,
            pose % 6 * 168,
            Math.floor(pose / 6) * 160,
            168,
            160,
            0,
            0,
            168 * scale,
            160 * scale
          );
          ctx.restore();
        }
        return;
      }
      cat.draw(left, top, scale);
      ctx.drawImage(
        sheet,
        pose % 6 * 168,
        Math.floor(pose / 6) * 160,
        168,
        160,
        left,
        top,
        168 * scale,
        160 * scale
      );
      if (reaction !== null) return;
      if (work >= 0.5) {
        if (!fixed) {
          relight(index);
          fixed = true;
        }
        const t = Math.min(1, (work - 0.5) * 2);
        ctx.globalAlpha = 1 - t * t;
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3 + 0.28;
          const radius = (8 + 36 * t) * scale;
          const sx = x + radius * Math.cos(a), sy = y + radius * Math.sin(a);
          ctx.fillStyle = i % 2 ? "#fffcec" : "#ffca50";
          ctx.fillRect(sx - 3, sy - 1, 6, 2);
          ctx.fillRect(sx - 1, sy - 3, 2, 6);
        }
        ctx.globalAlpha = 1;
      }
      if (work >= 1) {
        index--;
        elapsed = 0;
        fixed = false;
      }
    }
    if (reduced.matches || !ctx) return restore();
    sheet.decode().then(() => {
      if (repair !== job) return;
      host.append(canvas, cat.button);
      sync();
    }, restore);
  }
  function layout() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    const count = Number(getComputedStyle(host).getPropertyValue("--spans")) || Math.round(width / 420);
    if (count !== spans) {
      if (repair) {
        finishRepair();
        if (!retired) broken.clear();
      }
      stop();
      svg.replaceChildren();
      lamps = [];
      spans = count;
      if (!spans) return;
      popSound ??= new Audio("audio/bulb-pop.mp3?v=1");
      svg.setAttribute("viewBox", "0 0 " + 420 * spans + " 72");
      for (let i = 0; i < spans * 7; i++) {
        const offset = Math.floor(i / bulbs.length) * 1260;
        if (i % bulbs.length === 0) part(svg, "cord").setAttribute("x", offset);
        const [x, y, tilt, color, size = 1] = bulbs[i % bulbs.length];
        const mount = part(svg);
        mount.setAttribute("color", color);
        const pivot = part(mount);
        const body = part(pivot, broken.has(i) ? "broken" : "lamp");
        const lamp = { mount, pivot, body, x: x + offset, y, tilt, size };
        if (!broken.has(i)) {
          lamp.light = part(pivot, "light");
          makeInteractive(lamp, i);
        }
        lamps.push(lamp);
      }
      motion();
    }
    if (!width) return;
    const ratio = 420 * spans * height / (72 * width);
    for (const { mount, x, y, tilt, size } of lamps) {
      mount.setAttribute("transform", `translate(${x} ${y}) scale(${ratio} 1) rotate(${tilt}) scale(${size})`);
    }
    startRepair();
  }
  new ResizeObserver(layout).observe(host);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    motion();
  }).observe(host);
  reduced.addEventListener("change", motion);
  document.addEventListener("visibilitychange", motion);
})();
