const dict = {
    "hello": { es: "Hola", type: "excl.", ex: "Hello! How are you?" },
    "name": { es: "nombre", type: "noun", ex: "My name is Emma." },
    "years": { es: "años", type: "noun", ex: "I am 11 years old." },
    "big": { es: "grande", type: "adj.", ex: "I have a big family." },
    "family": { es: "familia", type: "noun", ex: "I love my family." },
    "mother": { es: "madre", type: "noun", ex: "My mother is kind." },
    "long": { es: "largo/a", type: "adj.", ex: "She has long brown hair." },
    "brown": { es: "castaño / marrón", type: "adj.", ex: "She has brown hair." },
    "hair": { es: "cabello / pelo", type: "noun", ex: "She has long hair." },
    "kind": { es: "amable", type: "adj.", ex: "She is very kind." },
    "father": { es: "padre", type: "noun", ex: "My father is funny." },
    "short": { es: "corto/a", type: "adj.", ex: "He has short black hair." },
    "black": { es: "negro/a", type: "adj.", ex: "She has black hair." },
    "funny": { es: "gracioso/a", type: "adj.", ex: "He is very funny." },
    "brother": { es: "hermano", type: "noun", ex: "My brother is 8 years old." },
    "sister": { es: "hermana", type: "noun", ex: "My sister is 5 years old." },
    "love": { es: "amar / querer", type: "verb", ex: "I love my family." },
    "today": { es: "hoy", type: "adv.", ex: "Today is a special day." },
    "birthday": { es: "cumpleaños", type: "noun", ex: "Today is grandma's birthday." },
    "grandma": { es: "abuela", type: "noun", ex: "Grandma has white hair." },
    "grandpa": { es: "abuelo", type: "noun", ex: "Grandpa is 70 years old." },
    "white": { es: "blanco/a", type: "adj.", ex: "She has white hair." },
    "glasses": { es: "gafas / lentes", type: "noun", ex: "Grandma wears glasses." },
    "grandparents": { es: "abuelos", type: "noun", ex: "My grandparents are nice." },
    "nice": { es: "amable / bueno", type: "adj.", ex: "They are very nice." },
    "cousin": { es: "primo/a", type: "noun", ex: "Emma has a cousin." },
    "curly": { es: "rizado/a", type: "adj.", ex: "Leo has curly brown hair." },
    "eyes": { es: "ojos", type: "noun", ex: "He has big eyes." },
    "tall": { es: "alto/a", type: "adj.", ex: "He is tall and friendly." },
    "friendly": { es: "amigable", type: "adj.", ex: "He is very friendly." },
    "favorite": { es: "favorito/a", type: "adj.", ex: "Leo is my favorite cousin." },
    "picture": { es: "foto / imagen", type: "noun", ex: "They take a picture." },
    "smiles": { es: "sonríe", type: "verb", ex: "Mother smiles." },
    "wears": { es: "usa / lleva puesto", type: "verb", ex: "Father wears a blue shirt." },
    "blue": { es: "azul", type: "adj.", ex: "He wears a blue shirt." },
    "shirt": { es: "camisa", type: "noun", ex: "Father wears a blue shirt." },
    "happy": { es: "feliz", type: "adj.", ex: "Brother is happy." },
    "pink": { es: "rosado/a", type: "adj.", ex: "Sister has a pink dress." },
    "dress": { es: "vestido", type: "noun", ex: "She has a pink dress." },
    "everybody": { es: "todos", type: "pron.", ex: "Everybody laughs." },
    "laughs": { es: "ríe", type: "verb", ex: "Everybody laughs." },
};

