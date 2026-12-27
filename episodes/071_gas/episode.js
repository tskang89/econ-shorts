/* 오늘의 경제 071 — 기름값이 오르면 왜 기름 종류부터 바꿀까 (v3: 부엉이 진행자·한 공간 카메라 이동·주유소·같은 돈·결과·기름값 통장)
   논문: Hastings, J. S. & Shapiro, J. M. (2013) "Fungibility and Consumer Choice: Evidence from Commodity Price Shocks", Quarterly Journal of Economics 128(4): 1449–1498.
   확인(2026-12-28, 원문은 네트워크 차단 — RePEc 초록, NBER w18248 초록 스니펫, Chicago Booth Review 2013 요약):
   - 휘발유 값이 오르면 소득 효과로 설명할 수 있는 것보다 더 많이 낮은 옥탄가(보통) 휘발유로 바꿈 → '기름 돈'이 다른 소득과 같은 돈이라는 가설 기각(초록)
   - 61,494 가구의 거래 기록(NBER 초록)
   - 휘발유 값 1달러 인상 ≈ 보통 가정 소득 약 1,200달러 감소; 보통 휘발유를 고를 확률 1.4%p 증가(NBER 초록)
   - 2008년 상반기 미국 보통 휘발유 평균 값 갤런당 2.98 → 4.10달러(NBER 초록)
   - 2008년 가을 불황으로 소득이 크게 줄었는데도 고급 휘발유를 더 삼(Booth Review)
   - 단순한 '항목별 예산' 모형이 자료를 잘 설명(초록)
   소득 감소 쪽 막대 크기는 개념 그림(배수는 확인 못 해 쓰지 않음). */
