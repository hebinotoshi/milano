// [Italian, katakana, English, Japanese]
const M = [
  {
    id: 'sounds', t: 'Sounds & pronunciation', min: 15, mode: 'ka',
    tip: 'Italian vowels are the same as Japanese あいうえお. Double consonants work like っ.',
    c: [
      ['ciao', 'チャオ', 'ci = “cha”, ce = “che”', 'ci/ce = チ/チェ'],
      ['chi', 'キ', 'ch = “k” before e/i', 'ch = k の音'],
      ['gnocchi', 'ニョッキ', 'gn = “ny”, double c = っ', 'gn = ニャ行'],
      ['famiglia', 'ファミーリャ', 'gli = “lyi”', 'gli = リ'],
      ['pizza', 'ピッツァ', 'zz = “tts”, held like っ', 'zz = ッツ'],
      ['grazie', 'グラッツィエ', 'z = “ts”', 'z = ツ'],
      ['caffè', 'カッフェ', 'Double letters are held longer', '二重子音は促音'],
      ['buongiorno', 'ブオンジョルノ', 'g before i/e = “j”', 'gi/ge = ジ/ジェ']
    ]
  },
  {
    id: 'greet', t: 'Greetings & politeness', min: 15,
    tip: 'Use buongiorno until lunch, buonasera after about 5pm. Ciao is only for friends.',
    c: [
      ['Buongiorno', 'ブオンジョルノ', 'Good morning / hello', 'おはよう・こんにちは'],
      ['Buonasera', 'ブオナセーラ', 'Good evening', 'こんばんは'],
      ['Ciao', 'チャオ', 'Hi / bye (casual)', 'やあ・じゃあね'],
      ['Arrivederci', 'アッリヴェデルチ', 'Goodbye', 'さようなら'],
      ['Per favore', 'ペル ファヴォーレ', 'Please', 'お願いします'],
      ['Grazie', 'グラッツィエ', 'Thank you', 'ありがとう'],
      ['Prego', 'プレーゴ', 'You’re welcome', 'どういたしまして'],
      ['Scusi', 'スクーズィ', 'Excuse me (formal)', 'すみません'],
      ['Mi dispiace', 'ミ ディスピアーチェ', 'I’m sorry', 'ごめんなさい']
    ]
  },
  {
    id: 'intro', t: 'Introducing yourself', min: 15,
    tip: 'Lei is the formal “you”. Use it with clients and colleagues you don’t know.',
    c: [
      ['Piacere', 'ピアチェーレ', 'Nice to meet you', 'はじめまして'],
      ['Mi chiamo…', 'ミ キアーモ', 'My name is…', '私の名前は…です'],
      ['Sono giapponese', 'ソーノ ジャッポネーゼ', 'I am Japanese', '私は日本人です'],
      ['Come sta?', 'コメ スタ', 'How are you? (formal)', 'お元気ですか？'],
      ['Sto bene, grazie', 'ストー ベーネ グラッツィエ', 'I’m fine, thank you', '元気です、ありがとう'],
      ['Parla inglese?', 'パルラ イングレーゼ', 'Do you speak English?', '英語を話せますか？'],
      ['Non capisco', 'ノン カピスコ', 'I don’t understand', 'わかりません'],
      ['Può ripetere, per favore?', 'プオ リペーテレ ペル ファヴォーレ', 'Can you repeat, please?', 'もう一度お願いします'],
      ['Più lentamente, per favore', 'ピウ レンタメンテ', 'More slowly, please', 'もっとゆっくりお願いします']
    ]
  },
  {
    id: 'num', t: 'Numbers, time & prices', min: 15,
    tip: 'Italians write time as 14:30 and say “le due e mezza” in speech.',
    c: [
      ['uno', 'ウーノ', 'one (1)', '1'], ['due', 'ドゥーエ', 'two (2)', '2'], ['tre', 'トレ', 'three (3)', '3'],
      ['quattro', 'クアットロ', 'four (4)', '4'], ['cinque', 'チンクエ', 'five (5)', '5'], ['sei', 'セーイ', 'six (6)', '6'],
      ['sette', 'セッテ', 'seven (7)', '7'], ['otto', 'オット', 'eight (8)', '8'], ['nove', 'ノーヴェ', 'nine (9)', '9'],
      ['dieci', 'ディエーチ', 'ten (10)', '10'], ['venti', 'ヴェンティ', 'twenty (20)', '20'], ['cento', 'チェント', 'one hundred (100)', '100'],
      ['Quanto costa?', 'クアント コスタ', 'How much is it?', 'いくらですか？'],
      ['Che ore sono?', 'ケ オーレ ソーノ', 'What time is it?', '今何時ですか？'],
      ['Alle tre', 'アッレ トレ', 'At three o’clock', '3時に']
    ]
  },
  {
    id: 'cafe', t: 'Café & restaurant', min: 20,
    tip: 'Cappuccino is a morning drink. After lunch, order un caffè (espresso). Standing at the bar is cheaper.',
    c: [
      ['Un caffè, per favore', 'ウン カッフェ ペル ファヴォーレ', 'An espresso, please', 'エスプレッソをお願いします'],
      ['Vorrei…', 'ヴォッレイ', 'I would like…', '…をお願いします'],
      ['Un tavolo per due', 'ウン ターヴォロ ペル ドゥーエ', 'A table for two', '2名のテーブルを'],
      ['Il menù, per favore', 'イル メヌー', 'The menu, please', 'メニューをお願いします'],
      ['Acqua naturale / frizzante', 'アックア ナトゥラーレ / フリッザンテ', 'Still / sparkling water', '水（炭酸なし/あり）'],
      ['Sono vegetariano', 'ソーノ ヴェジェタリアーノ', 'I’m vegetarian', 'ベジタリアンです'],
      ['Buon appetito', 'ブオン アッペティート', 'Enjoy your meal', '召し上がれ'],
      ['Il conto, per favore', 'イル コント', 'The bill, please', 'お会計をお願いします'],
      ['Era buonissimo', 'エーラ ブオニッシモ', 'It was delicious', 'とても美味しかった']
    ]
  },
  {
    id: 'city', t: 'Getting around Milan', min: 15,
    tip: 'Validate your ticket at the metro gate. Milan has lines M1 to M5.',
    c: [
      ['Dov’è la stazione?', 'ドヴェ ラ スタツィオーネ', 'Where is the station?', '駅はどこですか？'],
      ['Dov’è il bagno?', 'ドヴェ イル バーニョ', 'Where is the toilet?', 'トイレはどこですか？'],
      ['a destra', 'ア デストラ', 'to the right', '右へ'],
      ['a sinistra', 'ア シニーストラ', 'to the left', '左へ'],
      ['sempre dritto', 'センプレ ドリット', 'straight ahead', 'まっすぐ'],
      ['Un biglietto, per favore', 'ウン ビッリエット', 'One ticket, please', '切符を1枚ください'],
      ['la metropolitana', 'ラ メトロポリターナ', 'the metro', '地下鉄'],
      ['Quanto dista?', 'クアント ディスタ', 'How far is it?', 'どのくらい離れていますか？'],
      ['Mi sono perso', 'ミ ソーノ ペルソ', 'I’m lost', '道に迷いました']
    ]
  },
  {
    id: 'hotel', t: 'Hotel & check-in', min: 15,
    tip: 'Breakfast in Italian hotels is usually included (colazione inclusa). Ask for the Wi-Fi password at check-in.',
    c: [
      ['Ho una prenotazione', 'オ ウーナ プレノタツィオーネ', 'I have a reservation', '予約があります'],
      ['a nome di…', 'ア ノーメ ディ', 'under the name of…', '…の名前で'],
      ['la chiave', 'ラ キアーヴェ', 'the key / keycard', '鍵'],
      ['A che ora è la colazione?', 'ア ケ オーラ エ ラ コラツィオーネ', 'What time is breakfast?', '朝食は何時ですか？'],
      ['Qual è la password del Wi-Fi?', 'クアル エ ラ パスワード デル ワイファイ', 'What is the Wi-Fi password?', 'Wi-Fiのパスワードは何ですか？'],
      ['Il check-out è alle…', 'イル チェックアウト エ アッレ', 'Check-out is at…', 'チェックアウトは…時です'],
      ['Posso lasciare i bagagli?', 'ポッソ ラシャーレ イ バガーリ', 'Can I leave my luggage?', '荷物を預けられますか？'],
      ['Non funziona l’aria condizionata', 'ノン フンツィオーナ ラリア コンディツィオナータ', 'The air conditioning doesn’t work', 'エアコンが動きません']
    ]
  },
  {
    id: 'shop', t: 'Shopping & tax-free', min: 15,
    tip: 'Milan is famous for fashion. Always say buongiorno when entering a small shop.',
    c: [
      ['Sto solo guardando', 'スト ソーロ グアルダンド', 'I’m just looking', '見ているだけです'],
      ['Posso provarlo?', 'ポッソ プロヴァルロ', 'Can I try it on?', '試着してもいいですか？'],
      ['Avete una taglia più grande?', 'アヴェーテ ウーナ ターリャ ピウ グランデ', 'Do you have a bigger size?', 'もっと大きいサイズはありますか？'],
      ['più piccola', 'ピウ ピッコラ', 'smaller', 'もっと小さい'],
      ['Posso pagare con la carta?', 'ポッソ パガーレ コン ラ カルタ', 'Can I pay by card?', 'カードで払えますか？'],
      ['Lo scontrino, per favore', 'ロ スコントリーノ', 'The receipt, please', 'レシートをお願いします'],
      ['Fa il tax-free?', 'ファ イル タックスフリー', 'Do you do tax-free?', '免税手続きはできますか？']
    ]
  },
  {
    id: 'work', t: 'Meetings & work', min: 15,
    tip: 'Italians shake hands and keep eye contact. Meetings often start a little late.',
    c: [
      ['Ho un appuntamento con…', 'オ ウン アッポンタメント コン', 'I have an appointment with…', '…と約束があります'],
      ['la riunione', 'ラ リウニオーネ', 'the meeting', '会議'],
      ['Ecco il mio biglietto da visita', 'エッコ イル ミーオ ビッリエット ダ ヴィーズィタ', 'Here is my business card', '私の名刺です'],
      ['Piacere di conoscerLa', 'ピアチェーレ ディ コノシェルラ', 'Pleased to meet you (formal)', 'お目にかかれて光栄です'],
      ['Lavoro per…', 'ラヴォーロ ペル', 'I work for…', '…で働いています'],
      ['Le mando un’email', 'レ マンド ウン イーメイル', 'I’ll send you an email', 'メールをお送りします'],
      ['Sono in ritardo', 'ソーノ イン リタルド', 'I’m running late', '遅れています'],
      ['A presto', 'ア プレスト', 'See you soon', 'また近いうちに'],
      ['Buona giornata', 'ブオナ ジョルナータ', 'Have a nice day', '良い一日を']
    ]
  },
  {
    id: 'emerg', t: 'Emergencies & pharmacy', min: 10,
    tip: 'The European emergency number is 112. Look for a green cross sign for a farmacia (pharmacy).',
    c: [
      ['Aiuto!', 'アイウート', 'Help!', '助けて！'],
      ['Chiami un’ambulanza!', 'キアーミ ウナンブランツァ', 'Call an ambulance!', '救急車を呼んでください！'],
      ['Ho bisogno di un medico', 'オ ビゾーニョ ディ ウン メディコ', 'I need a doctor', '医者が必要です'],
      ['Dov’è la farmacia?', 'ドヴェ ラ ファルマチーア', 'Where is the pharmacy?', '薬局はどこですか？'],
      ['Non mi sento bene', 'ノン ミ セント ベーネ', 'I don’t feel well', '気分が悪いです'],
      ['Ho perso il passaporto', 'オ ペルソ イル パッサポルト', 'I lost my passport', 'パスポートをなくしました'],
      ['la polizia', 'ラ ポリツィーア', 'the police', '警察']
    ]
  },
  {
    id: 'final', t: 'Final review', min: 10,
    tip: 'Ten questions from every module. Aim for 8 or more.',
    c: []
  }
];