// ===================== PAGE DATA =====================
const pages = [
    {
        emoji: "👨‍👩‍👧‍👦",
        chapter: "Chapter 1: My Family",
        badge: "📖 Chapter 1",
        subtitle: "A short story for kids – Family Theme",
        storyText: `Hello! My name is Emma. I am 11 years old.\n\nI have a big family.\n\nMy mother is Anna. She has long brown hair. She is kind.\n\nMy father is Ben. He has short black hair. He is funny.\n\nI have one brother and one sister.\n\nMy brother is 8 years old.\n\nMy sister is 5 years old.\n\nI love my family!`,
        activities: [
            {
                type: "quiz-multi",
                label: "Activity 1 – Select the correct answer",
                questions: [
                    { q: "How old is Emma?", opts: ["8", "11", "5"], correct: 1, pts: 10 },
                    { q: "Who has short black hair?", opts: ["Mother", "Father", "Sister"], correct: 1, pts: 10 },
                    { q: "How many sisters does Emma have?", opts: ["One", "Two", "Three"], correct: 0, pts: 10 },
                ]
            },
            {
                type: "listen-repeat",
                label: "Activity 2 – Listen and repeat",
                phrases: [
                    "I have a big family.",
                    "My mother has long brown hair.",
                    "My father is funny.",
                ]
            }
        ]
    },
    {
        emoji: "🎂",
        chapter: "Chapter 2: Grandma's Birthday",
        badge: "📖 Chapter 2",
        subtitle: "A short story for kids – Family Theme",
        storyText: `Today is Grandma's birthday.\n\n"She is 65 years old!" says Emma.\n\nThe family goes to Grandma's house.\n\nGrandma has white hair and glasses.\n\nGrandpa is there too.\n\nHe is 70 years old.\n\nEmma says:\n\n"My grandparents are very nice."`,
        activities: [
            {
                type: "match",
                label: "Activity 1 – Match the person with the age",
                pairs: [
                    { name: "Grandma", age: "65" },
                    { name: "Grandpa", age: "70" },
                    { name: "Emma", age: "11" },
                ]
            },
            {
                type: "fill",
                label: "Activity 2 – Complete the sentence",
                sentences: [
                    { before: "Grandma has", blank: "white", after: "hair.", key: "white" },
                    { before: "Grandpa is", blank: "70", after: "years old.", key: "70" },
                ],
                bank: ["white", "70"]
            },
            {
                type: "listen-repeat",
                label: "Activity 3 – Listen and repeat",
                phrases: [
                    "Grandma has white hair.",
                    "Grandpa is 70 years old.",
                ]
            }
        ]
    },
    {
        emoji: "🧑‍🦱",
        chapter: "Chapter 3: My Cousin Leo",
        badge: "📖 Chapter 3",
        subtitle: "A short story for kids – Family Theme",
        storyText: `Emma has a cousin.\n\nHis name is Leo.\n\nHe is 12 years old.\n\nLeo has curly brown hair and big eyes.\n\nHe is tall and friendly.\n\nEmma says:\n\n"Leo is my favorite cousin!"`,
        activities: [
            {
                type: "quiz-multi",
                label: "Activity 1 – Select the correct answer",
                questions: [
                    { q: "Who is Leo?", opts: ["Brother", "Cousin", "Uncle"], correct: 1, pts: 10 },
                    { q: "What does Leo have?", opts: ["Curly brown hair", "Blonde hair", "Short black hair"], correct: 0, pts: 10 },
                ]
            },
            {
                type: "fill",
                label: "Activity 2 – Fill in the blanks",
                sentences: [
                    { before: "Leo is", blank: "12", after: "years old.", key: "12" },
                    { before: "Leo has", blank: "curly", after: "brown hair.", key: "curly" },
                ],
                bank: ["curly", "12"]
            }
        ]
    },
    {
        emoji: "📸",
        chapter: "Chapter 4: Family Picture Day",
        badge: "📖 Chapter 4",
        subtitle: "A short story for kids – Family Theme",
        storyText: `Today, Emma's family takes a picture.\n\nMother smiles.\n\nFather wears a blue shirt.\n\nBrother is happy.\n\nSister has a pink dress.\n\n"Say cheese!" says Emma.\n\nEverybody laughs.`,
        activities: [
            {
                type: "write-answer",
                label: "Activity 1 – Write the correct answer",
                questions: [
                    { q: "What color is father's shirt?", answer: "blue" },
                    { q: "What color is sister's dress?", answer: "pink" },
                ]
            },
            {
                type: "quiz-multi",
                label: "Activity 2 – Select the correct answer",
                questions: [
                    { q: 'Who says "Say cheese!"?', opts: ["Grandma", "Emma", "Brother"], correct: 1, pts: 15 },
                ]
            },
            {
                type: "final-write",
                label: "Final Writing Activity – Write about one family member",
                example: "My mother is 38 years old. She has long black hair. She is kind."
            }
        ]
    }
];

