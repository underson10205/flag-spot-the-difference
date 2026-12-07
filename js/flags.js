/**
 * Flag Spot-the-Difference — 18 Handcrafted SVG Flags (72 total differences)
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

  function renderUnionJack(x, y, w, h, opts = {}) {
    const sx = w / 300;
    const sy = h / 200;
    const id = `uj_${Math.random().toString(36).slice(2, 8)}`;
    const hideTopRightRedDiag = !!opts.hideTopRightRedDiag;
    const greenBottomLeft = !!opts.greenBottomLeft;
    const centerHole = !!opts.centerHole;
    const hideHorizRed = !!opts.hideHorizRed;

    return `
      <defs>
        <clipPath id="${id}"><rect x="0" y="0" width="300" height="200"/></clipPath>
      </defs>
      <g transform="translate(${x},${y}) scale(${sx},${sy})" clip-path="url(#${id})">
        <rect width="300" height="200" fill="#012169"/>
        ${greenBottomLeft ? `<polygon points="0,125 0,200 112,200" fill="#15803D"/>` : ''}
        <!-- White diagonals -->
        <path d="M0,0 L300,200 M300,0 L0,200" stroke="#FFFFFF" stroke-width="40"/>
        <!-- Red counterchanged diagonals -->
        <polygon points="0,0 150,100 150,86 21,0" fill="#C8102E"/>
        ${hideTopRightRedDiag ? '' : `<polygon points="300,0 150,100 171,100 300,14" fill="#C8102E"/>`}
        <polygon points="0,200 150,100 129,100 0,186" fill="#C8102E"/>
        <polygon points="300,200 150,100 150,114 279,200" fill="#C8102E"/>
        <!-- White central cross -->
        <rect x="116.7" y="0" width="66.6" height="200" fill="#FFFFFF"/>
        <rect x="0" y="66.7" width="300" height="66.6" fill="#FFFFFF"/>
        <!-- Red central cross -->
        <rect x="130" y="0" width="40" height="200" fill="#C8102E"/>
        ${hideHorizRed ? '' : `<rect x="0" y="80" width="300" height="40" fill="#C8102E"/>`}
        ${centerHole ? `<rect x="139" y="89" width="22" height="22" fill="#FFFFFF"/>` : ''}
      </g>
    `;
  }

  function renderTrigram(cx, cy, angleDeg, bars, color = '#111111') {
    // bars: array of 3 booleans (true = solid, false = broken), ordered inner to outer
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

  const FLAGS = [
    // =========================================================================
    // EASY (初級) — 3 differences each
    // =========================================================================
    {
      id: 'usa',
      name: 'アメリカ合衆国',
      en: 'United States',
      region: '北アメリカ',
      difficulty: 'easy',
      trivia: '13本の赤白の縞は独立当時の13州を、50個の星は現在の50州を表しています。星条旗（Stars and Stripes）の愛称で知られます。',
      diffs: [
        { id: 'usa_missing_star', x: 108, y: 12, r: 22, label: 'カントン右上の星が1つ欠けている' },
        { id: 'usa_yellow_star', x: 12, y: 95, r: 22, label: 'カントン左下の星が黄色になっている' },
        { id: 'usa_blue_stripe', x: 205, y: 161, rx: 95, ry: 14, label: '下から3本目の赤縞が青色になっている' },
      ],
      render(isFake) {
        let svg = '';
        const stripeH = 200 / 13;
        for (let i = 0; i < 13; i++) {
          let color = i % 2 === 0 ? '#B22234' : '#FFFFFF';
          if (isFake && i === 10) color = '#1D4ED8';
          svg += `<rect x="0" y="${(i * stripeH).toFixed(2)}" width="300" height="${(stripeH + 0.4).toFixed(2)}" fill="${color}"/>`;
        }
        // Blue canton
        const cw = 120;
        const ch = stripeH * 7;
        svg += `<rect x="0" y="0" width="${cw}" height="${ch.toFixed(2)}" fill="#3C3B6E"/>`;
        // 50 stars (9 rows alternating 6 and 5)
        for (let row = 0; row < 9; row++) {
          const cols = row % 2 === 0 ? 6 : 5;
          const y = ((row + 1) * ch) / 10;
          for (let col = 0; col < cols; col++) {
            const x = row % 2 === 0
              ? ((col * 2 + 1) * cw) / 12
              : ((col * 2 + 2) * cw) / 12;
            if (isFake && row === 0 && col === 5) continue;
            const fill = isFake && row === 8 && col === 0 ? '#FACC15' : '#FFFFFF';
            svg += starPoly(x, y, 4.4, 1.8, fill, 5, -90);
          }
        }
        return svg;
      },
    },
    {
      id: 'uk',
      name: 'イギリス',
      en: 'United Kingdom',
      region: 'ヨーロッパ',
      difficulty: 'easy',
      trivia: 'イングランド（聖ジョージ）、スコットランド（聖アンドリュー）、アイルランド（聖パトリック）の3つの十字を重ね合わせた「ユニオンジャック」です。',
      diffs: [
        { id: 'uk_diag', x: 235, y: 38, r: 30, label: '右上の赤い斜め線が消えている' },
        { id: 'uk_green', x: 46, y: 172, r: 28, label: '左下の青い三角形が緑色になっている' },
        { id: 'uk_center', x: 150, y: 100, r: 24, label: '中央の十字に白い四角の穴がある' },
      ],
      render(isFake) {
        return renderUnionJack(0, 0, 300, 200, {
          hideTopRightRedDiag: isFake,
          greenBottomLeft: isFake,
          centerHole: isFake,
        });
      },
    },
    {
      id: 'kr',
      name: '大韓民国',
      en: 'South Korea',
      region: '東アジア',
      difficulty: 'easy',
      trivia: '中央の「太極」は陰（青）と陽（赤）の調和を表し、四隅の八卦は天・地・水・火の自然の摂理を象徴しています。',
      diffs: [
        { id: 'kr_taegeuk', x: 150, y: 100, r: 44, label: '中央の太極（赤と青）が上下逆になっている' },
        { id: 'kr_tl', x: 66, y: 47, r: 30, label: '左上の卦（☰）の中央の線が途切れている' },
        { id: 'kr_br', x: 234, y: 153, r: 30, label: '右下の卦（☷）の1本がつながっている' },
      ],
      render(isFake) {
        const rot = isFake ? 180 : 0;
        let svg = `<rect width="300" height="200" fill="#FFFFFF"/>`;
        // Taegeuk
        svg += `
          <g transform="translate(150,100) rotate(${rot})">
            <g transform="rotate(33.7)">
              <circle r="48" fill="#CD2E3A"/>
              <path d="M-48,0 A48,48 0 0,0 48,0 A24,24 0 0,0 0,0 A24,24 0 0,1 -48,0 Z" fill="#0047A0"/>
              <circle cx="-24" cy="0" r="24" fill="#CD2E3A"/>
              <circle cx="24" cy="0" r="24" fill="#0047A0"/>
            </g>
          </g>
        `;
        // 4 Trigrams
        // Top-left: Geon (3 solid)
        svg += renderTrigram(66, 47, -56.3, isFake ? [true, false, true] : [true, true, true]);
        // Bottom-left: Ri (solid, broken, solid)
        svg += renderTrigram(66, 153, 56.3, [true, false, true]);
        // Top-right: Gam (broken, solid, broken)
        svg += renderTrigram(234, 47, 56.3, [false, true, false]);
        // Bottom-right: Gon (3 broken)
        svg += renderTrigram(234, 153, -56.3, isFake ? [false, false, true] : [false, false, false]);
        return svg;
      },
    },
    {
      id: 'ca',
      name: 'カナダ',
      en: 'Canada',
      region: '北アメリカ',
      difficulty: 'easy',
      trivia: '中央のサトウカエデの葉は11個の頂点を持っています。左右の赤は太平洋と大西洋、中央の白は広大な雪原を表しています。',
      diffs: [
        { id: 'ca_stem', x: 150, y: 162, r: 22, label: 'カエデの葉の茎（くき）が消えている' },
        { id: 'ca_top', x: 150, y: 48, r: 24, label: 'カエデの葉の上の頂点が丸くなっている' },
        { id: 'ca_band', x: 262, y: 100, rx: 38, ry: 95, label: '右側の赤い帯がオレンジ色になっている' },
      ],
      render(isFake) {
        const rightRed = isFake ? '#EA580C' : '#D80621';
        const leafPath = isFake
          ? 'M150,48 C158,48 160,62 162,64 L173,60 L167,92 L185,78 L187,89 L204,87 L198,105 L205,110 L177,131 L181,141 L153,137 L147,137 L119,141 L123,131 L95,110 L102,105 L96,87 L113,89 L115,78 L133,92 L127,60 L138,64 C140,62 142,48 150,48 Z'
          : 'M150,35 L161,62 L173,58 L167,92 L185,78 L187,89 L204,87 L198,105 L205,110 L177,131 L181,141 L153,137 L154,170 L146,170 L147,137 L119,141 L123,131 L95,110 L102,105 L96,87 L113,89 L115,78 L133,92 L127,58 L139,62 Z';
        return `
          <rect width="300" height="200" fill="#FFFFFF"/>
          <rect x="0" y="0" width="75" height="200" fill="#D80621"/>
          <rect x="225" y="0" width="75" height="200" fill="${rightRed}"/>
          <path d="${leafPath}" fill="#D80621"/>
        `;
      },
    },
    {
      id: 'br',
      name: 'ブラジル',
      en: 'Brazil',
      region: '南アメリカ',
      difficulty: 'easy',
      trivia: '青い天球儀の27個の星はブラジルの州と連邦区を表し、帯の上にある唯一の星は「おとめ座のスピカ」です。',
      diffs: [
        { id: 'br_band', x: 150, y: 100, r: 30, label: '青い天球儀の白い帯の傾きが逆になっている' },
        { id: 'br_spica', x: 165, y: 74, r: 20, label: '白い帯の上にある星（スピカ）が消えている' },
        { id: 'br_corner', x: 256, y: 100, r: 28, label: '黄色いひし形の右角が切り落とされている' },
      ],
      render(isFake) {
        const clipId = `br_${isFake ? 'f' : 'r'}`;
        const diamond = isFake
          ? '150,24 252,85 252,115 150,176 32,100'
          : '150,24 268,100 150,176 32,100';
        const bandPath = isFake
          ? 'M94,116 Q150,86 206,84 L206,96 Q150,98 94,128 Z'
          : 'M94,84 Q150,86 206,116 L206,128 Q150,98 94,96 Z';
        const stars = [
          [130, 118, 2.8], [142, 126, 3.0], [150, 112, 3.0], [150, 134, 3.2],
          [158, 122, 2.6], [122, 108, 2.5], [174, 126, 2.8], [182, 118, 2.4],
          [138, 140, 2.3], [164, 136, 2.5], [116, 124, 2.4], [150, 145, 2.2],
        ];
        return `
          <defs><clipPath id="${clipId}"><circle cx="150" cy="100" r="50"/></clipPath></defs>
          <rect width="300" height="200" fill="#009C3B"/>
          <polygon points="${diamond}" fill="#FFDF00"/>
          <circle cx="150" cy="100" r="50" fill="#002776"/>
          <g clip-path="url(#${clipId})">
            <path d="${bandPath}" fill="#FFFFFF"/>
            ${isFake ? '' : starPoly(165, 76, 3.8, 1.5, '#FFFFFF', 5, -90)}
            ${stars.map(([sx, sy, sr]) => starPoly(sx, sy, sr, sr * 0.42, '#FFFFFF', 5, -90)).join('')}
          </g>
        `;
      },
    },
    {
      id: 'tr',
      name: 'トルコ',
      en: 'Turkey',
      region: '西アジア',
      difficulty: 'easy',
      trivia: '赤い地に白い三日月と星が描かれたデザインはオスマン帝国時代から受け継がれ、「赤い旗（アル・バイラク）」と呼ばれます。',
      diffs: [
        { id: 'tr_crescent', x: 118, y: 100, r: 42, label: '三日月の向きが逆（左向き）になっている' },
        { id: 'tr_star_pts', x: 192, y: 100, r: 26, label: '星が5角ではなく6角（六芒星）になっている' },
        { id: 'tr_extra_star', x: 192, y: 152, r: 22, label: '星の下に余計な小さい星が増えている' },
      ],
      render(isFake) {
        const innerCx = isFake ? 105 : 131;
        return `
          <rect width="300" height="200" fill="#E30A17"/>
          <circle cx="118" cy="100" r="50" fill="#FFFFFF"/>
          <circle cx="${innerCx}" cy="100" r="40" fill="#E30A17"/>
          ${starPoly(192, 100, 24, 9.5, '#FFFFFF', isFake ? 6 : 5, isFake ? 0 : -18)}
          ${isFake ? starPoly(192, 152, 10, 4.2, '#FFFFFF', 5, -90) : ''}
        `;
      },
    },

    // =========================================================================
    // MEDIUM (中級) — 4 differences each
    // =========================================================================
    {
      id: 'au',
      name: 'オーストラリア',
      en: 'Australia',
      region: 'オセアニア',
      difficulty: 'medium',
      trivia: '左下の大きな七芒星「コモンウェルス・スター」は6つの州と準州を表し、右側には南半球の象徴である南十字星が描かれています。',
      diffs: [
        { id: 'au_commonwealth', x: 75, y: 150, r: 28, label: '左下の大きな七芒星が五芒星になっている' },
        { id: 'au_epsilon', x: 242, y: 112, r: 22, label: '南十字星の一番小さい星が消えている' },
        { id: 'au_gamma', x: 225, y: 36, r: 24, label: '南十字星の一番上の星が黄色になっている' },
        { id: 'au_canton', x: 75, y: 50, r: 30, label: '左上のユニオンジャックの赤い横線が消えている' },
      ],
      render(isFake) {
        return `
          <rect width="300" height="200" fill="#012169"/>
          ${renderUnionJack(0, 0, 150, 100, { hideHorizRed: isFake })}
          <!-- Commonwealth Star -->
          ${starPoly(75, 150, 26, 11.5, '#FFFFFF', isFake ? 5 : 7, -90)}
          <!-- Southern Cross -->
          ${starPoly(225, 36, 13, 5.8, isFake ? '#FACC15' : '#FFFFFF', 7, -90)}
          ${starPoly(188, 90, 13, 5.8, '#FFFFFF', 7, -90)}
          ${starPoly(260, 78, 13, 5.8, '#FFFFFF', 7, -90)}
          ${starPoly(225, 166, 13, 5.8, '#FFFFFF', 7, -90)}
          ${isFake ? '' : starPoly(242, 112, 7.5, 3.2, '#FFFFFF', 5, -90)}
        `;
      },
    },
    {
      id: 'gr',
      name: 'ギリシャ',
      en: 'Greece',
      region: 'ヨーロッパ',
      difficulty: 'medium',
      trivia: '9本の縞はギリシャ独立戦争のスローガン「自由か死か（Ελευθερία ή Θάνατος）」の9音節に由来するといわれています。',
      diffs: [
        { id: 'gr_cross_shift', x: 56, y: 48, r: 24, label: '左上の白い十字が左にズレている' },
        { id: 'gr_cross_cut', x: 56, y: 98, r: 22, label: '十字の縦線の下部が途切れている' },
        { id: 'gr_stripe2', x: 205, y: 33, rx: 90, ry: 14, label: '上から2本目の白い縞が青くなっている' },
        { id: 'gr_bottom', x: 180, y: 189, rx: 115, ry: 14, label: '一番下の青い縞が白くなっている' },
      ],
      render(isFake) {
        const sh = 200 / 9;
        let svg = '';
        for (let i = 0; i < 9; i++) {
          let fill = i % 2 === 0 ? '#0D5EAF' : '#FFFFFF';
          if (isFake && i === 1) fill = '#0D5EAF';
          if (isFake && i === 8) fill = '#FFFFFF';
          svg += `<rect x="0" y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.4).toFixed(2)}" fill="${fill}"/>`;
        }
        const cw = sh * 5;
        const crossX = isFake ? cw * 0.25 : cw * 0.4;
        const crossH = isFake ? cw * 0.78 : cw;
        svg += `<rect x="0" y="0" width="${cw.toFixed(2)}" height="${cw.toFixed(2)}" fill="#0D5EAF"/>`;
        svg += `<rect x="0" y="${(sh * 2).toFixed(2)}" width="${cw.toFixed(2)}" height="${sh.toFixed(2)}" fill="#FFFFFF"/>`;
        svg += `<rect x="${crossX.toFixed(2)}" y="0" width="${sh.toFixed(2)}" height="${crossH.toFixed(2)}" fill="#FFFFFF"/>`;
        return svg;
      },
    },
    {
      id: 'za',
      name: '南アフリカ',
      en: 'South Africa',
      region: 'アフリカ',
      difficulty: 'medium',
      trivia: '中央の緑のY字は、多様な歴史と民族が1つに合流して未来へ進む「国民の団結」を象徴しています。',
      diffs: [
        { id: 'za_gold', x: 64, y: 100, r: 26, label: '黒い三角形の黄色い縁取りが消えている' },
        { id: 'za_top', x: 205, y: 32, rx: 90, ry: 28, label: '上の赤い帯がオレンジ色になっている' },
        { id: 'za_white', x: 215, y: 130, rx: 80, ry: 14, label: '緑のY字の下側の白い縁取りが消えている' },
        { id: 'za_star', x: 30, y: 100, r: 24, label: '黒い三角形の中に白い星が紛れ込んでいる' },
      ],
      render(isFake) {
        const topColor = isFake ? '#F59E0B' : '#E03C31';
        return `
          <rect x="0" y="0" width="300" height="100" fill="${topColor}"/>
          <rect x="0" y="100" width="300" height="100" fill="#001489"/>
          <!-- White Y fimbriation -->
          <polygon points="0,0 38,0 132,68 300,68 300,132 132,132 38,200 0,200" fill="#FFFFFF"/>
          ${isFake ? `<rect x="128" y="120" width="172" height="16" fill="#001489"/>` : ''}
          <!-- Green Y -->
          <polygon points="0,0 20,0 126,78 300,78 300,122 126,122 20,200 0,200" fill="#007749"/>
          <!-- Gold fimbriation -->
          ${isFake ? '' : `<polygon points="0,24 100,100 0,176" fill="#FFB81C"/>`}
          <!-- Black triangle -->
          <polygon points="0,42 78,100 0,158" fill="#000000"/>
          ${isFake ? starPoly(30, 100, 12, 5, '#FFFFFF', 5, -90) : ''}
        `;
      },
    },
    {
      id: 'in',
      name: 'インド',
      en: 'India',
      region: '南アジア',
      difficulty: 'medium',
      trivia: '中央の紺色の車輪は「アショーカ・チャクラ（法輪）」と呼ばれ、1日の24時間を表す24本のスポークが描かれています。',
      diffs: [
        { id: 'in_spokes', x: 150, y: 100, r: 30, label: '中央の法輪（チャクラ）のスポークが8本に減っている' },
        { id: 'in_top', x: 150, y: 33, rx: 135, ry: 28, label: '上のサフラン色の帯が黄色になっている' },
        { id: 'in_bottom', x: 150, y: 167, rx: 135, ry: 28, label: '下の緑色の帯が青緑色になっている' },
        { id: 'in_extra', x: 248, y: 100, r: 24, label: '白い帯の右側に余計な星が紛れ込んでいる' },
      ],
      render(isFake) {
        const topColor = isFake ? '#FACC15' : '#FF9933';
        const botColor = isFake ? '#0D9488' : '#138808';
        const spokeCount = isFake ? 8 : 24;
        let spokes = '';
        for (let i = 0; i < spokeCount; i++) {
          const a = (i * 2 * Math.PI) / spokeCount;
          const x2 = (150 + Math.cos(a) * 24).toFixed(2);
          const y2 = (100 + Math.sin(a) * 24).toFixed(2);
          spokes += `<line x1="150" y1="100" x2="${x2}" y2="${y2}" stroke="#000080" stroke-width="${isFake ? 1.8 : 1.1}"/>`;
        }
        return `
          <rect x="0" y="0" width="300" height="66.7" fill="${topColor}"/>
          <rect x="0" y="66.7" width="300" height="66.6" fill="#FFFFFF"/>
          <rect x="0" y="133.3" width="300" height="66.7" fill="${botColor}"/>
          <circle cx="150" cy="100" r="25" fill="none" stroke="#000080" stroke-width="2.6"/>
          <circle cx="150" cy="100" r="4" fill="#000080"/>
          ${spokes}
          ${isFake ? starPoly(248, 100, 10, 4.2, '#000080', 5, -90) : ''}
        `;
      },
    },
    {
      id: 'ph',
      name: 'フィリピン',
      en: 'Philippines',
      region: '東南アジア',
      difficulty: 'medium',
      trivia: '太陽の8本の光線は独立運動の先駆けとなった8つの州を、3つの星はルソン・ビサヤ・ミンダナオの3地域を表しています。',
      diffs: [
        { id: 'ph_rays', x: 52, y: 100, r: 28, label: '太陽の光線が8本ではなく5本になっている' },
        { id: 'ph_tl_star', x: 24, y: 32, r: 22, label: '左上の星が消えている' },
        { id: 'ph_r_star', x: 112, y: 100, r: 22, label: '三角形の右端の星が赤色になっている' },
        { id: 'ph_blue', x: 215, y: 50, rx: 80, ry: 44, label: '上の青い帯が水色になっている' },
      ],
      render(isFake) {
        const blue = isFake ? '#38BDF8' : '#0038A8';
        const rayCount = isFake ? 5 : 8;
        let rays = '';
        for (let i = 0; i < rayCount; i++) {
          const deg = (i * 360) / rayCount;
          rays += `
            <g transform="translate(52,100) rotate(${deg})">
              <polygon points="0,-32 3.5,-14 -3.5,-14" fill="#FCD116"/>
              <polygon points="4.5,-27 6,-15 2.5,-15" fill="#FCD116"/>
              <polygon points="-4.5,-27 -2.5,-15 -6,-15" fill="#FCD116"/>
            </g>
          `;
        }
        return `
          <rect x="0" y="0" width="300" height="100" fill="${blue}"/>
          <rect x="0" y="100" width="300" height="100" fill="#CE1126"/>
          <polygon points="0,0 138,100 0,200" fill="#FFFFFF"/>
          ${rays}
          <circle cx="52" cy="100" r="15" fill="#FCD116"/>
          ${isFake ? '' : starPoly(24, 32, 9.5, 4, '#FCD116', 5, -90)}
          ${starPoly(24, 168, 9.5, 4, '#FCD116', 5, -90)}
          ${starPoly(112, 100, 9.5, 4, isFake ? '#CE1126' : '#FCD116', 5, -90)}
        `;
      },
    },
    {
      id: 'ar',
      name: 'アルゼンチン',
      en: 'Argentina',
      region: '南アメリカ',
      difficulty: 'medium',
      trivia: '中央の太陽は「五月の太陽（ソル・デ・マヨ）」と呼ばれ、インカ神話の太陽神インティをモチーフにしています。',
      diffs: [
        { id: 'ar_face', x: 150, y: 100, r: 22, label: '太陽の顔が消えている' },
        { id: 'ar_top_rays', x: 150, y: 72, r: 20, label: '太陽の上側の光線が欠けている' },
        { id: 'ar_bottom', x: 150, y: 167, rx: 135, ry: 28, label: '下の水色帯が濃い紺色になっている' },
        { id: 'ar_left_dot', x: 46, y: 100, r: 22, label: '白帯の左側に小さな太陽マークが増えている' },
      ],
      render(isFake) {
        const botBlue = isFake ? '#1E3A8A' : '#74ACDF';
        let rays = '';
        for (let i = 0; i < 16; i++) {
          const deg = i * 22.5;
          if (isFake && (deg === 0 || deg === 22.5 || deg === 337.5)) continue;
          const wavy = i % 2 === 1;
          rays += `
            <g transform="translate(150,100) rotate(${deg})">
              ${wavy
                ? `<path d="M0,-14 Q2,-20 0,-26" fill="none" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/>`
                : `<polygon points="0,-28 2.4,-14 -2.4,-14" fill="#F6B40E" stroke="#854D0E" stroke-width="0.6"/>`
              }
            </g>
          `;
        }
        const face = isFake
          ? ''
          : `
            <circle cx="145.5" cy="98" r="1.4" fill="#854D0E"/>
            <circle cx="154.5" cy="98" r="1.4" fill="#854D0E"/>
            <path d="M143.5,95.5 Q145.5,94 147.5,95.5 M152.5,95.5 Q154.5,94 156.5,95.5" fill="none" stroke="#854D0E" stroke-width="0.9"/>
            <path d="M147,104.5 Q150,106.5 153,104.5" fill="none" stroke="#854D0E" stroke-width="1"/>
          `;
        return `
          <rect x="0" y="0" width="300" height="66.7" fill="#74ACDF"/>
          <rect x="0" y="66.7" width="300" height="66.6" fill="#FFFFFF"/>
          <rect x="0" y="133.3" width="300" height="66.7" fill="${botBlue}"/>
          ${rays}
          <circle cx="150" cy="100" r="13.5" fill="#F6B40E" stroke="#854D0E" stroke-width="1.2"/>
          ${face}
          ${isFake ? `<circle cx="46" cy="100" r="7" fill="#F6B40E" stroke="#854D0E" stroke-width="1"/>` : ''}
        `;
      },
    },

    // =========================================================================
    // HARD (上級) — 5 differences each
    // =========================================================================
    {
      id: 'il',
      name: 'イスラエル',
      en: 'Israel',
      region: '西アジア',
      difficulty: 'hard',
      trivia: '上下の青い帯はユダヤ教の祈祷用ショール「タリート」に由来し、中央には「ダビデの星」が配されています。',
      diffs: [
        { id: 'il_top_margin', x: 150, y: 18, rx: 135, ry: 18, label: '上の青い帯の上にある白い余白が消えている' },
        { id: 'il_bot_thin', x: 150, y: 168, rx: 135, ry: 16, label: '下の青い帯が細くなっている' },
        { id: 'il_star_fill', x: 150, y: 100, r: 18, label: 'ダビデの星の中央が青く塗りつぶされている' },
        { id: 'il_top_apex', x: 150, y: 66, r: 18, label: 'ダビデの星の上の頂点が切り落とされている' },
        { id: 'il_bl_dot', x: 118, y: 118, r: 18, label: 'ダビデの星の左下の角が途切れている' },
      ],
      render(isFake) {
        const topY = isFake ? 0 : 16;
        const botH = isFake ? 11 : 24;
        const botY = isFake ? 166 : 160;
        const upTri = isFake
          ? `<path d="M126,118 L143,72 L157,72 L182,118 L136,118" fill="none" stroke="#0038B8" stroke-width="6.5" stroke-linejoin="miter"/>`
          : `<polygon points="150,62 182,118 118,118" fill="none" stroke="#0038B8" stroke-width="6.5" stroke-linejoin="miter"/>`;
        return `
          <rect width="300" height="200" fill="#FFFFFF"/>
          <rect x="0" y="${topY}" width="300" height="24" fill="#0038B8"/>
          <rect x="0" y="${botY}" width="300" height="${botH}" fill="#0038B8"/>
          ${isFake ? `<polygon points="139,81 161,81 171,100 161,118 139,118 129,100" fill="#0038B8"/>` : ''}
          ${upTri}
          <polygon points="150,138 182,82 118,82" fill="none" stroke="#0038B8" stroke-width="6.5" stroke-linejoin="miter"/>
        `;
      },
    },
    {
      id: 'pa',
      name: 'パナマ',
      en: 'Panama',
      region: '中央アメリカ',
      difficulty: 'hard',
      trivia: '青と赤は国内の二大政党を、白は平和を象徴しています。星は清廉さと誠実さ、そして法と秩序を表します。',
      diffs: [
        { id: 'pa_tl_inv', x: 75, y: 50, r: 26, label: '左上の青い星が逆さまになっている' },
        { id: 'pa_br_six', x: 225, y: 150, r: 26, label: '右下の赤い星が6角星になっている' },
        { id: 'pa_tr_notch', x: 278, y: 22, r: 24, label: '右上の赤い角が白く欠けている' },
        { id: 'pa_bl_star', x: 36, y: 170, r: 24, label: '左下の青い四角に白い星が紛れ込んでいる' },
        { id: 'pa_center_gap', x: 150, y: 100, r: 22, label: '中央の境界に白い四角の隙間がある' },
      ],
      render(isFake) {
        return `
          <rect width="300" height="200" fill="#FFFFFF"/>
          <rect x="150" y="0" width="150" height="100" fill="#D21034"/>
          <rect x="0" y="100" width="150" height="100" fill="#005293"/>
          ${starPoly(75, 50, 24, 9.5, '#005293', 5, isFake ? 90 : -90)}
          ${starPoly(225, 150, 24, 9.5, '#D21034', isFake ? 6 : 5, isFake ? 0 : -90)}
          ${isFake ? `<polygon points="268,0 300,0 300,32" fill="#FFFFFF"/>` : ''}
          ${isFake ? starPoly(36, 170, 11, 4.5, '#FFFFFF', 5, -90) : ''}
          ${isFake ? `<rect x="139" y="89" width="22" height="22" fill="#FFFFFF"/>` : ''}
        `;
      },
    },
    {
      id: 'cl',
      name: 'チリ',
      en: 'Chile',
      region: '南アメリカ',
      difficulty: 'hard',
      trivia: '「孤独の星（ラ・エストレージャ・ソリタリア）」と呼ばれる1つの星は、進歩と名誉への導きを表しています。',
      diffs: [
        { id: 'cl_inv', x: 50, y: 50, r: 26, label: 'カントンの白い星が逆さまになっている' },
        { id: 'cl_wide', x: 114, y: 50, r: 24, label: '青いカントンが右に広がりすぎている' },
        { id: 'cl_ghost', x: 220, y: 50, r: 26, label: '右上の白い部分に薄い灰色の星が隠れている' },
        { id: 'cl_bar', x: 16, y: 150, r: 24, label: '下の赤い帯の左端に青い縦線が入っている' },
        { id: 'cl_notch', x: 282, y: 184, r: 24, label: '下の赤い帯の右下に白い欠けがある' },
      ],
      render(isFake) {
        const cantonW = isFake ? 124 : 100;
        return `
          <rect x="0" y="0" width="300" height="100" fill="#FFFFFF"/>
          <rect x="0" y="100" width="300" height="100" fill="#D52B1E"/>
          <rect x="0" y="0" width="${cantonW}" height="100" fill="#0039A6"/>
          ${starPoly(50, 50, 26, 10.2, '#FFFFFF', 5, isFake ? 90 : -90)}
          ${isFake ? starPoly(220, 50, 16, 6.5, '#CBD5E1', 5, -90) : ''}
          ${isFake ? `<rect x="0" y="100" width="16" height="100" fill="#0039A6"/>` : ''}
          ${isFake ? `<rect x="272" y="182" width="28" height="18" fill="#FFFFFF"/>` : ''}
        `;
      },
    },
    {
      id: 'no',
      name: 'ノルウェー',
      en: 'Norway',
      region: 'ヨーロッパ',
      difficulty: 'hard',
      trivia: '北欧諸国共通の「スカンジナビア十字」を採用し、赤・白・青の3色は自由の象徴としてフランス革命の三色旗から着想を得ています。',
      diffs: [
        { id: 'no_tl_orange', x: 42, y: 42, r: 28, label: '左上の赤い四角がオレンジ色になっている' },
        { id: 'no_white_cut', x: 122, y: 38, r: 22, label: '縦十字の右側の白い縁取り（上側）が消えている' },
        { id: 'no_blue_cut', x: 102, y: 172, r: 22, label: '青い縦線の下部が途中で途切れている' },
        { id: 'no_h_gap', x: 235, y: 100, r: 24, label: '右側の青い横線に白い切れ目が入っている' },
        { id: 'no_br_dot', x: 256, y: 164, r: 24, label: '右下の赤い四角に青い丸が紛れ込んでいる' },
      ],
      render(isFake) {
        return `
          <rect width="300" height="200" fill="#BA0C2F"/>
          ${isFake ? `<rect x="0" y="0" width="80" height="78" fill="#EA580C"/>` : ''}
          <!-- White cross -->
          <rect x="80" y="0" width="44" height="200" fill="#FFFFFF"/>
          <rect x="0" y="78" width="300" height="44" fill="#FFFFFF"/>
          ${isFake ? `<rect x="114" y="0" width="10" height="78" fill="#BA0C2F"/>` : ''}
          <!-- Navy blue cross -->
          <rect x="91" y="0" width="22" height="${isFake ? 164 : 200}" fill="#00205B"/>
          <rect x="0" y="89" width="300" height="22" fill="#00205B"/>
          ${isFake ? `<rect x="228" y="89" width="14" height="22" fill="#FFFFFF"/>` : ''}
          ${isFake ? `<circle cx="256" cy="164" r="10" fill="#00205B"/>` : ''}
        `;
      },
    },
    {
      id: 'cu',
      name: 'キューバ',
      en: 'Cuba',
      region: '中央アメリカ',
      difficulty: 'hard',
      trivia: '3本の青い縞は当時の3つの行政区を、赤い三角形は自由・平等・博愛と独立のための勇気を表しています。',
      diffs: [
        { id: 'cu_star_inv', x: 44, y: 100, r: 26, label: '赤い三角形の中の白い星が逆さまになっている' },
        { id: 'cu_tip', x: 145, y: 100, r: 24, label: '赤い三角形の先端が右に伸びすぎている' },
        { id: 'cu_top_sky', x: 205, y: 20, rx: 90, ry: 18, label: '一番上の青い縞が水色になっている' },
        { id: 'cu_stripe4', x: 205, y: 140, rx: 90, ry: 18, label: '下から2本目の白い縞が青くなっている' },
        { id: 'cu_dot', x: 22, y: 162, r: 22, label: '赤い三角形の左下に白い点が増えている' },
      ],
      render(isFake) {
        const triTip = isFake ? 162 : 128;
        let svg = '';
        for (let i = 0; i < 5; i++) {
          let fill = i % 2 === 0 ? '#002A8F' : '#FFFFFF';
          if (isFake && i === 0) fill = '#38BDF8';
          if (isFake && i === 3) fill = '#002A8F';
          svg += `<rect x="0" y="${i * 40}" width="300" height="40.4" fill="${fill}"/>`;
        }
        svg += `<polygon points="0,0 ${triTip},100 0,200" fill="#CF142B"/>`;
        svg += starPoly(44, 100, 24, 9.5, '#FFFFFF', 5, isFake ? 90 : -90);
        if (isFake) {
          svg += `<circle cx="22" cy="162" r="6" fill="#FFFFFF"/>`;
        }
        return svg;
      },
    },
    {
      id: 'my',
      name: 'マレーシア',
      en: 'Malaysia',
      region: '東南アジア',
      difficulty: 'hard',
      trivia: '14本の縞と14角の星は13の州と連邦直轄領の団結を表し、「栄光の縞（ジャルール・グミラン）」という愛称があります。',
      diffs: [
        { id: 'my_star7', x: 106, y: 57, r: 24, label: 'カントンの星が14角ではなく7角になっている' },
        { id: 'my_crescent', x: 56, y: 57, r: 26, label: '三日月の向きが逆（左向き）になっている' },
        { id: 'my_bottom', x: 200, y: 192, rx: 95, ry: 14, label: '一番下の白い縞が赤色になっている' },
        { id: 'my_break', x: 235, y: 36, r: 24, label: '上から2本目の赤縞が途中で途切れている' },
        { id: 'my_notch', x: 142, y: 106, r: 20, label: '青いカントンの右下が赤く欠けている' },
      ],
      render(isFake) {
        const sh = 200 / 14;
        let svg = '';
        for (let i = 0; i < 14; i++) {
          let fill = i % 2 === 0 ? '#CC0001' : '#FFFFFF';
          if (isFake && i === 13) fill = '#CC0001';
          svg += `<rect x="0" y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.4).toFixed(2)}" fill="${fill}"/>`;
        }
        if (isFake) {
          svg += `<rect x="218" y="${(2 * sh).toFixed(2)}" width="34" height="${(sh + 0.4).toFixed(2)}" fill="#FFFFFF"/>`;
        }
        const ch = sh * 8;
        svg += `<rect x="0" y="0" width="150" height="${ch.toFixed(2)}" fill="#010066"/>`;
        if (isFake) {
          svg += `<rect x="134" y="${(ch - 14).toFixed(2)}" width="16" height="14.5" fill="#CC0001"/>`;
        }
        // Crescent
        const innerCx = isFake ? 48 : 65;
        svg += `<circle cx="56" cy="57" r="32" fill="#FFCC00"/>`;
        svg += `<circle cx="${innerCx}" cy="57" r="27" fill="#010066"/>`;
        // 14-pointed Federal Star (or 7 in fake)
        svg += starPoly(106, 57, 23, 10, '#FFCC00', isFake ? 7 : 14, -90);
        return svg;
      },
    },
  ];

  window.FLAG_STAGES = FLAGS;
})();
