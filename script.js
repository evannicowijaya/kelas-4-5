// ============================================
// PETUALANGAN GLYN — Game Engine (Kelas 1-3)
// ============================================

// ============= GAME DATA =============

// Ronde 1: Dari Alam atau Buatan?
const alamItems = [
    { emoji: '🍌', name: 'Kulit Pisang', type: 'alam', explain: 'Kulit pisang dari pohon pisang — dari alam!' },
    { emoji: '🍂', name: 'Daun Kering', type: 'alam', explain: 'Daun jatuh dari pohon — dari alam!' },
    { emoji: '🍚', name: 'Sisa Nasi', type: 'alam', explain: 'Nasi berasal dari padi — tanaman dari alam!' },
    { emoji: '🌽', name: 'Kulit Jagung', type: 'alam', explain: 'Jagung tumbuh di kebun — dari alam!' },
    { emoji: '🦴', name: 'Tulang Ayam', type: 'alam', explain: 'Tulang dari hewan — makhluk hidup dari alam!' },
    { emoji: '🍶', name: 'Botol Plastik', type: 'buatan', explain: 'Botol plastik dibuat di pabrik — buatan manusia!' },
    { emoji: '🛍️', name: 'Kantong Plastik', type: 'buatan', explain: 'Kantong plastik dibuat di pabrik — buatan manusia!' },
    { emoji: '🥤', name: 'Sedotan', type: 'buatan', explain: 'Sedotan dibuat di pabrik — buatan manusia!' },
    { emoji: '🥫', name: 'Kaleng Minuman', type: 'buatan', explain: 'Kaleng dibuat dari logam di pabrik — buatan manusia!' },
    { emoji: '📎', name: 'Bungkus Snack', type: 'buatan', explain: 'Bungkus snack dibuat di pabrik — buatan manusia!' },
];

// Ronde 2: Bumi Senang atau Sedih?
const bumiItems = [
    { emoji: '🗑️', text: 'Andi membuang sampah di tempat sampah', answer: 'senang', explain: 'Bumi senang kalau sampah dibuang di tempatnya!' },
    { emoji: '🌊', text: 'Budi membuang bungkus ke selokan', answer: 'sedih', explain: 'Bumi sedih... sampah di selokan bisa bikin banjir!' },
    { emoji: '🌱', text: 'Siti menanam pohon di halaman', answer: 'senang', explain: 'Bumi sangat senang! Pohon bikin udara bersih!' },
    { emoji: '🚿', text: 'Rini membiarkan keran air mengalir terus', answer: 'sedih', explain: 'Bumi sedih kalau air terbuang percuma...' },
    { emoji: '🍶', text: 'Dani membawa botol minum sendiri', answer: 'senang', explain: 'Bumi senang! Artinya tidak perlu beli botol plastik baru!' },
    { emoji: '🔥', text: 'Pak Tono membakar sampah plastik', answer: 'sedih', explain: 'Bumi sedih... asapnya membuat udara kotor!' },
    { emoji: '🧹', text: 'Anak-anak membersihkan halaman sekolah', answer: 'senang', explain: 'Bumi senang kalau lingkungan bersih dan rapi!' },
    { emoji: '🛍️', text: 'Ibu belanja pakai kantong plastik baru terus', answer: 'sedih', explain: 'Bumi sedih kalau plastik terus bertambah...' },
    { emoji: '♻️', text: 'Kakak memilah sampah organik dan anorganik', answer: 'senang', explain: 'Bumi senang! Sampah yang dipilah bisa dimanfaatkan lagi!' },
    { emoji: '🌳', text: 'Teman-teman bermain tanpa merusak tanaman', answer: 'senang', explain: 'Bumi senang kalau tanaman dijaga!' },
];

