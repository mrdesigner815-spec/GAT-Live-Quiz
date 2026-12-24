/* GAT Mentor Live Quiz: shared helpers (public, no secrets: the key below is Supabase's public "anon" key; all data is protected server-side). */
const GQ = (() => {
  const URL_ = 'https://wupaknfphtvowaskdban.supabase.co';
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1cGFrbmZwaHR2b3dhc2tkYmFuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQxMjQ5NTMsImV4cCI6MjEwOTcwMDk1M30.1-pSyLW3vgjEWoVnAe2tvXlcjuaxvR1xNuM7Q78wFlY';

  const ERR = {
    NO_SESSION: 'رمز الاختبار غير صحيح. تأكد من الرقم وحاول مرة ثانية.',
    ENDED: 'انتهى هذا الاختبار.',
    NOT_ENDED: 'المراجعة تفتح بعد ما ينتهي الاختبار.',
    BAD_Q: 'رقم السؤال غير موجود.',
    NAME_TAKEN: 'هذا الاسم موجود في الاختبار. اكتب اسمك الثلاثي أو أضف رقمًا.',
    BAD_NAME: 'اكتب اسمك من حرفين إلى 30 حرفًا.',
    RUDE_NAME: 'هذا الاسم غير مناسب. اختر اسمًا مستعارًا محترمًا، مثل: نجم القدرات.',
    FULL: 'الاختبار ممتلئ.',
    NOT_STARTED: 'الاختبار لم يبدأ بعد.',
    PAUSED: 'الاختبار متوقف مؤقتًا. انتظر المعلم.',
    TIME_UP: 'انتهى الوقت.',
    FINISHED: 'أنهيت الاختبار.',
    NO_PLAYER: 'انتهت جلستك في هذا الاختبار. ادخل من جديد.',
    AUTH: 'انتهت جلسة الأدمن. سجّل الدخول من جديد.',
    LOCKED: 'محاولات خاطئة كثيرة. انتظر 5 دقائق ثم حاول.',
    WEAK: 'كلمة المرور يجب أن تكون 6 أحرف أو أكثر.',
    ALREADY_SET: 'كلمة مرور الأدمن موجودة مسبقًا. سجّل الدخول بها.',
    NO_PASSWORD: 'لم تُنشأ كلمة مرور بعد.',
    WRONG: 'كلمة المرور الحالية غير صحيحة.',
    BAD_DEADLINE: 'اختر موعد نهاية في المستقبل.',
    BAD_INPUT: 'تأكد من البيانات المدخلة.',
    NO_TEST: 'الاختبار غير موجود.',
    NET: 'تعذّر الاتصال. تأكد من الإنترنت وحاول مرة ثانية.'
  };

  async function rpc(fn, args = {}) {
    let res;
    try {
      res = await fetch(`${URL_}/rest/v1/rpc/${fn}`, {
        method: 'POST',
        headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(args)
      });
    } catch (e) { const err = new Error(ERR.NET); err.code = 'NET'; throw err; }
    const txt = await res.text();
    let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (_) { data = txt; }
    if (!res.ok) {
      const code = (data && data.message) || 'NET';
      const err = new Error(ERR[code] || ERR.NET); err.code = code; throw err;
    }
    return data;
  }

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mmss = s => {
    if (s == null) return '--:--';
    s = Math.max(0, Math.floor(s));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0');
  };
  const longLeft = s => {
    if (s == null) return '';
    if (s >= 86400) return `${Math.floor(s / 86400)} يوم و${Math.floor((s % 86400) / 3600)} ساعة`;
    if (s >= 3600) return `${Math.floor(s / 3600)} ساعة و${Math.floor((s % 3600) / 60)} دقيقة`;
    return mmss(s);
  };
  const fmtDate = iso => iso ? new Date(iso).toLocaleString('ar-SA-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }) : '';

  function toast(msg, kind = '') {
    let t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.className = 'show ' + kind;
    clearTimeout(t._h); t._h = setTimeout(() => t.className = '', 3200);
  }

  // custom confirm dialog (no native alerts)
  function ask(title, body, okText = 'نعم', danger = false) {
    return new Promise(resolve => {
      const d = document.createElement('div');
      d.className = 'modal-back';
      d.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt">
        <h3 id="mt">${esc(title)}</h3><p>${esc(body)}</p>
        <div class="modal-actions"><button class="btn ${danger ? 'danger' : 'primary'}" data-ok>${esc(okText)}</button>
        <button class="btn ghost" data-no>إلغاء</button></div></div>`;
      document.body.appendChild(d);
      const done = v => { d.remove(); resolve(v); };
      d.querySelector('[data-ok]').onclick = () => done(true);
      d.querySelector('[data-no]').onclick = () => done(false);
      d.onclick = e => { if (e.target === d) done(false); };
      d.querySelector('[data-ok]').focus();
    });
  }

  function confetti(n = 120) {
    const c = document.createElement('canvas');
    c.className = 'confetti'; document.body.appendChild(c);
    const x = c.getContext('2d'); const W = c.width = innerWidth, H = c.height = innerHeight;
    const cols = ['#4cb82e', '#1b2f6e', '#c99a2e', '#e94b3c', '#2f8fd8', '#f2c94c'];
    const p = Array.from({ length: n }, () => ({ x: Math.random() * W, y: -20 - Math.random() * H * .5, r: 4 + Math.random() * 6, c: cols[Math.random() * cols.length | 0], vx: -2 + Math.random() * 4, vy: 2 + Math.random() * 4, a: Math.random() * 6 }));
    let f = 0;
    (function tick() {
      x.clearRect(0, 0, W, H);
      p.forEach(q => { q.x += q.vx; q.y += q.vy; q.a += .1; x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillStyle = q.c; x.fillRect(-q.r / 2, -q.r / 2, q.r, q.r * .6); x.restore(); });
      if (++f < 220) requestAnimationFrame(tick); else c.remove();
    })();
  }

  const LINKS = [
    { k: 'yt', t: 'يوتيوب', s: '@GATMentor: الدروس كاملة', u: 'https://www.youtube.com/@GATMentor' },
    { k: 'ig', t: 'إنستغرام', s: 'gat.mentor', u: 'https://www.instagram.com/gat.mentor' },
    { k: 'tt', t: 'تيك توك', s: '@mr..designer16', u: 'https://www.tiktok.com/@mr..designer16' },
    { k: 'fb', t: 'فيسبوك', s: 'GAT Mentor', u: 'https://www.facebook.com/profile.php?id=61597587524017' },
    { k: 'pt', t: 'اختبار تحديد المستوى المجاني', s: 'القسم اللفظي إنجليزي', u: 'https://mrdesigner815-spec.github.io/GAT-Placement-Test' }
  ];
  const QUIZZES = [
    ['اقرأ للمعنى أولًا', 'https://mrdesigner815-spec.github.io/pop-quiz-lesson-1'],
    ['معنى الكلمة من السياق', 'https://mrdesigner815-spec.github.io/Pop-quiz-lesson-2'],
    ['المعلومة المهمة في النص', 'https://mrdesigner815-spec.github.io/Pop-quiz-lesson-3'],
    ['العلاقة بين الجمل', 'https://mrdesigner815-spec.github.io/Pop-quiz-lesson-4'],
    ['اختيار أفضل إجابة', 'https://mrdesigner815-spec.github.io/Pop-quiz-lesson-5']
  ];
  const ICONS = {
    yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8ZM9.7 15.1V8.9L15.5 12Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 2.2c-2.7 0-3 0-4 .1-3.6.2-5.6 2.2-5.8 5.8-.1 1-.1 1.3-.1 4s0 3 .1 4c.2 3.6 2.2 5.6 5.8 5.8 1 .1 1.3.1 4 .1s3 0 4-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1 .1-1.3.1-4s0-3-.1-4c-.2-3.6-2.2-5.6-5.8-5.8-1-.1-1.3-.1-4-.1Z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.3V8.5a8.2 8.2 0 0 0 4.8 1.5V6.7h-1Z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z"/></svg>',
    pt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>'
  };

  const INTRO = 'GAT Mentor قناة تعليمية متخصصة في القسم اللفظي (الإنجليزي) من اختبار القدرات العامة. سلسلة GAT in 5 تشرح كل مهارة في 5 دقائق: افهم المعنى، معنى الكلمة من السياق، المعلومة المهمة، العلاقة بين الجمل، واختيار أفضل إجابة، مع أسئلة تدريبية وحيل سريعة. يقدّمها معلم لغة إنجليزية خبير، حاصل على شهادة TESOL من جامعة ولاية أريزونا (Arizona State University)، وعلى الرخصة المهنية من هيئة تقويم التعليم والتدريب.';

  function postText(liveLink) {
    return [
      '🎯 GAT Mentor | قدرات لفظي إنجليزي',
      '',
      liveLink ? `🏆 الاختبار المباشر (الدرسان 1 و2 + قطعة استيعاب، 30 درجة): ${liveLink}` : null,
      liveLink ? '' : null,
      '📝 اختبارات الدروس:',
      ...QUIZZES.map((q, i) => `${i + 1}️⃣ ${q[0]}: ${q[1].replace('https://', '')}`),
      '',
      '🌐 تابعنا على كل المنصات:',
      '▶️ يوتيوب: youtube.com/@GATMentor',
      '📸 إنستغرام: instagram.com/gat.mentor',
      '🎵 تيك توك: tiktok.com/@mr..designer16',
      '📘 فيسبوك: facebook.com/profile.php?id=61597587524017',
      '',
      'اختبار تحديد المستوى المجاني: mrdesigner815-spec.github.io/GAT-Placement-Test',
      '▶ الدروس كاملة: youtube.com/@GATMentor',
      '#قدرات_انجليزي #اختبار_القدرات #قياس #ثالث_ثانوي #GAT'
    ].filter(x => x !== null).join('\n');
  }

  function renderChannel(el, liveLink) {
    el.innerHTML = `
      <section class="card channel" aria-labelledby="ch-t">
        <div class="ch-head"><img src="assets/icon.png" alt="" width="56" height="56"><div>
          <h2 id="ch-t">عن قناة GAT Mentor</h2><p class="muted">THINK · DECODE · MASTER</p></div></div>
        <p class="intro">${esc(INTRO)}</p>
        <h3 class="sub">تابعنا على كل المنصات</h3>
        <div class="links">${LINKS.map(l => `<a class="lnk ${l.k}" href="${l.u}" target="_blank" rel="noopener"><span class="ic">${ICONS[l.k]}</span><span><b>${esc(l.t)}</b><small>${esc(l.s)}</small></span></a>`).join('')}</div>
        <h3 class="sub">اختبارات الدروس القصيرة</h3>
        <ol class="quizlist">${QUIZZES.map((q, i) => `<li><a href="${q[1]}" target="_blank" rel="noopener"><span class="n">${i + 1}</span>${esc(q[0])}</a></li>`).join('')}</ol>
        <details class="post"><summary>البوست الجاهز بكل الروابط</summary>
          <pre dir="rtl" id="postText">${esc(postText(liveLink))}</pre>
          <button class="btn ghost sm" type="button" id="copyPost">انسخ البوست</button>
        </details>
      </section>`;
    const b = el.querySelector('#copyPost');
    b.onclick = async () => {
      try { await navigator.clipboard.writeText(postText(liveLink)); toast('تم نسخ البوست ✓', 'ok'); }
      catch (_) { toast('ظلّل النص وانسخه يدويًا'); }
    };
  }

  return { rpc, $, $$, esc, mmss, longLeft, fmtDate, toast, ask, confetti, renderChannel, postText, ERR };
})();
