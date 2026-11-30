const notes = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
const symbols = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
const alternate = ['B#/Si#', 'Db/Reb', '', 'D#/Re#', 'Fb/Fab', 'E#/Mi#', 'Gb/Solb', '', 'G#/Sol#', '', 'A#/La#', 'Cb/Dob'];
const tuning = [40, 45, 50, 55, 59, 64];
const qualities = [
  ['', 'mayor', [0, 4, 7], 'basic', 'maj major M'],
  ['m', 'menor', [0, 3, 7], 'basic', 'min minor -'],
  ['7', 'séptima dominante', [0, 4, 7, 10], 'seventh', 'dominante septima'],
  ['maj7', 'séptima mayor', [0, 4, 7, 11], 'seventh', 'M7 Δ7 mayor7 7M'],
  ['m7', 'menor séptima', [0, 3, 7, 10], 'seventh', 'min7 -7 menor7'],
  ['mMaj7', 'menor con séptima mayor', [0, 3, 7, 11], 'seventh', 'mM7 m(maj7)'],
  ['m7♭5', 'semidisminuido', [0, 3, 6, 10], 'seventh', 'ø ø7 m7b5 m7(b5)'],
  ['dim7', 'séptima disminuida', [0, 3, 6, 9], 'seventh', 'o7 °7 dis7'],
  ['7sus4', 'séptima suspendida', [0, 5, 7, 10], 'seventh', 'sus7'],
  ['7♭5', 'séptima con quinta bemol', [0, 4, 6, 10], 'seventh', '7(b5)'],
  ['7♯5', 'séptima con quinta aumentada', [0, 4, 8, 10], 'seventh', '7(#5) aug7'],
  ['add9', 'con novena añadida', [0, 4, 7, 2], 'extended', ''],
  ['madd9', 'menor con novena añadida', [0, 3, 7, 2], 'extended', 'm(add9)'],
  ['9', 'novena dominante', [0, 4, 7, 10, 2], 'extended', ''],
  ['maj9', 'novena mayor', [0, 4, 7, 11, 2], 'extended', 'M9 Δ9'],
  ['m9', 'menor novena', [0, 3, 7, 10, 2], 'extended', 'min9'],
  ['7♭9', 'séptima con novena bemol', [0, 4, 7, 10, 1], 'extended', '7(b9)'],
  ['7♯9', 'séptima con novena aumentada', [0, 4, 7, 10, 3], 'extended', '7(#9)'],
  ['11', 'oncena dominante', [0, 4, 7, 10, 2, 5], 'extended', ''],
  ['m11', 'menor oncena', [0, 3, 7, 10, 2, 5], 'extended', 'min11'],
  ['13', 'trecena dominante', [0, 4, 7, 10, 2, 5, 9], 'extended', ''],
  ['maj13', 'trecena mayor', [0, 4, 7, 11, 2, 5, 9], 'extended', 'M13'],
  ['m13', 'menor trecena', [0, 3, 7, 10, 2, 5, 9], 'extended', 'min13'],
  ['5', 'quinta', [0, 7], 'other', 'power'],
  ['6', 'sexta mayor', [0, 4, 7, 9], 'other', ''],
  ['m6', 'menor sexta', [0, 3, 7, 9], 'other', 'min6'],
  ['sus2', 'segunda suspendida', [0, 2, 7], 'other', ''],
  ['sus4', 'cuarta suspendida', [0, 5, 7], 'other', 'sus'],
  ['dim', 'disminuido', [0, 3, 6], 'other', 'o ° dis'],
  ['aug', 'aumentado', [0, 4, 8], 'other', '+ aum #5']
].map(([suffix, name, intervals, family, aliases]) => ({ suffix, name, intervals, family, aliases }));

// Each set of six characters runs from the low E string to the high E string.
const familiar = {
  Em: ['022000', '023000'], E: ['022100', '023100'],
  Am: ['x02210', 'x02310'], A: ['x02220', 'x01230'],
  Dm: ['xx0231', 'xx0241'], D: ['xx0232', 'xx0132'],
  C: ['x32010', 'x32010'], G: ['320003', '210003'],
  F: ['133211', '134211', [0, 5]], B: ['x24442', 'x13331', [1, 5], [2, 4]],
  Bm: ['x24432', 'x13421', [1, 5]], Fm: ['133111', '134111', [0, 5]],
  'C7': ['x32310', 'x32410'], G7: ['320001', '320001'],
  E7: ['020100', '020100'], A7: ['x02020', 'x02030'],
  D7: ['xx0212', 'xx0213'], Am7: ['x02010', 'x02010'],
  Em7: ['020000', '020000'], Dm7: ['xx0211', 'xx0211', [4, 5]],
  'Cmaj7': ['x32000', 'x32000'], 'Gmaj7': ['320002', '320001'],
  'Dmaj7': ['xx0222', 'xx0111', [3, 5]], 'Amaj7': ['x02120', 'x02130'],
  'Emaj7': ['021100', '031200']
};