// Ronde 3: Sayang Dibuang!
const reuseItems = [
    {
        emoji: '🍶', name: 'Botol Plastik Bekas',
        correct: 'Jadi pot tanaman! 🌱', wrong: 'Jadi bantal tidur 🛏️',
        explain: 'Botol bisa dipotong dan jadi pot untuk menanam!'
    },
    {
        emoji: '📦', name: 'Kardus Bekas',
        correct: 'Jadi kotak mainan! 🎁', wrong: 'Jadi payung hujan ☂️',
        explain: 'Kardus bisa dihias dan jadi kotak penyimpanan!'
    },
    {
        emoji: '📄', name: 'Kertas Satu Sisi',
        correct: 'Pakai sisi lain untuk gambar! 🎨', wrong: 'Jadi baju kertas 👔',
        explain: 'Kertas yang masih kosong satu sisi bisa dipakai lagi!'
    },
    {
        emoji: '🥫', name: 'Kaleng Bekas',
        correct: 'Jadi celengan! 💰', wrong: 'Jadi topi keren 🎩',
        explain: 'Kaleng bisa dihias dan jadi celengan untuk menabung!'
    },
    {
        emoji: '🛍️', name: 'Kantong Plastik Bersih',
        correct: 'Pakai lagi untuk belanja! 🛒', wrong: 'Jadi balon terbang 🎈',
        explain: 'Kantong plastik yang masih bagus bisa dipakai berkali-kali!'
    },
    {
        emoji: '👕', name: 'Kaos Lama',
        correct: 'Jadi lap atau kain pel! 🧹', wrong: 'Jadi taplak meja pesta 🎉',
        explain: 'Baju yang sudah tidak terpakai bisa jadi kain lap!'
    },
    {
        emoji: '🧴', name: 'Botol Sampo Kosong',
        correct: 'Jadi tempat pensil! ✏️', wrong: 'Jadi terompet musik 🎺',
        explain: 'Botol sampo bisa dipotong dan dihias jadi tempat alat tulis!'
    },
    {
        emoji: '🗞️', name: 'Koran Bekas',
        correct: 'Jadi pembungkus atau kerajinan! 🎨', wrong: 'Jadi selimut hangat 🛏️',
        explain: 'Koran bisa jadi pembungkus atau bahan kerajinan tangan!'
    },
];

// ============= GAME STATE =============

let G = {
    score: 0,
    round: 0,
    correct: 0,
    wrong: 0,
    roundScores: [0, 0, 0],
    timer: null,
    timeLeft: 7 * 60,
    playing: false,
    idx: 0,
    items: [],
    canPick: true,
};

// ============= DOM =============

const $ = id => document.getElementById(id);
const screens = { start: $('startScreen'), round1: $('round1'), round2: $('round2'), round3: $('round3'), trans: $('transScreen'), result: $('resultScreen') };

function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
}

// ============= UTILS =============

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function spawnFloat() {
    const emojis = ['🍃', '🌿', '🌱', '🌍', '💚', '🌻', '🦋'];
    const f = document.createElement('div');
    f.className = 'floaty';
    f.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    f.style.left = `${Math.random() * 100}%`;
    f.style.bottom = '0px';
    f.style.fontSize = `${1.2 + Math.random() * 1.5}rem`;
    $('floaties').appendChild(f);
    setTimeout(() => f.remove(), 5500);
}

function spawnStarPop(x, y) {
    const s = document.createElement('div');
    s.className = 'star-pop';
    s.textContent = '⭐';
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
}

function spawnConfetti() {
    const emojis = ['🎉', '⭐', '🌟', '💚', '🌍', '🎊', '✨', '🦋', '🌻'];
    for (let i = 0; i < 35; i++) {
        setTimeout(() => {
            const c = document.createElement('div');
            c.className = 'confetti-piece';
            c.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            c.style.left = `${Math.random() * 100}vw`;
            c.style.top = '-30px';
            c.style.fontSize = `${1.2 + Math.random() * 1}rem`;
            c.style.animationDuration = `${2 + Math.random() * 2}s`;
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 4500);
        }, i * 70);
    }
}

// ============= TIMER =============

function startTimer() {
    G.timeLeft = 7 * 60;
    updateTimer();
    G.timer = setInterval(() => {
        G.timeLeft--;
        updateTimer();
        if (G.timeLeft <= 0) { clearInterval(G.timer); endGame(); }
    }, 1000);
}

function updateTimer() {
    const m = Math.floor(G.timeLeft / 60);
    const s = G.timeLeft % 60;
    $('timerText').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    const el = $('tbTimer');
    el.classList.remove('warn', 'danger');
    if (G.timeLeft <= 60) el.classList.add('danger');
    else if (G.timeLeft <= 120) el.classList.add('warn');
}

function updateStars() { $('starCount').textContent = G.score; }
function updateBar(text) { $('tbRound').textContent = text; }

// ============= START =============

$('btnStart').addEventListener('click', startGame);

function startGame() {
    G = {
        score: 0, round: 1, correct: 0, wrong: 0,
        roundScores: [0, 0, 0],
        timer: null, timeLeft: 7 * 60,
        playing: true, idx: 0, items: [], canPick: true,
    };

    $('topBar').classList.remove('hide');
    updateStars();
    updateBar('Ronde 1');
    startTimer();

    // Ambient floaters
    G.floatInterval = setInterval(() => { if (G.playing) spawnFloat(); }, 2500);

    G.items = shuffle(alamItems);
    showScreen('round1');
    loadR1();
}

