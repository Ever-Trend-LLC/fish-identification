// manual-id.js — four-step "identify a fish without a photo" key on /identify/.
// Water → body shape → colour & pattern → fins. Each answer filters the
// species list below and the remaining count updates live. Attributes are
// deliberately generous (a species can carry several values) so a fair
// description never filters out the right fish. "Not sure" skips a step.

const C = '/identify/'; // chart pages live under /identify/
const S = 'https://www.fishcareai.com/species/';
const IMG = '/identify/assets/chart/';

// w: f = freshwater, s = saltwater (brackish fish carry both)
// sh: torpedo | deep | long | flat | stocky | round
// pa: plain | stripes | spots | bright | eyespot | mottled
// fi: forked | rounded | flowing | adipose | spiny
const FISH = [
  // Freshwater aquarium and pond fish
  { n: 'Betta fish', sc: 'Betta splendens', w: 'f', sh: ['torpedo'], pa: ['bright'], fi: ['flowing'], u: S + 'betta-fish' },
  { n: 'Guppy', sc: 'Poecilia reticulata', w: 'f', sh: ['torpedo'], pa: ['bright', 'spots'], fi: ['flowing'], u: S + 'guppy' },
  { n: 'Neon tetra', sc: 'Paracheirodon innesi', w: 'f', sh: ['torpedo'], pa: ['stripes', 'bright'], fi: ['forked', 'adipose'], u: S + 'neon-tetra' },
  { n: 'Freshwater angelfish', sc: 'Pterophyllum scalare', w: 'f', sh: ['deep'], pa: ['stripes', 'plain'], fi: ['flowing'], u: S + 'angelfish' },
  { n: 'Discus', sc: 'Symphysodon spp.', w: 'f', sh: ['deep'], pa: ['stripes', 'bright'], fi: ['rounded'], u: S + 'discus' },
  { n: 'Goldfish', sc: 'Carassius auratus', w: 'f', sh: ['stocky', 'deep', 'round'], pa: ['bright', 'plain'], fi: ['forked', 'flowing'], u: S + 'goldfish', i: 'goldfish' },
  { n: 'Koi', sc: 'Cyprinus rubrofuscus', w: 'f', sh: ['torpedo', 'stocky'], pa: ['bright', 'spots', 'mottled'], fi: ['forked'], u: S + 'koi' },
  { n: 'Oscar', sc: 'Astronotus ocellatus', w: 'f', sh: ['stocky', 'deep'], pa: ['mottled', 'eyespot'], fi: ['rounded'], u: S + 'oscar', i: 'oscar' },
  { n: 'Bronze cory', sc: 'Corydoras aeneus', w: 'f', sh: ['stocky'], pa: ['plain'], fi: ['adipose', 'spiny', 'forked'], u: S + 'bronze-cory' },
  { n: 'Panda cory', sc: 'Corydoras panda', w: 'f', sh: ['stocky'], pa: ['spots', 'stripes'], fi: ['adipose', 'spiny', 'forked'], u: S + 'panda-cory' },
  { n: 'Bristlenose pleco', sc: 'Ancistrus spp.', w: 'f', sh: ['long', 'flat'], pa: ['mottled', 'spots'], fi: ['adipose', 'spiny'], u: S + 'bristlenose-pleco' },
  { n: 'Tiger barb', sc: 'Puntigrus tetrazona', w: 'f', sh: ['deep'], pa: ['stripes', 'bright'], fi: ['forked'], u: S + 'tiger-barb' },
  { n: 'Zebra danio', sc: 'Danio rerio', w: 'f', sh: ['torpedo'], pa: ['stripes'], fi: ['forked'], u: S + 'zebra-danio' },
  { n: 'Pearl gourami', sc: 'Trichopodus leerii', w: 'f', sh: ['deep'], pa: ['spots'], fi: ['flowing'], u: S + 'pearl-gourami' },
  { n: 'Nile tilapia', sc: 'Oreochromis niloticus', w: 'f', sh: ['deep'], pa: ['stripes', 'plain'], fi: ['spiny'], u: C + 'freshwater-fish-identification', i: 'nile-tilapia' },
  // Freshwater game and wild fish
  { n: 'Common carp', sc: 'Cyprinus carpio', w: 'f', sh: ['stocky'], pa: ['plain'], fi: ['forked'], u: C + 'freshwater-fish-identification', i: 'common-carp' },
  { n: 'Rainbow trout', sc: 'Oncorhynchus mykiss', w: 'f', sh: ['torpedo'], pa: ['spots', 'stripes'], fi: ['adipose'], u: C + 'freshwater-fish-identification', i: 'rainbow-trout' },
  { n: 'Brown trout', sc: 'Salmo trutta', w: 'f', sh: ['torpedo'], pa: ['spots'], fi: ['adipose'], u: C + 'freshwater-fish-identification', i: 'brown-trout' },
  { n: 'Atlantic salmon', sc: 'Salmo salar', w: 'fs', sh: ['torpedo'], pa: ['plain', 'spots'], fi: ['adipose', 'forked'], u: C + 'salmon-identification', i: 'atlantic-salmon' },
  { n: 'Chinook salmon', sc: 'Oncorhynchus tshawytscha', w: 'fs', sh: ['torpedo'], pa: ['spots', 'plain'], fi: ['adipose', 'forked'], u: C + 'salmon-identification', i: 'chinook-salmon' },
  { n: 'Largemouth bass', sc: 'Micropterus salmoides', w: 'f', sh: ['stocky'], pa: ['stripes', 'mottled'], fi: ['spiny'], u: C + 'freshwater-fish-identification', i: 'largemouth-bass' },
  { n: 'Bluegill', sc: 'Lepomis macrochirus', w: 'f', sh: ['deep'], pa: ['plain', 'stripes'], fi: ['spiny'], u: C + 'freshwater-fish-identification', i: 'bluegill' },
  { n: 'Yellow perch', sc: 'Perca flavescens', w: 'f', sh: ['torpedo'], pa: ['stripes'], fi: ['spiny'], u: C + 'freshwater-fish-identification', i: 'yellow-perch' },
  { n: 'Walleye', sc: 'Sander vitreus', w: 'f', sh: ['torpedo', 'long'], pa: ['mottled', 'plain'], fi: ['spiny', 'forked'], u: C + 'freshwater-fish-identification', i: 'walleye' },
  { n: 'Northern pike', sc: 'Esox lucius', w: 'f', sh: ['long'], pa: ['spots'], fi: ['forked'], u: C + 'freshwater-fish-identification', i: 'northern-pike' },
  { n: 'Channel catfish', sc: 'Ictalurus punctatus', w: 'f', sh: ['long', 'stocky'], pa: ['spots', 'plain'], fi: ['adipose', 'forked'], u: C + 'freshwater-fish-identification', i: 'channel-catfish' },
  { n: 'Alligator gar', sc: 'Atractosteus spatula', w: 'f', sh: ['long'], pa: ['spots', 'plain'], fi: ['rounded'], u: C + 'freshwater-fish-identification', i: 'alligator-gar' },
  { n: 'Peacock bass', sc: 'Cichla ocellaris', w: 'f', sh: ['stocky'], pa: ['stripes', 'eyespot', 'bright'], fi: ['spiny'], u: C + 'freshwater-fish-identification', i: 'peacock-bass' },
  { n: 'Arapaima', sc: 'Arapaima gigas', w: 'f', sh: ['long'], pa: ['plain'], fi: ['rounded'], u: C + 'freshwater-fish-identification', i: 'arapaima' },
  // Reef fish
  { n: 'Clownfish', sc: 'Amphiprion ocellaris', w: 's', sh: ['deep', 'stocky'], pa: ['stripes', 'bright'], fi: ['rounded'], u: S + 'ocellaris-clownfish', i: 'clownfish' },
  { n: 'Blue tang', sc: 'Acanthurus coeruleus', w: 's', sh: ['deep'], pa: ['bright'], fi: ['spiny'], u: C + 'reef-fish-identification', i: 'blue-tang' },
  { n: 'Yellow tang', sc: 'Zebrasoma flavescens', w: 's', sh: ['deep'], pa: ['bright'], fi: ['spiny'], u: C + 'reef-fish-identification', i: 'yellow-tang' },
  { n: 'Powder blue tang', sc: 'Acanthurus leucosternon', w: 's', sh: ['deep'], pa: ['bright'], fi: ['spiny'], u: C + 'reef-fish-identification', i: 'powder-blue-tang' },
  { n: 'Moorish idol', sc: 'Zanclus cornutus', w: 's', sh: ['deep'], pa: ['stripes'], fi: ['flowing'], u: C + 'reef-fish-identification', i: 'moorish-idol' },
  { n: 'Bannerfish', sc: 'Heniochus acuminatus', w: 's', sh: ['deep'], pa: ['stripes'], fi: ['flowing'], u: C + 'butterfly-fish', i: 'bannerfish' },
  { n: 'Copperband butterflyfish', sc: 'Chelmon rostratus', w: 's', sh: ['deep'], pa: ['stripes', 'eyespot'], fi: ['rounded'], u: C + 'reef-fish-identification', i: 'copperband-butterflyfish' },
  { n: 'Foureye butterflyfish', sc: 'Chaetodon capistratus', w: 's', sh: ['deep'], pa: ['eyespot', 'stripes'], fi: ['rounded'], u: C + 'caribbean-fish-identification', i: 'foureye-butterflyfish' },
  { n: 'Raccoon butterflyfish', sc: 'Chaetodon lunula', w: 's', sh: ['deep'], pa: ['stripes', 'bright'], fi: ['rounded'], u: C + 'reef-fish-identification', i: 'raccoon-butterflyfish' },
  { n: 'Queen angelfish', sc: 'Holacanthus ciliaris', w: 's', sh: ['deep'], pa: ['bright'], fi: ['flowing'], u: C + 'reef-fish-identification', i: 'queen-angelfish' },
  { n: 'Emperor angelfish', sc: 'Pomacanthus imperator', w: 's', sh: ['deep'], pa: ['stripes', 'bright'], fi: ['rounded'], u: C + 'reef-fish-identification', i: 'emperor-angelfish' },
  { n: 'Lionfish', sc: 'Pterois volitans', w: 's', sh: ['stocky'], pa: ['stripes'], fi: ['spiny', 'flowing'], u: C + 'reef-fish-identification', i: 'lionfish' },
  { n: 'Spotted pufferfish', sc: 'Arothron meleagris', w: 's', sh: ['round'], pa: ['spots'], fi: ['rounded'], u: C + 'reef-fish-identification', i: 'spotted-pufferfish' },
  { n: 'Picasso triggerfish', sc: 'Rhinecanthus aculeatus', w: 's', sh: ['deep'], pa: ['stripes', 'bright'], fi: ['spiny'], u: C + 'reef-fish-identification', i: 'picasso-triggerfish' },
  { n: 'Stoplight parrotfish', sc: 'Sparisoma viride', w: 's', sh: ['stocky', 'torpedo'], pa: ['bright'], fi: ['rounded'], u: C + 'parrot-fish', i: 'stoplight-parrotfish' },
  { n: 'Mandarinfish', sc: 'Synchiropus splendidus', w: 's', sh: ['stocky'], pa: ['bright', 'stripes'], fi: ['flowing'], u: C + 'reef-fish-identification', i: 'mandarinfish' },
  { n: 'Sergeant major', sc: 'Abudefduf saxatilis', w: 's', sh: ['deep'], pa: ['stripes'], fi: ['forked'], u: C + 'reef-fish-identification', i: 'sergeant-major' },
  { n: 'Bluehead wrasse', sc: 'Thalassoma bifasciatum', w: 's', sh: ['torpedo'], pa: ['bright', 'stripes'], fi: ['forked'], u: C + 'reef-fish-identification', i: 'bluehead-wrasse' },
  { n: 'Hogfish', sc: 'Lachnolaimus maximus', w: 's', sh: ['deep'], pa: ['mottled', 'plain'], fi: ['spiny'], u: C + 'caribbean-fish-identification', i: 'hogfish' },
  { n: 'Trumpetfish', sc: 'Aulostomus maculatus', w: 's', sh: ['long'], pa: ['mottled', 'plain'], fi: ['rounded'], u: C + 'caribbean-fish-identification', i: 'trumpetfish' },
  // Saltwater game fish
  { n: 'Nassau grouper', sc: 'Epinephelus striatus', w: 's', sh: ['stocky'], pa: ['stripes', 'mottled'], fi: ['rounded', 'spiny'], u: C + 'caribbean-fish-identification', i: 'nassau-grouper' },
  { n: 'Goliath grouper', sc: 'Epinephelus itajara', w: 's', sh: ['stocky'], pa: ['mottled', 'spots'], fi: ['rounded'], u: C + 'florida-fish-identification', i: 'grouper-goliath' },
  { n: 'Red snapper', sc: 'Lutjanus campechanus', w: 's', sh: ['deep', 'stocky'], pa: ['bright', 'plain'], fi: ['forked', 'spiny'], u: C + 'gulf-of-mexico-fish-identification', i: 'red-snapper' },
  { n: 'Yellowtail snapper', sc: 'Ocyurus chrysurus', w: 's', sh: ['torpedo'], pa: ['stripes'], fi: ['forked'], u: C + 'caribbean-fish-identification', i: 'yellowtail-snapper' },
  { n: 'Mahi-mahi', sc: 'Coryphaena hippurus', w: 's', sh: ['torpedo', 'long'], pa: ['bright', 'spots'], fi: ['forked'], u: C + 'saltwater-fish-identification', i: 'mahi-mahi' },
  { n: 'Yellowfin tuna', sc: 'Thunnus albacares', w: 's', sh: ['torpedo'], pa: ['plain'], fi: ['forked'], u: C + 'saltwater-fish-identification', i: 'yellowfin-tuna' },
  { n: 'King mackerel', sc: 'Scomberomorus cavalla', w: 's', sh: ['torpedo', 'long'], pa: ['plain'], fi: ['forked'], u: C + 'saltwater-fish-identification', i: 'king-mackerel' },
  { n: 'Great barracuda', sc: 'Sphyraena barracuda', w: 's', sh: ['long'], pa: ['plain', 'spots'], fi: ['forked'], u: C + 'saltwater-fish-identification', i: 'barracuda' },
  { n: 'Sailfish', sc: 'Istiophorus platypterus', w: 's', sh: ['long', 'torpedo'], pa: ['plain', 'stripes'], fi: ['flowing', 'forked'], u: C + 'saltwater-fish-identification', i: 'sailfish' },
  { n: 'Cobia', sc: 'Rachycentron canadum', w: 's', sh: ['long'], pa: ['stripes'], fi: ['forked'], u: C + 'saltwater-fish-identification', i: 'cobia' },
  { n: 'Permit', sc: 'Trachinotus falcatus', w: 's', sh: ['deep'], pa: ['plain'], fi: ['forked'], u: C + 'saltwater-fish-identification', i: 'permit' },
  { n: 'Sheepshead', sc: 'Archosargus probatocephalus', w: 's', sh: ['deep'], pa: ['stripes'], fi: ['spiny'], u: C + 'saltwater-fish-identification', i: 'sheepshead' },
  { n: 'Red drum (redfish)', sc: 'Sciaenops ocellatus', w: 's', sh: ['torpedo'], pa: ['eyespot', 'plain'], fi: ['rounded'], u: C + 'saltwater-fish-identification', i: 'redfish-red-drum' },
  { n: 'Summer flounder', sc: 'Paralichthys dentatus', w: 's', sh: ['flat'], pa: ['eyespot', 'mottled'], fi: ['rounded'], u: C + 'saltwater-fish-identification', i: 'summer-flounder' },
  { n: 'Blacktip shark', sc: 'Carcharhinus limbatus', w: 's', sh: ['torpedo'], pa: ['plain'], fi: ['forked'], u: C + 'gulf-of-mexico-fish-identification', i: 'blacktip-shark' },
  // Brackish: found in both
  { n: 'Tarpon', sc: 'Megalops atlanticus', w: 'fs', sh: ['torpedo'], pa: ['plain'], fi: ['forked'], u: C + 'florida-fish-identification', i: 'tarpon' },
  { n: 'Snook', sc: 'Centropomus undecimalis', w: 'fs', sh: ['torpedo'], pa: ['stripes', 'plain'], fi: ['forked', 'spiny'], u: C + 'florida-fish-identification', i: 'snook' },
  { n: 'Striped bass', sc: 'Morone saxatilis', w: 'fs', sh: ['torpedo'], pa: ['stripes'], fi: ['forked', 'spiny'], u: C + 'saltwater-fish-identification', i: 'striped-bass' },
  { n: 'Barramundi', sc: 'Lates calcarifer', w: 'fs', sh: ['torpedo', 'stocky'], pa: ['plain'], fi: ['rounded', 'spiny'], u: C + 'freshwater-fish-identification', i: 'barramundi' },
];

