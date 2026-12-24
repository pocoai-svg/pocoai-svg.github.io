// メインの4本（いちばん上は新作、あとは自信のある順）
const WORKS = [
  {
    // 映像ファイルをそのまま流す作品。Safari などは 1080p、それ以外は 900p を使う
    video: ["media/habit-hevc.mp4", "media/habit.mp4"],
    // 音なしで流すときは、最後の黒い画面に入る前に最初へ戻す（音ありは最後まで流す）
    quietEnd: 80.5,
    cover: "media/habit-cover.jpg",
    title: "習性",
    en: "habit",
    genre: "心理ホラー",
    meta: ["心理ホラー", "約1分半", "2026年"],
    text: "どこからともなく現れた、蛾のような巨大な化け物。食われるのは、人気者、金持ち、幸せな恋人たち。輝いている人間だけだった。自分だけは襲われないと信じる孤独な青年は、高台から化け物たちに声援を送る。その目に、初恋の人の姿が映るまでは。",
    badges: [],
    mark: "新作",
    credit: "制作：ポコAI",
    scenes: [1, 2, 3, 4].map((n) => `media/habit-${n}.jpg`),
    colors: ["#f3c34f", "#5fc4c0"],
    fx: "moth",
  },
  {
    id: "0QFnn4Zwbas",
    title: "近未来怪談",
    en: "Near-Future Ghost Stories",
    genre: "SFホラーコメディ",
    meta: ["SFホラーコメディ", "約20分", "2026年", "17.5万回再生"],
    text: "舞台は、AIやロボットが暮らしに溶け込んだ10〜20年後の日本。呪いのビデオ、呪いのメールと時代ごとに形を変えてきた「呪い」は、この未来でどんな姿になるのか。「AI暴走防止法」や未来の認証システムなど、本当にありそうな技術や制度を細かく作り込んだ、少し不気味で、どこか笑えるホラーコメディです。",
    badges: [],
    credit: "企画・脚本・監督・映像制作：ポコAI",
    colors: ["#ff8078", "#b9c6d6"],
    fx: "feather",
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
    colors: ["#ff8fae", "#b7a2ff"],
    fx: "ember",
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
    colors: ["#7fbdff", "#ff8a6b"],
    fx: "star",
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

function coverImg(w, alt) {
  const img = document.createElement("img");
  img.src = w.cover || thumb(w.id, "maxresdefault");
  img.alt = alt;
  img.draggable = false;
  if (w.id) img.addEventListener("error", () => { img.src = thumb(w.id, "hqdefault"); }, { once: true });
  return img;
}

// 文字を1つずつの部品に分ける
function splitChars(node, step, cls = "ch") {
  const chars = [...node.textContent];
  node.textContent = "";
  chars.forEach((c, i) => {
    const ch = el("span", cls, c);
    ch.style.setProperty("--d", `${i * step}s`);
    node.append(ch);
  });
}

// ---- いちばん上：映像が流れる大きな画面と、4本の切り替え ----
const stage = (function () {
  const box = document.querySelector("[data-stage]");
  const screen = document.querySelector("[data-player]");
  const lead = document.querySelector("[data-lead]");
  const info = document.querySelector("[data-info]");
  const selector = document.querySelector("[data-selector]");
  const controls = document.querySelector("[data-controls]");
  const seek = document.querySelector("[data-seek]");
  const toggleBtn = document.querySelector("[data-toggle]");
  const muteBtn = document.querySelector("[data-mute]");
  const fullBtn = document.querySelector("[data-full]");
  const closeBtn = document.querySelector("[data-close]");
  const glow = document.querySelector("[data-glow]").getContext("2d");
  const root = document.documentElement;

  let index = -1;
  let mode = "show"; // show：紹介中 / film：音ありで視聴中 / tube：YouTube を再生中
  let inView = true;
  let view = null;

  // --- 映像ファイルの作品 ---
  const film = document.createElement("video");
  film.muted = true;
  film.playsInline = true;
  film.setAttribute("playsinline", "");
  film.setAttribute("muted", "");
  film.preload = "auto";
  const filmWork = WORKS.find((w) => w.video);
  film.poster = filmWork.cover;
  film.setAttribute("aria-label", filmWork.title);
  filmWork.video.forEach((src, i) => {
    const so = document.createElement("source");
    so.src = src;
    so.type = i === 0 ? 'video/mp4; codecs="hvc1.1.6.L120.90"' : "video/mp4";
    film.append(so);
  });
  let wantPlay = true; // 見ている人が自分で止めたら false
  const playFilm = () => film.play().catch(() => {});
  const syncFilm = () => {
    if (WORKS[index] === filmWork && inView && !document.hidden && wantPlay && !(reduceMotion && mode === "show")) playFilm();
    else film.pause();
  };
  film.addEventListener("timeupdate", () => {
    const w = filmWork;
    if (mode === "show" && film.currentTime >= w.quietEnd) film.currentTime = 0;
    const p = film.duration ? film.currentTime / film.duration : 0;
    if (document.activeElement !== seek || !seeking) seek.value = Math.round(p * 1000);
    if (WORKS[index] === w) tabs[index].style.setProperty("--p", p);
  });
  film.addEventListener("ended", () => { closeWatch(); film.currentTime = 0; syncFilm(); });
  const paintToggle = () => {
    toggleBtn.firstElementChild.className = film.paused ? "ico play" : "ico pause";
    toggleBtn.setAttribute("aria-label", film.paused ? "再生" : "一時停止");
  };
  film.addEventListener("play", paintToggle);
  film.addEventListener("pause", paintToggle);
  let seeking = false;
  seek.addEventListener("pointerdown", () => { seeking = true; });
  addEventListener("pointerup", () => { seeking = false; });
  seek.addEventListener("input", () => { if (film.duration) film.currentTime = seek.value / 1000 * film.duration; });
  const toggleFilm = () => { wantPlay = film.paused; syncFilm(); };
  toggleBtn.addEventListener("click", toggleFilm);
  const paintMute = () => { muteBtn.textContent = film.muted ? "音を出す" : "音を消す"; };
  muteBtn.addEventListener("click", () => { film.muted = !film.muted; paintMute(); });
  fullBtn.addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (film.requestFullscreen) film.requestFullscreen().catch(() => {});
    else if (film.webkitEnterFullscreen) film.webkitEnterFullscreen();
  });

  // --- 下に並ぶ4枚 ---
  const tabs = WORKS.map((w, i) => {
    const b = el("button", "sel");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-label", `${w.title}（${w.genre}）`);
    const t = el("div", "sel-thumb");
    t.append(coverImg(w, ""));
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
    const award = w.badges.find((x) => x.award);
    const mark = award ? award.mark : w.mark;
    if (mark) t.append(el("span", w.mark ? "sel-award at-right" : "sel-award", mark));
    const txt = el("div", "sel-text");
    txt.append(el("span", "sel-no", String(i + 1).padStart(2, "0")), el("span", "sel-title", w.title), el("span", "sel-genre", w.genre));
    b.append(t, txt, el("div", "sel-bar"));
    b.addEventListener("click", (e) => {
      // 押した所から光が広がる
      const r = b.getBoundingClientRect(), s = screen.getBoundingClientRect();
      select(i, [r.left + r.width / 2 - s.left, (e.clientY || r.top) - s.top]);
    });
    selector.append(b);
    return b;
  });

  // --- 大きい画面 ---
  let reelTimer = null, reelIndex = 0, reelImgs = [];
  const REEL = 4200;
  function showReel(k) {
    reelIndex = k;
    reelImgs.forEach((im, j) => im.classList.toggle("on", j === k));
    tabs[index].style.setProperty("--p", (k + 1) / reelImgs.length);
  }
  function blip() {
    screen.classList.remove("blip"); void screen.offsetWidth; screen.classList.add("blip");
  }
  function stepReel() {
    if (mode !== "show" || document.hidden || !inView) return;
    blip();
    showReel((reelIndex + 1) % reelImgs.length);
  }

  function makeView(origin) {
    const w = WORKS[index];
    const old = view;
    view = el("div", "view");
    clearInterval(reelTimer);
    if (w.video) {
      reelImgs = [];
      view.append(film);
    } else {
      // 動画ファイルが無い作品は、表紙と場面写真を順に映す
      const first = coverImg(w, "");
      first.className = "reel-img";
      reelImgs = [first, ...scenesOf(w, "maxres").map((src) => {
        const im = el("img", "reel-img");
        im.alt = ""; im.draggable = false; im.src = src;
        return im;
      })];
      view.append(...reelImgs);
      showReel(0);
      if (!reduceMotion) reelTimer = setInterval(stepReel, REEL);
    }
    screen.append(view);
    if (old && origin && !reduceMotion) {
      view.style.setProperty("--ox", `${origin[0]}px`);
      view.style.setProperty("--oy", `${origin[1]}px`);
      // いちばん遠い角まで届く大きさに広げ、終わったら切り抜きを外す
      const r = screen.getBoundingClientRect();
      const far = Math.hypot(Math.max(origin[0], r.width - origin[0]), Math.max(origin[1], r.height - origin[1]));
      view.style.setProperty("--or", `${Math.ceil(far) + 4}px`);
      const cur = view;
      cur.classList.add("enter");
      setTimeout(() => cur.classList.remove("enter"), 1150);
    }
    if (old) setTimeout(() => old.remove(), origin && !reduceMotion ? 1150 : 0);
  }

  function renderText() {
    const w = WORKS[index];
    lead.innerHTML = "";
    const title = el("h2", `lead-title${w.title.length > 4 ? " long" : ""}`, w.title);
    splitChars(title, .07);
    title.setAttribute("aria-label", w.title);
    const meta = el("p", "lead-meta");
    w.meta.forEach((m) => meta.append(el("span", null, m)));
    const btn = el("button", "lead-play", w.video ? "音を出して最初から見る" : "本編を再生");
    btn.type = "button";
    btn.addEventListener("click", play);
    lead.append(
      el("p", "lead-no", `No. ${String(index + 1).padStart(2, "0")} / ${String(WORKS.length).padStart(2, "0")}`),
      title, el("p", "lead-en", w.en), meta, btn,
    );
    info.innerHTML = "";
    const side = el("div", "info-side");
    w.badges.forEach((b) => side.append(el("span", "badge", b.label)));
    side.append(el("p", "info-credit", w.credit));
    info.append(el("p", "info-text", w.text), side);
  }

  function select(i, origin) {
    const n = (i + WORKS.length) % WORKS.length;
    if (n === index) { if (mode === "tube") closeWatch(); return; }
    if (mode !== "show") leaveWatch();
    index = n;
    const w = WORKS[index];
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === index)); t.style.setProperty("--p", 0); });
    root.style.setProperty("--accent", w.colors[0]);
    root.style.setProperty("--accent-2", w.colors[1]);
    wantPlay = true;
    makeView(origin);
    renderText();
    syncFilm();
    screen.setAttribute("aria-label", `${w.title}を再生`);
    dispatchEvent(new CustomEvent("workchange", { detail: w }));
  }

  // --- 再生 ---
  function play() {
    if (mode !== "show") return;
    const w = WORKS[index];
    if (w.video) {
      mode = "film";
      wantPlay = true;
      film.muted = false;
      film.currentTime = 0;
      playFilm();
      paintMute();
      controls.hidden = false;
    } else {
      mode = "tube";
      box.classList.add("is-tube");
      clearInterval(reelTimer);
      view.innerHTML = "";
      view.append(embed(w.id, w.title));
    }
    closeBtn.hidden = false;
    box.classList.add("is-watching");
    root.classList.toggle("is-watching", inView);
    wake();
  }
  function leaveWatch() {
    mode = "show";
    film.muted = true;
    controls.hidden = true;
    closeBtn.hidden = true;
    box.classList.remove("is-watching", "is-idle", "is-tube");
    root.classList.remove("is-watching", "is-idle");
  }
  function closeWatch() {
    if (mode === "show") return;
    const tube = mode === "tube";
    leaveWatch();
    wantPlay = true;
    if (tube) makeView(); else syncFilm();
  }
  closeBtn.addEventListener("click", closeWatch);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !document.fullscreenElement) closeWatch(); });

  // 見ているあいだ、しばらく動かさなければ操作の表示を消す
  let idleTimer = null;
  function wake() {
    box.classList.remove("is-idle");
    root.classList.remove("is-idle");
    clearTimeout(idleTimer);
    if (mode === "film") idleTimer = setTimeout(() => {
      if (mode !== "film" || film.paused || !inView) return;
      box.classList.add("is-idle");
      root.classList.add("is-idle");
    }, 2600);
  }
  box.addEventListener("pointermove", wake);
  box.addEventListener("pointerdown", wake);
  box.addEventListener("focusin", wake);

  // 大きい画面：タップで再生、左右のスワイプで切り替え
  screen.tabIndex = 0;
  screen.setAttribute("role", "button");
  let sx = 0, sy = 0, pid = null, moved = false;
  screen.addEventListener("pointerdown", (e) => {
    if (mode === "tube" || e.button !== 0) return;
    pid = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false;
  });
  screen.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pid) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) moved = true;
  });
  screen.addEventListener("pointerup", (e) => {
    if (e.pointerId !== pid) return;
    pid = null;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    const r = screen.getBoundingClientRect();
    if (moved && Math.abs(dx) > 40) select(index + (dx < 0 ? 1 : -1), [dx < 0 ? r.width : 0, e.clientY - r.top]);
    else if (!moved && Math.abs(dy) < 10) { if (mode === "film") toggleFilm(); else play(); }
  });
  screen.addEventListener("pointercancel", () => { pid = null; });
  screen.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (mode === "film") toggleFilm(); else play(); }
  });
  selector.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const s = screen.getBoundingClientRect();
    select(index + d, [d > 0 ? s.width : 0, s.height]);
    tabs[index].focus();
  });

  // 画面から外れたら映像を止め、戻ったら続きを流す
  new IntersectionObserver(([en]) => {
    inView = en.intersectionRatio > .25;
    root.classList.toggle("on-stage", en.intersectionRatio > .55);
    root.classList.toggle("is-watching", mode !== "show" && inView);
    syncFilm();
  }, { threshold: [0, .25, .3, .55, .6, 1] }).observe(box);
  document.addEventListener("visibilitychange", syncFilm);

  // 映っている絵の色を、画面の外の暗がりに染み出させる
  setInterval(() => {
    if (document.hidden || !inView || mode === "tube") return;
    const src = WORKS[index].video ? (film.readyState >= 2 ? film : null) : reelImgs[reelIndex];
    if (!src || (src.tagName === "IMG" && !(src.complete && src.naturalWidth))) return;
    glow.globalAlpha = .22;
    glow.drawImage(src, 0, 0, 32, 18);
  }, 90);

  return {
    start() { select(0); },
    open(i) {
      box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      const s = screen.getBoundingClientRect();
      select(i, [s.width / 2, s.height]);
    },
  };
})();