// ============= ROUND 1: Dari Alam atau Buatan? =============

function loadR1() {
    if (G.idx >= G.items.length) { finishRound(1); return; }

    const it = G.items[G.idx];
    $('r1Emoji').textContent = it.emoji;
    $('r1Name').textContent = it.name;
    $('r1Feedback').innerHTML = '';
    $('r1Bar').style.width = `${(G.idx / G.items.length) * 100}%`;
    $('r1Num').textContent = `${G.idx} / ${G.items.length}`;

    const card = $('r1Card');
    card.classList.remove('pop-correct', 'pop-wrong');
    G.canPick = true;
}

function pickR1(answer) {
    if (!G.canPick || !G.playing) return;
    G.canPick = false;

    const it = G.items[G.idx];
    const ok = answer === it.type;
    const card = $('r1Card');
    const fb = $('r1Feedback');
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + window.scrollY;

    if (ok) {
        G.score += 1;
        G.roundScores[0] += 1;
        G.correct++;
        card.classList.add('pop-correct');
        fb.innerHTML = `<div class="fb-msg fb-correct">✅ Benar! ${it.explain}</div>`;
        spawnStarPop(centerX, centerY);
    } else {
        G.wrong++;
        card.classList.add('pop-wrong');
        fb.innerHTML = `<div class="fb-msg fb-wrong">❌ Oops! ${it.explain}</div>`;
    }

    updateStars();

    setTimeout(() => {
        G.idx++;
        loadR1();
    }, 1400);
}

// ============= ROUND 2: Bumi Senang atau Sedih? =============

function loadR2() {
    if (G.idx >= G.items.length) { finishRound(2); return; }

    const it = G.items[G.idx];
    $('r2Emoji').textContent = it.emoji;
    $('r2Text').textContent = it.text;
    $('r2Feedback').innerHTML = '';
    $('r2Bar').style.width = `${(G.idx / G.items.length) * 100}%`;
    $('r2Num').textContent = `${G.idx} / ${G.items.length}`;

    const card = $('r2Card');
    card.classList.remove('pop-correct', 'pop-wrong');
    G.canPick = true;
}

function pickR2(answer) {
    if (!G.canPick || !G.playing) return;
    G.canPick = false;

    const it = G.items[G.idx];
    const ok = answer === it.answer;
    const card = $('r2Card');
    const fb = $('r2Feedback');
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + window.scrollY;

    if (ok) {
        G.score += 1;
        G.roundScores[1] += 1;
        G.correct++;
        card.classList.add('pop-correct');
        fb.innerHTML = `<div class="fb-msg fb-correct">✅ ${it.explain}</div>`;
        spawnStarPop(centerX, centerY);
    } else {
        G.wrong++;
        card.classList.add('pop-wrong');
        fb.innerHTML = `<div class="fb-msg fb-wrong">❌ ${it.explain}</div>`;
    }

    updateStars();

    setTimeout(() => {
        G.idx++;
        loadR2();
    }, 1500);
}

// ============= ROUND 3: Sayang Dibuang! =============

function loadR3() {
    if (G.idx >= G.items.length) { finishRound(3); return; }

    const it = G.items[G.idx];
    $('r3Emoji').textContent = it.emoji;
    $('r3Name').textContent = it.name;
    $('r3Feedback').innerHTML = '';
    $('r3Bar').style.width = `${(G.idx / G.items.length) * 100}%`;
    $('r3Num').textContent = `${G.idx} / ${G.items.length}`;

    const card = $('r3Card');
    card.classList.remove('pop-correct', 'pop-wrong');

    // Randomize button positions — use data-correct instead of onclick+escape
    const btns = $('r3Buttons');
    const isFlipped = Math.random() > 0.5;

    const opts = isFlipped
        ? [{ text: it.wrong, isCorrect: false, cls: 'btn-idea-b' }, { text: it.correct, isCorrect: true, cls: 'btn-idea-a' }]
        : [{ text: it.correct, isCorrect: true, cls: 'btn-idea-a' }, { text: it.wrong, isCorrect: false, cls: 'btn-idea-b' }];

    btns.innerHTML = '';
    opts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = `big-btn ${opt.cls}`;
        btn.dataset.correct = opt.isCorrect ? '1' : '0';
        btn.innerHTML = `<span class="bb-emoji">💡</span><span class="bb-text">${opt.text}</span>`;
        btn.addEventListener('click', () => pickR3(opt.isCorrect, opt.text));
        btn.addEventListener('touchend', (e) => { e.preventDefault(); pickR3(opt.isCorrect, opt.text); }, { passive: false });
        btns.appendChild(btn);
    });

    G.canPick = true;
}

