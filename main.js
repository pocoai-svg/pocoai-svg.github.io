// メインの3本（自信のある順）
const WORKS = [
  {
    id: "0QFnn4Zwbas",
    title: "近未来怪談",
    en: "Near-Future Ghost Stories",
    genre: "SFホラーコメディ",
    meta: ["SFホラーコメディ", "約20分", "2026年", "17.5万回再生"],
    text: "舞台は、AIやロボットが暮らしに溶け込んだ10〜20年後の日本。呪いのビデオ、呪いのメールと時代ごとに形を変えてきた「呪い」は、この未来でどんな姿になるのか。「AI暴走防止法」や未来の認証システムなど、本当にありそうな技術や制度を細かく作り込んだ、少し不気味で、どこか笑えるホラーコメディです。",
    badges: [],
    credit: "企画・脚本・監督・映像制作：ポコAI",
  },
  {
    id: "QBGAx-BzWI8",
    title: "ラブ&イーツ",
    en: "LOVE & EATS",
    genre: "ブラックラブコメ",
    meta: ["ブラックラブコメ", "約23分", "2026年", "5万回再生"],
    text: "人生を終わらせるために樹海へ来た青年・ユウタ。そこで出会ったのは、人間を「食べ物」として見る化け物だった。どうせ死ぬなら、死ぬ気でナンパでもしてみるか――。すべてを諦めたからこそ踏み出した一歩が、ユウタの日々を少しずつ変えていく。社会からはみ出した2人の、ブラック“ラブ”コメディです。",
    badges: [{ label: "GMO Design Award 2026 ビジュアル部門 入選（最終審査中）", award: true, mark: "入選作" }],
    credit: "企画・脚本・演出・編集・制作：ポコAI",
    // 場面写真は本人が選んだカットを使う
    scenes: [1, 2, 3, 4].map((n) => `media/love-eats-${n}.jpg`),
  },
  {
    id: "572PV2E6ZXA",
    title: "アースジャック",
    en: "EARTH JACK — Episode 1",
    genre: "SFアクション",
    meta: ["第1話", "SFアクション・頭脳戦", "約15分", "2026年"],
    text: "世界征服を目指す青年トーイチと、彼が作ったAI「ポコちゃん」。世界規模のサイバー攻撃を始めたトーイチたちの前に、地球侵略をたくらむ宇宙人が現れ、計画が狂い始める。世界征服をねらうトーイチたち、宇宙人、そして人類。目的も力も違う三つの勢力がさぐり合う、三つ巴の頭脳戦です。",
    badges: [{ label: "COLOTEK AIアニメコンテスト Best Story賞", award: true, mark: "受賞作" }],
    credit: "制作：ポコAI",
    // 場面写真は本人が選んだ2枚を先に、宇宙人の場面を外して残り2枚
    scenes: [1, 2, 3, 4].map((n) => `media/earth-jack-${n}.jpg`),
  },
];

const thumb = (id, size) => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
// YouTube が作る本編の場面写真（1〜3枚目）
const frames = (id, size) => [1, 2, 3].map((n) => thumb(id, `${size}${n}`));
// 作品ごとの場面写真（指定があればそれを、なければ YouTube の場面写真を使う）
const scenesOf = (w, size) => w.scenes || frames(w.id, size);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function embed(id, title) {
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
  f.title = title;
  f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  f.allowFullscreen = true;
  return f;
}

function thumbImg(id, alt) {
  const img = document.createElement("img");
  img.src = thumb(id, "maxresdefault");
  img.alt = alt;
  img.draggable = false;
  img.addEventListener("error", () => { img.src = thumb(id, "hqdefault"); }, { once: true });
  return img;
}

