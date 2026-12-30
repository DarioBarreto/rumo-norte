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

// ditado no idioma da lição, sem trocar o teclado. Devolve null se o navegador não tiver
function microphone({ el, button, input, note, locale }) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return null;
  let active = null;
  const talk = button('🎤 Falar', () => {
    if (active) return active.stop();
    window.speechSynthesis?.cancel(); // para o microfone não ouvir o professor
    const before = input.value.trim();
    const rec = new Recognition();
    rec.lang = locale;
    rec.interimResults = true;
    rec.continuous = true;
    rec.onresult = (e) => {
      const said = [...e.results].map((r) => r[0].transcript.trim()).join(' ');
      input.value = [before, said].filter(Boolean).join(' ');
    };
    rec.onerror = (e) => {
      note.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed'
        ? 'Sem acesso ao microfone. Libere nas configurações ou use o microfone do teclado.'
        : 'Não entendi. Tente de novo ou use o microfone do teclado.';
    };
    rec.onend = () => { active = null; talk.textContent = '🎤 Falar'; };
    try {
      rec.start();
    } catch {
      note.textContent = 'O botão Falar não funcionou aqui. Use o microfone do teclado.';
      return;
    }
    active = rec;
    note.textContent = '';
    talk.textContent = '⏹ Parar';
  });
  // ao sair da tela ou enviar, o que chegar depois é descartado
  const cancel = () => {
    if (!active) return;
    active.onresult = active.onerror = null;
    active.abort();
    active = null;
    talk.textContent = '🎤 Falar';
  };
  return { talk, cancel };
}

export function makeProfessor({ el, button, screen, player, profile, lang }) {
  const saved = () => { try { return localStorage.getItem(PASSWORD) || ''; } catch { return ''; } };
  const passwordField = () => {
    const input = el('input', { type: 'password', placeholder: 'Senha da família', autocomplete: 'current-password', ariaLabel: 'Senha da família', hidden: !!saved() });
    return input;
  };
  const ask = async (field, unit, extra) => {
    const password = saved() || field.value;
    if (!password) { field.hidden = false; throw new Error('Digite a senha da família.'); }
    try {
      const data = await post('/professor', {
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

  function chat(unit, back) {
    const history = [];
    const field = passwordField();
    const log = el('div', { role: 'log' });
    const input = el('textarea', { rows: 3, lang: lang(), ariaLabel: 'Sua mensagem', placeholder: 'Escreva ou use o microfone do teclado' });
    const note = el('p', { role: 'status' });
    const turn = async (message) => {
      send.disabled = true;
      note.textContent = 'O professor está pensando…';
      try {
        const reply = await ask(field, unit, { mode: 'conversa', history, text: message });
        history.push({ role: 'user', content: message }, { role: 'assistant', content: reply });
        if (history.length > 2 || input.value) log.append(text(message, 'mine'));
        // antes de "---" vem a fala no idioma estudado: é o que se ouve
        log.append(text(reply), player(reply.split('\n---')[0], '🔊 Ouvir a resposta'));
        input.value = '';
        note.textContent = '';
      } catch (e) {
        note.textContent = e.message;
      }
      send.disabled = false;
    };
    const send = button('Enviar', () => {
      mic?.cancel();
      const message = input.value.trim() || (history.length ? '' : 'Olá! Vamos começar.');
      if (message) turn(message);
    }, 'primary');
    const mic = microphone({ el, button, input, note, locale: lang() === 'fr' ? 'fr-CA' : 'en-CA' });
    screen('Conversa com o professor', () => { mic?.cancel(); back(); },
      el('small', { textContent: mic ? `${NOTICE} No botão Falar, o navegador pode enviar o áudio à Apple ou ao Google para transcrever.` : NOTICE }),
      el('p', { textContent: `Tema: ${unit.title}. Toque em Enviar para o professor começar.` }),
      field, log, input, ...(mic ? [mic.talk] : []), send, note);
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
          `${e.flag ? '⚠️ ATENÇÃO — ' : ''}${e.name} · ${new Date(e.at).toLocaleString('pt-BR')} · ${e.mode}\n\nEscreveu: ${e.text}\n\nProfessor: ${e.reply}`,
        )) : [text('Nenhuma conversa nos últimos 30 dias.')]));
      } catch (e) {
        list.replaceChildren(text(e.message));
      }
    }, 'primary');
    screen('Área dos responsáveis', back, field, open, list);
  }

  return { correction, chat, history };
}