const basics = ['Em', 'E', 'Am', 'A', 'Dm', 'D', 'C', 'G'];
const chords = qualities.flatMap(quality => symbols.map((symbol, root) => ({
  ...quality, root, symbol: symbol + quality.suffix, name: notes[root] + ' ' + quality.name,
  tones: quality.intervals.map(interval => (root + interval) % 12)
})));
const bySymbol = new Map(chords.map(chord => [chord.symbol, chord]));
const fold = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replaceAll('♯', '#').replaceAll('♭', 'b').replace(/sostenido/gi, '#')
  .replace(/bemol/gi, 'b').replace(/\s+/g, '').toLowerCase();
const preserveMajor = value => value.replace(/M(?=\d|$)/g, 'maj');
const noteAliases = notes.map((note, index) => [note, symbols[index], ...alternate[index].split('/').filter(Boolean)].map(fold));
const shapeCache = new Map();

for (const chord of chords) {
  const endings = [chord.suffix, chord.name.slice(notes[chord.root].length), ...chord.aliases.split(' ').filter(Boolean)];
  chord.searchKeys = noteAliases[chord.root].flatMap(note =>
    endings.map(ending => note + fold(preserveMajor(ending))));
}

function positions(chord, bass) {
  const key = chord.symbol + '/' + bass;
  if (shapeCache.has(key)) return shapeCache.get(key);
  const shapes = [];
  const examples = familiar[chord.symbol];
  if (examples && bass === chord.root) {
    shapes.push({
      frets: [...examples[0]].map(fret => fret === 'x' ? -1 : Number(fret)),
      fingers: [...examples[1]].map(Number),
      barres: examples.slice(2)
    });
  }
  const curated = shapes[0]?.frets.join(',');
  const options = [];
  // Longer extensions can omit a perfect fifth and intermediate extensions.
  const required = chord.tones.filter((tone, index) => {
    const interval = chord.intervals[index];
    return !(chord.family === 'extended' && (
      (interval === 7 && chord.tones.length >= 5) ||
      (chord.suffix.endsWith('13') && (interval === 2 || interval === 5)) ||
      (chord.suffix.endsWith('11') && interval === 2)
    ));
  });
  const seen = new Set();
  for (let start = 1; start <= 12; start++) {
    const choices = tuning.map(open => [-1, 0, start, start + 1, start + 2, start + 3]
      .filter(fret => fret === -1 || chord.tones.includes((open + fret) % 12)));
    const frets = [];
    function visit(string, pressed, lowest) {
      if (string === tuning.length) {
        if (lowest % 12 !== bass) return;
        const id = frets.join(',');
        if (seen.has(id) || id === curated) return;
        seen.add(id);
        const played = frets.flatMap((fret, index) => fret < 0 ? [] : [(fret + tuning[index]) % 12]);
        if (!required.every(tone => played.includes(tone))) return;
        const mutedInside = frets.slice(frets.findIndex(fret => fret >= 0), frets.findLastIndex(fret => fret >= 0) + 1)
          .filter(fret => fret < 0).length;
        const used = frets.filter(fret => fret > 0);
        const lowFret = used.length ? Math.min(...used) : 1;
        const span = used.length ? Math.max(...used) - lowFret : 0;
        const score = mutedInside * 5 + (6 - played.length) + lowFret * .6 + span
          + pressed * .4 + (chord.tones.length - new Set(played).size) * 2
          + (lowFret > 4 && frets.includes(0) ? 4 : 0);
        const fingers = Array(6).fill(0);
        frets.map((fret, index) => ({ fret, index })).filter(item => item.fret > 0)
          .sort((a, b) => a.fret - b.fret || a.index - b.index)
          .forEach((item, index) => { fingers[item.index] = index + 1; });
        options.push({ frets: [...frets], fingers, barres: [], score });
        return;
      }
      for (const fret of choices[string]) {
        if (fret > 0 && pressed === 4) continue;
        const midi = fret < 0 ? Infinity : tuning[string] + fret;
        frets.push(fret);
        visit(string + 1, pressed + Number(fret > 0), Math.min(lowest, midi));
        frets.pop();
      }
    }
    visit(0, 0, Infinity);
  }
  options.sort((a, b) => a.score - b.score);
  shapes.push(...options.slice(0, 6 - shapes.length));
  shapeCache.set(key, shapes);
  return shapes;
}

