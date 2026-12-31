import { COURSES, LEVELS } from './content.js';
import * as L from './logic.js';
import { LEGACY, LEGACY_UNITS } from './legacy.js';
import { makeProfessor, professorUrl } from './professor.js';

const KEY = 'rumo-norte';
const VERSION = 15;
let openLevel; // nível que você abriu por último
const PROFILES = KEY + '-perfis';
let profiles = { list: [], current: null };
let state, lang;
try { profiles = { ...profiles, ...JSON.parse(localStorage.getItem(PROFILES) || '{}') }; } catch {}
const me = () => profiles.list.find((p) => p.id === profiles.current);
const store = () => L.storageKey(KEY, profiles.current);
function load() {
  state = L.newState();
  lang = 'en';
  openLevel = undefined;
  try {
    state = { ...state, ...JSON.parse(localStorage.getItem(store()) || '{}') };
    lang = localStorage.getItem(store() + '-lang') || 'en';
    state = L.migrate(state, LEGACY, LEGACY_UNITS);
  } catch {}
}
const save = () => {
  try { localStorage.setItem(store(), JSON.stringify(state)); localStorage.setItem(store() + '-lang', lang); } catch {}
};
const saveProfiles = () => {
  try { localStorage.setItem(PROFILES, JSON.stringify(profiles)); } catch {}
};
load();

const root = document.querySelector('#app');
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
const button = (label, onclick, cls = '') => el('button', { type: 'button', textContent: label, onclick, className: cls });

let turn = 0; // muda a cada novo pedido, para encerrar a fala anterior
let utterance; // guardado para o navegador não descartar antes do fim

function hush() {
  turn++;
  if (!('speechSynthesis' in window)) return;
  // só cancela se houver fala em andamento: alguns celulares engolem a repetição
  if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
}

function say(text, rate, onend) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  const voice = COURSES[lang].voice;
  u.lang = voice;
  u.voice = speechSynthesis.getVoices().find((v) => v.lang === voice) ?? null;
  u.rate = rate;
  u.onend = onend ?? null;
  utterance = u;
  speechSynthesis.speak(u);
}

function speak(text) {
  hush();
  say(text, 0.85);
}

// muitas vozes ignoram a velocidade: fala palavra por palavra, com silêncio entre elas
function speakSlowly(text) {
  hush();
  const mine = turn;
  const list = L.words(text);
  const step = (i) => {
    if (mine !== turn || i >= list.length) return;
    say(list[i], 0.6, () => setTimeout(() => step(i + 1), 700));
  };
  step(0);
}

// pode tocar quantas vezes quiser, em velocidade normal ou devagar
const player = (text, label = '🔊 Ouvir') => el('div', { className: 'player' },
  button(label, () => speak(text)),
  button('🐢 Devagar', () => speakSlowly(text)));

const refs = () => COURSES[lang].units.flatMap((u) => u.items.map((item) => ({ id: `${lang}:${item[0]}`, item, unit: u.id })));