const STEPS = [
  { key: 'w', title: 'Where does it live?', opts: [
    ['f', 'Freshwater', 'Tank, pond, river or lake'],
    ['s', 'Saltwater', 'Reef tank, ocean, beach or pier'],
  ] },
  { key: 'sh', title: 'What is the body shape?', opts: [
    ['torpedo', 'Torpedo / streamlined', 'Longer than deep, built to swim'],
    ['deep', 'Deep and flat-sided', 'Disc, oval or diamond seen side-on'],
    ['long', 'Long and thin', 'Pike-, needle- or eel-like'],
    ['stocky', 'Stocky, big head', 'Heavy front end, wide mouth'],
    ['flat', 'Flat, lies on the bottom', 'Flounder, pleco'],
    ['round', 'Round or boxy', 'Puffer, fancy goldfish'],
  ] },
  { key: 'pa', title: 'What colour and pattern?', opts: [
    ['plain', 'Plain or silver', 'One main colour, no bold markings'],
    ['stripes', 'Stripes or bars', 'Lengthwise lines or vertical bands'],
    ['spots', 'Spots', 'Dots or speckles over the body'],
    ['bright', 'Bright block colour', 'Vivid yellow, blue, red or orange'],
    ['eyespot', 'Eye-spot', 'One round dark spot near the tail'],
    ['mottled', 'Mottled or camouflage', 'Blotches, marbling'],
  ] },
  { key: 'fi', title: 'What do the fins look like?', opts: [
    ['forked', 'Deeply forked tail', 'V- or crescent-shaped'],
    ['rounded', 'Rounded or square tail', 'Fan-shaped or straight edge'],
    ['flowing', 'Long, flowing fins', 'Trailing or veil-like'],
    ['adipose', 'Small extra fin before the tail', 'Fleshy adipose fin (trout, catfish, tetra)'],
    ['spiny', 'Sharp spines', 'Spiny dorsal, venomous fan or tail scalpel'],
  ] },
];

