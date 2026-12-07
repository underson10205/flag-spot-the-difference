/**
 * World & Flag Quiz — 36 Handcrafted SVG Countries + 24 Flag & World Trivia Questions
 * Coordinate system: viewBox="0 0 300 200"
 */

(function () {
  function starPoints(cx, cy, outerR, innerR, points = 5, rotDeg = -90) {
    const pts = [];
    const step = Math.PI / points;
    const start = (rotDeg * Math.PI) / 180;
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = start + i * step;
      pts.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
    }
    return pts.join(' ');
  }

  function starPoly(cx, cy, outerR, innerR, fill, points = 5, rotDeg = -90, extra = '') {
    return `<polygon points="${starPoints(cx, cy, outerR, innerR, points, rotDeg)}" fill="${fill}" ${extra}/>`;
  }

  function renderUnionJack(x, y, w, h) {
    const sx = w / 300;
    const sy = h / 200;
    const id = `uj_${Math.random().toString(36).slice(2, 8)}`;
    return `
      <defs>
        <clipPath id="${id}"><rect x="0" y="0" width="300" height="200"/></clipPath>
      </defs>
      <g transform="translate(${x},${y}) scale(${sx},${sy})" clip-path="url(#${id})">
        <rect width="300" height="200" fill="#012169"/>
        <path d="M0,0 L300,200 M300,0 L0,200" stroke="#FFFFFF" stroke-width="40"/>
        <polygon points="0,0 150,100 150,86 21,0" fill="#C8102E"/>
        <polygon points="300,0 150,100 171,100 300,14" fill="#C8102E"/>
        <polygon points="0,200 150,100 129,100 0,186" fill="#C8102E"/>
        <polygon points="300,200 150,100 150,114 279,200" fill="#C8102E"/>
        <rect x="116.7" y="0" width="66.6" height="200" fill="#FFFFFF"/>
        <rect x="0" y="66.7" width="300" height="66.6" fill="#FFFFFF"/>
        <rect x="130" y="0" width="40" height="200" fill="#C8102E"/>
        <rect x="0" y="80" width="300" height="40" fill="#C8102E"/>
      </g>
    `;
  }

  function renderTrigram(cx, cy, angleDeg, bars, color = '#111111') {
    const barW = 46;
    const barH = 7;
    const gap = 4.5;
    const splitGap = 5.5;
    let out = `<g transform="translate(${cx},${cy}) rotate(${angleDeg})">`;
    bars.forEach((solid, idx) => {
      const y = (idx - 1) * (barH + gap) - barH / 2;
      if (solid) {
        out += `<rect x="${-barW / 2}" y="${y}" width="${barW}" height="${barH}" fill="${color}"/>`;
      } else {
        const half = (barW - splitGap) / 2;
        out += `<rect x="${-barW / 2}" y="${y}" width="${half}" height="${barH}" fill="${color}"/>`;
        out += `<rect x="${splitGap / 2}" y="${y}" width="${half}" height="${barH}" fill="${color}"/>`;
      }
    });
    out += `</g>`;
    return out;
  }

  const COUNTRIES = [
    // ======================== ASIA ========================
    {
      id: 'jp',
      name: '日本',
      en: 'Japan',
      capital: '東京',
      region: 'アジア',
      trivia: '白地は「神聖・純潔」、中央の赤い丸（日章）は「太陽・誠意・情熱」を表しています。1999年に国旗及び国歌に関する法律で正式に規定されました。',
      render() {
        return `
          <rect width="300" height="200" fill="#FFFFFF"/>
          <circle cx="150" cy="100" r="60" fill="#BC002D"/>
        `;
      },
    },
    {
      id: 'kr',
      name: '大韓民国',
      en: 'South Korea',
      capital: 'ソウル',
      region: 'アジア',
      trivia: '中央の「太極」は陰（青）と陽（赤）の調和を表し、四隅の八卦は天・地・水・火の自然の摂理を象徴しています。',
      render() {
        let svg = `<rect width="300" height="200" fill="#FFFFFF"/>`;
        svg += `
          <g transform="translate(150,100) rotate(33.7)">
            <circle r="48" fill="#CD2E3A"/>
            <path d="M-48,0 A48,48 0 0,0 48,0 A24,24 0 0,0 0,0 A24,24 0 0,1 -48,0 Z" fill="#0047A0"/>
            <circle cx="-24" cy="0" r="24" fill="#CD2E3A"/>
            <circle cx="24" cy="0" r="24" fill="#0047A0"/>
          </g>
        `;
        svg += renderTrigram(66, 47, -56.3, [true, true, true]);
        svg += renderTrigram(66, 153, 56.3, [true, false, true]);
        svg += renderTrigram(234, 47, 56.3, [false, true, false]);
        svg += renderTrigram(234, 153, -56.3, [false, false, false]);
        return svg;
      },
    },
    {
      id: 'in',
      name: 'インド',
      en: 'India',
      capital: 'ニューデリー',
      region: 'アジア',
      trivia: '中央の紺色の車輪は「アショーカ・チャクラ（法輪）」と呼ばれ、1日の24時間を表す24本のスポークが描かれています。',
      render() {
        let spokes = '';
        for (let i = 0; i < 24; i++) {
          const a = (i * 2 * Math.PI) / 24;
          spokes += `<line x1="150" y1="100" x2="${(150 + Math.cos(a) * 24).toFixed(2)}" y2="${(100 + Math.sin(a) * 24).toFixed(2)}" stroke="#000080" stroke-width="1.1"/>`;
        }
        return `
          <rect x="0" y="0" width="300" height="66.7" fill="#FF9933"/>
          <rect x="0" y="66.7" width="300" height="66.6" fill="#FFFFFF"/>
          <rect x="0" y="133.3" width="300" height="66.7" fill="#138808"/>
          <circle cx="150" cy="100" r="25" fill="none" stroke="#000080" stroke-width="2.6"/>
          <circle cx="150" cy="100" r="4" fill="#000080"/>
          ${spokes}
        `;
      },
    },
    {
      id: 'ph',
      name: 'フィリピン',
      en: 'Philippines',
      capital: 'マニラ',
      region: 'アジア',
      trivia: '太陽の8本の光線は独立運動を先導した8州、3つの星は3つの主要地域を表します。戦時には青と赤を上下逆にして掲揚する珍しい規定があります。',
      render() {
        let rays = '';
        for (let i = 0; i < 8; i++) {
          rays += `
            <g transform="translate(52,100) rotate(${i * 45})">
              <polygon points="0,-32 3.5,-14 -3.5,-14" fill="#FCD116"/>
              <polygon points="4.5,-27 6,-15 2.5,-15" fill="#FCD116"/>
              <polygon points="-4.5,-27 -2.5,-15 -6,-15" fill="#FCD116"/>
            </g>
          `;
        }
        return `
          <rect x="0" y="0" width="300" height="100" fill="#0038A8"/>
          <rect x="0" y="100" width="300" height="100" fill="#CE1126"/>
          <polygon points="0,0 138,100 0,200" fill="#FFFFFF"/>
          ${rays}
          <circle cx="52" cy="100" r="15" fill="#FCD116"/>
          ${starPoly(24, 32, 9.5, 4, '#FCD116', 5, -90)}
          ${starPoly(24, 168, 9.5, 4, '#FCD116', 5, -90)}
          ${starPoly(112, 100, 9.5, 4, '#FCD116', 5, -90)}
        `;
      },
    },
    {
      id: 'my',
      name: 'マレーシア',
      en: 'Malaysia',
      capital: 'クアラルンプール',
      region: 'アジア',
      trivia: '14本の赤白の縞と14角の星は13の州と連邦直轄領の団結を表し、「栄光の縞（ジャルール・グミラン）」の愛称があります。',
      render() {
        const sh = 200 / 14;
        let svg = '';
        for (let i = 0; i < 14; i++) {
          svg += `<rect x="0" y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.4).toFixed(2)}" fill="${i % 2 === 0 ? '#CC0001' : '#FFFFFF'}"/>`;
        }
        svg += `<rect x="0" y="0" width="150" height="${(sh * 8).toFixed(2)}" fill="#010066"/>`;
        svg += `<circle cx="56" cy="57" r="32" fill="#FFCC00"/>`;
        svg += `<circle cx="65" cy="57" r="27" fill="#010066"/>`;
        svg += starPoly(106, 57, 23, 10, '#FFCC00', 14, -90);
        return svg;
      },
    },
    {
      id: 'tr',
      name: 'トルコ',
      en: 'Turkey',
      capital: 'アンカラ',
      region: 'アジア',
      trivia: '赤い地に白い三日月と星が描かれたデザインはオスマン帝国時代から受け継がれ、「赤い旗（アル・バイラク）」と呼ばれています。',
      render() {
        return `
          <rect width="300" height="200" fill="#E30A17"/>
          <circle cx="118" cy="100" r="50" fill="#FFFFFF"/>
          <circle cx="131" cy="100" r="40" fill="#E30A17"/>
          ${starPoly(192, 100, 24, 9.5, '#FFFFFF', 5, -18)}
        `;
      },
    },
    {
      id: 'il',
      name: 'イスラエル',
      en: 'Israel',
      capital: 'エルサレム',
      region: 'アジア',
      trivia: '上下の青い帯はユダヤ教の祈祷用ショール「タリート」に由来し、中央には「ダビデの星」が配されています。',
      render() {
        return `
          <rect width="300" height="200" fill="#FFFFFF"/>
          <rect x="0" y="16" width="300" height="24" fill="#0038B8"/>
          <rect x="0" y="160" width="300" height="24" fill="#0038B8"/>
          <polygon points="150,62 182,118 118,118" fill="none" stroke="#0038B8" stroke-width="6.5"/>
          <polygon points="150,138 182,82 118,82" fill="none" stroke="#0038B8" stroke-width="6.5"/>
        `;
      },
    },
    {
      id: 'vn',
      name: 'ベトナム',
      en: 'Vietnam',
      capital: 'ハノイ',
      region: 'アジア',
      trivia: '赤い地は革命と独立のために流された血を、中央の金星は国民の団結（労働者・農民・知識人・青年・軍人の5つの頂点）を表します。',
      render() {
        return `
          <rect width="300" height="200" fill="#DA251D"/>
          ${starPoly(150, 100, 56, 21.5, '#FFFF00', 5, -90)}
        `;
      },
    },
    {
      id: 'th',
      name: 'タイ',
      en: 'Thailand',
      capital: 'バンコク',
      region: 'アジア',
      trivia: '赤は「国家と国民」、白は「宗教（仏教）」、中央の太い青は「国王」を表しており、「三色旗（トン・トライロング）」と呼ばれます。',
      render() {
        return `
          <rect x="0" y="0" width="300" height="33.3" fill="#A51931"/>
          <rect x="0" y="33.3" width="300" height="33.3" fill="#F4F5F8"/>
          <rect x="0" y="66.6" width="300" height="66.8" fill="#2D2A4A"/>
          <rect x="0" y="133.4" width="300" height="33.3" fill="#F4F5F8"/>
          <rect x="0" y="166.7" width="300" height="33.3" fill="#A51931"/>
        `;
      },
    },
    {
      id: 'id',
      name: 'インドネシア',
      en: 'Indonesia',
      capital: 'ジャカルタ',
      region: 'アジア',
      trivia: '赤は「勇気と情熱」、白は「純潔と真実」を表します。モナコ公国の国旗とほぼ同じ配色ですが、インドネシアの方がやや横長（2:3）です。',
      render() {
        return `
          <rect x="0" y="0" width="300" height="100" fill="#CE1126"/>
          <rect x="0" y="100" width="300" height="100" fill="#FFFFFF"/>
        `;
      },
    },

    // ======================== EUROPE ========================
    {
      id: 'uk',
      name: 'イギリス',
      en: 'United Kingdom',
      capital: 'ロンドン',
      region: 'ヨーロッパ',
      trivia: 'イングランド（聖ジョージ）、スコットランド（聖アンドリュー）、アイルランド（聖パトリック）の3つの十字を重ね合わせた「ユニオンジャック」です。',
      render() {
        return renderUnionJack(0, 0, 300, 200);
      },
    },
    {
      id: 'fr',
      name: 'フランス',
      en: 'France',
      capital: 'パリ',
      region: 'ヨーロッパ',
      trivia: '「トリコロール（三色旗）」として知られ、青は「自由」、白は「平等」、赤は「博愛」を象徴すると広く語られています。',
      render() {
        return `
          <rect x="0" y="0" width="100" height="200" fill="#002395"/>
          <rect x="100" y="0" width="100" height="200" fill="#FFFFFF"/>
          <rect x="200" y="0" width="100" height="200" fill="#ED2939"/>
        `;
      },
    },
    {
      id: 'de',
      name: 'ドイツ',
      en: 'Germany',
      capital: 'ベルリン',
      region: 'ヨーロッパ',
      trivia: '黒・赤・金の3色は19世紀のナポレオン戦争で戦った義勇軍の軍服（黒い服・赤い襟・金のボタン）に由来するとされています。',
      render() {
        return `
          <rect x="0" y="0" width="300" height="66.7" fill="#000000"/>
          <rect x="0" y="66.7" width="300" height="66.6" fill="#DD0000"/>
          <rect x="0" y="133.3" width="300" height="66.7" fill="#FFCE00"/>
        `;
      },
    },
    {
      id: 'it',
      name: 'イタリア',
      en: 'Italy',
      capital: 'ローマ',
      region: 'ヨーロッパ',
      trivia: 'フランスの三色旗に影響を受けて誕生し、緑は「国土・希望」、白は「アルプスの雪・正義」、赤は「愛国心・情熱」を表します。',
      render() {
        return `
          <rect x="0" y="0" width="100" height="200" fill="#009246"/>
          <rect x="100" y="0" width="100" height="200" fill="#FFFFFF"/>
          <rect x="200" y="0" width="100" height="200" fill="#CE2B37"/>
        `;
      },
    },
    {
      id: 'es',
      name: 'スペイン',
      en: 'Spain',
      capital: 'マドリード',
      region: 'ヨーロッパ',
      trivia: '上下の赤と中央の広い黄色の配色は、海上で他国の船と見分けやすいように18世紀に選ばれた海軍旗がルーツです。',
      render() {
        return `
          <rect x="0" y="0" width="300" height="50" fill="#AA151B"/>
          <rect x="0" y="50" width="300" height="100" fill="#F1BF00"/>
          <rect x="0" y="150" width="300" height="50" fill="#AA151B"/>
          <!-- Simplified Coat of Arms -->
          <g transform="translate(88,100)">
            <rect x="-15" y="-20" width="30" height="36" rx="4" fill="#AA151B" stroke="#7C2D12" stroke-width="1.5"/>
            <rect x="-15" y="-20" width="15" height="18" fill="#AA151B"/>
            <rect x="0" y="-20" width="15" height="18" fill="#F8FAFC"/>
            <rect x="-15" y="-2" width="15" height="18" fill="#F1BF00"/>
            <rect x="0" y="-2" width="15" height="18" fill="#AA151B"/>
            <circle cx="0" cy="-2" r="5.5" fill="#1D4ED8" stroke="#F1BF00" stroke-width="1"/>
            <path d="M-12,-24 L-8,-31 L0,-27 L8,-31 L12,-24 Z" fill="#F1BF00" stroke="#7C2D12" stroke-width="1.2"/>
            <rect x="-24" y="-18" width="5" height="34" fill="#E2E8F0" stroke="#64748B" stroke-width="0.8"/>
            <rect x="19" y="-18" width="5" height="34" fill="#E2E8F0" stroke="#64748B" stroke-width="0.8"/>
          </g>
        `;
      },
    },
    {
      id: 'gr',
      name: 'ギリシャ',
      en: 'Greece',
      capital: 'アテネ',
      region: 'ヨーロッパ',
      trivia: '9本の縞はギリシャ独立戦争のスローガン「自由か死か（Ελευθερία ή Θάνατος）」の9音節に由来するといわれています。',
      render() {
        const sh = 200 / 9;
        let svg = '';
        for (let i = 0; i < 9; i++) {
          svg += `<rect x="0" y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.4).toFixed(2)}" fill="${i % 2 === 0 ? '#0D5EAF' : '#FFFFFF'}"/>`;
        }
        const cw = sh * 5;
        svg += `<rect x="0" y="0" width="${cw.toFixed(2)}" height="${cw.toFixed(2)}" fill="#0D5EAF"/>`;
        svg += `<rect x="0" y="${(sh * 2).toFixed(2)}" width="${cw.toFixed(2)}" height="${sh.toFixed(2)}" fill="#FFFFFF"/>`;
        svg += `<rect x="${(sh * 2).toFixed(2)}" y="0" width="${sh.toFixed(2)}" height="${cw.toFixed(2)}" fill="#FFFFFF"/>`;
        return svg;
      },
    },
    {
      id: 'no',
      name: 'ノルウェー',
      en: 'Norway',
      capital: 'オスロ',
      region: 'ヨーロッパ',
      trivia: '北欧諸国共通の「スカンジナビア十字」を採用し、赤・白・青の3色は自由の象徴としてフランス革命の三色旗から着想を得ています。',
      render() {
        return `
          <rect width="300" height="200" fill="#BA0C2F"/>
          <rect x="80" y="0" width="44" height="200" fill="#FFFFFF"/>
          <rect x="0" y="78" width="300" height="44" fill="#FFFFFF"/>
          <rect x="91" y="0" width="22" height="200" fill="#00205B"/>
          <rect x="0" y="89" width="300" height="22" fill="#00205B"/>
        `;
      },
    },
    {
      id: 'se',
      name: 'スウェーデン',
      en: 'Sweden',
      capital: 'ストックホルム',
      region: 'ヨーロッパ',
      trivia: '青と黄色の配色は、14世紀の王家紋章「3つの王冠（トレ・クローノル）」に由来します。青は空と湖、黄色は太陽と寛大さを表します。',
      render() {
        return `
          <rect width="300" height="200" fill="#006AA7"/>
          <rect x="88" y="0" width="34" height="200" fill="#FECC02"/>
          <rect x="0" y="83" width="300" height="34" fill="#FECC02"/>
        `;
      },
    },
    {
      id: 'ch',
      name: 'スイス',
      en: 'Switzerland',
      capital: 'ベルン',
      region: 'ヨーロッパ',
      trivia: 'バチカン市国と並び、世界で2つしかない「正方形（1:1）」の公式国旗です。赤十字社のマークはスイス国旗の色を反転させて作られました。',
      render() {
        return `
          <rect width="300" height="200" fill="#D52B1E"/>
          <rect x="131" y="42" width="38" height="116" fill="#FFFFFF"/>
          <rect x="92" y="81" width="116" height="38" fill="#FFFFFF"/>
        `;
      },
    },
    {
      id: 'fi',
      name: 'フィンランド',
      en: 'Finland',
      capital: 'ヘルシンキ',
      region: 'ヨーロッパ',
      trivia: '白は冬の「雪」、青い十字は国土に広がる数多くの「湖と澄んだ空」を象徴しており、「青い十字の旗（シニリスティリップ）」と呼ばれます。',
      render() {
        return `
          <rect width="300" height="200" fill="#FFFFFF"/>
          <rect x="82" y="0" width="44" height="200" fill="#003580"/>
          <rect x="0" y="78" width="300" height="44" fill="#003580"/>
        `;
      },
    },
    {
      id: 'ua',
      name: 'ウクライナ',
      en: 'Ukraine',
      capital: 'キーウ',
      region: 'ヨーロッパ',
      trivia: '上の青は「広大な青空」、下の黄色は「ヨーロッパの穀倉地帯と呼ばれる黄金の小麦畑」を象徴しています。',
      render() {
        return `
          <rect x="0" y="0" width="300" height="100" fill="#0057B7"/>
          <rect x="0" y="100" width="300" height="100" fill="#FFD700"/>
        `;
      },
    },

    // ======================== NORTH & CENTRAL AMERICA ========================
    {
      id: 'usa',
      name: 'アメリカ合衆国',
      en: 'United States',
      capital: 'ワシントンD.C.',
      region: '北・中央アメリカ',
      trivia: '13本の赤白の縞は独立当時の13州を、50個の星は現在の50州を表しています。州が増えるたびに星の数も更新されてきました。',
      render() {
        let svg = '';
        const stripeH = 200 / 13;
        for (let i = 0; i < 13; i++) {
          svg += `<rect x="0" y="${(i * stripeH).toFixed(2)}" width="300" height="${(stripeH + 0.4).toFixed(2)}" fill="${i % 2 === 0 ? '#B22234' : '#FFFFFF'}"/>`;
        }
        const cw = 120;
        const ch = stripeH * 7;
        svg += `<rect x="0" y="0" width="${cw}" height="${ch.toFixed(2)}" fill="#3C3B6E"/>`;
        for (let row = 0; row < 9; row++) {
          const cols = row % 2 === 0 ? 6 : 5;
          const y = ((row + 1) * ch) / 10;
          for (let col = 0; col < cols; col++) {
            const x = row % 2 === 0 ? ((col * 2 + 1) * cw) / 12 : ((col * 2 + 2) * cw) / 12;
            svg += starPoly(x, y, 4.4, 1.8, '#FFFFFF', 5, -90);
          }
        }
        return svg;
      },
    },
    {
      id: 'ca',
      name: 'カナダ',
      en: 'Canada',
      capital: 'オタワ',
      region: '北・中央アメリカ',
      trivia: '中央のサトウカエデの葉は11個の頂点を持っています。左右の赤は太平洋と大西洋、中央の白は広大な雪原を表しています。',
      render() {
        const leaf = 'M150,35 L161,62 L173,58 L167,92 L185,78 L187,89 L204,87 L198,105 L205,110 L177,131 L181,141 L153,137 L154,170 L146,170 L147,137 L119,141 L123,131 L95,110 L102,105 L96,87 L113,89 L115,78 L133,92 L127,58 L139,62 Z';
        return `
          <rect width="300" height="200" fill="#FFFFFF"/>
          <rect x="0" y="0" width="75" height="200" fill="#D80621"/>
          <rect x="225" y="0" width="75" height="200" fill="#D80621"/>
          <path d="${leaf}" fill="#D80621"/>
        `;
      },
    },
    {
      id: 'mx',
      name: 'メキシコ',
      en: 'Mexico',
      capital: 'メキシコシティ',
      region: '北・中央アメリカ',
      trivia: '中央の国章には、アステカ帝国の建国伝説「サボテンの上でヘビをくわえたワシを見た場所に都を建てよ」が描かれています。',
      render() {
        return `
          <rect x="0" y="0" width="100" height="200" fill="#006847"/>
          <rect x="100" y="0" width="100" height="200" fill="#FFFFFF"/>
          <rect x="200" y="0" width="100" height="200" fill="#CE1126"/>
          <!-- Simplified Eagle & Wreath -->
          <g transform="translate(150,102)">
            <path d="M-24,10 A26,26 0 0,0 24,10" fill="none" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>
            <ellipse cx="0" cy="-2" rx="14" ry="18" fill="#78350F"/>
            <path d="M-18,-10 Q0,-26 18,-10 L12,4 L-12,4 Z" fill="#92400E"/>
            <circle cx="-3" cy="-16" r="5" fill="#78350F"/>
            <polygon points="-8,-16 -14,-14 -8,-12" fill="#F59E0B"/>
            <path d="M-14,-13 Q-19,-5 -13,2" fill="none" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>
            <ellipse cx="0" cy="18" rx="9" ry="5" fill="#16A34A"/>
          </g>
        `;
      },
    },
    {
      id: 'pa',
      name: 'パナマ',
      en: 'Panama',
      capital: 'パナマシティ',
      region: '北・中央アメリカ',
      trivia: '青と赤は国内の二大政党を、白は平和を象徴しています。2つの星はそれぞれ清廉さと法と秩序を表します。',
      render() {
        return `
          <rect width="300" height="200" fill="#FFFFFF"/>
          <rect x="150" y="0" width="150" height="100" fill="#D21034"/>
          <rect x="0" y="100" width="150" height="100" fill="#005293"/>
          ${starPoly(75, 50, 24, 9.5, '#005293', 5, -90)}
          ${starPoly(225, 150, 24, 9.5, '#D21034', 5, -90)}
        `;
      },
    },
    {
      id: 'cu',
      name: 'キューバ',
      en: 'Cuba',
      capital: 'ハバナ',
      region: '北・中央アメリカ',
      trivia: '3本の青い縞は当時の3つの行政区を、赤い三角形は自由・平等・博愛と独立のための勇気を表しています。',
      render() {
        let svg = '';
        for (let i = 0; i < 5; i++) {
          svg += `<rect x="0" y="${i * 40}" width="300" height="40.4" fill="${i % 2 === 0 ? '#002A8F' : '#FFFFFF'}"/>`;
        }
        svg += `<polygon points="0,0 128,100 0,200" fill="#CF142B"/>`;
        svg += starPoly(44, 100, 24, 9.5, '#FFFFFF', 5, -90);
        return svg;
      },
    },

    // ======================== SOUTH AMERICA ========================
    {
      id: 'br',
      name: 'ブラジル',
      en: 'Brazil',
      capital: 'ブラジリア',
      region: '南アメリカ',
      trivia: '青い天球儀の27個の星はブラジルの州と連邦区を表し、帯の上にある唯一の星は「おとめ座のスピカ」です。首都はリオではなく計画都市ブラジリアです。',
      render() {
        const clipId = `br_${Math.random().toString(36).slice(2, 7)}`;
        const stars = [
          [130, 118, 2.8], [142, 126, 3.0], [150, 112, 3.0], [150, 134, 3.2],
          [158, 122, 2.6], [122, 108, 2.5], [174, 126, 2.8], [182, 118, 2.4],
          [138, 140, 2.3], [164, 136, 2.5], [116, 124, 2.4], [150, 145, 2.2],
        ];
        return `
          <defs><clipPath id="${clipId}"><circle cx="150" cy="100" r="50"/></clipPath></defs>
          <rect width="300" height="200" fill="#009C3B"/>
          <polygon points="150,24 268,100 150,176 32,100" fill="#FFDF00"/>
          <circle cx="150" cy="100" r="50" fill="#002776"/>
          <g clip-path="url(#${clipId})">
            <path d="M94,84 Q150,86 206,116 L206,128 Q150,98 94,96 Z" fill="#FFFFFF"/>
            ${starPoly(165, 76, 3.8, 1.5, '#FFFFFF', 5, -90)}
            ${stars.map(([sx, sy, sr]) => starPoly(sx, sy, sr, sr * 0.42, '#FFFFFF', 5, -90)).join('')}
          </g>
        `;
      },
    },
    {
      id: 'ar',
      name: 'アルゼンチン',
      en: 'Argentina',
      capital: 'ブエノスアイレス',
      region: '南アメリカ',
      trivia: '中央の太陽は「五月の太陽（ソル・デ・マヨ）」と呼ばれ、インカ神話の太陽神インティをモチーフにしています。',
      render() {
        let rays = '';
        for (let i = 0; i < 16; i++) {
          const wavy = i % 2 === 1;
          rays += `
            <g transform="translate(150,100) rotate(${i * 22.5})">
              ${wavy
                ? `<path d="M0,-14 Q2,-20 0,-26" fill="none" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/>`
                : `<polygon points="0,-28 2.4,-14 -2.4,-14" fill="#F6B40E" stroke="#854D0E" stroke-width="0.6"/>`
              }
            </g>
          `;
        }
        return `
          <rect x="0" y="0" width="300" height="66.7" fill="#74ACDF"/>
          <rect x="0" y="66.7" width="300" height="66.6" fill="#FFFFFF"/>
          <rect x="0" y="133.3" width="300" height="66.7" fill="#74ACDF"/>
          ${rays}
          <circle cx="150" cy="100" r="13.5" fill="#F6B40E" stroke="#854D0E" stroke-width="1.2"/>
          <circle cx="145.5" cy="98" r="1.4" fill="#854D0E"/>
          <circle cx="154.5" cy="98" r="1.4" fill="#854D0E"/>
          <path d="M147,104.5 Q150,106.5 153,104.5" fill="none" stroke="#854D0E" stroke-width="1"/>
        `;
      },
    },
    {
      id: 'cl',
      name: 'チリ',
      en: 'Chile',
      capital: 'サンティアゴ',
      region: '南アメリカ',
      trivia: '「孤独の星（ラ・エストレージャ・ソリタリア）」と呼ばれる1つの星は、進歩と名誉への導きを表しています。白はアンデス山脈の雪を象徴します。',
      render() {
        return `
          <rect x="0" y="0" width="300" height="100" fill="#FFFFFF"/>
          <rect x="0" y="100" width="300" height="100" fill="#D52B1E"/>
          <rect x="0" y="0" width="100" height="100" fill="#0039A6"/>
          ${starPoly(50, 50, 26, 10.2, '#FFFFFF', 5, -90)}
        `;
      },
    },
    {
      id: 'co',
      name: 'コロンビア',
      en: 'Colombia',
      capital: 'ボゴタ',
      region: '南アメリカ',
      trivia: '上の黄色が旗の半分を占めるのが特徴で、豊富な黄金・資源を表します。青は太平洋とカリブ海の2つの海、赤は独立のための勇気を表します。',
      render() {
        return `
          <rect x="0" y="0" width="300" height="100" fill="#FCD116"/>
          <rect x="0" y="100" width="300" height="50" fill="#003893"/>
          <rect x="0" y="150" width="300" height="50" fill="#CE1126"/>
        `;
      },
    },

    // ======================== AFRICA ========================
    {
      id: 'za',
      name: '南アフリカ',
      en: 'South Africa',
      capital: 'プレトリア',
      region: 'アフリカ',
      trivia: '中央の緑のY字は、多様な歴史と民族が1つに合流して未来へ進む「国民の団結」を象徴しています。実は行政・立法・司法の3つの首都を持ちます。',
      render() {
        return `
          <rect x="0" y="0" width="300" height="100" fill="#E03C31"/>
          <rect x="0" y="100" width="300" height="100" fill="#001489"/>
          <polygon points="0,0 38,0 132,68 300,68 300,132 132,132 38,200 0,200" fill="#FFFFFF"/>
          <polygon points="0,0 20,0 126,78 300,78 300,122 126,122 20,200 0,200" fill="#007749"/>
          <polygon points="0,24 100,100 0,176" fill="#FFB81C"/>
          <polygon points="0,42 78,100 0,158" fill="#000000"/>
        `;
      },
    },
    {
      id: 'eg',
      name: 'エジプト',
      en: 'Egypt',
      capital: 'カイロ',
      region: 'アフリカ',
      trivia: '中央の金色の紋章は「サラディンの鷲」と呼ばれ、12世紀の英雄サラディンに由来する力と誇りの象徴です。',
      render() {
        return `
          <rect x="0" y="0" width="300" height="66.7" fill="#CE1126"/>
          <rect x="0" y="66.7" width="300" height="66.6" fill="#FFFFFF"/>
          <rect x="0" y="133.3" width="300" height="66.7" fill="#000000"/>
          <!-- Simplified Eagle of Saladin -->
          <g transform="translate(150,100)">
            <path d="M-20,-14 L-8,-18 L0,-12 L8,-18 L20,-14 L16,12 L8,16 L0,10 L-8,16 L-16,12 Z" fill="#C09300"/>
            <rect x="-7" y="-10" width="14" height="20" rx="2" fill="#FFFFFF" stroke="#C09300" stroke-width="2"/>
            <circle cx="0" cy="-19" r="4.5" fill="#C09300"/>
            <rect x="-15" y="16" width="30" height="5" rx="2" fill="#C09300"/>
          </g>
        `;
      },
    },
    {
      id: 'ng',
      name: 'ナイジェリア',
      en: 'Nigeria',
      capital: 'アブジャ',
      region: 'アフリカ',
      trivia: '左右の緑は豊かな森林と農業資源を、中央の白は平和と統一を表しています。1959年の公募で当時23歳の学生のデザインが選ばれました。',
      render() {
        return `
          <rect x="0" y="0" width="100" height="200" fill="#008751"/>
          <rect x="100" y="0" width="100" height="200" fill="#FFFFFF"/>
          <rect x="200" y="0" width="100" height="200" fill="#008751"/>
        `;
      },
    },
    {
      id: 'ma',
      name: 'モロッコ',
      en: 'Morocco',
      capital: 'ラバト',
      region: 'アフリカ',
      trivia: '赤い地に緑の五芒星（ソロモンの印）が描かれています。緑はイスラム教の象徴であり、星の5つの角はイスラム教の「五行」を表すとされます。',
      render() {
        // Interlaced pentagram
        const pts = [];
        for (let i = 0; i < 5; i++) {
          const a = ((-90 + i * 72) * Math.PI) / 180;
          pts.push([150 + Math.cos(a) * 44, 100 + Math.sin(a) * 44]);
        }
        const order = [0, 2, 4, 1, 3, 0];
        const d = order
          .map((idx, i) => `${i === 0 ? 'M' : 'L'}${pts[idx][0].toFixed(1)},${pts[idx][1].toFixed(1)}`)
          .join(' ');
        return `
          <rect width="300" height="200" fill="#C1272D"/>
          <path d="${d} Z" fill="none" stroke="#006233" stroke-width="7.5" stroke-linejoin="miter"/>
        `;
      },
    },

    // ======================== OCEANIA ========================
    {
      id: 'au',
      name: 'オーストラリア',
      en: 'Australia',
      capital: 'キャンベラ',
      region: 'オセアニア',
      trivia: '左下の大きな七芒星「コモンウェルス・スター」は州と準州を表し、右側には南十字星が描かれています。首都はシドニーではなくキャンベラです。',
      render() {
        return `
          <rect width="300" height="200" fill="#012169"/>
          ${renderUnionJack(0, 0, 150, 100)}
          ${starPoly(75, 150, 26, 11.5, '#FFFFFF', 7, -90)}
          ${starPoly(225, 36, 13, 5.8, '#FFFFFF', 7, -90)}
          ${starPoly(188, 90, 13, 5.8, '#FFFFFF', 7, -90)}
          ${starPoly(260, 78, 13, 5.8, '#FFFFFF', 7, -90)}
          ${starPoly(225, 166, 13, 5.8, '#FFFFFF', 7, -90)}
          ${starPoly(242, 112, 7.5, 3.2, '#FFFFFF', 5, -90)}
        `;
      },
    },
    {
      id: 'nz',
      name: 'ニュージーランド',
      en: 'New Zealand',
      capital: 'ウェリントン',
      region: 'オセアニア',
      trivia: 'オーストラリア国旗とよく似ていますが、ニュージーランドは「白い縁取りのある4つの赤い星」が特徴で、左下に大きな星はありません。',
      render() {
        return `
          <rect width="300" height="200" fill="#012169"/>
          ${renderUnionJack(0, 0, 150, 100)}
          ${starPoly(225, 38, 14, 5.6, '#FFFFFF', 5, -90)}
          ${starPoly(225, 38, 10.5, 4.2, '#CC142B', 5, -90)}
          ${starPoly(192, 86, 13, 5.2, '#FFFFFF', 5, -90)}
          ${starPoly(192, 86, 9.5, 3.8, '#CC142B', 5, -90)}
          ${starPoly(258, 78, 12, 4.8, '#FFFFFF', 5, -90)}
          ${starPoly(258, 78, 8.8, 3.5, '#CC142B', 5, -90)}
          ${starPoly(225, 162, 15.5, 6.2, '#FFFFFF', 5, -90)}
          ${starPoly(225, 162, 11.8, 4.7, '#CC142B', 5, -90)}
        `;
      },
    },
  ];

  // =========================================================================
  // 24 Handcrafted Country & Flag Trivia Questions
  // =========================================================================
  const TRIVIA_QUESTIONS = [
    {
      flagId: 'ch',
      question: 'スイス国旗とバチカン市国の国旗に共通する、世界でも非常に珍しい特徴はどれ？',
      choices: ['公式の形が正方形（1:1）', '紫色が使われている', '三角形の形をしている', '表と裏で色が逆'],
      answer: 0,
      explanation: 'スイスとバチカン市国の2カ国だけが、公式の縦横比が正方形（1:1）の国旗を採用しています。',
    },
    {
      flagId: 'ph',
      question: 'フィリピンの国旗には「戦時中（有事）」にだけ行われる特殊な掲揚ルールがあります。それは何？',
      choices: ['太陽の向きを逆にする', '青と赤を上下逆さまに掲げる', '白い三角形を折りたたむ', '星の数を減らす'],
      answer: 1,
      explanation: 'フィリピン国旗は平時は「青が上」、戦時は「赤が上」にして掲揚することが法律で定められています。',
    },
    {
      flagId: 'usa',
      question: 'アメリカ合衆国の国旗にある「13本の赤と白の縞」は何を表している？',
      choices: ['独立当時の13の州', '建国に関わった13人の大統領', 'アメリカ大陸の13の大河', '13の独立戦争の勝利'],
      answer: 0,
      explanation: '13本の縞は1776年の独立当時の13植民地（州）を、50個の星は現在の50州を表しています。',
    },
    {
      flagId: 'in',
      question: 'インド国旗の中央に描かれた「アショーカ・チャクラ（法輪）」のスポーク（線）は何本？',
      choices: ['12本', '16本', '24本', '36本'],
      answer: 2,
      explanation: '24本のスポークは1日の24時間を象徴し、たゆまぬ進歩と仏法の教えを表しています。',
    },
    {
      flagId: 'ca',
      question: 'カナダ国旗の中央に描かれたサトウカエデの葉には、いくつ頂点（トゲ）がある？',
      choices: ['7個', '9個', '11個', '15個'],
      answer: 2,
      explanation: 'カナダ国旗のカエデの葉は、遠くから風になびいても見分けやすいように11個の頂点にデザインされました。',
    },
    {
      flagId: 'br',
      question: 'ブラジル国旗の青い天球儀で、白い帯の「上」に1つだけ描かれている星は何座の星？',
      choices: ['おとめ座（スピカ）', 'オリオン座（ベテルギウス）', 'さそり座（アンタレス）', 'こぐま座（北極星）'],
      answer: 0,
      explanation: '白い帯の上にある唯一の星は「おとめ座のスピカ」で、赤道より北に領土が広がるパラー州を表しています。',
    },
    {
      flagId: 'ua',
      question: 'ウクライナ国旗の「青」と「黄色」の2色が象徴している風景はどれ？',
      choices: ['青い海と黄金の砂浜', '広大な青空と小麦畑', '氷河と太陽の光', '青い川とヒマワリ畑'],
      answer: 1,
      explanation: '上の青は「青空」、下の黄色は「ヨーロッパの穀倉地帯」と呼ばれる豊かな小麦畑を表しています。',
    },
    {
      flagId: 'gr',
      question: 'ギリシャ国旗の「9本の青と白の縞」の由来として知られるものは？',
      choices: ['ギリシャ神話の9人の女神', '独立スローガン「自由か死か」の9音節', 'エーゲ海の9つの大きな島', '古代オリンピックの9種目'],
      answer: 1,
      explanation: 'ギリシャ独立戦争のスローガン「Ελευθερία ή Θάνατος（自由か死か）」が9音節であることに由来するといわれています。',
    },
    {
      flagId: 'mx',
      question: 'メキシコ国旗の中央に描かれたワシが、口にくわえている生き物は？',
      choices: ['サカナ', 'ヘビ', 'トカゲ', 'サソリ'],
      answer: 1,
      explanation: 'アステカ帝国の建国伝説に基づき、サボテンの上でヘビをくわえたワシが描かれています。',
    },
    {
      flagId: 'nz',
      question: 'オーストラリア国旗とニュージーランド国旗を見分ける一番わかりやすい違いは？',
      choices: ['ニュージーランドの星は赤色で4つ', 'ニュージーランドは背景が緑色', 'オーストラリアにはユニオンジャックがない', 'ニュージーランドの星は黄色'],
      answer: 0,
      explanation: 'オーストラリアは白い星が6つ（7角星中心）ですが、ニュージーランドは白い縁取りの赤い星が4つです。',
    },
    {
      flagId: 'au',
      question: 'オーストラリアの首都はどこ？（シドニーやメルボルンと間違いやすい！）',
      choices: ['シドニー', 'メルボルン', 'キャンベラ', 'ブリスベン'],
      answer: 2,
      explanation: 'シドニーとメルボルンが首都の座を争った結果、両都市の間に計画都市「キャンベラ」が建設されました。',
    },
    {
      flagId: 'br',
      question: 'ブラジルの首都はどこ？',
      choices: ['リオデジャネイロ', 'サンパウロ', 'ブラジリア', 'サルバドール'],
      answer: 2,
      explanation: '1960年にリオデジャネイロから内陸の計画都市「ブラジリア」へ遷都されました。上空から見ると飛行機の形をしています。',
    },
    {
      flagId: 'tr',
      question: 'トルコの首都はどこ？（最大の都市イスタンブールではない！）',
      choices: ['イスタンブール', 'アンカラ', 'イズミル', 'アンタルヤ'],
      answer: 1,
      explanation: 'トルコ共和国建国時の1923年、アナトリア中央部の「アンカラ」が首都に定められました。',
    },
    {
      flagId: 'ca',
      question: 'カナダの首都はどこ？',
      choices: ['トロント', 'バンクーバー', 'モントリオール', 'オタワ'],
      answer: 3,
      explanation: '最大都市はトロントですが、カナダの首都はオンタリオ州の「オタワ」です。',
    },
    {
      flagId: 'ch',
      question: 'スイスの事実上の首都（連邦都市）はどこ？',
      choices: ['チューリッヒ', 'ジュネーブ', 'ベルン', 'バーゼル'],
      answer: 2,
      explanation: '経済の中心はチューリッヒ、国際機関が多いのはジュネーブですが、連邦議会が置かれる首都は「ベルン」です。',
    },
    {
      flagId: 'id',
      question: 'インドネシア国旗と配色がまったく同じ「上・赤、下・白」の国旗を持つヨーロッパの国は？',
      choices: ['ポーランド', 'モナコ', 'オーストリア', 'マルタ'],
      answer: 1,
      explanation: 'モナコ公国はインドネシアと同じ「上・赤、下・白」ですが、モナコの方がやや正方形に近い比率（4:5）です。ポーランドは上下逆（上・白、下・赤）です。',
    },
    {
      flagId: 'kr',
      question: '韓国国旗「太極旗」の四隅に描かれた黒い線（八卦）が表しているものは？',
      choices: ['春夏秋冬の四季', '天・地・水・火の自然の摂理', '東西南北の方角', '4つの王朝の紋章'],
      answer: 1,
      explanation: '左上が天（乾）、右下が地（坤）、右上が水（坎）、左下が火（離）を表しています。',
    },
    {
      flagId: 'fi',
      question: 'フィンランド国旗の「白」と「青」が表している自然のモチーフは？',
      choices: ['雲と海', '雪と湖・空', '白夜とオーロラ', '白樺と川'],
      answer: 1,
      explanation: '白は冬に国土を覆う「雪」、青は「森と湖の国」ならではの無数の湖と澄んだ空を表しています。',
    },
    {
      flagId: 'za',
      question: '南アフリカ国旗の中央に大きく描かれた緑色の「Y字」が象徴しているものは？',
      choices: ['2つの大洋の合流', '多様な民族・歴史が1つに合流する団結', '国内を流れる大河', '勝利（Victory）の頭文字'],
      answer: 1,
      explanation: 'アパルトヘイト撤廃後の1994年に制定され、多様な道が1つに合流し未来へ進む団結をY字で表現しています。',
    },
    {
      flagId: 'ar',
      question: 'アルゼンチン国旗の中央に描かれた顔のある太陽は、何と呼ばれる？',
      choices: ['黄金の太陽', '五月の太陽', 'アンデスの太陽', '南十字の太陽'],
      answer: 1,
      explanation: '1810年の五月革命にちなみ「五月の太陽（ソル・デ・マヨ）」と呼ばれ、インカ神話の太陽神インティがモチーフです。',
    },
    {
      flagId: 'es',
      question: 'スペイン国旗に鮮やかな「赤・黄・赤」の配色が採用された最初の理由は？',
      choices: ['太陽とワインを表現するため', '海上で他国の船と見分けやすくするため', '王室の宝石の色に合わせたため', '闘牛の布の色に由来するため'],
      answer: 1,
      explanation: '18世紀当時、白地の軍艦旗が多く海上で見分けにくかったため、遠目にも目立つ赤と黄色の配色が選ばれました。',
    },
    {
      flagId: 'my',
      question: 'マレーシア国旗の左上に描かれた黄色い星には、いくつの角（頂点）がある？',
      choices: ['5角', '8角', '12角', '14角'],
      answer: 3,
      explanation: '13の州と連邦直轄領の団結を表すため、縞の本数と同じ「14角」の星（連邦星）が描かれています。',
    },
    {
      flagId: 'th',
      question: 'タイ国旗の中央にある太い「青色の帯」が象徴しているものは？',
      choices: ['アンダマン海', '国王（王室）', '仏教の教え', '自由と独立'],
      answer: 1,
      explanation: 'タイ国旗は赤が「国家・国民」、白が「宗教」、中央の青が「国王」を表しています。',
    },
    {
      flagId: 'uk',
      question: 'イギリスの国旗「ユニオンジャック」は、いくつの十字を組み合わせて作られている？',
      choices: ['2つ', '3つ', '4つ', '5つ'],
      answer: 1,
      explanation: 'イングランド（聖ジョージ）、スコットランド（聖アンドリュー）、アイルランド（聖パトリック）の3つの十字の組み合わせです。',
    },
  ];

  window.COUNTRIES_DATA = COUNTRIES;
  window.TRIVIA_QUESTIONS = TRIVIA_QUESTIONS;
})();
