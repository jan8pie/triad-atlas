const assert = require("assert");
const jadro = require("./ladicka.js");

function vytvorGeneratorNahody(semeno) {
  let s = semeno >>> 0;
  return function () {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

function gaussovskySum(nahoda) {
  const u1 = Math.max(1e-7, nahoda());
  const u2 = nahoda();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function syntetizujGitaru(frekvencia, vzorkovaciaFrekvencia, dlzka, semeno) {
  const nahoda = vytvorGeneratorNahody(semeno);
  const vzorky = new Float32Array(dlzka);
  for (let i = 0; i < dlzka; i++) {
    const t = i / vzorkovaciaFrekvencia;
    const sum = (nahoda() * 2 - 1) * 0.03;
    vzorky[i] =
      0.25 * Math.sin(2 * Math.PI * frekvencia * t) +
      1.0 * Math.sin(2 * Math.PI * 2 * frekvencia * t) +
      0.7 * Math.sin(2 * Math.PI * 3 * frekvencia * t) +
      0.35 * Math.sin(2 * Math.PI * 4 * frekvencia * t) +
      sum;
  }
  return vzorky;
}

const struny = jadro.LADENIA.standard.struny;
const vzorkovacieFrekvencie = [48000, 44100];
const odchylky = [-130, -42, -15, -3, 0, 4, 22, 75, 140];

let pocetTestov = 0;
let maxChybaCentov = 0;

for (const sr of vzorkovacieFrekvencie) {
  const dlzka = sr > 45000 ? 8192 : 4096;
  for (const struna of struny) {
    for (const centy of odchylky) {
      const f = struna.frekvencia * Math.pow(2, centy / 1200);
      const semeno = sr * 31 + struna.cislo * 997 + (centy + 500);
      const vzorky = syntetizujGitaru(f, sr, dlzka, semeno);

      const det = jadro.zistiFrekvenciu(vzorky, sr);
      assert.ok(
        det.frekvencia !== null,
        `Detekcia zlyhala pre ${struna.nazov} ${centy} ct @ ${sr} Hz`
      );

      const rozpoznane = jadro.rozpoznajStrunu(det.frekvencia, struny, { automaticky: true });
      assert.strictEqual(
        rozpoznane.struna.cislo,
        struna.cislo,
        `Zle rozpoznaná struna pre ${struna.nazov} ${centy} ct @ ${sr} Hz: dostal som ${rozpoznane.struna.nazov} (${det.frekvencia.toFixed(2)} Hz)`
      );

      const chyba = Math.abs(rozpoznane.centy - centy);
      if (chyba > maxChybaCentov) maxChybaCentov = chyba;
      assert.ok(
        chyba <= 0.6,
        `Veľká chyba pre ${struna.nazov} ${centy} ct @ ${sr} Hz: ${rozpoznane.centy.toFixed(3)} ct (chyba ${chyba.toFixed(3)} ct)`
      );

      const ocakavanyStav = Math.abs(centy) <= 5 ? "naladene" : centy < -5 ? "nizko" : "vysoko";
      assert.strictEqual(
        rozpoznane.stav,
        ocakavanyStav,
        `Zlý stav pre ${struna.nazov} ${centy} ct @ ${sr} Hz: dostal som ${rozpoznane.stav}`
      );
      pocetTestov++;
    }
  }
}

// Test ticha
const ticho = new Float32Array(4096);
const detTicho = jadro.zistiFrekvenciu(ticho, 48000);
assert.strictEqual(detTicho.frekvencia, null, "Ticho musí vrátiť null");

// Test bieleho Gaussovského šumu
const nahodaSum = vytvorGeneratorNahody(123456);
const bielySum = new Float32Array(4096);
for (let i = 0; i < bielySum.length; i++) {
  bielySum[i] = gaussovskySum(nahodaSum) * 0.15;
}
const detSum = jadro.zistiFrekvenciu(bielySum, 48000);
assert.strictEqual(detSum.frekvencia, null, "Čistý biely šum musí vrátiť null");

// Test zamknutej struny (extrémne rozladenie -350 ct na 6. strune E2)
const fExtrem = struny[0].frekvencia * Math.pow(2, -350 / 1200);
const rozpoznaneZamknute = jadro.rozpoznajStrunu(fExtrem, struny, {
  automaticky: false,
  zamknuteCislo: 6
});
assert.strictEqual(rozpoznaneZamknute.struna.cislo, 6, "Zamknutý režim musí ostať na 6. strune");
assert.ok(
  Math.abs(rozpoznaneZamknute.centy - -350) < 0.01,
  `Zamknuté meranie má byť -350 ct, vyšlo ${rozpoznaneZamknute.centy}`
);
assert.strictEqual(rozpoznaneZamknute.stav, "nizko");

// Test hysterézie (25 ct) pri kolísaní uprostred medzi A2 a D3
const stredAD = Math.sqrt(struny[1].frekvencia * struny[2].frekvencia); // presne medzi 5. a 4. strunou
const blizsieD = stredAD * Math.pow(2, 10 / 1200); // o 20 ct bližšie k D3 než k A2
const sHystereziou = jadro.rozpoznajStrunu(blizsieD, struny, {
  automaticky: true,
  predosleCislo: 5
});
assert.strictEqual(sHystereziou.struna.cislo, 5, "Hysterézia 25 ct musí udržať predošlú strunu A2");

// Test vyhladzovača (odmietne osamelý oktávový skok)
const vyhladzovac = jadro.vytvorVyhladzovac();
assert.strictEqual(vyhladzovac.pridaj(82.4, 0), null);
const ust1 = vyhladzovac.pridaj(82.5, 40);
assert.ok(ust1 !== null && Math.abs(ust1 - 82.45) < 0.5, "Po 2 zhodných vzorkách musí vyhladzovač vrátiť tón");
const poSkoku = vyhladzovac.pridaj(164.8, 80); // jednorazový oktávový skok
assert.ok(Math.abs(poSkoku - 82.45) < 0.5, "Jednorazový oktávový skok nesmie prepísať výsledok");

console.log(
  `Všetky testy prešli! (${pocetTestov} harmonických testov pri 48/44.1 kHz, max chyba: ${maxChybaCentov.toFixed(3)} ct)`
);
