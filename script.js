"use strict";

/* ============================================================================
   New Year show — логика новогодних часов
   ----------------------------------------------------------------------------
   Что делает этот файл:
     1. Собирает аналоговый циферблат (риски, цифры, стрелки, бренд-ссылка).
     2. Плавно двигает стрелки через requestAnimationFrame (без «дёрганья»).
     3. Показывает электронное время и текущую дату.
     4. В новогоднюю ночь (1 января, ровно 5 минут: 00:00:00–00:04:59) включает:
        canvas-фейерверк с конфетти, поздравление и музыку.
     5. Управляет звуком: тиканье раз в секунду + кнопка-переключатель.
     6. Даёт консольные команды для теста:
          startNewYearShow(минуты)  — запустить шоу вручную
          stopNewYearShow()         — остановить досрочно
          NYSHOW.debug()            — вывести состояние в консоль
   ========================================================================== */

(function () {
  /* ============================ КОНФИГУРАЦИЯ ============================== */

  // Ссылка, «спрятанная» за названием бренда на циферблате
  const BRAND_URL = "https://www.youtube.com/live/rqdNRrpPXxA?si=9Lif4HY_ajYA8LcV";

  // Часовые цифры, которые рисуем на циферблате
  const HOUR_NUMBERS = [12, 3, 6, 9];

  // Сколько всего рисок по кругу (60 минутных)
  const TICKS_COUNT = 60;

  // Праздничное окно: ровно 5 минут от полуночи (00:00:00 – 00:04:59)
  const CELEBRATION_SECONDS = 300;

  /* ============================== DOM-УЗЛЫ =============================== */

  const bodyEl = document.getElementById("forSurprize");          // <body>
  const clockSlot = document.getElementById("clockSlot");         // контейнер часов
  const hintEl = document.getElementById("hint");                 // подсказка
  const soundToggleEl = document.getElementById("soundToggle");   // кнопка звука
  const tickSound = document.getElementById("tickSound");         // тиканье
  const greetingSound = document.getElementById("greetingSound"); // поздравление

  /* ============================== СОСТОЯНИЕ ============================== */

  const state = {
    soundOn: true,       // включён ли звук
    unlocked: false,     // разрешил ли браузер воспроизведение (после жеста)
    festive: false,      // активен ли праздничный режим
    lastSecond: -1,      // последняя отрисованная секунда
    forcedUntil: 0,      // до какого момента (мс) шоу запущено вручную
    forcedTimer: null,   // таймер окончания ручного запуска
  };

  // Вращающиеся «пивоты» стрелок
  const pivots = { hours: null, minutes: null, seconds: null };

  // Элементы электронного табло
  const digital = { hours: null, minutes: null, seconds: null, date: null };

  // Форматтер даты (создаём один раз)
  let dateFormatter = null;
  try {
    dateFormatter = new Intl.DateTimeFormat("ru-RU", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  } catch (error) {
    dateFormatter = null;
  }

  /* ============================ ВСПОМОГАТЕЛЬНОЕ ========================== */

  // Двузначное число с ведущим нулём: 7 → "07"
  function pad2(value) {
    return value < 10 ? "0" + value : String(value);
  }

  // Дата в человекочитаемом виде: «Среда, 31 декабря»
  function formatDate(date) {
    if (dateFormatter) {
      const text = dateFormatter.format(date);
      return text.charAt(0).toUpperCase() + text.slice(1);
    }
    return pad2(date.getDate()) + "." + pad2(date.getMonth() + 1) + "." + date.getFullYear();
  }

  /* ============================== ПОСТРОЕНИЕ ============================= */

  // Создаёт ссылку-бренд «New Year show» (ведёт на праздничную программу)
  function createBrand() {
    const brand = document.createElement("a");
    brand.className = "brand";
    brand.href = BRAND_URL;
    brand.target = "_blank";
    brand.rel = "noopener noreferrer";
    brand.title = "New Year show — смотреть праздничную программу";
    brand.setAttribute("aria-label", "New Year show — открыть праздничную программу на YouTube");

    const name = document.createElement("span");
    name.className = "brand__name";
    name.textContent = "New Year show";

    const play = document.createElement("span");
    play.className = "brand__play";
    play.setAttribute("aria-hidden", "true");
    play.textContent = "▶";

    brand.append(name, play);
    return brand;
  }

  // Собирает часы и электронное табло, вставляет их в контейнер
  function buildClock() {
    const clock = document.createElement("div");
    clock.className = "clock";

    const face = document.createElement("div");
    face.className = "clock_face";

    // 60 рисок: каждая пятая — часовая
    for (let i = 0; i < TICKS_COUNT; i++) {
      const tick = document.createElement("span");
      tick.className = i % 5 === 0 ? "tick tick--hour" : "tick";
      tick.style.setProperty("--angle", i * 6 + "deg");
      face.appendChild(tick);
    }

    // Цифры 12 / 3 / 6 / 9
    HOUR_NUMBERS.forEach(function (hour) {
      const number = document.createElement("span");
      number.className = "clock_number";
      number.textContent = String(hour);
      number.style.setProperty("--angle", hour * 30 + "deg");
      face.appendChild(number);
    });

    // Бренд-ссылка
    face.appendChild(createBrand());

    // Стрелки: «пивот» в центре + сама стрелка внутри
    const hands = [
      { key: "hours", modifier: "hour" },
      { key: "minutes", modifier: "minute" },
      { key: "seconds", modifier: "second" },
    ];

    hands.forEach(function (item) {
      const pivot = document.createElement("div");
      pivot.className = "pivot pivot--" + item.modifier;

      const hand = document.createElement("div");
      hand.className = "hand hand--" + item.modifier;

      pivot.appendChild(hand);
      face.appendChild(pivot);
      pivots[item.key] = pivot;
    });

    // Центральная ось
    const cap = document.createElement("div");
    cap.className = "clock_cap";
    face.appendChild(cap);

    clock.appendChild(face);

    // Электронное табло под часами
    const digitalEl = document.createElement("div");
    digitalEl.className = "digital";
    digitalEl.innerHTML =
      '<div class="digital__time">' +
        '<span class="digital__part" data-part="hours">00</span>' +
        '<span class="digital__sep" aria-hidden="true">:</span>' +
        '<span class="digital__part" data-part="minutes">00</span>' +
        '<span class="digital__sep" aria-hidden="true">:</span>' +
        '<span class="digital__part" data-part="seconds">00</span>' +
      "</div>" +
      '<div class="digital__date" data-part="date"></div>';

    digital.hours = digitalEl.querySelector('[data-part="hours"]');
    digital.minutes = digitalEl.querySelector('[data-part="minutes"]');
    digital.seconds = digitalEl.querySelector('[data-part="seconds"]');
    digital.date = digitalEl.querySelector('[data-part="date"]');

    clockSlot.appendChild(clock);
    clockSlot.appendChild(digitalEl);
  }

  /* ============================ ОТРИСОВКА ВРЕМЕНИ ======================== */

  // Плавно поворачивает стрелки (учитывает миллисекунды — ход без рывков)
  function renderHands(now) {
    const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    // ВАЖНО: −90° компенсирует горизонтальное положение стрелок в CSS.
    pivots.seconds.style.setProperty("--angle", seconds * 6 - 90 + "deg");
    pivots.minutes.style.setProperty("--angle", minutes * 6 - 90 + "deg");
    pivots.hours.style.setProperty("--angle", hours * 30 - 90 + "deg");
  }

  // Обновляет электронное табло и дату
  function renderDigital(now) {
    digital.hours.textContent = pad2(now.getHours());
    digital.minutes.textContent = pad2(now.getMinutes());
    digital.seconds.textContent = pad2(now.getSeconds());
    digital.date.textContent = formatDate(now);
  }

  /* ================================= ЗВУК ================================ */

  // Тиканье: один «тик» в секунду, если звук включён и разрешён
  function playTick() {
    if (!state.soundOn) return;
    if (document.hidden) return;

    try {
      tickSound.currentTime = 0;
      const attempt = tickSound.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch(function () {
          // Браузер не разрешил — ничего страшного, попробуем после клика
        });
      }
    } catch (error) {
      /* звук недоступен — просто пропускаем */
    }
  }

  // Запуск праздничной мелодии (звучит по кругу, пока идёт шоу).
  // ВАЖНО: НЕ проверяем state.unlocked — пусть браузер сам решает.
  // Если запретит — поймаем ошибку в catch и запомним, что нужен клик.
  function startGreetingMusic() {
    if (!state.soundOn) return;

    try {
      greetingSound.loop = true;
      try {
        greetingSound.currentTime = 0;
      } catch (e) {
        /* не критично, если не удалось сбросить позицию */
      }

      const attempt = greetingSound.play();
      if (attempt && typeof attempt.then === "function") {
        attempt
          .then(function () {
            console.log("🎵 Праздничная музыка запущена");
          })
          .catch(function (err) {
            console.warn(
              "🎵 Музыка заблокирована браузером (" + (err && err.name) + "). " +
              "Кликните по странице — попробуем ещё раз."
            );
          });
      } else {
        console.log("🎵 Праздничная музыка запущена");
      }
    } catch (error) {
      console.error("🎵 Ошибка запуска музыки:", error);
    }
  }

  // Остановка праздничной мелодии
  function stopGreetingMusic() {
    try {
      greetingSound.pause();
      greetingSound.currentTime = 0;
      greetingSound.loop = false;
    } catch (error) {
      /* ничего страшного */
    }
  }

  // «Разблокировка» звука после первого касания/клика/нажатия клавиши
  function unlockAudio() {
    if (state.unlocked) return;
    state.unlocked = true;

    if (hintEl) hintEl.classList.add("is-hidden");

    // Короткий «холостой» запуск тиканья: браузер понимает, что звук разрешён
    if (state.soundOn) {
      try {
        const attempt = tickSound.play();
        if (attempt && typeof attempt.then === "function") {
          attempt
            .then(function () {
              tickSound.pause();
              tickSound.currentTime = 0;
            })
            .catch(function () {});
        } else {
          tickSound.pause();
          tickSound.currentTime = 0;
        }
      } catch (error) {
        /* ничего страшного */
      }
    }

    // Если прямо сейчас идёт шоу — запускаем музыку
    if (state.festive) startGreetingMusic();
  }

  // Обновляет иконку и подписи кнопки звука
  function updateSoundButton() {
    soundToggleEl.textContent = state.soundOn ? "🔊" : "🔇";
    soundToggleEl.setAttribute("aria-pressed", String(state.soundOn));

    const label = state.soundOn ? "Выключить звук" : "Включить звук";
    soundToggleEl.title = label;
    soundToggleEl.setAttribute("aria-label", label);
  }

  // Переключатель звука
  function toggleSound() {
    state.soundOn = !state.soundOn;
    updateSoundButton();

    if (!state.soundOn) {
      stopGreetingMusic();
      return;
    }

    // Включаем обратно
    if (!state.unlocked) {
      unlockAudio();
    } else if (state.festive) {
      startGreetingMusic();
    }
  }

  /* ============================ НОВОГОДНИЙ РЕЖИМ ========================= */

  // Окно Нового года: 1 января, ровно 5 минут с полуночи
  // (00:00:00 – 00:04:59 по локальному времени устройства).
  // Плюс ручной запуск из консоли (state.forcedUntil).
  function isNewYearWindow(now) {
    if (Date.now() < state.forcedUntil) return true;

    return (
      now.getMonth() === 0 &&
      now.getDate() === 1 &&
      now.getHours() === 0 &&
      now.getMinutes() * 60 + now.getSeconds() < CELEBRATION_SECONDS
    );
  }

  // Включает/выключает праздничный режим по текущему времени
  function updateNewYearMode(now) {
    const inWindow = isNewYearWindow(now);

    if (inWindow && !state.festive) {
      state.festive = true;
      bodyEl.classList.add("festive");
      bodyEl.classList.remove("everyday");
      Celebration.start();
      startGreetingMusic();
    } else if (!inWindow && state.festive) {
      state.festive = false;
      bodyEl.classList.remove("festive");
      bodyEl.classList.add("everyday");
      Celebration.stop();
      stopGreetingMusic();
    }
  }

  /* ================================ СНЕГ ================================= */

  // Создаёт декоративные снежинки (если пользователь не против анимации)
  function createSnow() {
    const layer = document.querySelector(".bg-snow");
    if (!layer) return;

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const count = window.innerWidth < 640 ? 14 : 26;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.style.left = Math.random() * 100 + "%";
      flake.style.setProperty("--size", (2 + Math.random() * 4).toFixed(1) + "px");
      flake.style.setProperty("--dur", (8 + Math.random() * 9).toFixed(1) + "s");
      flake.style.setProperty("--delay", (-Math.random() * 16).toFixed(1) + "s");
      flake.style.setProperty("--drift", (Math.random() * 120 - 60).toFixed(0) + "px");
      flake.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      fragment.appendChild(flake);
    }

    layer.appendChild(fragment);
  }

  /* ===================== ПРАЗДНИЧНОЕ ШОУ: ФЕЙЕРВЕРК + КОНФЕТТИ =========== */

  // Рисует на <canvas> ПОД сценой с часами (z-index: 1).
  // Ракеты взлетают снизу, взрываются в светящиеся искры; с неба падает
  // конфетти. Всё на requestAnimationFrame с ограничением частиц.
  const Celebration = (function () {
    const canvas = document.getElementById("fxCanvas");
    const ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;

    const reduceMotion = !!(
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    const COLORS = ["#ffd166", "#ff6b8b", "#59e6ff", "#a78bfa", "#7df59a", "#ff9f5a", "#ffffff"];

    const MAX_SPARKS = 800;
    const MAX_CONFETTI = 130;
    const MAX_ROCKETS = 5;

    const rockets = [];
    const sparks = [];
    const confetti = [];

    let running = false;
    let rafId = 0;
    let lastFrame = 0;
    let nextLaunch = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let tiny = false;

    function rand(min, max) { return min + Math.random() * (max - min); }
    function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      tiny = width < 640;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function launchRocket() {
      const gravity = 340;
      const rise = height * rand(0.55, 0.85);
      rockets.push({
        x: rand(width * 0.08, width * 0.92),
        y: height + 10,
        vx: rand(-40, 40),
        vy: -Math.sqrt(2 * gravity * rise),
        gravity: gravity,
        color: pick(COLORS),
      });
    }

    function explode(rocket) {
      const count = Math.round((tiny ? 55 : 85) + Math.random() * 40);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = rand(40, tiny ? 260 : 340);
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          px: rocket.x,
          py: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: rand(0.6, 1.5),
          maxLife: 1.5,
          color: Math.random() < 0.75 ? rocket.color : pick(COLORS),
          size: rand(1.1, 2.4),
        });
      }
      if (sparks.length > MAX_SPARKS) {
        sparks.splice(0, sparks.length - MAX_SPARKS);
      }
    }

    function spawnConfetti() {
      confetti.push({
        x: rand(0, width),
        y: rand(-40, -10),
        w: rand(5, 9),
        h: rand(9, 15),
        color: pick(COLORS),
        vy: rand(80, 170),
        swayAmp: rand(14, 46),
        swayFreq: rand(0.8, 2.2),
        phase: rand(0, Math.PI * 2),
        rot: rand(0, Math.PI * 2),
        rotSpeed: rand(-4, 4),
      });
    }

    function update(dt, time) {
      if (time >= nextLaunch && rockets.length < MAX_ROCKETS) {
        launchRocket();
        nextLaunch = time + rand(0.35, 0.9);
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.vy += r.gravity * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        if (r.vy >= -20 || r.y < height * 0.12) {
          explode(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx -= s.vx * 1.35 * dt;
        s.vy += 95 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt;
        if (s.life <= 0) sparks.splice(i, 1);
      }

      if (confetti.length < MAX_CONFETTI && Math.random() < 0.5) {
        spawnConfetti();
      }
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.y += c.vy * dt;
        c.x += Math.sin(c.phase + time * c.swayFreq) * c.swayAmp * dt;
        c.rot += c.rotSpeed * dt;
        if (c.y > height + 24) confetti.splice(i, 1);
      }
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      ctx.save();
      for (const c of confetti) {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = 0.9;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      for (const r of rockets) {
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = 0.9;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.vx * 0.03, r.y - r.vy * 0.03);
        ctx.stroke();
      }

      for (const s of sparks) {
        const alpha = Math.max(0, s.life / s.maxLife);
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = s.size;
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      ctx.restore();
    }

    function loop(now) {
      if (!running) return;
      const time = now / 1000;
      let dt = (now - lastFrame) / 1000;
      lastFrame = now;
      if (dt > 0.05) dt = 0.05;
      if (dt < 0) dt = 0.016;

      update(dt, time);
      draw();
      rafId = window.requestAnimationFrame(loop);
    }

    function onVisibility() {
      if (!running) return;
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        lastFrame = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function start() {
      if (!canvas || !ctx || running) return;
      if (reduceMotion) return;

      running = true;
      resize();
      rockets.length = 0;
      sparks.length = 0;
      confetti.length = 0;

      launchRocket();
      launchRocket();
      launchRocket();
      nextLaunch = performance.now() / 1000 + 0.6;

      lastFrame = performance.now();
      rafId = window.requestAnimationFrame(loop);

      window.addEventListener("resize", resize);
      document.addEventListener("visibilitychange", onVisibility);
    }

    function stop() {
      running = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);

      rockets.length = 0;
      sparks.length = 0;
      confetti.length = 0;
      if (ctx) ctx.clearRect(0, 0, width, height);
    }

    return { start: start, stop: stop };
  })();

  /* ===================== ТИК ОДИН РАЗ В СЕКУНДУ ========================== */

  function tick(now) {
    renderHands(now);

    const currentSecond = now.getSeconds();

    if (currentSecond !== state.lastSecond) {
      state.lastSecond = currentSecond;
      renderDigital(now);
      if (!state.festive) playTick();
      updateNewYearMode(now);
    }
  }

  /* ============================ ГЛАВНЫЙ ЦИКЛ ============================= */

  function frame() {
    tick(new Date());
    window.requestAnimationFrame(frame);
  }

  /* ===================== КОНСОЛЬНЫЕ КОМАНДЫ ДЛЯ ТЕСТА ==================== */

  window.startNewYearShow = function (minutes) {
    const mins =
      typeof minutes === "number" && isFinite(minutes) && minutes > 0
        ? minutes
        : 5;

    state.forcedUntil = Date.now() + mins * 60000;

    if (state.forcedTimer) clearTimeout(state.forcedTimer);
    state.forcedTimer = setTimeout(function () {
      updateNewYearMode(new Date());
    }, mins * 60000 + 60);

    updateNewYearMode(new Date());

    console.log(
      "🎄 New Year show запущен на " + mins + " мин." +
      (state.unlocked ? "" : " Кликните по странице, чтобы включилась музыка.")
    );
  };

  window.stopNewYearShow = function () {
    state.forcedUntil = 0;
    if (state.forcedTimer) {
      clearTimeout(state.forcedTimer);
      state.forcedTimer = null;
    }
    updateNewYearMode(new Date());
    console.log("🎄 New Year show остановлен.");
  };

  // Отладочный помощник: NYSHOW.debug()
  window.NYSHOW = {
    state: state,
    start: window.startNewYearShow,
    stop: window.stopNewYearShow,
    playMusic: startGreetingMusic,
    stopMusic: stopGreetingMusic,
    debug: function () {
      console.log("=== NYSHOW debug ===");
      console.log("soundOn:", state.soundOn);
      console.log("unlocked:", state.unlocked);
      console.log("festive:", state.festive);
      console.log("forcedUntil:", state.forcedUntil ? new Date(state.forcedUntil) : "—");
      console.log("greetingSound:", greetingSound);
      if (greetingSound) {
        console.log("  readyState:", greetingSound.readyState, "(4 = готово)");
        console.log("  paused:", greetingSound.paused);
        console.log("  loop:", greetingSound.loop);
        console.log("  currentTime:", greetingSound.currentTime);
        console.log("  error:", greetingSound.error);
      } else {
        console.error("greetingSound = null — проверьте <audio id='greetingSound'> в index.html");
      }
    },
  };

  /* ============================ СТАРТ ПРИЛОЖЕНИЯ ========================= */

  function bindFirstGesture() {
    function onFirstGesture() {
      unlockAudio();

      document.removeEventListener("pointerdown", onFirstGesture);
      document.removeEventListener("touchstart", onFirstGesture);
      document.removeEventListener("mousedown", onFirstGesture);
      document.removeEventListener("keydown", onFirstGesture);
    }

    document.addEventListener("pointerdown", onFirstGesture, { passive: true });
    document.addEventListener("touchstart", onFirstGesture, { passive: true });
    document.addEventListener("mousedown", onFirstGesture);
    document.addEventListener("keydown", onFirstGesture);
  }

  // Страховка: любой последующий клик по странице — если музыка должна
  // играть (state.festive), звук включён, но она на паузе — пробуем снова.
  // Это спасает, если браузер изначально заблокировал play() и «не запомнил»
  // первый жест.
  function bindMusicRetry() {
    function retryPlay() {
      if (!state.festive) return;
      if (!state.soundOn) return;
      if (!greetingSound) return;
      if (!greetingSound.paused) return;
      startGreetingMusic();
    }

    document.addEventListener("pointerdown", retryPlay, { passive: true });
    document.addEventListener("touchstart", retryPlay, { passive: true });
    document.addEventListener("keydown", retryPlay);
  }

  function init() {
    buildClock();
    createSnow();
    updateSoundButton();

    const now = new Date();
    renderHands(now);
    renderDigital(now);
    state.lastSecond = now.getSeconds();
    updateNewYearMode(now);

    soundToggleEl.addEventListener("click", toggleSound);
    bindFirstGesture();
    bindMusicRetry();

    window.requestAnimationFrame(frame);

    window.setInterval(function () {
      tick(new Date());
    }, 1000);

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) tick(new Date());
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();