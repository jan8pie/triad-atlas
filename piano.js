// Triad Atlas: the piano keyboard under the chords.
// A second picture of the same theory: on a keyboard every key is one semitone (like one fret), and the notes
// get the same colours as on the guitar (1 red, ♭3 yellow, ♭7 and 7 green, ♭5 blue, 2 and 4 violet, 6 pink, 9 violet).
// The whole piano part of a page is switched on and off with the "Piano: Show / Hide" buttons in the settings.
// The choice is remembered for every page, and a link with ?piano=on or ?piano=off sets it too.
//
// How a page uses it (load piano.js after site.js):
//   <div class="seg" data-piano-switch></div>   the Show / Hide buttons are filled in here
//   class="piano-seg"                            on the part of the page that is hidden while the piano is off
//   Piano.formulas(el, types, { moves })         one keyboard per chord type, on a root picked above them (C at first)
//   Piano.svg(notes, o)                          one keyboard with dots (see the comment at the function)
(function () {
  // ---- Settings you can change ------------------------------------------------
  const START_ON = false;          // true = the piano is shown the first time the site is opened (after that the switch is remembered)
  const START_ROOT = 0;            // root of the keyboards on the chord pages until another one is picked: 0 = C, 2 = D, 7 = G, 9 = A
  const PLAY_FROM = 60;            // the C that a click on a keyboard plays from (60 = middle C, 48 = one octave lower)
  const WHITE_W = 24, WHITE_H = 78;   // a white key (the keyboard grows or shrinks to the space it gets, so only the proportions matter)
  const BLACK_W = 15, BLACK_H = 46;   // a black key
  const DOT_R = 9;                 // size of the dots on the keys
  // -----------------------------------------------------------------------------

  const t = (s, v) => (window.T ? window.T(s, v) : s);
  const mod = (n, m) => ((n % m) + m) % m;

  // Degrees: semitones above the root, the letter step from the root (for the note name) and the colour (classes in site.css).
  const SEMI = { '1': 0, '♭2': 1, '2': 2, '♭3': 3, '3': 4, '4': 5, '♯4': 6, '♭5': 6, '5': 7, '♯5': 8, '♭6': 8, '6': 9, '♭7': 10, '7': 11, '9': 14 };
  const STEP = { '1': 0, '♭2': 1, '2': 1, '9': 1, '♭3': 2, '3': 2, '4': 3, '♯4': 3, '♭5': 4, '5': 4, '♯5': 4, '♭6': 5, '6': 5, '♭7': 6, '7': 6 };
  const FILL = { '1': 'root', '♭3': 'c3', '♭5': 'c5', '♭7': 'c7', '7': 'c7', '2': 'sus', '4': 'sus', '9': 'c9', '6': 'c6' };   // the rest: 'tri'
  // The moves from the major chord, as on the guitar: a missing 3 or 5 slides to the note that replaced it, a new note pops in.
  const BASE = ['1', '3', '5'];
  const REPLACES = { '3': ['♭3', '2', '4'], '5': ['♭5', '♯5'] };

  // Note names. The roots offered above the keyboards, and the spelling of the other notes from the root by letter
  // (E♭ major = E♭ G B♭, not D♯ G A♯).
  const ROOTS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], NAT = [0, 2, 4, 5, 7, 9, 11];
  const SHARP_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const FLAT_NAMES = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
  const pcOf = name => mod(NAT[LETTERS.indexOf(name[0])] + (/[♯#]/.test(name) ? 1 : 0) - (/[♭b]/.test(name.slice(1)) ? 1 : 0), 12);
  function spell(root, deg) {
    const li = (LETTERS.indexOf(root[0]) + STEP[deg]) % 7, pc = mod(pcOf(root) + SEMI[deg], 12);
    const d = mod(pc - NAT[li] + 6, 12) - 6;
    if (Math.abs(d) > 1) return (/♭/.test(root) || root === 'F' ? FLAT_NAMES : SHARP_NAMES)[pc];   // no double ♯ or ♭
    return LETTERS[li] + (d > 0 ? '♯' : d < 0 ? '♭' : '');
  }

  // ---- On / off -------------------------------------------------------------
  const html = document.documentElement;
  let on = START_ON;
  try {
    const fromLink = new URLSearchParams(location.search).get('piano');
    if (fromLink === 'on' || fromLink === 'off') { on = fromLink === 'on'; localStorage.setItem('triadAtlasPiano', fromLink); }
    else { const saved = localStorage.getItem('triadAtlasPiano'); if (saved === 'on' || saved === 'off') on = saved === 'on'; }
  } catch (err) { /* storage not available */ }
  html.classList.toggle('piano-on', on);

  function fillSwitches() {
    document.querySelectorAll('[data-piano-switch]').forEach(el => {
      if (!el.getAttribute('aria-label')) { el.setAttribute('role', 'group'); el.setAttribute('aria-label', t('Piano keyboard')); }
      el.innerHTML = [['on', 'Show', 'keys under the guitar'], ['off', 'Hide', 'guitar only']].map(([v, label, sub]) =>
        `<button type="button" class="chip" data-kb-switch="${v}" aria-pressed="${(v === 'on') === on}">${t(label)}<small>${t(sub)}</small></button>`).join('');
    });
  }
  function setOn(yes, scroll) {
    on = yes;
    html.classList.toggle('piano-on', on);
    try { localStorage.setItem('triadAtlasPiano', on ? 'on' : 'off'); } catch (err) { /* storage not available */ }
    document.querySelectorAll('[data-kb-switch]').forEach(b => {
      if (b.classList.contains('chip')) b.setAttribute('aria-pressed', String((b.dataset.kbSwitch === 'on') === on));
    });
    if (on) document.querySelectorAll('.kb-wrap').forEach(reveal);
    // switched on: if the piano part is out of sight, bring it into view, so it is clear where it appeared
    const seg = document.querySelector('.piano-seg');
    if (on && scroll && seg && seg.getBoundingClientRect().top > window.innerHeight - 80) {
      const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      seg.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    }
  }

  // ---- Drawing --------------------------------------------------------------
  const WHITE_OF = [0, null, 1, null, 2, 3, null, 4, null, 5, null, 6];   // place of each white key within its octave
  const isBlack = m => WHITE_OF[mod(m, 12)] === null;
  const whiteNo = m => Math.floor(m / 12) * 7 + WHITE_OF[mod(m, 12)];      // white keys counted from the lowest C (MIDI 0)

  // The keys to draw for some notes: from the C (or the F) below the lowest one, at least `octaves` octaves.
  // Starting on F keeps a high 9 on the keyboard when the root is F or higher.
  function fit(ms, octaves) {
    const lo = Math.min(...ms), hi = Math.max(...ms), span = (octaves || 2) * 12 - 1;
    let from = lo - mod(lo, 12);
    if (hi > from + span && mod(lo, 12) >= 5) from += 5;
    return [from, Math.max(from + span, hi)];
  }

  // A keyboard with dots. notes = list of
  //   { m: MIDI number (60 = middle C), fill: colour ('root', 'tri', 'c3', 'c7' ...) or cls: any class for the dot,
  //     txt: text in the dot, below: lines of text under the key, small: true for a quiet dot (scale notes),
  //     ring: true for a red ring (root), ghost: true for a dashed ring only (where a note was),
  //     from: MIDI number the dot slides in from, pop: true = the dot pops in }
  // o = { from, to: the keys drawn (MIDI), or octaves: how many octaves around the notes (2),
  //       live: true = the slide plays as soon as it is drawn (otherwise when its chord box is shown, as on the guitar boxes),
  //       label: what a screen reader says }
  function svg(notes, o) {
    o = o || {};
    let [from, to] = o.from != null ? [o.from, o.to] : fit(notes.map(n => n.m), o.octaves);
    while (isBlack(from)) from--;
    while (isBlack(to)) to++;
    const first = whiteNo(from), count = whiteNo(to) - first + 1;
    const x = m => isBlack(m) ? (whiteNo(m - 1) - first + 1) * WHITE_W : (whiteNo(m) - first + 0.5) * WHITE_W;
    const y = m => isBlack(m) ? BLACK_H - 13 : WHITE_H - 18;
    const rows = Math.max(0, ...notes.map(n => (n.below || []).length));
    const W = count * WHITE_W, H = WHITE_H + (rows ? 8 + rows * 15 : 2);
    let s = `<svg class="kb" viewBox="-1 -1 ${W + 2} ${H + 1}" style="--keys:${count}" role="img" aria-label="${o.label || t('Piano keyboard')}">`;
    const dotted = new Set(notes.filter(n => !n.ghost).map(n => n.m));
    for (let m = from; m <= to; m++) {
      if (isBlack(m)) continue;
      const kx = (whiteNo(m) - first) * WHITE_W;
      s += `<rect class="kb-white" x="${kx}" y="0" width="${WHITE_W}" height="${WHITE_H}" rx="3"/>`;
      // every C is marked, to find your way (unless a dot covers it)
      if (mod(m, 12) === 0 && !dotted.has(m)) s += `<text class="kb-c" x="${kx + WHITE_W / 2}" y="${WHITE_H - 15}">C</text>`;
    }
    for (let m = from; m <= to; m++) {
      if (isBlack(m)) s += `<rect class="kb-black" x="${x(m) - BLACK_W / 2}" y="-1" width="${BLACK_W}" height="${BLACK_H}" rx="2"/>`;
    }
    const inside = n => n.m >= from && n.m <= to;
    notes.filter(n => n.ghost && inside(n)).forEach(n => { s += `<circle class="kb-ghost" cx="${x(n.m)}" cy="${y(n.m)}" r="${DOT_R - 1}"/>`; });
    notes.filter(n => !n.ghost && inside(n)).sort((a, b) => !!b.small - !!a.small).forEach(n => {
      const cx = x(n.m), cy = y(n.m), r = n.small ? DOT_R - 2 : DOT_R;
      let wrap = '';
      if (n.from != null && n.from !== n.m) wrap = ` class="${o.live ? 'kb-mv' : 'cb-mv'}" style="--dx:${(x(n.from) - cx).toFixed(1)}px;--dy:${(y(n.from) - cy).toFixed(1)}px"`;
      else if (n.pop) wrap = ` class="${o.live ? 'kb-new' : 'cb-new'}"`;
      s += `<g${wrap}><circle class="kb-dot ${n.cls || 'f-' + (n.fill || 'tri')}" cx="${cx}" cy="${cy}" r="${r}"/>`;
      if (n.ring) s += `<circle class="kb-ring" cx="${cx}" cy="${cy}" r="${r}"/>`;
      if (n.txt) s += `<text class="kb-txt${n.fill === 'root' ? ' root' : ''}${n.small ? ' s' : ''}" x="${cx}" y="${cy}" dy=".35em">${n.txt}</text>`;
      s += '</g>';
    });
    notes.filter(inside).forEach(n => (n.below || []).forEach((line, i) => {
      if (line) s += `<text class="kb-below${i ? ' sub' : ''}" x="${x(n.m)}" y="${WHITE_H + 17 + i * 15}">${line}</text>`;
    }));
    return s + '</svg>';
  }

  // A keyboard that scrolls sideways (on a narrow screen): bring its coloured dots (not the quiet ones) into the middle.
  function reveal(wrap) {
    const svgEl = wrap && wrap.querySelector('svg.kb');
    if (!svgEl || wrap.scrollWidth <= wrap.clientWidth + 1) return;
    const dots = [...svgEl.querySelectorAll('.kb-dot:not(.kb-scl)')];
    if (!dots.length) return;
    const scale = svgEl.getBoundingClientRect().width / svgEl.viewBox.baseVal.width;
    const xs = dots.map(d => (d.cx.baseVal.value - svgEl.viewBox.baseVal.x) * scale);
    const mid = (Math.min(...xs) + Math.max(...xs)) / 2 + svgEl.getBoundingClientRect().left - wrap.getBoundingClientRect().left + wrap.scrollLeft;
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    wrap.scrollTo({ left: Math.max(0, mid - wrap.clientWidth / 2), behavior: calm ? 'auto' : 'smooth' });
  }

  // ---- The chord pages: one keyboard per chord type -----------------------------------
  // types = [{ suffix: the name after the root as HTML (e.g. '<sup>7</sup>'), plain: the same as text, degs: ['1', '3', '5', '♭7'] }]
  // o.moves = false hides the moves from the major chord (dashed ring and slide)
  let pickedRoot = START_ROOT;
  try { const r = localStorage.getItem('triadAtlasPianoRoot'); if (r !== null && /^\d+$/.test(r) && +r < 12) pickedRoot = +r; } catch (err) { /* storage not available */ }

  function formulas(el, types, o) {
    el.__kb = { types, o: o || {} };
    if (!el.querySelector('.kb-cards')) {
      el.innerHTML = `<div class="part-head kb-head"><div><h2>${t('On the piano')}</h2>`
        + `<p>${t('The same chords on a keyboard, built on one root. Every key is one semitone, like one fret on a string. Under each key: the note name and how many keys (semitones) it lies above the root. Click a keyboard to hear it.')}</p></div>`
        + `<button type="button" class="btn kb-hide" data-kb-switch="off">${t('Hide piano')}</button></div>`
        + `<div class="grp"><h3 class="lab">${t('Root on the piano')}</h3><div class="seg kb-roots" role="group" aria-label="${t('Root on the piano')}">`
        + ROOTS.map((r, i) => `<button type="button" class="chip" data-kb-root="${i}" aria-pressed="false">${r}</button>`).join('') + '</div></div>'
        + '<div class="cards kb-cards"></div>';
    }
    drawFormulas(el, false);
  }
  function drawFormulas(el, replay) {
    const { types, o } = el.__kb, root = ROOTS[pickedRoot], r0 = PLAY_FROM + pickedRoot;
    // the same keys in every box, so they can be compared: from the root (or the white key below it) to a little
    // above the highest note of the page, at least one octave
    const top = Math.max(...types.flatMap(tp => tp.degs.filter(d => d in SEMI).map(d => SEMI[d])));
    const from = isBlack(r0) ? r0 - 1 : r0, to = Math.max(r0 + top + 1, from + 12);
    el.querySelectorAll('[data-kb-root]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.kbRoot === pickedRoot)));
    el.querySelector('.kb-cards').innerHTML = types.map(tp => {
      const degs = [...new Set(tp.degs.filter(d => d && d in SEMI))].sort((a, b) => SEMI[a] - SEMI[b]);
      const notes = degs.map(d => ({ m: r0 + SEMI[d], deg: d, fill: FILL[d] || 'tri', txt: d, below: [spell(root, d), d === '1' ? '' : '+' + SEMI[d]] }));
      if (o.moves !== false) {
        BASE.filter(b => !degs.includes(b)).forEach(b => {
          const to = notes.find(n => (REPLACES[b] || []).includes(n.deg));
          notes.push({ m: r0 + SEMI[b], ghost: true });
          if (to) to.from = r0 + SEMI[b];
        });
        notes.forEach(n => { if (!n.ghost && !BASE.includes(n.deg) && n.from == null) n.pop = true; });
      }
      const sound = notes.filter(n => !n.ghost), name = root + tp.plain, names = sound.map(n => n.below[0]).join(' ');
      return `<button type="button" class="card kb-card${replay ? ' go' : ''}" data-kb-play="${sound.map(n => n.m).join(' ')}" aria-label="${t('Play {chord} on the piano: {notes}', { chord: name, notes: names })}">`
        + `<span class="cname">${root}${tp.suffix}</span>${svg(notes, { from, to, label: t('{chord} on the piano: {notes}', { chord: name, notes: names }) })}</button>`;
    }).join('');
  }

  // ---- Clicks ---------------------------------------------------------------
  document.addEventListener('click', e => {
    const sw = e.target.closest && e.target.closest('[data-kb-switch]');
    if (sw) { setOn(sw.dataset.kbSwitch === 'on', true); return; }
    const rb = e.target.closest && e.target.closest('[data-kb-root]');
    if (rb) {
      pickedRoot = +rb.dataset.kbRoot;
      try { localStorage.setItem('triadAtlasPianoRoot', String(pickedRoot)); } catch (err) { /* storage not available */ }
      document.querySelectorAll('.piano-seg').forEach(el => { if (el.__kb) drawFormulas(el, true); });
      return;
    }
    const pb = e.target.closest && e.target.closest('[data-kb-play]');
    if (pb && window.Sound) window.Sound.notes(pb.dataset.kbPlay.split(' ').map(Number), { gap: 0.06 });
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fillSwitches);
  else fillSwitches();

  window.Piano = { svg, fit, reveal, formulas, spell, SEMI, FILL, isOn: () => on };
})();
