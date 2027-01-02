# 🎄 New Year show — Новогодние часы

> **[🇧🇾 Беларуская](#-беларуская) · [🇷🇺 Русский](#-русский) · [🇬🇧 English](#-english)**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat&logo=javascript&logoColor=black)](#)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?style=flat&logo=pwa&logoColor=white)](#)
[![Made with ❤️](https://img.shields.io/badge/Made%20with-%E2%9D%A4%EF%B8%8F-red)](#)

---

## 🇧🇾 Беларуская

### 🎄 New Year show — Навагодні гадзіннік

**New Year show** — гэта інтэрактыўны навагодні гадзіннік, які ператварае навагоднюю ноч у сапраўднае шоу. Адкрыйце яго ў браўзеры перад поўначчу, і роўна ў **00:00** вас чакаюць феерверк, канфеты, віншаванне і музыка.

Праграма можа быць усталяваная як звычайная праграма (PWA): са сваёй іконкай, у асобным акне, без адраснага радка.

### ✨ Магчымасці

- ⏰ **Аналагавы гадзіннік** з плаўным ходам стрэлак (праз `requestAnimationFrame`, без рыўкоў)
- 🕐 **Лічбавае табло** з гадзінамі, хвілінамі, секундамі і датай; шырыня стала не залежыць ад лічбаў
- ❄️ **Зімовая атмасфера**: анімаваны снег, зорнае неба, змярканне па краях
- 🎆 **Навагодні рэжым** (1 студзеня, 00:00:00–00:04:59 — роўна 5 хвілін):
  - феерверк на `<canvas>`: ракеты, светлыя іскры, канфеты
  - віншаванне «С Новым Годам!» з пералівістым залатым тэкстам
  - музыка `songs.mp3` па крузе
- 🔊 **Кіраванне гукам**: кнопка «уключыць / выключыць», аўтаматычная разблакіроўка па першым жэсце
- 🎁 **Спасылка на навагоднюю праграму** схаваная за назвай брэнда «New Year show» на цыферблаце
- 📲 **PWA**: усталёўваецца ў Chrome як праграма (іконка, асобнае акно, праца офлайн)
- 📱 **Адаптыўны дызайн** для мабільных, планшэтаў і дэсктопа
- ♿ Павага да налады `prefers-reduced-motion` (адключае анімацыі для тых, хто так пажадаў)
- 🧪 **Кансольныя каманды для тэста** святочнага шоу без чакання поўначы
- 🌍 Праца ва ўсіх сучасных браўзерах

### 🚀 Хуткі старт

1. Спампуйце рэпазітар:
   ```bash
   git clone https://github.com/Aleksey-Bor/NewYearClock.git
   ```
2. Адкрыйце файл `index.html` у браўзеры (або запублікуйце на GitHub Pages — гл. ніжэй).
3. Націсніце (дкранульцеся) экран у любым месцы — гэта «разблакуе» гук.
4. Не дазваляйце прыладзе засынаць — у поўнач вас чакае сюрпрыз 🎁

> 💡 **Парада:** для найлепшага відовішча адкрыйце праграму ў поўнаэкранным рэжыме (клавіша `F11` на камп'ютары альбо адпаведная кнопка на тэлефоне) або ўсталюйце яе як PWA.

### 📲 Усталёўка як праграма (PWA)

PWA працуе толькі па **HTTPS** або на **localhost**. Самы просты спосаб — GitHub Pages:

1. У рэпазітары: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, папка `/ (root)` → Save**.
2. Праз 1–2 хвіліны праграма будзе даступная па адрасе:
   `https://aleksey-bor.github.io/NewYearClock/`
3. Адкрыйце гэты адрас у **Chrome**.
4. У адрасным радку з'явіцца значок усталёўкі (манітор са стрэлкай) → **Усталяваць**.
   Альбо праз меню: **⋮ → Захаваць і падзяліцца → Усталяваць праграму…**
5. Гатова: праграма з'явіцца ў меню «Пуск» / на працоўным стале / на панэлі задач са сваёй іконкай і будзе адкрывацца **без адраснага радка**.

Для лакальнага тэсту:

```bash
npx serve .
# або
python -m http.server 8000
```

Затым адкрыйце `http://localhost:8000` у Chrome — усталёўка працуе гэтак жа, як на HTTPS.

> ⚠️ **Абнаўленні і кэш.** Service Worker (`sw.js`) кэшуе файлы для працы офлайн. Калі вы змянілі `script.js`, `style.css` ці іншыя файлы — **падніміце версію** `CACHE_NAME` у `sw.js` (напрыклад, `nyshow-v1` → `nyshow-v2`), інакш карыстальнікі ўсталяванай праграмы могуць бачыць старую версію.

### 🧪 Тэставанне навагодняга шоу

Не хочаце чакаць поўначы ці змяняць сістэмны час? Адкрыйце кансоль браўзера (`F12` → вкладка **Console**) і выканайце:

```js
startNewYearShow()        // запусціць шоу на 5 хвілін
startNewYearShow(0.2)     // на 12 секунд (любы лік хвілін)
startNewYearShow(0.05)    // на 3 секунды — каб паглядзець старт
stopNewYearShow()         // спыніць датэрмінова
NYSHOW.debug()            // вывесці стан у кансоль (для дыягностыкі)
```

> 🔊 Браўзеры не дазваляюць аўтазапуск гуку без жэсту карыстальніка. Пасля каманды **націсніце / дкранульцеся** старонкі — і зайграе `songs.mp3`. У кансолі з'явіцца паведамленне `🎵 Праздничная музыка запущена`.

### 🎁 Спасылка за брэндам

Назва брэнда **New Year show** на цыферблаце — гэта спасылка на **навагоднюю праграму**:

👉 [https://www.youtube.com/live/rqdNRrpPXxA](https://www.youtube.com/live/rqdNRrpPXxA?si=9Lif4HY_ajYA8LcV)

Націсніце на яе — і адкрыецца трансляцыя ў новай укладцы.

### 🗂 Структура праекта

```
NewYearClock/
├── 📁 assets/                    # Нязменныя рэсурсы (не рэдагаваць!)
│   ├── DS-DIGIB.TTF              # Шрыфт для лічбавага табло
│   ├── favicon.ico               # Іконка-фолбэк
│   ├── matterhorn_rus_by_me.ttf  # Навагодні шрыфт
│   ├── songs.mp3                 # Музыка віншавання
│   └── tik-tik.mp3               # Гук цікання
├── 📁 icons/
│   └── icon.svg                  # Іконка праграмы (PWA, maskable-safe)
├── index.html                    # Галоўная старонка (гадзіннік)
├── instruction.html              # Старонка інструкцыі
├── manifest.json                 # PWA-маніфест (назва, колеры, display: standalone)
├── sw.js                         # Service Worker (кэш, праца офлайн)
├── script.js                     # Лагіка праграмы + canvas-феерверк
├── style.css                     # Стылі
└── README.md                     # Гэты файл
```

### ⚙️ Як гэта працуе

| Элемент | Рэалізацыя |
|---|---|
| Стрэлкі | CSS `transform: rotate()` + `requestAnimationFrame`, плаўны ход з улікам мілісекунд |
| Лічбавае табло | `Intl.DateTimeFormat` для даты, `padStart` для часу; фіксаваная шырыня `2ch`/`1ch` — табло не «дрыгаецца» |
| Снег | Дынамічная генерацыя ў `script.js` + CSS-анімацыя |
| Феерверк | `<canvas>` 2D: фізіка ракет, іскры з ад'ектыўным святлом, канфеты |
| Навагодні рэжым | Праверка `1 студзеня, 00:00:00–00:04:59` (роўна 300 с) кожную секунду |
| Надзейнасць | `requestAnimationFrame` + страхавальны `setInterval` + `visibilitychange` (працуе нават у згорнутай укладцы) |
| Гук | HTML5 `<audio>`, разблакаванне па першым жэсце, паўторная спроба запуску па кліку |
| PWA | `manifest.json` (`display: standalone`) + `sw.js` (cache-first) |
| Адаптыўнасць | CSS `clamp()`, `dvh`, `safe-area-inset` |

### 🌐 Сумяшчальнасць

| Браўзер | Статус |
|---|---|
| Chrome 90+ | ✅ (усталёўка PWA) |
| Edge 90+ | ✅ (усталёўка PWA) |
| Firefox 88+ | ✅ |
| Safari 15+ | ✅ |
| Opera 76+ | ✅ |

### 👤 Аўтар

**BARKOUSKI** — [aleksey-bor.github.io/CV](https://aleksey-bor.github.io/CV/)

### 📄 Ліцэнзія

MIT License — карыстайцеся свабодна, спасылка на аўтара вітаецца.

---

## 🇷🇺 Русский

### 🎄 New Year show — Новогодние часы

**New Year show** — это интерактивные новогодние часы, превращающие новогоднюю ночь в настоящее шоу. Откройте приложение в браузере перед полуночью — и ровно в **00:00** вас ждут фейерверк, конфетти, поздравление и музыка.

Приложение можно установить как обычную программу (**PWA**): со своей иконкой, в отдельном окне и без адресной строки.

### ✨ Возможности

- ⏰ **Аналоговые часы** с плавным ходом стрелок (через `requestAnimationFrame`, без рывков)
- 🕐 **Электронное табло** с часами, минутами, секундами и датой; ширина не зависит от цифр
- ❄️ **Зимняя атмосфера**: анимированный снег, звёздное небо, затемнение по краям
- 🎆 **Новогодний режим** (1 января, 00:00:00–00:04:59 — ровно 5 минут):
  - фейерверк на `<canvas>`: ракеты, светящиеся искры, конфетти
  - поздравление «С Новым Годом!» с переливающимся золотым текстом
  - музыка `songs.mp3` по кругу
- 🔊 **Управление звуком**: кнопка «включить / выключить», авторазблокировка по первому жесту
- 🎁 **Ссылка на праздничную программу** скрыта за названием бренда «New Year show» на циферблате
- 📲 **PWA**: устанавливается в Chrome как приложение (иконка, отдельное окно, офлайн-работа)
- 📱 **Адаптивный дизайн** для мобильных, планшетов и десктопа
- ♿ Уважение к настройке `prefers-reduced-motion` (отключает анимации для тех, кто так пожелал)
- 🧪 **Консольные команды для теста** праздничного шоу без ожидания полуночи
- 🌍 Работа во всех современных браузерах

### 🚀 Быстрый старт

1. Склонируйте репозиторий:
   ```bash
   git clone https://github.com/Aleksey-Bor/NewYearClock.git
   ```
2. Откройте файл `index.html` в браузере (или опубликуйте на GitHub Pages — см. ниже).
3. Коснитесь (кликните) экран в любом месте — это «разблокирует» звук.
4. Не давайте устройству засыпать — в полночь вас ждёт сюрприз 🎁

> 💡 **Совет:** для лучшего эффекта откройте приложение в полноэкранном режиме (клавиша `F11` на компьютере или соответствующая кнопка на телефоне) либо установите его как PWA.

### 📲 Установка как приложение (PWA)

PWA работает только по **HTTPS** или на **localhost**. Самый простой способ — GitHub Pages:

1. В репозитории: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, папка `/ (root)` → Save**.
2. Через 1–2 минуты приложение будет доступно по адресу:
   `https://aleksey-bor.github.io/NewYearClock/`
3. Откройте этот адрес в **Chrome**.
4. В адресной строке появится значок установки (монитор со стрелкой) → **Установить**.
   Или через меню: **⋮ → Сохранить и поделиться → Установить приложение…**
5. Готово: приложение появится в меню «Пуск» / на рабочем столе / на панели задач со своей иконкой и будет открываться **без адресной строки**.

Для локального теста:

```bash
npx serve .
# или
python -m http.server 8000
```

Затем откройте `http://localhost:8000` в Chrome — установка работает так же, как на HTTPS.

> ⚠️ **Обновления и кэш.** Service Worker (`sw.js`) кэширует файлы для офлайн-работы. Если вы изменили `script.js`, `style.css` или другие файлы — **поднимите версию** `CACHE_NAME` в `sw.js` (например, `nyshow-v1` → `nyshow-v2`), иначе пользователи установленного приложения могут видеть старую версию.

### 🧪 Тестирование новогоднего шоу

Не хотите ждать полуночи или менять системное время? Откройте консоль браузера (`F12` → вкладка **Console**) и выполните:

```js
startNewYearShow()        // запустит шоу на 5 минут
startNewYearShow(0.2)     // на 12 секунд (любое число минут)
startNewYearShow(0.05)    // на 3 секунды — чтобы посмотреть старт
stopNewYearShow()         // остановить досрочно
NYSHOW.debug()            // вывести состояние в консоль (для диагностики)
```

> 🔊 Браузеры не разрешают автозапуск звука без жеста пользователя. После команды **кликните / коснитесь** страницы — и заиграет `songs.mp3`. В консоли появится сообщение `🎵 Праздничная музыка запущена`.

### 🎁 Ссылка за брендом

Название бренда **New Year show** на циферблате — это ссылка на **праздничную программу**:

👉 [https://www.youtube.com/live/rqdNRrpPXxA](https://www.youtube.com/live/rqdNRrpPXxA?si=9Lif4HY_ajYA8LcV)

Нажмите на неё — и откроется трансляция в новой вкладке.

### 🗂 Структура проекта

```
NewYearClock/
├── 📁 assets/                    # Неизменяемые ресурсы (не редактировать!)
│   ├── DS-DIGIB.TTF              # Шрифт для электронного табло
│   ├── favicon.ico               # Иконка-фолбэк
│   ├── matterhorn_rus_by_me.ttf  # Новогодний шрифт
│   ├── songs.mp3                 # Музыка поздравления
│   └── tik-tik.mp3               # Звук тиканья
├── 📁 icons/
│   └── icon.svg                  # Иконка приложения (PWA, maskable-safe)
├── index.html                    # Главная страница (часы)
├── instruction.html              # Страница инструкции
├── manifest.json                 # PWA-манифест (название, цвета, display: standalone)
├── sw.js                         # Service Worker (кэш, офлайн-работа)
├── script.js                     # Логика приложения + canvas-фейерверк
├── style.css                     # Стили
└── README.md                     # Этот файл
```

### ⚙️ Как это работает

| Элемент | Реализация |
|---|---|
| Стрелки | CSS `transform: rotate()` + `requestAnimationFrame`, плавный ход с учётом миллисекунд |
| Электронное табло | `Intl.DateTimeFormat` для даты, `padStart` для времени; фиксированная ширина `2ch`/`1ch` — табло не «дёргается» |
| Снег | Динамическая генерация в `script.js` + CSS-анимация |
| Фейерверк | `<canvas>` 2D: физика ракет, искры с аддитивным светом, конфетти |
| Новогодний режим | Проверка `1 января, 00:00:00–00:04:59` (ровно 300 с) каждую секунду |
| Надёжность | `requestAnimationFrame` + страховочный `setInterval` + `visibilitychange` (работает даже в свёрнутой вкладке) |
| Звук | HTML5 `<audio>`, разблокировка по первому жесту, повторная попытка запуска по клику |
| PWA | `manifest.json` (`display: standalone`) + `sw.js` (cache-first) |
| Адаптивность | CSS `clamp()`, `dvh`, `safe-area-inset` |

### 🌐 Совместимость

| Браузер | Статус |
|---|---|
| Chrome 90+ | ✅ (установка PWA) |
| Edge 90+ | ✅ (установка PWA) |
| Firefox 88+ | ✅ |
| Safari 15+ | ✅ |
| Opera 76+ | ✅ |

### 👤 Автор

**BARKOUSKI** — [aleksey-bor.github.io/CV](https://aleksey-bor.github.io/CV/)

### 📄 Лицензия

MIT License — пользуйтесь свободно, ссылка на автора приветствуется.

---

## 🇬🇧 English

### 🎄 New Year show — New Year Clock

**New Year show** is an interactive New Year clock that turns New Year's Eve into a real show. Open it in your browser before midnight — and right at **00:00** you'll be greeted with fireworks, confetti, congratulations and music.

The app can be installed as a regular program (**PWA**): with its own icon, in a separate window and without an address bar.

### ✨ Features

- ⏰ **Analog clock** with smooth hand movement (via `requestAnimationFrame`, no jitter)
- 🕐 **Digital display** with hours, minutes, seconds and date; width does not depend on the digits
- ❄️ **Winter atmosphere**: animated snow, starry sky, vignette
- 🎆 **New Year mode** (January 1, 00:00:00–00:04:59 — exactly 5 minutes):
  - `<canvas>` fireworks: rockets, glowing sparks, confetti
  - "С Новым Годом!" greeting with a shimmering gold text
  - `songs.mp3` music on loop
- 🔊 **Sound control**: mute / unmute button, auto-unlock on first gesture
- 🎁 **Party program link** hidden behind the "New Year show" brand name on the clock face
- 📲 **PWA**: installable in Chrome as an app (icon, separate window, offline work)
- 📱 **Responsive design** for mobile, tablet and desktop
- ♿ Respects `prefers-reduced-motion` (disables animations for users who prefer so)
- 🧪 **Console commands** to test the celebration without waiting for midnight
- 🌍 Works in all modern browsers

### 🚀 Quick Start

1. Clone the repository:
   ```bash
   git clone https://github.com/Aleksey-Bor/NewYearClock.git
   ```
2. Open `index.html` in your browser (or publish via GitHub Pages — see below).
3. Tap (click) anywhere on the screen to unlock the audio.
4. Keep your device awake — a surprise awaits at midnight 🎁

> 💡 **Tip:** for the best experience, open the app in fullscreen mode (`F11` on desktop or the corresponding button on mobile) or install it as a PWA.

### 📲 Install as an App (PWA)

PWA works only over **HTTPS** or on **localhost**. The easiest way is GitHub Pages:

1. In the repository: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save**.
2. After 1–2 minutes the app will be available at:
   `https://aleksey-bor.github.io/NewYearClock/`
3. Open this URL in **Chrome**.
4. An install icon (monitor with arrow) will appear in the address bar → **Install**.
   Or via menu: **⋮ → Save and share → Install app…**
5. Done: the app appears in the Start menu / on the desktop / on the taskbar with its own icon and opens **without an address bar**.

For local testing:

```bash
npx serve .
# or
python -m http.server 8000
```

Then open `http://localhost:8000` in Chrome — installation works the same as over HTTPS.

> ⚠️ **Updates and cache.** The Service Worker (`sw.js`) caches files for offline work. If you change `script.js`, `style.css` or other files — **bump the version** of `CACHE_NAME` in `sw.js` (e.g. `nyshow-v1` → `nyshow-v2`), otherwise users of the installed app may see the old version.

### 🧪 Testing the New Year Show

Don't want to wait for midnight or change your system time? Open the browser console (`F12` → **Console** tab) and run:

```js
startNewYearShow()        // start the show for 5 minutes
startNewYearShow(0.2)     // for 12 seconds (any number of minutes)
startNewYearShow(0.05)    // for 3 seconds — to see the start
stopNewYearShow()         // stop early
NYSHOW.debug()            // print state to console (for diagnostics)
```

> 🔊 Browsers do not allow audio autoplay without a user gesture. After the command, **click / tap** the page — and `songs.mp3` will play. The console will show `🎵 Праздничная музыка запущена`.

### 🎁 Brand Link

The brand name **New Year show** on the clock face is a link to the **party program**:

👉 [https://www.youtube.com/live/rqdNRrpPXxA](https://www.youtube.com/live/rqdNRrpPXxA?si=9Lif4HY_ajYA8LcV)

Click it to open the live stream in a new tab.

### 🗂 Project Structure

```
NewYearClock/
├── 📁 assets/                    # Immutable resources (do not edit!)
│   ├── DS-DIGIB.TTF              # Digital display font
│   ├── favicon.ico               # Fallback icon
│   ├── matterhorn_rus_by_me.ttf  # New Year font
│   ├── songs.mp3                 # Greeting music
│   └── tik-tik.mp3               # Ticking sound
├── 📁 icons/
│   └── icon.svg                  # App icon (PWA, maskable-safe)
├── index.html                    # Main page (clock)
├── instruction.html              # Instruction page
├── manifest.json                 # PWA manifest (name, colors, display: standalone)
├── sw.js                         # Service Worker (cache, offline)
├── script.js                     # Application logic + canvas fireworks
├── style.css                     # Styles
└── README.md                     # This file
```

### ⚙️ How It Works

| Element | Implementation |
|---|---|
| Hands | CSS `transform: rotate()` + `requestAnimationFrame`, smooth movement with milliseconds |
| Digital display | `Intl.DateTimeFormat` for date, `padStart` for time; fixed `2ch`/`1ch` width — no jitter |
| Snow | Dynamic generation in `script.js` + CSS animation |
| Fireworks | `<canvas>` 2D: rocket physics, additive-light sparks, confetti |
| New Year mode | Check for `January 1, 00:00:00–00:04:59` (exactly 300 s) every second |
| Reliability | `requestAnimationFrame` + fallback `setInterval` + `visibilitychange` (works even in a background tab) |
| Sound | HTML5 `<audio>`, unlock on first gesture, retry on click |
| PWA | `manifest.json` (`display: standalone`) + `sw.js` (cache-first) |
| Responsiveness | CSS `clamp()`, `dvh`, `safe-area-inset` |

### 🌐 Browser Support

| Browser | Status |
|---|---|
| Chrome 90+ | ✅ (PWA install) |
| Edge 90+ | ✅ (PWA install) |
| Firefox 88+ | ✅ |
| Safari 15+ | ✅ |
| Opera 76+ | ✅ |

### 👤 Author

**BARKOUSKI** — [aleksey-bor.github.io/CV](https://aleksey-bor.github.io/CV/)

### 📄 License

MIT License — feel free to use, attribution is appreciated.

---

<div align="center">

**🎄 С Новым Годом! · З Новым Годам! · Happy New Year! 🎄**

</div>


