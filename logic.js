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

// a pontuação solta do francês (" ?") fica presa à palavra anterior
export const words = (t) => t.replace(/ ([?!:;])/g, '\u00a0$1').split(' ');

// converte o progresso da primeira versão (ids por posição) para ids pelo texto
export function migrate(s, legacy, unitIds) {
  const cards = {};
  for (const [id, card] of Object.entries(s.cards)) {
    const [lang, u, i] = id.split(':');
    const text = /^\d+$/.test(u) ? legacy[lang]?.[u]?.[i] : null;
    cards[text ? `${lang}:${text}` : id] = card;
  }
  const done = {};
  for (const [id, n] of Object.entries(s.done)) {
    const [lang, u] = id.split(':');
    done[/^\d+$/.test(u) ? `${lang}:${unitIds[u]}` : id] = n;
  }
  return { ...s, cards, done };
}

// refs: [{id, item}], pool: todos os itens do idioma
export function buildExercises(refs, pool, rnd = Math.random) {
  const types = ['meaning', 'listen', 'build', 'write'];
  return shuffle(refs, rnd).map(({ id, item }, i) => {
    const [text, pt] = item;
    let type = types[i % types.length];
    if (type === 'build' && words(text).length < 2) type = 'meaning';
    const ex = { id, type, text, pt };
    if (type === 'meaning' || type === 'listen') {
      const others = shuffle(pool.filter((p) => p[1] !== pt), rnd).slice(0, 3).map((p) => p[1]);
      ex.options = shuffle([pt, ...others], rnd);
      ex.answer = pt;
    } else {
      ex.answer = text;
      if (type === 'build') ex.options = shuffle(words(text), rnd);
    }
    return ex;
  });
}

// perfis da família neste aparelho. O primeiro (p1) herda o progresso que já existia
export const storageKey = (base, id) => (!id || id === 'p1' ? base : `${base}@${id}`);
export function addProfile(profiles, name, id = 'p' + Date.now().toString(36)) {
  const clean = name.trim().slice(0, 20);
  if (!clean) return profiles;
  const newId = profiles.list.length ? id : 'p1';
  return { list: [...profiles.list, { id: newId, name: clean }], current: newId };
}

// marca, na resposta correta, as palavras que o aluno acertou (maior sequência em comum)
export function diffWords(answer, expected) {
  const a = words(answer).map(normalize).filter(Boolean);
  const b = words(expected);
  const e = b.map(normalize);
  const t = Array.from({ length: a.length + 1 }, () => Array(e.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = e.length - 1; j >= 0; j--) t[i][j] = a[i] === e[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const out = [];
  for (let i = 0, j = 0; j < e.length;) {
    if (i < a.length && a[i] === e[j]) { out.push({ word: b[j], ok: true }); i++; j++; }
    else if (i < a.length && t[i + 1][j] >= t[i][j + 1]) i++;
    else out.push({ word: b[j++], ok: false });
  }
  return out;
}
