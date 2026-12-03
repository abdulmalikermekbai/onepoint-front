"use client";

export default function FloatingWhatsApp() {
  const waUrl = `https://wa.me/77075511979?text=${encodeURIComponent("Здравствуйте! Хочу проконсультироваться по выбору ноутбука.")}`;

  return (
    <>
      {/* Floating WhatsApp on bottom left */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa-btn"
        aria-label="Написать в WhatsApp"
      >
        <span className="wa-pulse" />
        <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.556 4.122 1.528 5.855L.057 23.082a1 1 0 0 0 1.224 1.3l5.396-1.416A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.896 0-3.665-.522-5.176-1.432l-.361-.217-3.742.981.999-3.648-.235-.374A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
        <span className="floating-wa-label">WhatsApp</span>
      </a>

      {/* Floating Telegram Bot Assistant on bottom right */}
      <a
        href="https://t.me/onepointkzbot"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-tg-btn"
        aria-label="Подобрать ноутбук в Telegram-боте @onepointkzbot"
        title="Telegram-бот @onepointkzbot — поможет подобрать ноутбук и ответит на все вопросы 24/7"
      >
        <span className="tg-pulse" />
        <span className="floating-tg-icon-wrap">
          <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-2.04 9.617c-.15.698-.551.868-1.116.54l-3.085-2.272-1.488 1.433c-.165.164-.303.302-.62.302l.22-3.148 5.713-5.16c.248-.22-.054-.343-.385-.123L7.24 14.613l-3.037-.95c-.66-.207-.672-.66.138-.977l11.865-4.572c.55-.2 1.032.134.856.955z" />
          </svg>
          <span className="floating-tg-dot" />
        </span>
        <span className="floating-tg-label">
          <span className="floating-tg-title">Подбор в Telegram</span>
          <span className="floating-tg-sub">Бот-помощник 24/7</span>
        </span>
      </a>
    </>
  );
}