// ===================== STATE =====================
let curPage = 0;
let score = 0;
let correctAns = 0;
let pagesRead = new Set();
let recordings = 0;
let savedWords = {};
let curWord = null;
let quizDone = {};    // pageIdx -> Set of quizIdx answered
let fillDone = {};
let synth = window.speechSynthesis;
let curUtterance = null;
let isPlaying = false;
let mediaRecorder = null;
let isRecording = false;
let recordCount = 0;

// ===================== RENDER =====================
function init() {
    renderPage();
    renderDots();
    updateScore();
}

function renderPage() {
    const p = pages[curPage];
    document.getElementById('ch-badge').textContent = p.badge;
    document.getElementById('pg-title').textContent = p.chapter;
    document.getElementById('pg-sub').textContent = p.subtitle;
    document.getElementById('pg-emoji').textContent = p.emoji;
    document.getElementById('pg-info').textContent = `Page ${curPage + 1} of ${pages.length}`;
    document.getElementById('btn-prev').disabled = curPage === 0;
    document.getElementById('btn-next').textContent = curPage === pages.length - 1 ? '🎉 Finish' : 'Next →';

    pagesRead.add(curPage);
    updateScore();

    const container = document.getElementById('pg-content');
    container.innerHTML = '';

    // Story text
    const textDiv = document.createElement('div');
    textDiv.className = 'story-text';
    textDiv.innerHTML = renderText(p.storyText);
    container.appendChild(textDiv);

    // Activities
    p.activities.forEach((act, i) => {
        container.appendChild(renderActivity(act, i));
    });
}

function renderText(text) {
    return text.split('\n').map(line => {
        if (!line.trim()) return '<br>';
        const words = line.split(/(\s+)/).map(token => {
            const clean = token.toLowerCase().replace(/[^a-z]/g, '');
            if (dict[clean]) {
                const sv = savedWords[clean] ? 'saved' : '';
                return `<span class="story-word ${sv}" onclick="lookup('${clean}')" data-w="${clean}">${token}</span>`;
            }
            return token;
        });
        return `<p style="margin-bottom:8px">${words.join('')}</p>`;
    }).join('');
}

