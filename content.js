import a from './a1a.js';
import b from './a1b.js';

const lines = (block) => block.split('\n').map((l) => l.split('|'));
const course = (name, voice, col, key) => ({
  name, voice,
  units: [...a, ...b].map((u) => ({
    id: u.id,
    title: u.title,
    grammar: u.gram[key],
    items: lines(u.rows).map((r) => [r[col], r[2]]),
    talk: lines(u.talk).map((r) => [r[col], r[2]]),
    read: { text: u.read[key], q: u.read.q, options: u.read.o }, // a primeira opção é a certa
  })),
});

export const COURSES = { en: course('Inglês', 'en-CA', 0, 'en'), fr: course('Francês', 'fr-CA', 1, 'fr') };
