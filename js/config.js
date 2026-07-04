// ============================================================
// ⚙️ إعدادات المشروع — عدّل القيم التالية فقط
// ============================================================
export const CONFIG = {
  // من: Supabase Dashboard → Settings → API
  SUPABASE_URL: "https://mwcazhtzycooosfefwsz.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13Y2F6aHR6eWNvb29zZmVmd3N6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxNzQxNTgsImV4cCI6MjA5ODc1MDE1OH0.rOVYrq9dBC3lo5pQkXca3j3s5fzvEH9uN5z3yVMvjFc",

  // رقم الواتساب الافتراضي للدعم (بصيغة دولية بدون + أو صفر البداية)
  // مثال مصر: 201xxxxxxxxx | مثال السعودية: 9665xxxxxxxx
  WHATSAPP_DEFAULT_NUMBER: "201064526023",

  APP_NAME: "رحلة الحياة الزوجية",

  // مفتاح VAPID العام (Public Key) لنظام الإشعارات (Web Push)
  // يُولَّد بأمر: npx web-push generate-vapid-keys — انظر قسم "الإشعارات" في README.md
  // هذا المفتاح "عام" فقط ولا مشكلة في وضعه هنا؛ المفتاح الخاص (Private Key)
  // يبقى دائماً سرّاً على خادم Supabase فقط (لا يوضع هنا أبداً).
  VAPID_PUBLIC_KEY: "BJJRbrbXX3735Rc7wujbuZ5QvrkEcF86UGMv31q65vuP-wZEA1DLELJBv4UN-F5MrqCmT6P7Rn96rKjT7Fyxhec",
};