// ---- いちばん上：3本を並べて、選ぶと大きく表示 ----
(function pickup() {
  const player = document.querySelector("[data-player]");
  const info = document.querySelector("[data-info]");
  const selector = document.querySelector("[data-selector]");
  const ambient = document.querySelector("[data-ambient]");

  let index = 0;
  let playing = false;

  const layers = WORKS.map((w) => {
    const l = el("div", "layer");
    l.style.backgroundImage = `url(${thumb(w.id, "hqdefault")})`;
    ambient.append(l);
    return l;
  });

  const tabs = WORKS.map((w, i) => {
    const b = el("button", "sel");
    b.type = "button";
    b.setAttribute("role", "tab");
    const t = el("div", "sel-thumb");
    const base = thumbImg(w.id, "");
    t.append(base);
    // カーソルを乗せると、本編の場面がパラパラと切り替わる
    const flips = scenesOf(w, "mq").map((src) => {
      const im = el("img", "flip");
      im.alt = ""; im.draggable = false; im.loading = "lazy"; im.src = src;
      t.append(im);
      return im;
    });
    let ft = null, fk = -1;
    const flipStop = () => { clearInterval(ft); ft = null; fk = -1; flips.forEach((f) => f.classList.remove("on")); };
    const flipStep = () => {
      flips.forEach((f) => f.classList.remove("on"));
      fk = (fk + 1) % (flips.length + 1);
      if (fk < flips.length) flips[fk].classList.add("on");
      t.classList.remove("blip"); void t.offsetWidth; t.classList.add("blip");
    };
    if (!reduceMotion) {
      b.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse" || ft) return;
        flipStep(); ft = setInterval(flipStep, 700);
      });
      b.addEventListener("pointerleave", flipStop);
    }
    // 少しだけ傾く
    if (finePointer && !reduceMotion) {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - .5) * -8}deg`);
        b.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * 10}deg`);
      });
      b.addEventListener("pointerleave", () => { b.style.removeProperty("--rx"); b.style.removeProperty("--ry"); });
    }
    const mark = w.badges.find((x) => x.award);
    if (mark) t.append(el("span", "sel-award", mark.mark));
    const txt = el("div", "sel-text");
    txt.append(el("span", "sel-no", String(i + 1).padStart(2, "0")), el("span", "sel-title", w.title), el("span", "sel-genre", w.genre));
    b.append(t, el("div", "sel-bar"), txt);
    b.addEventListener("click", () => select(i));
    selector.append(b);
    return b;
  });

  // 大きい画面：再生前は、表紙と本編の場面写真を順に映す
  let reelTimer = null, reelIndex = 0, reelImgs = [], reelLabel = null, reelDots = [];
  function showReel(k) {
    reelIndex = k;
    reelImgs.forEach((im, j) => im.classList.toggle("on", j === k));
    reelDots.forEach((d, j) => d.classList.toggle("on", j === k));
    if (reelLabel) reelLabel.textContent = k === 0 ? "TITLE" : `SCENE ${String(k).padStart(2, "0")}`;
  }
  function stepReel() {
    if (playing || document.hidden) return;
    player.classList.remove("blip"); void player.offsetWidth; player.classList.add("blip");
    showReel((reelIndex + 1) % reelImgs.length);
  }
  function startReel() {
    clearInterval(reelTimer);
    if (!reduceMotion) reelTimer = setInterval(stepReel, 3400);
  }

  function renderPlayer() {
    const w = WORKS[index];
    player.innerHTML = "";
    player.classList.remove("playing");
    playing = false;
    const first = thumbImg(w.id, w.title);
    first.classList.add("reel-img");
    reelImgs = [first, ...scenesOf(w, "maxres").map((src) => {
      const im = el("img", "reel-img");
      im.alt = ""; im.draggable = false; im.src = src;
      return im;
    })];
    player.append(...reelImgs);
    ["tl", "tr", "bl", "br"].forEach((c) => player.append(el("span", `corner ${c}`)));
    const bar = el("div", "reel-bar");
    reelLabel = el("span", "reel-label");
    const dots = el("span", "reel-dots");
    reelDots = reelImgs.map(() => { const d = el("i"); dots.append(d); return d; });
    bar.append(reelLabel, dots);
    player.append(bar, el("span", "play-btn", "本編を再生"));
    player.setAttribute("aria-label", `${w.title}を再生`);
    showReel(0);
    startReel();
  }

  function renderInfo() {
    const w = WORKS[index];
    info.innerHTML = "";
    info.append(
      el("p", "info-no", `No. ${String(index + 1).padStart(2, "0")} / ${String(WORKS.length).padStart(2, "0")}`),
      el("h2", "info-title", w.title),
      el("p", "info-en", w.en),
    );
    const meta = el("p", "info-meta");
    w.meta.forEach((m) => meta.append(el("span", null, m)));
    info.append(meta, el("p", "info-text", w.text));
    if (w.badges.length) {
      const bs = el("div", "info-badges");
      w.badges.forEach((b) => bs.append(el("span", b.award ? "badge is-award" : "badge", b.label)));
      info.append(bs);
    }
    info.append(el("p", "info-credit", w.credit));
  }

  function select(i) {
    const n = (i + WORKS.length) % WORKS.length;
    if (n === index && player.firstChild) return;
    index = n;
    tabs.forEach((t, k) => t.setAttribute("aria-selected", String(k === index)));
    layers.forEach((l, k) => l.classList.toggle("on", k === index));
    renderPlayer();
    renderInfo();
  }

  function play() {
    if (playing) return;
    const w = WORKS[index];
    clearInterval(reelTimer);
    player.innerHTML = "";
    player.classList.add("playing");
    player.append(embed(w.id, w.title));
    playing = true;
  }

  // 大きい画面：タップで再生、左右のスワイプで切り替え
  player.tabIndex = 0;
  player.setAttribute("role", "button");
  let sx = 0, sy = 0, pid = null, moved = false;
  player.addEventListener("pointerdown", (e) => {
    if (playing || e.button !== 0) return;
    pid = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false;
  });
  player.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pid) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) moved = true;
  });
  player.addEventListener("pointerup", (e) => {
    if (e.pointerId !== pid) return;
    pid = null;
    const dx = e.clientX - sx;
    if (moved && Math.abs(dx) > 40) select(index + (dx < 0 ? 1 : -1));
    else if (!moved) play();
  });
  player.addEventListener("pointercancel", () => { pid = null; });
  player.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); }
  });
  selector.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { select(index + 1); tabs[index].focus(); }
    if (e.key === "ArrowLeft") { select(index - 1); tabs[index].focus(); }
  });

  index = -1;
  select(0);
})();