function home(tab = 'trail') {
  hush();
  const due = L.dueIds(state, lang);
  const xp = L.todayXp(state);
  root.replaceChildren(
    el('header', {},
      el('img', { src: 'icon.svg', alt: '', width: 44, height: 44 }),
      el('div', { className: 'label' },
        el('h1', { textContent: 'Destiny Maple' }),
        button(`👤 ${me()?.name ?? 'Perfil'}`, who, 'who')),
      el('span', { className: 'chip', textContent: `🔥 ${L.liveStreak(state)}`, title: 'Dias seguidos' })),
    el('nav', {},
      ...Object.entries(COURSES).map(([id, c]) => button(c.name, () => { lang = id; openLevel = undefined; save(); home(); }, tab === 'trail' && id === lang ? 'on' : '')),
      button('Canadá', () => home('canada'), tab === 'canada' ? 'on' : '')),
  );
  if (tab === 'canada') return root.append(canada());

  const all = COURSES[lang].units;
  const isDone = (u) => state.done[`${lang}:${u.id}`];
  // a próxima unidade é a primeira ainda não feita
  const next = all.find((u) => !isDone(u)) ?? all.at(-1);
  const inLevel = all.filter((u) => u.level === next.level);
  root.append(el('section', { className: 'hero' },
    el('small', { textContent: `Continuar · ${next.level}` }),
    el('h2', { textContent: next.title }),
    el('progress', { max: inLevel.length, value: inLevel.filter(isDone).length, ariaLabel: `Progresso no nível ${next.level}` }),
    button('Abrir unidade', () => { openLevel = next.level; intro(next); }, 'primary'),
    el('div', { className: 'stats' },
      el('span', { textContent: `${state.xp} XP` }),
      el('span', { textContent: `Meta de hoje: ${Math.min(xp, L.GOAL)}/${L.GOAL}` }))));
  if (due.length) root.append(button(`Revisar ${due.length} frase(s)`, () => lesson(refs().filter((r) => due.includes(r.id)).slice(0, 10)), 'primary'));

  LEVELS.forEach((level) => {
    const units = all.filter((u) => u.level === level);
    if (!units.length) return; // inglês não tem B2
    const box = el('details', { open: level === (openLevel ?? next.level) },
      el('summary', { textContent: `${level} · ${units.filter(isDone).length}/${units.length} unidades` }));
    box.ontoggle = () => { if (box.open) openLevel = level; };
    units.forEach((u, i) => {
      const times = isDone(u) || 0;
      box.append(el('button', { type: 'button', className: times ? 'unit row done' : 'unit row', onclick: () => { openLevel = level; intro(u); } },
        el('span', { className: 'badge', textContent: times ? '✓' : String(i + 1) }),
        el('span', { className: 'label' },
          el('b', { textContent: u.title }),
          el('small', { textContent: times ? `${times} lição(ões) feita(s)` : 'Nova' }))));
    });
    root.append(box);
  });
  root.append(el('small', { className: 'version', textContent: `Versão ${VERSION}` }));
}

function canada() {
  const card = (title, ...lines) => el('article', {}, el('h2', { textContent: title }), ...lines.map((t) => el('p', { textContent: t })));
  return el('div', {},
    card('Francês: sua maior vantagem', 'Exames aceitos: TEF Canada ou TCF Canada. DELF e DALF não valem para o Express Entry.', 'A categoria francesa pede NCLC 7 nas quatro habilidades (ouvir, falar, ler e escrever).'),
    card('Inglês', 'Exames: CELPIP-General, IELTS General Training ou PTE Core.', 'Com francês NCLC 7, ter CLB 5 ou mais em inglês aumenta o bônus de pontos.'),
    card('Atenção', 'Resultados valem 2 anos. Regras e notas mudam: confirme em canada.ca antes de agendar um exame.'));
}

// quem está usando este aparelho
function who() {
  hush();
  const first = !profiles.list.length;
  const input = el('input', { maxLength: 20, placeholder: 'Nome', autocomplete: 'off', ariaLabel: 'Nome do novo perfil' });
  const add = () => {
    if (!input.value.trim()) return;
    profiles = L.addProfile(profiles, input.value);
    saveProfiles(); load(); home();
  };
  input.onkeydown = (e) => { if (e.key === 'Enter') add(); };
  root.replaceChildren(
    el('h2', { textContent: first ? 'Como você se chama?' : 'Quem vai estudar?' }),
    ...profiles.list.map((p) => button(p.name, () => { profiles.current = p.id; saveProfiles(); load(); home(); }, p.id === profiles.current ? 'on' : '')),
    el('p', { textContent: first ? 'Cada pessoa tem sua trilha, XP, sequência e revisão.' : 'Novo perfil:' }),
    input,
    button(first ? 'Começar' : 'Criar perfil', add, 'primary'),
    ...(first ? [] : [
      button('Mudar meu nome', () => {
        const name = prompt('Novo nome', me()?.name)?.trim().slice(0, 20);
        if (name) { me().name = name; saveProfiles(); who(); }
      }),
      ...(professorUrl() ? [button('Área dos responsáveis', () => professor.history(who))] : []),
      button('← Voltar', () => home()),
    ]),
  );
  scrollTo(0, 0);
}