const root = document.getElementById('manual-id');
if (root) init(root);

function init(el) {
  const picks = {};
  let step = 0;
  let showAll = false;

  const matches = () => FISH.filter((f) => STEPS.every(({ key }) => {
    const v = picks[key];
    if (!v || v === 'any') return true;
    return key === 'w' ? f.w.includes(v) : f[key].includes(v);
  }));

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function track(name, data) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, Object.assign({ page_path: location.pathname }, data)); } catch (e) { /* ignore */ }
  }

  function render() {
    const list = matches();
    const done = step >= STEPS.length;
    const s = STEPS[Math.min(step, STEPS.length - 1)];

    const progress = STEPS.map((st, i) => {
      const v = picks[st.key];
      const label = v ? (v === 'any' ? 'Not sure' : st.opts.find((o) => o[0] === v)[1]) : '';
      const cls = i === step ? 'cur' : i < step ? 'done' : '';
      return `<li class="${cls}"><button type="button" data-goto="${i}" ${i > step ? 'disabled' : ''}><span>${i + 1}</span>${esc(label || ['Water', 'Shape', 'Pattern', 'Fins'][i])}</button></li>`;
    }).join('');

    const count = `<p class="mi-count" aria-live="polite"><strong>${list.length}</strong> of ${FISH.length} species still match</p>`;

    let body = '';
    if (!done) {
      body = `<fieldset class="mi-step"><legend>Step ${step + 1} of 4 · ${esc(s.title)}</legend><div class="mi-opts">` +
        s.opts.map(([v, t, d]) => {
          const n = FISH.filter((f) => STEPS.every(({ key }) => {
            const pv = key === s.key ? v : picks[key];
            if (!pv || pv === 'any') return true;
            return key === 'w' ? f.w.includes(pv) : f[key].includes(pv);
          })).length;
          return `<button type="button" class="mi-opt${picks[s.key] === v ? ' on' : ''}" data-v="${v}" ${n ? '' : 'disabled'}><strong>${esc(t)}</strong><small>${esc(d)}</small><em>${n} left</em></button>`;
        }).join('') +
        `<button type="button" class="mi-opt mi-skip" data-v="any"><strong>Not sure</strong><small>Skip this step</small><em>${list.length} left</em></button></div></fieldset>`;
    } else {
      body = `<p class="mi-done">${list.length ? 'Here are the species that fit everything you picked. Open one to confirm against its photo and key traits.' : 'Nothing fits all four answers. Go back a step, or pick “Not sure” for the trait you are least certain of.'}</p>`;
    }

    const max = done || showAll ? list.length : 8;
    const cards = list.slice(0, max).map((f) => `<a class="mi-card" href="${f.u}">` +
      (f.i ? `<img src="${IMG}${f.i}.jpg" alt="${esc(f.n)}" width="140" height="93" loading="lazy" decoding="async">` : `<span class="mi-ph" aria-hidden="true">${esc(f.n[0])}</span>`) +
      `<strong>${esc(f.n)}</strong><em>${esc(f.sc)}</em></a>`).join('');
    const more = list.length > max ? `<button type="button" class="mi-more">Show all ${list.length}</button>` : '';

    el.innerHTML = `<ol class="mi-progress">${progress}</ol>${count}${body}` +
      `<div class="mi-cards">${cards}</div>${more}` +
      `<div class="mi-foot">${step > 0 ? '<button type="button" class="mi-back">← Back</button>' : ''}${step > 0 ? '<button type="button" class="mi-reset">Start over</button>' : ''}` +
      `<a class="mi-photo" href="#drop-zone">Have a photo? Let the AI decide →</a></div>`;
  }

  el.addEventListener('click', (ev) => {
    const t = ev.target.closest('button, a');
    if (!t || !el.contains(t)) return;
    if (t.classList.contains('mi-opt')) {
      picks[STEPS[step].key] = t.dataset.v;
      step += 1;
      showAll = false;
      if (step === 1) track('identify_manual_start', {});
      if (step === STEPS.length) track('identify_manual_complete', { matches: matches().length });
    } else if (t.dataset.goto) {
      step = Number(t.dataset.goto);
      STEPS.slice(step).forEach(({ key }) => delete picks[key]);
    } else if (t.classList.contains('mi-back')) {
      step -= 1;
      delete picks[STEPS[step].key];
    } else if (t.classList.contains('mi-reset')) {
      step = 0;
      Object.keys(picks).forEach((k) => delete picks[k]);
    } else if (t.classList.contains('mi-more')) {
      showAll = true;
    } else if (t.classList.contains('mi-card')) {
      track('identify_manual_result_click', { species: t.querySelector('strong').textContent });
      return;
    } else {
      return;
    }
    render();
  });

  render();
}