const search = document.querySelector('#search');
const rootFilter = document.querySelector('#root');
const qualityFilter = document.querySelector('#quality');
const results = document.querySelector('#results');
const more = document.querySelector('#more');
const tabs = [...document.querySelectorAll('[data-family]')];
let family = 'basic';
let limit = 24;
let audio;

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

notes.forEach((note, index) => rootFilter.add(new Option(note + ' (' + symbols[index] + ')', index)));
qualities.forEach((quality, index) => qualityFilter.add(new Option(quality.name, index)));

function draw(shape) {
  const { frets, fingers, barres } = shape;
  const lowest = Math.min(...frets.filter(fret => fret > 0));
  const start = Math.max(...frets) <= 4 ? 1 : lowest;
  const figure = element('figure', 'diagram');
  const board = element('div', start === 1 ? 'board nut' : 'board');
  board.setAttribute('aria-hidden', 'true');
  frets.forEach((fret, index) => {
    const string = element('div', 'string');
    string.append(element('span', '', fret < 0 ? '×' : fret === 0 ? '○' : ''));
    for (let row = start; row < start + 4; row++) {
      const cell = element('span', 'fret');
      if (fret === row) cell.append(element('span', 'dot', String(fingers[index])));
      string.append(cell);
    }
    board.append(string);
  });
  for (const [from, to] of barres) {
    const bar = element('span', 'barre');
    bar.style.left = (from + .5) / 6 * 100 + '%';
    bar.style.width = (to - from) / 6 * 100 + '%';
    bar.style.top = 31 + (frets[from] - start) * 24 + 'px';
    board.append(bar);
  }
  if (start > 1) board.append(element('span', 'start', start + ' tr.'));
  const caption = element('figcaption', 'shape-label', frets.map(fret => fret < 0 ? '×' : fret).join(' · '));
  caption.setAttribute('aria-label', frets.map((fret, index) => {
    const action = fret < 0 ? 'no tocar' : fret === 0 ? 'al aire' : 'traste ' + fret + ', dedo ' + fingers[index];
    return 'Cuerda ' + (6 - index) + ', ' + action;
  }).join('. '));
  figure.append(board, caption);
  return figure;
}

async function play(frets) {
  audio ??= new AudioContext();
  await audio.resume();
  const onset = audio.currentTime + .02;
  frets.forEach((fret, index) => {
    if (fret < 0) return;
    const start = onset + index * .032;
    const frequency = 440 * 2 ** ((tuning[index] + fret - 69) / 12);
    [1, 2, 3].forEach((harmonic, partial) => {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.frequency.value = frequency * harmonic;
      volume.gain.setValueAtTime(.0001, start);
      volume.gain.exponentialRampToValueAtTime(.065 / harmonic ** 2, start + .012);
      volume.gain.exponentialRampToValueAtTime(.0001, start + 1.1 - partial * .16);
      tone.connect(volume).connect(audio.destination);
      tone.start(start);
      tone.stop(start + 1.15);
    });
  });
}

