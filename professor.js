// telas do professor de IA. A chave da API fica no servidor, nunca aqui
import { PROFESSOR_URL } from './config.js';

const PASSWORD = 'destiny-maple-senha-familia';
const NOTICE = 'O professor é uma inteligência artificial (Claude), não uma pessoa, e pode errar. O que você escreve é enviado à Anthropic para gerar a resposta e fica guardado por 30 dias para os responsáveis da família. Não escreva endereço, telefone, escola ou outros dados pessoais.';

export function professorUrl() {
  // no computador de desenvolvimento dá para apontar para um servidor de teste
  if (['localhost', '127.0.0.1'].includes(location.hostname)) {
    try { return localStorage.getItem('destiny-maple-professor-url') || PROFESSOR_URL; } catch {}
  }
  return PROFESSOR_URL;
}

async function post(path, body) {
  let response;
  try {
    response = await fetch(professorUrl() + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  } catch {
    throw new Error('Sem conexão com o professor. Verifique a internet.');
  }
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) { try { localStorage.removeItem(PASSWORD); } catch {} }
  if (!response.ok) throw new Error(data.error || 'O professor não respondeu. Tente de novo.');
  return data;
}

// grava a fala para o professor ouvir. Devolve null se o aparelho não grava
function recorder({ button, note, onaudio }) {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return null;
  let active = null;
  let keep = true;
  let busy = false;
  const label = () => { talk.textContent = active ? '⏹ Parar e enviar' : '🎤 Falar'; };
  const talk = button('🎤 Falar', async () => {
    if (active) return active.stop();
    if (busy) return;
    busy = true;
    window.speechSynthesis?.cancel(); // para não gravar a voz do professor
    note.textContent = '';
    keep = true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // a tela pode ter sido fechada enquanto o navegador pedia permissão
      if (!keep) return stream.getTracks().forEach((t) => t.stop());
      const rec = new MediaRecorder(stream);
      const chunks = [];
      const limit = setTimeout(() => rec.state === 'recording' && rec.stop(), 19000);
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        clearTimeout(limit);
        stream.getTracks().forEach((t) => t.stop());
        active = null;
        label();
        if (keep) onaudio(new Blob(chunks, { type: rec.mimeType }));
      };
      rec.start();
      active = rec;
      label();
    } catch {
      note.textContent = 'Não consegui usar o microfone. Libere o acesso nas configurações do navegador.';
    } finally {
      busy = false;
    }
  }, 'primary');
  const cancel = () => { keep = false; active?.stop(); };
  return { talk, cancel };
}

