import a from './a1a.js';
import b from './a1b.js';
import c from './a2a.js';
import d from './a2b.js';
import e from './b1a.js';
import f from './b1b.js';
import g from './b1c.js';
import h from './b2a.js';
import i from './b2b.js';
import j from './b2c.js';

export const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const all = [...a, ...b].map((u) => ({ ...u, level: 'A1' }))
  .concat([...c, ...d].map((u) => ({ ...u, level: 'A2' })))
  .concat([...e, ...f, ...g].map((u) => ({ ...u, level: 'B1' })));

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
    listen: u.listen && { text: u.listen[key], q: u.listen.q, options: u.listen.o },
    write: u.write && { task: u.write.task, model: u.write[key] },
  })),
});

export const COURSES = { en: course('Inglês', 'en-CA', 0, 'en'), fr: course('Francês', 'fr-CA', 1, 'fr') };

// o B2 existe só em francês; as linhas são "francês|português"
COURSES.fr.units.push(...[...h, ...i, ...j].map((u) => ({
  id: u.id,
  level: 'B2',
  title: u.title,
  grammar: u.gram,
  items: lines(u.rows),
  talk: lines(u.talk),
  read: { text: u.read.text, q: u.read.q, options: u.read.o },
  listen: { text: u.listen.text, q: u.listen.q, options: u.listen.o },
  write: u.write,
})));
