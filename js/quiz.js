/**
 * World & Flag Quiz — Core Quiz Controller (All 206 Countries + Unrecognized States!)
 */

(function () {
  const QUESTIONS_PER_RUN = 10;
  const TIME_LIMIT_SEC = 15;
  const STORAGE_KEY = 'worldFlagQuizStats_v1';

  const MODE_LABELS = {
    mix: 'おまかせミックス',
    'flag-to-name': '国旗 → 国名',
    'name-to-flag': '国名 → 国旗',
    capital: '首都クイズ',
    trivia: '国旗トリビア',
  };

  const SCOPE_LABELS = {
    all: '全国206カ国（未承認含む）',
    featured: '主要40カ国',
    unrecognized: '未承認・一部承認国家',
  };

  const CHOICE_KEYS = ['A', 'B', 'C', 'D'];

  const els = {
    btnLogoHome: document.getElementById('btn-logo-home'),
    btnHeaderBattle: document.getElementById('btn-header-battle'),
    btnAtlas: document.getElementById('btn-atlas'),
    btnSound: document.getElementById('btn-sound'),
    iconSoundOn: document.getElementById('icon-sound-on'),
    iconSoundOff: document.getElementById('icon-sound-off'),

    screenHome: document.getElementById('screen-home'),
    screenQuiz: document.getElementById('screen-quiz'),
    screenResult: document.getElementById('screen-result'),
    screenBattle: document.getElementById('screen-battle'),

    homeBestScore: document.getElementById('home-best-score'),
    homePlayCount: document.getElementById('home-play-count'),
    modeCards: document.querySelectorAll('.mode-card'),
    scopeBtns: document.querySelectorAll('.scope-btn'),
    optTimed: document.getElementById('opt-timed'),
    optRelaxed: document.getElementById('opt-relaxed'),
    btnStart: document.getElementById('btn-start'),

    quizModeBadge: document.getElementById('quiz-mode-badge'),
    quizProgressText: document.getElementById('quiz-progress-text'),
    quizCombo: document.getElementById('quiz-combo'),
    quizScore: document.getElementById('quiz-score'),
    btnQuit: document.getElementById('btn-quit'),
    quizProgressBar: document.getElementById('quiz-progress-bar'),
    timerRow: document.getElementById('timer-row'),
    timerBar: document.getElementById('timer-bar'),
    timerText: document.getElementById('timer-text'),

    qGenreBadge: document.getElementById('q-genre-badge'),
    qRegionHint: document.getElementById('q-region-hint'),
    qPrompt: document.getElementById('q-prompt'),
    qFlagStage: document.getElementById('q-flag-stage'),
    qFlagHolder: document.getElementById('q-flag-holder'),
    choicesContainer: document.getElementById('choices-container'),

    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackStatus: document.getElementById('feedback-status'),
    feedbackPoints: document.getElementById('feedback-points'),
    feedbackExplanation: document.getElementById('feedback-explanation'),
    btnNext: document.getElementById('btn-next'),

    resultRank: document.getElementById('result-rank'),
    resultNewRecord: document.getElementById('result-new-record'),
    resultHeadline: document.getElementById('result-headline'),
    resultSubline: document.getElementById('result-subline'),
    resScore: document.getElementById('res-score'),
    resCorrect: document.getElementById('res-correct'),
    resCombo: document.getElementById('res-combo'),
    btnReplay: document.getElementById('btn-replay'),
    btnBackHome: document.getElementById('btn-back-home'),
    btnResultAtlas: document.getElementById('btn-result-atlas'),
    reviewList: document.getElementById('review-list'),

    atlasModal: document.getElementById('atlas-modal'),
    btnCloseAtlas: document.getElementById('btn-close-atlas'),
    atlasFilters: document.getElementById('atlas-filters'),
    atlasSearch: document.getElementById('atlas-search'),
    atlasCount: document.getElementById('atlas-count'),
    atlasGrid: document.getElementById('atlas-grid'),

    confettiCanvas: document.getElementById('confetti-canvas'),
  };

  // State
  let selectedMode = 'mix';
  let selectedScope = 'all';
  let isTimed = true;
  let questions = [];
  let currentIdx = 0;
  let score = 0;
  let combo = 0;
  let maxCombo = 0;
  let correctCount = 0;
  let answered = false;
  let history = [];
  let timeLeftMs = TIME_LIMIT_SEC * 1000;
  let timerInterval = null;
  let activeScreen = 'home';
  let stats = loadStats();
  let atlasRegion = 'すべて';
  let atlasQuery = '';

  function loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { bestScore: 0, playCount: 0 };
    } catch {
      return { bestScore: 0, playCount: 0 };
    }
  }

  function saveStats() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalizeText(str) {
    return (str || '')
      .trim()
      .toLowerCase()
      .replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
      .replace(/\s+/g, '');
  }

  function findCountryById(id) {
    return window.COUNTRIES_DATA.find((c) => c.id === id);
  }

  function getCountryPool() {
    if (selectedScope === 'featured') {
      return window.COUNTRIES_DATA.filter((c) => c.featured);
    }
    if (selectedScope === 'unrecognized') {
      return window.COUNTRIES_DATA.filter((c) => c.unrecognized);
    }
    return window.COUNTRIES_DATA;
  }

  function pickDistractors(targetCountry, pool, count = 3) {
    const base = pool.length >= 4 ? pool : window.COUNTRIES_DATA;
    const others = base.filter((c) => c.id !== targetCountry.id);
    const sameRegion = shuffle(others.filter((c) => c.region === targetCountry.region));
    const diffRegion = shuffle(others.filter((c) => c.region !== targetCountry.region));
    const picked = [...sameRegion.slice(0, 2), ...diffRegion];
    if (picked.length < count) {
      picked.push(...sameRegion.slice(2));
    }
    return picked.slice(0, count);
  }

  function makeFlagToNameQuestion(country, pool) {
    const distractors = pickDistractors(country, pool, 3);
    const options = shuffle([country, ...distractors]);
    return {
      type: 'flag-to-name',
      genreLabel: '国旗 → 国名',
      regionHint: country.unrecognized ? '未承認・一部承認国家' : `地域：${country.region}`,
      prompt: 'この国旗はどの国・地域？',
      flagCountry: country,
      isVisualChoices: false,
      choices: options.map((c) => ({ label: c.name, country: c })),
      answerIdx: options.findIndex((c) => c.id === country.id),
      answerText: `${country.name}（首都：${country.capital}）`,
      explanation: `【${country.name} / ${country.en}】首都は${country.capital}。${country.trivia}`,
    };
  }

  function makeNameToFlagQuestion(country, pool) {
    const distractors = pickDistractors(country, pool, 3);
    const options = shuffle([country, ...distractors]);
    return {
      type: 'name-to-flag',
      genreLabel: '国名 → 国旗',
      regionHint: country.unrecognized ? '未承認・一部承認国家' : `地域：${country.region}`,
      prompt: `「${country.name}」の国旗はどれ？`,
      flagCountry: null,
      isVisualChoices: true,
      choices: options.map((c) => ({ label: c.name, country: c })),
      answerIdx: options.findIndex((c) => c.id === country.id),
      answerText: country.name,
      explanation: `【${country.name} / ${country.en}】首都は${country.capital}。${country.trivia}`,
      reviewFlag: country,
    };
  }

  function makeCapitalQuestion(country, pool) {
    const distractors = pickDistractors(country, pool, 3);
    const options = shuffle([country, ...distractors]);
    return {
      type: 'capital',
      genreLabel: '首都クイズ',
      regionHint: country.unrecognized ? '未承認・一部承認国家' : `地域：${country.region}`,
      prompt: `「${country.name}」の首都（中心都市）はどこ？`,
      flagCountry: country,
      isVisualChoices: false,
      choices: options.map((c) => ({ label: c.capital, country: c })),
      answerIdx: options.findIndex((c) => c.id === country.id),
      answerText: country.capital,
      explanation: `${country.name}の首都は「${country.capital}」です。${country.trivia}`,
    };
  }

  function makeTriviaQuestion(tr) {
    const country = findCountryById(tr.flagId);
    const indexed = tr.choices.map((text, idx) => ({ text, isCorrect: idx === tr.answer }));
    const shuffled = shuffle(indexed);
    const answerIdx = shuffled.findIndex((x) => x.isCorrect);
    return {
      type: 'trivia',
      genreLabel: '国旗トリビア',
      regionHint: country ? `${country.name}に関する問題` : '世界の豆知識',
      prompt: tr.question,
      flagCountry: country || null,
      isVisualChoices: false,
      choices: shuffled.map((x) => ({ label: x.text })),
      answerIdx,
      answerText: shuffled[answerIdx].text,
      explanation: tr.explanation,
    };
  }

  function generateRunQuestions(mode) {
    const pool = getCountryPool();
    const countries = shuffle(pool);
    const trivias = shuffle(window.TRIVIA_QUESTIONS);

    if (mode === 'flag-to-name') {
      return countries.slice(0, QUESTIONS_PER_RUN).map((c) => makeFlagToNameQuestion(c, pool));
    }
    if (mode === 'name-to-flag') {
      return countries.slice(0, QUESTIONS_PER_RUN).map((c) => makeNameToFlagQuestion(c, pool));
    }
    if (mode === 'capital') {
      return countries.slice(0, QUESTIONS_PER_RUN).map((c) => makeCapitalQuestion(c, pool));
    }
    if (mode === 'trivia') {
      return trivias.slice(0, QUESTIONS_PER_RUN).map(makeTriviaQuestion);
    }

    // Mix mode: 3 flag-to-name + 2 name-to-flag + 2 capital + 3 trivia
    const filteredTrivia =
      selectedScope === 'unrecognized'
        ? shuffle(window.TRIVIA_QUESTIONS.filter((t) => {
            const c = findCountryById(t.flagId);
            return c && c.unrecognized;
          }))
        : trivias;
    const triviaCount = Math.min(3, filteredTrivia.length);
    const extraFlags = 3 - triviaCount;

    const list = [
      ...countries.slice(0, 3 + extraFlags).map((c) => makeFlagToNameQuestion(c, pool)),
      ...countries.slice(3 + extraFlags, 5 + extraFlags).map((c) => makeNameToFlagQuestion(c, pool)),
      ...countries.slice(5 + extraFlags, 7 + extraFlags).map((c) => makeCapitalQuestion(c, pool)),
      ...filteredTrivia.slice(0, triviaCount).map(makeTriviaQuestion),
    ];
    return shuffle(list).slice(0, QUESTIONS_PER_RUN);
  }

  function showScreen(name) {
    activeScreen = name;
    els.screenHome.classList.toggle('hidden', name !== 'home');
    els.screenQuiz.classList.toggle('hidden', name !== 'quiz');
    els.screenResult.classList.toggle('hidden', name !== 'result');
    if (els.screenBattle) {
      els.screenBattle.classList.toggle('hidden', name !== 'battle');
    }
    if (name !== 'quiz') stopTimer();
    if (name !== 'battle' && window.countryBattle) {
      window.countryBattle.stop();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.switchAppScreen = showScreen;

  function updateHomeStats() {
    els.homeBestScore.textContent = `${stats.bestScore.toLocaleString()} pt`;
    els.homePlayCount.textContent = `${stats.playCount} 回`;
  }

  function updateSoundUI() {
    const muted = window.soundEngine.muted;
    els.iconSoundOn.classList.toggle('hidden', muted);
    els.iconSoundOff.classList.toggle('hidden', !muted);
  }

  function startQuiz() {
    questions = generateRunQuestions(selectedMode);
    currentIdx = 0;
    score = 0;
    combo = 0;
    maxCombo = 0;
    correctCount = 0;
    history = [];

    els.quizModeBadge.textContent =
      selectedMode === 'trivia'
        ? MODE_LABELS[selectedMode]
        : `${MODE_LABELS[selectedMode]}・${SCOPE_LABELS[selectedScope]}`;
    els.quizScore.textContent = '0 pt';
    els.quizCombo.classList.add('hidden');
    els.timerRow.classList.toggle('hidden', !isTimed);

    showScreen('quiz');
    renderQuestion();
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startQuestionTimer() {
    stopTimer();
    if (!isTimed) return;

    timeLeftMs = TIME_LIMIT_SEC * 1000;
    updateTimerUI();

    timerInterval = setInterval(() => {
      timeLeftMs = Math.max(0, timeLeftMs - 100);
      updateTimerUI();
      if (timeLeftMs <= 0) {
        stopTimer();
        handleAnswer(-1);
      }
    }, 100);
  }

  function updateTimerUI() {
    const ratio = timeLeftMs / (TIME_LIMIT_SEC * 1000);
    const sec = Math.ceil(timeLeftMs / 1000);
    els.timerBar.style.width = `${(ratio * 100).toFixed(1)}%`;
    els.timerBar.classList.toggle('warn', ratio <= 0.45 && ratio > 0.22);
    els.timerBar.classList.toggle('danger', ratio <= 0.22);
    els.timerText.textContent = `${sec}s`;
  }

  function renderQuestion() {
    answered = false;
    const q = questions[currentIdx];

    els.quizProgressText.textContent = `Q ${currentIdx + 1} / ${questions.length}`;
    els.quizProgressBar.style.width = `${((currentIdx + 1) / questions.length) * 100}%`;

    els.qGenreBadge.textContent = q.genreLabel;
    els.qRegionHint.textContent = q.regionHint;
    els.qPrompt.textContent = q.prompt;

    if (q.flagCountry) {
      els.qFlagStage.classList.remove('hidden');
      els.qFlagHolder.innerHTML = q.flagCountry.renderHtml();
    } else {
      els.qFlagStage.classList.add('hidden');
    }

    els.choicesContainer.classList.toggle('flag-choices-grid', q.isVisualChoices);
    if (q.isVisualChoices) {
      els.choicesContainer.innerHTML = q.choices
        .map(
          (ch, idx) => `
            <button class="choice-btn flag-choice" data-idx="${idx}" type="button">
              <div class="choice-flag-wrap">
                ${ch.country.renderHtml()}
                <div class="flag-sheen" aria-hidden="true"></div>
              </div>
              <div class="choice-flag-footer">
                <span class="choice-key">${CHOICE_KEYS[idx]}</span>
                <span class="choice-flag-reveal hidden">${ch.label}</span>
              </div>
            </button>
          `
        )
        .join('');
    } else {
      els.choicesContainer.innerHTML = q.choices
        .map(
          (ch, idx) => `
            <button class="choice-btn" data-idx="${idx}" type="button">
              <span class="choice-key">${CHOICE_KEYS[idx]}</span>
              <span class="choice-label">${ch.label}</span>
            </button>
          `
        )
        .join('');
    }

    els.choicesContainer.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.idx)));
    });

    els.feedbackPanel.classList.add('hidden');
    els.feedbackPanel.classList.remove('is-correct', 'is-wrong');

    startQuestionTimer();
  }

  function handleAnswer(chosenIdx) {
    if (answered) return;
    answered = true;
    stopTimer();

    const q = questions[currentIdx];
    const isCorrect = chosenIdx === q.answerIdx;
    let earned = 0;

    if (isCorrect) {
      correctCount += 1;
      combo += 1;
      maxCombo = Math.max(maxCombo, combo);
      const comboBonus = Math.min(combo - 1, 5) * 20;
      const timeBonus = isTimed ? Math.round((timeLeftMs / (TIME_LIMIT_SEC * 1000)) * 50) : 20;
      earned = 100 + comboBonus + timeBonus;
      score += earned;
      window.soundEngine.playFound(combo);
    } else {
      combo = 0;
      window.soundEngine.playMiss();
    }

    els.quizScore.textContent = `${score.toLocaleString()} pt`;
    if (combo >= 2) {
      els.quizCombo.textContent = `🔥 ${combo}連続`;
      els.quizCombo.classList.remove('hidden');
    } else {
      els.quizCombo.classList.add('hidden');
    }

    els.choicesContainer.querySelectorAll('.choice-btn').forEach((btn, idx) => {
      btn.disabled = true;
      const reveal = btn.querySelector('.choice-flag-reveal');
      if (reveal) reveal.classList.remove('hidden');

      if (idx === q.answerIdx) {
        btn.classList.add('correct');
      } else if (idx === chosenIdx) {
        btn.classList.add('wrong');
      } else {
        btn.classList.add('dimmed');
      }
    });

    history.push({
      question: q,
      isCorrect,
      chosenLabel: chosenIdx >= 0 ? q.choices[chosenIdx].label : '時間切れ',
    });

    els.feedbackPanel.classList.remove('hidden', 'is-correct', 'is-wrong');
    els.feedbackPanel.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

    if (isCorrect) {
      els.feedbackStatus.textContent = combo >= 3 ? `正解！（${combo}連続コンボ！）` : '正解！';
      els.feedbackPoints.textContent = `+${earned} pt`;
    } else if (chosenIdx === -1) {
      els.feedbackStatus.textContent = `時間切れ！ 正解は「${q.answerText}」`;
      els.feedbackPoints.textContent = '+0 pt';
    } else {
      els.feedbackStatus.textContent = `惜しい！ 正解は「${q.answerText}」`;
      els.feedbackPoints.textContent = '+0 pt';
    }

    els.feedbackExplanation.textContent = q.explanation;
    els.btnNext.textContent =
      currentIdx < questions.length - 1 ? '次の問題へ →' : '結果を見る →';
  }

  function goNext() {
    if (!answered) return;
    if (currentIdx < questions.length - 1) {
      currentIdx += 1;
      renderQuestion();
    } else {
      finishRun();
    }
  }

  function finishRun() {
    const isNewRecord = score > stats.bestScore && score > 0;
    stats.playCount += 1;
    if (score > stats.bestScore) stats.bestScore = score;
    saveStats();
    updateHomeStats();

    const rate = correctCount / questions.length;
    let rank = 'C';
    let headline = 'ナイスチャレンジ！次は高得点を目指そう';
    if (rate >= 0.9) {
      rank = 'S';
      headline = 'すばらしい！世界の国旗マスター！';
    } else if (rate >= 0.7) {
      rank = 'A';
      headline = 'お見事！かなり詳しいですね！';
    } else if (rate >= 0.5) {
      rank = 'B';
      headline = 'いい調子！あと少しで高ランク！';
    }

    els.resultRank.textContent = rank;
    els.resultRank.className = `rank-badge rank-${rank.toLowerCase()}`;
    els.resultNewRecord.classList.toggle('hidden', !isNewRecord);
    els.resultHeadline.textContent = headline;
    els.resultSubline.textContent = `${MODE_LABELS[selectedMode]}・${SCOPE_LABELS[selectedScope]}（${isTimed ? '15秒チャレンジ' : 'じっくりモード'}）`;

    els.resScore.textContent = `${score.toLocaleString()} pt`;
    els.resCorrect.textContent = `${correctCount} / ${questions.length}`;
    els.resCombo.textContent = `${maxCombo} 連続`;

    els.reviewList.innerHTML = history
      .map((item, idx) => {
        const flagObj = item.question.flagCountry || item.question.reviewFlag;
        const thumbHtml = flagObj
          ? `<div class="review-thumb">${flagObj.renderHtml()}</div>`
          : '';
        return `
          <li class="review-item">
            <span class="review-status ${item.isCorrect ? 'ok' : 'ng'}">${item.isCorrect ? '○' : '×'}</span>
            ${thumbHtml}
            <div class="review-body">
              <div class="review-q">Q${idx + 1}. ${item.question.prompt}</div>
              <div class="review-a">正解：<strong>${item.question.answerText}</strong>${item.isCorrect ? '' : `（あなたの解答：${item.chosenLabel}）`}</div>
            </div>
          </li>
        `;
      })
      .join('');

    showScreen('result');

    if (rate >= 0.7) {
      window.soundEngine.playClear();
      launchConfetti();
    } else {
      window.soundEngine.playHint();
    }
  }

  // =========================================================================
  // 206-Country Flag Atlas Modal (with region filter + Japanese search)
  // =========================================================================
  function renderAtlasGrid() {
    const q = normalizeText(atlasQuery);
    const filtered = window.COUNTRIES_DATA.filter((c) => {
      const regionMatch =
        atlasRegion === 'すべて' ||
        (atlasRegion === '未承認・一部承認' ? c.unrecognized : c.region === atlasRegion);
      if (!regionMatch) return false;
      if (!q) return true;
      return (
        normalizeText(c.name).includes(q) ||
        normalizeText(c.capital).includes(q) ||
        normalizeText(c.en).includes(q) ||
        (c.aliases && c.aliases.some((a) => normalizeText(a).includes(q)))
      );
    });

    if (els.atlasCount) {
      els.atlasCount.textContent = `${filtered.length} 件表示`;
    }

    els.atlasGrid.innerHTML = filtered
      .map(
        (c) => `
          <article class="atlas-item">
            <div class="atlas-flag">${c.renderHtml()}</div>
            <div class="atlas-item-head">
              <span class="atlas-name">${c.name}</span>
              <span class="atlas-region ${c.unrecognized ? 'unrec-mini' : ''}">${c.unrecognized ? '未承認・一部承認' : c.region}</span>
            </div>
            <div class="atlas-capital">首都：${c.capital}</div>
            <p class="atlas-trivia">${c.trivia}</p>
          </article>
        `
      )
      .join('');
  }

  function openAtlas() {
    const regions = ['すべて', 'アジア', 'ヨーロッパ', '北・中央アメリカ', '南アメリカ', 'アフリカ', 'オセアニア', '未承認・一部承認'];
    els.atlasFilters.innerHTML = regions
      .map(
        (r) =>
          `<button class="filter-chip ${r === atlasRegion ? 'active' : ''}" data-region="${r}" type="button">${r}</button>`
      )
      .join('');

    els.atlasFilters.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        atlasRegion = btn.dataset.region;
        openAtlas();
      });
    });

    renderAtlasGrid();
    els.atlasModal.classList.remove('hidden');
  }

  function closeAtlas() {
    els.atlasModal.classList.add('hidden');
  }

  // Confetti
  function launchConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#2563EB', '#16A34A', '#F59E0B', '#DC2626', '#EC4899', '#14B8A6'];
    const particles = Array.from({ length: 80 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.3,
      vx: (Math.random() - 0.5) * 12,
      vy: -4 - Math.random() * 8,
      size: 6 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      alpha: 1,
    }));

    let frame = 0;
    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rot += p.vrot;
        if (frame > 48) p.alpha -= 0.025;
        if (p.alpha > 0 && p.y < canvas.height + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        }
      });

      if (alive && frame < 115) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(tick);
  }

  window.launchAppConfetti = launchConfetti;

  // Event Listeners
  els.modeCards.forEach((card) => {
    card.addEventListener('click', () => {
      selectedMode = card.dataset.mode;
      els.modeCards.forEach((c) => c.classList.toggle('active', c === card));
      els.btnStart.textContent =
        selectedMode === 'battle'
          ? '⚔️ 国バトルへ進む →'
          : 'クイズを始める（全10問） →';
    });
  });

  els.scopeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedScope = btn.dataset.scope;
      els.scopeBtns.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  [els.optTimed, els.optRelaxed].forEach((btn) => {
    btn.addEventListener('click', () => {
      isTimed = btn.dataset.timed === 'true';
      els.optTimed.classList.toggle('active', isTimed);
      els.optRelaxed.classList.toggle('active', !isTimed);
    });
  });

  els.btnStart.addEventListener('click', () => {
    if (selectedMode === 'battle' && window.countryBattle) {
      window.countryBattle.open();
    } else {
      startQuiz();
    }
  });
  if (els.btnHeaderBattle) {
    els.btnHeaderBattle.addEventListener('click', () => {
      if (window.countryBattle) window.countryBattle.open();
    });
  }
  els.btnNext.addEventListener('click', goNext);
  els.btnReplay.addEventListener('click', startQuiz);
  els.btnBackHome.addEventListener('click', () => showScreen('home'));
  els.btnQuit.addEventListener('click', () => showScreen('home'));
  els.btnLogoHome.addEventListener('click', () => showScreen('home'));

  els.btnAtlas.addEventListener('click', openAtlas);
  els.btnResultAtlas.addEventListener('click', openAtlas);
  els.btnCloseAtlas.addEventListener('click', closeAtlas);
  els.atlasModal.addEventListener('click', (e) => {
    if (e.target === els.atlasModal) closeAtlas();
  });
  if (els.atlasSearch) {
    els.atlasSearch.addEventListener('input', () => {
      atlasQuery = els.atlasSearch.value;
      renderAtlasGrid();
    });
  }

  els.btnSound.addEventListener('click', () => {
    window.soundEngine.toggleMute();
    updateSoundUI();
  });

  document.addEventListener('keydown', (e) => {
    if (!els.atlasModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeAtlas();
      return;
    }
    if (activeScreen !== 'quiz') return;

    if (!answered) {
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      const idx = keyMap[e.key.toLowerCase()];
      if (idx !== undefined) {
        handleAnswer(idx);
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goNext();
    }
  });

  // Init
  updateSoundUI();
  updateHomeStats();
  showScreen('home');
})();