function renderActivity(act, idx) {
    const card = document.createElement('div');
    card.className = 'activity-card';

    if (act.type === 'quiz-multi') {
        card.innerHTML = `
      <div class="activity-label quiz-label">📝 Quiz</div>
      <div class="activity-title">${act.label}</div>
      ${act.questions.map((q, qi) => renderQuestion(q, idx, qi)).join('')}
    `;
    } else if (act.type === 'listen-repeat') {
        card.innerHTML = `
      <div class="activity-label audio-label">🔊 Listen & Repeat</div>
      <div class="activity-title">${act.label}</div>
      <div class="listen-repeat-list">
        ${act.phrases.map((ph, pi) => `
          <div class="listen-row" id="lr-${idx}-${pi}">
            <div class="listen-phrase">📌 ${ph}</div>
            <div class="listen-actions">
              <button class="btn-listen" onclick="listenPhrase('${escQ(ph)}','${idx}-${pi}')">
                <span>🔊</span> <span>Listen</span>
              </button>
              <button class="btn-speak" onclick="speakRecord('${idx}-${pi}')">
                <span>🎤</span> <span>Speak</span>
              </button>
            </div>
            <div class="record-result" id="rr-${idx}-${pi}"></div>
          </div>
        `).join('')}
      </div>
    `;
    } else if (act.type === 'fill') {
        const bankHtml = act.bank.map(w => `<span class="word-chip" onclick="useChip(this,'${w}')">${w}</span>`).join('');
        const sentsHtml = act.sentences.map((s, si) => `
      <div class="fill-sentence">
        ${s.before} <input class="blank-input" id="fi-${idx}-${si}" data-key="${s.key}" placeholder="?" maxlength="10" oninput="checkFill(this)"> ${s.after}
      </div>
    `).join('');
        card.innerHTML = `
      <div class="activity-label fill-label">✏️ Fill in the Blanks</div>
      <div class="activity-title">${act.label}</div>
      <div class="word-bank" id="bank-${idx}">${bankHtml}</div>
      ${sentsHtml}
      <button class="btn-check" onclick="checkAllFills(${idx})">Check Answers</button>
      <div class="quiz-feedback" id="ff-${idx}"></div>
    `;
    } else if (act.type === 'match') {
        const rows = act.pairs.map(p => `
      <div class="match-row">
        <div class="match-name">${p.name}</div>
        <div class="match-arrow">→</div>
        <div class="match-age">${p.age}</div>
      </div>
    `).join('');
        card.innerHTML = `
      <div class="activity-label match-label">🔗 Match</div>
      <div class="activity-title">${act.label}</div>
      <div class="match-pairs">${rows}</div>
    `;
    } else if (act.type === 'write-answer') {
        const qs = act.questions.map((q, qi) => `
      <div style="margin-bottom:16px;">
        <div style="font-weight:700;margin-bottom:6px;">${qi + 1}. ${q.q}</div>
        <input class="write-input" placeholder="Write your answer..." data-ans="${q.answer}" id="wa-${idx}-${qi}" onblur="checkWriteAns(this)">
        <div class="record-result" id="wr-${idx}-${qi}"></div>
      </div>
    `).join('');
        card.innerHTML = `
      <div class="activity-label fill-label">✍️ Write</div>
      <div class="activity-title">${act.label}</div>
      ${qs}
    `;
    } else if (act.type === 'final-write') {
        card.innerHTML = `
      <div class="activity-label fill-label">✍️ Final Activity</div>
      <div class="activity-title">${act.label}</div>
      <div class="write-example">Example: ${act.example}</div>
      <div class="write-template">
        <div class="write-row">My <input class="write-input" placeholder="(family member)" style="max-width:140px"> is <input class="write-input" placeholder="(age)" style="max-width:60px"> years old.</div>
        <div class="write-row">He/She has <input class="write-input" placeholder="(description)" style="max-width:180px">.</div>
        <div class="write-row">He/She is <input class="write-input" placeholder="(adjective)" style="max-width:140px">.</div>
      </div>
    `;
    }
    return card;
}

