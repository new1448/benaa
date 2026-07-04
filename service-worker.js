const CACHE_NAME = "rehla-cache-v3";
// مسارات نسبية عمداً (وليست بادئة بـ /) حتى يعمل التطبيق بشكل صحيح
// سواء نُشر على جذر الدومين (Netlify) أو داخل مسار فرعي (GitHub Pages: user.github.io/repo/)
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/variables.css",
  "./css/layout.css",
  "./css/components.css",
  "./css/admin.css",
  "./css/assistant.css",
  "./js/config.js",
  "./js/state.js",
  "./js/supabaseClient.js",
  "./js/auth.js",
  "./js/dashboard.js",
  "./js/journal.js",
  "./js/support.js",
  "./js/app.js",
  "./js/lessonAssistant.js",
  "./js/push.js",
  "./js/utils/sanitize.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
];

// تثبيت: تخزين هيكل التطبيق الأساسي (App Shell)
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

// تفعيل: حذف أي كاش قديم
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// استراتيجية الجلب:
// - أصول ثابتة (CSS/JS/صور) → Cache First
// - طلبات Supabase (بيانات) → Network First مع رجوع للكاش عند انقطاع الاتصال
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  if (url.hostname.includes("supabase.co")) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

// ============================================================
// 🔔 استقبال إشعار Push حقيقي (يصل من Edge Function: send-notification)
// الصيغة المتوقعة لبيانات الإشعار: { title, body, url }
// ============================================================
self.addEventListener("push", (event) => {
  let payload = { title: "رحلة الحياة الزوجية", body: "لديك إشعار جديد" };
  try {
    if (event.data) payload = { ...payload, ...event.data.json() };
  } catch (_e) {
    // لو وصلت البيانات كنص عادي بدل JSON، نعرضها كما هي في نص الإشعار
    if (event.data) payload.body = event.data.text();
  }

  const options = {
    body: payload.body,
    icon: "./assets/icons/icon-192.png",
    badge: "./assets/icons/icon-192.png",
    dir: "rtl",
    lang: "ar",
    data: { url: payload.url || "./" },
  };

  event.waitUntil(self.registration.showNotification(payload.title, options));
});

// ============================================================
// 🔔 الضغط على الإشعار: فتح التطبيق (أو التركيز عليه) على الرابط المحدد
// ============================================================
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "./";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        // لو التطبيق مفتوح بالفعل في تبويب، ركّز عليه وغيّر الرابط بدل فتح تبويب جديد
        if ("focus" in client) {
          client.postMessage({ type: "navigate", url: targetUrl });
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
