/* 오늘의 경제 060 — 맑은 날엔 주가가 오른다? (v3: 부엉이 진행자·한 공간 카메라 이동·거래소 하늘·세계 거래소 점·구름-수익 산점도·비/눈·거래 비용)
   논문: Hirshleifer, D. & Shumway, T. (2003) "Good Day Sunshine: Stock Returns and the Weather",
         Journal of Finance 58(3): 1009–1032.
   확인(2026-12-17, 원문 PDF는 막힘 — EconPapers/IDEAS 초록, 2001 작업 논문 초록, Ohio State 보도자료 2001):
   - 26개국, 1982~1997, 각 나라 대표 거래소 도시의 아침 햇살과 그날 시장 지수 수익률(초록)
   - 햇살은 주식 수익률과 강하게, 유의하게 상관(초록)
   - 햇살을 고려하면 비와 눈은 수익률과 관계없음(초록)
   - 거래 비용이 아주 낮은 투자자에게만 날씨 전략을 크게 쓰는 것이 최적(초록)
   - 저자 설명: 흐린 날과 맑은 날 하루 수익률 차이 약 0.09%p(보도자료; 화면엔 '약'으로, 출처 표시)
   산점도·하늘 그림은 개념 그림. 연환산 수치는 맥락이 불분명해 쓰지 않음. */