const screen = (title, back, ...kids) => {
  hush();
  root.replaceChildren(button('← Voltar', back), el('h2', { textContent: title }), ...kids);
  scrollTo(0, 0);
};
const phrase = ([text, pt]) => el('button', { type: 'button', className: 'unit', onclick: () => speak(text) },
  el('b', { textContent: `🔊 ${text}` }), el('small', { textContent: pt }));

function intro(unit) {
  const mine = refs().filter((r) => r.unit === unit.id);
  const back = () => intro(unit);
  screen(unit.title, () => home(),
    el('article', {}, el('p', { textContent: unit.grammar })),
    button('Lição 1 (frases 1–10)', () => lesson(mine.slice(0, 10), unit.id), 'primary'),
    button('Lição 2 (frases 11–20)', () => lesson(mine.slice(10), unit.id), 'primary'),
    button('💬 Diálogo', () => screen('Diálogo', back,
      el('p', { textContent: 'Toque em cada fala para ouvir.' }), ...unit.talk.map(phrase))),
    button('📖 Leitura', () => reading(unit, back)),
    button('🎙 Treinar a fala', () => speaking(unit, back)),
    ...(professorUrl() ? [button('🧑‍🏫 Conversar com o professor', () => professor.chat(unit, back))] : []),
    ...(unit.listen ? [button('🎧 Compreensão oral', () => listening(unit, back))] : []),
    ...(unit.write ? [button('✍️ Redação', () => writing(unit, back))] : []),
    el('h2', { textContent: 'Frases da unidade' }),
    ...unit.items.map(phrase),
  );
}

function reading(unit, back) {
  const { text, q, options } = unit.read;
  const result = el('p', { role: 'status' });
  screen('Leitura', back,
    el('p', { className: 'prompt', textContent: text, lang }),
    el('p', { textContent: q }),
    ...L.shuffle(options).map((o) => button(o, () => {
      result.textContent = o === options[0] ? 'Certo!' : 'Ainda não. Leia de novo.';
    })),
    result,
    player(text, '🔊 Ouvir o texto'));
}

// como nos exames: o texto só aparece depois da resposta
function listening(unit, back) {
  const { text, q, options } = unit.listen;
  const result = el('div', { role: 'status', className: 'body' });
  const choices = L.shuffle(options).map((o) => button(o, () => {
    choices.forEach((c) => { c.disabled = true; });
    result.replaceChildren(
      el('p', { textContent: o === options[0] ? 'Certo!' : `Resposta: ${options[0]}` }),
      el('p', { textContent: text, lang }));
  }));
  screen('Compreensão oral', back,
    el('p', { textContent: 'No exame, muitas vezes se ouve uma única vez. Tente assim primeiro.' }),
    player(text, '🔊 Ouvir'),
    el('p', { className: 'prompt', textContent: q }),
    ...choices, result);
}

// sem nota automática: o rascunho fica salvo e você compara com o modelo
function writing(unit, back) {
  const { task, model } = unit.write;
  const id = `${store()}-texto:${lang}:${unit.id}`;
  const area = el('textarea', { rows: 8, lang, spellcheck: false, ariaLabel: 'Seu texto' });
  const count = el('small');
  try { area.value = localStorage.getItem(id) || ''; } catch {}
  const update = () => { count.textContent = `${area.value.split(/\s+/).filter(Boolean).length} palavra(s)`; };
  area.oninput = () => { update(); try { localStorage.setItem(id, area.value); } catch {} };
  update();
  const answer = el('article', { hidden: true },
    el('p', { textContent: model, lang }),
    player(model, '🔊 Ouvir o modelo'),
    el('p', { textContent: 'Compare: respondi a tudo o que foi pedido? Usei cumprimento e despedida quando cabia? Os verbos estão no tempo certo? Liguei as ideias?' }));
  screen('Redação', back,
    el('p', { textContent: task }),
    area, count,
    ...(professorUrl() ? [professor.correction(unit, () => area.value)] : []),
    button('Ver um modelo', () => { answer.hidden = false; }),
    answer);
}

