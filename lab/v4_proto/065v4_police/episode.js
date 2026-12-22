/* v4 시제품 — 065 경찰이 늘면 범죄가 줄까 (내용·낭독은 065 와 같다. 화면만 v4: 한 세계·연속 카메라·자연스러운 등장)
   출처·검산은 episodes/065_police/episode.js 머리 주석 참고. */
Object.assign(EP, {no: 65, style: "v4", title: "경찰이 늘면 범죄가 줄까", hook: "경찰이 늘면 범죄가 줄까?",
  bgm: {seed: 165, bpm: 92, mood: "tense"},
  paper: {journal: "American Economic Review", year: 1997, authors: "Steven D. Levitt",
          title: "Using Electoral Cycles in Police Hiring to Estimate the Effect of Police on Crime",
          ko: "선거 주기의 경찰 채용으로 경찰이 범죄에 주는 효과 추정하기", cite: "87(3): 270–290", url: "https://ideas.repec.org/a/aea/aecrev/v87y1997i3p270-90.html"},
  yt: {title: "경찰이 늘면 범죄가 줄까? (v4 시제품)", desc: "v4 화면 시제품", tags: ["경제"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#ff5a5a", GRAY = "#9fb0c8";
const XS = {hook: 540, sky: 540, el: 1760, iv: 2900, res: 4000, reb: 5080};     // 장면 자리(세계 x)
const icon = (p, n, x, y, sz) => {const e = img(p, n, x, y, sz); e._f = " drop-shadow(0 14px 18px rgba(0,0,0,.45))"; e.style.opacity = 0; return e};

world({
  build(st) {
    const w = {};
    /* 0. 하늘(고정): 밤하늘 그라데이션·달빛·별 */
    const sky = st.layer(0);
    E("div", "", null, {position: "absolute", left: 0, top: 0, width: "1080px", height: "1920px",
      background: "linear-gradient(180deg,#070b1c 0%,#111b3a 38%,#2a2850 58%,#3d2c48 70%,#120f1c 100%)"}, sky);
    E("div", "", null, {position: "absolute", left: "690px", top: "120px", width: "520px", height: "520px", borderRadius: "50%",
      background: "radial-gradient(circle,rgba(255,240,210,.28) 0%,rgba(255,240,210,.06) 35%,rgba(255,240,210,0) 70%)"}, sky);
    const moon = img(sky, "crescent_moon", 950, 330, 120); moon.style.opacity = .9;
    const sv0 = svgLayer(sky); const r0 = rng(11);
    w.stars = [...Array(70)].map(() => S("circle", {cx: r0() * 1080, cy: r0() * 900, r: .8 + r0() * 1.8, fill: "#fff", opacity: .2 + r0() * .5}, sv0));
    /* 1. 먼 도시 실루엣 (깊이 .35) */
    const far = st.layer(.35); const sf = S("svg", {width: 4200, height: 2000, style: "position:absolute;left:-600px;top:0;overflow:visible"}, far);
    const r1 = rng(21); let x = 0; while (x < 4200) {const bw = 60 + r1() * 120, bh = 120 + r1() * 300;
      S("rect", {x, y: 1140 - bh, width: bw, height: bh, fill: "#1a1a33"}, sf);
      for (let k = 0; k < 6; k++) if (r1() < .5) S("rect", {x: x + 8 + r1() * (bw - 20), y: 1140 - bh + 14 + r1() * (bh - 30), width: 6, height: 8, fill: "#ffd98a", opacity: .35}, sf);
      x += bw + 4}
    /* 2. 주무대 (깊이 1) */
    const L = st.layer(1); w.L = L;
    const sv = S("svg", {width: 6400, height: 2400, style: "position:absolute;left:0;top:0;overflow:visible"}, L);
    const defs = S("defs", {}, sv);
    w.glow = glowF(defs, "g4a", 7); w.glowS = glowF(defs, "g4b", 3);
    const lin = (id, a, b, x2, y2) => {const g = S("linearGradient", {id, x1: 0, y1: 0, x2: x2 || 0, y2: y2 == null ? 1 : y2}, defs);
      S("stop", {offset: 0, "stop-color": a}, g); S("stop", {offset: 1, "stop-color": b}, g); return `url(#${id})`};
    const rad = (id, c, o) => {const g = S("radialGradient", {id}, defs); S("stop", {offset: 0, "stop-color": c, "stop-opacity": o == null ? .55 : o}, g);
      S("stop", {offset: 1, "stop-color": c, "stop-opacity": 0}, g); return `url(#${id})`};
    // 앞줄 건물(낮고 어둡게, 창문 몇 개 깜빡)
    const r2 = rng(33); w.win = []; x = -200;
    while (x < 6400) {const bw = 140 + r2() * 160, bh = 160 + r2() * 200, y0 = 1185 - bh;
      S("rect", {x, y: y0, width: bw, height: bh, fill: lin("bd" + Math.round(x), "#23223d", "#15142a")}, sv);
      S("rect", {x, y: y0, width: bw, height: 6, fill: "#34325a"}, sv);
      for (let yy = y0 + 26; yy < 1150; yy += 46) for (let xx = x + 18; xx < x + bw - 26; xx += 38)
        if (r2() < .42) w.win.push({e: S("rect", {x: xx, y: yy, width: 20, height: 24, rx: 2, fill: r2() < .8 ? "#ffcf7a" : "#9fd6ff", opacity: .55}, sv), ph: r2() * 100});
      x += bw + 10 + r2() * 40}
    // 인도·차도
    S("rect", {x: -400, y: 1185, width: 7200, height: 60, fill: lin("sw", "#3a3550", "#2a263c")}, sv);
    S("rect", {x: -400, y: 1245, width: 7200, height: 700, fill: lin("rd", "#1b1a26", "#0c0b12")}, sv);
    for (let k = -400; k < 6800; k += 160) S("rect", {x: k, y: 1335, width: 80, height: 8, rx: 4, fill: "#d9c88a", opacity: .35}, sv);
    // 가로등(빛 원뿔 + 바닥 빛 웅덩이)
    for (let k = 250; k < 6400; k += 620) {
      S("ellipse", {cx: k + 40, cy: 1215, rx: 180, ry: 40, fill: rad("pool" + k, "#ffd98a", .35)}, sv);
      S("path", {d: `M${k + 40} 860 L${k - 90} 1210 L${k + 170} 1210 Z`, fill: lin("cone" + k, "rgba(255,217,138,.16)", "rgba(255,217,138,0)"), opacity: .9}, sv);
      S("rect", {x: k - 6, y: 840, width: 12, height: 370, fill: "#2c2a40"}, sv); S("rect", {x: k - 6, y: 840, width: 60, height: 10, rx: 4, fill: "#2c2a40"}, sv);
      S("circle", {cx: k + 44, cy: 858, r: 14, fill: "#ffe7b0", filter: w.glow}, sv)}
    // 지나가는 차(아이콘, 오른쪽→왼쪽)
    w.cars = [["automobile", 0, 230], ["taxi", 2600, 260], ["automobile", 4700, 210], ["taxi", 1500, 240]].map(([n, o, v]) => {
      const e = img(L, n, 0, 1300, 110); e._f = " drop-shadow(0 10px 10px rgba(0,0,0,.5))"; return {e, o, v}});
    // HTML 층(아이콘·글자)
    const H = E("div", "", null, {position: "absolute", left: 0, top: 0}, L); w.H = H;
    /* ── 장면 1: 순찰차 ── */
    const X0 = XS.hook;
    w.sirR = E("div", "bk", null, {left: X0 - 260 + "px", top: 820 + "px", width: "520px", height: "520px", background: "radial-gradient(circle,rgba(255,60,60,.55) 0%,rgba(255,60,60,0) 65%)"}, H);
    w.sirB = E("div", "bk", null, {left: X0 - 260 + "px", top: 820 + "px", width: "520px", height: "520px", background: "radial-gradient(circle,rgba(60,140,255,.55) 0%,rgba(60,140,255,0) 65%)"}, H);
    w.car = icon(H, "police_car", X0, 1235, 300);
    /* ── 장면 2: 하늘의 산점도 → 얽힌 고리 ── */
    const gx0 = X0 - 340, gx1 = X0 + 380, gy0 = 880, gy1 = 400;
    w.ax = S("g", {opacity: 0, filter: w.glowS}, sv);
    S("line", {x1: gx0, y1: gy0, x2: gx1, y2: gy0, stroke: "#cfd8ff", "stroke-width": 4, "stroke-linecap": "round"}, w.ax);
    S("line", {x1: gx0, y1: gy0, x2: gx0, y2: gy1, stroke: "#cfd8ff", "stroke-width": 4, "stroke-linecap": "round"}, w.ax);
    w.axX = lab4(H, (gx0 + gx1) / 2, gy0 + 56, "경찰 수 →", 48); w.axY = lab4(H, gx0 + 20, gy1 - 44, "↑ 범죄", 48);
    const r3 = rng(65); w.dots = [...Array(13)].map((_, i) => {const t = (i + .5) / 13, cx = gx0 + 50 + t * (gx1 - gx0 - 90), cy = gy0 - 50 - t * (gy0 - gy1 - 120) + (r3() - .5) * 120;
      const g = S("g", {opacity: 0}, sv); S("circle", {cx, cy, r: 26, fill: CORAL, opacity: .25}, g); S("circle", {cx, cy, r: 13, fill: CORAL, filter: w.glowS}, g); return {g, cx, cy}});
    w.trend = S("path", {d: `M${gx0 + 40} ${gy0 - 40} L${gx1 - 30} ${gy1 + 60}`, stroke: GOLD, "stroke-width": 6, "stroke-dasharray": "2 14", "stroke-linecap": "round", fill: "none", opacity: 0}, sv);
    w.cmp = lab4(H, X0, 300, "경찰 많은 도시 = **범죄도 많은 도시**", 52);
    w.lp = icon(H, "police_officer", X0 - 230, 770, 200); w.lc = icon(H, "collision", X0 + 230, 760, 190);
    const arc = (d) => S("path", {d, stroke: GOLD, "stroke-width": 9, fill: "none", "stroke-linecap": "round", "stroke-dasharray": "22 18", opacity: 0, filter: w.glowS}, sv);
    w.arcA = arc(`M${X0 - 120} 520 Q${X0} 430 ${X0 + 120} 520`); w.arcB = arc(`M${X0 + 120} 860 Q${X0} 950 ${X0 - 120} 860`);
    w.arcA.setAttribute("stroke", BLUE); w.arcB.setAttribute("stroke", CORAL);
    w.hA = S("path", {d: `M${X0 + 120} 520 l-34 -4 l18 -28 Z`, fill: BLUE, opacity: 0}, sv); w.hB = S("path", {d: `M${X0 - 120} 860 l34 4 l-18 28 Z`, fill: CORAL, opacity: 0}, sv);
    w.qA = lab4(H, X0, 390, "경찰이 범죄를 **줄인다**?", 54); w.qB = lab4(H, X0, 1000, "범죄가 많아서 **경찰을 늘렸다**?", 54);
    w.knot = lab4(H, X0, 690, "얽힘", 64, {color: GOLD});
    /* ── 장면 3: 선거철 — 해마다 거리에 서는 경찰(숫자를 사람으로) ── */
    const X3 = XS.el; w.years = [];
    for (let i = 0; i < 8; i++) {const cx = X3 - 455 + i * 130, el = i % 4 === 3, n = el ? 6 : 2 + (i * 5 % 3) % 2;
      const cops = [...Array(n)].map((_, k) => {const e = icon(H, "police_officer", cx + (k % 2 ? 18 : -18), 1215 - k * 62, 118 - k * 4); e.style.zIndex = 10 - k; return e});
      const yl = lab4(H, cx, 1268, `${i + 1}년`, 40, {color: el ? GOLD : "#d6dcef"});
      const bx = el ? icon(H, "ballot_box", cx, 1215 - n * 62 - 40, 120) : null;
      w.years.push({cx, el, cops, yl, bx})}
    w.elT = lab4(H, X3, 500, "시장·주지사 **선거가 있는 해**", 58);
    w.elS = lab4(H, X3, 585, "1970~1992년 · 미국 큰 도시들", 44, {color: "#cfd8ef"});
    w.elC = lab4(H, X3 + 420, 1300, "개념 그림", 28, {color: GRAY});
    /* ── 장면 4: 도구 변수 — 선거 → 경찰 → 범죄 ── */
    const X4 = XS.iv, ny = 830;
    w.ped = [[-330, "ballot_box", "선거", GOLD], [0, "police_officer", "경찰", BLUE], [330, "collision", "범죄", CORAL]].map(([dx, n, t, c]) => {
      const g = S("g", {opacity: 0}, sv); S("ellipse", {cx: X4 + dx, cy: ny + 10, rx: 120, ry: 30, fill: rad("pd" + dx, c, .7)}, g);
      S("ellipse", {cx: X4 + dx, cy: ny + 10, rx: 92, ry: 20, fill: "none", stroke: c, "stroke-width": 3, opacity: .8}, g);
      return {g, cx: X4 + dx, ic: icon(H, n, X4 + dx, ny, 180), lb: lab4(H, X4 + dx, ny + 86, t, 54, {color: c}), c}});
    const flow = (x1, x2, c) => {const g = S("g", {opacity: 0}, sv);
      const p = S("path", {d: `M${x1} ${ny - 80} L${x2} ${ny - 80}`, stroke: c, "stroke-width": 8, "stroke-linecap": "round", "stroke-dasharray": "16 14", fill: "none", filter: w.glowS}, g);
      S("path", {d: `M${x2 + 8} ${ny - 80} l-26 -16 l0 32 Z`, fill: c}, g); return {g, p}};
    w.fEP = flow(X4 - 250, X4 - 90, GOLD); w.fPC = flow(X4 + 80, X4 + 240, BLUE);
    w.noArc = S("g", {opacity: 0}, sv);
    S("path", {d: `M${X4 - 330} ${ny + 130} Q${X4} ${ny + 330} ${X4 + 330} ${ny + 130}`, stroke: GRAY, "stroke-width": 5, fill: "none", "stroke-dasharray": "12 12"}, w.noArc);
    w.noX = lab4(H, X4, ny + 230, "✕", 80, {color: RED});
    w.ivA = lab4(H, X4, 500, "선거는 범죄와 **직접 상관없다**고 가정", 50);
    w.ivB = lab4(H, X4, 580, "선거로 늘어난 경찰만 → 범죄 변화", 50, {color: GOLD});
    w.ivT = lab4(H, X4, 400, "도구 변수 (Instrumental Variable)", 56, {color: GOLD});
    /* ── 장면 5: 결과 — 범죄 더미가 줄어든다, 그리고 흐릿함 ── */
    const X5 = XS.res;
    w.pile = [[-230, "collision", 6, 2, "강력 범죄", "크게 ↓", RED], [230, "money_wings", 6, 5, "재산 범죄", "덜 ↓", CORAL]].map(([dx, n, a, b, t, v, c]) => {
      const cx = X5 + dx, items = [...Array(a)].map((_, k) => {const e = icon(H, n, cx + (k % 2 ? 22 : -22), 1215 - k * 78, 120); e.style.zIndex = 20 - k; return e});
      return {cx, items, a, b, lb: lab4(H, cx, 1268, t, 50, {color: "#fff"}), vb: lab4(H, cx + 160, 1215 - b * 78 - 10, v, 56, {color: c}),
        ghost: E("div", "", null, {position: "absolute", left: cx - 95 + "px", top: 1215 - a * 78 - 50 + "px", width: "190px", height: a * 78 + 50 + "px", border: "4px dashed rgba(255,255,255,.35)", borderRadius: "18px", opacity: 0}, H), c}});
    w.resT = lab4(H, X5, 440, "선거로 늘어난 경찰 → **범죄는?**", 54);
    w.fuzzT = lab4(H, X5, 520, "추정은 **흐릿**: 늘어난 경찰이 적었다", 46, {color: "#e6e9f5"});
    w.resC = lab4(H, X5 + 420, 1300, "개념 그림", 28, {color: GRAY});
    /* ── 장면 6: 반론과 답변 ── */
    const X6 = XS.reb;
    w.rbT = lab4(H, X6, 400, "2002년, 같은 학술지에서", 54, {color: "#e6e9f5"});
    w.docA = icon(H, "page", X6 - 230, 960, 280); w.docB = icon(H, "page", X6 + 230, 960, 280);
    w.nA = lab4(H, X6 - 230, 500, "맥크레리의 **반론**", 50, {color: "#fff"}); w.nB = lab4(H, X6 + 230, 500, "레빗의 **답변**", 50, {color: "#fff"});
    w.stamp = lab4(H, X6 - 230, 830, "가중치 오류", 48, {color: "#fff", border: "5px solid #fff", borderRadius: "14px", padding: "6px 20px", textShadow: "none", background: "#d93a3a", boxShadow: "0 10px 24px rgba(0,0,0,.45)"});
    w.aRes = lab4(H, X6 - 230, 1030, "고치면:<br>결론이 **흐려짐**", 44, {textAlign: "center", lineHeight: 1.25});
    w.fire = icon(H, "firefighter", X6 + 380, 990, 160);
    w.bRes = lab4(H, X6 + 230, 1030, "새 도구:<br>**소방관 수**", 44, {textAlign: "center", lineHeight: 1.25});
    w.bFlow = lab4(H, X6 + 230, 580, "소방관 ↑ → 경찰 ↑", 46, {color: GOLD});
    w.bWin = lab4(H, X6 + 230, 650, "경찰 ↑ → 범죄 ↓", 56, {color: TEAL});
    w.ok = icon(H, "check_mark_button", X6 + 330, 800, 100);
    /* 3. 앞쪽 흐린 층(깊이 1.3): 지나가는 빛 줄기 */
    const N = st.layer(1.3); w.N = N;
    w.fl = [...Array(5)].map((_, i) => E("div", "bk", null, {width: "260px", height: "260px", background: `radial-gradient(circle,${["#ffd98a", "#ff8a65", "#5ab0ff"][i % 3]}55 0%,#0000 65%)`}, N));
    w.bk = bokeh(far, 22, 77, [-400, 300, 4000, 800], ["#ffd98a", "#ff9a7a", "#8fc4ff"]);
    return w;
  },
  update(w, T) {
    /* 늘 움직이는 것들: 별 반짝임, 창문, 차, 빛 */
    w.stars.forEach((s, i) => {if (i % 3 === 0) s.setAttribute("opacity", (.25 + .35 * (.5 + .5 * Math.sin(T * 1.3 + i))).toFixed(2))});
    w.win.forEach((v, i) => {if (i % 7 === 0) v.e.setAttribute("opacity", Math.sin(T * .35 + v.ph) > .93 ? .12 : .55)});
    w.cars.forEach(c => {const x = 6600 - ((c.o + T * c.v) % 7200); imgAt(c.e, x, 1300 + Math.sin(T * 9 + c.o) * 1.5, 1, 0)});
    w.fl.forEach((e, i) => {e.style.left = ((i * 1500 - T * (60 + i * 15)) % 7000 + 7000) % 7000 - 300 + "px"; e.style.top = 1420 + (i % 2) * 120 + "px"});
    w.bk(T);
    const t = {h0: at("hook", 0), h2: at("hook", 2), c0: at("chicken", 0), c1: at("chicken", 1), c2: at("chicken", 2), c3: at("chicken", 3),
      e0: at("election", 0), e1: at("election", 1), e2: at("election", 2), i0: at("iv", 0), i1: at("iv", 1), i2: at("iv", 2), i3: at("iv", 3),
      r0: at("result", 0), r1: at("result", 1), r2: at("result", 2), b0: at("rebut", 0), b1: at("rebut", 1), b2: at("rebut", 2), b3: at("rebut", 3), b4: at("rebut", 4), b5: at("rebut", 5), o0: at("outro", 0)};
    /* 장면 1: 사이렌 */
    const sw = Math.sin(T * 7) > 0, sOn = 1 - sstep((T - t.c0) / 1.2) * .7;
    w.sirR.style.opacity = (sw ? .9 : .15) * sOn; w.sirB.style.opacity = (sw ? .15 : .9) * sOn;
    in4(w.car, T, t.h0 + .1, null, {dy: 30, s: .92});
    /* 장면 2 */
    const dEnd = t.c1 + .6;
    w.ax.setAttribute("opacity", P(T, t.c0 + .3, .6) * (1 - P(T, dEnd, .6)));
    in4(w.axX, T, t.c0 + .5, dEnd, {dy: 20}); in4(w.axY, T, t.c0 + .5, dEnd, {dy: 20});
    w.dots.forEach((d, i) => sin4(d.g, T, t.c0 + .8 + i * .09, dEnd + i * .02, d.cx, d.cy, {s: .2, dy: 0}));
    w.trend.setAttribute("opacity", P(T, t.c0 + 2.2, .5) * (1 - P(T, dEnd, .4)));
    w.trend.style.strokeDashoffset = -T * 30;
    in4(w.cmp, T, t.c0 + 1.8, dEnd);
    const kA = t.c1 + 1.0, kB = t.c2 + .2;
    in4(w.lp, T, kA - .2, t.e0 + .4, {dy: 40}); in4(w.lc, T, kA, t.e0 + .4, {dy: 40});
    [w.arcA, w.hA].forEach(e => e.setAttribute("opacity", P(T, kA + .3, .5) * (1 - P(T, t.e0 + .4, .5))));
    [w.arcB, w.hB].forEach(e => e.setAttribute("opacity", P(T, kB, .5) * (1 - P(T, t.e0 + .4, .5))));
    const spd = T > t.c3 ? 80 : 30; w.arcA.style.strokeDashoffset = w.arcB.style.strokeDashoffset = -T * spd;
    in4(w.qA, T, kA + .4, t.e0 + .3); in4(w.qB, T, kB + .3, t.e0 + .3); in4(w.knot, T, t.c3 + .2, t.e0 + .3, {s: .5});
    [w.lp, w.lc].forEach((e, i) => {if (T > kA + 1) e.style.transform += ` translateY(${bob4(T, i, 5)}px)`});
    /* 장면 3: 경찰이 걸어 들어온다 */
    w.years.forEach((y, i) => {const a = (y.el ? t.e1 + .2 : t.e0 + .6) + i * .06;
      y.cops.forEach((e, k) => {in4(e, T, a + k * .12, t.i0 + 1.2, {dx: 260, dy: 0, s: 1, blur: 8, d: .9});
        if (T > a + k * .12 && T < a + k * .12 + 1) e.style.transform += ` translateY(${-Math.abs(Math.sin((T - a) * 9)) * 10}px)`});
      in4(y.yl, T, t.e0 + .4 + i * .04, t.i0 + 1.2, {dy: 16}); if (y.bx) in4(y.bx, T, t.e1 + .9, t.i0 + 1.2, {dy: -60, s: .6})});
    in4(w.elT, T, t.e1 + .5, t.i0 + .8); in4(w.elS, T, t.e2 + .2, t.i0 + .8); in4(w.elC, T, t.e0 + .6, t.i0 + .8, {dy: 0});
    /* 장면 4 */
    w.ped.forEach((p, i) => {const a = t.i0 + .7 + i * .35; sin4(p.g, T, a, t.r0 + .9, p.cx, 840, {s: .4, dy: 0}); in4(p.ic, T, a + .1, t.r0 + .9, {dy: 60});
      in4(p.lb, T, a + .3, t.r0 + .9, {dy: 20}); if (T > a + 1) p.ic.style.transform += ` translateY(${bob4(T, i, 6)}px)`});
    [[w.fEP, t.i0 + 1.3], [w.fPC, t.i0 + 1.9]].forEach(([f, a]) => {f.g.setAttribute("opacity", P(T, a, .4) * (1 - P(T, t.r0 + .9, .5))); f.p.style.strokeDashoffset = -T * 40});
    w.noArc.setAttribute("opacity", P(T, t.i1 + .2, .5) * (1 - P(T, t.r0 + .9, .5))); in4(w.noX, T, t.i1 + .9, t.r0 + .9, {s: 2.2, dy: 0, blur: 6});
    in4(w.ivA, T, t.i1 + .3, t.i2); in4(w.ivB, T, t.i2 + .3, t.r0 + .9); in4(w.ivT, T, t.i3 + .1, t.r0 + .9, {s: .7});
    const hiP = P(T, t.i2 + .2, .5) * (1 - P(T, t.r0, .5)); w.ped[1].ic.style.transform += ` scale(${1 + .12 * hiP * (.6 + .4 * Math.sin(T * 6))})`;
    /* 장면 5: 범죄 더미 */
    in4(w.resT, T, t.r0 - .6, t.b0 + .6);
    w.pile.forEach((p, j) => {const cut = j ? t.r1 + .3 : t.r0 + 1.2;
      p.items.forEach((e, k) => {const gone = k >= p.b; in4(e, T, t.r0 - .8 + k * .1, gone ? cut + (p.a - k) * .15 : t.b0 + .8, {dy: 40, blur: 10});
        if (gone && T > cut + (p.a - k) * .15) e.style.transform += ` translateY(${-60 * sstep((T - cut - (p.a - k) * .15) / .5)}px)`});
      p.ghost.style.opacity = (P(T, (j ? t.r1 : t.r0) + .2, .5) * (1 - P(T, t.b0 + .6, .5)) * .9).toFixed(2); in4(p.lb, T, t.r0 - .6, t.b0 + .8, {dy: 16}); in4(p.vb, T, cut + .6, t.b0 + .8, {dx: -30, dy: 0})});
    const fz = P(T, t.r2 + .3, .8) * (1 - P(T, t.b0 + .4, .5));
    w.pile.forEach((p, j) => p.items.forEach((e, k) => {if (fz > 0 && k < p.b) {e.style.filter = `blur(${(fz * (3 + 2 * Math.sin(T * 3 + k))).toFixed(2)}px)` + e._f;
      e.style.transform += ` translateX(${fz * 8 * Math.sin(T * 5 + k + j)}px)`}}));
    in4(w.fuzzT, T, t.r2 + .5, t.b0 + .6); in4(w.resC, T, t.r0, t.b0 + .6, {dy: 0});
    /* 장면 6 */
    const oo = t.o0 + .2; in4(w.rbT, T, t.b0 + .7, oo); in4(w.docA, T, t.b0 + 1.0, oo + 1.5, {dy: 60}); in4(w.nA, T, t.b0 + 1.2, oo);
    in4(w.stamp, T, t.b0 + 2.6, oo + 1.5, {s: 1.9, dy: 0, blur: 4, d: .45}); if (T > t.b0 + 2.6) w.stamp.style.transform += " rotate(-10deg)";
    in4(w.aRes, T, t.b1 + .2, oo, {dy: 20});
    in4(w.docB, T, t.b2 + .2, oo + 1.5, {dy: 60}); in4(w.nB, T, t.b2 + .4, oo); in4(w.fire, T, t.b3 + .3, oo + 1.5, {dx: 120, dy: 0}); in4(w.bRes, T, t.b3 + .6, oo, {dy: 20}); in4(w.bFlow, T, t.b4 + .3, oo);
    in4(w.bWin, T, t.b5 + .2, oo, {s: .7}); in4(w.ok, T, t.b5 + .6, oo, {s: .3, dy: 0});
  },
  cam(T) {
    const y0 = 760;
    return camKeys(T, [
      {t: 0, x: XS.hook, y: 1010, s: 1.3},
      {t: at("hook", 0) + .2, x: XS.hook, y: 900, s: 1.08, d: 4.5},
      {t: at("chicken", 0) - .3, x: XS.sky, y: 660, s: 1.08, d: 1.8},
      {t: at("chicken", 2), x: XS.sky, y: 690, s: 1.12, d: 5},
      {t: at("election", 0) - .2, x: XS.el, y: 870, s: 1.0, d: 2.2},
      {t: at("election", 2), x: XS.el, y: 850, s: 1.05, d: 5},
      {t: at("iv", 0) - .2, x: XS.iv, y: 780, s: 1.12, d: 2.2},
      {t: at("iv", 3), x: XS.iv, y: 740, s: 1.16, d: 3},
      {t: at("result", 0) - .4, x: XS.res, y: 860, s: 1.1, d: 2.2},
      {t: at("result", 2), x: XS.res, y: 900, s: 1.18, d: 3},
      {t: at("rebut", 0) - .2, x: XS.reb, y: 800, s: 1.1, d: 2.2},
      {t: at("rebut", 2), x: XS.reb + 40, y: 800, s: 1.13, d: 3},
      {t: at("outro", 1) - .6, x: 2900, y: 980, s: .36, d: 3.2}]);
  }
});

/* 장면(자막·낭독)과 화면 위 글자층(hud): 그림은 모두 위 세계에 있다 */
const owl = (hud, o) => host(hud, "owl", Object.assign({x: 130, y: 1290, s: .58}, o || {}));
scene({id: "hook", lines: [
  ["경찰이 늘면 **범죄가 줄까**?", "경찰이 늘면, 범죄가 줄어들까요?", "pop"],
  ["1997년 **AER** 논문", "천구백구십칠 년, 아메리칸 이코노믹 리뷰에 실린 논문입니다."],
  ["저자: 스티븐_레빗_교수", "이 논문은, 스티븐 레빗 교수가 썼습니다."]],
  build(el, hud) {const c = {}; c.h = kin(hud, 170, "경찰 ↑ = **범죄 ↓**?", 104); c.j = kin(hud, 170, "**1997** · AER", 88);
    c.a = kin(hud, 290, "스티븐 레빗", 60); c.o = owl(hud); return c},
  update(c, lt, L) {kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1, L.end - .3); kinUp(c.a, lt, L[2] + .1, L.end - .3);
    c.o.up(lt, {x: lerp(-200, 130, ease((lt - .3) / .8)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.5]})}
});
scene({id: "chicken", lines: [
  ["도시끼리 비교하면: **경찰 많은 곳에 범죄도 많다**", "그런데 도시끼리 비교하면, 경찰이 많은 도시에 범죄도 많습니다.", "whoosh@0.1"],
  ["경찰이 범죄를 부른다? **아니다**", "그렇다고 경찰이 범죄를 부르는 걸까요? 아닙니다."],
  ["범죄가 많아서 **경찰을 늘렸을** 수도", "범죄가 많으니까, 경찰을 늘렸을 수도 있죠.", "pop"],
  ["원인과 결과가 **얽혀** 있다", "원인과 결과가, 서로 얽혀 있는 겁니다."]],
  build(el, hud) {return {o: owl(hud)}},
  update(c, lt, L) {c.o.up(lt, {mood: lt > L[1] && lt < L[2] ? "skeptical" : "normal", look: [.7, -.7]})}
});
scene({id: "election", lines: [
  ["레빗의 아이디어: 범죄와 **상관없이** 경찰이 느는 때", "레빗 교수는, 범죄와 상관없이 경찰이 늘어나는 때를 찾았습니다.", "whoosh@0.1"],
  ["바로 **선거철**: 시장·주지사_선거가 있는 해", "바로 선거철입니다. 시장이나 주지사 선거가 있는 해에, 경찰 증원이 몰렸죠.", "pop"],
  ["1970~1992년 미국 **큰_도시들**의 자료", "천구백칠십 년부터 천구백구십이 년까지, 미국 큰 도시들의 자료를 봤습니다."]],
  build(el, hud) {return {o: owl(hud)}},
  update(c, lt, L) {c.o.up(lt, {mood: lt > L[1] ? "happy" : "normal", look: [.7, -.6]})}
});
scene({id: "iv", lines: [
  ["선거 → 경찰 → 범죄", "선거는 경찰을 늘리고, 경찰은 범죄에 영향을 줍니다.", "whoosh@0.1"],
  ["선거 자체는 범죄와 **직접 상관없다**고 가정", "선거 자체는, 범죄와 직접 상관이 없다고 보는 거죠."],
  ["선거 때문에 늘어난 경찰만 골라 **범죄 변화**를 본다", "그래서 선거 때문에 늘어난 경찰만 골라, 범죄가 어떻게 변했는지 봅니다.", "pop"],
  ["이 방법이 **도구_변수**(Instrumental Variable)", "이런 방법을, 도구 변수라고 부릅니다.", "ding"]],
  build(el, hud) {return {o: owl(hud)}},
  update(c, lt, L) {c.o.up(lt, {mood: lt > L[3] ? "happy" : "normal", look: [.7, -.6]})}
});
scene({id: "result", lines: [
  ["결과: **강력_범죄**가 크게 줄었다", "결과를 보면, 경찰이 늘자, 강력 범죄가 크게 줄었고,", "whoosh@0.1"],
  ["**재산_범죄**는 덜 줄었다", "재산 범죄는, 그보다 덜 줄었습니다.", "pop"],
  ["다만 추정은 **흐릿**: 선거로 늘어난 경찰이 적었다", "다만, 선거로 늘어난 경찰이 많지 않아서, 추정이 흐릿하다고, 레빗 교수도 밝혔죠."]],
  build(el, hud) {return {o: owl(hud)}},
  update(c, lt, L) {c.o.up(lt, {mood: lt > L[2] ? "skeptical" : "normal", look: [.7, -.6]})}
});
scene({id: "rebut", lines: [
  ["2002년, **맥크레리**가 프로그램 오류를 찾았다", "그런데 이천이 년, 맥크레리라는 경제학자가, 레빗 교수의 계산 프로그램에서 가중치 오류를 찾아냈습니다.", "whoosh@0.1"],
  ["바르게 고치면 결론이 **뚜렷하지 않았다**", "바르게 고치면, 원래 결론이 뚜렷하게 나오지 않았죠.", "pop"],
  ["레빗: 오류를 **인정**하고 다시 분석", "레빗 교수는, 같은 학술지의 답변 글에서, 오류를 인정하고, 다시 분석했습니다."],
  ["이번엔 선거 대신 **소방관 수**를 도구로", "이번에는 선거 대신, 소방관의 숫자를 도구로 썼습니다.", "pop"],
  ["소방관 수: 경찰과 **함께 움직이고**, 범죄와는 무관", "소방관 수는 경찰 수와 함께 움직이지만, 범죄에는 직접 영향을 주지 않는다고 본 거죠."],
  ["결과: 경찰이 범죄를 **크게 줄인다**", "그렇게 다시 계산해 보니, 경찰이 범죄를 크게 줄인다는 결과가 나왔습니다.", "ding"]],
  build(el, hud) {return {o: owl(hud)}},
  update(c, lt, L) {c.o.up(lt, {mood: lt > L[5] ? "happy" : lt > L[1] ? "surprised" : "normal", look: [.7, -.6]})}
});
scene({id: "outro", tail: .7, lines: [
  ["좋은 아이디어는 남고, **숫자는 검증**을 거친다", "좋은 아이디어는 남고, 숫자는 검증을 거친다는 걸 보여 준 논문입니다.", "ding"],
  ["〈선거_주기_경찰_채용으로_본 **경찰의_범죄_효과**〉", "논문 제목은, 선거 주기의 경찰 채용으로, 경찰이 범죄에 주는 효과 추정하기입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {const c = {};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "linear-gradient(180deg,rgba(6,9,18,.15),rgba(6,9,18,.7))"});
    c.k = kin(hud, 200, "아이디어는 남고,<br>**숫자는 검증**을 거친다", 76);
    c.p = paperCard(hud, 420); c.p.style.background = "rgba(20,28,48,.72)"; c.p.style.backdropFilter = "blur(10px)"; c.p.style.borderColor = "rgba(255,255,255,.14)";
    c.f = CX(hud, 1080, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = owl(hud, {x: 150, y: 1270, s: .72}); return c},
  update(c, lt, L) {c.dim.style.opacity = P(lt, L[1] - .4, .8); kinUp(c.k, lt, .3, L[1] - .3);
    in4(c.p, lt, L[1] + .1, null, {dy: 60}); in4(c.f, lt, L[2], null, {s: .6, dy: 20});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]})}
});
