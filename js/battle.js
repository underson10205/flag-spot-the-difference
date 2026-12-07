/**
 * Country Battle Mode (国バトル — 日本語入力対応)
 * Type any two country names in Japanese and watch them clash with unique stats & special moves!
 */

(function () {
  // Battle profiles for all 36 main countries
  const BATTLE_PROFILES = {
    jp: { aliases: ['にほん', 'にっぽん', 'ジャパン'], atk: 84, def: 86, spd: 92, sp: 90, special: '桜吹雪・新幹線ラッシュ' },
    kr: { aliases: ['かんこく', '韓国', 'だいかんみんこく'], atk: 82, def: 78, spd: 90, sp: 88, special: '太極ハーモニー・ブレイク' },
    in: { aliases: ['いんど'], atk: 88, def: 82, spd: 76, sp: 92, special: '24連アショーカ・チャクラ' },
    ph: { aliases: ['ふぃりぴん'], atk: 76, def: 74, spd: 86, sp: 84, special: '八光のサンバースト' },
    my: { aliases: ['まれーしあ'], atk: 78, def: 79, spd: 82, sp: 85, special: '栄光の14連スターストライク' },
    tr: { aliases: ['とるこ'], atk: 85, def: 83, spd: 80, sp: 86, special: 'クレセント・オスマン斬り' },
    il: { aliases: ['いすらえる'], atk: 87, def: 89, spd: 85, sp: 84, special: 'ダビデの星・アイアンシールド' },
    vn: { aliases: ['べとなむ'], atk: 80, def: 82, spd: 88, sp: 82, special: '金星ライジング・インパクト' },
    th: { aliases: ['たい'], atk: 79, def: 78, spd: 85, sp: 86, special: 'ムエタイ・トライロング連撃' },
    id: { aliases: ['いんどねしあ'], atk: 82, def: 80, spd: 81, sp: 84, special: '赤道ボルケーノ・ウェーブ' },

    uk: { aliases: ['いぎりす', '英国', 'えいこく', 'ぐれーとぶりてん'], atk: 86, def: 88, spd: 80, sp: 89, special: 'ユニオン・ロイヤルガード' },
    fr: { aliases: ['ふらんす', '仏国'], atk: 85, def: 82, spd: 84, sp: 92, special: 'トリコロール・レボリューション' },
    de: { aliases: ['どいつ', '独国'], atk: 89, def: 90, spd: 81, sp: 84, special: '鉄壁のマイスター・ブリッツ' },
    it: { aliases: ['いたりあ', '伊国'], atk: 81, def: 80, spd: 84, sp: 91, special: 'ルネサンス・グランドフィナーレ' },
    es: { aliases: ['すぺいん'], atk: 83, def: 79, spd: 86, sp: 88, special: '情熱のフラメンコ・マタドール' },
    gr: { aliases: ['ぎりしゃ'], atk: 79, def: 84, spd: 78, sp: 93, special: 'オリンポス神々の雷撃' },
    no: { aliases: ['のるうぇー'], atk: 81, def: 87, spd: 82, sp: 85, special: 'フィヨルド・オーロラクロス' },
    se: { aliases: ['すうぇーでん'], atk: 82, def: 85, spd: 84, sp: 88, special: 'トレクローノル・ノーベル閃光' },
    ch: { aliases: ['すいす'], atk: 76, def: 95, spd: 82, sp: 88, special: 'アルプス絶対中立シールド' },
    fi: { aliases: ['ふぃんらんど'], atk: 78, def: 86, spd: 83, sp: 89, special: '白夜のサウナ・ブリザード' },
    ua: { aliases: ['うくらいな'], atk: 84, def: 85, spd: 83, sp: 86, special: '黄金小麦と蒼天のトライデント' },

    usa: { aliases: ['あめりか', 'アメリカ', '米国', 'べいこく', 'あめりかがっしゅうこく'], atk: 93, def: 85, spd: 83, sp: 89, special: 'スターズ＆ストライプス・キャノン' },
    ca: { aliases: ['かなだ'], atk: 80, def: 88, spd: 82, sp: 85, special: 'メープル・オーロラストーム' },
    mx: { aliases: ['めきしこ'], atk: 84, def: 79, spd: 85, sp: 89, special: 'アステカ黄金ワシ急降下' },
    pa: { aliases: ['ぱなま'], atk: 75, def: 78, spd: 86, sp: 84, special: '大洋貫通パナマキャナル波' },
    cu: { aliases: ['きゅーば'], atk: 80, def: 79, spd: 87, sp: 85, special: 'カリブの情熱サルサ・ビート' },

    br: { aliases: ['ぶらじる'], atk: 88, def: 79, spd: 89, sp: 92, special: 'サンバ・カーニバルストーム' },
    ar: { aliases: ['あるぜんちん'], atk: 86, def: 78, spd: 88, sp: 89, special: '五月の太陽・タンゴブレイズ' },
    cl: { aliases: ['ちり'], atk: 79, def: 83, spd: 84, sp: 84, special: 'アンデス孤独の星スラッシュ' },
    co: { aliases: ['ころんびあ'], atk: 80, def: 78, spd: 85, sp: 86, special: 'エルドラド黄金コーヒー嵐' },

    za: { aliases: ['みなみあふりか'], atk: 83, def: 82, spd: 84, sp: 86, special: 'レインボー・ユナイトYブレード' },
    eg: { aliases: ['えじぷと'], atk: 84, def: 86, spd: 76, sp: 93, special: 'ファラオのピラミッド召喚' },
    ng: { aliases: ['ないじぇりあ'], atk: 84, def: 79, spd: 88, sp: 84, special: 'グリーン・イーグルス疾風撃' },
    ma: { aliases: ['もろっこ'], atk: 80, def: 81, spd: 84, sp: 87, special: 'サハラ砂漠のソロモン五芒星' },

    au: { aliases: ['おーすとらりあ', '豪州'], atk: 84, def: 85, spd: 85, sp: 85, special: 'サザンクロス・ブーメラン' },
    nz: { aliases: ['にゅーじーらんど'], atk: 80, def: 84, spd: 86, sp: 87, special: 'オールブラックス・ハカ衝撃波' },
  };

  // Extra popular countries so Japanese input matches even more countries with real SVG flags!
  const EXTRA_COUNTRIES = [
    {
      id: 'cn', name: '中華人民共和国', aliases: ['中国', 'ちゅうごく', 'ちゃいな'], region: 'アジア',
      atk: 92, def: 86, spd: 81, sp: 90, special: '万里の長城・龍脈インパクト',
      render() {
        const star = (cx, cy, r) => {
          const pts = [];
          for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? r : r * 0.4;
            const a = (-90 + i * 36) * Math.PI / 180;
            pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
          }
          return `<polygon points="${pts.join(' ')}" fill="#FFDE00"/>`;
        };
        return `
          <rect width="300" height="200" fill="#DE2910"/>
          ${star(50, 50, 24)}${star(96, 22, 8)}${star(114, 42, 8)}${star(114, 68, 8)}${star(96, 88, 8)}
        `;
      },
    },
    {
      id: 'ru', name: 'ロシア', aliases: ['ろしあ', 'ロシア連邦'], region: 'ヨーロッパ',
      atk: 90, def: 88, spd: 76, sp: 84, special: 'シベリア極寒ブリザード',
      render() {
        return `
          <rect x="0" y="0" width="300" height="66.7" fill="#FFFFFF"/>
          <rect x="0" y="66.7" width="300" height="66.6" fill="#0039A6"/>
          <rect x="0" y="133.3" width="300" height="66.7" fill="#D52B1E"/>
        `;
      },
    },
    {
      id: 'nl', name: 'オランダ', aliases: ['おらんだ'], region: 'ヨーロッパ',
      atk: 80, def: 84, spd: 85, sp: 87, special: '風車とチューリップ旋風',
      render() {
        return `
          <rect x="0" y="0" width="300" height="66.7" fill="#AE1C28"/>
          <rect x="0" y="66.7" width="300" height="66.6" fill="#FFFFFF"/>
          <rect x="0" y="133.3" width="300" height="66.7" fill="#21468B"/>
        `;
      },
    },
    {
      id: 'pl', name: 'ポーランド', aliases: ['ぽーらんど'], region: 'ヨーロッパ',
      atk: 82, def: 83, spd: 82, sp: 84, special: '白鷲のウィングド・フサール',
      render() {
        return `
          <rect x="0" y="0" width="300" height="100" fill="#FFFFFF"/>
          <rect x="0" y="100" width="300" height="100" fill="#DC143C"/>
        `;
      },
    },
    {
      id: 'be', name: 'ベルギー', aliases: ['べるぎー'], region: 'ヨーロッパ',
      atk: 79, def: 82, spd: 84, sp: 88, special: 'ロイヤル・ショコラ流星群',
      render() {
        return `
          <rect x="0" y="0" width="100" height="200" fill="#000000"/>
          <rect x="100" y="0" width="100" height="200" fill="#FDDA24"/>
          <rect x="200" y="0" width="100" height="200" fill="#EF3340"/>
        `;
      },
    },
    {
      id: 'at', name: 'オーストリア', aliases: ['おーすとりあ'], region: 'ヨーロッパ',
      atk: 78, def: 84, spd: 81, sp: 90, special: 'ウィーン交響楽・ソニック波',
      render() {
        return `
          <rect x="0" y="0" width="300" height="66.7" fill="#ED2939"/>
          <rect x="0" y="66.7" width="300" height="66.6" fill="#FFFFFF"/>
          <rect x="0" y="133.3" width="300" height="66.7" fill="#ED2939"/>
        `;
      },
    },
    {
      id: 'dk', name: 'デンマーク', aliases: ['でんまーく'], region: 'ヨーロッパ',
      atk: 80, def: 85, spd: 83, sp: 87, special: 'ヴァイキング・ダンネブロ斬',
      render() {
        return `
          <rect width="300" height="200" fill="#C60C30"/>
          <rect x="86" y="0" width="28" height="200" fill="#FFFFFF"/>
          <rect x="0" y="86" width="300" height="28" fill="#FFFFFF"/>
        `;
      },
    },
    {
      id: 'ie', name: 'アイルランド', aliases: ['あいるらんど'], region: 'ヨーロッパ',
      atk: 78, def: 82, spd: 86, sp: 88, special: 'エメラルド・ケルトの祝福',
      render() {
        return `
          <rect x="0" y="0" width="100" height="200" fill="#169B62"/>
          <rect x="100" y="0" width="100" height="200" fill="#FFFFFF"/>
          <rect x="200" y="0" width="100" height="200" fill="#FF883E"/>
        `;
      },
    },
    {
      id: 'pt', name: 'ポルトガル', aliases: ['ぽるとがる'], region: 'ヨーロッパ',
      atk: 82, def: 80, spd: 86, sp: 88, special: '大航海時代・アトランティック砲',
      render() {
        return `
          <rect x="0" y="0" width="120" height="200" fill="#006600"/>
          <rect x="120" y="0" width="180" height="200" fill="#FF0000"/>
          <circle cx="120" cy="100" r="34" fill="#FFCC00" stroke="#996600" stroke-width="2"/>
          <rect x="106" y="82" width="28" height="36" rx="6" fill="#FF0000" stroke="#FFFFFF" stroke-width="2"/>
          <rect x="112" y="88" width="16" height="24" rx="3" fill="#FFFFFF"/>
        `;
      },
    },
    {
      id: 'sg', name: 'シンガポール', aliases: ['しんがぽーる'], region: 'アジア',
      atk: 80, def: 86, spd: 90, sp: 88, special: 'マーライオン・ハイドロキャノン',
      render() {
        return `
          <rect x="0" y="0" width="300" height="100" fill="#EF3340"/>
          <rect x="0" y="100" width="300" height="100" fill="#FFFFFF"/>
          <circle cx="62" cy="50" r="32" fill="#FFFFFF"/>
          <circle cx="74" cy="50" r="28" fill="#EF3340"/>
          <circle cx="88" cy="36" r="4" fill="#FFFFFF"/>
          <circle cx="102" cy="46" r="4" fill="#FFFFFF"/>
          <circle cx="96" cy="62" r="4" fill="#FFFFFF"/>
          <circle cx="80" cy="62" r="4" fill="#FFFFFF"/>
          <circle cx="74" cy="46" r="4" fill="#FFFFFF"/>
        `;
      },
    },
    {
      id: 'pe', name: 'ペルー', aliases: ['ぺるー'], region: '南アメリカ',
      atk: 80, def: 81, spd: 82, sp: 89, special: 'マチュピチュ空中都市の光',
      render() {
        return `
          <rect x="0" y="0" width="100" height="200" fill="#D91023"/>
          <rect x="100" y="0" width="100" height="200" fill="#FFFFFF"/>
          <rect x="200" y="0" width="100" height="200" fill="#D91023"/>
        `;
      },
    },
    {
      id: 'tw', name: '台湾', aliases: ['たいわん', '中華民国'], region: 'アジア',
      atk: 81, def: 84, spd: 89, sp: 87, special: '青天白日・半導体レーザー',
      render() {
        let rays = '';
        for (let i = 0; i < 12; i++) {
          rays += `<polygon points="75,20 80,42 70,42" fill="#FFFFFF" transform="rotate(${i * 30} 75 50)"/>`;
        }
        return `
          <rect width="300" height="200" fill="#FE0000"/>
          <rect width="150" height="100" fill="#000095"/>
          ${rays}
          <circle cx="75" cy="50" r="16" fill="#000095"/>
          <circle cx="75" cy="50" r="13" fill="#FFFFFF"/>
        `;
      },
    },
  ];

  // Build unified fighter roster
  function buildRoster() {
    const list = window.COUNTRIES_DATA.map((c) => {
      const p = BATTLE_PROFILES[c.id] || { aliases: [], atk: 80, def: 80, spd: 80, sp: 80, special: 'ナショナル・ストライク' };
      return {
        id: c.id,
        name: c.name,
        en: c.en,
        region: c.region,
        aliases: p.aliases || [],
        atk: p.atk,
        def: p.def,
        spd: p.spd,
        sp: p.sp,
        special: p.special,
        render: c.render,
      };
    });
    EXTRA_COUNTRIES.forEach((ec) => {
      list.push({
        id: ec.id,
        name: ec.name,
        en: ec.id.toUpperCase(),
        region: ec.region,
        aliases: ec.aliases || [],
        atk: ec.atk,
        def: ec.def,
        spd: ec.spd,
        sp: ec.sp,
        special: ec.special,
        render: ec.render,
      });
    });
    return list;
  }

  let ROSTER = [];

  function normalizeText(str) {
    return (str || '')
      .trim()
      .toLowerCase()
      .replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60)) // Katakana -> Hiragana
      .replace(/\s+/g, '');
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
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
      ['#B91C1C', '#38BDF8', '#FFFFFF'],
    ];
    const [c1, c2, c3] = palettes[h % palettes.length];
    const specials = [
      'ワールド・ブレイカー',
      'クロスボーダー・インパクト',
      'レジェンド・エンブレム斬',
      'グレート・フラッグストーム',
      'ライジング・ネイション砲',
    ];
    return {
      id: `custom_${h}`,
      name: clean,
      en: 'CUSTOM',
      region: 'カスタム参戦',
      aliases: [],
      atk: 74 + (h % 18),
      def: 74 + ((h >> 3) % 18),
      spd: 74 + ((h >> 6) % 18),
      sp: 78 + ((h >> 9) % 16),
      special: `${clean}・${specials[h % specials.length]}`,
      render() {
        return `
          <rect width="300" height="200" fill="${c1}"/>
          <polygon points="0,0 140,100 0,200" fill="${c2}"/>
          <circle cx="185" cy="100" r="42" fill="${c3}" opacity="0.92"/>
          <text x="185" y="103" text-anchor="middle" dominant-baseline="central" fill="${c1}" font-size="34" font-weight="800" font-family="Noto Sans JP, sans-serif">${clean.slice(0, 1)}</text>
        `;
      },
    };
  }

  function resolveFighter(inputStr) {
    const q = normalizeText(inputStr);
    if (!q) return null;

    // 1. Exact match on name or alias
    for (const c of ROSTER) {
      if (normalizeText(c.name) === q) return c;
      if (c.en && normalizeText(c.en) === q) return c;
      if (c.aliases.some((a) => normalizeText(a) === q)) return c;
    }

    // 2. Prefix / partial match
    for (const c of ROSTER) {
      if (normalizeText(c.name).includes(q)) return c;
      if (c.aliases.some((a) => normalizeText(a).includes(q))) return c;
    }

    // 3. Fallback custom fighter so ANY Japanese country name can battle!
    return makeCustomFighter(inputStr);
  }

  function searchCandidates(inputStr) {
    const q = normalizeText(inputStr);
    if (!q) return ROSTER.slice(0, 8);
    return ROSTER.filter((c) => {
      if (normalizeText(c.name).includes(q)) return true;
      if (c.aliases.some((a) => normalizeText(a).includes(q))) return true;
      return false;
    }).slice(0, 8);
  }

  // DOM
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
    box.innerHTML = `
      <div class="preview-flag">
        <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">${f.render()}</svg>
      </div>
      <div class="preview-info">
        <div class="preview-name">${f.name}</div>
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
            <span class="suggest-mini-flag"><svg viewBox="0 0 300 200">${c.render()}</svg></span>
            <span>${c.name}</span>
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
      els.battleError.textContent = '2つの国名を入力してください（例：日本 と アメリカ）';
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
    els.fighterFlag1.innerHTML = f1.render();
    els.fighterFlag2.innerHTML = f2.render();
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

    // Faster country moves first (with slight randomness)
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

      // Reset animation classes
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
        // Battle Over!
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
