/**
 * FooterSocial — سوشيال الفوتر (فوتر سوشيال)
 * -------------------------------------------------
 * صف دواير صغيرة فيها رموز مواقع التواصل (فيسبوك، يوتيوب، X، تيك توك،
 * إنستجرام، لينكدإن) من footerData.ts.
 *
 * التأثيرات عند الهوف:
 *   - الدايرة ترتفع لفوق شوية (-translate-y-1).
 *   - الحدود والخلفية تتحول لسماوي.
 *   - لون الرمز يتغير حسب الموقع (فيسبوك أزرق، يوتيوب أحمر...).
 *   - مفيش underline هنا لأن اللينكات رموز مش نصوص.
 *
 * ملحوظة: كل اللينكات href="#" لحد ما تحط الروابط الحقيقية للحسابات
 * (وبعدها ضيف target="_blank" و rel="noopener noreferrer").
 */

import { socialLinks } from "./data/footerData";

export default function FooterSocial() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href="#"
          aria-label={social.name}
          title={social.name}
          className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/10 ${social.color}`}
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
}