function card(chord, shapes, bass) {
  const article = element('article', 'card');
  const symbol = chord.symbol + (bass === chord.root ? '' : '/' + symbols[bass]);
  const heading = element('h3', '', symbol);
  const fullName = chord.name + (bass === chord.root ? '' : ' con bajo en ' + notes[bass]);
  heading.append(element('span', 'card-name', fullName));
  article.append(heading);
  let index = 0;
  let diagram = draw(shapes[0]);
  const actualNotes = element('p', 'notes');
  const actions = element('div', 'card-actions');
  const previous = element('button', 'step', '‹');
  const next = element('button', 'step', '›');
  const position = element('span', 'position');
  position.setAttribute('aria-live', 'polite');
  previous.setAttribute('aria-label', 'Posición anterior de ' + symbol);
  next.setAttribute('aria-label', 'Posición siguiente de ' + symbol);
  const listen = element('button', 'play', 'Escuchar');
  listen.setAttribute('aria-label', 'Escuchar ' + symbol);
  function update() {
    const shape = shapes[index];
    position.textContent = (index + 1) + ' / ' + shapes.length;
    previous.disabled = index === 0;
    next.disabled = index === shapes.length - 1;
    const played = shape.frets.flatMap((fret, string) => fret < 0 ? [] : [notes[(tuning[string] + fret) % 12]]);
    actualNotes.textContent = [...new Set(played)].join(' · ');
    const newDiagram = draw(shape);
    diagram.replaceWith(newDiagram);
    diagram = newDiagram;
  }
  previous.addEventListener('click', () => { index--; update(); });
  next.addEventListener('click', () => { index++; update(); });
  listen.addEventListener('click', () => play(shapes[index].frets).catch(() => {
    listen.textContent = 'Audio no disponible';
  }));
  if (shapes.length > 1) actions.append(previous, position, next);
  actions.append(listen);
  article.append(diagram, actualNotes, actions);
  update();
  return article;
}

const titles = { basic: 'Acordes básicos', seventh: 'Acordes de séptima', extended: 'Acordes con extensiones', other: 'Otras formas', all: 'Todos los acordes' };
function render() {
  const [rawQuery, rawBass] = search.value.trim().split('/', 2);
  const query = fold(preserveMajor(rawQuery.replace(/^([A-G])M$/, '$1maj')));
  const invertedBass = rawBass === undefined ? undefined : noteAliases.findIndex(aliases => aliases.includes(fold(rawBass)));
  const quality = qualities[qualityFilter.value === '' ? -1 : Number(qualityFilter.value)];
  const exact = query && chords.some(chord => chord.searchKeys.includes(query));
  const source = family === 'basic' && !query && rootFilter.value === '' && !quality
    ? basics.map(symbol => bySymbol.get(symbol)) : chords;
  const matches = source.filter(chord =>
    (family === 'all' || chord.family === family) &&
    (rootFilter.value === '' || chord.root === Number(rootFilter.value)) &&
    (!quality || chord.suffix === quality.suffix) &&
    (!query || chord.searchKeys.some(key => exact ? key === query : key.includes(query)) ||
      (!exact && fold(chord.name).includes(query))) &&
    (invertedBass === undefined || chord.tones.includes(invertedBass)));
  results.replaceChildren();
  let shown = 0;
  let pending = false;
  for (const chord of matches) {
    const bass = invertedBass ?? chord.root;
    const shapes = positions(chord, bass);
    if (!shapes.length) continue;
    if (shown === limit) {
      pending = true;
      break;
    }
    results.append(card(chord, shapes, bass));
    shown++;
  }
  document.querySelector('#results-title').textContent = query ? 'Resultados de búsqueda' : titles[family];
  document.querySelector('#count').textContent = shown + (shown === 1 ? ' acorde' : ' acordes') + (pending ? ' en pantalla' : '');
  more.hidden = !pending;
  if (!shown) results.append(element('p', 'empty', 'No encontramos posiciones. Prueba con otro nombre o cambia los filtros.'));
}

function selectFamily(selected) {
  family = selected;
  limit = 24;
  tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.family === selected)));
}

tabs.forEach(tab => tab.addEventListener('click', () => {
  selectFamily(tab.dataset.family);
  rootFilter.value = '';
  qualityFilter.value = '';
  search.value = '';
  render();
}));
search.addEventListener('input', () => {
  selectFamily(search.value.trim() ? 'all' : 'basic');
  render();
});
for (const filter of [rootFilter, qualityFilter]) {
  filter.addEventListener('change', () => {
    selectFamily('all');
    render();
  });
}
more.addEventListener('click', () => {
  limit += 24;
  const previousCount = results.children.length;
  render();
  const firstNew = results.children[previousCount];
  if (firstNew) {
    firstNew.tabIndex = -1;
    firstNew.focus();
  }
});
const guideChord = bySymbol.get('Am');
document.getElementById('guide-diagram').append(draw(positions(guideChord, guideChord.root)[0]));

const guide = document.getElementById('tutorial');
function openLinkedGuide() {
  if (location.hash === '#tutorial') guide.open = true;
}
window.addEventListener('hashchange', openLinkedGuide);
openLinkedGuide();
render();