// ---- 作品ごとに飛ぶもの：蛾は光に集まり、羽根は舞い落ち、火の粉は昇り、星は流れる ----
(function fx() {
  const cv = document.querySelector("[data-fx]");
  if (reduceMotion) { cv.remove(); return; }
  const c = cv.getContext("2d");
  let W = 0, H = 0, kind = "", next = "", fade = 0, items = [], color = "#fff";
  const light = { x: 0, y: 0, t: -1e9 };
  const small = () => W < 720;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function size() {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d;
    c.setTransform(d, 0, 0, d, 0, 0);
  }
  size();
  addEventListener("resize", size);
  addEventListener("pointermove", (e) => { light.x = e.clientX; light.y = e.clientY; light.t = performance.now(); }, { passive: true });
  addEventListener("pointerdown", (e) => { light.x = e.clientX; light.y = e.clientY; light.t = performance.now(); }, { passive: true });

  const make = {
    moth: () => ({ x: rnd(0, W), y: rnd(0, H), vx: rnd(-1, 1), vy: rnd(-1, 1), s: rnd(5, small() ? 9 : 13), f: rnd(0, 6), o: rnd(0, 6.28), r: rnd(30, 150), sp: rnd(.6, 1.25) }),
    feather: () => ({ x: rnd(0, W), y: rnd(-H, H), s: rnd(8, 22), a: rnd(0, 6.28), f: rnd(0, 6.28), v: rnd(.35, .95) }),
    ember: () => ({ x: rnd(0, W), y: rnd(0, H), s: rnd(.8, 2.6), f: rnd(0, 6.28), v: rnd(.25, .9) }),
    star: () => ({ a: rnd(0, 6.28), d: rnd(0, 1), v: rnd(.0016, .005) }),
  };
  const count = { moth: [11, 6], feather: [18, 9], ember: [46, 22], star: [80, 36] };

  const draw = {
    // 蛾：マウスや指の光に集まり、まわりを飛び回る。光が無いときは気ままに飛ぶ
    moth(p, t) {
      const near = t - light.t < 3500;
      const gx = near ? light.x : W * (.5 + .42 * Math.sin(t / 5200 + p.o));
      const gy = near ? light.y : H * (.45 + .36 * Math.cos(t / 4300 + p.o * 1.7));
      const ang = t / 620 * p.sp + p.o;
      const ax = gx + Math.cos(ang) * p.r - p.x, ay = gy + Math.sin(ang * 1.3) * p.r * .7 - p.y;
      const l = Math.hypot(ax, ay) || 1, pull = near ? .16 : .06;
      p.vx = p.vx * .955 + ax / l * pull * p.sp + rnd(-.16, .16);
      p.vy = p.vy * .955 + ay / l * pull * p.sp + rnd(-.16, .16);
      p.x += p.vx; p.y += p.vy; p.f += .55;
      const flap = .45 + .55 * Math.abs(Math.sin(p.f));
      const d = Math.hypot(light.x - p.x, light.y - p.y);
      const lit = near ? Math.max(0, 1 - d / 320) : 0;
      const wing = lit > .25 ? ["#a5895a", "#cdb27c"] : ["#5f5340", "#83735a"];
      c.save();
      c.translate(p.x, p.y);
      c.rotate(Math.atan2(p.vy, p.vx) + Math.PI / 2);
      c.scale(p.s, p.s);
      c.globalAlpha = fade * (.55 + .4 * lit);
      [-1, 1].forEach((k) => {
        c.save(); c.scale(k * flap, 1);
        // 後ろばね、細長い前ばね、羽のすじ
        c.fillStyle = wing[0];
        c.beginPath(); c.moveTo(.1, .05); c.quadraticCurveTo(1.2, .1, 1.15, .7); c.quadraticCurveTo(.8, 1.2, .1, .6); c.fill();
        c.fillStyle = wing[1];
        c.beginPath(); c.moveTo(.1, -.42); c.quadraticCurveTo(1.2, -.85, 2.1, -.5); c.quadraticCurveTo(1.95, .1, 1.35, .25); c.quadraticCurveTo(.6, .3, .1, .1); c.fill();
        c.strokeStyle = "rgba(45,32,18,.75)"; c.lineWidth = .1;
        c.beginPath(); c.moveTo(1.25, -.68); c.quadraticCurveTo(1.05, -.2, 1.2, .24); c.stroke();
        c.fillStyle = "rgba(45,32,18,.8)";
        c.beginPath(); c.arc(.78, -.28, .13, 0, 6.3); c.fill();
        c.restore();
      });
      // 太い胴と頭
      c.fillStyle = "#33281a";
      c.beginPath(); c.ellipse(0, .35, .23, .95, 0, 0, 6.3); c.fill();
      c.fillStyle = lit > .25 ? "#8a6d42" : "#574630";
      c.beginPath(); c.ellipse(0, -.25, .3, .36, 0, 0, 6.3); c.fill();
      c.restore();
    },
    // 羽根：左右に揺れながら落ちる
    feather(p, t) {
      p.y += p.v; p.x += Math.sin(t / 1400 + p.f) * .7;
      if (p.y > H + 30) { p.y = -30; p.x = rnd(0, W); }
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.a + Math.sin(t / 1400 + p.f) * .7);
      c.scale(p.s, p.s);
      c.globalAlpha = fade * .75;
      c.fillStyle = "#17151a"; c.strokeStyle = "rgba(190,180,190,.4)"; c.lineWidth = .05;
      c.beginPath(); c.moveTo(-1.2, .1); c.quadraticCurveTo(-.2, -.55, 1.1, -.05); c.quadraticCurveTo(-.1, .42, -1.2, .1); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-1.6, .18); c.lineTo(.9, -.04); c.stroke();
      c.restore();
    },
    // 火の粉：ゆらゆら昇り、近づくと避ける
    ember(p, t) {
      p.y -= p.v; p.x += Math.sin(t / 1100 + p.f) * .4;
      const dx = p.x - light.x, dy = p.y - light.y, d = Math.hypot(dx, dy);
      if (d < 130 && t - light.t < 2500) { p.x += dx / d * 2; p.y += dy / d * 2; }
      if (p.y < -10) { p.y = H + 10; p.x = rnd(0, W); }
      c.globalAlpha = fade * (.3 + .55 * Math.abs(Math.sin(t / 700 + p.f)));
      c.fillStyle = color; c.shadowColor = color; c.shadowBlur = 10;
      c.beginPath(); c.arc(p.x, p.y, p.s, 0, 6.3); c.fill();
      c.shadowBlur = 0;
    },
    // 星：奥から手前へ流れる
    star(p) {
      p.d += p.v * (.25 + p.d * 1.6);
      if (p.d > 1) { p.d = rnd(0, .12); p.a = rnd(0, 6.28); }
      const R = Math.hypot(W, H) * .62, r0 = p.d * R, r1 = Math.max(0, r0 - 4 - p.d * 34);
      const cx = W / 2 + (light.t > 0 ? (W / 2 - light.x) * .06 : 0), cy = H * .45, ca = Math.cos(p.a), sa = Math.sin(p.a);
      c.globalAlpha = fade * Math.min(.75, p.d * 1.3);
      c.strokeStyle = color; c.lineWidth = .5 + p.d * 1.2;
      c.beginPath(); c.moveTo(cx + ca * r1, cy + sa * r1); c.lineTo(cx + ca * r0, cy + sa * r0); c.stroke();
    },
  };

  addEventListener("workchange", (e) => { next = e.detail.fx; color = e.detail.colors[0]; });
  function loop(t) {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    // 映像を見ているあいだは、じゃまをしない
    const quiet = document.documentElement.classList.contains("is-watching");
    if (next !== kind || quiet) {
      fade = Math.max(0, fade - .04);
      if (fade === 0 && next !== kind) {
        kind = next;
        items = Array.from({ length: count[kind][small() ? 1 : 0] }, make[kind]);
      }
    } else {
      // 文を読む場面では薄くする
      const max = document.documentElement.classList.contains("on-stage") ? 1 : .55;
      fade = fade > max ? Math.max(max, fade - .02) : Math.min(max, fade + .015);
    }
    c.clearRect(0, 0, W, H);
    if (fade > 0 && kind) items.forEach((p) => draw[kind](p, t));
    c.globalAlpha = 1;
  }
  requestAnimationFrame(loop);
})();