function pickR3(isCorrect, chosenText) {
    if (!G.canPick || !G.playing) return;
    G.canPick = false;

    const it = G.items[G.idx];
    const card = $('r3Card');
    const fb = $('r3Feedback');
    const rect = card.getBoundingClientRect();
    const centerX = window.innerWidth / 2;
    const centerY = rect.top + window.scrollY;

    if (isCorrect) {
        G.score += 1;
        G.roundScores[2] += 1;
        G.correct++;
        card.classList.add('pop-correct');
        fb.innerHTML = `<div class="fb-msg fb-correct">✅ Benar! ${it.explain}</div>`;
        spawnStarPop(centerX, centerY);
    } else {
        G.wrong++;
        card.classList.add('pop-wrong');
        fb.innerHTML = `<div class="fb-msg fb-wrong">❌ Jawabannya: ${it.correct}. ${it.explain}</div>`;
    }

    updateStars();

    setTimeout(() => {
        G.idx++;
        loadR3();
    }, 1500);
}

// ============= TRANSITIONS =============

function finishRound(num) {
    if (num === 3) { endGame(); return; }

    const nextNames = ['', 'Bumi Senang atau Sedih?', 'Sayang Dibuang!'];

    $('transEmoji').textContent = '🌟';
    $('transTitle').textContent = `Ronde ${num} Selesai!`;
    $('transStars').textContent = `⭐ × ${G.roundScores[num - 1]}`;
    $('transNext').textContent = `Bersiap: ${nextNames[num]}`;

    // Reset loader animation
    const loader = $('transLoader');
    loader.style.animation = 'none';
    setTimeout(() => { loader.style.animation = 'loadBar 2.5s ease-out forwards'; }, 50);

    showScreen('trans');

    setTimeout(() => {
        G.round = num + 1;
        G.idx = 0;

        if (num + 1 === 2) {
            updateBar('Ronde 2');
            G.items = shuffle(bumiItems);
            showScreen('round2');
            loadR2();
        } else if (num + 1 === 3) {
            updateBar('Ronde 3');
            G.items = shuffle(reuseItems);
            showScreen('round3');
            loadR3();
        }
    }, 3000);
}

// ============= END GAME =============

function endGame() {
    G.playing = false;
    clearInterval(G.timer);
    if (G.floatInterval) clearInterval(G.floatInterval);
    $('topBar').classList.add('hide');

    const total = G.correct + G.wrong;
    const pct = total > 0 ? Math.round((G.correct / total) * 100) : 0;

    let trophy, title, msg;
    if (pct >= 90) {
        trophy = '🏆';
        title = 'Pahlawan Bumi!';
        msg = 'Waaah, kamu luar biasa! Kamu sudah tahu banyak tentang sampah dan cara menjaga lingkungan. Glyn sangat bangga padamu! 🌍💚';
    } else if (pct >= 70) {
        trophy = '🌟';
        title = 'Keren Sekali!';
        msg = 'Hebat! Kamu sudah banyak tahu tentang sampah dan lingkungan. Terus belajar dan praktikkan ya — Bumi butuh anak-anak seperti kamu!';
    } else if (pct >= 50) {
        trophy = '💪';
        title = 'Semangat Terus!';
        msg = 'Usahamu sudah bagus! Coba main lagi ya — setiap kali main, kamu akan makin pintar menjaga lingkungan!';
    } else {
        trophy = '🌱';
        title = 'Awal yang Baik!';
        msg = 'Tidak apa-apa! Belajar itu pelan-pelan. Coba main lagi — Glyn percaya kamu pasti bisa lebih baik! 😊';
    }

    $('resTrophy').textContent = trophy;
    $('resTitle').textContent = title;
    $('resTotalStars').textContent = G.score;
    $('resR1').textContent = `⭐ ${G.roundScores[0]}`;
    $('resR2').textContent = `⭐ ${G.roundScores[1]}`;
    $('resR3').textContent = `⭐ ${G.roundScores[2]}`;
    $('resCorrect').textContent = G.correct;
    $('resWrong').textContent = G.wrong;
    $('resMessage').textContent = msg;

    showScreen('result');
    spawnConfetti();
}

function restart() {
    showScreen('start');
    $('topBar').classList.add('hide');
}
