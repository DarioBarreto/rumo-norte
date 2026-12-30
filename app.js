import { COURSES } from './content.js';
import * as L from './logic.js';

const KEY = 'rumo-norte';
let state = L.newState();
let lang = 'en';
try {
  state = { ...state, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  lang = localStorage.getItem(KEY + '-lang') || 'en';
} catch {}
const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(state)); localStorage.setItem(KEY + '-lang', lang); } catch {}
};

const root = document.querySelector('#app');
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
const button = (label, onclick, cls = '') => el('button', { type: 'button', textContent: label, onclick, className: cls });

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  const voice = COURSES[lang].voice;
  u.lang = voice;
  u.voice = speechSynthesis.getVoices().find((v) => v.lang === voice) ?? null;
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

const refs = () => COURSES[lang].units.flatMap((u, ui) => u.items.map((item, i) => ({ id: `${lang}:${ui}:${i}`, item, ui })));

function home(tab = 'trail') {
  const due = L.dueIds(state, lang);
  root.replaceChildren(
    el('header', {},
      el('img', { src: 'icon.svg', alt: '', width: 48, height: 48 }),
      el('h1', { textContent: 'Rumo Norte' })),
    el('nav', {},
      ...Object.entries(COURSES).map(([id, c]) => button(c.name, () => { lang = id; save(); home(); }, tab === 'trail' && id === lang ? 'on' : '')),
      button('Canadá', () => home('canada'), tab === 'canada' ? 'on' : '')),
  );
  if (tab === 'canada') return root.append(canada());
  const xp = L.todayXp(state);
  root.append(
    el('section', { className: 'stats' },
      el('span', { textContent: `🔥 ${L.liveStreak(state)} dia(s)` }),
      el('span', { textContent: `⭐ ${state.xp} XP` }),
      el('span', { textContent: `Meta: ${Math.min(xp, L.GOAL)}/${L.GOAL}` })),
    el('progress', { max: L.GOAL, value: xp }),
  );
  if (due.length) root.append(button(`Revisar ${due.length} frase(s)`, () => lesson(refs().filter((r) => due.includes(r.id)).slice(0, 10)), 'primary'));
  COURSES[lang].units.forEach((u, ui) => {
    const times = state.done[`${lang}:${ui}`] || 0;
    root.append(el('button', { type: 'button', className: 'unit', onclick: () => intro(ui) },
      el('b', { textContent: `${ui + 1}. ${u.title}` }),
      el('small', { textContent: times ? `Concluída ${times}x` : 'Nova' })));
  });
}

function canada() {
  const card = (title, ...lines) => el('article', {}, el('h2', { textContent: title }), ...lines.map((t) => el('p', { textContent: t })));
  return el('div', {},
    card('Francês: sua maior vantagem', 'Exames aceitos: TEF Canada ou TCF Canada. DELF e DALF não valem para o Express Entry.', 'A categoria francesa pede NCLC 7 nas quatro habilidades (ouvir, falar, ler e escrever).'),
    card('Inglês', 'Exames: CELPIP-General, IELTS General Training ou PTE Core.', 'Com francês NCLC 7, ter CLB 5 ou mais em inglês aumenta o bônus de pontos.'),
    card('Atenção', 'Resultados valem 2 anos. Regras e notas mudam: confirme em canada.ca antes de agendar um exame.'));
}

function intro(ui) {
  const unit = COURSES[lang].units[ui];
  root.replaceChildren(
    button('← Voltar', () => home()),
    el('h2', { textContent: unit.title }),
    el('p', { textContent: 'Ouça e repita em voz alta antes de começar.' }),
    ...unit.items.map(([text, pt]) => el('button', { type: 'button', className: 'unit', onclick: () => speak(text) },
      el('b', { textContent: `🔊 ${text}` }), el('small', { textContent: pt }))),
    button('Começar lição', () => lesson(refs().filter((r) => r.ui === ui), ui), 'primary'),
  );
}

function lesson(list, ui) {
  const queue = L.buildExercises(list, refs().map((r) => r.item));
  const total = queue.length;
  const missed = new Set();
  let done = 0;

  const next = () => {
    const ex = queue.shift();
    if (!ex) return finish();
    let answer = '';
    const check = button('Verificar', () => grade(), 'primary');
    check.disabled = true;
    const set = (v) => { answer = v; check.disabled = !v.trim(); };
    const body = el('div', { className: 'body' });
    const titles = { meaning: 'O que significa?', listen: 'Ouça e escolha o significado', build: 'Monte a frase', write: 'Escreva no idioma' };

    if (ex.type === 'listen') body.append(button('🔊 Ouvir', () => speak(ex.text)));
    else if (ex.type === 'meaning') body.append(button(`🔊 ${ex.text}`, () => speak(ex.text)));
    else body.append(el('p', { className: 'prompt', textContent: ex.pt }));

    if (ex.type === 'write') {
      const input = el('input', { autocomplete: 'off', autocapitalize: 'off', spellcheck: false, lang, ariaLabel: 'Sua resposta' });
      input.oninput = () => set(input.value);
      input.onkeydown = (e) => { if (e.key === 'Enter' && !check.disabled) check.click(); };
      body.append(input);
    } else if (ex.type === 'build') {
      const line = el('div', { className: 'line' });
      const bank = el('div', { className: 'bank' });
      const sync = () => set([...line.children].map((c) => c.textContent).join(' '));
      ex.options.forEach((w) => {
        const b = button(w, () => { (b.parentNode === bank ? line : bank).append(b); sync(); });
        bank.append(b);
      });
      body.append(line, bank);
    } else {
      const opts = ex.options.map((o) => button(o, (e) => {
        opts.forEach((x) => x.classList.remove('on'));
        e.currentTarget.classList.add('on');
        set(o);
      }));
      body.append(...opts);
    }

    const grade = () => {
      const ok = L.normalize(answer) === L.normalize(ex.answer);
      body.inert = true;
      check.remove();
      if (ok) done++;
      else { missed.add(ex.id); queue.push(ex); }
      // vale a primeira tentativa: errar e acertar depois não adianta a revisão
      if (!ok || !missed.has(ex.id)) L.review(state, ex.id, ok);
      save();
      speak(ex.text);
      root.append(el('div', { className: ok ? 'feedback ok' : 'feedback bad', role: 'status' },
        el('p', { textContent: ok ? 'Certo!' : `Resposta: ${ex.answer}` }),
        button('Continuar', next, 'primary')));
    };

    root.replaceChildren(
      button('✕ Sair', () => home()),
      el('progress', { max: total, value: done }),
      el('h2', { textContent: titles[ex.type] }),
      body, check);
    if (ex.type === 'listen') speak(ex.text);
  };

  const finish = () => {
    const points = total + (missed.size ? 0 : 5);
    L.addXp(state, points);
    if (ui !== undefined) state.done[`${lang}:${ui}`] = (state.done[`${lang}:${ui}`] || 0) + 1;
    save();
    root.replaceChildren(
      el('img', { src: 'icon.svg', alt: '', width: 120, height: 120 }),
      el('h2', { textContent: 'Lição concluída!' }),
      el('p', { textContent: `+${points} XP · ${missed.size} frase(s) para reforçar` }),
      button('Voltar à trilha', () => home(), 'primary'));
  };
  next();
}

home();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
