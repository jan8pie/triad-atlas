// Triad Atlas: všetky slovenské texty stránky na jednom mieste.
//
// Ako to funguje:
//   vľavo je anglický text presne tak, ako je napísaný na stránke (podľa neho sa preklad hľadá),
//   vpravo je slovenský preklad. Ten môžeš ľubovoľne upravovať.
//
//   'English text': 'Slovenský text',
//
// - Časti v zložených zátvorkách, napr. {n} alebo {s}, sa dopĺňajú samy (číslo, názov struny...).
//   V preklade ich nechaj tak, môžeš ich len presunúť na iné miesto vo vete.
// - Ak na stránke zmeníš anglický text, zmeň ho rovnako aj tu vľavo. Inak sa preklad nenájde
//   a v slovenskej verzii zostane angličtina.
// - Nový text: pridaj sem nový riadok. Ak preklad chýba, zobrazí sa anglický text.
// - Ak je v texte apostrof ('), napíš pred neho spätnú lomku: \'
window.TRIAD_SK = {

  // ---- Horná lišta a menu (site.js) -------------------------------------------
  // skupiny v menu
  'Chords': 'Akordy',
  'Keys': 'Tóniny',
  'Sheet music': 'Notový zápis',
  // stránky a riadok pod nimi
  'Triads': 'Trojzvuky',
  'Every triad shape and inversion': 'Všetky tvary a obraty trojzvukov',
  'Major & minor': 'Dur a mol',
  'How the basic shapes are built': 'Ako sa stavajú základné tvary',
  'Seventh chords': 'Septakordy',
  '7, maj7, m7 and m7♭5 from the major shape': '7, maj7, m7 a m7♭5 z durového tvaru',
  'Sus chords': 'Sus akordy',
  'sus2 and sus4: no 3, an open sound': 'sus2 a sus4: bez 3, otvorený zvuk',
  '6 & add9 chords': 'Akordy 6 a add9',
  '6, m6, add9 and m(add9)': '6, m6, add9 a m(add9)',
  'Chords of a key': 'Akordy tóniny',
  'The seven chords of every key': 'Sedem akordov každej tóniny',
  'Progressions': 'Postupy',
  'I–IV–V and more, with a metronome': 'I–IV–V a ďalšie, s metronómom',
  'Key signatures': 'Predznamenanie',
  'The sharps or flats tell you the key': 'Krížiky alebo béčka prezradia tóninu',
  'From melody to chords': 'Od melódie k akordom',
  'A song with its key, chords and notes on the neck': 'Pieseň s tóninou, akordmi a tónmi na hmatníku',
  'Practice': 'Precvičovanie',
  'Key signature quiz': 'Kvíz: predznamenanie',
  'Name the key from the sharps or flats': 'Urči tóninu podľa krížikov a béčok',
  'Find the key of a song': 'Nájdi tóninu piesne',
  'Four questions, step by step': 'Štyri otázky, krok po kroku',
  'Pages': 'Stránky',
  'Copy link': 'Kopírovať odkaz',
  'Link copied': 'Odkaz skopírovaný',
  'Language': 'Jazyk',
  'Switch between light and dark colours': 'Prepnúť svetlé a tmavé farby',
  'Light / dark': 'Svetlá / tmavá',

  // ---- Spoločné pre viac stránok ----------------------------------------------
  'Root position': 'Základný tvar',
  '1st inversion': '1. obrat',
  '2nd inversion': '2. obrat',
  'Inversion': 'Obrat',
  'Strings, low to high': 'Struny, od hlbokých po vysoké',
  'String not played': 'Struna sa nehrá',
  'All': 'Všetky',
  'four sets': 'štyri skupiny',
  'Show': 'Zobraziť',
  'Hide': 'Skryť',
  'Root on string': 'Základný tón na strune',
  '{n}th string': '{n}. struna',
  'Root on the E string': 'Základný tón na strune E',
  'Root on the A string': 'Základný tón na strune A',
  'Root on the D string': 'Základný tón na strune D',
  'Built from the major shape': 'Postavené z durového tvaru',
  'Numbers in the dots': 'Čísla v bodkách',
  'Moves from the major shape': 'Pohyby z durového tvaru',
  'All degrees': 'Všetky stupne',
  'Changes only': 'Len zmeny',
  'root + new notes': 'základný tón + nové tóny',
  'line from old spot': 'čiara zo starého miesta',
  'just the shape': 'len tvar',
  'Starting shape': 'Východiskový tvar',
  'mute {s}': 'stlmiť {s}',
  '1: root': '1: základný tón',
  '3 and 5 from the major shape': '3 a 5 z durového tvaru',
  '♭3: minor third': '♭3: malá tercia',
  'Where the note was in the major shape': 'Kde bol tón v durovom tvare',
  'Play {name}, root on the {s} string: {deg}': 'Prehrať {name}, základný tón na strune {s}: {deg}',
  '{fret} of the {s} string ({note})': '{fret} na strune {s} ({note})',
  'Standard tuning (E A D G B e). The X next to each box marks the root fret. Clicking a box plays it with the root on fret {list}.':
    'Štandardné ladenie (E A D G B e). X vedľa každého diagramu označuje pražec základného tónu. Po kliknutí diagram zaznie so základným tónom na pražci {list}. Tóny sú písané medzinárodne: B je slovenské H a B♭ je slovenské B.',
  // popisy pre čítačky obrazovky
  'Display settings': 'Nastavenia zobrazenia',
  'Root string': 'Struna základného tónu',
  'Dot labels': 'Popisy bodiek',
  'Show moves': 'Zobraziť pohyby',
  'String set': 'Skupina strún',

  // ---- Klavír (piano.js a časť „Na klavíri“ na stránkach s akordmi) ----------
  'Piano': 'Klavír',
  'Piano keyboard': 'Klávesnica klavíra',
  'keys under the guitar': 'klávesy pod gitarou',
  'guitar only': 'len gitara',
  'On the piano': 'Na klavíri',
  'Hide piano': 'Skryť klavír',
  'Root on the piano': 'Základný tón na klavíri',
  'The same chords on a keyboard, built on one root. Every key is one semitone, like one fret on a string. Under each key: the note name and how many keys (semitones) it lies above the root. Click a keyboard to hear it.':
    'Tie isté akordy na klávesnici, postavené na jednom základnom tóne. Každý kláves je jeden poltón (semitone), ako jeden pražec na strune. Pod klávesom je názov tónu a o koľko klávesov (poltónov) leží nad základným tónom. Kliknutím na klávesnicu si akord vypočuješ.',
  'Play {chord} on the piano: {notes}': 'Zahrať {chord} na klavíri: {notes}',
  '{chord} on the piano: {notes}': '{chord} na klavíri: {notes}',
  // Trojzvuky
  'The selected shape, in its inversion colour': 'Vybraný tvar vo farbe svojho obratu',
  'Other notes of the scale': 'Ostatné tóny stupnice',
  'The selected shape from low to high: {notes}. From one note to the next: {steps} keys (semitones), the same as frets on one string.':
    'Vybraný tvar od najnižšieho tónu po najvyšší: {notes}. Od tónu k tónu: {steps} klávesov (poltónov), rovnako ako pražcov na jednej strune.',
  // Akordy tóniny a Postupy
  'The same chord at the same pitch as on the guitar. The keys reach from the lowest open string of the chosen strings to the highest fret, so moving up the neck is moving to the right on the keyboard. The quiet dots are the other notes of the key.':
    'Ten istý akord v rovnakej výške ako na gitare. Klávesy siahajú od najnižšej prázdnej struny vybraných strún po najvyšší pražec, takže pohyb hore po hmatníku je pohyb doprava po klávesnici. Tlmené bodky sú ostatné tóny tóniny.',
  'The same chord at the same pitch as on the guitar. The keys reach from the lowest open string of the chosen strings to the highest fret. Watch how few keys change from one chord to the next. The quiet dots are the other notes of the key.':
    'Ten istý akord v rovnakej výške ako na gitare. Klávesy siahajú od najnižšej prázdnej struny vybraných strún po najvyšší pražec. Všimni si, aké málo klávesov sa mení z akordu na akord. Tlmené bodky sú ostatné tóny tóniny.',

  // ---- Trojzvuky (index.html) -------------------------------------------------
  'Triad Atlas · guitar triads and chord shapes': 'Triad Atlas · gitarové trojzvuky a tvary akordov',
  'Interactive guitar fretboard: every major, minor, diminished and augmented triad shape and inversion, with the scale it comes from.':
    'Interaktívny gitarový hmatník: všetky tvary a obraty durových, molových, zmenšených a zväčšených trojzvukov spolu so stupnicou, z ktorej vychádzajú.',
  'Fretboard map': 'Mapa hmatníka',
  'Pick a chord, one or more sets of neighbouring strings and an inversion. The top fretboard shows the triad shapes. The bottom one shows the scale they come from, with the triad notes lifted out of it. Press Play to hear the selected shape.':
    'Vyber si akord, jednu alebo viac skupín susedných strún a obrat. Horný hmatník ukazuje tvary trojzvuku. Dolný ukazuje stupnicu, z ktorej vychádzajú, a tóny trojzvuku sú v nej zvýraznené. Tlačidlom Prehrať si vybraný tvar vypočuješ.',
  'Root note': 'Základný tón',
  'Chord type': 'Typ akordu',
  'Scale': 'Stupnica',
  '(bottom fretboard)': '(dolný hmatník)',
  '(pick one or more)': '(vyber jednu alebo viac skupín)',
  'Labels': 'Popisy',
  'Display': 'Zobrazenie',
  'View': 'Pohľad',
  'Play chord': 'Prehrať akord',
  'Play arpeggio': 'Prehrať rozklad',
  // typy akordov
  'Major': 'Dur',
  'Minor': 'Mol',
  'Diminished': 'Zmenšený',
  'Augmented': 'Zväčšený',
  // stupnice: krátky názov na tlačidle (scale:...) a názov v nadpise pod ním
  'scale:Major': 'Durová',
  'scale:Lydian': 'Lydická',
  'scale:Mixolydian': 'Mixolydická',
  'scale:Natural minor': 'Prirodzená molová',
  'scale:Dorian': 'Dórska',
  'scale:Harmonic minor': 'Harmonická molová',
  'scale:Locrian': 'Lokrická',
  'scale:Whole-half dim.': 'Zmenšená (celý–pol)',
  'scale:Whole tone': 'Celotónová',
  'scale:Lydian augmented': 'Lydická zväčšená',
  'major (Ionian)': 'durová (iónska)',
  'Lydian': 'lydická',
  'Mixolydian': 'mixolydická',
  'natural minor (Aeolian)': 'prirodzená molová (aiolská)',
  'Dorian': 'dórska',
  'harmonic minor': 'harmonická molová',
  'Locrian': 'lokrická',
  'whole-half diminished': 'zmenšená (celý tón – poltón)',
  'whole tone': 'celotónová',
  'Lydian augmented': 'lydická zväčšená',
  '{root} {name} scale': '{root} {name} stupnica',
  // tlačidlá v nastaveniach
  'Notes': 'Tóny',
  'Intervals': 'Intervaly',
  'Both': 'Oboje',
  'note + interval': 'tón + interval',
  'All shapes': 'Všetky tvary',
  'every inversion, chosen strings': 'všetky obraty, vybrané struny',
  'all shapes, chosen strings': 'všetky tvary, vybrané struny',
  'One shape': 'Jeden tvar',
  'step with ‹ ›': 'krokuj šípkami ‹ ›',
  'Wide': 'Široké',
  'spread frets': 'roztiahnuté pražce',
  'Compact': 'Kompaktné',
  'fits small screens': 'pre malé obrazovky',
  'Full screen': 'Celá obrazovka',
  'hides browser bars': 'skryje lišty prehliadača',
  'Exit full screen': 'Ukončiť celú obrazovku',
  'not available in this view': 'tu nie je dostupné',
  'bass {note}': 'bas {note}',
  // texty pri hmatníkoch
  'Selected shape: strings {set} ({notes}), frets {frets}.': 'Vybraný tvar: struny {set} ({notes}), pražce {frets}.',
  'No {inv} shape fits on these strings within the first {n} frets.': 'Na týchto strunách sa do prvých {n} pražcov nezmestí žiadny tvar ({inv}).',
  'Shape {i} of {n}': 'Tvar {i} z {n}',
  'No shapes': 'Žiadne tvary',
  'Scale notes: {notes}. The triad notes {tri} are lifted out in a lighter colour.': 'Tóny stupnice: {notes}. Tóny trojzvuku {tri} sú zvýraznené svetlejšou farbou.',
  // legendy
  'Red ring: chord root': 'Červený krúžok: základný tón akordu',
  'Outer ring: selected inversion': 'Vonkajší krúžok: vybraný obrat',
  'Split dot: note shared by two inversions': 'Delená bodka: tón spoločný pre dva obraty',
  'Scale note': 'Tón stupnice',
  'Triad note (root, 3rd, 5th)': 'Tón trojzvuku (základný tón, tercia, kvinta)',
  'Outer ring and line: the triad shapes shown on the top fretboard, in their inversion colour': 'Vonkajší krúžok a čiara: tvary trojzvuku z horného hmatníka vo farbe svojho obratu',
  'Standard tuning (E A D G B e). Every triad shape is close position: the three notes stack within one octave on neighbouring strings. The scale fretboard always shows all six strings. Augmented and diminished chords use the simplest note names.':
    'Štandardné ladenie (E A D G B e). Každý tvar trojzvuku je v úzkej polohe: tri tóny ležia v rozsahu jednej oktávy na susedných strunách. Hmatník so stupnicou vždy ukazuje všetkých šesť strún. Zväčšené a zmenšené akordy používajú najjednoduchšie názvy tónov. Tóny sú písané medzinárodne: B je slovenské H a B♭ je slovenské B.',
  // popisy pre čítačky obrazovky
  'Chord settings': 'Nastavenia akordu',
  'String sets': 'Skupiny strún',
  'Page width': 'Šírka stránky',
  'Fretboard view': 'Pohľad na hmatník',
  'Triad fretboard': 'Hmatník s trojzvukmi',
  'Scale fretboard': 'Hmatník so stupnicou',
  'Fretboard diagram': 'Diagram hmatníka',
  'Choose shape, from the nut upward': 'Výber tvaru, od nultého pražca nahor',
  'Previous shape, lower on the neck': 'Predchádzajúci tvar, nižšie na hmatníku',
  'Next shape, higher on the neck': 'Ďalší tvar, vyššie na hmatníku',
  '{chord} on the fretboard': '{chord} na hmatníku',
  ', selected: {inv}, frets {frets}': ', vybrané: {inv}, pražce {frets}',
  '{scale} on the fretboard, with the notes {tri} highlighted': '{scale} na hmatníku, zvýraznené sú tóny {tri}',

  // ---- Dur a mol (major-minor.html) ---------------------------------------------
  'Major and Minor Chords · Triad Atlas': 'Durové a molové akordy · Triad Atlas',
  'How major and minor guitar chords are built: the 1, 3 and 5, step by step, with the root on the E, A or D string.':
    'Ako sa stavajú durové a molové gitarové akordy: 1, 3 a 5, krok za krokom, so základným tónom na strune E, A alebo D.',
  'Where every chord starts': 'Kde sa začína každý akord',
  'Major and Minor Chords': 'Durové a molové akordy',
  'A major chord is three notes: the 1 (root), the 3 and the 5. A full guitar shape only repeats them across the strings. A minor chord differs in a single note: the 3 drops one fret and becomes ♭3. Each row below builds one shape step by step: find the roots, add the 5, add the 3, then lower the 3 for minor. X stands for any root note, because the shapes move up and down the neck. Click a box to hear it.':
    'Durový akord tvoria tri tóny: 1 (základný tón), 3 a 5. Plný gitarový tvar ich len opakuje na ďalších strunách. Molový akord sa líši jediným tónom: 3 klesne o jeden pražec a stane sa z nej ♭3. Každý riadok nižšie stavia jeden tvar krok za krokom: nájdi základné tóny, pridaj 5, pridaj 3 a nakoniec zníž 3 na mol. X znamená ľubovoľný základný tón, pretože tvary sa dajú posúvať po hmatníku hore aj dole. Kliknutím na diagram si ho vypočuješ.',
  '3 and 5': '3 a 5',
  'A note still to come, or where the 3 was': 'Tón, ktorý ešte len príde, alebo miesto, kde bola 3',
  'The recipe on one string': 'Recept na jednej strune',
  'Count frets up from the root along a single string: the 3 is four frets higher, the 5 is seven frets higher. For minor, the 3 sits one fret lower. Every shape on this site is these same distances folded across the strings.':
    'Počítaj pražce od základného tónu nahor po jednej strune: 3 je o štyri pražce vyššie, 5 o sedem pražcov vyššie. V mole je 3 o jeden pražec nižšie. Každý tvar na tejto stránke tvoria tie isté vzdialenosti, len poskladané cez viac strún.',
  'Building the shapes': 'Stavba tvarov',
  'The three shapes the other pages start from. Read each row from left to right.': 'Tri tvary, z ktorých vychádzajú ostatné stránky. Každý riadok čítaj zľava doprava.',
  'Step by step': 'Krok za krokom',
  'roots · 5 · 3 · minor': 'základné tóny · 5 · 3 · mol',
  'Chords only': 'Len akordy',
  'major and minor': 'dur a mol',
  'Step {n}': 'Krok {n}',
  'Roots': 'Základné tóny',
  'Find every root': 'Nájdi všetky základné tóny',
  'Add the 5: a power chord': 'Pridaj 5: power chord',
  'Add the 3: major': 'Pridaj 3: dur',
  '3 → ♭3 ({s}): minor': '3 → ♭3 ({s}): mol',
  'major: 4 frets, then 3': 'dur: 4 pražce, potom 3',
  'minor: 3 frets, then 4': 'mol: 3 pražce, potom 4',
  '{n} frets': '{n} pražce',
  'The E shape, a barre chord on all six strings. It has three roots (low E, D and high e strings), two 5s and a single 3, on the G string. That one note decides everything: lower it one fret, onto the barre, and the chord is minor.':
    'Tvar E, barré akord na všetkých šiestich strunách. Má tri základné tóny (hlboká struna E, struna D a vysoká struna e), dve 5 a jedinú 3 na strune G. Tento jeden tón rozhoduje o všetkom: zníž ho o jeden pražec, na barré, a akord je molový.',
  'The A shape. Two roots (A and G strings), two 5s, and the 3 on the B string. One fret lower gives minor. The low E string is not played.':
    'Tvar A. Dva základné tóny (struny A a G), dve 5 a 3 na strune B. O jeden pražec nižšie vznikne mol. Hlboká struna E sa nehrá.',
  'The D shape on the four high strings. Two roots (D and B strings), one 5, and the 3 on the high e string. One fret lower gives minor. The low E and A strings are not played.':
    'Tvar D na štyroch vysokých strunách. Dva základné tóny (struny D a B), jedna 5 a 3 na vysokej strune e. O jeden pražec nižšie vznikne mol. Hlboké struny E a A sa nehrajú.',
  'These are the E, A and D shapes of the CAGED system. The seventh, sus, 6 and add9 pages all start from them and move one or two notes.':
    'Sú to tvary E, A a D zo systému CAGED. Stránky o septakordoch, sus akordoch a akordoch 6 a add9 z nich vychádzajú a posúvajú jeden alebo dva tóny.',
  // popisy pre čítačky obrazovky
  'Steps shown': 'Zobrazené kroky',
  'Play the notes of a major chord one after another': 'Prehrať tóny durového akordu jeden po druhom',
  'Play the notes of a minor chord one after another': 'Prehrať tóny molového akordu jeden po druhom',
  'Play: {what}, root on the {s} string': 'Prehrať: {what}, základný tón na strune {s}',
  'the minor chord': 'molový akord',

  // ---- Septakordy (seventh-chords.html) -----------------------------------------
  'Seventh Chords · Triad Atlas': 'Septakordy · Triad Atlas',
  'How guitar seventh chords are built from one major chord shape, with the root on the E, A or D string.':
    'Ako sa gitarové septakordy stavajú z jedného durového tvaru, so základným tónom na strune E, A alebo D.',
  'Seventh Chords': 'Septakordy',
  'How seventh chords are built from one major chord shape. Start with the major shape, then move one or two notes down by a fret or two: the 3 becomes ♭3 (minor), one of the roots becomes ♭7 or 7, and the 5 becomes ♭5. X stands for any root note, because the shapes move up and down the neck. Click a chord box to hear it.':
    'Ako sa septakordy stavajú z jedného durového tvaru. Začni durovým tvarom a posuň jeden alebo dva tóny o pražec či dva nižšie: z 3 sa stane ♭3 (mol), z jedného zo základných tónov ♭7 alebo 7 a z 5 sa stane ♭5. X znamená ľubovoľný základný tón, pretože tvary sa dajú posúvať po hmatníku hore aj dole. Kliknutím na diagram akordu si ho vypočuješ.',
  '♭7 or 7: the seventh': '♭7 alebo 7: septima',
  '♭5: flat fifth': '♭5: zmenšená kvinta',
  'The E-shape barre chord: the barre sits on the root fret and the low and high E strings both play the root.':
    'Barré akord v tvare E: barré leží na pražci základného tónu a hlboká aj vysoká struna E hrajú základný tón.',
  'The A-shape barre chord: the low E string is not played, the barre covers the A to high e strings.':
    'Barré akord v tvare A: hlboká struna E sa nehrá, barré pokrýva struny od A po vysoké e.',
  'The D shape on the four high strings: the root on the D string, the second root on the B string. The low E and A strings are not played.':
    'Tvar D na štyroch vysokých strunách: základný tón na strune D, druhý základný tón na strune B. Hlboké struny E a A sa nehrajú.',

  // ---- Sus akordy (sus-chords.html) ---------------------------------------------
  'Sus Chords · Triad Atlas': 'Sus akordy · Triad Atlas',
  'Sus2 and sus4 guitar chords built from the major shape: full shapes and three-string triads in every inversion.':
    'Gitarové akordy sus2 a sus4 postavené z durového tvaru: plné tvary a trojzvuky na troch strunách vo všetkých obratoch.',
  'Suspended Chords': 'Sus akordy',
  'A sus chord has no 3. The 2 (sus2) or the 4 (sus4) takes its place, so the chord sounds neither major nor minor, open and waiting to move on. Start with a major shape and move the 3: two frets down gives the 2, one fret up gives the 4. X stands for any root note, because the shapes move up and down the neck. Click a chord box to hear it.':
    'Sus akord nemá 3. Na jej miesto príde 2 (sus2) alebo 4 (sus4), takže akord neznie durovo ani molovo, ale otvorene, akoby čakal na pokračovanie. Začni durovým tvarom a posuň 3: o dva pražce nižšie vznikne 2, o jeden pražec vyššie 4. X znamená ľubovoľný základný tón, pretože tvary sa dajú posúvať po hmatníku hore aj dole. Kliknutím na diagram akordu si ho vypočuješ.',
  '2 or 4: the note that replaces the 3': '2 alebo 4: tón, ktorý nahrádza 3',
  'Full chord shapes': 'Plné tvary akordov',
  'The barre shapes from the seventh chords page, with the root on the E, A or D string.': 'Barré tvary zo stránky o septakordoch, so základným tónom na strune E, A alebo D.',
  'Triads on three strings': 'Trojzvuky na troch strunách',
  'Three notes on neighbouring strings: the same string sets and inversions as on the Triad Atlas page. Each row starts with one major triad shape and moves only its 3, so the 2 or the 4 lands on the same string.':
    'Tri tóny na susedných strunách: rovnaké skupiny strún a obraty ako na stránke Trojzvuky. Každý riadok začína jedným tvarom durového trojzvuku a posúva len jeho 3, takže 2 alebo 4 vyjde na tú istú strunu.',
  'three rows': 'tri riadky',
  'bass 1': 'bas 1',
  'bass 3 → 2 / 4': 'bas 3 → 2 / 4',
  'bass 5': 'bas 5',
  'Root position · 1 in the bass': 'Základný tvar · 1 v base',
  '1st inversion · 3, 2 or 4 in the bass': '1. obrat · 3, 2 alebo 4 v base',
  '2nd inversion · 5 in the bass': '2. obrat · 5 v base',
  'Strings {set}': 'Struny {set}',
  'The {notes} strings.': 'Struny {notes}.',
  'Play {name}, {inv} on strings {set}: {deg}': 'Prehrať {name}, {inv} na strunách {set}: {deg}',
  'sus4 is easy: the 3 on the G string moves up one fret. For sus2 the 3 cannot drop two frets, it would land behind the barre. Instead the root on the D string moves up two frets to become the 2, and the G string moves up to the 5. It is a wide stretch, easier higher up the neck.':
    'sus4 je ľahký: 3 na strune G sa posunie o jeden pražec vyššie. Pri sus2 nemôže 3 klesnúť o dva pražce, ocitla by sa za barré. Namiesto toho sa základný tón na strune D posunie o dva pražce vyššie a stane sa z neho 2 a tón na strune G sa posunie vyššie na 5. Prsty treba poriadne roztiahnuť, vo vyšších polohách na hmatníku to ide ľahšie.',
  'The 3 sits on the B string. Let it drop two frets onto the barre for sus2, or move it up one fret for sus4.':
    '3 je na strune B. Pre sus2 ju nechaj klesnúť o dva pražce na barré, pre sus4 ju posuň o jeden pražec vyššie.',
  'The 3 sits on the high e string. Two frets down gives sus2, one fret up gives sus4. The low E and A strings are not played.':
    '3 je na vysokej strune e. O dva pražce nižšie vznikne sus2, o jeden pražec vyššie sus4. Hlboké struny E a A sa nehrajú.',
  'Standard tuning (E A D G B e). The X next to each box marks the fret of the root. Clicking a full shape plays it with the root on fret {list}. Clicking a triad plays it with {note} as the root.':
    'Štandardné ladenie (E A D G B e). X vedľa každého diagramu označuje pražec základného tónu. Po kliknutí plný tvar zaznie so základným tónom na pražci {list}. Trojzvuk po kliknutí zaznie so základným tónom {note}. Tóny sú písané medzinárodne: B je slovenské H a B♭ je slovenské B.',
  'Good to know: a sus2 chord has the same three notes as the sus4 chord a fifth higher, for example Csus2 (C D G) and Gsus4 (G C D).':
    'Dobré vedieť: akord sus2 má rovnaké tri tóny ako akord sus4 o kvintu vyššie, napríklad Csus2 (C D G) a Gsus4 (G C D).',

  // ---- Akordy 6 a add9 (added-chords.html) --------------------------------------
  '6 and add9 Chords · Triad Atlas': 'Akordy 6 a add9 · Triad Atlas',
  'How guitar 6, minor 6 and add9 chords are built from one major chord shape, with the root on the E, A or D string.':
    'Ako sa gitarové akordy 6, m6 a add9 stavajú z jedného durového tvaru, so základným tónom na strune E, A alebo D.',
  '6 and add9 Chords': 'Akordy 6 a add9',
  'These chords keep the whole major or minor chord and add one more note: the 6, or the 9 (the 2, one octave higher). Start with the major shape and move one note: a spare root or 5 slides to the new note, so the 3 stays and the chord keeps its major or minor colour. That is the difference from a sus chord, where the 3 itself moves away. X stands for any root note, because the shapes move up and down the neck. Click a chord box to hear it.':
    'Tieto akordy si nechávajú celý durový alebo molový akord a pridávajú jeden tón navyše: 6 alebo 9 (to je 2 o oktávu vyššie). Začni durovým tvarom a posuň jeden tón: zdvojený základný tón alebo 5 sa presunie na nový tón, takže 3 zostáva a akord si zachová durovú alebo molovú farbu. V tom je rozdiel oproti sus akordu, kde odchádza samotná 3. X znamená ľubovoľný základný tón, pretože tvary sa dajú posúvať po hmatníku hore aj dole. Kliknutím na diagram akordu si ho vypočuješ.',
  '6: the added sixth': '6: pridaná sexta',
  '9: the added ninth (same note as the 2)': '9: pridaná nona (rovnaký tón ako 2)',
  'The E-shape barre chord. For the 6, the root on the D string walks down three frets: one fret down is the 7 of a maj7 chord, two frets the ♭7 of a 7 chord, three frets the 6. The A and high e strings rest. For add9, the root on the high e string moves up two frets to the 9 and the A string rests.':
    'Barré akord v tvare E. Pri 6 základný tón na strune D zostupuje o tri pražce: o jeden pražec nižšie je 7 z akordu maj7, o dva pražce ♭7 z akordu 7, o tri pražce 6. Struna A a vysoká struna e sa nehrajú. Pri add9 sa základný tón na vysokej strune e posunie o dva pražce vyššie na 9 a struna A sa nehrá.',
  'The A-shape barre chord. For the 6, the 5 on the high e string moves up two frets. For add9, the root on the G string moves up two frets to the 9: a wide stretch, easier higher up the neck. In the minor 6 the hand cannot reach the high 6, so the root on the G string drops three frets instead (as on the E string) and the D string rests.':
    'Barré akord v tvare A. Pri 6 sa 5 na vysokej strune e posunie o dva pražce vyššie. Pri add9 sa základný tón na strune G posunie o dva pražce vyššie na 9: prsty treba poriadne roztiahnuť, vo vyšších polohách na hmatníku to ide ľahšie. Pri m6 ruka na vysokú 6 nedočiahne, preto namiesto toho základný tón na strune G klesne o tri pražce (ako pri strune E) a struna D sa nehrá.',
  'The F shape on the four high strings: the top of the E-shape barre chord, so the root on the D string is its highest fret. For the 6, the 5 on the B string moves up two frets. For add9, the root on the high e string moves up two frets. These are the easiest shapes on the page.':
    'Tvar F na štyroch vysokých strunách: vrchná časť barré akordu v tvare E, takže základný tón na strune D je na jeho najvyššom pražci. Pri 6 sa 5 na strune B posunie o dva pražce vyššie. Pri add9 sa základný tón na vysokej strune e posunie o dva pražce vyššie. Sú to najľahšie tvary na tejto stránke.',
  'Good to know: X6 has the same four notes as the minor seventh chord three frets lower, for example C6 (C E G A) and Am7 (A C E G).':
    'Dobré vedieť: X6 má rovnaké štyri tóny ako molový septakord o tri pražce nižšie, napríklad C6 (C E G A) a Am7 (A C E G).',

  // ---- Akordy tóniny: harmonizovaná stupnica (harmonized-scale.html) -----------
  'Chords of a Key · Triad Atlas': 'Akordy tóniny · Triad Atlas',
  'The harmonized scale on guitar: the seven triads of a major or minor key on three strings, walking up the neck.':
    'Harmonizovaná stupnica na gitare: sedem trojzvukov durovej alebo molovej tóniny na troch strunách, postupne hore po hmatníku.',
  'Harmonized scale': 'Harmonizovaná stupnica',
  'Chords of a Key': 'Akordy tóniny',
  'Take a scale and build a triad on each of its seven notes, using only the notes of that scale: every other note, so 1 · 3 · 5, then 2 · 4 · 6, and so on. These seven chords belong to the key. There are two ways to play them on three neighbouring strings. Up the neck: one shape after another, each finger walks up the scale along its own string. In one place: the chords stay around one spot and change inversion, the way they are mostly used in songs. Press Play to practise them with a metronome.':
    'Zober stupnicu a na každom z jej siedmich tónov postav trojzvuk len z tónov tej stupnice: vždy každý druhý tón, teda 1 · 3 · 5, potom 2 · 4 · 6 a tak ďalej. Týchto sedem akordov patrí do tóniny. Na troch susedných strunách sa dajú hrať dvoma spôsobmi. Hore po hmatníku: jeden tvar za druhým, každý prst kráča po stupnici po svojej strune. Na jednom mieste: akordy ostávajú okolo jedného miesta a menia obrat, tak ako sa najčastejšie hrajú v piesňach. Tlačidlom Prehrať si ich precvičíš s metronómom.',
  'Way of playing': 'Spôsob hrania',
  'Up the neck': 'Hore po hmatníku',
  'one inversion': 'jeden obrat',
  'In one place': 'Na jednom mieste',
  'nearest inversions': 'najbližšie obraty',
  'Inversion of the first chord': 'Obrat prvého akordu',
  '(frets of the first chord)': '(pražce prvého akordu)',
  'Choose chord': 'Výber akordu',
  'Notes of the other chords (click one to jump to its chord). While playing, the next chord pulses just before the move':
    'Tóny ostatných akordov (klikni na niektorý a skočíš na jeho akord). Pri prehrávaní nasledujúci akord tesne pred presunom pulzuje',
  'Standard tuning (E A D G B e). Each chord box shows the chord in the inversion nearest to the first chord, with the fret number on the left.':
    'Štandardné ladenie (E A D G B e). Každý diagram ukazuje akord v obrate, ktorý je najbližšie k prvému akordu, číslo pražca je vľavo.',
  'Standard tuning (E A D G B e). Each chord box shows the lowest place of that chord on the chosen strings, with the fret number on the left.':
    'Štandardné ladenie (E A D G B e). Každý diagram ukazuje najnižšie miesto daného akordu na vybraných strunách, číslo pražca je vľavo.',
  'Capital numerals (I, IV, V) are major chords, small ones (ii, iii, vi) are minor and ° means diminished.':
    'Veľké rímske číslice (I, IV, V) sú durové akordy, malé (ii, iii, vi) molové a ° znamená zmenšený. Tóny sú písané medzinárodne: B je slovenské H a B♭ je slovenské B.',
  'Play goes round the seven chords, I to VII and back to I.': 'Prehrávanie ide dookola cez sedem akordov, od I po VII a späť na I.',
  'Play walks up the neck and back down.': 'Prehrávanie ide hore po hmatníku a späť dole.',
  'Key': 'Tónina',
  'Key settings': 'Nastavenia tóniny',
  'Fretboard': 'Hmatník',
  'key:major': 'dur',
  'key:minor': 'mol',
  'In the chord': 'V akorde',
  'In the key': 'V tónine',
  '1 to 7': '1 až 7',
  'bass 1': 'bas 1',
  'bass 3': 'bas 3',
  'bass 5': 'bas 5',
  'Play up the neck': 'Prehrať hore po hmatníku',
  'Stop': 'Zastaviť',
  'Choose chord, from the nut upward': 'Výber akordu, od nultého pražca nahor',
  'Previous chord, lower on the neck': 'Predchádzajúci akord, nižšie na hmatníku',
  'Next chord, higher on the neck': 'Ďalší akord, vyššie na hmatníku',
  'Chord {i} of {n}': 'Akord {i} z {n}',
  'Notes {notes}: steps {steps} of the {key} scale.': 'Tóny {notes}: stupne {steps} stupnice {key}.',
  'Strings {set} ({strings}), frets {frets}.': 'Struny {set} ({strings}), pražce {frets}.',
  'This chord does not fit on these strings within the first {n} frets.': 'Tento akord sa na týchto strunách do prvých {n} pražcov nezmestí.',
  'The chords of {key} on strings {set}, selected: {chord}': 'Akordy tóniny {key} na strunách {set}, vybraný: {chord}',
  ', frets {frets}': ', pražce {frets}',
  'The seven chords of {key}': 'Sedem akordov tóniny {key}',
  'The order is the same in every major key: major, minor, minor, major, major, minor, diminished.':
    'Poradie je v každej durovej tónine rovnaké: dur, mol, mol, dur, dur, mol, zmenšený.',
  'The order is the same in every minor key: minor, diminished, major, minor, minor, major, major.':
    'Poradie je v každej molovej tónine rovnaké: mol, zmenšený, dur, mol, mol, dur, dur.',
  'Show and play {numeral}, {chord}: {notes}': 'Zobraziť a prehrať {numeral}, {chord}: {notes}',
  '1: root of the chord': '1: základný tón akordu',
  '3 and 5 of a major chord': '3 a 5 durového akordu',
  '♭5: diminished fifth': '♭5: zmenšená kvinta',
  'Other scale notes on these strings (click one to jump to its chord)': 'Ostatné tóny stupnice na týchto strunách (klikni na niektorý a skočíš na jeho akord)',
  'Standard tuning (E A D G B e). Each chord box shows the lowest place of that chord on the chosen strings, with the fret number on the left. Capital numerals (I, IV, V) are major chords, small ones (ii, iii, vi) are minor and ° means diminished.':
    'Štandardné ladenie (E A D G B e). Každý diagram ukazuje najnižšie miesto daného akordu na vybraných strunách, číslo pražca je vľavo. Veľké rímske číslice (I, IV, V) sú durové akordy, malé (ii, iii, vi) molové a ° znamená zmenšený. Tóny sú písané medzinárodne: B je slovenské H a B♭ je slovenské B.',
  'In a minor key the 3rd, 6th and 7th notes are one fret lower than in the major key, so their numerals carry a ♭.':
    'V molovej tónine sú 3., 6. a 7. tón o pražec nižšie než v durovej, preto majú ich číslice ♭.',

  // ---- Akordové postupy (progressions.html) -----------------------------------
  'Chord Progressions · Triad Atlas': 'Akordové postupy · Triad Atlas',
  'Chord progressions on guitar with triads: I–IV–V, ii–V–I and more in any key, with the nearest shapes on three strings and a metronome.':
    'Akordové postupy na gitare s trojzvukmi: I–IV–V, ii–V–I a ďalšie v ľubovoľnej tónine, najbližšie tvary na troch strunách a metronóm.',
  'Playing in a key': 'Hra v tónine',
  'Chord Progressions': 'Akordové postupy',
  'A chord progression is a short row of chords from one key, played round and round. Here every chord stays on the same three strings and takes the shape nearest to the one before, so your hand hardly moves. Watch the dots: some notes stay where they are, the others slide a fret or two. Press Play and follow along with the metronome.':
    'Akordový postup je krátky rad akordov z jednej tóniny, ktorý sa hrá stále dookola. Tu každý akord ostáva na tých istých troch strunách a berie tvar najbližší k predchádzajúcemu, takže ruka sa takmer nehýbe. Sleduj bodky: niektoré tóny ostávajú na mieste, ostatné sa posunú o pražec či dva. Stlač Prehrať a hraj spolu s metronómom.',
  'Progression settings': 'Nastavenia postupu',
  'Progression': 'Postup',
  '12-bar blues': '12-taktové blues',
  'Or your own, with the numbers 1 to 7:': 'Alebo vlastný, číslami 1 až 7:',
  'Your own progression, numbers 1 to 7': 'Vlastný postup, čísla 1 až 7',
  'Place on the neck': 'Miesto na hmatníku',
  'Place of the first chord on the neck': 'Miesto prvého akordu na hmatníku',
  'Lower on the neck': 'Nižšie na hmatníku',
  'Higher on the neck': 'Vyššie na hmatníku',
  'Place {i} of {n}': 'Miesto {i} z {n}',
  'Choose a chord of the progression': 'Výber akordu z postupu',
  'Previous chord': 'Predchádzajúci akord',
  'Next chord': 'Ďalší akord',
  'Play': 'Prehrať',
  '▶ Play': '▶ Prehrať',
  'Tempo and metronome': 'Tempo a metronóm',
  'Tempo': 'Tempo',
  '{n} BPM': '{n} BPM',
  'Beats per chord': 'Dôb na akord',
  'Metronome': 'Metronóm',
  'On': 'Zap.',
  'Off': 'Vyp.',
  'stays': 'ostáva',
  '{inv}: notes {notes}.': '{inv}: tóny {notes}.',
  'Pulsing while it plays: the next chord': 'Pulzuje pri prehrávaní: nasledujúci akord',
  'Notes of the other chords of the progression': 'Tóny ostatných akordov postupu',
  'The progression {prog} in {key} on strings {set}, selected: {chord}': 'Postup {prog} v tónine {key} na strunách {set}, vybraný: {chord}',
  '{prog} in {key}': '{prog} v tónine {key}',
  'Click a chord to see and hear it. The dots in each box slide in from the chord before it.':
    'Klikni na akord, zobrazí sa a zaznie. Bodky v každom diagrame sa prikĺžu z akordu pred ním.',
  'Standard tuning (E A D G B e). The first chord sets the place on the neck. Every next chord takes the shape that needs the least finger movement, which is why the chords come in different inversions. ↑2 means the note moves two frets higher (towards the body of the guitar), ↓1 one fret lower. Capital numerals (I, IV, V) are major chords, small ones (ii, iii, vi) are minor and ° means diminished.':
    'Štandardné ladenie (E A D G B e). Prvý akord určuje miesto na hmatníku. Každý ďalší akord berie tvar, pri ktorom sa prsty hýbu najmenej, preto sú akordy v rôznych obratoch. ↑2 znamená, že tón ide o dva pražce vyššie (smerom k telu gitary), ↓1 o pražec nižšie. Veľké rímske číslice (I, IV, V) sú durové akordy, malé (ii, iii, vi) molové a ° znamená zmenšený.',

  // ---- Spoločné pre stránky o notovom zápise (key-signatures.html, melody-to-chords.html, notation.js) ----
  // Pri prvom výskyte je v zátvorke aj anglický termín, aby sa dal spárovať s anglickými zdrojmi.
  'Sheet music: only what you need': 'Notový zápis: len to, čo potrebuješ',
  'Right.': 'Správne.',
  'Not quite.': 'Nie celkom.',
  // počet znamienok: 1 krížik, 2 krížiky, 5 krížikov (číslo za dvojbodkou je tvar slova)
  'sharps:1': '{n} krížik',
  'sharps:2': '{n} krížiky',
  'sharps:5': '{n} krížikov',
  'flats:1': '{n} béčko',
  'flats:2': '{n} béčka',
  'flats:5': '{n} béčok',
  'No sharps or flats': 'Bez krížikov a béčok',
  'major': 'durový',
  'minor': 'molový',
  'diminished': 'zmenšený',
  'often in minor': 'častý v mole',
  'Home note': 'Tónika (domovský tón)',
  'Other notes of the scale': 'Ostatné tóny stupnice',
  'Chords of the key': 'Akordy tóniny',
  'The {key} scale on the neck': 'Stupnica {key} na hmatníku',

  // ---- Predznamenanie (key-signatures.html) -------------------------------------
  'Key Signatures · Triad Atlas': 'Predznamenanie · Triad Atlas',
  'How to read a key signature: the sharps or flats at the start of the staff tell you the key of a song, the scale to play and which of its chords are major or minor.':
    'Ako čítať predznamenanie: krížiky alebo béčka na začiatku notovej osnovy prezradia tóninu piesne, stupnicu, ktorú nad ňou hrať, a ktoré z jej akordov sú durové a ktoré molové.',
  'Key Signatures': 'Predznamenanie',
  'The sharps (♯) or flats (♭) right after the clef, at the start of every line of music, are the key signature. They tell you which notes are raised or lowered all the way through, and so they tell you the key of the song: the scale to play over it and which of its chords are major and which minor. You do not need to read every note for this. Count the signs, look at the last note, and you know where you are.':
    'Krížiky (♯, anglicky sharps) alebo béčka (♭, flats) hneď za kľúčom na začiatku každého riadku nôt sú predznamenanie (key signature). Hovoria, ktoré tóny sú v celej piesni zvýšené alebo znížené, a tým prezrádzajú tóninu (key) piesne: akú stupnicu (scale) nad ňou hrať a ktoré z jej akordov sú durové a ktoré molové. Nemusíš na to čítať každú notu. Spočítaj znamienka, pozri sa na poslednú notu a vieš, kde si.',
  // Kam sa pozerať
  'Where to look': 'Kam sa pozerať',
  'Every line of music starts the same way.': 'Každý riadok nôt sa začína rovnako.',
  'A line of music: staff, treble clef, key signature, time signature, bar lines and notes':
    'Riadok nôt: notová osnova, husľový kľúč, predznamenanie, taktové označenie, taktové čiary a noty',
  'term:Treble clef': 'Husľový kľúč',
  'its curl wraps around the G line': 'slučka sa ovíja okolo linky G',
  'term:Key signature': 'Predznamenanie',
  'for the whole song. Here {signs} → {major} or {minor}': 'platí pre celú pieseň. Tu {signs} → {major} alebo {minor}',
  'term:Time signature': 'Taktové označenie',
  'only at the start; the top number = beats in a bar': 'len na začiatku; horné číslo = počet dôb (beats) v takte',
  'term:Last note': 'Posledná nota',
  'usually the home note: {note} → {key}': 'zvyčajne tónika: {note} → {key}',
  'term:Staff': 'Notová osnova',
  'five lines; higher up = higher sound': 'päť liniek; čím vyššie, tým vyššie znie',
  'term:Notes': 'Noty',
  'quarter 1 beat · half 2 · whole 4': 'štvrťová 1 doba · polová 2 · celá 4',
  'term:Bar line': 'Taktová čiara',
  'splits the bars (measures); a double line = the end': 'delí takty (bars); dvojitá čiara = koniec',
  // Všetky predznamenania
  'Every key signature': 'Všetky predznamenania',
  'Pick what you see after the clef. You get the two keys that share it, their scale on the staff and on the neck, and the seven chords a song in that key is made of.':
    'Vyber, čo vidíš za kľúčom. Dostaneš dve tóniny, ktoré toto predznamenanie majú, ich stupnicu v notách aj na hmatníku a sedem akordov, z ktorých sa pieseň v tejto tónine skladá.',
  'Key signature settings': 'Nastavenia predznamenania',
  'Key signature': 'Predznamenanie',
  '(flats on the left, sharps on the right)': '(béčka vľavo, krížiky vpravo)',
  '(flats at the top, sharps at the bottom, none in the middle)': '(béčka hore, krížiky dole, bez znamienok v strede)',
  '(count the sharps or flats)': '(spočítaj krížiky alebo béčka)',
  '(the circle of fifths: major outside, minor inside)': '(kvintový kruh: dur zvonka, mol vnútri)',
  'Circle of fifths': 'Kvintový kruh',
  'Each step clockwise adds a sharp, each step back adds a flat. Major keys are outside; the minor key with the same key signature sits right inside it. At the bottom two key signatures meet and sound the same (5♯ = 7♭ and so on).': 'Kvintový kruh (circle of fifths): každý krok v smere hodinových ručičiek pridá krížik, každý krok späť pridá béčko. Durové tóniny sú zvonka, molová s rovnakým predznamenaním je hneď pod ňou vo vnútri. Dole sa dve predznamenania stretnú a znejú rovnako (5♯ = 7♭ a podobne).',
  'The song ends on': 'Pieseň končí na tóne',
  '(home note)': '(tónika, domovský tón)',
  'Labels on the neck': 'Popisy na hmatníku',
  'Steps': 'Stupne',
  '▶ Play the scale': '▶ Prehrať stupnicu',
  'No sharps or flats: the song uses only the natural notes C D E F G A B.':
    'Žiadne krížiky ani béčka: pieseň používa len základné tóny C D E F G A B (po slovensky c d e f g a h).',
  '{count}: {list}. Every {letters} in the song is played that way, on every line and in every octave, unless a sign right in front of a note says otherwise.':
    '{count}: {list}. Každé {letters} v piesni sa hrá takto, na každom riadku a v každej oktáve, pokiaľ znamienko priamo pred notou nehovorí inak.',
  'The same key signature also fits {other}: same notes, same chords, a different home.':
    'To isté predznamenanie má aj {other}: rovnaké tóny, rovnaké akordy, len iná tónika (domovský tón).',
  'The {key} scale on the staff': 'Stupnica {key} v notovej osnove',
  'The chords of {key}': 'Akordy tóniny {key}',
  'Each chord takes every other note of the scale: 1 · 3 · 5, then 2 · 4 · 6, and so on. Tap a chord to hear it and see its notes on the neck.':
    'Každý akord berie každý druhý tón stupnice: 1 · 3 · 5, potom 2 · 4 · 6 a tak ďalej. Ťukni na akord, zaznie a jeho tóny sa ukážu na hmatníku.',
  'Major: {maj}. Minor: {min}. Diminished: {dim} (rare in simple songs).': 'Durové: {maj}. Molové: {min}. Zmenšený: {dim} (v jednoduchých piesňach zriedka).',
  'Minor songs often turn the v chord into a major V ({chord}) by raising the 7th note: {note}.':
    'Molové piesne často menia akord v na durový V ({chord}) tak, že zvýšia 7. tón stupnice: {note}.',
  'The {key} scale on the neck, with the notes of {chord}': 'Stupnica {key} na hmatníku s tónmi akordu {chord}',
  'The home note, or the root of the chosen chord': 'Tónika (domovský tón) alebo základný tón vybraného akordu',
  '3 and 5 of the chosen chord': '3 a 5 vybraného akordu',
  'On the neck': 'Na hmatníku',
  'The shape starts on the string': 'Tvar začína na strune',
  'Every note': 'Všetky tóny',
  'all strings': 'všetky struny',
  'one octave': 'jedna oktáva',
  'All shapes': 'Všetky tvary',
  'each in its colour': 'každý inou farbou',
  'string {n}': '{n}. struna',
  'One octave from {note} on the {string} string': 'Oktáva od {note} na strune {string}',
  'The root of the chosen chord': 'Základný tón vybraného akordu',
  'The home note': 'Tónika (domovský tón)',
  'Outside the shape': 'Mimo tvaru',
  'Not in a whole shape': 'Nepatrí do celého tvaru',
  'Positions': 'Polohy',
  '1 to 5': '1 až 5',
  'Position': 'Poloha (position)',
  'frets {list}': 'pražce {list}',
  'The whole scale in position {n}': 'Celá stupnica v polohe {n}',
  'Other notes (an incomplete scale)': 'Ostatné tóny (neúplná stupnica)',
  'Position {n}: frets {list}, around the {chord} chord in the {shape} shape': 'Poloha {n}: pražce {list}, okolo akordu {chord} v {shape}-tvare',
  'These chords on three strings: Chords of a key →': 'Tieto akordy na troch strunách: Akordy tóniny →',
  'Play them in a progression →': 'Zahraj si ich v postupe →',
  // Dva triky
  'Read it in two seconds': 'Prečítaj ho za dve sekundy',
  'There is no need to learn fifteen key signatures by heart. Two rules and one exception are enough.':
    'Netreba sa učiť naspamäť pätnásť predznamenaní. Stačia dve pravidlá a jedna výnimka.',
  'Sharps: one fret above the last sharp': 'Krížiky: o pražec nad posledným krížikom',
  'The last sharp (red) is G♯. One fret higher is A, so the key is A major. The last sharp is always the 7th note of the major key.':
    'Posledný krížik (červený) je G♯ (gis). O jeden pražec (poltón) vyššie je A, takže tónina je A dur. Posledný krížik je vždy 7. tón durovej tóniny.',
  'Flats: the second-to-last flat': 'Béčka: predposledné béčko',
  'Of B♭ E♭ A♭, the second-to-last is E♭ (red), so the key is E♭ major. Only one flat? That is F major, the one to learn by heart.':
    'Z B♭ E♭ A♭ (b, es, as) je predposledné E♭ (es, červené), takže tónina je E♭ dur (Es dur). Len jedno béčko? To je F dur, jediné, ktoré sa treba naučiť naspamäť.',
  'Minor: three frets lower': 'Mol: o tri pražce nižšie',
  'The minor key with the same signature starts three frets (a minor third) below the major key: G, F♯, F, E. So one sharp is G major or E minor. It is also the 6th note of the major scale.':
    'Molová tónina s rovnakým predznamenaním začína o tri pražce (malú terciu) nižšie než durová: G, F♯, F, E. Jeden krížik je teda G dur alebo E mol. Je to zároveň 6. tón durovej stupnice.',
  'Three sharps: F♯ C♯ G♯': 'Tri krížiky: F♯ C♯ G♯ (fis, cis, gis)',
  'Three flats: B♭ E♭ A♭': 'Tri béčka: B♭ E♭ A♭ (b, es, as)',
  'G major': 'G dur',
  'E minor': 'E mol',
  'One sharp: G major or E minor': 'Jeden krížik: G dur alebo E mol',
  'The signs always come in the same order. Sharps: {sharps}. Flats are the same row backwards: {flats}. So three sharps are always F♯ C♯ G♯, and three flats B♭ E♭ A♭.':
    'Znamienka prichádzajú vždy v rovnakom poradí. Krížiky: {sharps} (po slovensky fis, cis, gis, dis, ais, eis, his). Béčka sú ten istý rad odzadu: {flats} (b, es, as, des, ges, ces, fes). Tri krížiky sú teda vždy F♯ C♯ G♯ a tri béčka B♭ E♭ A♭.',
  // Dur alebo mol
  'Major or minor? Look at the last note': 'Dur alebo mol? Pozri sa na poslednú notu',
  'Every key signature fits two keys: a major key and its relative minor, like G major and E minor. They share all seven notes and all seven chords, so you already know which chords are major and which minor. What differs is home: the note and the chord the song keeps coming back to, and almost always ends on.':
    'Každé predznamenanie patrí dvom tóninám: durovej a jej paralelnej molovej, napríklad G dur a E mol. Majú spoločných všetkých sedem tónov aj všetkých sedem akordov, takže už vieš, ktoré akordy sú durové a ktoré molové. Líšia sa domovom, teda tónikou: tónom a akordom, ku ktorým sa pieseň stále vracia a na ktorých takmer vždy končí.',
  'One sharp, ends on {note}: {key}.': 'Jeden krížik, končí na {note}: {key}.',
  'To name the last note: from the bottom up, the lines are E G B D F and the spaces between them F A C E. Notes below or above the five lines get short extra lines of their own (ledger lines). Tap a note to hear it.':
    'Ako pomenovať poslednú notu: linky odspodu sú E G B D F, medzery medzi nimi F A C E (B je slovenské H). Noty pod piatimi linkami alebo nad nimi dostanú vlastné krátke pomocné linky (ledger lines). Ťukni na notu a zaznie.',
  'Lines: E G B D F': 'Linky: E G B D F',
  'Spaces: F A C E': 'Medzery: F A C E',
  'A clue for minor: in a minor song the 7th note of the scale is often raised by a sign right in front of it, for example D♯ in E minor, G♯ in A minor or C♯ in D minor. That sign then also makes the V chord major: B instead of Bm in E minor.':
    'Stopa k molu: v molovej piesni býva 7. tón stupnice často zvýšený znamienkom priamo pred notou (náhodná posuvka, anglicky accidental), napríklad D♯ (dis) v E mol, G♯ (gis) v A mol alebo C♯ (cis) v D mol. To isté znamienko urobí durovým aj akord V: v E mol hráš B namiesto Bm (po slovensky H namiesto Hm).',
  'G major and E minor are called relative keys: they share one key signature.':
    'G dur a E mol sú paralelné tóniny (anglicky relative keys): majú spoločné predznamenanie. Pozor, anglické parallel keys znamená niečo iné: G dur a G mol, po slovensky rovnomenné tóniny.',
  'Try it on a whole song: From melody to chords →': 'Vyskúšaj to na celej piesni: Od melódie k akordom →',
  // Precvičovanie
  'Practise': 'Precvičovanie',
  'Mixed questions, one at a time. Answer first, then read why. A question you miss comes back a few questions later.':
    'Premiešané otázky, vždy jedna. Najprv odpovedz, potom si prečítaj prečo. Otázka, ktorá nevyjde, sa o pár otázok vráti.',
  'Practice settings': 'Nastavenia precvičovania',
  'Key signatures in the questions': 'Predznamenania v otázkach',
  'Up to {n} ♯ or ♭': 'Do {n} ♯ alebo ♭',
  'the common ones': 'tie bežné',
  'up to 7 ♯ or ♭': 'do 7 ♯ alebo ♭',
  'Next question →': 'Ďalšia otázka →',
  '{right} of {n} right': 'Správne {right} z {n}',
  'Which major key has this key signature?': 'Ktorá durová tónina má toto predznamenanie?',
  'And which minor key has the same key signature?': 'A ktorá molová tónina má rovnaké predznamenanie?',
  'A song ends like this. Which key is it in?': 'Pieseň končí takto. V akej je tónine?',
  'How many sharps or flats does {key} have?': 'Koľko krížikov alebo béčok má {key}?',
  'No sharps and no flats: C major (or A minor).': 'Žiadne krížiky ani béčka: C dur (alebo A mol).',
  'One flat (B♭) is F major. This one you learn by heart.': 'Jedno béčko (B♭, po slovensky b) je F dur. Toto sa naučíš naspamäť.',
  'The last sharp is {last}. One fret higher is {home}, so the key is {key}.': 'Posledný krížik je {last}. O pražec vyššie je {home}, takže tónina je {key}.',
  'The second-to-last flat is {flat}, so the key is {key}.': 'Predposledné béčko je {flat}, takže tónina je {key}.',
  '{count} is {major}. Three frets lower is {home}: {minor}.': 'Predznamenanie ({countLc}) má {major}. O tri pražce nižšie je {home}: {minor}.',
  'It ends on {note}, the home note of {key}. {count} fits {a} or {b}: the last note decides.':
    'Končí na {note}, tónike (domovskom tóne) tóniny {key}. Predznamenanie ({countLc}) majú {a} aj {b}: rozhodne posledná nota.',
  'Note names are international: B is the Slovak H and B♭ the Slovak B. Guitar music is written one octave higher than it sounds, so that the notes sit on the staff; the sound you hear is the real guitar pitch. The music symbols come from the Bravura font (SIL Open Font License).':
    'Názvy tónov sú medzinárodné: B je slovenské H a B♭ slovenské B. Noty pre gitaru sa píšu o oktávu vyššie, než znejú, aby sa zmestili do notovej osnovy; zvuk, ktorý počuješ, je skutočná výška tónu na gitare. Hudobné značky pochádzajú z písma Bravura (licencia SIL Open Font License).',

  // ---- Od melódie k akordom (melody-to-chords.html) -----------------------------
  'From Melody to Chords · Triad Atlas': 'Od melódie k akordom · Triad Atlas',
  'Find the key of a simple song from its sheet music: the key signature and the last note tell you the scale to play and which chords to try.':
    'Nájdi tóninu jednoduchej piesne z jej nôt: predznamenanie a posledná nota ti povedia, akú stupnicu hrať a ktoré akordy skúsiť.',
  'From a Melody to Its Chords': 'Od melódie k akordom',
  'Here is a simple song on a staff, one note on most beats. Four questions take you from the page to playing along: what the key signature says, which note the song ends on, which scale and chords belong to the key, and which chord fits each bar. Try each answer yourself before you look.':
    'Tu je jednoduchá pieseň v notovej osnove, väčšinou jedna nota na jednu dobu. Štyri otázky ťa dovedú od papiera k hraniu: čo hovorí predznamenanie, na ktorej note pieseň končí, aká stupnica a ktoré akordy patria do tóniny a ktorý akord sa hodí do každého taktu. Každú odpoveď skús najprv sám, až potom sa pozri.',
  'Song settings': 'Nastavenia piesne',
  'Song': 'Pieseň',
  'The song': 'Pieseň',
  'Playing': 'Prehrávanie',
  'With': 'Hrať',
  'Play with': 'Prehrať s',
  'Melody only': 'Len melódiu',
  'Your chords': 'Tvoje akordy',
  'Usual chords': 'Bežné akordy',
  'The melody of {song}': 'Melódia piesne {song}',
  '{time} time, {n} bars': 'takt {time}, {n} taktov',
  '{time} · {n} bars': '{time} · {n} taktov',
  'Chords of {key}: tap one to hear it': 'Akordy tóniny {key}: ťukni a zaznie',
  'Chord for bar {n}': 'Akord pre {n}. takt',
  'Guitar neck': 'Hmatník gitary',
  'Position on the neck': 'Poloha na hmatníku (position)',
  'A simple song on a staff, and everything you need to play along: the key (from the key signature and the last note), its scale and chords, a chord for every bar, and where the notes lie on the neck.':
    'Jednoduchá pieseň v notách a všetko, čo potrebuješ, aby si mohol hrať s ňou: tónina (z predznamenania a poslednej noty), jej stupnica a akordy, akord do každého taktu a kde ležia tóny na hmatníku.',
  'Under the notes': 'Pod notami',
  'Above the notes': 'Nad notami',
  'Nothing': 'Nič',
  'Frets': 'Pražce',
  'or': 'alebo',
  'Ends on {note}, the home note of {key}.': 'Končí na {note}, čo je tónika {key}.',
  '{notes}. Major chords: {maj}. Minor chords: {min}. Diminished: {dim}.': 'Tóny {notes}. Durové akordy: {maj}. Molové akordy: {min}. Zmenšený: {dim}.',
  'This key signature in detail →': 'Toto predznamenanie podrobne →',
  'The chords of this key on the neck →': 'Akordy tejto tóniny na hmatníku →',
  'Progressions in this key →': 'Postupy v tejto tónine →',
  'Find the Key of a Song': 'Nájdi tóninu piesne',
  'Just want the answers?': 'Chceš len odpovede?',
  'The same songs as a reference, everything at once →': 'Tie isté piesne ako referencia, všetko naraz →',
  'Want to work it out yourself?': 'Chceš na to prísť sám?',
  'Practice: find the key step by step →': 'Precvičovanie: nájdi tóninu krok po kroku →',
  'Key Signature Quiz': 'Kvíz: predznamenanie',
  'Questions': 'Otázky',
  'Mixed': 'Všetko naraz',
  'Major key': 'Durová tónina',
  'Minor key': 'Molová tónina',
  'Last note': 'Posledná nota',
  'How many signs': 'Koľko znamienok',
  'Questions about key signatures, one at a time. Answer first, then read why. A question you miss comes back a few questions later. Pick which kind of question you want, or mix them all.':
    'Otázky o predznamenaní, jedna po druhej. Najprv odpovedz, potom si prečítaj prečo. Otázku, ktorú netrafíš, dostaneš o pár otázok znova. Vyber si druh otázok, alebo ich zmiešaj.',
  'Want to look something up?': 'Chceš si niečo pozrieť?',
  'Key signatures: the reference →': 'Predznamenanie: referencia →',
  'Want to test yourself?': 'Chceš sa vyskúšať?',
  'Practice: the key signature quiz →': 'Precvičovanie: kvíz o predznamenaní →',
  'Frets {a}–{b}': 'Pražce {a}–{b}',
  'with open strings': 's prázdnymi strunami',
  'position {n}': '{n}. poloha',
  'Show on the neck': 'Zobraziť na hmatníku',
  'The neck': 'Hmatník',
  'Only the note playing': 'Len hraný tón',
  'The whole melody': 'Celú melódiu',
  'The scale': 'Stupnicu',
  'The notes of the melody on the neck': 'Tóny melódie na hmatníku',
  'Notes of the melody': 'Tóny melódie',
  'Outside the chosen position': 'Mimo zvolenej polohy',
  'Playing now': 'Práve hrá',
  'Your chords, the usual chords and the scale on the neck open once you answer question 2 below, so they do not give the key away.':
    'Tvoje akordy, bežné akordy a stupnica na hmatníku sa odomknú, keď odpovieš na otázku 2 nižšie. Inak by ti vopred prezradili tóninu.',
  'Go to question 2 ↓': 'Prejsť na otázku 2 ↓',
  'on line {n} from the bottom': 'na {n}. linke odspodu',
  'in space {n} from the bottom': 'v {n}. medzere odspodu',
  'just under the five lines': 'tesne pod piatimi linkami',
  'just above the five lines': 'tesne nad piatimi linkami',
  'below the staff, with a ledger line': 'pod notovou osnovou, na pomocnej linke',
  'above the staff, with a ledger line': 'nad notovou osnovou, na pomocnej linke',
  'Four questions': 'Štyri otázky',
  'Answer them in order. Each answer shows the right one at once, with the reason.': 'Odpovedaj postupne. Po každej odpovedi hneď uvidíš správnu odpoveď aj dôvod.',
  'The key signature': 'Predznamenanie',
  'Count the sharps or flats right after the clef. They are the same at the start of every line.': 'Spočítaj krížiky alebo béčka hneď za kľúčom. Na začiatku každého riadku sú rovnaké.',
  'Which two keys share this key signature?': 'Ktoré dve tóniny majú toto predznamenanie?',
  'No sharps or flats.': 'Bez krížikov a béčok.',
  'That is {major}, or its relative minor {minor}. Question 2 decides which.': 'To je {major} alebo jej paralelná molová tónina {minor}. Ktorá z nich, rozhodne otázka 2.',
  'The last note': 'Posledná nota',
  'The last note is marked on the staff. Lines from the bottom: E G B D F. Spaces: F A C E.': 'Posledná nota je v notách vyznačená. Linky odspodu: E G B D F. Medzery: F A C E.',
  'Which note does the melody end on?': 'Na ktorej note melódia končí?',
  'It ends on {note}, {where}. {note} is the home note of {key}, so the song is in {key}.': 'Končí na {note}, {where}. {note} je tónika (domovský tón) tóniny {key}, takže pieseň je v {key}.',
  'The scale and the chords': 'Stupnica a akordy',
  'Answer question 2 first, then this opens.': 'Najprv odpovedz na otázku 2, potom sa toto otvorí.',
  '{key}: the notes {notes}. Major chords: {maj}. Minor chords: {min}. Diminished: {dim}.': '{key}: tóny {notes}. Durové akordy: {maj}. Molové akordy: {min}. Zmenšený: {dim}.',
  'In minor songs the V chord is often major ({chord}): look for the sign in front of {note} in the melody.': 'V molových piesňach býva akord V často durový ({chord}): hľadaj v melódii znamienko pred {note}.',
  'Noodle along: under the staff, set Show to The scale, press Play and pick any notes of the scale on the neck. The red home notes sound like the end of a sentence, the others want to move on.':
    'Brnkaj s ňou: pod notami prepni Zobraziť na Stupnicu, stlač Prehrať a vyberaj ľubovoľné tóny stupnice na hmatníku. Červené tóniky znejú ako koniec vety, ostatné tóny chcú ísť ďalej.',
  'Which chord will most likely be the last one?': 'Ktorý akord bude najpravdepodobnejšie posledný?',
  'The home chord, {chord}. A song ends where it feels at rest: on the home note and the home chord.': 'Akord tóniky, {chord}. Pieseň končí tam, kde znie ako doma: na tónike a na jej akorde.',
  'A chord for every bar': 'Akord do každého taktu',
  'Tap a question mark above the staff, then a chord in the row under the staff. The notes of the bar that belong to that chord light up. Pick the chord that holds the most notes of the bar, above all the first note and the long ones.':
    'Ťukni na otáznik nad notovou osnovou a potom na akord v rade pod ňou. Noty taktu, ktoré do akordu patria, sa rozsvietia. Vyber akord, ktorý obsahuje najviac nôt taktu, hlavne prvú notu a tie dlhé.',
  'Songs usually start and end on the home chord, and the chord just before the end is very often the V chord.':
    'Piesne sa zvyčajne začínajú aj končia akordom tóniky a akord tesne pred koncom býva veľmi často V (dominanta).',
  'Check my chords': 'Skontrolovať moje akordy',
  'Show the usual chords': 'Ukázať bežné akordy',
  'Clear': 'Vymazať',
  'Pick a chord for at least one bar first.': 'Najprv vyber akord aspoň do jedného taktu.',
  '{right} of {n} match the usual chords.': 'S bežnými akordmi sa zhoduje {right} z {n}.',
  'A different chord is not always wrong: if most notes of the bar belong to it, it can sound fine. Listen with Play and Your chords.':
    'Iný akord nemusí byť chyba: ak doňho patrí väčšina nôt taktu, môže znieť dobre. Vypočuj si to cez Prehrať s voľbou Tvoje akordy.',
  'These are the usual chords. Press Play with Usual chords to hear them, then try to play them on the guitar.':
    'Toto sú bežné akordy. Stlač Prehrať s voľbou Bežné akordy a potom ich skús zahrať na gitare.',
  'Practise the chords of this key: Progressions →': 'Precvič si akordy tejto tóniny: Postupy →',
  'Ode to Joy': 'Óda na radosť',
  'Ludwig van Beethoven, 9th Symphony (1824)': 'Ludwig van Beethoven, 9. symfónia (1824)',
  'Evening Song': 'Večerná pieseň',
  'Written for this page': 'Napísaná pre túto stránku',
  'French folk tune, 18th century': 'Francúzska ľudová melódia, 18. storočie',
  'Little Waltz': 'Malý valčík',
  'Spring Dance': 'Jarný tanec',
  'Ode to Joy and Twinkle, Twinkle are old tunes free for everyone. Note names are international: B is the Slovak H and B♭ the Slovak B. Guitar music is written one octave higher than it sounds; the sound and the neck show the real guitar pitch.':
    'Óda na radosť a Twinkle, Twinkle sú staré melódie voľné pre každého. Názvy tónov sú medzinárodné: B je slovenské H a B♭ slovenské B. Noty pre gitaru sa píšu o oktávu vyššie, než znejú; zvuk aj hmatník ukazujú skutočnú výšku tónu na gitare.'
};