const totalMin = M.reduce((sum, m) => sum + m.min, 0);
const totalClock = totalMin >= 60 ? `${Math.floor(totalMin / 60)}h ${totalMin % 60 ? totalMin % 60 + 'm' : ''}`.trim() : `${totalMin} min`;
const all = M.slice(0, -1).flatMap(m => m.c.map(c => ({ c, m })));
const S = { v: 'home', m: null, q: [], i: 0, n: 0, pick: null, done: {} };
const $ = s => document.querySelector(s), app = $('#app');
const sh = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

// --- Speech & Italian Voice Selection ---
let itVoice = null;
let voicesLoaded = false;

function findItalianVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = speechSynthesis.getVoices();
  if (voices.length) voicesLoaded = true;
  // Prefer exact it-IT match, then any Italian variant
  const exact = voices.find(v => v.lang.toLowerCase() === 'it-it');
  const anyIt = voices.find(v => v.lang.toLowerCase().startsWith('it'));
  itVoice = exact || anyIt || null;
  return itVoice;
}

if ('speechSynthesis' in window) {
  findItalianVoice();
  speechSynthesis.onvoiceschanged = () => {
    findItalianVoice();
    if (S.v === 'learn') render();
  };
}

function normalizeForSpeech(t) {
  return t.replace(/…/g, '').replace(/\s*\/\s*/g, ', ').trim();
}

