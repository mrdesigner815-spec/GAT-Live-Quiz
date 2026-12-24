/* GAT Mentor Live: themed question worlds (our own drawings). Each question is shown inside one world. */
const THEME = (() => {
  const ICON = {
    island: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="26" width="48" height="30" rx="4" fill="#9a5b25"/><path d="M8 30c0-12 10-18 24-18s24 6 24 18z" fill="#b8742f"/><rect x="8" y="28" width="48" height="5" fill="#f4c430"/><rect x="28" y="30" width="8" height="12" rx="2" fill="#f4c430"/><circle cx="32" cy="36" r="2" fill="#7a4512"/><path d="M14 56V34M50 56V34" stroke="#f4c430" stroke-width="3"/></svg>',
    sub: '<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="38" rx="26" ry="13" fill="#ffc928"/><rect x="24" y="16" width="14" height="14" rx="4" fill="#ffb300"/><path d="M31 16V8h7" stroke="#6b7a99" stroke-width="3" fill="none"/><circle cx="20" cy="38" r="5" fill="#5ec8f2" stroke="#d49400" stroke-width="2.5"/><circle cx="34" cy="38" r="5" fill="#5ec8f2" stroke="#d49400" stroke-width="2.5"/><path d="M58 38l6-7v14z" fill="#ffb300"/></svg>',
    pyramids: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M30 10 2 56h56z" fill="#e8b25e"/><path d="M30 10 58 56H36z" fill="#c78a3a"/><path d="M48 30 34 56h28z" fill="#d9a04c"/><path d="M48 30l14 26h-8z" fill="#b5782c"/><circle cx="52" cy="12" r="6" fill="#ffd23f"/></svg>',
    space: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4c10 8 14 20 12 34H20C18 24 22 12 32 4z" fill="#f2f5fb"/><circle cx="32" cy="24" r="6" fill="#5ec8f2" stroke="#2f6fe0" stroke-width="2.5"/><path d="M20 38 10 50l12-4zM44 38l10 12-12-4z" fill="#e8457c"/><path d="M24 40h16l-3 8H27z" fill="#9aa6b8"/><path d="M27 48c1 6 3 9 5 12 2-3 4-6 5-12z" fill="#ff8a00"/></svg>',
    jungle: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 60V28" stroke="#7a4a1e" stroke-width="5"/><path d="M32 30C20 14 6 18 2 24c12-2 20 2 30 6z" fill="#2fa84f"/><path d="M32 30c12-16 26-12 30-6-12-2-20 2-30 6z" fill="#3cb44b"/><path d="M32 28C26 12 32 4 40 2c-4 8-4 16-8 26z" fill="#6bd26b"/><circle cx="20" cy="44" r="6" fill="#e8457c"/><circle cx="44" cy="46" r="5" fill="#ffd23f"/></svg>'
  };
  const LIST = {
    island:   { n: 'جزيرة الكنز',  goal: '💰', tip: 'كل إجابة صحيحة تقرّبك من الكنز!' },
    sub:      { n: 'مهمة الغواصة', goal: '🐚', tip: 'انزل للأعماق وافتح أسرار المحيط!' },
    pyramids: { n: 'سر الأهرامات', goal: '🏺', tip: 'اصعد الهرم واكتشف الحجرة السرية!' },
    space:    { n: 'رحلة الفضاء',  goal: '🪐', tip: 'انطلق بصاروخك نحو الكوكب البعيد!' },
    jungle:   { n: 'مغامرة الغابة', goal: '🛕', tip: 'شق طريقك في الغابة حتى المعبد!' }
  };
  const ORDER = ['island', 'sub', 'pyramids', 'space', 'jungle'];
  const PICK = [{ id: 'mix', n: 'منوّع', e: '🎲' }].concat(ORDER.map(id => ({ id, n: LIST[id].n, e: '' })));
  const forQ = (theme, i) => (theme && LIST[theme]) ? theme : ORDER[(((i | 0) % 5) + 5) % 5];
  const rnd = (a, b) => a + Math.random() * (b - a);

  function scene(id) {
    let g = '';
    if (id === 'island') {
      let clouds = '', waves = '', birds = '';
      for (let i = 0; i < 4; i++) clouds += `<g class="sc-drift" style="animation-duration:${rnd(60, 110)}s;animation-delay:-${rnd(0, 80)}s"><g transform="translate(${rnd(0, 1600)} ${rnd(60, 260)}) scale(${rnd(.7, 1.4)})"><ellipse cx="0" cy="0" rx="70" ry="26" fill="#fff" opacity=".9"/><ellipse cx="40" cy="-14" rx="44" ry="30" fill="#fff" opacity=".9"/><ellipse cx="-36" cy="-6" rx="36" ry="22" fill="#fff" opacity=".9"/></g></g>`;
      for (let i = 0; i < 5; i++) waves += `<path class="sc-wave" style="animation-duration:${6 + i * 2}s" d="M-200 ${560 + i * 70} q50 -18 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" stroke="#e8fbff" stroke-width="5" fill="none" opacity="${.5 - i * .07}"/>`;
      for (let i = 0; i < 3; i++) birds += `<path class="sc-bob" style="animation-delay:-${i}s" d="M${300 + i * 90} ${180 + i * 30} q14 -14 28 0 q14 -14 28 0" stroke="#1b2f6e" stroke-width="4" fill="none"/>`;
      g = `<defs><linearGradient id="thS1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3f7"/><stop offset=".55" stop-color="#bdeeff"/></linearGradient><linearGradient id="thS2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16b3c9"/><stop offset="1" stop-color="#05628e"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#thS1)"/><circle cx="1360" cy="150" r="80" fill="#ffe066"/><circle cx="1360" cy="150" r="120" fill="#ffe066" opacity=".25" class="sc-pulse"/>${clouds}${birds}
        <rect y="500" width="1600" height="400" fill="url(#thS2)"/>${waves}
        <ellipse cx="230" cy="820" rx="360" ry="110" fill="#f2d48a"/><ellipse cx="230" cy="800" rx="300" ry="80" fill="#f7e2a6"/>
        <g class="sc-sway" style="transform-origin:200px 800px"><path d="M200 800c-6-120 6-220 40-300" stroke="#8a5a2b" stroke-width="22" fill="none" stroke-linecap="round"/>
        <path d="M240 500c-80-40-150-20-190 30 60-20 120-20 190-30zM240 500c60-70 140-80 200-50-70 0-130 20-200 50zM240 500c20-80 90-120 160-120-60 30-110 70-160 120zM240 500c-50-70-130-90-190-60 70 10 130 30 190 60z" fill="#2fa84f"/><circle cx="235" cy="512" r="14" fill="#7a4a1e"/><circle cx="256" cy="508" r="12" fill="#7a4a1e"/></g>
        <g transform="translate(330 720)"><rect x="0" y="20" width="110" height="64" rx="8" fill="#9a5b25"/><path d="M0 28c0-26 22-40 55-40s55 14 55 40z" fill="#b8742f"/><rect x="0" y="24" width="110" height="9" fill="#f4c430"/><rect x="47" y="26" width="16" height="22" rx="3" fill="#f4c430"/><circle cx="55" cy="10" r="40" fill="#ffd23f" opacity=".25" class="sc-pulse"/></g>
        <path class="sc-ship" d="M0 0h120l-20 30H20z M58 0V-90l50 70h-50z" fill="#fff" stroke="#1b2f6e" stroke-width="4" transform="translate(1100 600)"/>`;
    } else if (id === 'sub') {
      let bub = '', fish = '', rays = '', weed = '';
      for (let i = 0; i < 26; i++) bub += `<circle class="sc-rise" cx="${rnd(0, 1600)}" cy="${rnd(700, 950)}" r="${rnd(4, 16)}" fill="none" stroke="#bfefff" stroke-width="3" opacity=".7" style="animation-duration:${rnd(7, 16)}s;animation-delay:-${rnd(0, 16)}s"/>`;
      for (let i = 0; i < 7; i++) { const y = rnd(200, 700), s = rnd(.6, 1.3), c = ['#ff8a00', '#ffd23f', '#e8457c', '#7ee25a'][i % 4]; fish += `<g class="sc-swim" style="animation-duration:${rnd(26, 50)}s;animation-delay:-${rnd(0, 50)}s"><g transform="translate(0 ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="30" ry="16" fill="${c}"/><path d="M-26 0l-22-14v28z" fill="${c}"/><circle cx="16" cy="-4" r="4" fill="#0b1f3a"/></g></g>`; }
      for (let i = 0; i < 6; i++) rays += `<polygon class="sc-pulse" style="animation-delay:-${i}s" points="${200 + i * 260},0 ${300 + i * 260},0 ${420 + i * 240},900 ${240 + i * 240},900" fill="#ffffff" opacity=".05"/>`;
      for (let i = 0; i < 14; i++) { const x = rnd(0, 1600), h = rnd(120, 300); weed += `<path class="sc-sway" style="transform-origin:${x}px 900px;animation-duration:${rnd(4, 7)}s" d="M${x} 900c-30 -${h / 3} 30 -${h / 1.6} 0 -${h}" stroke="${i % 2 ? '#2fa84f' : '#1f8a5a'}" stroke-width="12" fill="none" stroke-linecap="round"/>`; }
      g = `<defs><linearGradient id="thO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b6fa8"/><stop offset=".6" stop-color="#063d6e"/><stop offset="1" stop-color="#021a38"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#thO)"/>${rays}${fish}
        <g class="sc-subm"><g transform="translate(0 330)"><ellipse cx="0" cy="0" rx="150" ry="62" fill="#ffc928"/><rect x="-40" y="-110" width="80" height="62" rx="16" fill="#ffb300"/><path d="M0 -110v-50h40" stroke="#9aa6b8" stroke-width="10" fill="none"/><circle cx="-70" cy="0" r="24" fill="#9fe6ff" stroke="#d49400" stroke-width="9"/><circle cx="0" cy="0" r="24" fill="#9fe6ff" stroke="#d49400" stroke-width="9"/><circle cx="70" cy="0" r="24" fill="#9fe6ff" stroke="#d49400" stroke-width="9"/><path d="M-150 0l-50-40v80z" fill="#ffb300"/><path d="M150 -10l60 -10v20z" fill="#fff59d" opacity=".5"/></g></g>
        <path d="M0 860c200-40 400-20 600-30s500-30 1000 10V900H0z" fill="#d9c38a"/>${weed}${bub}`;
    } else if (id === 'pyramids') {
      let stars = '', sand = '';
      for (let i = 0; i < 30; i++) stars += `<circle class="sc-twinkle" cx="${rnd(0, 1600)}" cy="${rnd(0, 260)}" r="${rnd(1, 3)}" fill="#fff" style="animation-delay:-${rnd(0, 4)}s"/>`;
      for (let i = 0; i < 18; i++) sand += `<circle class="sc-blow" cx="${rnd(0, 1600)}" cy="${rnd(600, 880)}" r="${rnd(2, 5)}" fill="#fff1c9" opacity=".6" style="animation-duration:${rnd(6, 14)}s;animation-delay:-${rnd(0, 14)}s"/>`;
      g = `<defs><linearGradient id="thD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3a8a"/><stop offset=".45" stop-color="#ff7e5f"/><stop offset=".75" stop-color="#ffb347"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#thD)"/>${stars}<circle cx="1180" cy="430" r="150" fill="#ffd23f" opacity=".9"/><circle cx="1180" cy="430" r="210" fill="#ffd23f" opacity=".18" class="sc-pulse"/>
        <path d="M300 720 640 260 980 720z" fill="#e8b25e"/><path d="M640 260 980 720H700z" fill="#c78a3a"/>
        <path d="M900 720 1130 400 1360 720z" fill="#dca452"/><path d="M1130 400l230 320h-170z" fill="#b97d31"/>
        <path d="M120 720 290 480 460 720z" fill="#d9a04c"/><path d="M290 480l170 240H350z" fill="#b5782c"/>
        <path d="M0 700c300-60 500 0 800-30s600-40 800 10V900H0z" fill="#f0c27a"/><path d="M0 780c250-40 600 10 900-20s500-10 700 20V900H0z" fill="#e3ad5c"/>
        <g class="sc-walk"><g transform="translate(0 690)" fill="#5a3a1e"><path d="M0 0c10-30 40-36 60-20 10-24 40-24 50 0l20-10c10 0 14 8 8 14l-14 14v30h-8V2c-10 6-30 8-48 4v22h-8V8c-14 4-26 2-36-4v24h-8z"/></g></g>${sand}`;
    } else if (id === 'space') {
      let stars = '';
      for (let i = 0; i < 90; i++) stars += `<circle class="sc-twinkle" cx="${rnd(0, 1600)}" cy="${rnd(0, 900)}" r="${rnd(.8, 3)}" fill="#fff" style="animation-delay:-${rnd(0, 5)}s;animation-duration:${rnd(2, 5)}s"/>`;
      g = `<defs><radialGradient id="thP" cx=".35" cy=".35"><stop offset="0" stop-color="#ff9ad5"/><stop offset="1" stop-color="#7c4dff"/></radialGradient><linearGradient id="thK" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b0f2e"/><stop offset=".6" stop-color="#1d1150"/><stop offset="1" stop-color="#3a1460"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#thK)"/>${stars}
        <ellipse cx="1250" cy="230" rx="260" ry="120" fill="#7c4dff" opacity=".12"/>
        <g class="sc-spin-slow" style="transform-origin:1250px 260px"><circle cx="1250" cy="260" r="120" fill="url(#thP)"/><ellipse cx="1250" cy="260" rx="200" ry="40" fill="none" stroke="#ffd23f" stroke-width="10" opacity=".8" transform="rotate(-18 1250 260)"/></g>
        <circle cx="260" cy="700" r="70" fill="#cfd6e6"/><circle cx="235" cy="680" r="14" fill="#aab4c8"/><circle cx="285" cy="725" r="10" fill="#aab4c8"/>
        <path class="sc-comet" d="M0 0l-160 50" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
        <g class="sc-rocket"><g transform="translate(700 520) rotate(35)"><path d="M0 -90c34 26 46 70 40 120H-40c-6-50 6-94 40-120z" fill="#f2f5fb"/><circle cx="0" cy="-20" r="20" fill="#5ec8f2" stroke="#2f6fe0" stroke-width="8"/><path d="M-40 30-74 70l40-10zM40 30l34 40-40-10z" fill="#e8457c"/><path class="sc-flame" d="M-22 40c6 40 14 60 22 80 8-20 16-40 22-80z" fill="#ff8a00"/></g></g>`;
    } else {
      let flies = '', leaves = '', vines = '', trees = '';
      for (let i = 0; i < 22; i++) flies += `<circle class="sc-fly" cx="${rnd(0, 1600)}" cy="${rnd(200, 800)}" r="${rnd(3, 6)}" fill="#fff59d" style="animation-duration:${rnd(4, 9)}s;animation-delay:-${rnd(0, 9)}s"/>`;
      for (let i = 0; i < 8; i++) trees += `<ellipse cx="${i * 220 + rnd(-40, 40)}" cy="${rnd(380, 520)}" rx="${rnd(140, 220)}" ry="${rnd(160, 240)}" fill="${['#1f6b45', '#17573a', '#24804f'][i % 3]}"/>`;
      for (let i = 0; i < 9; i++) { const x = rnd(60, 1540), h = rnd(160, 380); vines += `<g class="sc-sway" style="transform-origin:${x}px 0px;animation-duration:${rnd(4, 8)}s"><path d="M${x} 0c-20 ${h / 3} 20 ${h / 1.6} 0 ${h}" stroke="#2e8b3a" stroke-width="7" fill="none"/><ellipse cx="${x + 10}" cy="${h * .45}" rx="16" ry="9" fill="#6bd26b"/><ellipse cx="${x - 8}" cy="${h * .75}" rx="16" ry="9" fill="#3cb44b"/></g>`; }
      const leaf = (x, y, r, s, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0c60-80 200-90 280-10C200 60 60 70 0 0z" fill="${c}"/><path d="M0 0c90-20 180-20 270-10" stroke="#0f3d2a" stroke-width="5" fill="none" opacity=".5"/></g>`;
      leaves = leaf(-40, 120, 10, 1.4, '#2fa84f') + leaf(-30, 860, -30, 1.6, '#3cb44b') + leaf(1640, 140, 170, 1.4, '#3cb44b') + leaf(1640, 840, 205, 1.7, '#2fa84f') + leaf(600, 940, -70, 1.2, '#24804f') + leaf(1100, 950, -110, 1.2, '#2fa84f');
      g = `<defs><linearGradient id="thJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ed6a0"/><stop offset=".5" stop-color="#2e8b57"/><stop offset="1" stop-color="#0f3d2a"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#thJ)"/>${trees}
        <g transform="translate(1180 470)"><path d="M0 0h260v200H0z" fill="#9a8a6a"/><path d="M-20 0h300l-40-60H20z" fill="#8a7a5a"/><path d="M20 -60h220l-40-50H60z" fill="#a89a78"/><path d="M100 200V110a30 30 0 0 1 60 0v90z" fill="#3a2f20"/><circle cx="130" cy="40" r="20" fill="#ffd23f" class="sc-pulse"/></g>
        <path d="M0 820c300-40 600 0 900-20s500-10 700 20V900H0z" fill="#1a5232"/>${vines}${leaves}
        <g class="sc-bob"><g transform="translate(420 300)"><ellipse cx="0" cy="0" rx="26" ry="34" fill="#e8457c"/><circle cx="0" cy="-36" r="20" fill="#e8457c"/><path d="M16 -38l22 6-20 6z" fill="#ffd23f"/><circle cx="6" cy="-40" r="5" fill="#fff"/><circle cx="7" cy="-40" r="2.5" fill="#111"/><path d="M-22 -4c-20 10-24 30-16 50 10-14 16-30 16-50z" fill="#2f6fe0"/><path d="M-8 30l-6 40M8 30l6 40" stroke="#ffd23f" stroke-width="6"/></g></g>${flies}`;
    }
    return `<svg class="th-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
  }

  function journey(id, i, total) {
    const t = LIST[id], pct = Math.max(0, Math.min(1, (i + 1) / total)) * 100;
    let dots = '';
    for (let k = 0; k < total; k++) dots += `<i class="${k < i ? 'done' : k === i ? 'now' : ''}" style="left:${(k + 1) / total * 100}%"></i>`;
    return `<div class="journey" dir="ltr" aria-label="${t.n}: السؤال ${i + 1} من ${total}"><div class="j-track"><b style="width:${pct}%"></b>${dots}</div><span class="j-mover" style="left:${pct}%">${ICON[id]}</span><span class="j-goal">${t.goal}</span></div>`;
  }

  // full-screen scene layer behind a page or inside a container
  function apply(host, id) {
    if (!host) return;
    if (!id) { host.removeAttribute('data-th'); const old = host.querySelector(':scope > .th-scene'); if (old) old.remove(); return; }
    if (host.dataset.th === id && host.querySelector(':scope > .th-scene')) return;
    host.dataset.th = id;
    let layer = host.querySelector(':scope > .th-scene');
    if (!layer) { layer = document.createElement('div'); layer.className = 'th-scene'; host.prepend(layer); }
    layer.innerHTML = scene(id);
  }

  // fireworks on a canvas inside a container, for the podium
  function fireworks(box, ms = 9000) {
    const c = document.createElement('canvas'); c.className = 'fw'; box.prepend(c);
    const x = c.getContext('2d'); let W = c.width = box.clientWidth, H = c.height = box.clientHeight;
    const cols = ['#ffd23f', '#ff8a00', '#e8457c', '#7c4dff', '#5ec8f2', '#7ee25a', '#ffffff'];
    const parts = []; const end = Date.now() + ms; let nextBurst = 0;
    function burst() {
      const bx = W * (.15 + Math.random() * .7), by = H * (.12 + Math.random() * .35), col = cols[Math.random() * cols.length | 0], n = 46;
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, v = 2 + Math.random() * 3.2; parts.push({ x: bx, y: by, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 60 + Math.random() * 30, c: col }); }
    }
    (function tick() {
      if (!c.isConnected) return;
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'lighter';
      const now = Date.now();
      if (now < end && now > nextBurst) { burst(); nextBurst = now + 380 + Math.random() * 520; }
      for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.x += p.vx; p.y += p.vy; p.vy += .045; p.vx *= .985; p.l--;
        if (p.l <= 0) { parts.splice(i, 1); continue; } x.fillStyle = p.c; x.globalAlpha = Math.min(1, p.l / 40); x.beginPath(); x.arc(p.x, p.y, 2.4, 0, 7); x.fill(); }
      x.globalAlpha = 1;
      if (now < end || parts.length) requestAnimationFrame(tick); else c.remove();
    })();
  }
  const badge = id => `<span class="th-badge"><span class="th-ic">${ICON[id]}</span>${LIST[id].n}</span>`;
  return { LIST, ORDER, PICK, ICON, forQ, scene, journey, apply, badge, fireworks };
})();
