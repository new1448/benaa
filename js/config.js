// ============================================================
// ⚙️ إعدادات المشروع — عدّل القيم التالية فقط
// ============================================================
export const CONFIG = {
  // من: Supabase Dashboard → Settings → API
  SUPABASE_URL: "https://YOUR-PROJECT-REF.supabase.co",
  SUPABASE_ANON_KEY: "YOUR-SUPABASE-ANON-KEY",

  // رقم الواتساب الافتراضي للدعم (بصيغة دولية بدون + أو صفر البداية)
  // مثال مصر: 201xxxxxxxxx | مثال السعودية: 9665xxxxxxxx
  WHATSAPP_DEFAULT_NUMBER: "201000000000",

  APP_NAME: "رحلة الحياة الزوجية",

  // مفتاح VAPID العام (Public Key) لنظام الإشعارات (Web Push)
  // يُولَّد بأمر: npx web-push generate-vapid-keys — انظر قسم "الإشعارات" في README.md
  // هذا المفتاح "عام" فقط ولا مشكلة في وضعه هنا؛ المفتاح الخاص (Private Key)
  // يبقى دائماً سرّاً على خادم Supabase فقط (لا يوضع هنا أبداً).
  VAPID_PUBLIC_KEY: "ضع_مفتاح_VAPID_العام_هنا",
};
