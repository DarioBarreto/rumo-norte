export const GOAL = 30;
const DAYS = [0, 1, 3, 7, 14, 30]; // intervalo de revisão por nível

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (key, n) => {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
};
export const newState = () => ({ xp: 0, streak: 0, last: null, today: 0, done: {}, cards: {} });

export function addXp(s, points, today = dayKey()) {
  if (s.last !== today) {
    s.streak = s.last === addDays(today, -1) ? s.streak + 1 : 1;
    s.today = 0;
    s.last = today;
  }
  s.xp += points;
  s.today += points;
  return s;
}
export const liveStreak = (s, today = dayKey()) =>
  s.last === today || s.last === addDays(today, -1) ? s.streak : 0;
export const todayXp = (s, today = dayKey()) => (s.last === today ? s.today : 0);

export function review(s, id, correct, today = dayKey()) {
  const level = correct ? Math.min((s.cards[id]?.level ?? 0) + 1, DAYS.length - 1) : 0;
  s.cards[id] = { level, due: addDays(today, DAYS[level]) };
}
export const dueIds = (s, lang, today = dayKey()) =>
  Object.keys(s.cards).filter((id) => id.startsWith(lang + ':') && s.cards[id].due <= today);

export const normalize = (t) =>
  t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, "'")
    .replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

export const shuffle = (a, rnd = Math.random) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};

// refs: [{id, item}], pool: todos os itens do idioma
export function buildExercises(refs, pool, rnd = Math.random) {
  const types = ['meaning', 'listen', 'build', 'write'];
  return shuffle(refs, rnd).map(({ id, item }, i) => {
    const [text, pt] = item;
    let type = types[i % types.length];
    if (type === 'build' && text.split(' ').length < 2) type = 'meaning';
    const ex = { id, type, text, pt };
    if (type === 'meaning' || type === 'listen') {
      const others = shuffle(pool.filter((p) => p[1] !== pt), rnd).slice(0, 3).map((p) => p[1]);
      ex.options = shuffle([pt, ...others], rnd);
      ex.answer = pt;
    } else {
      ex.answer = text;
      if (type === 'build') ex.options = shuffle(text.split(' '), rnd);
    }
    return ex;
  });
}
