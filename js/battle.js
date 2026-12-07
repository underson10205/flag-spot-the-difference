/**
 * Country Battle Mode (国バトル — 全206カ国＋未承認国家＋カスタム日本語入力対応)
 */

(function () {
  // Curated battle profiles for notable countries & all unrecognized states
  const CURATED_PROFILES = {
    jp: { atk: 84, def: 86, spd: 92, sp: 90, special: '桜吹雪・新幹線ラッシュ' },
    kr: { atk: 82, def: 78, spd: 90, sp: 88, special: '太極ハーモニー・ブレイク' },
    cn: { atk: 92, def: 86, spd: 81, sp: 90, special: '万里の長城・龍脈インパクト' },
    in: { atk: 88, def: 82, spd: 76, sp: 92, special: '24連アショーカ・チャクラ' },
    ph: { atk: 76, def: 74, spd: 86, sp: 84, special: '八光のサンバースト' },
    my: { atk: 78, def: 79, spd: 82, sp: 85, special: '栄光の14連スターストライク' },
    tr: { atk: 85, def: 83, spd: 80, sp: 86, special: 'クレセント・オスマン斬り' },
    il: { atk: 87, def: 89, spd: 85, sp: 84, special: 'ダビデの星・アイアンシールド' },
    vn: { atk: 80, def: 82, spd: 88, sp: 82, special: '金星ライジング・インパクト' },
    th: { atk: 79, def: 78, spd: 85, sp: 86, special: 'ムエタイ・トライロング連撃' },
    id: { atk: 82, def: 80, spd: 81, sp: 84, special: '赤道ボルケーノ・ウェーブ' },
    sg: { atk: 80, def: 86, spd: 90, sp: 88, special: 'マーライオン・ハイドロキャノン' },
    np: { atk: 81, def: 87, spd: 82, sp: 91, special: 'ヒマラヤ三角旗・エベレスト斬' },
    bt: { atk: 79, def: 85, spd: 81, sp: 92, special: '雷龍ドゥク・サンダーボルト' },

    gb: { atk: 86, def: 88, spd: 80, sp: 89, special: 'ユニオン・ロイヤルガード' },
    fr: { atk: 85, def: 82, spd: 84, sp: 92, special: 'トリコロール・レボリューション' },
    de: { atk: 89, def: 90, spd: 81, sp: 84, special: '鉄壁のマイスター・ブリッツ' },
    it: { atk: 81, def: 80, spd: 84, sp: 91, special: 'ルネサンス・グランドフィナーレ' },
    es: { atk: 83, def: 79, spd: 86, sp: 88, special: '情熱のフラメンコ・マタドール' },
    gr: { atk: 79, def: 84, spd: 78, sp: 93, special: 'オリンポス神々の雷撃' },
    no: { atk: 81, def: 87, spd: 82, sp: 85, special: 'フィヨルド・オーロラクロス' },
    se: { atk: 82, def: 85, spd: 84, sp: 88, special: 'トレクローノル・ノーベル閃光' },
    ch: { atk: 76, def: 95, spd: 82, sp: 88, special: 'アルプス絶対中立シールド' },
    fi: { atk: 78, def: 86, spd: 83, sp: 89, special: '白夜のサウナ・ブリザード' },
    ua: { atk: 84, def: 85, spd: 83, sp: 86, special: '黄金小麦と蒼天のトライデント' },
    ru: { atk: 90, def: 88, spd: 76, sp: 84, special: 'シベリア極寒ブリザード' },
    va: { atk: 72, def: 92, spd: 78, sp: 96, special: 'サン・ピエトロ聖なる祝福' },

    us: { atk: 93, def: 85, spd: 83, sp: 89, special: 'スターズ＆ストライプス・キャノン' },
    ca: { atk: 80, def: 88, spd: 82, sp: 85, special: 'メープル・オーロラストーム' },
    mx: { atk: 84, def: 79, spd: 85, sp: 89, special: 'アステカ黄金ワシ急降下' },
    pa: { atk: 75, def: 78, spd: 86, sp: 84, special: '大洋貫通パナマキャナル波' },
    cu: { atk: 80, def: 79, spd: 87, sp: 85, special: 'カリブの情熱サルサ・ビート' },

    br: { atk: 88, def: 79, spd: 89, sp: 92, special: 'サンバ・カーニバルストーム' },
    ar: { atk: 86, def: 78, spd: 88, sp: 89, special: '五月の太陽・タンゴブレイズ' },
    cl: { atk: 79, def: 83, spd: 84, sp: 84, special: 'アンデス孤独の星スラッシュ' },
    co: { atk: 80, def: 78, spd: 85, sp: 86, special: 'エルドラド黄金コーヒー嵐' },

    za: { atk: 83, def: 82, spd: 84, sp: 86, special: 'レインボー・ユナイトYブレード' },
    eg: { atk: 84, def: 86, spd: 76, sp: 93, special: 'ファラオのピラミッド召喚' },
    ng: { atk: 84, def: 79, spd: 88, sp: 84, special: 'グリーン・イーグルス疾風撃' },
    ma: { atk: 80, def: 81, spd: 84, sp: 87, special: 'サハラ砂漠のソロモン五芒星' },

    au: { atk: 84, def: 85, spd: 85, sp: 85, special: 'サザンクロス・ブーメラン' },
    nz: { atk: 80, def: 84, spd: 86, sp: 87, special: 'オールブラックス・ハカ衝撃波' },

    // Unrecognized / Partially Recognized States
    tw: { atk: 83, def: 86, spd: 90, sp: 90, special: '青天白日・半導体レーザー' },
    ps: { atk: 80, def: 84, spd: 84, sp: 88, special: 'オリーブの枝・不屈の連撃' },
    xk: { atk: 79, def: 82, spd: 86, sp: 86, special: '六星バルカン・ストライク' },
    eh: { atk: 78, def: 83, spd: 87, sp: 85, special: 'サハラ砂嵐・ミラージュ斬' },
    somaliland: { atk: 80, def: 84, spd: 85, sp: 87, special: 'ハルゲイサ独立の黒星弾' },
    'northern-cyprus': { atk: 79, def: 82, spd: 83, sp: 86, special: '地中海クレセント・ブレイド' },
    abkhazia: { atk: 81, def: 84, spd: 84, sp: 87, special: '開かれた手のひら・七星掌底' },
    'south-ossetia': { atk: 82, def: 85, spd: 80, sp: 84, special: 'コーカサス三色アバランシェ' },
    transnistria: { atk: 83, def: 86, spd: 79, sp: 85, special: 'ドニエストル紅緑キャノン' },
    ck: { atk: 76, def: 80, spd: 88, sp: 86, special: '南太平洋15星リングウェーブ' },
    nu: { atk: 75, def: 81, spd: 87, sp: 86, special: 'ポリネシア黄金サンゴ波' },
    sealand: { atk: 78, def: 90, spd: 85, sp: 93, special: '北海プラットフォーム要塞砲' },
  };

  const REGION_SPECIALS = {
    'アジア': ['オリエンタル・ドラゴン閃', 'アジア疾風ストライク', 'シルクロード光波'],
    'ヨーロッパ': ['ロイヤル・クレスト斬', 'コンチネンタル・ブリッツ', '古城の騎士団ラッシュ'],
    '北・中央アメリカ': ['アトランティック・ストーム', 'カリビアン・サンフレア', 'フロンティア・キャノン'],
    '南アメリカ': ['アンデス・サンダーボルト', 'アマゾン・テンペスト', '南十字メテオ'],
    'アフリカ': ['サバンナ・ライオンファング', 'グレートリフト・インパクト', '太陽のオアシス波'],
    'オセアニア': ['パシフィック・タイダルウェーブ', 'コーラルリーフ・バースト', 'サザンクロス閃光'],
    '未承認・一部承認': ['デファクト・インディペンデンス砲', '国境突破ブレイカー'],
  };

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function buildRoster() {
    return window.COUNTRIES_DATA.map((c) => {
      const p = CURATED_PROFILES[c.id];
      const h = hashString(c.id + c.name);
      const pool = REGION_SPECIALS[c.region] || REGION_SPECIALS['アジア'];
      return {
        id: c.id,
        name: c.name,
        en: c.en,
        region: c.region,
        unrecognized: c.unrecognized,
        aliases: c.aliases || [],
        atk: p ? p.atk : 74 + (h % 17),
        def: p ? p.def : 74 + ((h >> 3) % 17),
        spd: p ? p.spd : 74 + ((h >> 6) % 17),
        sp: p ? p.sp : 76 + ((h >> 9) % 16),
        special: p ? p.special : `${c.name}・${pool[h % pool.length]}`,
        renderHtml: c.renderHtml,
      };
    });
  }

  let ROSTER = [];

  function normalizeText(str) {
    return (str || '')
      .trim()
      .toLowerCase()
      .replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
      .replace(/\s+/g, '');
  }

  function makeCustomFighter(rawName) {
    const clean = rawName.trim();
    const h = hashString(clean);
    const palettes = [
      ['#1D4ED8', '#FACC15', '#FFFFFF'],
      ['#DC2626', '#FFFFFF', '#1E293B'],
      ['#15803D', '#F59E0B', '#FFFFFF'],
      ['#7C3AED', '#FDE047', '#FFFFFF'],
      ['#0F766E', '#F97316', '#FFFFFF'],
    ];
    const [c1, c2, c3] = palettes[h % palettes.length];
    return {
      id: `custom_${h}`,
      name: clean,
      en: 'CUSTOM',
      region: 'カスタム参戦',
      unrecognized: false,
      aliases: [],
      atk: 75 + (h % 18),
      def: 75 + ((h >> 3) % 18),
      spd: 75 + ((h >> 6) % 18),
      sp: 78 + ((h >> 9) % 16),
      special: `${clean}・ワールドブレイカー`,
      renderHtml() {
        return `
          <svg class="flag-svg" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
            <rect width="300" height="200" fill="${c1}"/>
            <polygon points="0,0 140,100 0,200" fill="${c2}"/>
            <circle cx="185" cy="100" r="42" fill="${c3}" opacity="0.92"/>
            <text x="185" y="103" text-anchor="middle" dominant-baseline="central" fill="${c1}" font-size="34" font-weight="800" font-family="Noto Sans JP, sans-serif">${clean.slice(0, 1)}</text>
          </svg>
        `;
      },
    };
  }

  function resolveFighter(inputStr) {
    const q = normalizeText(inputStr);
    if (!q) return null;

    for (const c of ROSTER) {
      if (normalizeText(c.name) === q) return c;
      if (c.en && normalizeText(c.en) === q) return c;
      if (c.aliases.some((a) => normalizeText(a) === q)) return c;
    }

    for (const c of ROSTER) {
      if (normalizeText(c.name).includes(q)) return c;
      if (c.aliases.some((a) => normalizeText(a).includes(q))) return c;
      if (c.en && normalizeText(c.en).includes(q)) return c;
    }

    return makeCustomFighter(inputStr);
  }

  function searchCandidates(inputStr) {
    const q = normalizeText(inputStr);
    if (!q) return ROSTER.slice(0, 10);
    return ROSTER.filter((c) => {
      if (normalizeText(c.name).includes(q)) return true;
      if (c.aliases.some((a) => normalizeText(a).includes(q))) return true;
      if (c.en && normalizeText(c.en).includes(q)) return true;
      return false;
    }).slice(0, 10);
  }

  const els = {
    input1: document.getElementById('battle-input-1'),
    input2: document.getElementById('battle-input-2'),
    suggest1: document.getElementById('battle-suggest-1'),
    suggest2: document.getElementById('battle-suggest-2'),
    preview1: document.getElementById('battle-preview-1'),
    preview2: document.getElementById('battle-preview-2'),
    btnRandom: document.getElementById('battle-btn-random'),
    btnFight: document.getElementById('battle-btn-fight'),
    btnBack: document.getElementById('battle-btn-back'),
    presetBtns: document.querySelectorAll('.preset-chip'),

    setupBox: document.getElementById('battle-setup'),
    arenaBox: document.getElementById('battle-arena'),
    speedBtn: document.getElementById('battle-btn-speed'),
    rematchBtn: document.getElementById('battle-btn-rematch'),
    changeBtn: document.getElementById('battle-btn-change'),

    fighterCard1: document.getElementById('fighter-card-1'),
    fighterCard2: document.getElementById('fighter-card-2'),
    fighterName1: document.getElementById('fighter-name-1'),
    fighterName2: document.getElementById('fighter-name-2'),
    fighterFlag1: document.getElementById('fighter-flag-1'),
    fighterFlag2: document.getElementById('fighter-flag-2'),
    fighterHpBar1: document.getElementById('fighter-hp-1'),
    fighterHpBar2: document.getElementById('fighter-hp-2'),
    fighterHpText1: document.getElementById('fighter-hp-text-1'),
    fighterHpText2: document.getElementById('fighter-hp-text-2'),
    fighterSpBar1: document.getElementById('fighter-sp-1'),
    fighterSpBar2: document.getElementById('fighter-sp-2'),
    fighterStats1: document.getElementById('fighter-stats-1'),
    fighterStats2: document.getElementById('fighter-stats-2'),
    fighterPop1: document.getElementById('fighter-pop-1'),
    fighterPop2: document.getElementById('fighter-pop-2'),
    fighterCrown1: document.getElementById('fighter-crown-1'),
    fighterCrown2: document.getElementById('fighter-crown-2'),

    bannerBox: document.getElementById('battle-banner'),
    logList: document.getElementById('battle-log'),
    battleError: document.getElementById('battle-error'),
  };

  let battleTimer = null;
  let fastMode = false;
  let currentF1 = null;
  let currentF2 = null;

  function renderPreview(slot, val) {
    const box = slot === 1 ? els.preview1 : els.preview2;
    const f = resolveFighter(val);
    if (!f) {
      box.innerHTML = `<div class="preview-empty">国名を入力すると国旗が表示されます</div>`;
      return;
    }
    const badge = f.unrecognized ? `<span class="unrec-tag">未承認・一部承認</span>` : '';
    box.innerHTML = `
      <div class="preview-flag">${f.renderHtml()}</div>
      <div class="preview-info">
        <div class="preview-name">${f.name} ${badge}</div>
        <div class="preview-special">必殺：${f.special}</div>
      </div>
    `;
  }

  function showSuggestions(slot) {
    const input = slot === 1 ? els.input1 : els.input2;
    const box = slot === 1 ? els.suggest1 : els.suggest2;
    const matches = searchCandidates(input.value);
    if (matches.length === 0) {
      box.classList.add('hidden');
      return;
    }
    box.innerHTML = matches
      .map(
        (c) => `
          <button class="suggest-item" type="button" data-name="${c.name}">
            <span class="suggest-mini-flag">${c.renderHtml()}</span>
            <span>${c.name}</span>
            ${c.unrecognized ? `<span class="unrec-mini">未承認</span>` : ''}
          </button>
        `
      )
      .join('');
    box.classList.remove('hidden');

    box.querySelectorAll('.suggest-item').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        input.value = btn.dataset.name;
        renderPreview(slot, input.value);
        box.classList.add('hidden');
        els.battleError.classList.add('hidden');
      });
    });
  }

  function setRandomMatchup() {
    const idx1 = Math.floor(Math.random() * ROSTER.length);
    let idx2 = Math.floor(Math.random() * ROSTER.length);
    while (idx2 === idx1) idx2 = Math.floor(Math.random() * ROSTER.length);
    els.input1.value = ROSTER[idx1].name;
    els.input2.value = ROSTER[idx2].name;
    renderPreview(1, els.input1.value);
    renderPreview(2, els.input2.value);
    els.battleError.classList.add('hidden');
  }

  function clearBattleTimer() {
    if (battleTimer) {
      clearTimeout(battleTimer);
      battleTimer = null;
    }
  }

  function showPop(slot, text, kind = 'dmg') {
    const pop = slot === 1 ? els.fighterPop1 : els.fighterPop2;
    pop.textContent = text;
    pop.className = `dmg-pop pop-${kind}`;
    void pop.offsetWidth;
    pop.classList.add('show');
  }

  function addLog(text, kind = 'normal') {
    const li = document.createElement('li');
    li.className = `log-item log-${kind}`;
    li.textContent = text;
    els.logList.prepend(li);
  }

  function updateFighterBars(slot, hp, maxHp, sp) {
    const hpBar = slot === 1 ? els.fighterHpBar1 : els.fighterHpBar2;
    const hpText = slot === 1 ? els.fighterHpText1 : els.fighterHpText2;
    const spBar = slot === 1 ? els.fighterSpBar1 : els.fighterSpBar2;

    const pct = Math.max(0, (hp / maxHp) * 100);
    hpBar.style.width = `${pct.toFixed(1)}%`;
    hpBar.classList.toggle('warn', pct <= 50 && pct > 22);
    hpBar.classList.toggle('danger', pct <= 22);
    hpText.textContent = `${Math.max(0, Math.round(hp))} / ${maxHp}`;
    spBar.style.width = `${Math.min(100, sp)}%`;
  }

  function startBattle() {
    const name1 = els.input1.value.trim();
    const name2 = els.input2.value.trim();

    if (!name1 || !name2) {
      els.battleError.textContent = '2つの国名を入力してください（例：日本 と ソマリランド）';
      els.battleError.classList.remove('hidden');
      return;
    }

    els.battleError.classList.add('hidden');
    clearBattleTimer();

    currentF1 = resolveFighter(name1);
    currentF2 = resolveFighter(name2);

    runBattleLoop(currentF1, currentF2);
  }

  function runBattleLoop(f1, f2) {
    clearBattleTimer();
    els.setupBox.classList.add('hidden');
    els.arenaBox.classList.remove('hidden');

    const maxHp1 = 220 + Math.round(f1.def * 0.9);
    const maxHp2 = 220 + Math.round(f2.def * 0.9);
    const state = [
      { fighter: f1, hp: maxHp1, maxHp: maxHp1, sp: 20 },
      { fighter: f2, hp: maxHp2, maxHp: maxHp2, sp: 20 },
    ];

    els.fighterName1.textContent = f1.name;
    els.fighterName2.textContent = f2.name;
    els.fighterFlag1.innerHTML = f1.renderHtml();
    els.fighterFlag2.innerHTML = f2.renderHtml();
    els.fighterStats1.textContent = `ATK ${f1.atk} / DEF ${f1.def} / SPD ${f1.spd}`;
    els.fighterStats2.textContent = `ATK ${f2.atk} / DEF ${f2.def} / SPD ${f2.spd}`;
    els.fighterCrown1.classList.add('hidden');
    els.fighterCrown2.classList.add('hidden');
    els.fighterCard1.classList.remove('winner', 'defeated');
    els.fighterCard2.classList.remove('winner', 'defeated');

    updateFighterBars(1, state[0].hp, state[0].maxHp, state[0].sp);
    updateFighterBars(2, state[1].hp, state[1].maxHp, state[1].sp);

    els.logList.innerHTML = '';
    els.bannerBox.textContent = `⚔️ ${f1.name} VS ${f2.name} — バトル開始！`;
    els.bannerBox.className = 'battle-banner';
    els.rematchBtn.classList.add('hidden');
    els.changeBtn.classList.add('hidden');

    addLog(`⚔️ ${f1.name} と ${f2.name} が激突！`, 'start');

    let turnIdx = f1.spd + Math.random() * 10 >= f2.spd + Math.random() * 10 ? 0 : 1;
    let turnNum = 0;

    function step() {
      turnNum += 1;
      const atkSlot = turnIdx;
      const defSlot = 1 - turnIdx;
      const A = state[atkSlot];
      const D = state[defSlot];
      const atkCard = atkSlot === 0 ? els.fighterCard1 : els.fighterCard2;
      const defCard = defSlot === 0 ? els.fighterCard1 : els.fighterCard2;

      atkCard.classList.remove('lunge-right', 'lunge-left', 'special-glow');
      defCard.classList.remove('hit-shake');
      void atkCard.offsetWidth;

      const isSpecial = A.sp >= 100;
      const dodgeChance = Math.max(0.04, Math.min(0.18, (D.fighter.spd - A.fighter.spd) * 0.004 + 0.07));
      const isMiss = !isSpecial && Math.random() < dodgeChance;
      const isCrit = !isMiss && !isSpecial && Math.random() < 0.18;

      atkCard.classList.add(atkSlot === 0 ? 'lunge-right' : 'lunge-left');

      if (isSpecial) {
        A.sp = 0;
        const dmg = Math.round((A.fighter.atk * 0.55 + A.fighter.sp * 0.45 - D.fighter.def * 0.25) * (0.95 + Math.random() * 0.18));
        const finalDmg = Math.max(42, dmg);
        D.hp = Math.max(0, D.hp - finalDmg);
        D.sp = Math.min(100, D.sp + 28);

        atkCard.classList.add('special-glow');
        defCard.classList.add('hit-shake');
        window.soundEngine.playSpecial();
        showPop(defSlot + 1, `必殺! -${finalDmg}`, 'special');
        els.bannerBox.textContent = `✨ ${A.fighter.name}の必殺技「${A.fighter.special}」！`;
        els.bannerBox.className = 'battle-banner banner-special';
        addLog(`✨ Turn ${turnNum}: ${A.fighter.name}の必殺技「${A.fighter.special}」発動！ ${D.fighter.name}に ${finalDmg} の特大ダメージ！`, 'special');
      } else if (isMiss) {
        A.sp = Math.min(100, A.sp + 22);
        D.sp = Math.min(100, D.sp + 18);
        window.soundEngine.playHint();
        showPop(defSlot + 1, 'MISS!', 'miss');
        els.bannerBox.textContent = `💨 ${D.fighter.name}は華麗に攻撃をかわした！`;
        els.bannerBox.className = 'battle-banner';
        addLog(`💨 Turn ${turnNum}: ${A.fighter.name}の攻撃！ しかし${D.fighter.name}は素早く回避した！`, 'miss');
      } else {
        const base = A.fighter.atk * 0.52 - D.fighter.def * 0.22 + 12;
        const mult = isCrit ? 1.55 : 1.0;
        const finalDmg = Math.max(14, Math.round(base * mult * (0.88 + Math.random() * 0.24)));
        D.hp = Math.max(0, D.hp - finalDmg);
        A.sp = Math.min(100, A.sp + (isCrit ? 38 : 28));
        D.sp = Math.min(100, D.sp + 22);

        defCard.classList.add('hit-shake');
        if (isCrit) {
          window.soundEngine.playCrit();
          showPop(defSlot + 1, `CRIT! -${finalDmg}`, 'crit');
          els.bannerBox.textContent = `💥 会心の一撃！ ${A.fighter.name}が ${finalDmg} ダメージ！`;
          els.bannerBox.className = 'battle-banner banner-crit';
          addLog(`💥 Turn ${turnNum}: ${A.fighter.name}の会心の一撃！ ${D.fighter.name}に ${finalDmg} の大ダメージ！`, 'crit');
        } else {
          window.soundEngine.playAttack();
          showPop(defSlot + 1, `-${finalDmg}`, 'dmg');
          els.bannerBox.textContent = `⚔️ ${A.fighter.name}の攻撃！ ${D.fighter.name}に ${finalDmg} ダメージ`;
          els.bannerBox.className = 'battle-banner';
          addLog(`⚔️ Turn ${turnNum}: ${A.fighter.name}の攻撃！ ${D.fighter.name}に ${finalDmg} のダメージ！`, 'normal');
        }
      }

      updateFighterBars(1, state[0].hp, state[0].maxHp, state[0].sp);
      updateFighterBars(2, state[1].hp, state[1].maxHp, state[1].sp);

      if (D.hp <= 0) {
        const winCard = atkSlot === 0 ? els.fighterCard1 : els.fighterCard2;
        const loseCard = defSlot === 0 ? els.fighterCard1 : els.fighterCard2;
        const winCrown = atkSlot === 0 ? els.fighterCrown1 : els.fighterCrown2;
        winCard.classList.add('winner');
        loseCard.classList.add('defeated');
        winCrown.classList.remove('hidden');

        els.bannerBox.textContent = `🏆 勝者：${A.fighter.name}！（${turnNum}ターンで決着）`;
        els.bannerBox.className = 'battle-banner banner-win';
        addLog(`🏆 決着！ ${A.fighter.name}が${D.fighter.name}に勝利した！`, 'win');
        els.rematchBtn.classList.remove('hidden');
        els.changeBtn.classList.remove('hidden');
        window.soundEngine.playClear();
        if (typeof window.launchAppConfetti === 'function') {
          window.launchAppConfetti();
        }
        return;
      }

      turnIdx = defSlot;
      battleTimer = setTimeout(step, fastMode ? 480 : 980);
    }

    battleTimer = setTimeout(step, 650);
  }

  function showSetup() {
    clearBattleTimer();
    els.arenaBox.classList.add('hidden');
    els.setupBox.classList.remove('hidden');
  }

  function initBattle() {
    ROSTER = buildRoster();
    renderPreview(1, els.input1.value);
    renderPreview(2, els.input2.value);

    [1, 2].forEach((slot) => {
      const input = slot === 1 ? els.input1 : els.input2;
      const box = slot === 1 ? els.suggest1 : els.suggest2;
      input.addEventListener('input', () => {
        renderPreview(slot, input.value);
        showSuggestions(slot);
        els.battleError.classList.add('hidden');
      });
      input.addEventListener('focus', () => showSuggestions(slot));
      input.addEventListener('blur', () => {
        setTimeout(() => box.classList.add('hidden'), 150);
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          box.classList.add('hidden');
          startBattle();
        }
      });
    });

    els.presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        els.input1.value = btn.dataset.p1;
        els.input2.value = btn.dataset.p2;
        renderPreview(1, els.input1.value);
        renderPreview(2, els.input2.value);
        els.battleError.classList.add('hidden');
      });
    });

    els.btnRandom.addEventListener('click', setRandomMatchup);
    els.btnFight.addEventListener('click', startBattle);
    els.btnBack.addEventListener('click', () => {
      clearBattleTimer();
      window.switchAppScreen('home');
    });
    els.rematchBtn.addEventListener('click', () => {
      if (currentF1 && currentF2) runBattleLoop(currentF1, currentF2);
    });
    els.changeBtn.addEventListener('click', showSetup);
    els.speedBtn.addEventListener('click', () => {
      fastMode = !fastMode;
      els.speedBtn.textContent = fastMode ? '速度：2x' : '速度：1x';
      els.speedBtn.classList.toggle('active', fastMode);
    });
  }

  window.countryBattle = {
    open() {
      showSetup();
      window.switchAppScreen('battle');
    },
    stop() {
      clearBattleTimer();
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBattle);
  } else {
    initBattle();
  }
})();