stage.start();

// ---- 場面写真のフィルム：下に進むと横に流れ、中央に来た場面が灯る ----
(function film() {
  const sec = document.querySelector("[data-film]");
  const track = document.querySelector("[data-film-track]");
  WORKS.forEach((w, i) => scenesOf(w, "maxres").forEach((src) => {
    const b = el("button", "shot");
    b.type = "button";
    b.setAttribute("aria-label", `${w.title}を見る`);
    const im = el("img");
    im.alt = ""; im.loading = "lazy"; im.draggable = false; im.src = src;
    b.append(im, el("span", null, w.title));
    b.addEventListener("click", () => stage.open(i));
    track.append(b);
  }));
  const shots = [...track.children];
  let x = 0, lastX = 0, sk = 0;
  function loop() {
    requestAnimationFrame(loop);
    const r = sec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    const goal = -p * (track.scrollWidth - document.documentElement.clientWidth);
    x += (goal - x) * (reduceMotion ? 1 : .14);
    sk += (Math.max(-5, Math.min(5, (x - lastX) * .09)) - sk) * .15;
    lastX = x;
    track.style.setProperty("--x", `${x.toFixed(1)}px`);
    if (!reduceMotion) track.style.setProperty("--sk", `${sk.toFixed(2)}deg`);
    shots.forEach((s) => {
      const m = (s.offsetLeft + s.offsetWidth / 2 + x) / innerWidth - .5;
      s.classList.toggle("lit", Math.abs(m) < (innerWidth < 720 ? .45 : .27));
      if (!reduceMotion) s.style.setProperty("--px", `${(m * -6).toFixed(2)}%`);
    });
  }
  loop();
})();

