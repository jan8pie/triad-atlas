(function (koren) {
  "use strict";

  const NOTY = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const POLTON_NIZSIE = Math.pow(2, -1 / 12);

  const STANDARDNE_STRUNY = [
    { cislo: 6, nazov: "E2", ton: "E", oktava: 2, popis: "6. struna (hrubé E)", frekvencia: 82.4069, hrubka: 6 },
    { cislo: 5, nazov: "A2", ton: "A", oktava: 2, popis: "5. struna (A)", frekvencia: 110.0, hrubka: 5 },
    { cislo: 4, nazov: "D3", ton: "D", oktava: 3, popis: "4. struna (D)", frekvencia: 146.8324, hrubka: 4 },
    { cislo: 3, nazov: "G3", ton: "G", oktava: 3, popis: "3. struna (G)", frekvencia: 195.9977, hrubka: 3 },
    { cislo: 2, nazov: "B3", ton: "B", oktava: 3, popis: "2. struna (B / H)", frekvencia: 246.9417, hrubka: 2 },
    { cislo: 1, nazov: "E4", ton: "E", oktava: 4, popis: "1. struna (tenké E)", frekvencia: 329.6276, hrubka: 1 }
  ];

  const LADENIA = {
    standard: {
      id: "standard",
      nazov: "Štandardné (E A D G B E)",
      kratkyNazov: "Štandardné",
      struny: STANDARDNE_STRUNY
    },
    drop_d: {
      id: "drop_d",
      nazov: "Drop D (D A D G B E)",
      kratkyNazov: "Drop D",
      struny: [
        { cislo: 6, nazov: "D2", ton: "D", oktava: 2, popis: "6. struna (Drop D)", frekvencia: 73.4162, hrubka: 6 },
        STANDARDNE_STRUNY[1],
        STANDARDNE_STRUNY[2],
        STANDARDNE_STRUNY[3],
        STANDARDNE_STRUNY[4],
        STANDARDNE_STRUNY[5]
      ]
    },
    eb: {
      id: "eb",
      nazov: "Poltón nižšie (Eb)",
      kratkyNazov: "Eb (-½ tón)",
      struny: [
        { cislo: 6, nazov: "Eb2", ton: "Eb", oktava: 2, popis: "6. struna (hrubé Eb)", frekvencia: STANDARDNE_STRUNY[0].frekvencia * POLTON_NIZSIE, hrubka: 6 },
        { cislo: 5, nazov: "Ab2", ton: "Ab", oktava: 2, popis: "5. struna (Ab)", frekvencia: STANDARDNE_STRUNY[1].frekvencia * POLTON_NIZSIE, hrubka: 5 },
        { cislo: 4, nazov: "Db3", ton: "Db", oktava: 3, popis: "4. struna (Db)", frekvencia: STANDARDNE_STRUNY[2].frekvencia * POLTON_NIZSIE, hrubka: 4 },
        { cislo: 3, nazov: "Gb3", ton: "Gb", oktava: 3, popis: "3. struna (Gb)", frekvencia: STANDARDNE_STRUNY[3].frekvencia * POLTON_NIZSIE, hrubka: 3 },
        { cislo: 2, nazov: "Bb3", ton: "Bb", oktava: 3, popis: "2. struna (Bb)", frekvencia: STANDARDNE_STRUNY[4].frekvencia * POLTON_NIZSIE, hrubka: 2 },
        { cislo: 1, nazov: "Eb4", ton: "Eb", oktava: 4, popis: "1. struna (tenké Eb)", frekvencia: STANDARDNE_STRUNY[5].frekvencia * POLTON_NIZSIE, hrubka: 1 }
      ]
    }
  };

  function centyMedzi(frekvencia, cielovaFrekvencia) {
    return 1200 * Math.log2(frekvencia / cielovaFrekvencia);
  }

  function najblizsiTon(frekvencia) {
    const midi = Math.round(69 + 12 * Math.log2(frekvencia / 440));
    const idx = ((midi % 12) + 12) % 12;
    const ton = NOTY[idx];
    const oktava = Math.floor(midi / 12) - 1;
    const ciel = 440 * Math.pow(2, (midi - 69) / 12);
    return {
      nazov: ton + oktava,
      ton: ton,
      oktava: oktava,
      centy: centyMedzi(frekvencia, ciel),
      frekvencia: ciel
    };
  }

  function zistiFrekvenciu(vzorky, vzorkovaciaFrekvencia, moznosti) {
    const opts = moznosti || {};
    const minRms = typeof opts.minRms === "number" ? opts.minRms : 0.007;
    const minFrekvencia = typeof opts.minFrekvencia === "number" ? opts.minFrekvencia : 55;
    const maxFrekvencia = typeof opts.maxFrekvencia === "number" ? opts.maxFrekvencia : 600;
    const prah = typeof opts.prah === "number" ? opts.prah : 0.15;
    const zaloznyPrah = typeof opts.zaloznyPrah === "number" ? opts.zaloznyPrah : 0.28;

    const dlzka = vzorky.length;
    if (!dlzka || !vzorkovaciaFrekvencia) {
      return { frekvencia: null, istota: 0, rms: 0 };
    }

    let sucet = 0;
    for (let i = 0; i < dlzka; i++) {
      sucet += vzorky[i];
    }
    const priemer = sucet / dlzka;

    const x = new Float32Array(dlzka);
    let sumaKvadratov = 0;
    for (let i = 0; i < dlzka; i++) {
      const v = vzorky[i] - priemer;
      x[i] = v;
      sumaKvadratov += v * v;
    }
    const rms = Math.sqrt(sumaKvadratov / dlzka);
    if (rms < minRms) {
      return { frekvencia: null, istota: 0, rms: rms };
    }

    const minTau = Math.max(2, Math.floor(vzorkovaciaFrekvencia / maxFrekvencia));
    const maxTau = Math.min(Math.floor(dlzka / 2), Math.ceil(vzorkovaciaFrekvencia / minFrekvencia));
    const W = Math.min(2048, dlzka - maxTau - 1);
    if (W <= minTau || maxTau <= minTau + 1) {
      return { frekvencia: null, istota: 0, rms: rms };
    }

    const d = new Float32Array(maxTau + 1);
    const cmndf = new Float32Array(maxTau + 1);
    cmndf[0] = 1;

    let priebeznySucet = 0;
    for (let tau = 1; tau <= maxTau; tau++) {
      let diff = 0;
      for (let j = 0; j < W; j++) {
        const delta = x[j] - x[j + tau];
        diff += delta * delta;
      }
      d[tau] = diff;
      priebeznySucet += diff;
      cmndf[tau] = priebeznySucet > 0 ? (diff * tau) / priebeznySucet : 1;
    }

    let najTau = -1;
    for (let tau = minTau; tau < maxTau; tau++) {
      if (cmndf[tau] < prah) {
        while (tau + 1 < maxTau && cmndf[tau + 1] <= cmndf[tau]) {
          tau++;
        }
        najTau = tau;
        break;
      }
    }

    if (najTau === -1) {
      let minHodnota = Infinity;
      let minIndex = -1;
      for (let tau = minTau; tau < maxTau; tau++) {
        if (cmndf[tau] < minHodnota) {
          minHodnota = cmndf[tau];
          minIndex = tau;
        }
      }
      if (minIndex === -1 || minHodnota >= zaloznyPrah) {
        return { frekvencia: null, istota: 0, rms: rms };
      }
      najTau = minIndex;
    }

    let posun = 0;
    if (najTau > 0 && najTau < maxTau) {
      const y1 = d[najTau - 1];
      const y2 = d[najTau];
      const y3 = d[najTau + 1];
      const menovatel = 2 * (y1 - 2 * y2 + y3);
      if (menovatel !== 0) {
        const vypocet = (y1 - y3) / menovatel;
        if (Number.isFinite(vypocet)) {
          posun = Math.max(-1, Math.min(1, vypocet));
        }
      }
    }

    const presneTau = najTau + posun;
    if (presneTau <= 0) {
      return { frekvencia: null, istota: 0, rms: rms };
    }

    const frekvencia = vzorkovaciaFrekvencia / presneTau;
    const istota = Math.max(0, Math.min(1, 1 - cmndf[najTau]));

    if (!Number.isFinite(frekvencia) || frekvencia < minFrekvencia * 0.9 || frekvencia > maxFrekvencia * 1.1) {
      return { frekvencia: null, istota: 0, rms: rms };
    }

    return { frekvencia: frekvencia, istota: istota, rms: rms };
  }

  function urcStav(centy) {
    if (Math.abs(centy) <= 5) {
      return { kod: "naladene", text: "Naladené ✓" };
    }
    if (centy < -5) {
      return { kod: "nizko", text: "Utiahni ↑ (nízko)" };
    }
    return { kod: "vysoko", text: "Povoľ ↓ (vysoko)" };
  }

  function rozpoznajStrunu(frekvencia, struny, rezim) {
    const mod = rezim || {};
    const automaticky = mod.automaticky !== false;
    const zamknuteCislo = typeof mod.zamknuteCislo === "number" ? mod.zamknuteCislo : null;
    const predosleCislo = typeof mod.predosleCislo === "number" ? mod.predosleCislo : null;

    let vybrana = null;
    let vybraneCenty = 0;

    if (!automaticky && zamknuteCislo !== null) {
      vybrana = struny.find(function (s) { return s.cislo === zamknuteCislo; }) || struny[0];
      vybraneCenty = centyMedzi(frekvencia, vybrana.frekvencia);
    } else {
      let najlepsia = struny[0];
      let najlepsieCenty = centyMedzi(frekvencia, najlepsia.frekvencia);
      let predosla = null;
      let predosleCenty = Infinity;

      for (let i = 0; i < struny.length; i++) {
        const s = struny[i];
        const c = centyMedzi(frekvencia, s.frekvencia);
        if (Math.abs(c) < Math.abs(najlepsieCenty)) {
          najlepsia = s;
          najlepsieCenty = c;
        }
        if (predosleCislo !== null && s.cislo === predosleCislo) {
          predosla = s;
          predosleCenty = c;
        }
      }

      if (predosla && Math.abs(predosleCenty) - Math.abs(najlepsieCenty) < 25) {
        vybrana = predosla;
        vybraneCenty = predosleCenty;
      } else {
        vybrana = najlepsia;
        vybraneCenty = najlepsieCenty;
      }
    }

    const stavInfo = urcStav(vybraneCenty);
    return {
      struna: vybrana,
      centy: vybraneCenty,
      stav: stavInfo.kod,
      stavText: stavInfo.text,
      chromatickyTon: najblizsiTon(frekvencia)
    };
  }

  function median(hodnoty) {
    const zoradene = hodnoty.slice().sort(function (a, b) { return a - b; });
    const stred = Math.floor(zoradene.length / 2);
    if (zoradene.length % 2 === 1) {
      return zoradene[stred];
    }
    return (zoradene[stred - 1] + zoradene[stred]) / 2;
  }

  function vytvorVyhladzovac(moznosti) {
    const opts = moznosti || {};
    const oknoMs = typeof opts.oknoMs === "number" ? opts.oknoMs : 350;
    const maxPoloziek = typeof opts.maxPoloziek === "number" ? opts.maxPoloziek : 5;
    const zhodaCentov = typeof opts.zhodaCentov === "number" ? opts.zhodaCentov : 90;
    const alfa = typeof opts.alfa === "number" ? opts.alfa : 0.35;
    const resetCentov = typeof opts.resetCentov === "number" ? opts.resetCentov : 120;

    let historia = [];
    let ema = null;

    return {
      pridaj: function (frekvencia, casMs) {
        const teraz = typeof casMs === "number" ? casMs : Date.now();
        historia = historia.filter(function (p) {
          return teraz - p.casMs <= oknoMs;
        });

        if (frekvencia === null || !Number.isFinite(frekvencia) || frekvencia <= 0) {
          if (historia.length === 0) {
            ema = null;
          }
          return null;
        }

        historia.push({ frekvencia: frekvencia, casMs: teraz });
        if (historia.length > maxPoloziek) {
          historia.shift();
        }

        const klaster = historia
          .filter(function (p) {
            return Math.abs(centyMedzi(p.frekvencia, frekvencia)) <= zhodaCentov;
          })
          .map(function (p) { return p.frekvencia; });

        if (klaster.length < 2) {
          return ema;
        }

        const stredna = median(klaster);
        if (ema === null || Math.abs(centyMedzi(stredna, ema)) > resetCentov) {
          ema = stredna;
        } else {
          ema = ema + alfa * (stredna - ema);
        }
        return ema;
      },
      reset: function () {
        historia = [];
        ema = null;
      }
    };
  }

  const api = {
    LADENIA: LADENIA,
    zistiFrekvenciu: zistiFrekvenciu,
    centyMedzi: centyMedzi,
    najblizsiTon: najblizsiTon,
    rozpoznajStrunu: rozpoznajStrunu,
    vytvorVyhladzovac: vytvorVyhladzovac
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (koren) {
    koren.LadickaJadro = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
