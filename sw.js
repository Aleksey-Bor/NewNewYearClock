/* ============================================================================
   New Year show — Service Worker
   ----------------------------------------------------------------------------
   Нужен для установки приложения (PWA) и работы офлайн.
   Стратегия: cache-first (сначала кэш, потом сеть).
   При обновлении файлов ПОДНИМИ версию CACHE_NAME — иначе пользователи
   увидят старую версию, пока кэш не сбросится.
   ========================================================================== */

const CACHE_NAME = "nyshow-v1";

// Всё, что нужно для работы приложения офлайн
const ASSETS = [
  "./",
  "./index.html",
  "./instruction.html",
  "./script.js",
  "./style.css",
  "./manifest.json",
  "./icons/icon.svg",
  "./assets/DS-DIGIB.TTF",
  "./assets/favicon.ico",
  "./assets/matterhorn_rus_by_me.ttf",
  "./assets/songs.mp3",
  "./assets/tik-tik.mp3",
];

// Установка: кладём всё в кэш и активируемся сразу, не дожидаясь закрытия вкладок
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .catch((err) => console.warn("SW: не все файлы закэшированы:", err))
  );
  self.skipWaiting();
});

// Активация: удаляем старые кэши (от предыдущих версий)
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Запросы: сначала ищем в кэше, если нет — идём в сеть и кэшируем ответ
self.addEventListener("fetch", (event) => {
  // Работаем только с GET
  if (event.request.method !== "GET") return;

  // Не кэшируем внешние ссылки (например, youtube)
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          // Кэшируем только успешные ответы
          if (response && response.status === 200 && response.type === "basic") {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          // Нет сети и нет в кэше — для навигации отдаём index.html
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
        });
    })
  );
});