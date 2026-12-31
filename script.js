"use strict";

/* ============================================================================
   New Year show — логика новогодних часов
   ----------------------------------------------------------------------------
   Что делает этот файл:
     1. Собирает аналоговый циферблат (риски, цифры, стрелки, бренд-ссылка).
     2. Плавно двигает стрелки через requestAnimationFrame (без «дёрганья»).
     3. Показывает электронное время и текущую дату.
     4. В новогоднюю ночь (1 января, 00:00–00:05) включает праздничный режим:
        фон-салют, поздравление и музыку.
     5. Управляет звуком: тиканье раз в секунду + кнопка-переключатель.
   ========================================================================== */

(function () {
  /* ============================ КОНФИГУРАЦИЯ ============================== */

  // Ссылка, «спрятанная» за названием бренда на циферблате
  const BRAND_URL = "https://www.youtube.com/live/rqdNRrpPXxA?si=9Lif4HY_ajYA8LcV";

  // Часовые цифры, которые рисуем на циферблате
  const HOUR_NUMBERS = [12, 3, 6, 9];

  // Сколько всего рисок по кругу (60 минутных)
  const TICKS_COUNT = 60;

  // Последняя минута новогоднего окна (00:00–00:05 включительно)
  const NEW_YEAR_LAST_MINUTE = 5;

  /* ============================== DOM-УЗЛЫ =============================== */

  const bodyEl = document.getElementById("forSurprize");          // <body>
  const clockSlot = document.getElementById("clockSlot");         // контейнер часов
  const hintEl = document.getElementById("hint");                 // подсказка
  const soundToggleEl = document.getElementById("soundToggle");   // кнопка звука
  const tickSound = document.getElementById("tickSound");         // тиканье
  const greetingSound = document.getElementById("greetingSound"); // поздравление

  /* ============================== СОСТОЯНИЕ ============================== */

  const state = {
    soundOn: true,     // включён ли звук
    unlocked: false,   // разрешил ли браузер воспроизведение (после жеста)
    festive: false,    // активен ли праздничный режим
    lastSecond: -1,    // последняя отрисованная секунда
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
    dateFormatter = null; // очень старые браузеры — обойдёмся без Intl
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
    // Секунды с миллисекундами: 0…59.999
    const seconds = now.getSeconds() + now.getMilliseconds() / 1000;

    // Минуты с дробной частью: 0…59.99
    const minutes = now.getMinutes() + seconds / 60;

    // Часы (12-часовой формат) с дробной частью: 0…11.99
    const hours = (now.getHours() % 12) + minutes / 60;

    // ВАЖНО: −90° компенсирует горизонтальное положение стрелок в CSS.
    // Без этого сдвига стрелки указывали на 3 часа при «нулевом» угле.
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
    if (!state.soundOn || !state.unlocked) return;
    if (document.hidden) return; // во вкладке-фоне не мешаем

    try {
      tickSound.currentTime = 0;
      const attempt = tickSound.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch(function () {});
      }
    } catch (error) {
      /* звук недоступен — просто пропускаем */
    }
  }

  // Поздравление (запускается в полночь)
  function playGreeting() {
    if (!state.soundOn || !state.unlocked) return;

    try {
      greetingSound.currentTime = 0;
      const attempt = greetingSound.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch(function () {});
      }
    } catch (error) {
      /* звук недоступен — просто пропускаем */
    }
  }

  // «Разблокировка» звука после первого касания/клика/нажатия клавиши
  function unlockAudio() {
    if (state.unlocked) return;
    state.unlocked = true;

    if (hintEl) hintEl.classList.add("is-hidden");

    // Короткий «холостой» запуск: браузер понимает, что звук разрешён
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

    // Если прямо сейчас новогоднее окно — запускаем поздравление
    if (state.festive) playGreeting();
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
      // Выключаем всё, что играет
      try { greetingSound.pause(); } catch (error) {}
      return;
    }

    // Включаем обратно
    if (!state.unlocked) {
      unlockAudio(); // сам запустит поздравление, если идёт окно
    } else if (state.festive) {
      playGreeting();
    }
  }

  /* ============================ НОВОГОДНИЙ РЕЖИМ ========================= */

  // Окно Нового года: 1 января, 00:00:00 – 00:05:59 по локальному времени
  // устройства. Срабатывает каждую новогоднюю ночь (31 декабря → 1 января).
  function isNewYearWindow(now) {
    return (
      now.getMonth() === 0 &&                    // январь (в JS месяцы с нуля)
      now.getDate() === 1 &&                     // 1-е число
      now.getHours() === 0 &&                    // час 00 — полночь
      now.getMinutes() <= NEW_YEAR_LAST_MINUTE   // 00:00 … 00:05
    );
  }

  // Включает/выключает праздничный режим по текущему времени
  function updateNewYearMode(now) {
    const inWindow = isNewYearWindow(now);

    if (inWindow && !state.festive) {
      // Праздник только что начался (или приложение открыто уже в окне)
      state.festive = true;
      bodyEl.classList.add("festive");
      bodyEl.classList.remove("everyday");
      playGreeting(); // сработает, если звук разблокирован
    } else if (!inWindow && state.festive) {
      // Праздник закончился (прошло 00:06)
      state.festive = false;
      bodyEl.classList.remove("festive");
      bodyEl.classList.add("everyday");
      try {
        greetingSound.pause();
        greetingSound.currentTime = 0;
      } catch (error) {}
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

  /* ===================== ТИК ОДИН РАЗ В СЕКУНДУ ========================== */

  // Обновляет всё, что зависит от текущего времени.
  // Вызывается из трёх мест:
  //   — rAF (плавные стрелки, каждый кадр);
  //   — setInterval раз в секунду (страховка для фоновых вкладок);
  //   — visibilitychange (мгновенный догон при возврате на вкладку).
  // Дублирование безопасно: табло/звук/Новый год срабатывают только при
  // фактической смене секунды (guard по state.lastSecond).
  function tick(now) {
    // Стрелки обновляем каждый вызов — ход плавный
    renderHands(now);

    const currentSecond = now.getSeconds();

    // А вот табло, звук и проверку Нового года — только при смене секунды
    if (currentSecond !== state.lastSecond) {
      state.lastSecond = currentSecond;
      renderDigital(now);
      playTick();
      updateNewYearMode(now);
    }
  }

  /* ============================ ГЛАВНЫЙ ЦИКЛ ============================= */

  function frame() {
    tick(new Date());
    window.requestAnimationFrame(frame);
  }

  /* ============================ СТАРТ ПРИЛОЖЕНИЯ ========================= */

  // Слушатели первого жеста (клик, касание, клавиша) — разблокировка звука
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

  function init() {
    buildClock();
    createSnow();
    updateSoundButton();

    // Первая отрисовка (чтобы не было «пустого» кадра)
    const now = new Date();
    renderHands(now);
    renderDigital(now);
    state.lastSecond = now.getSeconds();
    updateNewYearMode(now);

    // Кнопка звука
    soundToggleEl.addEventListener("click", toggleSound);

    // Первый жест пользователя разблокирует звук
    bindFirstGesture();

    // Запускаем плавную анимацию стрелок
    window.requestAnimationFrame(frame);

    // Страховка: в фоновой вкладке rAF может «засыпать»,
    // а setInterval всё равно срабатывает (с ограничением ~1 сек).
    // Это гарантирует, что в полночь праздничный режим и музыка
    // включатся, даже если вкладка была свёрнута.
    window.setInterval(function () {
      tick(new Date());
    }, 1000);

    // При возврате на вкладку — мгновенно догоняем время
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) tick(new Date());
    });
  }

  // Запуск после загрузки DOM
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();