function escQ(s) { return s.replace(/'/g, "\\'"); }

function renderQuestion(q, actIdx, qi) {
    const key = `${curPage}-${actIdx}-${qi}`;
    const letters = ['a', 'b', 'c'];
    const opts = q.opts.map((o, i) => `
    <button class="quiz-option" id="qo-${key}-${i}" onclick="answerQ(${i},${q.correct},${q.pts || 10},'${key}')">
      <span class="opt-letter">${letters[i]})</span> ${o}
    </button>
  `).join('');
    return `
    <div style="margin-bottom:20px;">
      <div style="font-weight:700;margin-bottom:10px;">${qi + 1}. ${q.q}</div>
      <div class="quiz-options">${opts}</div>
      <div class="quiz-feedback" id="qf-${key}"></div>
    </div>
  `;
}

// ===================== QUIZ =====================
function answerQ(sel, correct, pts, key) {
    if (document.getElementById(`qo-${key}-0`).disabled) return;
    [0, 1, 2].forEach(i => {
        const btn = document.getElementById(`qo-${key}-${i}`);
        if (btn) btn.disabled = true;
    });
    const selBtn = document.getElementById(`qo-${key}-${sel}`);
    const corrBtn = document.getElementById(`qo-${key}-${correct}`);
    const fb = document.getElementById(`qf-${key}`);

    if (sel === correct) {
        selBtn.classList.add('correct');
        fb.textContent = `🎉 Correct! +${pts} points!`;
        fb.className = 'quiz-feedback correct';
        score += pts;
        correctAns++;
        updateScore();
        checkAchievements();
    } else {
        selBtn.classList.add('wrong');
        if (corrBtn) corrBtn.classList.add('correct');
        fb.textContent = `❌ The correct answer was: "${pages[curPage].activities.find(a => a.questions && a.questions.some((q, qi) => `${curPage}-${pages[curPage].activities.indexOf(a)}-${qi}` === key))?.questions.find((_, qi) => `${curPage}-${pages[curPage].activities.indexOf(pages[curPage].activities.find(a => a.questions && a.questions.some((_, qi2) => `${curPage}-${pages[curPage].activities.indexOf(a)}-${qi2}` === key)))}-${qi}` === key)?.opts[correct] || pages[curPage].activities.flatMap(a => (a.questions || [])).find((_, flat_i) => {
            let cnt = 0; for (const a of pages[curPage].activities) { if (a.questions) { for (let qi = 0; qi < a.questions.length; qi++) { if (`${curPage}-${pages[curPage].activities.indexOf(a)}-${qi}` === key) return true; cnt++; } } } return false;
        })?.opts[correct] || ''}"`;
        fb.className = 'quiz-feedback wrong';
    }
}

// ===================== FILL IN BLANKS =====================
function useChip(chip, word) {
    // Find first empty blank
    const card = chip.closest('.activity-card');
    const inputs = card.querySelectorAll('.blank-input');
    for (const inp of inputs) {
        if (!inp.value) {
            inp.value = word;
            chip.classList.add('used');
            break;
        }
    }
}

function checkFill(inp) {
    inp.classList.remove('correct', 'wrong');
}

function checkAllFills(actIdx) {
    const inputs = document.querySelectorAll(`[id^="fi-${actIdx}-"]`);
    let allCorrect = true;
    inputs.forEach(inp => {
        const key = inp.dataset.key.toLowerCase();
        const val = inp.value.trim().toLowerCase();
        if (val === key) {
            inp.classList.add('correct');
            inp.classList.remove('wrong');
        } else {
            inp.classList.add('wrong');
            inp.classList.remove('correct');
            allCorrect = false;
        }
    });
    const fb = document.getElementById(`ff-${actIdx}`);
    if (allCorrect) {
        fb.textContent = '🎉 Perfect! All correct! +10 points!';
        fb.className = 'quiz-feedback correct';
        score += 10;
        correctAns++;
        updateScore();
        checkAchievements();
    } else {
        fb.textContent = '❌ Some answers are wrong. Check the word bank and try again!';
        fb.className = 'quiz-feedback wrong';
    }
}

function checkWriteAns(inp) {
    const ans = inp.dataset.ans.toLowerCase();
    const val = inp.value.trim().toLowerCase();
    const id = inp.id.replace('wa-', 'wr-');
    const fb = document.getElementById(id);
    if (!val) { if (fb) fb.textContent = ''; return; }
    if (val === ans) {
        inp.style.borderBottomColor = 'var(--success)';
        inp.style.color = '#16a34a';
        if (fb) fb.textContent = '✅ Correct!';
    } else {
        inp.style.borderBottomColor = 'var(--pink)';
        inp.style.color = 'var(--pink)';
        if (fb) fb.textContent = `💡 Hint: The answer is "${inp.dataset.ans}"`;
    }
}

// ===================== AUDIO =====================
function listenPhrase(phrase, rowId) {
    const btn = document.querySelector(`#lr-${rowId} .btn-listen`);
    if (isPlaying) { synth.cancel(); isPlaying = false; resetListenBtn(btn); return; }

    synth.cancel();
    const utt = new SpeechSynthesisUtterance(phrase);
    utt.lang = 'en-US';
    utt.rate = 0.82;
    utt.pitch = 1.05;
    const voices = synth.getVoices();
    const nice = voices.find(v => v.name.includes('Samantha') || v.name.includes('Karen') || (v.lang === 'en-US' && v.localService));
    if (nice) utt.voice = nice;
    utt.onstart = () => { isPlaying = true; btn.innerHTML = `<div class="waveform">${Array(5).fill('<div class="wbar"></div>').join('')}</div> <span>Stop</span>`; btn.classList.add('playing'); };
    utt.onend = () => { isPlaying = false; resetListenBtn(btn); };
    utt.onerror = () => { isPlaying = false; resetListenBtn(btn); };
    curUtterance = utt;
    synth.speak(utt);
}

function resetListenBtn(btn) {
    if (!btn) return;
    btn.innerHTML = '<span>🔊</span> <span>Listen</span>';
    btn.classList.remove('playing');
}

function speakRecord(rowId) {
    const btn = document.querySelector(`#lr-${rowId} .btn-speak`);
    const result = document.getElementById(`rr-${rowId}`);

    if (isRecording) {
        if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
        isRecording = false;
        btn.innerHTML = '<span>🎤</span> <span>Speak</span>';
        btn.classList.remove('recording');
        return;
    }

    if (!navigator.mediaDevices) {
        result.textContent = '⚠️ Microphone not available in this browser.';
        return;
    }

    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
        mediaRecorder = new MediaRecorder(stream);
        isRecording = true;
        btn.innerHTML = '<span>⏹</span> <span>Stop</span>';
        btn.classList.add('recording');
        result.textContent = '🔴 Recording...';

        mediaRecorder.ondataavailable = () => { };
        mediaRecorder.onstop = () => {
            stream.getTracks().forEach(t => t.stop());
            isRecording = false;
            btn.innerHTML = '<span>🎤</span> <span>Speak</span>';
            btn.classList.remove('recording');
            recordCount++;
            result.textContent = '✅ Recorded! Great job! Keep practicing.';
            result.style.color = 'var(--success)';
            score += 3;
            updateScore();
            checkAchievements();
        };

        mediaRecorder.start();
        // Auto-stop after 6s
        setTimeout(() => { if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop(); }, 6000);

    }).catch(() => {
        result.textContent = '⚠️ Could not access microphone. Please allow microphone permission.';
    });
}