Object.assign(EP, {no: 71, style: "v2", title: "기름값 통장", hook: "기름값이 오르면 왜 기름 종류부터 바꿀까?",
  bgm: {seed: 171, bpm: 100, mood: "bright"},
  paper: {journal: "Quarterly Journal of Economics", year: 2013, authors: "Justine Hastings · Jesse Shapiro",
          title: "Fungibility and Consumer Choice: Evidence from Commodity Price Shocks",
          ko: "돈의 대체 가능성과 소비자 선택", cite: "128(4): 1449–1498", url: "https://ideas.repec.org/a/oup/qjecon/v128y2013i4p1449-1498.html"},
  yt: {title: "기름값이 오르면 왜 기름 종류부터 바꿀까? 머릿속 '기름값 통장' #경제 #shorts",
       desc: "경제학 교과서는 돈은 어디서 생기든 다 같은 돈이라고 본다. 휘발유 값이 1달러 오르면 보통 가정에는 소득이 약 1,200달러 줄어든 것과 같다. 그렇다면 다른 이유로 소득이 그만큼 줄었을 때와 똑같이 반응해야 한다. 헤이스팅스와 샤피로는 61,494 가구의 주유 기록을 살폈다. 기름값이 1달러 오르자 보통 휘발유를 고르는 비율이 1.4%포인트 늘었는데, 이는 소득 감소만으로 설명할 수 있는 것보다 훨씬 큰 반응이었다. 2008년 가을 불황으로 소득이 줄었을 때는 오히려 고급 휘발유를 더 샀다. 사람들은 머릿속에 '기름값 통장'을 따로 두고 그 안에서 맞추는 듯하다. (소득 감소 막대는 개념 그림이다.)",
       tags: ["경제", "행동경제학", "심리적회계", "휘발유", "소비자선택", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 5400;                       // 0 주유소 | 1080 값 오름 | 2160 같은 돈 | 3240 결과 | 4320 기름값 통장
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("sky", [[0, "#1a1030"], [.55, "#5a2e4a"], [1, "#d8784a"]]); lg("floor", [[0, "#3a3a40"], [.2, "#24242a"], [1, "#0a0a0e"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  const r = rng(71);
  for (let x = 0; x < WW; x += 260) {const h = 120 + r() * 160; S("rect", {x, y: 1060 - h, width: 200, height: h, fill: "#2a1a30", opacity: .65}, g)}   // 먼 건물
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  for (let x = 0; x < WW; x += 200) S("rect", {x, y: 1200, width: 110, height: 12, fill: "#f2c14e", opacity: .35}, g);   // 도로 선
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 36, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const ic = (nm, x, y, sz) => {const e = img(w.layer, nm, x, y, sz); e.style.opacity = 0; return e};
  // 0: 주유소 (훅)
  S("rect", {x: 200, y: 520, width: 680, height: 40, rx: 10, fill: "#e85d5d"}, g); S("rect", {x: 240, y: 560, width: 24, height: 500, fill: "#8a8a92"}, g); S("rect", {x: 816, y: 560, width: 24, height: 500, fill: "#8a8a92"}, g);
  w.pump = ic("fuel", 420, 900, 260); w.car = ic("automobile", 760, 950, 260);
  // 1080: 두 종류 + 값 오름
  const X = 1080; panel(X, "휘발유: 보통 · 고급");
  w.gr = [["보통", GREEN, X + 330], ["고급", GOLD, X + 750]].map(([t, c, x]) => {const gg = S("g", {opacity: 0}, g);
    S("rect", {x: x - 130, y: 440, width: 260, height: 220, rx: 20, fill: c, opacity: .9}, gg);
    ST(gg, x, 575, t, {"font-size": 64, "font-weight": 900, fill: "#10182a"}); return gg});
  w.yr = lab(X + 540, 740, "2008년 상반기, 보통 휘발유 1갤런", "#fff", 38);
  w.price = ST(g, X + 540, 880, "", {"font-size": 110, "font-weight": 900, fill: CORAL, ...halo});
  w.up = ic("chart_increasing", X + 880, 850, 110);
  // 2160: 같은 돈
  const Z = 2160; panel(Z, "교과서: 돈은 다 같은 돈");
  w.lhs = ic("fuel", Z + 280, 600, 150); w.lhsT = lab(Z + 280, 730, "기름값 +1달러", CORAL, 42);
  w.eq = lab(Z + 540, 640, "=", "#fff", 110);
  w.rhs = ic("money_wings", Z + 800, 600, 150); w.rhsT = lab(Z + 800, 730, "소득 약 −1,200달러", CORAL, 42);
  w.same = lab(Z + 540, 900, "→ 소득이 줄 때와 똑같이 반응해야", GOLD, 40);
  // 3240: 결과
  const Q = 3240; panel(Q, "61,494 가구의 주유 기록"); concept(Q);
  w.card = ic("credit_card", Q + 540, 470, 90);
  const bx = Q + 220, sc = 260;
  w.bars = [["기름값 1달러 오를 때", 1.4, GREEN, 640, "+1.4%p"], ["같은 만큼 소득이 줄 때", .25, GRAY, 830, "훨씬 작음"]].map(([t, v, c, y, vt]) => ({
    t: ST(g, bx, y - 26, t, {"font-size": 36, "font-weight": 800, fill: "#fff", "text-anchor": "start", opacity: 0}),
    bar: S("rect", {x: bx, y: y, width: 0, height: 76, rx: 12, fill: c}, g), v, val: ST(g, 0, y + 54, vt, {"font-size": 44, "font-weight": 900, fill: c, "text-anchor": "start", opacity: 0, ...halo})}));
  w.reg = lab(Q + 540, 548, "보통 휘발유를 고르는 비율", "#fff", 36);
  w.prem = lab(Q + 540, 990, "2008년 가을 경기 침체: 고급 휘발유를 더", GOLD, 38);
  // 4320: 기름값 통장
  const R = 4320; panel(R, "머릿속 통장이 따로");
  w.jars = [["기름값 통장", CORAL, R + 320, "fuel"], ["생활비 통장", BLUE, R + 760, "shopping_cart"]].map(([t, c, x, nm]) => {const gg = S("g", {opacity: 0}, g);
    S("rect", {x: x - 160, y: 470, width: 320, height: 360, rx: 40, fill: "none", stroke: c, "stroke-width": 10}, gg);
    S("rect", {x: x - 120, y: 430, width: 240, height: 50, rx: 14, fill: c}, gg);
    ST(gg, x, 900, t, {"font-size": 42, "font-weight": 900, fill: c, ...halo}); return {gg, e: ic(nm, x, 650, 140)}});
  w.wall = S("rect", {x: R + 530, y: 450, width: 20, height: 400, rx: 8, fill: "#fff", opacity: 0}, g);
  w.cat = lab(R + 540, 1000, "= 심리적 회계", GOLD, 44);
  // 앞쪽(흐린) 가드레일: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 260) S("rect", {x, y: 1620, width: 30, height: 160, rx: 6, fill: "#c8ccd4", opacity: .5}, fs);
  S("rect", {x: 0, y: 1640, width: WW * 1.3, height: 40, rx: 10, fill: "#c8ccd4", opacity: .5}, fs);
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {w.pump.style.opacity = P(lt, t0, .3); w.car.style.opacity = P(lt, t0 + .3, .3);
    imgAt(w.car, 760 + 200 * (1 - ease((lt - t0 - .3) / .8)), 950, 1, 0)};
  w.grS = (lt, t0, tY) => {w.gr.forEach((gg, i) => gg.setAttribute("opacity", P(lt, t0 + i * .4, .3)));
    w.yr.setAttribute("opacity", P(lt, tY, .3)); const k = clamp((lt - tY - .4) / 1.4);
    w.price.textContent = lt > tY + .2 ? `$${lerp(2.98, 4.10, ease(k)).toFixed(2)}` : ""; w.up.style.opacity = P(lt, tY + 1.6, .3)};
  w.eqS = (lt, t0, tR, tS) => {w.lhs.style.opacity = P(lt, t0, .3); w.lhsT.setAttribute("opacity", P(lt, t0 + .2, .3));
    w.eq.setAttribute("opacity", P(lt, tR, .3)); w.rhs.style.opacity = P(lt, tR + .2, .3); w.rhsT.setAttribute("opacity", P(lt, tR + .4, .3));
    w.same.setAttribute("opacity", P(lt, tS, .3))};
  w.barS = (lt, t0, ta, tb, tp) => {w.card.style.opacity = P(lt, t0, .3); w.prem.setAttribute("opacity", P(lt, tp === undefined ? 99 : tp, .3)); w.reg.setAttribute("opacity", P(lt, ta, .3));
    w.bars.forEach((b, i) => {const a = i ? tb : ta, wd = b.v * sc * ease((lt - a) / .9);
      b.t.setAttribute("opacity", P(lt, a, .3)); b.bar.setAttribute("width", wd); b.val.setAttribute("x", bx + wd + 20); b.val.setAttribute("opacity", P(lt, a + .7, .3))})};
  w.jarS = (lt, t0, tW, tC) => {w.jars.forEach((j, i) => {const o = P(lt, t0 + i * .4, .3); j.gg.setAttribute("opacity", o); j.e.style.opacity = o});
    w.wall.setAttribute("opacity", P(lt, tW, .3)); w.cat.setAttribute("opacity", P(lt, tC, .3))};
  w.hookS(-99, 99); w.grS(-99, 99, 99); w.eqS(-99, 99, 99, 99); w.barS(-99, 99, 99, 99); w.jarS(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["기름값이 오르면, 왜 **기름_종류부터** 바꿀까?", "기름값이 오르면, 왜 사람들은 기름 종류부터 바꿀까요?", "pop"],
  ["2013년 **QJE** 논문", "이천십삼 년, 경제학 학술지인, 쿼털리 저널 오브 이코노믹스에 실렸습니다."],
  ["저자: 헤이스팅스 · 샤피로", "저자는, 경제학자 저스틴 헤이스팅스와, 제시 샤피로입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "기름값 ↑ → **종류부터**?", 96);
    c.j = kin(hud, 120, "**2013** · QJE", 84);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.hookS(lt, .2);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 배경 */
scene({id: "price", lines: [
  ["미국 휘발유: **보통**과 **고급**", "미국 주유소에는, 보통 휘발유와, 더 비싼 고급 휘발유가 있습니다.", "whoosh@0.1"],
  ["2008년 상반기: **2.98달러 → 4.10달러**", "이천팔 년 상반기, 보통 휘발유 한 갤런 값은, 이 달러 구십팔 센트에서, 사 달러 십 센트로 뛰었죠.", "coin"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.grS(lt, .9, L[1] + .2);
    c.o.up(lt, {mood: lt > L[1] + 1.5 ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 3. 교과서 */
scene({id: "theory", lines: [
  ["교과서: 돈은 **다_같은_돈**", "경제학 교과서는, 돈은 어디서 생기든, 다 같은 돈이라고 봅니다.", "whoosh@0.1"],
  ["기름값 +1달러 = 소득 약 **−1,200달러**", "기름값이 일 달러 오르면, 보통 가정에는, 소득이 약 천 이백 달러가 줄어든 것과 같습니다."],
  ["그러면 **소득이_줄_때**와 똑같이 반응해야", "그러면, 다른 이유로 소득이 그만큼 줄었을 때와, 똑같이 반응해야 하죠.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.grS(lt, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.eqS(lt, L[1] - .1, L[1] + 1.6, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "result", lines: [
  ["**61,494 가구**의 주유 기록", "연구팀은, 육만 천여 가구의, 주유 기록을 살폈습니다.", "whoosh@0.1"],
  ["기름값 1달러 ↑ → 보통 휘발유 **+1.4%p**", "기름값이 일 달러 오르자, 보통 휘발유를 고르는 비율이, 일 점 사 퍼센트포인트 늘었습니다.", "ding"],
  ["소득 감소로 설명되는 것보다 **훨씬_크다**", "소득이 줄어든 것만으로 설명할 수 있는 것보다, 훨씬 큰 반응이었죠."],
  ["2008년 가을 경기 침체엔 오히려 **고급**을 더", "거꾸로, 이천팔 년 가을, 경기가 나빠져 소득이 줄었을 때는, 오히려 고급 휘발유를 더 샀습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.eqS(lt, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.barS(lt, .9, L[1] + .2, L[2] + .2, L[3] + .2);
    c.o.up(lt, {mood: lt > L[3] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 해석 */
scene({id: "why", lines: [
  ["머릿속에 **기름값_통장**이 따로", "사람들은, 머릿속에 기름값 통장을 따로 두는 듯합니다.", "whoosh@0.1"],
  ["기름값이 오르면 **그_통장_안에서** 맞춘다", "기름값이 오르면, 그 통장 안에서 맞추려고, 싼 기름으로 바꾸는 거죠."],
  ["이름하여 **심리적_회계**", "이런 걸, 심리적 회계라고 부릅니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.barS(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.jarS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["돈에도 **꼬리표**가 붙는다", "돈은 다 같은 돈이 아니라, 꼬리표가 붙는다는 걸 보여 준 논문입니다.", "ding"],
  ["〈돈의_대체_가능성과 **소비자_선택**〉", "논문 제목은, 돈의 대체 가능성과, 소비자 선택입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "돈에도 **꼬리표**", 100);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(4320); w.jarS(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