function showAudioNotice(msg) {
  let el = $('#audio-notice');
  if (!el) {
    el = document.createElement('div');
    el.id = 'audio-notice';
    el.className = 'tip';
    el.style.fontSize = '14px';
    app.prepend(el);
  }
  el.textContent = msg;
}

// Optional local audio fallback: place MP3s in audio/<module-id>/<index>.mp3
const speak = (t, modId, idx) => {
  const cleanText = normalizeForSpeech(t);

  const playTTS = () => {
    if (!('speechSynthesis' in window)) {
      showAudioNotice('⚠️ Speech synthesis is not supported in this browser.');
      return;
    }
    const voice = findItalianVoice();
    if (!voice) {
      showAudioNotice('⚠️ No Italian (it-IT) voice installed on this device. Install an Italian voice in your OS/browser settings for accurate pronunciation.');
      return;
    }
    try {
      const u = new SpeechSynthesisUtterance(cleanText);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = .85;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) {}
  };

  if (modId != null && idx != null) {
    const audio = new Audio(`audio/${modId}/${idx}.mp3`);
    audio.play().catch(playTTS);
  } else {
    playTTS();
  }
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function build(m) {
  const pool = m.id === 'final' ? sh(all).slice(0, 10) : sh(m.c.map((c, idx) => ({ c, m, idx }))).slice(0, 6);
  return pool.map((p, k) => {
    const c = p.c, own = p.m.c, mode = p.m.mode || (k % 2 ? 'b' : 'a');
    const o = x => mode === 'ka' ? x[1] : mode === 'a' ? x[2] : x[0];
    const dis = sh(own.filter(x => x !== c && o(x) !== o(c))).slice(0, 3);
    const opts = sh([c, ...dis]).map(x => ({ t: o(x), ok: x === c }));
    const pr = mode === 'ka' ? ['How do you read this?', c[0]] : mode === 'a' ? ['What does this mean?', c[0]] : ['How do you say this in Italian?', c[2] + ' / ' + c[3]];
    const idx = p.idx != null ? p.idx : own.indexOf(c);
    return { l: pr[0], p: pr[1], opts, c, say: c[0], modId: p.m.id, idx };
  });
}

function go(v, m) {
  S.v = v;
  if (m) S.m = m;
  render();
  scrollTo(0, 0);
}

function start(m) {
  S.q = build(m);
  S.i = 0;
  S.n = 0;
  S.pick = null;
  go('quiz');
}

function render() {
  const m = S.m, b = $('#back');
  b.hidden = S.v === 'home';
  $('#title').textContent = S.v === 'home' ? 'Italiano per Milano' : m.t;
  $('#clock').textContent = S.v === 'home' ? totalClock : m.min + ' min';
  if (S.v === 'home') return home();
  if (S.v === 'learn') return learn();
  if (S.v === 'quiz') return quiz();
  result();
}

function home() {
  let t = 0, n = Object.keys(S.done).length;
  app.innerHTML = `<div class="hero"><h2>Buon viaggio!</h2><p>A practical path of basic Italian for work in Milan. Learn the phrases, then take a short quiz at each step.</p></div>
  <div class="bar"><i style="width:${n / M.length * 100}%"></i></div>` + M.map((m, k) => {
    const s = t; t += m.min; const d = S.done[m.id];
    return `<button class="card step ${d != null ? 'done' : ''}" data-k="${k}"><span class="dot">${d != null ? '✓' : k + 1}</span><span><b>${m.t}</b><small>${s}–${t} min · ${m.id === 'final' ? '10 questions' : m.c.length + ' phrases'}</small></span><span class="score">${d != null ? d + '/' + (m.id === 'final' ? 10 : 6) : ''}</span></button>`;
  }).join('');
  app.querySelectorAll('.step').forEach(e => e.onclick = () => {
    const m = M[e.dataset.k];
    m.id === 'final' ? start(m) : go('learn', m);
  });
}

function learn() {
  const m = S.m;
  const noVoiceBanner = voicesLoaded && !itVoice
    ? `<div class="tip" style="font-size:14px">⚠️ No Italian (it-IT) voice found on this device. Install an Italian voice in your OS/browser settings so pronunciation isn't skipped or read in English.</div>`
    : '';
  app.innerHTML = noVoiceBanner +
    `<span class="chip">${m.min} min</span><span class="chip">${m.c.length} phrases</span><div class="tip">💡 ${m.tip}</div>` +
    m.c.map((c, k) => `<div class="card ph"><div><div class="it">${esc(c[0])}</div><div class="ka">${c[1]}</div><div>${esc(c[2])}</div><div class="ka">${c[3]}</div></div><button class="ic" data-k="${k}" aria-label="Listen">🔊</button></div>`).join('') +
    `<div class="row"><span></span><button class="btn" id="go">Start quiz</button></div>`;
  app.querySelectorAll('.ic').forEach(e => e.onclick = () => {
    const k = +e.dataset.k;
    speak(m.c[k][0], m.id, k);
  });
  $('#go').onclick = () => start(m);
}

function quiz() {
  const q = S.q[S.i], P = S.pick;
  app.innerHTML = `<div class="bar"><i style="width:${S.i / S.q.length * 100}%"></i></div><span class="chip">Question ${S.i + 1} of ${S.q.length}</span>
  <p class="sub">${q.l}</p><div class="q">${esc(q.p)}</div>${q.l.startsWith('How do you say') ? '' : '<button class="ic" id="sp" aria-label="Listen" style="margin:4px 0 16px">🔊</button>'}` +
    q.opts.map((o, k) => `<button class="opt ${P != null ? (o.ok ? 'ok' : k === P ? 'no' : '') : ''}" data-k="${k}" ${P != null ? 'disabled' : ''}>${esc(o.t)}</button>`).join('') +
    (P != null ? `<div class="row"><span>${q.opts[P].ok ? '✓ Corretto!' : '✗ Answer: ' + esc(q.opts.find(o => o.ok).t)}</span><button class="btn" id="nx">${S.i + 1 < S.q.length ? 'Next' : 'Finish'}</button></div>` : '');
  const sp = $('#sp'); if (sp) sp.onclick = () => speak(q.say, q.modId, q.idx);
  app.querySelectorAll('.opt').forEach(e => e.onclick = () => {
    S.pick = +e.dataset.k;
    if (q.opts[S.pick].ok) S.n++;
    speak(q.say, q.modId, q.idx);
    quiz();
  });
  const nx = $('#nx');
  if (nx) nx.onclick = () => {
    S.pick = null; S.i++;
    S.i < S.q.length ? quiz() : (S.done[S.m.id] = S.n, go('result'));
  };
}

function result() {
  const n = S.n, t = S.q.length, g = n / t >= .8 ? 'Perfetto! 🎉' : n / t >= .5 ? 'Bene! Keep going.' : 'Review the phrases and try again.';
  app.innerHTML = `<div class="card"><div class="big">${n}/${t}</div><p style="text-align:center;margin:0 0 8px">${g}</p></div>
  <div class="row"><button class="btn t" id="rl">${S.m.id === 'final' ? 'Retry' : 'Review phrases'}</button><button class="btn" id="rt">Try again</button></div>
  <div class="row"><span></span><button class="btn t" id="hm">Back to path</button></div>`;
  $('#rl').onclick = () => S.m.id === 'final' ? start(S.m) : go('learn');
  $('#rt').onclick = () => start(S.m);
  $('#hm').onclick = () => go('home');
}

$('#back').onclick = () => go(S.v === 'quiz' || S.v === 'result' ? (S.m.id === 'final' ? 'home' : 'learn') : 'home');
render();
