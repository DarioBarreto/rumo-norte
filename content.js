import a from './a1a.js';
import b from './a1b.js';
import c from './a2a.js';
import d from './a2b.js';

export const LEVELS = ['A1', 'A2'];
const all = [...a, ...b].map((u) => ({ ...u, level: 'A1' }))
  .concat([...c, ...d].map((u) => ({ ...u, level: 'A2' })));

const lines = (block) => block.split('\n').map((l) => l.split('|'));
const course = (name, voice, col, key) => ({
  name, voice,
  units: all.map((u) => ({
    id: u.id,
    level: u.level,
    title: u.title,
    grammar: u.gram[key],
    items: lines(u.rows).map((r) => [r[col], r[2]]),
    talk: lines(u.talk).map((r) => [r[col], r[2]]),
    read: { text: u.read[key], q: u.read.q, options: u.read.o }, // a primeira opção é a certa
  })),
});

export const COURSES = { en: course('Inglês', 'en-CA', 0, 'en'), fr: course('Francês', 'fr-CA', 1, 'fr') };
