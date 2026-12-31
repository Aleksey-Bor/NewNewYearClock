```markdown
# 🎄 New Year show — Новогодние часы

> **[🇧🇾 Беларуская](#-беларуская) · [🇷🇺 Русский](#-русский) · [🇬🇧 English](#-english)**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat&logo=javascript&logoColor=black)](#)
[![Made with ❤️](https://img.shields.io/badge/Made%20with-%E2%9D%A4%EF%B8%8F-red)](#)

---

## 🇧🇾 Беларуская

### 🎄 New Year show — Навагодні гадзіннік

**New Year show** — гэта інтэрактыўны навагодні гадзіннік, які ператварае навагоднюю ноч у сапраўднае шоу. Адкрыйце яго ў браўзеры перад поўначчу, і роўна ў **00:00** вас чакае салют, музыка і віншаванне.

### ✨ Магчымасці

- ⏰ **Аналагавы гадзіннік** з плаўным ходам стрэлак (праз `requestAnimationFrame`, без рыўкоў)
- 🕐 **Лічбавае табло** з гадзінамі, хвілінамі, секундамі і датай
- ❄️ **Зімовая атмасфера**: анімаваны снег, зорнае неба, святло, што блішчыць
- 🎆 **Навагодні рэжым** (1 студзеня, 00:00–00:05): салют, віншаванне і музыка
- 🔊 **Кіраванне гукам**: кнопка «уключыць / выключыць»
- 🎁 **Спасылка на навагоднюю праграму** схаваная за назвай брэнда «New Year show» на цыферблаце
- 📱 **Адаптыўны дызайн** для мабільных, планшэтаў і дэсктопа
- ♿ Павага да налады `prefers-reduced-motion` (адключае анімацыі для карыстальнікаў, якія так пажадалі)
- 🌍 Праца ва ўсіх сучасных браўзерах

### 🚀 Хуткі старт

1. Спампуйце рэпазітар:
   ```bash
   git clone https://github.com/USERNAME/AnalogClock.git
   ```
2. Адкрыйце файл `index.html` у браўзеры.
3. Націсніце (дкранульцеся) экран у любым месцы — гэта «разблакуе» гук.
4. Не дазваляйце прыладзе засынаць — у поўнач вас чакае сюрпрыз 🎁

> 💡 **Парада:** для найлепшага відовішча адкрыйце праграму ў поўнаэкранным рэжыме (клавіша `F11` на камп'ютары альбо адпаведная кнопка на тэлефоне).

### 🎁 Спасылка за брэндам

Назва брэнда **New Year show** на цыферблаце — гэта спасылка на **навагоднюю праграму**:

👉 [https://www.youtube.com/live/rqdNRrpPXxA](https://www.youtube.com/live/rqdNRrpPXxA?si=9Lif4HY_ajYA8LcV)

Націсніце на яе — і адкрыецца трансляцыя ў новай укладцы.

### 🗂 Структура праекта

```
AnalogClock/
├── 📁 assets/                    # Нязменныя рэсурсы (не рэдагаваць!)
│   ├── DS-DIGIB.TTF              # Шрыфт для лічбавага табло
│   ├── favicon.ico               # Іконка сайта
│   ├── fireworks.gif             # Гіфка салюту
│   ├── matterhorn_rus_by_me.ttf  # Навагодні шрыфт
│   ├── songs.mp3                 # Музыка віншавання
│   └── tik-tik.mp3               # Гук цікання
├── index.html                    # Галоўная старонка (гадзіннік)
├── instruction.html              # Старонка інструкцыі
├── script.js                     # Лагіка праграмы
├── style.css                     # Стылі
└── README.md                     # Гэты файл
```

### ⚙️ Як гэта працуе

| Элемент | Рэалізацыя |
|---|---|
| Стрэлкі | CSS `transform: rotate()` + `requestAnimationFrame` |
| Лічбавае табло | `Intl.DateTimeFormat` для даты, `padStart` для часу |
| Снег | Дынамічная генерацыя ў `script.js` + CSS-анімацыя |
| Навагодні рэжым | Праверка `1 студзеня 00:00–00:05` кожную секунду |
| Гук | HTML5 `<audio>`, разблакаванне па першым жэсце |
| Адаптыўнасць | CSS `clamp()`, `dvh`, `safe-area-inset` |

### 🌐 Сумяшчальнасць

| Браўзер | Статус |
|---|---|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 15+ | ✅ |
| Edge 90+ | ✅ |
| Opera 76+ | ✅ |

### 👤 Аўтар

**BARKOUSKI** — [aleksey-bor.github.io/CV](https://aleksey-bor.github.io/CV/)

### 📄 Ліцэнзія

MIT License — карыстайцеся свабодна, спасылка на аўтара вітаецца.

---

## 🇷🇺 Русский

### 🎄 New Year show — Новогодние часы

**New Year show** — это интерактивные новогодние часы, превращающие новогоднюю ночь в настоящее шоу. Откройте приложение в браузере перед полуночью — и ровно в **00:00** вас ждут салют, музыка и поздравление.

### ✨ Возможности

- ⏰ **Аналоговые часы** с плавным ходом стрелок (через `requestAnimationFrame`, без рывков)
- 🕐 **Электронное табло** с часами, минутами, секундами и датой
- ❄️ **Зимняя атмосфера**: анимированный снег, звёздное небо, мерцающий свет
- 🎆 **Новогодний режим** (1 января, 00:00–00:05): салют, поздравление и музыка
- 🔊 **Управление звуком**: кнопка «включить / выключить»
- 🎁 **Ссылка на праздничную программу** скрыта за названием бренда «New Year show» на циферблате
- 📱 **Адаптивный дизайн** для мобильных, планшетов и десктопа
- ♿ Уважение к настройке `prefers-reduced-motion` (отключает анимации для тех, кто так пожелал)
- 🌍 Работа во всех современных браузерах

### 🚀 Быстрый старт

1. Склонируйте репозиторий:
   ```bash
   git clone https://github.com/USERNAME/AnalogClock.git
   ```
2. Откройте файл `index.html` в браузере.
3. Коснитесь (кликните) экран в любом месте — это «разблокирует» звук.
4. Не давайте устройству засыпать — в полночь вас ждёт сюрприз 🎁

> 💡 **Совет:** для лучшего эффекта откройте приложение в полноэкранном режиме (клавиша `F11` на компьютере или соответствующая кнопка на телефоне).

### 🎁 Ссылка за брендом

Название бренда **New Year show** на циферблате — это ссылка на **праздничную программу**:

👉 [https://www.youtube.com/live/rqdNRrpPXxA](https://www.youtube.com/live/rqdNRrpPXxA?si=9Lif4HY_ajYA8LcV)

Нажмите на неё — и откроется трансляция в новой вкладке.

### 🗂 Структура проекта

```
AnalogClock/
├── 📁 assets/                    # Неизменяемые ресурсы (не редактировать!)
│   ├── DS-DIGIB.TTF              # Шрифт для электронного табло
│   ├── favicon.ico               # Иконка сайта
│   ├── fireworks.gif             # Гифка салюта
│   ├── matterhorn_rus_by_me.ttf  # Новогодний шрифт
│   ├── songs.mp3                 # Музыка поздравления
│   └── tik-tik.mp3               # Звук тиканья
├── index.html                    # Главная страница (часы)
├── instruction.html              # Страница инструкции
├── script.js                     # Логика приложения
├── style.css                     # Стили
└── README.md                     # Этот файл
```

### ⚙️ Как это работает

| Элемент | Реализация |
|---|---|
| Стрелки | CSS `transform: rotate()` + `requestAnimationFrame` |
| Электронное табло | `Intl.DateTimeFormat` для даты, `padStart` для времени |
| Снег | Динамическая генерация в `script.js` + CSS-анимация |
| Новогодний режим | Проверка `1 января 00:00–00:05` каждую секунду |
| Звук | HTML5 `<audio>`, разблокировка по первому жесту |
| Адаптивность | CSS `clamp()`, `dvh`, `safe-area-inset` |

### 🌐 Совместимость

| Браузер | Статус |
|---|---|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 15+ | ✅ |
| Edge 90+ | ✅ |
| Opera 76+ | ✅ |

### 👤 Автор

**BARKOUSKI** — [aleksey-bor.github.io/CV](https://aleksey-bor.github.io/CV/)

### 📄 Лицензия

MIT License — пользуйтесь свободно, ссылка на автора приветствуется.

---

## 🇬🇧 English

### 🎄 New Year show — New Year Clock

**New Year show** is an interactive New Year clock that turns New Year's Eve into a real show. Open it in your browser before midnight — and right at **00:00** you'll be greeted with fireworks, music and congratulations.

### ✨ Features

- ⏰ **Analog clock** with smooth hand movement (via `requestAnimationFrame`, no jitter)
- 🕐 **Digital display** with hours, minutes, seconds and date
- ❄️ **Winter atmosphere**: animated snow, starry sky, shimmering light
- 🎆 **New Year mode** (January 1, 00:00–00:05): fireworks, congratulations and music
- 🔊 **Sound control**: mute / unmute button
- 🎁 **Party program link** hidden behind the "New Year show" brand name on the clock face
- 📱 **Responsive design** for mobile, tablet and desktop
- ♿ Respects `prefers-reduced-motion` (disables animations for users who prefer so)
- 🌍 Works in all modern browsers

### 🚀 Quick Start

1. Clone the repository:
   ```bash
   git clone https://github.com/USERNAME/AnalogClock.git
   ```
2. Open `index.html` in your browser.
3. Tap (click) anywhere on the screen to unlock the audio.
4. Keep your device awake — a surprise awaits at midnight 🎁

> 💡 **Tip:** for the best experience, open the app in fullscreen mode (`F11` on desktop or the corresponding button on mobile).

### 🎁 Brand Link

The brand name **New Year show** on the clock face is a link to the **party program**:

👉 [https://www.youtube.com/live/rqdNRrpPXxA](https://www.youtube.com/live/rqdNRrpPXxA?si=9Lif4HY_ajYA8LcV)

Click it to open the live stream in a new tab.

### 🗂 Project Structure

```
AnalogClock/
├── 📁 assets/                    # Immutable resources (do not edit!)
│   ├── DS-DIGIB.TTF              # Digital display font
│   ├── favicon.ico               # Site icon
│   ├── fireworks.gif             # Fireworks GIF
│   ├── matterhorn_rus_by_me.ttf  # New Year font
│   ├── songs.mp3                 # Greeting music
│   └── tik-tik.mp3               # Ticking sound
├── index.html                    # Main page (clock)
├── instruction.html              # Instruction page
├── script.js                     # Application logic
├── style.css                     # Styles
└── README.md                     # This file
```

### ⚙️ How It Works

| Element | Implementation |
|---|---|
| Hands | CSS `transform: rotate()` + `requestAnimationFrame` |
| Digital display | `Intl.DateTimeFormat` for date, `padStart` for time |
| Snow | Dynamic generation in `script.js` + CSS animation |
| New Year mode | Check for `January 1, 00:00–00:05` every second |
| Sound | HTML5 `<audio>`, unlocked on first user gesture |
| Responsiveness | CSS `clamp()`, `dvh`, `safe-area-inset` |

### 🌐 Browser Support

| Browser | Status |
|---|---|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 15+ | ✅ |
| Edge 90+ | ✅ |
| Opera 76+ | ✅ |

### 👤 Author

**BARKOUSKI** — [aleksey-bor.github.io/CV](https://aleksey-bor.github.io/CV/)

### 📄 License

MIT License — feel free to use, attribution is appreciated.

---

<div align="center">

**🎄 С Новым Годом! · З Новым Годам! · Happy New Year! 🎄**

</div>
```
