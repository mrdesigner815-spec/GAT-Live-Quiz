/* GAT Mentor Live: original career avatars, answer shapes and synthesized sounds. All drawn/generated here. */
const FUN = (() => {
  // ---------- avatars: careers for secondary students (our own drawings) ----------
  const SKIN = ['#f3cfae', '#e5b48a', '#c98f62', '#9a6544'];
  const BUD = [
    { n: 'طبيب',        k: 'doctor',     g: 'm', s: 1, bg: '#d9f1ff' },
    { n: 'طبيبة',       k: 'doctor',     g: 'f', s: 0, bg: '#e2f7ee', hj: '#3a6ea5' },
    { n: 'ضابط',        k: 'officer',    g: 'm', s: 2, bg: '#dfe6f5' },
    { n: 'طيار',        k: 'pilot',      g: 'm', s: 1, bg: '#dff1ff' },
    { n: 'مهندس',       k: 'engineer',   g: 'm', s: 2, bg: '#fff1d6' },
    { n: 'مهندسة',      k: 'engineer',   g: 'f', s: 1, bg: '#ffe9d9', hj: '#5a4a8a' },
    { n: 'مبرمج',       k: 'coder',      g: 'm', s: 0, bg: '#e6e2ff' },
    { n: 'باحثة علمية', k: 'scientist',  g: 'f', s: 2, bg: '#e0f7f6', hj: '#0f8c8c' },
    { n: 'رائد فضاء',   k: 'astronaut',  g: 'm', s: 1, bg: '#1d2a5c' },
    { n: 'إطفائي',      k: 'firefighter',g: 'm', s: 3, bg: '#ffe2db' },
    { n: 'معلم',        k: 'teacher',    g: 'm', s: 1, bg: '#f1ecdf' },
    { n: 'صيدلانية',    k: 'pharmacist', g: 'f', s: 1, bg: '#e6f7e0', hj: '#2f7a4f' },
    { n: 'محامٍ',       k: 'lawyer',     g: 'm', s: 0, bg: '#ece7f3' },
    { n: 'مهندسة معمارية', k: 'architect', g: 'f', s: 3, bg: '#e3eefc', hj: '#1b2f6e' },
    { n: 'إعلامية',     k: 'media',      g: 'f', s: 0, bg: '#fde6ef', hj: '#8a2f5a' },
    { n: 'مسعف',        k: 'medic',      g: 'm', s: 2, bg: '#ffe4e4' }
  ];
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(Math.min(255, Math.max(0, r * f))); g = Math.round(Math.min(255, Math.max(0, g * f))); b = Math.round(Math.min(255, Math.max(0, b * f)));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  let uid = 0;
  function avatar(i, size = 64) {
    const a = BUD[((i | 0) % BUD.length + BUD.length) % BUD.length];
    const id = 'av' + (++uid), sk = SKIN[a.s], skd = shade(sk, .86), hair = '#2a1d17';
    const f = a.g === 'f', hj = a.hj || '#333', hjd = shade(hj, .78);
    const torso = (fill, extra = '') => `<path d="M12 104C12 80 28 71 50 71s38 9 38 33z" fill="${fill}"/>${extra}`;
    const coat = (shirt, tie) => torso('#ffffff', `<path d="M40 72 50 90 60 72z" fill="${shirt}"/>${tie ? `<path d="M48 76h4l2 14-4 5-4-5z" fill="${tie}"/>` : ''}<path d="M40 72 50 92 46 104M60 72 50 92 54 104" stroke="#d6dde8" stroke-width="2" fill="none"/>`);
    const steth = `<path d="M38 73c-4 10-2 20 6 22M62 73c4 10 2 20-6 22" stroke="#3d4a5c" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="50" cy="96" r="4.5" fill="#9aa6b8" stroke="#3d4a5c" stroke-width="2"/>`;
    let back = '', body = '', head = '', front = '';
    // body by career
    switch (a.k) {
      case 'doctor': body = coat(f ? '#8ad0c8' : '#8fc3ee') + steth; break;
      case 'officer': body = torso('#1f3a68', `<path d="M42 72 50 84 58 72z" fill="#e9eef6"/><path d="M49 78h2l1 12-2 3-2-3z" fill="#13234f"/><circle cx="50" cy="94" r="1.8" fill="#f4c430"/><circle cx="50" cy="101" r="1.8" fill="#f4c430"/><rect x="18" y="80" width="14" height="4" rx="2" fill="#f4c430"/><rect x="68" y="80" width="14" height="4" rx="2" fill="#f4c430"/><path d="M62 88h9v4h-9z" fill="#d23a3a"/><path d="M62 92h9v3h-9z" fill="#2fa84f"/>`); break;
      case 'pilot': body = torso('#ffffff', `<path d="M44 72 50 80 56 72z" fill="#e8eef6"/><path d="M48 77h4l2 15-4 5-4-5z" fill="#13234f"/><rect x="17" y="79" width="16" height="5" rx="2" fill="#13234f"/><rect x="67" y="79" width="16" height="5" rx="2" fill="#13234f"/><path d="M19 81.5h12M69 81.5h12" stroke="#f4c430" stroke-width="1.6"/><path d="M60 88c3-2 9-2 12 0-3 1-9 1-12 0z" fill="#f4c430"/>`); break;
      case 'engineer': body = torso('#3c6fb6', `<path d="M24 80 40 73 50 104H22z M76 80 60 73 50 104h28z" fill="#ff8a00"/><path d="M27 88h18M28 96h20M73 88H55M72 96H52" stroke="#e9f0f7" stroke-width="3"/>`); break;
      case 'coder': body = torso('#2b2f45', `<path d="M38 72c2 8 22 8 24 0" stroke="#1b1e2e" stroke-width="3" fill="none"/><path d="M45 78v10M55 78v10" stroke="#cfd6e6" stroke-width="1.6"/><rect x="34" y="92" width="32" height="12" rx="2" fill="#9aa6b8"/><circle cx="50" cy="98" r="2.5" fill="#fff"/>`); break;
      case 'scientist': body = coat('#9fe3e0') + `<path d="M70 104v-10l-4-7h10l-4 7v10z" fill="#c6f6d5" stroke="#2f7a4f" stroke-width="1.6"/><path d="M66 100h10" stroke="#2fa84f" stroke-width="4"/>`; break;
      case 'astronaut': body = torso('#eef2f8', `<rect x="38" y="82" width="24" height="14" rx="3" fill="#cfd6e6"/><circle cx="44" cy="89" r="2.5" fill="#d23a3a"/><circle cx="51" cy="89" r="2.5" fill="#2f6fe0"/><circle cx="58" cy="89" r="2.5" fill="#4cb82e"/><rect x="20" y="82" width="10" height="7" rx="1" fill="#2f6fe0"/>`); break;
      case 'firefighter': body = torso('#3a3f4b', `<path d="M14 92h72M16 100h68" stroke="#f5d742" stroke-width="4"/><path d="M42 72 50 82 58 72z" fill="#b8402e"/>`); break;
      case 'teacher': body = torso('#ffffff', `<path d="M50 72v32" stroke="#e2e8f2" stroke-width="2"/><circle cx="50" cy="80" r="1.5" fill="#c6cfdc"/><circle cx="50" cy="88" r="1.5" fill="#c6cfdc"/><rect x="58" y="88" width="20" height="14" rx="2" fill="#1b2f6e"/><path d="M68 88v14" stroke="#f4c430" stroke-width="1.5"/>`); break;
      case 'pharmacist': body = coat('#a7e0b8') + `<g transform="translate(64 90) rotate(-30)"><rect x="-8" y="-3.5" width="16" height="7" rx="3.5" fill="#fff" stroke="#2f7a4f" stroke-width="1.4"/><path d="M0 -3.5h4.5a3.5 3.5 0 0 1 0 7H0z" fill="#e8457c"/></g>`; break;
      case 'lawyer': body = torso('#22252e', `<path d="M42 72 50 90 58 72z" fill="#fff"/><path d="M48 76h4l2 13-4 5-4-5z" fill="#7a1f2b"/><path d="M42 72 50 92 44 104M58 72 50 92 56 104" stroke="#3a3f4b" stroke-width="2" fill="none"/><g transform="translate(70 90)" stroke="#f4c430" stroke-width="1.6" fill="none"><path d="M0 -7v12M-7 -5h14M-7 -5l-3 6h6zM7 -5l-3 6h6z"/></g>`); break;
      case 'architect': body = torso('#5b6b8a', `<path d="M44 72 50 80 56 72z" fill="#dfe7f3"/><g transform="translate(66 92) rotate(-25)"><rect x="-14" y="-5" width="28" height="10" rx="5" fill="#2f6fe0"/><ellipse cx="14" cy="0" rx="3" ry="5" fill="#8fc3ee"/></g>`); break;
      case 'media': body = torso('#c94f7c', `<path d="M42 72 50 84 58 72z" fill="#f8dbe6"/><rect x="61" y="80" width="7" height="22" rx="3" fill="#2b2f45"/><circle cx="64.5" cy="79" r="7" fill="#3d4a5c"/><path d="M58.5 76h12M58.5 80h12" stroke="#6b7a99" stroke-width="1"/><rect x="60" y="86" width="9" height="5" fill="#e8457c"/>`); break;
      case 'medic': body = torso('#c8102e', `<path d="M14 94h72" stroke="#f5f5f5" stroke-width="4"/><rect x="60" y="78" width="12" height="12" rx="2" fill="#fff"/><path d="M66 80v8M62 84h8" stroke="#c8102e" stroke-width="3"/><path d="M42 72 50 82 58 72z" fill="#8a0b20"/>`); break;
    }
    // head
    const neck = `<path d="M43 58h14v16c-4 3-10 3-14 0z" fill="${skd}"/>`;
    const face = f
      ? `<ellipse cx="50" cy="44" rx="15" ry="18" fill="${sk}"/>`
      : `<circle cx="33" cy="45" r="4" fill="${skd}"/><circle cx="67" cy="45" r="4" fill="${skd}"/><ellipse cx="50" cy="43" rx="17" ry="20" fill="${sk}"/>`;
    const eyes = `<ellipse cx="43.5" cy="45" rx="2.4" ry="2.8" fill="#1b2140"/><ellipse cx="56.5" cy="45" rx="2.4" ry="2.8" fill="#1b2140"/><circle cx="44.3" cy="44" r=".8" fill="#fff"/><circle cx="57.3" cy="44" r=".8" fill="#fff"/><path d="M39.5 39.5q4-2.5 8 0M52.5 39.5q4-2.5 8 0" stroke="${f ? '#3a2a20' : hair}" stroke-width="${f ? 1.4 : 2}" fill="none" stroke-linecap="round"/>`;
    const mouth = `<path d="M44.5 53q5.5 5 11 0" stroke="#7a2e2e" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="39" cy="51" r="3" fill="#ff8a8a" opacity=".3"/><circle cx="61" cy="51" r="3" fill="#ff8a8a" opacity=".3"/>`;
    const beard = !f && (a.s >= 1) && ['teacher', 'officer', 'lawyer', 'medic'].includes(a.k)
      ? `<path d="M34 46c0 14 7 21 16 21s16-7 16-21c-2 8-6 12-9 12-2-2-4-3-7-3s-5 1-7 3c-3 0-7-4-9-12z" fill="${hair}" opacity=".9"/><path d="M44.5 54q5.5 3 11 0" stroke="${sk}" stroke-width="2.2" fill="none" stroke-linecap="round"/>` : '';
    const hairM = `<path d="M33 40c-1-14 7-22 17-22s18 8 17 22c-3-7-7-11-17-11s-14 4-17 11z" fill="${hair}"/>`;
    if (f) {
      back = `<path d="M50 20c-17 0-24 13-24 27 0 12 3 20-2 30h52c-5-10-2-18-2-30 0-14-7-27-24-27z" fill="${hj}"/>`;
      head = neck.replace(skd, hj) + face + eyes + mouth + `<path d="M34 36c3-11 29-11 32 0-5-5-27-5-32 0z" fill="${hjd}"/>`;
    } else {
      head = neck + face + eyes + mouth + beard;
    }
    // headwear / extras
    switch (a.k) {
      case 'officer': front = `<path d="M30 30c2-12 38-12 40 0l-2 6H32z" fill="#1f3a68"/><path d="M28 35h44c0 4-6 6-22 6s-22-2-22-6z" fill="#0f1c3a"/><rect x="31" y="31" width="38" height="3" fill="#f4c430"/><circle cx="50" cy="25" r="4" fill="#f4c430"/><path d="M47 25h6" stroke="#1f3a68" stroke-width="1.2"/>`; break;
      case 'pilot': front = `<path d="M30 31c1-11 39-11 40 0l-1 5H31z" fill="#13234f"/><path d="M29 35h42c0 4-7 6-21 6s-21-2-21-6z" fill="#0b1530"/><path d="M41 28c3-2 6-2 9 0 3-2 6-2 9 0-3 1-6 2-9 2s-6-1-9-2z" fill="#f4c430"/>`; break;
      case 'engineer': front = `<path d="M${f ? 30 : 29} 33c0-14 10-19 21-19s21 5 21 19z" fill="#ffc928"/><rect x="${f ? 26 : 25}" y="31" width="${f ? 48 : 50}" height="5" rx="2.5" fill="#f0b400"/><rect x="47" y="15" width="6" height="16" rx="2" fill="#f0b400"/>`; break;
      case 'coder': front = hairM + `<rect x="37" y="40" width="11" height="9" rx="3" fill="none" stroke="#1b2140" stroke-width="2"/><rect x="52" y="40" width="11" height="9" rx="3" fill="none" stroke="#1b2140" stroke-width="2"/><path d="M48 44h4" stroke="#1b2140" stroke-width="2"/><path d="M29 46c0-22 42-22 42 0" stroke="#2b2f45" stroke-width="4" fill="none"/><rect x="25" y="40" width="8" height="14" rx="4" fill="#7c4dff"/><rect x="67" y="40" width="8" height="14" rx="4" fill="#7c4dff"/>`; break;
      case 'scientist': front = `<rect x="34" y="28" width="32" height="9" rx="4.5" fill="#bde9ff" stroke="#3d4a5c" stroke-width="1.6"/><path d="M50 28v9" stroke="#3d4a5c" stroke-width="1.6"/>`; break;
      case 'astronaut': back = `<circle cx="50" cy="46" r="31" fill="#eef2f8"/>`; head = neck + face + eyes + mouth + hairM; front = `<circle cx="50" cy="46" r="27" fill="#8fd3ff" opacity=".22" stroke="#cfd6e6" stroke-width="4"/><path d="M33 31c5-6 12-8 18-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><rect x="66" y="16" width="6" height="8" rx="1" fill="#d23a3a"/>`; break;
      case 'firefighter': front = `<path d="M28 36c0-16 10-22 22-22s22 6 22 22z" fill="#d23a3a"/><path d="M24 35h52l-4 5H28z" fill="#a51f22"/><path d="M44 18h12v14H44z" fill="#f5d742"/><path d="M50 14v22" stroke="#a51f22" stroke-width="2"/>`; break;
      case 'teacher': front = `<defs><pattern id="${id}p" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#fff"/><path d="M0 0h3.5v3.5H0zM3.5 3.5H7V7H3.5z" fill="#d23a3a"/></pattern></defs><path d="M26 66c-2-10-3-24 2-34 4-9 13-13 22-13s18 4 22 13c5 10 4 24 2 34l-8 2c2-10 2-22-2-28-3-5-8-7-14-7s-11 2-14 7c-4 6-4 18-2 28z" fill="url(#${id}p)" stroke="#b02a2a" stroke-width="1.2"/><path d="M30 31c8-5 32-5 40 0" stroke="#111" stroke-width="3.5" fill="none"/><path d="M31 35c8-4 30-4 38 0" stroke="#111" stroke-width="3" fill="none"/><rect x="37" y="41" width="11" height="8" rx="3" fill="none" stroke="#3a2a20" stroke-width="1.6"/><rect x="52" y="41" width="11" height="8" rx="3" fill="none" stroke="#3a2a20" stroke-width="1.6"/><path d="M48 44h4" stroke="#3a2a20" stroke-width="1.6"/>`; break;
      case 'doctor': case 'lawyer': case 'medic': if (!f) front = hairM; if (a.k === 'doctor' && !f) front += `<circle cx="50" cy="27" r="5" fill="#cfd6e6" stroke="#9aa6b8" stroke-width="1.5"/>`; break;
      case 'architect': front = `<path d="M62 30l8-14 3 2-8 14z" fill="#f4c430"/><path d="M70 16l3 2 1-4z" fill="#3a2a20"/>`; break;
      case 'media': case 'pharmacist': break;
    }
    if (!f && !front && !['astronaut'].includes(a.k)) front = hairM;
    return `<svg class="bud" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><defs><clipPath id="${id}c"><circle cx="50" cy="50" r="49"/></clipPath></defs><circle cx="50" cy="50" r="49" fill="${a.bg}"/><g clip-path="url(#${id}c)">${back}${body}${head}${front}</g><circle cx="50" cy="50" r="48" fill="none" stroke="#fff" stroke-width="2.5"/></svg>`;
  }
  const avatarName = i => BUD[((i | 0) % BUD.length + BUD.length) % BUD.length].n;

  // ---------- answer shapes (our own set) ----------
  const COLORS = ['#7c4dff', '#00a6a6', '#ff8a00', '#e8457c'];
  const SHAPES = [
    '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff"/></svg>',
    '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l15 8.5v17L20 37 5 28.5v-17z" fill="#fff"/></svg>',
    '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M26 4a16 16 0 1 0 10 26A13 13 0 1 1 26 4z" fill="#fff"/></svg>',
    '<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="#fff"><circle cx="20" cy="10" r="7"/><circle cx="20" cy="30" r="7"/><circle cx="10" cy="20" r="7"/><circle cx="30" cy="20" r="7"/></g><circle cx="20" cy="20" r="4" fill="rgba(0,0,0,.18)"/></svg>'
  ];
  const TF = [
    { c: '#00a6a6', s: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 21l7 7 15-16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { c: '#e8457c', s: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M11 11l18 18M29 11 11 29" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>' }
  ];
  function tile(q, i) {
    if (q.t === 'tf') return { color: TF[i].c, shape: TF[i].s };
    return { color: COLORS[i % 4], shape: SHAPES[i % 4] };
  }
  const TYPE_AR = { mcq: 'اختر الإجابة', tf: 'صح أم خطأ؟', type: 'اكتب الإجابة', order: 'رتّب الخطوات' };

  // ---------- sound (synthesized, original) ----------
  let ctx = null, muted = localStorage.getItem('gq_mute') === '1', musicT = null, musicKind = null, master = null;
  function ac() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); master = ctx.createGain(); master.gain.value = .5; master.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function note(f, t0, dur, type = 'triangle', vol = .18) {
    const c = ac(); if (!c || muted) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.0008, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + .05);
  }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function sfx(name) {
    const c = ac(); if (!c || muted) return; const t = c.currentTime;
    const seq = {
      tick: [[84, 0, .06, 'square', .05]],
      go: [[67, 0, .12], [72, .1, .12], [79, .2, .25]],
      ok: [[76, 0, .12, 'sine', .22], [83, .1, .3, 'sine', .22]],
      bad: [[50, 0, .25, 'sawtooth', .08], [46, .18, .35, 'sawtooth', .08]],
      gong: [[45, 0, 1.2, 'sine', .3], [57, 0, .8, 'triangle', .1]],
      pop: [[79, 0, .08, 'sine', .15], [86, .05, .1, 'sine', .12]],
      send: [[72, 0, .08, 'sine', .14], [76, .06, .12, 'sine', .14]],
      win: [[60, 0, .18], [64, .16, .18], [67, .32, .18], [72, .48, .5], [67, .7, .15], [72, .82, .7]],
      drum: Array.from({ length: 14 }, (_, k) => [38 + (k % 2), k * .07, .09, 'square', .05 + k * .006]),
      fanfare: [[67, 0, .14], [67, .15, .14], [67, .3, .14], [72, .45, .5], [76, .95, .18], [79, 1.12, .18], [84, 1.3, .9], [72, 1.3, .9, 'sine', .12], [76, 1.3, .9, 'sine', .1]],
      coin: [[88, 0, .07, 'square', .06], [93, .07, .16, 'square', .06]]
    }[name] || [];
    seq.forEach(([m, d, du, ty, v]) => note(hz(m), t + d, du, ty || 'triangle', v || .18));
  }
  // two original loops: calm lobby arpeggio, faster pulse while a question is open
  const LOOPS = {
    lobby: { step: .26, bass: [48, 48, 55, 55, 53, 53, 50, 50], mel: [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 81, 77, 74, 77] },
    think: { step: .18, bass: [45, 45, 45, 45, 41, 41, 43, 43], mel: [69, 0, 72, 0, 76, 0, 72, 0, 65, 0, 69, 0, 67, 0, 71, 0] }
  };
  let want = null;
  function music(kind) {
    want = kind || null;
    if (musicKind === kind && musicT) return; stopMusic(); if (!kind || muted) return; musicKind = kind;
    const c = ac(); if (!c) return; const L = LOOPS[kind]; let i = 0, next = c.currentTime + .05;
    musicT = setInterval(() => {
      while (next < c.currentTime + .3) {
        const m = L.mel[i % L.mel.length]; if (m) note(hz(m), next, L.step * .9, 'triangle', .06);
        if (i % 2 === 0) note(hz(L.bass[(i / 2) % L.bass.length]), next, L.step * 1.8, 'sine', .09);
        i++; next += L.step;
      }
    }, 80);
  }
  function stopMusic() { clearInterval(musicT); musicT = null; musicKind = null; }
  function setMuted(v) { muted = v; localStorage.setItem('gq_mute', v ? '1' : '0'); const k = want; stopMusic(); if (!v && k) music(k); }
  const isMuted = () => muted;

  return { BUD, avatar, avatarName, tile, TYPE_AR, sfx, music, stopMusic, setMuted, isMuted, unlock: ac, COLORS };
})();