// sem nota automática: você ouve o modelo, grava e compara
function speaking(unit, back) {
  const list = [...unit.talk, ...L.shuffle(unit.items).slice(0, 6)];
  let i = 0;
  let recorder = null;
  const stop = () => { if (recorder?.state === 'recording') recorder.stop(); };
  const show = () => {
    const [text, pt] = list[i];
    const audio = el('audio', { controls: true, hidden: true });
    const note = el('p', { role: 'status' });
    const assess = professorUrl() ? professor.pronunciation(unit, text) : null;
    const rec = button('⏺ Gravar', async () => {
      if (recorder?.state === 'recording') return stop();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => chunks.push(e.data);
        recorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          const recording = new Blob(chunks, { type: recorder.mimeType });
          audio.src = URL.createObjectURL(recording);
          assess?.recorded(recording);
          audio.hidden = false;
          rec.textContent = '⏺ Gravar de novo';
        };
        recorder.start();
        rec.textContent = '⏹ Parar';
      } catch {
        note.textContent = 'Não consegui usar o microfone. Libere o acesso nas configurações do navegador.';
      }
    }, 'primary');
    screen(`Fala ${i + 1}/${list.length}`, () => { stop(); back(); },
      el('p', { className: 'prompt', textContent: text, lang }),
      el('p', { textContent: pt }),
      player(text, '🔊 Ouvir o modelo'),
      rec, audio, note,
      ...(assess ? [assess.box] : []),
      button(i + 1 < list.length ? 'Próxima' : 'Terminar', () => { stop(); if (++i < list.length) show(); else back(); }));
  };
  show();
}

function lesson(list, unit) {
  const queue = L.buildExercises(list, refs().map((r) => r.item));
  const total = queue.length;
  const missed = new Set();
  let done = 0;

  const next = () => {
    hush();
    const ex = queue.shift();
    if (!ex) return finish();
    let answer = '';
    const check = button('Verificar', () => grade(), 'primary');
    check.disabled = true;
    const set = (v) => { answer = v; check.disabled = !v.trim(); };
    const body = el('div', { className: 'body' });
    const titles = { meaning: 'O que significa?', listen: 'Ouça e escolha o significado', build: 'Monte a frase', write: 'Escreva no idioma' };

    if (ex.type === 'listen') body.append(player(ex.text, '🔊 Ouvir (quantas vezes quiser)'));
    else if (ex.type === 'meaning') body.append(player(ex.text, `🔊 ${ex.text}`));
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
        ...(ok ? [el('p', { textContent: 'Certo!' })] : correction(ex, answer)),
        player(ex.text, '🔊 Ouvir de novo'),
        button('Continuar', next, 'primary')));
    };

    root.replaceChildren(
      button('✕ Sair', () => home()),
      el('progress', { max: total, value: done }),
      el('h2', { textContent: titles[ex.type] }),
      body, check);
    if (ex.type === 'listen') speak(ex.text);
  };

  // forma correta, o que você respondeu e a explicação do professor
  const correction = (ex, answer) => {
    const typed = ex.type === 'build' || ex.type === 'write';
    const right = typed
      ? L.diffWords(answer, ex.answer).flatMap((w) => [w.ok ? w.word : el('mark', { textContent: w.word }), ' '])
      : [ex.answer];
    const unit = COURSES[lang].units.find((u) => u.items.some((i) => i[0] === ex.text));
    return [
      el('p', {}, el('b', { textContent: 'Correto: ' }), ...right),
      el('p', { textContent: `Você respondeu: ${answer}` }),
      ...(typed ? [] : [el('p', { textContent: `“${ex.text}” significa “${ex.answer}”.` })]),
      ...(professorUrl() && unit ? [professor.mistake(unit, { text: answer, expected: ex.answer, phrase: ex.text })] : []),
    ];
  };

  const finish = () => {
    const points = total + (missed.size ? 0 : 5);
    L.addXp(state, points);
    if (unit) state.done[`${lang}:${unit}`] = (state.done[`${lang}:${unit}`] || 0) + 1;
    save();
    root.replaceChildren(
      el('img', { src: 'icon.svg', alt: '', width: 120, height: 120 }),
      el('h2', { textContent: 'Lição concluída!' }),
      el('p', { textContent: `+${points} XP · ${missed.size} frase(s) para reforçar` }),
      button('Voltar à trilha', () => home(), 'primary'));
  };
  next();
}

const professor = makeProfessor({ el, button, screen, player, profile: () => me(), lang: () => lang });

if (profiles.list.length) home();
else who();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