// ===================== WORD LOOKUP =====================
function lookup(word) {
    curWord = word;
    const d = dict[word];
    if (!d) return;
    const saved = savedWords[word];
    document.getElementById('word-content').innerHTML = `
    <div class="word-en">${word}</div>
    <div class="word-type">${d.type}</div>
    <div class="word-es">🇨🇴 <strong>${d.es}</strong></div>
    <div class="word-ex" style="margin-top:6px">📌 <em>${d.ex}</em></div>
  `;
    const saveBtn = document.getElementById('btn-save');
    saveBtn.style.display = 'block';
    saveBtn.textContent = saved ? '✓ Saved' : '+ Save word';
    saveBtn.className = 'btn-save' + (saved ? ' saved-state' : '');
}

function saveWord() {
    if (!curWord) return;
    if (savedWords[curWord]) {
        delete savedWords[curWord];
    } else {
        savedWords[curWord] = dict[curWord];
        score += 2;
        updateScore();
    }
    lookup(curWord);
    renderVocab();
    renderPage(); // refresh highlights
    checkAchievements();
}

function renderVocab() {
    const list = document.getElementById('vocab-list');
    const entries = Object.entries(savedWords);
    document.getElementById('vocab-count').textContent = entries.length;
    if (!entries.length) { list.innerHTML = '<div style="color:var(--muted);font-size:0.85rem;">No words yet.</div>'; return; }
    list.innerHTML = entries.map(([w, d]) => `
    <div class="vocab-item">
      <div><div class="vocab-word">${w}</div><div class="vocab-es">${d.es}</div></div>
      <button class="btn-rm" onclick="removeWord('${w}')">✕</button>
    </div>
  `).join('');
}