Object.assign(EP, {no: 60, style: "v2", title: "맑은 날엔 주가가 오른다?", hook: "맑은 날엔 주가가 오른다?",
  bgm: {seed: 160, bpm: 100, mood: "bright"},
  paper: {journal: "Journal of Finance", year: 2003, authors: "David Hirshleifer, Tyler Shumway",
          title: "Good Day Sunshine: Stock Returns and the Weather",
          ko: "맑은 날의 햇살: 주식 수익률과 날씨", cite: "58(3): 1009–1032", url: "https://ideas.repec.org/a/bla/jfinan/v58y2003i3p1009-1032.html"},
  yt: {title: "맑은 날엔 주가가 오른다? 날씨와 주식시장 #경제 #shorts",
       desc: "햇살이 회사의 이익을 바꾸지는 않는다. 그런데 사람의 기분은 바꾼다. 허슐라이퍼와 셤웨이는 1982년부터 1997년까지 26개 나라에서, 대표 증권거래소가 있는 도시의 아침 햇살과 그날 주식시장 수익률을 맞춰 봤다. 그 결과 아침이 맑을수록 그날 주가 수익률이 높았고, 이 관계는 통계적으로 뚜렷했다. 햇살을 고려하고 나면 비나 눈은 수익률과 관계가 없었다. 그렇다면 날씨만 보고 주식을 사고팔면 돈을 벌까? 저자들은 거래 비용이 아주 낮은 투자자에게만 날씨 전략이 쓸모 있다고 봤다. 저자 설명으로는 흐린 날과 맑은 날의 하루 수익률 차이가 약 0.09%p로, 작지만 무시할 수준은 아니다. (화면의 산점도와 하늘 그림은 개념 그림이다.)",
       tags: ["경제", "행동재무학", "주식", "날씨", "기분", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a";
const WW = 5400;                       // 0 거래소 하늘 | 1080 26개국 | 2160 산점도 | 3240 비·눈 | 4320 크기·비용
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function sunWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("skyS", [[0, "#1e5aa8"], [1, "#8cc4f0"]]); lg("skyC", [[0, "#3a4250"], [1, "#7a8494"]]); lg("street", [[0, "#6a6a72"], [.2, "#3a3a42"], [1, "#121216"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  w.skyS = S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("skyS")}, g);
  w.skyC = S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("skyC"), opacity: 0}, g);
  for (let x = 0; x < WW; x += 180) {const h = 260 + ((x * 7) % 300); S("rect", {x: x + 10, y: 1060 - h, width: 150, height: h, fill: "#2a3446", opacity: .5}, g)}
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("street")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .88}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  // 0: 거래소와 하늘
  w.bld = img(w.layer, "classical_building", 540, 1050, 420);
  ST(g, 540, 1110, "증권거래소", {"font-size": 40, "font-weight": 900, fill: "#fff", ...halo});
  w.sun = img(w.layer, "sun", 820, 400, 220); w.cl = img(w.layer, "cloud", 300, 380, 240); w.cl2 = img(w.layer, "cloud", 700, 330, 200);
  w.cl.style.opacity = 0; w.cl2.style.opacity = 0;
  w.skyT = ST(g, 540, 560, "", {"font-size": 46, "font-weight": 900, fill: "#fff", ...halo});
  // 1080: 26개국 거래소 도시
  const X = 1080; panel(X, "26개 나라 · 1982~1997년");
  const R = rng(60);
  w.dots = Array.from({length: 26}, (_, k) => {const x = X + 170 + R() * 740, y = 460 + R() * 380;
    const c = S("circle", {cx: x, cy: y, r: 0, fill: GOLD, stroke: "#10182a", "stroke-width": 3}, g); return c});
  w.m1 = ST(g, X + 540, 920, "", {"font-size": 38, "font-weight": 900, fill: "#fff", ...halo});
  w.m2 = ST(g, X + 540, 990, "", {"font-size": 38, "font-weight": 900, fill: TEAL, ...halo});
  // 2160: 산점도 (개념)
  const Z = 2160; panel(Z, "아침 햇살 vs 그날 수익률"); concept(Z);
  const x0 = Z + 190, x1 = Z + 920, y0 = 920, y1 = 460;
  S("line", {x1: x0, y1: y0, x2: x1, y2: y0, stroke: "#9fb0c8", "stroke-width": 4}, g); S("line", {x1: x0, y1: y0, x2: x0, y2: y1, stroke: "#9fb0c8", "stroke-width": 4}, g);
  ST(g, x0 + 40, y0 + 50, "흐림", {"font-size": 32, "font-weight": 800, fill: "#cfd8e6"}); ST(g, x1 - 40, y0 + 50, "맑음", {"font-size": 32, "font-weight": 800, fill: GOLD});
  ST(g, x0 + 60, y1 + 5, "수익률", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"});
  w.pts = Array.from({length: 40}, (_, k) => {const u = R(), v = .25 + .45 * u + (R() - .5) * .45;
    return S("circle", {cx: x0 + 30 + u * (x1 - x0 - 60), cy: y0 - 20 - clamp(v, .03, .97) * (y0 - y1 - 40), r: 11, fill: BLUE, opacity: 0}, g)});
  w.trend = S("line", {x1: x0 + 30, y1: y0 - 20 - .25 * 400, x2: x0 + 30, y2: y0 - 20 - .25 * 400, stroke: GOLD, "stroke-width": 10, "stroke-linecap": "round"}, g);
  w.tr = {ax: x0 + 30, ay: y0 - 20 - .25 * 400, bx: x1 - 30, by: y0 - 20 - .7 * 400};
  w.sT = ST(g, Z + 560, 425, "", {"font-size": 38, "font-weight": 900, fill: GOLD, ...halo});
  // 3240: 비와 눈
  const Y = 3240; panel(Y, "그럼 비나 눈은?");
  w.rain = img(w.layer, "cloud_with_rain", Y + 300, 700, 200); w.snow = img(w.layer, "snowflake", Y + 780, 700, 180);
  w.rain.style.opacity = 0; w.snow.style.opacity = 0;
  w.x1 = img(w.layer, "cross_mark", Y + 380, 760, 100); w.x2 = img(w.layer, "cross_mark", Y + 860, 760, 100); w.x1.style.opacity = 0; w.x2.style.opacity = 0;
  w.rT = ST(g, Y + 540, 870, "", {"font-size": 40, "font-weight": 900, fill: TEAL, ...halo});
  w.rT2 = ST(g, Y + 540, 950, "", {"font-size": 34, "font-weight": 900, fill: "#cfd8e6", ...halo});
  // 4320: 크기와 비용
  const Q = 4320; panel(Q, "날씨만 보고 사고팔면?");
  w.diff = ST(g, Q + 540, 520, "", {"font-size": 64, "font-weight": 900, fill: GOLD, ...halo});
  w.diffL = ST(g, Q + 540, 590, "", {"font-size": 32, "font-weight": 900, fill: "#cfd8e6", ...halo});
  w.rc = img(w.layer, "receipt", Q + 300, 940, 170); w.rc.style.opacity = 0;
  w.cn = img(w.layer, "coin", Q + 760, 930, 150); w.cn.style.opacity = 0;
  w.cost = ST(g, Q + 540, 1025, "", {"font-size": 36, "font-weight": 900, fill: CORAL, ...halo});
  w.costT = ST(g, Q + 540, 720, "", {"font-size": 40, "font-weight": 900, fill: "#fff", ...halo});
  // 앞쪽(흐린) 가로등: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 860) {S("rect", {x: x + 100, y: 1500, width: 22, height: 420, fill: "#2a2a30"}, fs); S("ellipse", {cx: x + 111, cy: 1490, rx: 50, ry: 26, fill: "#ffe6a0"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.sky = (lt, tC, tS) => {const c = clamp((lt - tC) / .6, 0, 1) * (1 - clamp((lt - tS) / .6, 0, 1));
    w.skyC.setAttribute("opacity", c); w.cl.style.opacity = c; w.cl2.style.opacity = c; w.sun.style.opacity = 1 - .8 * c;
    imgAt(w.cl, lerp(-100, 330, clamp((lt - tC) / .8, 0, 1)), 380, 1, 0); imgAt(w.cl2, lerp(1200, 700, clamp((lt - tC) / .8, 0, 1)), 330, 1, 0);
    imgAt(w.sun, 820, 400, 1, lt * 10); w.skyT.textContent = lt > tS ? "맑은 아침" : (lt > tC ? "흐린 아침" : "")};
  w.map = (lt, t0, t1, t2) => {w.dots.forEach((dd, k) => dd.setAttribute("r", 20 * ease((lt - t0 - k * .05) / .3)));
    w.m1.textContent = lt > t1 ? "대표 거래소 도시의 아침 햇살" : ""; w.m2.textContent = lt > t2 ? "그날 주식시장 수익률과 맞춰 보기" : ""};
  w.scatter = (lt, t0, tL, tT) => {w.pts.forEach((p, k) => p.setAttribute("opacity", .85 * P(lt, t0 + k * .03, .15)));
    const u = ease((lt - tL) / .9), t = w.tr; w.trend.setAttribute("x2", lerp(t.ax, t.bx, u)); w.trend.setAttribute("y2", lerp(t.ay, t.by, u));
    w.trend.setAttribute("opacity", lt > tL ? 1 : 0); w.sT.textContent = lt > tT ? "맑을수록 수익률 ↑ (뚜렷한 관계)" : ""};
  w.rs = (lt, t0, tX) => {w.rain.style.opacity = P(lt, t0, .3); w.snow.style.opacity = P(lt, t0 + .3, .3);
    w.x1.style.opacity = P(lt, tX, .3); w.x2.style.opacity = P(lt, tX + .2, .3);
    w.rT.textContent = lt > tX ? "햇살을 고려하면 → 관계없음" : ""; w.rT2.textContent = lt > tX + .4 ? "중요한 건 햇살" : ""};
  w.money = (lt, t0, tC, tK) => {w.diff.textContent = lt > t0 ? "약 " + lerp(0, .09, ease((lt - t0) / .8)).toFixed(2) + "%p" : "";
    w.diffL.textContent = lt > t0 ? "흐린 날 vs 맑은 날, 하루 차이 (저자 설명)" : "";
    w.rc.style.opacity = P(lt, tC, .3); w.cn.style.opacity = P(lt, tC + .3, .3);
    w.costT.textContent = lt > tC ? "거래 비용  vs  날씨 이득" : ""; w.cost.textContent = lt > tK ? "거래 비용이 아주 낮아야 쓸모 있다" : ""};
  w.sky(-99, 99, 99); w.map(-99, 99, 99, 99); w.scatter(-99, 99, 99, 99); w.rs(-99, 99, 99); w.money(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["**맑은 날**엔 주가가 오른다?", "맑은 날엔, 주가가 오른다면, 믿어지시나요?", "pop"],
  ["2003년 **Journal_of_Finance** 논문", "이천삼 년에 나온 논문입니다."],
  ["저자: 허슐라이퍼·셤웨이_교수", "이 논문은, 허슐라이퍼 교수와 셤웨이 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: sunWorld(el)};
    c.h = kin(hud, 120, "맑으면 **주가 ↑**?", 96);
    c.j = kin(hud, 120, "**2003** · J. Finance", 88);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.sky(lt, 99, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 질문의 핵심 */
scene({id: "idea", lines: [
  ["햇살이 **회사의 이익**을 바꾸지는 않는다", "햇살이, 회사의 이익을 바꾸지는 않습니다.", "whoosh@0.1"],
  ["하지만 사람의 **기분**은 바꾼다", "하지만, 사람의 기분은 바꾸죠."],
  ["흐린 아침과 **맑은 아침**, 주가도 다를까?", "그렇다면 흐린 아침과, 맑은 아침에, 주가도 다를까요?"]],
  build(el, hud) {
    const c = {w: sunWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.sky(lt, L[2] + .1, L[2] + 1.6);
    c.o.up(lt, {mood: lt > L[1] && lt < L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 3. 자료 */
scene({id: "data", lines: [
  ["**26개 나라**, 1982~1997년", "두 사람은, 스물여섯 나라에서, 천구백팔십이 년부터 구십칠 년까지의 자료를 모았습니다.", "whoosh@0.1"],
  ["대표 거래소 도시의 **아침 햇살**", "그리고 나라마다, 대표 증권거래소가 있는 도시의, 아침 햇살을 쟀죠."],
  ["그날 **주가 수익률**과 맞춰 봤다", "이것을, 그날의 주가 수익률과 맞춰 봤습니다."]],
  build(el, hud) {
    const c = {w: sunWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.sky(lt, 99, 99); w.pan(whip(lt, 0, 0, 1080, .9)); w.map(lt, .8, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "result", lines: [
  ["아침이 **맑을수록** 그날 수익률이 높았다", "그 결과, 아침이 맑을수록, 그날 주가 수익률이 높았습니다.", "whoosh@0.1"],
  ["통계적으로 **분명한** 관계", "통계적으로도, 아주 분명한 관계였죠.", "ding"],
  ["그럼 **비**나 **눈**은?", "그렇다면, 비나 눈은 어땠을까요?"],
  ["햇살을 고려하면 → **관계없음**", "햇살을 고려하고 나면, 비와 눈은, 수익률과 관계가 없었습니다.", "pop"]],
  build(el, hud) {
    const c = {w: sunWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.map(lt, -9, -9, -9); const x = lt < L[2] ? whip(lt, 0, 1080, 2160, .9) : whip(lt, L[2], 2160, 3240, .9);
    w.pan(x); w.scatter(lt, .8, 2.2, L[1]); w.rs(lt, L[2] + .7, L[3] + .2);
    c.o.up(lt, {mood: lt > L[0] + 2 && lt < L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 5. 크기와 비용 */
scene({id: "money", lines: [
  ["흐린 날과 맑은 날, 하루 차이 **약 0.09%p**", "저자 설명으로는, 흐린 날과 맑은 날의 하루 수익률 차이가, 약 영 점 영구 퍼센트포인트입니다.", "whoosh@0.1"],
  ["그럼 날씨만 보고 **사고팔면**?", "그럼, 날씨만 보고 주식을 사고팔면, 돈을 벌까요?"],
  ["사고팔 때마다 **거래 비용**이 든다", "주식을 사고팔 때마다, 거래 비용이 듭니다."],
  ["거래 비용이 **아주 낮아야** 쓸모 있다", "그래서 저자들은, 거래 비용이 아주 낮은 투자자에게만, 날씨 전략이 쓸모 있다고 봤습니다.", "coin"],
  ["작지만 분명한 **기분**의 흔적", "작지만, 기분이 주가에 남긴, 분명한 흔적인 셈이죠.", "ding"]],
  build(el, hud) {
    const c = {w: sunWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.rs(lt, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.money(lt, .8, L[2] + .1, L[3] + .3);
    c.o.up(lt, {mood: lt > L[4] ? "happy" : (lt > L[1] && lt < L[3] ? "skeptical" : "normal"), look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**맑은 날의_햇살**: 주식_수익률과 날씨〉", "논문 제목은, 맑은 날의 햇살, 주식 수익률과 날씨입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: sunWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.sky(lt, 99, 99);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
