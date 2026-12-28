(function () {
  "use strict";

  const jadro = window.LadickaJadro;
  if (!jadro) {
    return;
  }

  const T = window.T || function (en, vars) {
    let s = en;
    if (vars && typeof s === "string") {
      s = s.replace(/\{(\w+)\}/g, function (m, k) {
        return Object.prototype.hasOwnProperty.call(vars, k) ? vars[k] : m;
      });
    }
    return s;
  };

  function zobrazTon(s) {
    return String(s).replace(/b/g, "♭");
  }

  function popisStruny(struna) {
    const note = zobrazTon(struna.ton);
    if (struna.cislo === 6 && struna.ton === "D") return T("6th string (Drop D)");
    if (struna.cislo === 6) return T("6th string (low {note})", { note: note });
    if (struna.cislo === 5) return T("5th string ({note})", { note: note });
    if (struna.cislo === 4) return T("4th string ({note})", { note: note });
    if (struna.cislo === 3) return T("3rd string ({note})", { note: note });
    if (struna.cislo === 2 && struna.ton === "B") return T("2nd string (B)");
    if (struna.cislo === 2) return T("2nd string ({note})", { note: note });
    if (struna.cislo === 1) return T("1st string (high {note})", { note: note });
    return struna.popis;
  }

  function textStavu(kod) {
    if (kod === "naladene") return T("In tune ✓");
    if (kod === "nizko") return T("Tune up ↑ (flat)");
    if (kod === "vysoko") return T("Tune down ↓ (sharp)");
    return "";
  }

  const MAX_CENTY_ZOBRAZENIA = 55;
  const STUPNE_NA_50_CENTOV = 65;
  const INTERVAL_ANALYZY_MS = 33;
  const PODRZANIE_MS = 1200;
  const CAS_NALADENIA_MS = 600;

  // DOM prvky
  const vyberLadeniaEl = document.getElementById("vyber-ladenia");
  const urovenIndikatorEl = document.getElementById("uroven-indikator");
  const urovenStavEl = document.getElementById("uroven-stav");
  const urovenPruhEl = document.getElementById("uroven-pruh");
  const stavovaSpravaEl = document.getElementById("stavova-sprava");
  const kartaStupnicaEl = document.getElementById("karta-stupnica");
  const stupnicaDielikyEl = document.getElementById("stupnica-dieliky");
  const stupnicaRucickaEl = document.getElementById("stupnica-rucicka");
  const vysledokEl = document.getElementById("vysledok");
  const zistenyTonEl = document.getElementById("zisteny-ton");
  const popisStrunyEl = document.getElementById("popis-struny");
  const stavTextEl = document.getElementById("stav-text");
  const cislaEl = document.getElementById("cisla");
  const tlacidloAutoEl = document.getElementById("tlacidlo-auto");
  const rezimPopisEl = document.getElementById("rezim-popis");
  const tlacidloTonEl = document.getElementById("tlacidlo-ton");
  const mriezkaStrunEl = document.getElementById("mriezka-strun");
  const tlacidloMikrofonEl = document.getElementById("tlacidlo-mikrofon");
  const tlacidloMikrofonTextEl = document.getElementById("tlacidlo-mikrofon-text");

  // Stav aplikácie
  const uvodneLadenie = window.Link && window.Link.get("tuning");
  let aktualneLadenieId = uvodneLadenie && Object.prototype.hasOwnProperty.call(jadro.LADENIA, uvodneLadenie)
    ? uvodneLadenie
    : "standard";
  let automatickyRezim = true;
  let zamknutaStrunaCislo = null;
  let predoslaStrunaCislo = null;
  let poslednaDetekovanaStrunaCislo = 6;
  let naladeneStruny = new Set();
  let kandidatNaladenia = null;
  let zaciatokNaladeniaMs = 0;

  // Stav zvuku
  let audioCtx = null;
  let mediaStream = null;
  let zdrojNode = null;
  let analyserNode = null;
  let vzorkyBuffer = null;
  let bezi = false;
  let pauzaDoMs = 0;
  let wakeLock = null;
  let tonCasovac = null;

  // Animácia a vyhladzovanie
  let vyhladzovac = jadro.vytvorVyhladzovac();
  let rafId = null;
  let poslednaAnalyzaMs = 0;
  let poslednaPlatnaDetekciaMs = 0;
  let cielovyUhol = 0;
  let aktualnyUhol = 0;
  let maPlatnyTon = false;

  function aktualneStruny() {
    return jadro.LADENIA[aktualneLadenieId].struny;
  }

  function aktualizujLadenieUI() {
    const tlacidla = vyberLadeniaEl.querySelectorAll("[data-tuning]");
    tlacidla.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.tuning === aktualneLadenieId));
    });
  }

  function zobrazSpravu(text) {
    if (!text) {
      stavovaSpravaEl.textContent = "";
      stavovaSpravaEl.classList.add("skryte-blok");
      return;
    }
    stavovaSpravaEl.textContent = text;
    stavovaSpravaEl.classList.remove("skryte-blok");
  }

  function vykresliDielikyStupnice() {
    const svgNS = "http://www.w3.org/2000/svg";
    const cx = 160;
    const cy = 165;
    const r = 122;

    stupnicaDielikyEl.textContent = "";
    for (let cent = -50; cent <= 50; cent += 5) {
      const stupne = (cent / 50) * STUPNE_NA_50_CENTOV;
      const rad = (stupne * Math.PI) / 180;
      const jeStred = cent === 0;
      const jeHlavny = cent % 25 === 0;

      const vnutornyR = jeStred ? r - 18 : jeHlavny ? r - 15 : r - 10;
      const vonkajsiR = jeStred ? r + 14 : jeHlavny ? r + 11 : r + 7;

      const ciara = document.createElementNS(svgNS, "line");
      ciara.setAttribute("x1", (cx + Math.sin(rad) * vnutornyR).toFixed(2));
      ciara.setAttribute("y1", (cy - Math.cos(rad) * vnutornyR).toFixed(2));
      ciara.setAttribute("x2", (cx + Math.sin(rad) * vonkajsiR).toFixed(2));
      ciara.setAttribute("y2", (cy - Math.cos(rad) * vonkajsiR).toFixed(2));
      ciara.setAttribute(
        "class",
        jeStred ? "dielik dielik-stred" : jeHlavny ? "dielik dielik-hlavny" : "dielik"
      );
      stupnicaDielikyEl.appendChild(ciara);

      if (jeHlavny) {
        const textR = r + 27;
        const popis = document.createElementNS(svgNS, "text");
        popis.setAttribute("x", (cx + Math.sin(rad) * textR).toFixed(2));
        popis.setAttribute("y", (cy - Math.cos(rad) * textR + 4).toFixed(2));
        popis.setAttribute("class", jeStred ? "dielik-popis dielik-popis-stred" : "dielik-popis");
        popis.textContent = cent > 0 ? "+" + cent : String(cent);
        stupnicaDielikyEl.appendChild(popis);
      }
    }
  }

  function vykresliTlacidlaStrun() {
    const struny = aktualneStruny();
    mriezkaStrunEl.textContent = "";

    struny.forEach(function (struna) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tlacidlo-struna";
      btn.dataset.cislo = String(struna.cislo);
      btn.setAttribute("aria-label", popisStruny(struna) + " (" + struna.frekvencia.toFixed(1) + " Hz)");

      const fajka = document.createElement("span");
      fajka.className = "struna-fajka";
      fajka.setAttribute("aria-hidden", "true");
      fajka.textContent = "✓";

      const cislo = document.createElement("span");
      cislo.className = "struna-cislo";
      cislo.textContent = String(struna.cislo);

      const ciara = document.createElement("span");
      ciara.className = "struna-ciara";
      ciara.style.height = (1.5 + struna.hrubka * 0.85).toFixed(2) + "px";

      const ton = document.createElement("span");
      ton.className = "struna-ton";
      ton.textContent = zobrazTon(struna.ton);

      btn.appendChild(fajka);
      btn.appendChild(cislo);
      btn.appendChild(ciara);
      btn.appendChild(ton);

      btn.addEventListener("click", function () {
        if (!automatickyRezim && zamknutaStrunaCislo === struna.cislo) {
          nastavAutomatickyRezim();
        } else {
          automatickyRezim = false;
          zamknutaStrunaCislo = struna.cislo;
          poslednaDetekovanaStrunaCislo = struna.cislo;
          vyhladzovac.reset();
          kandidatNaladenia = null;
          aktualizujStavTlacidielStrun(struna.cislo);
          if (!bezi || !maPlatnyTon) {
            nastavNeccinnyPohl(struna);
          }
        }
      });

      mriezkaStrunEl.appendChild(btn);
    });

    aktualizujStavTlacidielStrun(automatickyRezim ? null : zamknutaStrunaCislo);
  }

  function aktualizujStavTlacidielStrun(aktualneCislo) {
    tlacidloAutoEl.classList.toggle("aktivne", automatickyRezim);
    tlacidloAutoEl.setAttribute("aria-pressed", String(automatickyRezim));

    if (automatickyRezim) {
      rezimPopisEl.textContent = T("Automatic string detection");
    } else {
      const s = aktualneStruny().find(function (x) { return x.cislo === zamknutaStrunaCislo; });
      rezimPopisEl.textContent = s
        ? T("Locked: string {n} ({note})", { n: s.cislo, note: zobrazTon(s.nazov) })
        : T("Manual string selection");
    }

    const tlacidla = mriezkaStrunEl.querySelectorAll(".tlacidlo-struna");
    tlacidla.forEach(function (btn) {
      const cislo = Number(btn.dataset.cislo);
      const jeZamknuta = !automatickyRezim && zamknutaStrunaCislo === cislo;
      const jeAktualna = aktualneCislo === cislo;
      const jeNaladena = naladeneStruny.has(cislo);

      btn.classList.toggle("zamknuta", jeZamknuta);
      btn.classList.toggle("aktualna", jeAktualna && !jeZamknuta);
      btn.classList.toggle("naladena", jeNaladena);
      btn.setAttribute("aria-pressed", String(jeZamknuta));
    });
  }

  function nastavAutomatickyRezim() {
    automatickyRezim = true;
    zamknutaStrunaCislo = null;
    vyhladzovac.reset();
    kandidatNaladenia = null;
    aktualizujStavTlacidielStrun(null);
    if (!maPlatnyTon) {
      nastavNeccinnyPohl(null);
    }
  }

  function nastavNeccinnyPohl(zamknutaStruna) {
    maPlatnyTon = false;
    kartaStupnicaEl.dataset.stav = "necinnost";
    vysledokEl.classList.remove("slabne");
    cielovyUhol = 0;
    if (!bezi) {
      aktualnyUhol = 0;
      stupnicaRucickaEl.style.transform = "rotate(0deg)";
    }

    if (zamknutaStruna) {
      zistenyTonEl.textContent = zobrazTon(zamknutaStruna.nazov);
      popisStrunyEl.textContent = popisStruny(zamknutaStruna);
      stavTextEl.textContent = bezi
        ? T("Pluck string {n}", { n: zamknutaStruna.cislo })
        : T("Press “Start tuner”");
      cislaEl.textContent = T("— ct • target {hz} Hz", { hz: zamknutaStruna.frekvencia.toFixed(1) });
    } else {
      zistenyTonEl.textContent = "—";
      popisStrunyEl.textContent = bezi ? T("Listening to microphone…") : T("Ready to tune");
      stavTextEl.textContent = bezi ? T("Pluck any string") : T("Press “Start tuner”");
      cislaEl.textContent = "0 ct • — Hz";
    }
    aktualizujStavTlacidielStrun(automatickyRezim ? null : zamknutaStrunaCislo);
  }

  function zobrazMeranie(vysledok, frekvencia) {
    maPlatnyTon = true;
    vysledokEl.classList.remove("slabne");
    kartaStupnicaEl.dataset.stav = vysledok.stav;

    const obmedzeneCenty = Math.max(-MAX_CENTY_ZOBRAZENIA, Math.min(MAX_CENTY_ZOBRAZENIA, vysledok.centy));
    cielovyUhol = (obmedzeneCenty / 50) * STUPNE_NA_50_CENTOV;

    const zaokruhleneCenty = Math.round(vysledok.centy);
    const centText = (zaokruhleneCenty > 0 ? "+" : "") + zaokruhleneCenty + " ct";

    zistenyTonEl.textContent = zobrazTon(vysledok.struna.nazov);
    popisStrunyEl.textContent = popisStruny(vysledok.struna);
    stavTextEl.textContent = textStavu(vysledok.stav);
    cislaEl.textContent = T("{cents} • {hz} Hz / target {target} Hz", {
      cents: centText,
      hz: frekvencia.toFixed(1),
      target: vysledok.struna.frekvencia.toFixed(1)
    });

    aktualizujStavTlacidielStrun(vysledok.struna.cislo);
  }

  function aktualizujUroven(rms) {
    const percenta = bezi ? Math.max(0, Math.min(100, Math.round(rms * 520))) : 0;
    urovenPruhEl.style.width = percenta + "%";
  }

  function slucka(casMs) {
    if (!bezi) {
      return;
    }

    // Plynulá animácia ručičky každý snímok (60 Hz)
    aktualnyUhol += (cielovyUhol - aktualnyUhol) * 0.22;
    stupnicaRucickaEl.style.transform = "rotate(" + aktualnyUhol.toFixed(2) + "deg)";

    if (casMs - poslednaAnalyzaMs >= INTERVAL_ANALYZY_MS) {
      poslednaAnalyzaMs = casMs;

      if (casMs < pauzaDoMs) {
        aktualizujUroven(0);
      } else if (analyserNode && vzorkyBuffer && audioCtx) {
        analyserNode.getFloatTimeDomainData(vzorkyBuffer);
        const detekcia = jadro.zistiFrekvenciu(vzorkyBuffer, audioCtx.sampleRate);
        aktualizujUroven(detekcia.rms);

        const vyhladena = vyhladzovac.pridaj(detekcia.frekvencia, casMs);
        if (vyhladena !== null && detekcia.frekvencia !== null) {
          poslednaPlatnaDetekciaMs = casMs;
          const vysledok = jadro.rozpoznajStrunu(vyhladena, aktualneStruny(), {
            automaticky: automatickyRezim,
            zamknuteCislo: zamknutaStrunaCislo,
            predosleCislo: predoslaStrunaCislo
          });

          predoslaStrunaCislo = vysledok.struna.cislo;
          poslednaDetekovanaStrunaCislo = vysledok.struna.cislo;
          zobrazMeranie(vysledok, vyhladena);

          // Sledovanie podržania struny v tolerancii ±5 ct na zobrazenie fajky ✓
          if (vysledok.stav === "naladene") {
            if (kandidatNaladenia !== vysledok.struna.cislo) {
              kandidatNaladenia = vysledok.struna.cislo;
              zaciatokNaladeniaMs = casMs;
            } else if (casMs - zaciatokNaladeniaMs >= CAS_NALADENIA_MS) {
              if (!naladeneStruny.has(vysledok.struna.cislo)) {
                naladeneStruny.add(vysledok.struna.cislo);
                aktualizujStavTlacidielStrun(vysledok.struna.cislo);
              }
            }
          } else {
            kandidatNaladenia = null;
          }
        } else if (maPlatnyTon) {
          const uplynulo = casMs - poslednaPlatnaDetekciaMs;
          if (uplynulo < PODRZANIE_MS) {
            vysledokEl.classList.add("slabne");
            kandidatNaladenia = null;
          } else {
            predoslaStrunaCislo = null;
            kandidatNaladenia = null;
            const zamknuta = !automatickyRezim
              ? aktualneStruny().find(function (s) { return s.cislo === zamknutaStrunaCislo; }) || null
              : null;
            nastavNeccinnyPohl(zamknuta);
          }
        }
      }
    }

    rafId = window.requestAnimationFrame(slucka);
  }

  async function ziskajWakeLock() {
    if (!("wakeLock" in navigator) || wakeLock) {
      return;
    }
    try {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", function () {
        wakeLock = null;
      });
    } catch (_) {
      wakeLock = null;
    }
  }

  async function uvolniWakeLock() {
    if (!wakeLock) {
      return;
    }
    try {
      await wakeLock.release();
    } catch (_) {
      // Ignorovať chybu uvoľnenia
    }
    wakeLock = null;
  }

  function nastavMikrofonStavUI(aktivny) {
    urovenIndikatorEl.classList.toggle("aktivny", aktivny);
    if (urovenStavEl) {
      urovenStavEl.textContent = aktivny ? T("Microphone active") : T("Microphone off");
    }
    tlacidloMikrofonEl.classList.toggle("bezi", aktivny);
    tlacidloMikrofonEl.setAttribute("aria-pressed", String(aktivny));
    if (tlacidloMikrofonTextEl) {
      tlacidloMikrofonTextEl.textContent = aktivny ? T("Stop microphone") : T("Start tuner");
    } else {
      tlacidloMikrofonEl.textContent = aktivny ? T("Stop microphone") : T("Start tuner");
    }
  }

  async function spustiLadicku() {
    zobrazSpravu("");

    if (!window.isSecureContext || window.location.protocol === "file:") {
      zobrazSpravu(
        T("The browser only allows microphone access on a secure page (HTTPS) or localhost. Opening the file directly from disk blocks the microphone.")
      );
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      zobrazSpravu(T("This browser does not support microphone access. Try a recent Chrome, Safari or Firefox."));
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      zobrazSpravu(T("This browser does not support the Web Audio API."));
      return;
    }

    tlacidloMikrofonEl.disabled = true;

    try {
      if (!audioCtx) {
        audioCtx = new AudioCtx();
      }
      if (audioCtx.state === "suspended") {
        await audioCtx.resume();
      }

      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false
          }
        });
      } catch (err) {
        if (err && (err.name === "OverconstrainedError" || err.name === "TypeError")) {
          mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } else {
          throw err;
        }
      }

      zdrojNode = audioCtx.createMediaStreamSource(mediaStream);

      const highpass = audioCtx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = 45;
      highpass.Q.value = 0.707;

      const lowpass = audioCtx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 1100;
      lowpass.Q.value = 0.707;

      analyserNode = audioCtx.createAnalyser();
      analyserNode.fftSize = audioCtx.sampleRate > 55000 ? 8192 : 4096;
      analyserNode.smoothingTimeConstant = 0;

      // Neprepájať mikrofón na audioCtx.destination (zabráni spätnej väzbe).
      zdrojNode.connect(highpass);
      highpass.connect(lowpass);
      lowpass.connect(analyserNode);

      vzorkyBuffer = new Float32Array(analyserNode.fftSize);
      vyhladzovac.reset();
      predoslaStrunaCislo = null;
      kandidatNaladenia = null;
      poslednaAnalyzaMs = 0;
      bezi = true;

      nastavMikrofonStavUI(true);

      const zamknuta = !automatickyRezim
        ? aktualneStruny().find(function (s) { return s.cislo === zamknutaStrunaCislo; }) || null
        : null;
      nastavNeccinnyPohl(zamknuta);

      await ziskajWakeLock();
      rafId = window.requestAnimationFrame(slucka);
    } catch (err) {
      zastavLadicku();
      if (err && err.name === "NotAllowedError") {
        zobrazSpravu(
          T("Microphone access was denied. Allow the microphone in your browser site settings (the lock icon in the address bar) and try again.")
        );
      } else if (err && err.name === "NotFoundError") {
        zobrazSpravu(T("No microphone was found. Check that a working microphone is connected to your device."));
      } else {
        zobrazSpravu(
          T("Could not start the microphone: {msg}.", {
            msg: err && err.message ? err.message : T("unknown error")
          })
        );
      }
    } finally {
      tlacidloMikrofonEl.disabled = false;
    }
  }

  function zastavLadicku() {
    bezi = false;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (zdrojNode) {
      try { zdrojNode.disconnect(); } catch (_) {}
      zdrojNode = null;
    }
    analyserNode = null;
    vzorkyBuffer = null;
    if (mediaStream) {
      mediaStream.getTracks().forEach(function (track) { track.stop(); });
      mediaStream = null;
    }
    vyhladzovac.reset();
    kandidatNaladenia = null;
    aktualizujUroven(0);
    nastavMikrofonStavUI(false);
    uvolniWakeLock();

    const zamknuta = !automatickyRezim
      ? aktualneStruny().find(function (s) { return s.cislo === zamknutaStrunaCislo; }) || null
      : null;
    nastavNeccinnyPohl(zamknuta);
  }

  async function prehrajReferencnyTon(frekvencia) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      zobrazSpravu(T("This browser does not support audio playback."));
      return;
    }

    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === "suspended") {
      try {
        await audioCtx.resume();
      } catch (_) {
        return;
      }
    }

    const teraz = audioCtx.currentTime;
    const dlzka = 1.8;

    // Dočasne pozastaviť analýzu mikrofónu, aby neladil podľa vlastného reproduktora
    pauzaDoMs = performance.now() + (dlzka + 0.15) * 1000;
    vyhladzovac.reset();

    const osc1 = audioCtx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(frekvencia, teraz);

    const osc2 = audioCtx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(frekvencia * 2, teraz);

    const gain2 = audioCtx.createGain();
    gain2.gain.setValueAtTime(0.35, teraz);

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.setValueAtTime(1.2, teraz);
    filter.frequency.setValueAtTime(Math.min(4800, frekvencia * 9), teraz);
    filter.frequency.exponentialRampToValueAtTime(Math.max(220, frekvencia * 2), teraz + dlzka);

    const obalka = audioCtx.createGain();
    obalka.gain.setValueAtTime(0.0001, teraz);
    obalka.gain.linearRampToValueAtTime(0.28, teraz + 0.015);
    obalka.gain.exponentialRampToValueAtTime(0.0008, teraz + dlzka);

    osc1.connect(filter);
    osc2.connect(gain2);
    gain2.connect(filter);
    filter.connect(obalka);
    obalka.connect(audioCtx.destination);

    osc1.start(teraz);
    osc2.start(teraz);
    osc1.stop(teraz + dlzka + 0.05);
    osc2.stop(teraz + dlzka + 0.05);

    tlacidloTonEl.classList.add("hraje");
    if (tonCasovac) {
      window.clearTimeout(tonCasovac);
    }
    tonCasovac = window.setTimeout(function () {
      tlacidloTonEl.classList.remove("hraje");
    }, dlzka * 1000);
  }

  function vyberStrunuPreTon() {
    const struny = aktualneStruny();
    if (!automatickyRezim && zamknutaStrunaCislo !== null) {
      return struny.find(function (s) { return s.cislo === zamknutaStrunaCislo; }) || struny[0];
    }
    return struny.find(function (s) { return s.cislo === poslednaDetekovanaStrunaCislo; }) || struny[0];
  }

  // Udalosti UI
  tlacidloMikrofonEl.addEventListener("click", function () {
    if (bezi) {
      zastavLadicku();
    } else {
      spustiLadicku();
    }
  });

  tlacidloAutoEl.addEventListener("click", nastavAutomatickyRezim);

  tlacidloTonEl.addEventListener("click", function () {
    const struna = vyberStrunuPreTon();
    if (struna) {
      prehrajReferencnyTon(struna.frekvencia);
    }
  });

  vyberLadeniaEl.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-tuning]");
    if (!btn) return;
    const noveId = btn.dataset.tuning;
    if (!Object.prototype.hasOwnProperty.call(jadro.LADENIA, noveId) || noveId === aktualneLadenieId) {
      return;
    }
    aktualneLadenieId = noveId;
    if (window.Link) {
      window.Link.set({ tuning: aktualneLadenieId });
    }
    naladeneStruny = new Set();
    kandidatNaladenia = null;
    predoslaStrunaCislo = null;
    vyhladzovac.reset();
    aktualizujLadenieUI();
    vykresliTlacidlaStrun();

    const zamknuta = !automatickyRezim
      ? aktualneStruny().find(function (s) { return s.cislo === zamknutaStrunaCislo; }) || null
      : null;
    nastavNeccinnyPohl(zamknuta);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && bezi) {
      ziskajWakeLock();
    } else if (document.visibilityState === "hidden") {
      uvolniWakeLock();
    }
  });

  // Lokalizované tooltipy (site.js prekladá texty a aria-label, nie title)
  urovenIndikatorEl.setAttribute("title", T("Microphone input level"));
  tlacidloTonEl.setAttribute("title", T("Play reference tone"));

  // Inicializácia
  vykresliDielikyStupnice();
  aktualizujLadenieUI();
  vykresliTlacidlaStrun();
  nastavMikrofonStavUI(false);
  nastavNeccinnyPohl(null);
})();
