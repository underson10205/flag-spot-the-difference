/**
 * Flag Spot-the-Difference — Core Game Controller
 */

(function () {
  const MAX_HEARTS = 5;
  const MAX_HINTS = 2;
  const STORAGE_KEY = 'flagSpotProgress_v1';

  const DIFF_LABELS = {
    easy: '初級',
    medium: '中級',
    hard: '上級',
  };

  // DOM Elements
  const els = {
    diffTabs: document.querySelectorAll('.diff-tab'),
    btnGallery: document.getElementById('btn-gallery'),
    totalClearedBadge: document.getElementById('total-cleared-badge'),
    btnSound: document.getElementById('btn-sound'),
    iconSoundOn: document.getElementById('icon-sound-on'),
    iconSoundOff: document.getElementById('icon-sound-off'),

    stageBadge: document.getElementById('stage-badge'),
    countryName: document.getElementById('country-name'),
    countryEn: document.getElementById('country-en'),
    countryRegion: document.getElementById('country-region'),
    progressDots: document.getElementById('progress-dots'),
    progressText: document.getElementById('progress-text'),
    heartsDisplay: document.getElementById('hearts-display'),
    timerDisplay: document.getElementById('timer-display'),
    btnHint: document.getElementById('btn-hint'),
    hintCount: document.getElementById('hint-count'),
    btnRestart: document.getElementById('btn-restart'),

    cardReal: document.getElementById('card-real'),
    cardFake: document.getElementById('card-fake'),
    frameReal: document.getElementById('frame-real'),
    frameFake: document.getElementById('frame-fake'),
    svgReal: document.getElementById('svg-real'),
    svgFake: document.getElementById('svg-fake'),
    overlayReal: document.getElementById('overlay-real'),
    overlayFake: document.getElementById('overlay-fake'),

    discoveriesList: document.getElementById('discoveries-list'),
    btnPrevStage: document.getElementById('btn-prev-stage'),
    btnNextStage: document.getElementById('btn-next-stage'),

    resultModal: document.getElementById('result-modal'),
    modalStars: document.getElementById('modal-stars'),
    modalTitle: document.getElementById('modal-title'),
    modalSubtitle: document.getElementById('modal-subtitle'),
    modalTime: document.getElementById('modal-time'),
    modalMisses: document.getElementById('modal-misses'),
    modalHints: document.getElementById('modal-hints'),
    modalTrivia: document.getElementById('modal-trivia'),
    modalBtnNext: document.getElementById('modal-btn-next'),
    modalBtnRetry: document.getElementById('modal-btn-retry'),
    modalBtnGallery: document.getElementById('modal-btn-gallery'),

    galleryModal: document.getElementById('gallery-modal'),
    gallerySummary: document.getElementById('gallery-summary'),
    galleryContent: document.getElementById('gallery-content'),
    btnCloseGallery: document.getElementById('btn-close-gallery'),

    confettiCanvas: document.getElementById('confetti-canvas'),
  };

  // Game State
  let currentStageIndex = 0;
  let foundIds = new Set();
  let foundOrder = [];
  let hearts = MAX_HEARTS;
  let hintsLeft = MAX_HINTS;
  let hintsUsed = 0;
  let misses = 0;
  let combo = 0;
  let activeHintId = null;
  let elapsedSec = 0;
  let timerId = null;
  let stageEnded = false;
  let progress = loadProgress();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getStage() {
    return window.FLAG_STAGES[currentStageIndex];
  }

  function getDifficultyStages(diff) {
    return window.FLAG_STAGES.filter((s) => s.difficulty === diff);
  }

  function updateClearedBadge() {
    const cleared = Object.keys(progress).length;
    const total = window.FLAG_STAGES.length;
    els.totalClearedBadge.textContent = `${cleared}/${total}`;
  }

  function updateSoundUI() {
    const muted = window.soundEngine.muted;
    els.iconSoundOn.classList.toggle('hidden', muted);
    els.iconSoundOff.classList.toggle('hidden', !muted);
  }

  function startTimer() {
    stopTimer();
    elapsedSec = 0;
    els.timerDisplay.textContent = formatTime(0);
    timerId = setInterval(() => {
      elapsedSec += 1;
      els.timerDisplay.textContent = formatTime(elapsedSec);
    }, 1000);
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function loadStage(index) {
    const stages = window.FLAG_STAGES;
    currentStageIndex = ((index % stages.length) + stages.length) % stages.length;
    const stage = getStage();

    foundIds = new Set();
    foundOrder = [];
    hearts = MAX_HEARTS;
    hintsLeft = MAX_HINTS;
    hintsUsed = 0;
    misses = 0;
    combo = 0;
    activeHintId = null;
    stageEnded = false;

    // Update active difficulty tab
    els.diffTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.diff === stage.difficulty);
    });

    // Stage badge & heading
    const groupStages = getDifficultyStages(stage.difficulty);
    const posInGroup = groupStages.findIndex((s) => s.id === stage.id) + 1;
    els.stageBadge.textContent = `${DIFF_LABELS[stage.difficulty]} ${posInGroup} / ${groupStages.length}`;
    els.stageBadge.className = `stage-badge diff-${stage.difficulty}`;
    els.countryName.textContent = stage.name;
    els.countryEn.textContent = stage.en;
    els.countryRegion.textContent = stage.region;

    // Render real & fake SVGs
    els.svgReal.innerHTML = stage.render(false);
    els.svgFake.innerHTML = stage.render(true);
    els.overlayReal.innerHTML = '';
    els.overlayFake.innerHTML = '';

    renderProgress();
    renderHearts();
    renderHints();
    renderDiscoveries();
    closeResultModal();
    startTimer();
  }

  function renderProgress() {
    const stage = getStage();
    const total = stage.diffs.length;
    const found = foundIds.size;

    els.progressDots.innerHTML = stage.diffs
      .map((_, i) => `<span class="prog-dot ${i < found ? 'found' : ''}"></span>`)
      .join('');
    els.progressText.textContent = `${found} / ${total}`;
  }

  function renderHearts() {
    let html = '';
    for (let i = 0; i < MAX_HEARTS; i++) {
      html += `<span class="heart ${i >= hearts ? 'lost' : ''}">♥</span>`;
    }
    els.heartsDisplay.innerHTML = html;
  }

  function renderHints() {
    els.hintCount.textContent = String(hintsLeft);
    els.btnHint.disabled = stageEnded || hintsLeft <= 0 || foundIds.size >= getStage().diffs.length;
  }

  function renderDiscoveries() {
    const stage = getStage();
    els.discoveriesList.innerHTML = stage.diffs
      .map((_, idx) => {
        const foundId = foundOrder[idx];
        if (foundId) {
          const diff = stage.diffs.find((d) => d.id === foundId);
          return `
            <li class="discovery-chip found">
              <span class="chip-num">${idx + 1}</span>
              <span>${diff.label}</span>
            </li>
          `;
        }
        return `
          <li class="discovery-chip">
            <span class="chip-num">${idx + 1}</span>
            <span>？？？</span>
          </li>
        `;
      })
      .join('');
  }

  function isPointInDiff(x, y, diff) {
    const dx = x - diff.x;
    const dy = y - diff.y;
    if (diff.rx && diff.ry) {
      const rx = diff.rx * 1.1;
      const ry = diff.ry * 1.15;
      return (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) <= 1;
    }
    const r = (diff.r || 24) * 1.1;
    return Math.hypot(dx, dy) <= r;
  }

  function appendFoundMarker(diff, orderNum) {
    const isWide = Boolean(diff.rx && diff.ry);
    const markerMarkup = isWide
      ? `
        <g class="marker-ring" data-diff="${diff.id}">
          <rect
            x="${(diff.x - diff.rx * 0.88).toFixed(1)}"
            y="${(diff.y - diff.ry * 0.85).toFixed(1)}"
            width="${(diff.rx * 1.76).toFixed(1)}"
            height="${(diff.ry * 1.7).toFixed(1)}"
            rx="10"
            fill="rgba(22, 163, 74, 0.14)"
            stroke="#16A34A"
            stroke-width="3.5"
          />
          <circle cx="${Math.min(284, diff.x + diff.rx * 0.78).toFixed(1)}" cy="${Math.max(16, diff.y - diff.ry * 0.65).toFixed(1)}" r="10.5" fill="#16A34A" stroke="#FFFFFF" stroke-width="2"/>
          <text x="${Math.min(284, diff.x + diff.rx * 0.78).toFixed(1)}" y="${Math.max(16, diff.y - diff.ry * 0.65).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${orderNum}</text>
        </g>
      `
      : `
        <g class="marker-ring" data-diff="${diff.id}">
          <circle cx="${diff.x}" cy="${diff.y}" r="${Math.max(18, (diff.r || 24) * 0.9)}" fill="rgba(22, 163, 74, 0.14)" stroke="#FFFFFF" stroke-width="6"/>
          <circle cx="${diff.x}" cy="${diff.y}" r="${Math.max(18, (diff.r || 24) * 0.9)}" fill="none" stroke="#16A34A" stroke-width="3.5"/>
          <circle cx="${Math.min(286, diff.x + Math.max(14, (diff.r || 24) * 0.68)).toFixed(1)}" cy="${Math.max(14, diff.y - Math.max(14, (diff.r || 24) * 0.68)).toFixed(1)}" r="10" fill="#16A34A" stroke="#FFFFFF" stroke-width="2"/>
          <text x="${Math.min(286, diff.x + Math.max(14, (diff.r || 24) * 0.68)).toFixed(1)}" y="${Math.max(14, diff.y - Math.max(14, (diff.r || 24) * 0.68)).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${orderNum}</text>
        </g>
      `;

    els.overlayReal.insertAdjacentHTML('beforeend', markerMarkup);
    els.overlayFake.insertAdjacentHTML('beforeend', markerMarkup);
  }

  function clearHintMarkers() {
    [els.overlayReal, els.overlayFake].forEach((ov) => {
      ov.querySelectorAll('.hint-group').forEach((el) => el.remove());
    });
    activeHintId = null;
  }

  function showHintMarker(diff) {
    clearHintMarkers();
    activeHintId = diff.id;
    const r = diff.rx ? Math.max(28, diff.ry + 12) : Math.max(26, (diff.r || 24) + 6);
    const markup = `
      <g class="hint-group">
        <circle class="hint-pulse" cx="${diff.x}" cy="${diff.y}" r="${r}" fill="rgba(245, 158, 11, 0.16)" stroke="#F59E0B" stroke-width="3.5" stroke-dasharray="6 4"/>
      </g>
    `;
    els.overlayReal.insertAdjacentHTML('beforeend', markup);
    els.overlayFake.insertAdjacentHTML('beforeend', markup);
  }

  function showMissMarker(overlayEl, x, y) {
    const id = `miss_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const markup = `
      <g id="${id}" class="miss-mark">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="rgba(217, 56, 41, 0.16)" stroke="#D93829" stroke-width="2.5"/>
        <line x1="${(x - 6).toFixed(1)}" y1="${(y - 6).toFixed(1)}" x2="${(x + 6).toFixed(1)}" y2="${(y + 6).toFixed(1)}" stroke="#D93829" stroke-width="3" stroke-linecap="round"/>
        <line x1="${(x + 6).toFixed(1)}" y1="${(y - 6).toFixed(1)}" x2="${(x - 6).toFixed(1)}" y2="${(y + 6).toFixed(1)}" stroke="#D93829" stroke-width="3" stroke-linecap="round"/>
      </g>
    `;
    overlayEl.insertAdjacentHTML('beforeend', markup);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.remove();
    }, 700);
  }

  function revealUnfoundMarkers() {
    const stage = getStage();
    stage.diffs.forEach((diff) => {
      if (foundIds.has(diff.id)) return;
      const r = diff.rx ? Math.max(24, diff.ry + 8) : Math.max(22, (diff.r || 24));
      const markup = `
        <g class="marker-ring">
          <circle cx="${diff.x}" cy="${diff.y}" r="${r}" fill="rgba(217, 119, 6, 0.16)" stroke="#D97706" stroke-width="3.2" stroke-dasharray="5 3"/>
        </g>
      `;
      els.overlayReal.insertAdjacentHTML('beforeend', markup);
      els.overlayFake.insertAdjacentHTML('beforeend', markup);
    });
  }

  function handleFlagClick(evt, which) {
    if (stageEnded) return;
    const frame = which === 'real' ? els.frameReal : els.frameFake;
    const card = which === 'real' ? els.cardReal : els.cardFake;
    const overlay = which === 'real' ? els.overlayReal : els.overlayFake;

    const rect = frame.getBoundingClientRect();
    const x = ((evt.clientX - rect.left) / rect.width) * 300;
    const y = ((evt.clientY - rect.top) / rect.height) * 200;

    const stage = getStage();

    // Check unfound diffs first
    const unfoundMatches = stage.diffs.filter(
      (d) => !foundIds.has(d.id) && isPointInDiff(x, y, d)
    );

    if (unfoundMatches.length > 0) {
      unfoundMatches.sort(
        (a, b) => Math.hypot(x - a.x, y - a.y) - Math.hypot(x - b.x, y - b.y)
      );
      const hit = unfoundMatches[0];
      foundIds.add(hit.id);
      foundOrder.push(hit.id);
      combo += 1;

      if (activeHintId === hit.id) {
        clearHintMarkers();
      }

      appendFoundMarker(hit, foundOrder.length);
      window.soundEngine.playFound(combo);
      renderProgress();
      renderDiscoveries();
      renderHints();

      if (foundIds.size === stage.diffs.length) {
        handleStageClear();
      }
      return;
    }

    // Ignore clicks on already-found spots so players aren't penalized
    const alreadyFound = stage.diffs.some(
      (d) => foundIds.has(d.id) && isPointInDiff(x, y, d)
    );
    if (alreadyFound) return;

    // Miss!
    combo = 0;
    misses += 1;
    hearts = Math.max(0, hearts - 1);
    window.soundEngine.playMiss();
    showMissMarker(overlay, x, y);
    renderHearts();

    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');

    if (hearts <= 0) {
      handleGameOver();
    }
  }

  function calculateStars() {
    if (misses === 0 && hintsUsed === 0) return 3;
    if (misses <= 2 && hintsUsed <= 1) return 2;
    return 1;
  }

  function handleStageClear() {
    stageEnded = true;
    stopTimer();
    clearHintMarkers();
    renderHints();

    const stage = getStage();
    const stars = calculateStars();

    const prev = progress[stage.id];
    progress[stage.id] = {
      stars: Math.max(stars, prev?.stars || 0),
      bestTime: prev ? Math.min(elapsedSec, prev.bestTime) : elapsedSec,
    };
    saveProgress();
    updateClearedBadge();

    setTimeout(() => {
      window.soundEngine.playClear();
      launchConfetti();
      openResultModal(true, stars);
    }, 520);
  }

  function handleGameOver() {
    stageEnded = true;
    stopTimer();
    clearHintMarkers();
    renderHints();
    revealUnfoundMarkers();

    setTimeout(() => {
      window.soundEngine.playGameOver();
      openResultModal(false, 0);
    }, 450);
  }

  function openResultModal(isWin, stars) {
    const stage = getStage();

    if (isWin) {
      els.modalStars.innerHTML = [1, 2, 3]
        .map((n) => `<span class="${n <= stars ? 'star-on' : 'star-off'}">★</span>`)
        .join('');
      els.modalTitle.textContent = 'ステージクリア！';
      els.modalSubtitle.textContent = `${stage.name}の間違いをすべて見つけました！`;
      els.modalBtnNext.classList.remove('hidden');
      els.modalBtnNext.textContent =
        currentStageIndex < window.FLAG_STAGES.length - 1
          ? '次の国旗へ →'
          : '最初の国旗へ戻る';
    } else {
      els.modalStars.innerHTML = `<span class="star-off">★ ★ ★</span>`;
      els.modalTitle.textContent = 'ライフがなくなりました';
      els.modalSubtitle.textContent = `${stage.name}（${foundIds.size} / ${stage.diffs.length} 箇所発見）`;
      els.modalBtnNext.classList.add('hidden');
    }

    els.modalTime.textContent = formatTime(elapsedSec);
    els.modalMisses.textContent = `${misses}回`;
    els.modalHints.textContent = `${hintsUsed}回`;
    els.modalTrivia.textContent = stage.trivia;

    els.resultModal.classList.remove('hidden');
  }

  function closeResultModal() {
    els.resultModal.classList.add('hidden');
  }

  function openGallery() {
    const stages = window.FLAG_STAGES;
    const clearedCount = Object.keys(progress).length;
    els.gallerySummary.textContent = `${clearedCount} / ${stages.length} カ国クリア済み — 好きな国旗を選んで挑戦できます`;

    const groups = [
      { key: 'easy', title: '初級（間違い 3箇所）' },
      { key: 'medium', title: '中級（間違い 4箇所）' },
      { key: 'hard', title: '上級（間違い 5箇所）' },
    ];

    els.galleryContent.innerHTML = groups
      .map((g) => {
        const items = stages
          .map((s, idx) => ({ stage: s, idx }))
          .filter((x) => x.stage.difficulty === g.key)
          .map(({ stage, idx }) => {
            const rec = progress[stage.id];
            const starHtml = rec
              ? [1, 2, 3]
                  .map((n) => `<span class="${n <= rec.stars ? 'star-on' : 'star-off'}">★</span>`)
                  .join('')
              : `<span class="star-off">未クリア</span>`;
            const isCurrent = idx === currentStageIndex;
            return `
              <button class="gallery-item ${isCurrent ? 'current' : ''}" data-index="${idx}" type="button">
                <div class="gallery-thumb">
                  <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">${stage.render(false)}</svg>
                </div>
                <div class="gallery-item-meta">
                  <span class="gallery-item-name">${stage.name}</span>
                  <span class="gallery-item-stars">${starHtml}</span>
                </div>
              </button>
            `;
          })
          .join('');
        return `
          <section>
            <h3 class="gallery-section-title">${g.title}</h3>
            <div class="gallery-grid">${items}</div>
          </section>
        `;
      })
      .join('');

    els.galleryContent.querySelectorAll('.gallery-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.index);
        closeGallery();
        loadStage(idx);
      });
    });

    els.galleryModal.classList.remove('hidden');
  }

  function closeGallery() {
    els.galleryModal.classList.add('hidden');
  }

  function useHint() {
    if (stageEnded || hintsLeft <= 0) return;
    const stage = getStage();
    const unfound = stage.diffs.filter((d) => !foundIds.has(d.id));
    if (unfound.length === 0) return;

    // Pick one not already hinted if possible
    const target = unfound.find((d) => d.id !== activeHintId) || unfound[0];
    hintsLeft -= 1;
    hintsUsed += 1;
    window.soundEngine.playHint();
    showHintMarker(target);
    renderHints();
  }

  // Lightweight Confetti Celebration
  function launchConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#D93829', '#2563EB', '#16A34A', '#F59E0B', '#EC4899', '#14B8A6'];
    const particles = Array.from({ length: 75 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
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
        if (frame > 45) p.alpha -= 0.025;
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

      if (alive && frame < 110) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(tick);
  }

  // Event Listeners
  els.frameReal.addEventListener('click', (e) => handleFlagClick(e, 'real'));
  els.frameFake.addEventListener('click', (e) => handleFlagClick(e, 'fake'));

  els.btnHint.addEventListener('click', useHint);
  els.btnRestart.addEventListener('click', () => loadStage(currentStageIndex));
  els.btnPrevStage.addEventListener('click', () => loadStage(currentStageIndex - 1));
  els.btnNextStage.addEventListener('click', () => loadStage(currentStageIndex + 1));

  els.diffTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const diff = btn.dataset.diff;
      const idx = window.FLAG_STAGES.findIndex((s) => s.difficulty === diff);
      if (idx !== -1) loadStage(idx);
    });
  });

  els.btnSound.addEventListener('click', () => {
    window.soundEngine.toggleMute();
    updateSoundUI();
  });

  els.btnGallery.addEventListener('click', openGallery);
  els.btnCloseGallery.addEventListener('click', closeGallery);
  els.galleryModal.addEventListener('click', (e) => {
    if (e.target === els.galleryModal) closeGallery();
  });

  els.modalBtnNext.addEventListener('click', () => {
    loadStage(currentStageIndex + 1);
  });
  els.modalBtnRetry.addEventListener('click', () => {
    loadStage(currentStageIndex);
  });
  els.modalBtnGallery.addEventListener('click', () => {
    closeResultModal();
    openGallery();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeGallery();
    }
  });

  // Init
  updateSoundUI();
  updateClearedBadge();
  loadStage(0);
})();