function removeWord(w) {
    delete savedWords[w];
    if (curWord === w) { document.getElementById('btn-save').style.display = 'none'; }
    renderVocab();
    renderPage();
    checkAchievements();
}

// ===================== NAVIGATION =====================
function nextPage() {
    if (curPage < pages.length - 1) {
        curPage++;
        renderPage();
        renderDots();
        stopAudio();
        window.scrollTo(0, 0);
    }
}
function prevPage() {
    if (curPage > 0) {
        curPage--;
        renderPage();
        renderDots();
        stopAudio();
        window.scrollTo(0, 0);
    }
}
function stopAudio() { synth.cancel(); isPlaying = false; }

function renderDots() {
    const c = document.getElementById('page-dots');
    c.innerHTML = pages.map((_, i) => {
        let cls = 'page-dot';
        if (i === curPage) cls += ' active';
        else if (pagesRead.has(i)) cls += ' done';
        return `<div class="${cls}"></div>`;
    }).join('');
}

// ===================== VIEWS =====================
function showView(v) {
    document.querySelectorAll('.nav-tab').forEach((t, i) => {
        t.classList.toggle('active', (i === 0 && v === 'story') || (i === 1 && v === 'progress'));
    });
    document.getElementById('story-view').classList.toggle('active', v === 'story');
    document.getElementById('progress-view').classList.toggle('active', v === 'progress');
    document.querySelector('.sidebar').style.display = v === 'story' ? 'flex' : 'none';
    if (v === 'progress') updateProgressView();
}

// ===================== SCORE & PROGRESS =====================
function updateScore() {
    document.getElementById('score-hdr').textContent = score;
    document.getElementById('ps-score').textContent = score;
    document.getElementById('ps-pages').textContent = pagesRead.size;
    document.getElementById('ps-correct').textContent = correctAns;
    document.getElementById('ps-words').textContent = Object.keys(savedWords).length;
}

function updateProgressView() {
    updateScore();
    const pct = Math.min(Math.round((pagesRead.size / pages.length) * 100), 100);
    document.getElementById('prog-fill').style.width = pct + '%';
    document.getElementById('prog-pct').textContent = pct + '% complete';

    const wg = document.getElementById('prog-words');
    const entries = Object.entries(savedWords);
    wg.innerHTML = entries.length
        ? entries.map(([w, d]) => `<div class="wcard"><div class="wcard-en">${w}</div><div class="wcard-es">${d.es}</div></div>`).join('')
        : '<div style="color:var(--muted);font-size:0.9rem;grid-column:span 3">No words saved yet. Tap words in the story!</div>';
}

function checkAchievements() {
    const sw = Object.keys(savedWords).length;
    if (sw >= 1) document.getElementById('ach-firstword').classList.add('unlocked');
    if (pagesRead.size >= 4) document.getElementById('ach-reader').classList.add('unlocked');
    if (correctAns >= 5) document.getElementById('ach-quiz').classList.add('unlocked');
    if (recordCount >= 3) document.getElementById('ach-speaker').classList.add('unlocked');
    if (score >= 100) document.getElementById('ach-100').classList.add('unlocked');
    if (sw >= 8) document.getElementById('ach-vocab').classList.add('unlocked');
}

// ===================== BOOT =====================
window.addEventListener('load', () => {
    if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = () => { };
    init();
    renderVocab();
});