// converte a gravação do celular para WAV 16 kHz mono, o formato que o servidor aceita
export async function toWav(blob) {
  const context = new AudioContext();
  const source = await context.decodeAudioData(await blob.arrayBuffer());
  context.close();
  if (source.duration > 20) throw new Error('Gravação longa demais. Grave só a frase (até 20 segundos).');
  const rate = 16000;
  const offline = new OfflineAudioContext(1, Math.max(1, Math.ceil(source.duration * rate)), rate);
  const player = offline.createBufferSource();
  player.buffer = source;
  player.connect(offline.destination);
  player.start();
  const samples = (await offline.startRendering()).getChannelData(0);
  const view = new DataView(new ArrayBuffer(44 + samples.length * 2));
  const word = (at, t) => [...t].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  word(0, 'RIFF'); view.setUint32(4, 36 + samples.length * 2, true); word(8, 'WAVEfmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  word(36, 'data'); view.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 0x7fff, true));
  const bytes = new Uint8Array(view.buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

export function makeProfessor({ el, button, screen, player, profile, lang }) {
  const saved = () => { try { return localStorage.getItem(PASSWORD) || ''; } catch { return ''; } };
  const passwordField = () => {
    const input = el('input', { type: 'password', placeholder: 'Senha da família', autocomplete: 'current-password', ariaLabel: 'Senha da família', hidden: !!saved() });
    return input;
  };
  const ask = async (field, unit, extra, path = '/professor') => {
    const password = saved() || field.value;
    if (!password) { field.hidden = false; throw new Error('Digite a senha da família.'); }
    try {
      const data = await post(path, {
        password, lang: lang(), level: unit.level, unit: unit.title,
        profile: profile()?.id, name: profile()?.name, ...extra,
      });
      try { localStorage.setItem(PASSWORD, password); } catch {}
      field.hidden = true;
      return data.reply;
    } catch (e) {
      if (!saved()) field.hidden = false;
      throw e;
    }
  };
  const text = (content, cls = '') => el('article', { className: cls }, el('p', { className: 'text', textContent: content }));

  // botão + resposta, dentro da tela de redação
  function correction(unit, read) {
    const field = passwordField();
    const out = el('div', { role: 'status' });
    const send = button('🧑‍🏫 Pedir correção ao professor', async () => {
      if (!read().trim()) return out.replaceChildren(text('Escreva seu texto primeiro.'));
      send.disabled = true;
      out.replaceChildren(text('O professor está lendo…'));
      try {
        out.replaceChildren(text(await ask(field, unit, { mode: 'redacao', task: unit.write.task, text: read() })));
      } catch (e) {
        out.replaceChildren(text(e.message));
      }
      send.disabled = false;
    }, 'primary');
    return el('div', { className: 'body' }, el('small', { textContent: NOTICE }), field, send, out);
  }

  // aparece depois de gravar, na tela de treinar a fala
  function pronunciation(unit, phrase) {
    const field = passwordField();
    const out = el('div', { role: 'status' });
    let blob = null;
    const send = button('🧑‍🏫 Avaliar minha pronúncia', async () => {
      send.disabled = true;
      out.replaceChildren(text('O professor está ouvindo…'));
      try {
        const audio = await toWav(blob).catch((e) => {
          throw new Error(e.message.startsWith('Gravação') ? e.message : 'Não consegui ler a gravação. Grave de novo.');
        });
        out.replaceChildren(text(await ask(field, unit, { text: phrase, audio }, '/pronuncia')));
      } catch (e) {
        out.replaceChildren(text(e.message));
      }
      send.disabled = false;
    }, 'primary');
    const box = el('div', { className: 'body', hidden: true },
      el('small', { textContent: 'Ao avaliar, sua gravação é enviada à OpenAI (inteligência artificial, não uma pessoa; pode errar). O servidor do app não guarda o áudio; a avaliação fica 30 dias para os responsáveis. Não diga dados pessoais.' }),
      field, send, out);
    return { box, recorded: (recording) => { blob = recording; box.hidden = false; out.replaceChildren(); } };
  }

  // explicação de um erro da lição: automática se a senha já foi digitada neste aparelho
  function mistake(unit, extra) {
    const field = passwordField();
    const out = el('div', { role: 'status' });
    const run = async () => {
      send.hidden = true;
      out.replaceChildren(el('p', { textContent: 'O professor está explicando…' }));
      try {
        out.replaceChildren(el('p', { className: 'text', textContent: await ask(field, unit, { mode: 'erro', ...extra }) }));
      } catch (e) {
        out.replaceChildren(el('p', { textContent: e.message }));
        send.hidden = false;
      }
    };
    const send = button('🧑‍🏫 Explicar meu erro', run);
    const box = el('div', { className: 'body' }, field, send, out);
    if (saved()) run();
    else field.hidden = true;
    send.addEventListener('click', () => { if (!saved()) field.hidden = false; }, { capture: true });
    return box;
  }

  function chat(unit, back) {
    const history = [];
    const field = passwordField();
    const log = el('div', { role: 'log' });
    const input = el('textarea', { rows: 3, lang: lang(), ariaLabel: 'Sua mensagem', placeholder: 'Ou escreva aqui' });
    const note = el('p', { role: 'status' });
    const busy = (on) => {
      send.disabled = on;
      if (mic) mic.talk.disabled = on;
    };
    const turn = async (message, recording) => {
      busy(true);
      note.textContent = recording ? 'O professor está ouvindo…' : 'O professor está pensando…';
      try {
        const reply = recording
          ? await ask(field, unit, { mode: 'conversa', history, audio: await toWav(recording) }, '/pronuncia')
          : await ask(field, unit, { mode: 'conversa', history, text: message });
        // no áudio, o que o professor ouviu entra no histórico como a fala do aluno
        const said = recording ? reply.match(/^Ouvi:\s*(.+)$/m)?.[1] ?? '(fala em áudio)' : message;
        history.push({ role: 'user', content: said }, { role: 'assistant', content: reply });
        if (recording) log.append(el('audio', { controls: true, src: URL.createObjectURL(recording) }));
        else if (history.length > 2 || input.value) log.append(text(message, 'mine'));
        // antes de "---" vem a fala no idioma estudado: é o que se ouve
        log.append(text(reply), player(reply.split('\n---')[0], '🔊 Ouvir a resposta'));
        input.value = '';
        note.textContent = '';
      } catch (e) {
        note.textContent = e.message;
      }
      busy(false);
    };
    const send = button('Enviar texto', () => {
      mic?.cancel();
      const message = input.value.trim() || (history.length ? '' : 'Olá! Vamos começar.');
      if (message) turn(message);
    });
    const mic = recorder({ button, note, onaudio: (recording) => turn('', recording) });
    screen('Conversa com o professor', () => { mic?.cancel(); back(); },
      el('small', { textContent: mic ? `${NOTICE} No botão Falar, sua gravação é enviada à OpenAI, também uma inteligência artificial, e a transcrição vai à Anthropic; o servidor do app não guarda o áudio.` : NOTICE }),
      el('p', { textContent: `Tema: ${unit.title}. Toque em Enviar texto para o professor começar, ou em Falar.` }),
      field, log, ...(mic ? [mic.talk] : []), input, send, note);
  }

  // os pais veem as conversas; a senha deles não fica guardada no aparelho
  function history(back) {
    const field = el('input', { type: 'password', placeholder: 'Senha dos responsáveis', ariaLabel: 'Senha dos responsáveis' });
    const list = el('div', { role: 'status' });
    const open = button('Ver conversas', async () => {
      list.replaceChildren(text('Carregando…'));
      try {
        const { entries } = await post('/historico', { password: field.value });
        list.replaceChildren(...(entries.length ? entries.map((e) => text(
          `${e.flag ? '⚠️ ATENÇÃO — ' : ''}${e.name} · ${new Date(e.at).toLocaleString('pt-BR')} · ${e.mode}\n\n${e.mode === 'pronuncia' ? 'Frase lida' : 'Escreveu'}: ${e.text}\n\nProfessor: ${e.reply}`,
        )) : [text('Nenhuma conversa nos últimos 30 dias.')]));
      } catch (e) {
        list.replaceChildren(text(e.message));
      }
    }, 'primary');
    screen('Área dos responsáveis', back, field, open, list);
  }

  return { correction, chat, history, pronunciation, mistake };
}