// ---- ひとことの文：読み進めると、1文字ずつ灯る ----
(function lit() {
  const box = document.querySelector("[data-lit]");
  if (reduceMotion) return;
  box.textContent = box.textContent.replace(/\s+/g, "");
  splitChars(box, 0, "w");
  const ws = [...box.children];
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = box.getBoundingClientRect();
    const n = Math.min(1, Math.max(0, (innerHeight * .88 - r.top) / (r.height + innerHeight * .28))) * ws.length;
    ws.forEach((w, i) => { w.classList.toggle("lit", i < n); w.classList.toggle("now", i < n && i > n - 9 && n < ws.length); });
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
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
  const TARGETS = ".sel, .shot, [data-pv], a, button, input";
  const labelOf = (t) => {
    if (t.matches("[data-pv]")) return t.classList.contains("is-full") ? "" : "SOUND ON";
    if (t.dataset.finderText) return t.dataset.finderText;
    if (t.matches(".sel, .shot")) return "SELECT";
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
  // YouTube の画面の上では、ふつうのカーソルに任せる
  document.addEventListener("pointerout", (e) => { if (!e.relatedTarget || e.relatedTarget.tagName === "IFRAME") box.classList.remove("on"); });
  addEventListener("pointerdown", () => box.classList.add("press"));
  addEventListener("pointerup", () => box.classList.remove("press"));
  const loop = () => {
    if (target && target.isConnected) {
      const r = target.getBoundingClientRect();
      tx = r.left + r.width / 2; ty = r.top + r.height / 2;
      tw = r.width + 14; th = r.height + 14;
      if (target.matches("[data-pv]")) label.textContent = labelOf(target);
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
