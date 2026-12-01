// Triad Atlas: shared by the sheet-music pages (Key signatures, From melody to chords).
//   Keys   works out a key from a key signature: its seven notes and its seven chords
//   Staff  draws music on a staff: treble clef, key signature, time signature, notes, bar lines
//   Neck   draws a fretboard with dots (for example the notes of a scale)
// The music symbols (clef, sharp, flat, note heads) are outlines from the Bravura font by Steinberg,
// used under the SIL Open Font License 1.1 (https://github.com/steinbergmedia/bravura).
(function () {
  // ---- Settings you can change ------------------------------------------------
  const SPACE = 10;                 // the gap between two staff lines (all other sizes follow it)
  const STEM = 3.5;                 // stem length, in staff gaps
  // how much room a note takes, in staff gaps: w = whole, h = half, q = quarter, e = eighth
  const ROOM = { w: 6.4, h: 4.6, q: 3.4, e: 2.6 };
  const TUNING = [40, 45, 50, 55, 59, 64];      // guitar strings as MIDI numbers, low E to high e
  const STRING_NAMES = ['E', 'A', 'D', 'G', 'B', 'e'];
  // -----------------------------------------------------------------------------

  // [width, outline] in font units: 250 units = one staff gap, y grows downwards
  const GLYPHS = {
    gClef: [671, 'M376 -415C374 -427 376 -428 382 -434C398 -449 419 -470 438 -491C522 -583 572 -702 572 -815C572 -902 548 -988 507 -1048C492 -1070 466 -1098 455 -1098C441 -1098 410 -1072 390 -1050C316 -968 292 -843 292 -739C292 -681 299 -616 306 -575C308 -563 309 -561 297 -551C233 -498 164 -437 112 -373C43 -287 0 -194 0 -87C0 87 119 252 364 252C387 252 413 250 433 246C444 244 446 243 448 255C460 322 475 409 475 456C475 604 375 622 316 622C262 622 236 606 236 593C236 586 245 583 268 576C299 567 335 540 335 482C335 427 300 380 239 380C172 380 132 433 132 495C132 560 171 658 322 658C389 658 519 628 519 458C519 401 501 306 490 244C488 232 489 233 503 227C604 187 671 102 671 -11C671 -139 577 -252 430 -252C404 -252 404 -252 401 -270ZM470 -943C503 -943 530 -916 530 -861C530 -792 497 -728 419 -650C403 -634 379 -611 356 -591C349 -585 345 -586 343 -599C339 -625 337 -659 337 -691C337 -847 409 -943 470 -943ZM361 -262C364 -243 364 -244 346 -238C258 -208 201 -129 201 -44C201 46 248 110 316 133C324 136 336 139 343 139C351 139 355 134 355 128C355 121 347 118 340 115C298 97 268 54 268 8C268 -49 307 -92 368 -109C384 -113 386 -112 388 -101L438 197C440 208 439 208 424 211C408 214 388 216 368 216C193 216 80 119 80 -20C80 -79 90 -158 173 -252C233 -319 279 -356 326 -394C336 -402 338 -401 340 -390ZM430 -103C428 -115 429 -118 441 -117C522 -110 589 -42 589 46C589 109 551 160 495 188C483 194 481 194 479 182Z'],
    noteheadBlack: [295, 'M97 125C186 125 295 43 295 -42C295 -93 255 -125 198 -125C88 -125 0 -44 0 42C0 94 43 125 97 125Z'],
    noteheadHalf: [295, 'M97 125C262 125 295 -9 295 -42C295 -93 254 -125 196 -125C47 -125 0 -10 0 42C0 95 42 125 97 125ZM173 46C128 76 97 87 75 87C54 87 42 76 35 64C32 58 29 51 29 44C29 22 51 -5 120 -45C170 -74 201 -84 221 -84C240 -84 251 -75 258 -63C261 -57 264 -51 264 -44C264 -24 243 0 173 46Z'],
    noteheadWhole: [422, 'M216 -125C83 -125 0 -70 0 -2C0 65 57 125 206 125C370 125 422 68 422 -2C422 -73 309 -125 216 -125ZM111 -63C122 -98 159 -103 190 -103C259 -103 314 -29 314 31C314 38 313 44 312 50C307 75 293 92 268 98C258 101 247 102 237 102C228 102 220 101 211 98C194 93 178 84 164 72C156 65 149 58 143 50C123 27 108 -7 108 -39C108 -47 109 -55 111 -63Z'],
    flat: [226, 'M12 170C15 174 18 175 21 175C24 175 27 173 27 173C57 156 81 129 106 112C195 50 226 -11 226 -57C226 -114 182 -150 136 -153C129 -153 122 -152 115 -150C104 -147 92 -143 81 -136C75 -131 64 -122 59 -122C57 -122 56 -122 54 -123C47 -126 43 -133 43 -140C44 -162 50 -402 50 -422C50 -433 41 -439 31 -439C17 -439 1 -429 0 -411C0 -411 4 160 12 170ZM47 81C47 81 44 21 44 -19C44 -35 45 -47 46 -51C50 -63 76 -85 90 -93C99 -98 108 -100 116 -100C126 -100 135 -96 141 -89C151 -78 157 -61 157 -42C157 -24 152 -3 140 18C127 42 98 74 68 93C64 95 61 96 58 96C49 96 47 86 47 81Z'],
    natural: [168, 'M141 -181C139 -181 138 -180 137 -180C137 -180 73 -157 47 -157C41 -157 37 -158 37 -162V-329C37 -336 31 -341 25 -341H12C5 -341 0 -336 0 -329V186C0 192 3 195 8 195C9 195 11 194 12 194C12 194 14 194 15 193C29 187 85 163 114 163C124 163 131 166 131 174V323C131 330 136 335 143 335H156C162 335 168 330 168 323V-179C168 -184 164 -187 160 -187C159 -187 157 -187 156 -186ZM37 -39C37 -53 98 -79 122 -79C128 -79 131 -78 131 -74V29C131 47 74 70 49 70C42 70 37 68 37 64Z'],
    sharp: [249, 'M237 -118C244 -121 249 -129 249 -135V-206C249 -211 246 -214 242 -214C240 -214 239 -214 237 -213C237 -213 217 -205 212 -204C205 -204 198 -209 198 -217V-339C198 -345 192 -350 184 -350C174 -350 168 -345 168 -339V-209C167 -199 164 -186 155 -180C143 -173 109 -159 92 -155C83 -155 80 -167 80 -175V-295C80 -301 73 -306 66 -306C56 -306 50 -301 50 -295V-160C50 -146 44 -136 38 -133C32 -130 12 -122 12 -122C5 -120 0 -112 0 -106V-35C0 -29 3 -26 8 -26C9 -26 11 -27 12 -27C12 -27 27 -33 34 -37C35 -37 36 -38 37 -38C44 -38 50 -28 50 -20V79C50 90 45 99 39 102C33 104 12 113 12 113C5 115 0 123 0 129V200C0 206 3 209 8 209C9 209 11 208 12 208C12 208 26 202 35 199C36 198 37 198 38 198C45 198 50 209 50 214V337C50 343 56 348 63 348C73 348 80 343 80 337V198C80 185 85 178 90 176L151 151C152 151 154 150 155 150C163 150 168 162 168 168V293C168 299 174 304 181 304C192 304 198 299 198 293V151C198 143 202 131 209 128C216 125 237 117 237 117C244 114 249 106 249 100V29C249 24 246 21 242 21C240 21 239 21 237 22L211 32C205 32 198 26 198 14V-79C198 -86 203 -105 211 -108ZM168 45C162 65 115 85 92 85C86 85 81 83 80 80C78 76 77 54 77 30C77 -1 78 -36 80 -44C82 -61 128 -82 153 -82C160 -82 166 -80 168 -76C170 -71 172 -46 172 -19C172 8 170 36 168 45Z'],
    flag8thUp: [264, 'M238 790C238 790 264 695 264 617C264 492 212 374 149 274C98 195 56 109 40 13C37 -3 29 -9 19 -9C8 -9 0 -6 0 6V245C66 257 161 393 197 478C212 512 221 569 221 628C221 673 214 720 197 765C195 771 194 776 194 780C194 796 204 805 210 809C211 810 213 810 215 810C222 810 234 804 238 790Z'],
    flag8thDown: [306, 'M240 -760C254 -718 261 -668 261 -623C261 -564 236 -480 221 -446C184 -362 134 -281 0 -236V-1C0 9 8 14 16 14C25 14 38 8 40 -8C57 -103 131 -190 182 -269C245 -368 306 -487 306 -612C306 -690 286 -761 278 -793C275 -804 269 -808 262 -808C250 -808 237 -796 237 -777C237 -772 238 -766 240 -760Z'],
    restQuarter: [270, 'M78 38C94 58 108 77 121 98C123 102 127 110 127 112C127 113 127 115 126 116C124 120 120 121 115 121C111 121 103 119 99 118C94 118 88 115 83 115C40 115 1 158 1 211C1 261 44 310 117 366C125 372 135 375 143 375C150 375 157 373 158 369C159 366 160 364 160 362C160 353 152 345 144 338C131 338 120 311 118 302C115 294 114 285 114 276C114 245 129 210 161 204C166 203 171 203 177 203C206 203 239 214 255 220C256 220 257 221 258 221C261 222 263 222 265 222C268 222 270 221 270 218C270 206 244 173 233 161C195 115 164 78 164 22C164 18 165 13 165 9C169 -49 205 -97 231 -138C234 -143 235 -148 235 -153C235 -163 231 -172 231 -172C231 -172 83 -348 66 -365C61 -370 54 -373 48 -373C38 -373 28 -366 28 -352C28 -347 29 -342 32 -336C36 -325 93 -274 93 -202C93 -165 78 -122 33 -75C23 -65 19 -54 19 -46C19 -32 29 -22 29 -22Z'],
    restHalf: [283, 'M282 -24V-116C282 -131 270 -142 256 -142H26C11 -142 0 -131 0 -116V-24C0 -10 11 2 26 2H256C270 2 282 -10 282 -24Z'],
    restWhole: [283, 'M282 109V17C282 2 270 -9 256 -9H26C11 -9 0 2 0 17V109C0 123 11 135 26 135H256C270 135 282 123 282 109Z'],
    t2: [446, 'M421 91C421 79 416 77 409 77C401 77 398 81 396 87C396 88 395 89 395 90C385 114 377 133 356 133C351 133 346 132 339 130C326 125 319 124 309 119C289 111 242 95 201 95C188 95 175 97 164 101C186 65 271 35 293 29C308 25 350 17 383 -10C407 -29 426 -58 426 -102C426 -149 406 -183 380 -205C329 -248 251 -254 229 -254C202 -254 168 -253 142 -247C107 -240 72 -219 48 -191C31 -170 20 -145 20 -118C20 -104 23 -90 29 -75C44 -44 75 -20 111 -20C172 -20 181 -83 181 -108C181 -168 112 -171 112 -191C114 -205 132 -229 191 -229C280 -229 281 -162 281 -133C281 -95 269 -60 247 -31C211 17 183 41 134 71C79 106 40 155 23 218C23 220 22 222 22 224C22 235 29 248 40 255C43 257 46 257 48 257C70 257 82 196 141 196C181 196 196 250 285 250C328 250 405 246 421 91Z'],
    t3: [421, 'M213 -248C208 -248 203 -249 198 -249C112 -249 26 -192 26 -139C26 -106 45 -62 107 -58H112C156 -58 178 -90 178 -123V-131C175 -168 150 -170 145 -172C140 -174 125 -172 125 -186V-190C127 -207 158 -215 167 -215C252 -215 260 -162 260 -138V-131C260 -57 201 -28 138 -25C128 -24 114 -19 114 -8C114 4 131 4 139 4C254 4 263 82 263 95C263 201 209 213 187 213C183 213 179 212 178 212C170 211 151 211 150 196V191C150 169 172 154 173 125C173 115 172 104 168 94C157 69 128 53 101 53C97 53 94 53 90 54C73 57 54 67 42 80C25 95 20 119 20 141C22 219 93 249 191 251H200C299 251 401 200 401 112V105C400 91 398 77 392 64C388 54 381 44 373 35C367 27 359 20 349 14L328 2L295 -7C290 -8 287 -8 285 -12C284 -14 284 -15 284 -17C284 -21 285 -25 288 -26C299 -29 310 -30 319 -35C334 -42 347 -49 358 -62C374 -80 380 -103 380 -126C380 -218 255 -245 213 -248Z'],
    t4: [470, 'M362 74V-140C362 -148 361 -157 350 -157C341 -157 336 -155 330 -148L235 -33C231 -28 226 -22 226 -10V74H91C171 6 331 -221 334 -232C334 -234 335 -235 335 -237C335 -245 328 -251 320 -251C311 -251 270 -249 252 -249C234 -249 189 -251 181 -251C172 -251 158 -248 158 -232C158 -108 60 31 30 73L24 81C24 82 23 83 23 84C21 88 20 92 20 95C20 105 28 112 40 112H226V175C226 202 204 210 186 210C170 210 163 219 163 229C163 239 167 250 182 250H395C405 250 415 243 415 229C415 215 403 209 393 209C383 209 362 203 362 171V112H435C445 112 450 105 450 93C450 81 446 74 435 74Z'],
    t6: [434, 'M260 -100C272 -88 289 -83 305 -83C313 -83 322 -85 330 -87C361 -95 385 -127 385 -159C385 -163 385 -166 384 -170C379 -203 351 -227 321 -238C297 -248 268 -251 242 -251C166 -250 95 -213 59 -145C37 -103 20 -50 20 -3V1C21 47 29 99 51 139C72 177 106 218 145 235C170 246 200 249 225 249C270 249 320 242 356 213C391 185 414 140 414 95C414 39 384 5 352 -19C325 -39 294 -50 263 -50C231 -50 198 -38 172 -15C170 -13 168 -13 166 -13C160 -13 157 -21 157 -37C160 -222 219 -227 240 -227C260 -227 273 -222 273 -212C273 -198 254 -186 248 -174C243 -165 241 -155 241 -145C241 -130 246 -115 256 -104C257 -102 259 -101 260 -100ZM222 -2C254 -2 281 48 281 110C281 172 254 222 222 222C190 222 164 172 164 110C164 48 190 -2 222 -2Z'],
    t8: [436, 'M334 -36C370 -59 394 -92 394 -142C394 -244 247 -259 220 -259C104 -259 25 -206 25 -122C25 -53 64 -16 112 11C60 36 20 69 20 132C20 219 110 259 209 259C309 259 416 216 416 81C416 21 381 -12 334 -36ZM282 -59C202 -87 117 -104 117 -167C117 -209 174 -230 218 -230C250 -230 335 -214 335 -144C335 -104 315 -78 282 -59ZM205 226C138 226 77 192 77 127C77 87 112 50 156 33C229 65 303 86 303 152C303 192 272 226 205 226Z']
  };

  // ---- Keys ---------------------------------------------------------------------
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NAT_PC = [0, 2, 4, 5, 7, 9, 11];
  const SHARPS = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];   // the order sharps are written in a key signature
  const FLATS = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];    // the order of flats: the same backwards
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  const mod = (n, m) => ((n % m) + m) % m;

  // sig = the key signature as one number: 1 to 7 = that many sharps, -1 to -7 = that many flats, 0 = none
  // What the key signature does to a letter: 1 = raised (sharp), -1 = lowered (flat), 0 = nothing.
  function sigAcc(sig, L) {
    if (sig > 0) { const i = SHARPS.indexOf(L); return i < sig ? 1 : 0; }
    if (sig < 0) { const i = FLATS.indexOf(L); return i < -sig ? -1 : 0; }
    return 0;
  }
  const signs = sig => (sig > 0 ? SHARPS : FLATS).slice(0, Math.abs(sig));   // the letters it changes, in order
  const noteName = (L, a) => L + (a > 0 ? '♯'.repeat(a) : '♭'.repeat(-a));
  // Slovak names: fis, cis ... b, es, as ... and h for the note B
  function skName(L, a) {
    const base = L === 'B' ? 'h' : L.toLowerCase();
    if (a === 1) return L === 'B' ? 'his' : base + 'is';
    if (a === -1) return L === 'B' ? 'b' : L === 'E' ? 'es' : L === 'A' ? 'as' : base + 'es';
    return base;
  }
  // a note name for the page: "F♯", in Slovak "F♯ (fis)" when asked for
  const showName = (L, a, sk) => noteName(L, a) + (sk && window.LANG === 'sk' && (a || L === 'B') ? ` (${skName(L, a)})` : '');

  // The key of a key signature: minor = false gives the major key, true its relative minor (same signature).
  // notes = the seven notes from the home note up, chords = the triad built on each of them.
  function keyOf(sig, minor) {
    const li = mod(4 * sig + (minor ? 5 : 0), 7);
    const deg = minor ? ['1', '2', '♭3', '4', '5', '♭6', '♭7'] : ['1', '2', '3', '4', '5', '6', '7'];
    const notes = deg.map((d, i) => {
      const L = LETTERS[(li + i) % 7], a = sigAcc(sig, L);
      return { L, a, pc: mod(NAT_PC[LETTERS.indexOf(L)] + a, 12), name: noteName(L, a), deg: d };
    });
    const chords = notes.map((n, d) => chordOf(notes, d, deg[d]));
    // in minor keys the V chord is very often major: its 3rd is the 7th note raised by a sharp or natural
    if (minor) {
      const v = notes[4], t = notes[6];
      chords.push({ d: 4, extra: true, root: v, q: 'maj', third: { L: t.L, a: t.a + 1 },
        pcs: [v.pc, mod(t.pc + 1, 12), notes[1].pc], numeral: 'V', name: v.name });
    }
    const home = notes[0];
    return { sig, minor, home, notes, chords, name: home.name, title: (minor ? 'minor' : 'major') };
  }
  function chordOf(notes, d, deg) {
    const n = notes[d], t = notes[(d + 2) % 7], f = notes[(d + 4) % 7];
    const third = mod(t.pc - n.pc, 12), fifth = mod(f.pc - n.pc, 12);
    const q = fifth === 6 ? 'dim' : third === 3 ? 'min' : 'maj';
    const numeral = (deg.startsWith('♭') ? '♭' : '') + (q === 'maj' ? ROMAN[d] : ROMAN[d].toLowerCase()) + (q === 'dim' ? '°' : '');
    return { d, root: n, q, pcs: [n.pc, t.pc, f.pc], numeral, name: n.name + (q === 'min' ? 'm' : q === 'dim' ? '°' : '') };
  }
  // the chord name as HTML: the m of a minor chord on yellow, the ° of a diminished chord on blue (as on the other pages)
  const chordHTML = c => c.root.name + (c.q === 'min' ? '<span class="c3">m</span>' : c.q === 'dim' ? '<span class="c5">°</span>' : '');
  // the notes of a chord to listen to: a low root, then the three notes close together
  function chordPitches(c) {
    const base = 45 + mod(c.pcs[0] - 9, 12);                   // root between A2 and G♯3
    return [base, ...c.pcs.map(pc => base + 12 + mod(pc - c.pcs[0], 12))];
  }

  window.Keys = { LETTERS, NAT_PC, SHARPS, FLATS, sigAcc, signs, keyOf, noteName, skName, showName, chordHTML, chordPitches, mod };

  // ---- Staff ----------------------------------------------------------------------
  // Music is written as text, one token per note, separated by spaces:
  //   B4      a quarter note B in the 4th octave (C4 = middle C; on guitar it sounds one octave lower)
  //   A4h     a half note (w = whole, h = half, q = quarter, e = eighth), A4q. = dotted quarter
  //   C#5     with a sharp written in front of it (# sharp, b flat, n natural); without one, the key signature decides
  //   [G4,B4,D5]w   three notes on one stem (a chord)
  //   rq      a rest (rh, rw ...)
  //   |       a bar line
  //   /       a new line without a bar line (for a scale or a row of chords on a small screen)
  const S = SPACE, K = S / 250;
  const BEATS = { w: 4, h: 2, q: 1, e: 0.5 };
  const posOf = (L, oct) => oct * 7 + LETTERS.indexOf(L) - 30;     // 0 = bottom line (E4), 2 = G line ... 8 = top line (F5)
  const SHARP_POS = { F: 8, C: 5, G: 9, D: 6, A: 3, E: 7, B: 4 };
  const FLAT_POS = { B: 4, E: 7, A: 3, D: 6, G: 2, C: 5, F: 1 };

  function parse(text) {
    return text.trim().split(/\s+/).filter(Boolean).map(tok => {
      if (tok === '|' || tok === '/') return { bar: true, soft: tok === '/' };
      let m = tok.match(/^r([whqe])(\.?)$/);
      if (m) return { rest: true, dur: m[1], dot: !!m[2] };
      m = tok.match(/^(\[[^\]]+\]|[A-G][#bn]?\d)([whqe]?)(\.?)$/);
      if (!m) throw new Error('Cannot read the note "' + tok + '"');
      const keys = m[1].replace(/[[\]]/g, '').split(',').map(k => {
        const n = k.match(/^([A-G])([#bn]?)(\d)$/);
        return { L: n[1], acc: n[2] ? { '#': 1, b: -1, n: 0 }[n[2]] : null, oct: +n[3] };
      });
      return { keys, dur: m[2] || 'q', dot: !!m[3] };
    });
  }

  // Groups the notes into bars and works out the pitch of every note (key signature + sharps/flats earlier in the bar).
  function bars(tokens, sig) {
    const out = [[]];
    let accs = {}, beat = 0, i = 0;
    tokens.forEach(t => {
      if (t.bar) {
        if (t.soft) out[out.length - 1].soft = true;      // no bar line here, and the sharps and flats of the bar go on
        else accs = {};
        out.push([]);
        return;
      }
      const ev = Object.assign({ i: i++, beat, beats: BEATS[t.dur] * (t.dot ? 1.5 : 1) }, t);
      if (ev.keys) ev.keys.forEach(k => {
        const id = k.L + k.oct;
        if (k.acc !== null) accs[id] = k.acc;
        const a = id in accs ? accs[id] : sigAcc(sig, k.L);
        k.a = a; k.p = posOf(k.L, k.oct);
        k.midi = (k.oct + 1) * 12 + NAT_PC[LETTERS.indexOf(k.L)] + a;
        k.name = noteName(k.L, a);
      });
      beat += ev.beats;
      out[out.length - 1].push(ev);
    });
    return out.filter(b => b.length);
  }

  const glyph = (name, x, y, cls) => `<path${cls ? ` class="${cls}"` : ''} d="${GLYPHS[name][1]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${K})"/>`;
  const gw = name => GLYPHS[name][0] * K;
  const rect = (x, y, w, h, cls) => `<rect class="${cls || 'st-line'}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}"/>`;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // the room one note takes, in staff gaps
  const roomOf = ev => ROOM[ev.dur] * (ev.dot ? 1.2 : 1) + (ev.keys && ev.keys.some(k => k.acc !== null) ? 1.3 : 0);

  // Draws the music. o = {
  //   sig, time: [4, 4] or null, notes: the music as text (see above),
  //   width: width in staff gaps (bars are spread to fill it) or null to keep their natural room,
  //   perLine: bars on one line (null = as many as fit in width; when set, the notes are squeezed if they need more room),
  //   below(ev) / above(ev): a short text under or over a note,
  //   label: text for screen readers, parts: true adds data-part to the clef, key signature, time and bars (to click them) }
  // Returns { lines: [{ svg, bars: [{ x0, x1, events }] }], events, width, height } (x in percent of the width).
  function draw(o) {
    const sig = o.sig || 0, all = bars(parse(o.notes || ''), sig);
    const keyW = Math.abs(sig) * 1.05 * S + (sig ? 0.9 * S : 0);
    const head = first => 0.9 * S + gw('gClef') + 1.1 * S + keyW + (first && o.time ? 2.6 * S : 0) + 0.6 * S;
    const natural = b => 0.8 * S + b.reduce((sum, ev) => sum + roomOf(ev) * S, 0);
    // lines of music
    const lines = [];
    let cur = [];
    const room = o.width ? o.width * S : Infinity;
    all.forEach(b => {
      const used = head(!lines.length) + cur.reduce((s, x) => s + natural(x), 0);
      if (cur.length && (o.perLine ? cur.length >= o.perLine : used + natural(b) > room)) { lines.push(cur); cur = []; }
      cur.push(b);
    });
    if (cur.length || !lines.length) lines.push(cur);
    const W = o.width ? o.width * S : Math.max(...lines.map((ln, i) => head(!i) + ln.reduce((s, b) => s + natural(b), 0))) + S;
    // vertical room: enough for the highest and lowest notes and the texts above and below
    const ps = all.flat().filter(ev => ev.keys).flatMap(ev => ev.keys.map(k => k.p));
    const hi = Math.max(8, ...ps), lo = Math.min(0, ...ps);
    const TOP = (Math.max(hi - 8, 0) / 2 + (o.above ? 3.2 : 1.8) + (hi >= 6 ? 1.2 : 0)) * S;
    const staffH = 4 * S;
    const BELOW = (Math.max(-lo, 0) / 2 + (o.below ? 3.4 : 1.8) + (lo <= 2 ? 1.2 : 0)) * S;
    const H = TOP + staffH + BELOW;
    const y = p => TOP + staffH - p * S / 2;
    const events = [];
    o.rowAbove = y(hi + 2) - 1.4 * S;                // the texts above and below the notes sit on one row
    o.rowBelow = y(Math.min(lo, 0) - 2) + 2.6 * S;

    const out = lines.map((ln, li) => {
      const first = li === 0;
      let s = '', x = 0.9 * S;
      // staff lines
      for (let k = 0; k < 5; k++) s += rect(0, y(k * 2) - 0.065 * S, W, 0.13 * S);
      // clef
      s += `<g class="st-clef"${o.parts ? ' data-part="clef"' : ''}>${o.parts ? rect(x - 0.4 * S, y(12), gw('gClef') + 0.8 * S, y(-4) - y(12), 'st-hit') : ''}${glyph('gClef', x, y(2))}</g>`;
      x += gw('gClef') + 1.1 * S;
      // key signature
      if (sig) {
        const list = signs(sig), name = sig > 0 ? 'sharp' : 'flat', pos = sig > 0 ? SHARP_POS : FLAT_POS;
        s += `<g class="st-key"${o.parts ? ' data-part="key"' : ''}>${rect(x - 0.45 * S, y(11), keyW, y(-1) - y(11), 'st-key-bg')}`;
        list.forEach((L, i) => { s += glyph(name, x + i * 1.05 * S, y(pos[L])); });
        s += '</g>';
      }
      x += keyW;
      // time signature, only at the start of the music
      if (first && o.time) {
        const d = n => String(n).split('').map(c => 't' + c);
        const num = d(o.time[0]), den = d(o.time[1]);
        const wOf = arr => arr.reduce((t, n) => t + gw(n), 0);
        const cx = x + 1.1 * S;
        s += `<g class="st-time"${o.parts ? ' data-part="time"' : ''}>${o.parts ? rect(x, y(9), 2.2 * S, y(-1) - y(9), 'st-hit') : ''}`;
        [[num, 6], [den, 2]].forEach(([arr, p]) => {
          let gx = cx - wOf(arr) / 2;
          arr.forEach(n => { s += glyph(n, gx, y(p)); gx += gw(n); });
        });
        s += '</g>';
        x += 2.6 * S;
      }
      x += 0.6 * S;
      // bars, spread to fill the line
      const want = ln.reduce((t, b) => t + natural(b), 0), space = W - x - 0.2 * S;
      const stretch = o.width && want > 0 ? space / want : 1;
      const lineBars = [];
      ln.forEach((b, bi) => {
        const x0 = x, last = li === lines.length - 1 && bi === ln.length - 1;
        x += 0.8 * S * stretch;
        b.forEach(ev => {
          const room = roomOf(ev) * S * stretch, accRoom = ev.keys && ev.keys.some(k => k.acc !== null) ? 1.3 * S : 0;
          ev.x = x + accRoom; ev.line = li;
          s += noteSVG(ev, ev.x, y, o);
          x += room;
          events.push(ev);
        });
        // bar line (the very last one is the double end line)
        const bx = Math.min(x, W - 0.1 * S);
        if (b.soft && !last) { /* no bar line */ }
        else if (last) s += `<g class="st-bar"${o.parts ? ' data-part="bar"' : ''}>${rect(bx - 1.05 * S, y(8), 0.16 * S, staffH)}${rect(bx - 0.5 * S, y(8), 0.5 * S, staffH)}</g>`;
        else s += `<g class="st-bar"${o.parts ? ' data-part="bar"' : ''}>${o.parts ? rect(bx - 0.7 * S, y(8), 1.4 * S, staffH, 'st-hit') : ''}${rect(bx - 0.08 * S, y(8), 0.16 * S, staffH)}</g>`;
        lineBars.push({ x0: x0 / W * 100, x1: bx / W * 100, events: b });
      });
      const svg = `<svg class="staff" viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}" role="img"${o.label ? ` aria-label="${esc(o.label)}"` : ''}>${s}</svg>`;
      return { svg, bars: lineBars };
    });
    events.forEach(ev => { ev.xp = ev.x / W * 100; });
    return { lines: out, events, width: W, height: H, svg: out.map(l => l.svg).join('') };
  }

  // one note (or rest, or chord) with its stem, ledger lines, sharp/flat, dot, flag and texts
  function noteSVG(ev, x, y, o) {
    let s = `<g class="st-n" data-i="${ev.i}">`;
    if (ev.rest) {
      const name = ev.dur === 'w' ? 'restWhole' : ev.dur === 'h' ? 'restHalf' : 'restQuarter';
      s += glyph(name, x, y(ev.dur === 'w' ? 6 : 4));
      return s + '</g>';
    }
    const ps = ev.keys.map(k => k.p), hi = Math.max(...ps), lo = Math.min(...ps);
    const headName = ev.dur === 'w' ? 'noteheadWhole' : ev.dur === 'h' ? 'noteheadHalf' : 'noteheadBlack', hw = gw(headName);
    const up = (hi + lo) / 2 < 4;
    // ledger lines (short lines for notes above or below the five lines)
    for (let p = -2; p >= lo; p -= 2) s += rect(x - 0.4 * S, y(p) - 0.08 * S, hw + 0.8 * S, 0.16 * S, 'st-ledger');
    for (let p = 10; p <= hi; p += 2) s += rect(x - 0.4 * S, y(p) - 0.08 * S, hw + 0.8 * S, 0.16 * S, 'st-ledger');
    // a wider invisible area, so a note is easy to click
    s += rect(x - 0.6 * S, y(hi) - 1.6 * S, hw + 1.2 * S, y(lo) - y(hi) + 3.2 * S, 'st-hit');
    ev.keys.forEach(k => {
      if (k.acc !== null) s += glyph(k.acc === 1 ? 'sharp' : k.acc === -1 ? 'flat' : 'natural', x - 1.3 * S, y(k.p), 'st-acc');
      s += glyph(headName, x, y(k.p), 'st-head');
      if (ev.dot) s += `<circle cx="${(x + hw + 0.5 * S).toFixed(1)}" cy="${y(k.p % 2 === 0 ? k.p + 1 : k.p).toFixed(1)}" r="${(0.22 * S).toFixed(2)}"/>`;
    });
    if (ev.dur !== 'w') {
      const t = 0.12 * S;
      if (up) {
        const sx = x + hw - t, top = Math.min(y(hi) - STEM * S, y(4)), bottom = y(lo) - 0.17 * S;
        s += rect(sx, top, t, bottom - top, 'st-stem');
        if (ev.dur === 'e') s += glyph('flag8thUp', sx, top);
      } else {
        const sx = x, top = y(hi) + 0.17 * S, bottom = Math.max(y(lo) + STEM * S, y(4));
        s += rect(sx, top, t, bottom - top, 'st-stem');
        if (ev.dur === 'e') s += glyph('flag8thDown', sx, bottom);
      }
    }
    const cx = x + hw / 2;
    if (o.below) { const t = o.below(ev); if (t) s += `<text class="st-below" x="${cx.toFixed(1)}" y="${o.rowBelow.toFixed(1)}">${t}</text>`; }
    if (o.above) { const t = o.above(ev); if (t) s += `<text class="st-above" x="${cx.toFixed(1)}" y="${o.rowAbove.toFixed(1)}">${t}</text>`; }
    return s + '</g>';
  }

  window.Staff = { draw, parse, posOf, SHARP_POS, FLAT_POS };

  // ---- Neck: a fretboard with dots ------------------------------------------------
  // marks = [{ s: string (0 = low E), f: fret, cls: dot colour class, txt: text in the dot, data: extra attributes }]
  // o = { frets: highest fret drawn, label: text for screen readers, bands: [{ lo, hi }] frets to shade (a position) }
  const NUT_X = 60, OPEN_X = 36, TOPY = 24, GAP = 30, R = 11.5, EVEN = 0.5;
  function neck(marks, o) {
    o = o || {};
    const F = o.frets || 12, KF = 1 - Math.pow(2, -1 / 12), KN = 1 - Math.pow(2, -F / 12);
    const NW = 62 / KF * KN, W = Math.ceil(NUT_X + NW) + 16, H = TOPY + 5 * GAP + 44;
    const fx = n => NUT_X + NW * ((1 - EVEN) * (1 - Math.pow(2, -n / 12)) / KN + EVEN * n / F);
    const cx = n => n === 0 ? OPEN_X : (fx(n - 1) + fx(n)) / 2;
    const sy = s => TOPY + (5 - s) * GAP, bottom = sy(0);
    let s = `<svg class="nk" viewBox="0 0 ${W} ${H}" role="img"${o.label ? ` aria-label="${esc(o.label)}"` : ''}>`;
    s += `<rect class="nk-wood" x="${NUT_X}" y="${TOPY - 15}" width="${W - NUT_X - 4}" height="${5 * GAP + 30}" rx="3"/>`;
    (o.bands || []).forEach(b => {
      const x0 = b.lo === 0 ? OPEN_X - R - 5 : fx(b.lo - 1) + 2, x1 = fx(b.hi) - 2;
      s += `<rect class="nk-band" x="${x0.toFixed(1)}" y="${TOPY - 13}" width="${(x1 - x0).toFixed(1)}" height="${5 * GAP + 26}" rx="4"/>`;
    });
    [3, 5, 7, 9, 15, 17].filter(n => n <= F).forEach(n => { s += `<circle class="nk-inlay" cx="${cx(n)}" cy="${TOPY + 2.5 * GAP}" r="6"/>`; });
    if (F >= 12) [1.5, 3.5].forEach(k => { s += `<circle class="nk-inlay" cx="${cx(12)}" cy="${TOPY + k * GAP}" r="6"/>`; });
    for (let n = 1; n <= F; n++) s += `<line class="nk-wire" x1="${fx(n)}" x2="${fx(n)}" y1="${TOPY - 15}" y2="${bottom + 15}"/>`;
    s += `<line class="nk-nut" x1="${NUT_X}" x2="${NUT_X}" y1="${TOPY - 15}" y2="${bottom + 15}"/>`;
    const SW = [3.2, 2.6, 2.1, 1.6, 1.25, 1.0];
    for (let k = 0; k < 6; k++) {
      s += `<line class="nk-string" x1="${NUT_X}" x2="${W - 4}" y1="${sy(k)}" y2="${sy(k)}" style="stroke-width:${SW[k]}"/>`;
      s += `<text class="nk-name" x="12" y="${sy(k)}" dy=".35em">${STRING_NAMES[k]}</text>`;
    }
    for (let n = 1; n <= F; n++) s += `<text class="nk-num${[3, 5, 7, 9, 12, 15].includes(n) ? ' mark' : ''}" x="${cx(n)}" y="${H - 8}">${n}</text>`;
    marks.forEach(m => {
      const x = cx(m.f), yy = sy(m.s);
      s += `<g class="nk-m${m.cls ? ' ' + m.cls : ''}"${m.data || ''}><circle class="nk-dot" cx="${x.toFixed(1)}" cy="${yy}" r="${m.f === 0 ? R - 1.5 : R}"/>`;
      if (m.txt) s += `<text class="nk-txt" x="${x.toFixed(1)}" y="${yy}" dy=".35em">${m.txt}</text>`;
      s += '</g>';
    });
    return s + '</svg>';
  }
  // every place of a pitch class on the neck: [{ s, f }]
  const placesOf = (pc, frets) => TUNING.flatMap((open, s) => Array.from({ length: (frets || 12) + 1 }, (_, f) => f)
    .filter(f => mod(open + f - pc, 12) === 0).map(f => ({ s, f })));
  // every place of one exact pitch (MIDI number) on the neck
  const placesOfPitch = (midi, frets) => TUNING.map((open, s) => ({ s, f: midi - open })).filter(m => m.f >= 0 && m.f <= (frets || 12));

  window.Neck = { svg: neck, placesOf, placesOfPitch, TUNING, STRING_NAMES };

  // ---- Ask: a question with buttons to answer ----------------------------------------
  // Ask.render(el, { q: the question (HTML), options: [{ label: HTML, ok: true for the right one }],
  //   why: the explanation shown after answering (HTML, or a function(ok, option) that gives it),
  //   onAnswer(ok, option): called after answering })
  // The right answer and the explanation appear at once, whether the answer was right or not.
  function ask(el, o) {
    el.classList.add('ask');
    el.innerHTML = `<p class="ask-q">${o.q}</p><div class="ask-opts" role="group">`
      + o.options.map((op, i) => `<button type="button" class="chip" data-opt="${i}">${op.label}</button>`).join('')
      + '</div><p class="ask-fb" aria-live="polite" hidden></p>';
    const fb = el.querySelector('.ask-fb');
    el.querySelector('.ask-opts').addEventListener('click', e => {
      const b = e.target.closest('[data-opt]');
      if (!b || b.disabled) return;
      const op = o.options[+b.dataset.opt], ok = !!op.ok;
      el.querySelectorAll('[data-opt]').forEach((x, i) => { x.disabled = true; if (o.options[i].ok) x.classList.add('ok'); });
      if (!ok) b.classList.add('no');
      const why = typeof o.why === 'function' ? o.why(ok, op) : o.why;
      fb.className = 'ask-fb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = `<b>${ok ? T('Right.') : T('Not quite.')}</b> ${why || ''}`;
      fb.hidden = false;
      if (o.onAnswer) o.onAnswer(ok, op);
    });
  }
  // the same items in a random order
  const shuffle = arr => arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
  window.Ask = { render: ask, shuffle };
})();