// ---- 起動の演出（1回の訪問で最初の1度だけ） ----
(function boot() {
  const box = document.querySelector("[data-boot]");
  if (!box) return;
  let seen = false;
  try { seen = sessionStorage.getItem("booted") === "1"; sessionStorage.setItem("booted", "1"); } catch (e) {}
  if (seen || reduceMotion) { box.remove(); return; }
  document.documentElement.classList.add("is-booting");
  const end = () => {
    document.documentElement.classList.remove("is-booting");
    box.classList.add("done");
    setTimeout(() => box.remove(), 700);
  };
  box.addEventListener("click", end, { once: true });
  setTimeout(end, 1900);
})();

// ---- スクロールで現れる ----
(function reveal() {
  const items = document.querySelectorAll("[data-reveal]");
  // 見出しの1文字ずつの登場
  document.querySelectorAll('[data-reveal="type"] span').forEach((line, li) => {
    const chars = [...line.textContent];
    line.textContent = "";
    chars.forEach((c, ci) => {
      const ch = el("span", "ch", c);
      ch.style.setProperty("--d", `${li * .35 + ci * .06}s`);
      line.append(ch);
    });
  });
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((x) => x.classList.add("is-in"));
    return;
  }
  document.documentElement.classList.add("can-reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  items.forEach((x) => io.observe(x));
})();

// ---- 画面の隅の場面表示（今どの場面か、ページのどこまで来たか） ----
(function hud() {
  const no = document.querySelector("[data-hud-no]");
  const name = document.querySelector("[data-hud-name]");
  const bar = document.querySelector("[data-hud-bar]");
  const scenes = [...document.querySelectorAll("[data-scene]")];
  const pad = (n) => String(n).padStart(2, "0");
  let ticking = false, last = -1;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    let cur = 0;
    scenes.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .5) cur = i; });
    if (cur !== last) {
      last = cur;
      no.textContent = `SCENE ${pad(cur + 1)}`;
      name.textContent = scenes[cur].dataset.scene;
      name.classList.remove("flick"); void name.offsetWidth; name.classList.add("flick");
    }
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
})();

// ---- 予告・PV：見えたら音なしで流し、押すと音ありで最初から ----
(function pv() {
  const box = document.querySelector("[data-pv]");
  if (!box) return;
  const v = box.querySelector("video");
  const btn = box.querySelector("[data-pv-sound]");
  let full = false;
  const soundOn = () => {
    if (full) return;
    full = true;
    box.classList.add("is-full");
    delete box.dataset.finderText;
    v.muted = false; v.loop = false; v.controls = true;
    v.currentTime = 0;
    v.play().catch(() => {});
  };
  btn.addEventListener("click", (e) => { e.stopPropagation(); soundOn(); });
  box.addEventListener("click", soundOn);
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (full) return;
      if (en.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { threshold: .35 }).observe(box);
})();

// ---- ファインダーのカーソルと、暗がりを照らす明かり（マウスのときだけ） ----
(function finder() {
  const box = document.querySelector("[data-finder]");
  const label = document.querySelector("[data-finder-label]");
  const torch = document.querySelector("[data-torch]");
  if (!finePointer) { box.remove(); torch.remove(); return; }
  document.documentElement.classList.add("has-finder");
  let mx = innerWidth / 2, my = innerHeight / 2;
  let x = mx, y = my, w = 26, h = 26, tw = 26, th = 26, tx = mx, ty = my;
  let target = null;
  const TARGETS = "[data-player], .sel, [data-pv], a, button";
  const labelOf = (t) => {
    if (t.matches("[data-player]")) return t.classList.contains("playing") ? "" : "PLAY";
    if (t.matches("[data-pv]")) return t.classList.contains("is-full") ? "" : "SOUND ON";
    if (t.dataset.finderText) return t.dataset.finderText;
    if (t.matches(".sel")) return "SELECT";
    return "";
  };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    box.classList.add("on");
    torch.style.setProperty("--x", `${mx}px`);
    torch.style.setProperty("--y", `${my}px`);
    const t = e.target.closest && e.target.closest(TARGETS);
    if (t !== target) {
      target = t;
      box.classList.toggle("lock", !!t);
      label.textContent = t ? labelOf(t) : "";
    }
  }, { passive: true });
  // スクロールで下の物が変わったら、枠も合わせ直す
  addEventListener("scroll", () => {
    const u = document.elementFromPoint(mx, my);
    const t = u && u.closest(TARGETS);
    if (t !== target) {
      target = t;
      box.classList.toggle("lock", !!t);
      label.textContent = t ? labelOf(t) : "";
    }
  }, { passive: true });
  document.addEventListener("pointerleave", () => box.classList.remove("on"));
  addEventListener("pointerdown", () => box.classList.add("press"));
  addEventListener("pointerup", () => box.classList.remove("press"));
  const loop = () => {
    if (target && target.isConnected) {
      const r = target.getBoundingClientRect();
      tx = r.left + r.width / 2; ty = r.top + r.height / 2;
      tw = r.width + 14; th = r.height + 14;
      if (target.matches("[data-player], [data-pv]")) label.textContent = labelOf(target);
    } else {
      tx = mx; ty = my; tw = 26; th = 26;
    }
    const k = reduceMotion ? 1 : .22;
    x += (tx - x) * k; y += (ty - y) * k; w += (tw - w) * k; h += (th - h) * k;
    box.style.transform = `translate(${x - w / 2}px, ${y - h / 2}px)`;
    box.style.width = `${w}px`; box.style.height = `${h}px`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
