/* 오늘의 경제 065 — 경찰이 늘면 범죄가 줄까 (v3: 부엉이 진행자·한 공간 카메라 이동·닭과 달걀·선거철 채용·도구 변수·결과·반론과 재반론)
   논문: Levitt, S. D. (1997) "Using Electoral Cycles in Police Hiring to Estimate the Effect of Police on Crime",
         American Economic Review 87(3): 270–290. (NBER w4991)
   확인(2026-12-22, 원문 PDF 는 네트워크 차단 — RePEc/EconPapers/SSRN 초록, AEA 페이지, 검색 스니펫):
   - 시장·주지사 선거 시기를 도구 변수로 사용. 경찰 증원이 선거가 있는 해에 몰림(초록)
   - 1970–1992년 미국 큰 도시 패널(SSRN 초록)
   - 경찰 증가가 강력 범죄를 크게 줄이고 재산 범죄에는 더 작은 영향(초록). 도구가 약해 추정이 부정확(초록)
   - 반론: McCrary (2002) AER 92(4): 1236–1243 — 프로그램의 가중치 오류 발견, 바르게 가중하면 원래 결론을 뒷받침하지 못함
   - 재반론: Levitt (2002) AER 92(4): 1244–1250 — 오류 인정, 소방관 수를 도구로 쓴 새 추정 등에서 경찰이 범죄를 크게 줄인다는 결과(더 정밀)
   탄력성 숫자는 원 추정이 정정됐으므로 쓰지 않음. 그래프는 모두 개념 그림. */
Object.assign(EP, {no: 65, style: "v2", title: "경찰이 늘면 범죄가 줄까", hook: "경찰이 늘면 범죄가 줄까?",
  bgm: {seed: 165, bpm: 92, mood: "tense"},
  paper: {journal: "American Economic Review", year: 1997, authors: "Steven D. Levitt",
          title: "Using Electoral Cycles in Police Hiring to Estimate the Effect of Police on Crime",
          ko: "선거 주기의 경찰 채용으로 경찰이 범죄에 주는 효과 추정하기", cite: "87(3): 270–290", url: "https://ideas.repec.org/a/aea/aecrev/v87y1997i3p270-90.html"},
  yt: {title: "경찰이 늘면 범죄가 줄까? 선거철 경찰 채용 실험 #경제 #shorts",
       desc: "경찰이 많은 도시는 범죄도 많다. 그렇다고 경찰이 범죄를 부르는 걸까? 범죄가 많아서 경찰을 늘렸을 수도 있다. 레빗은 범죄와 상관없이 경찰이 늘어나는 때를 찾았다. 시장·주지사 선거가 있는 해에 경찰 증원이 몰린다는 것이다. 1970~1992년 미국 큰 도시들에서 선거 때문에 늘어난 경찰만 골라 보니, 강력 범죄가 크게 줄었고 재산 범죄는 덜 줄었다. 다만 선거로 늘어난 경찰이 많지 않아 추정은 흐릿했다. 2002년 맥크레리는 프로그램의 가중치 오류를 찾아냈고, 바르게 고치면 원래 결론이 뚜렷하게 나오지 않았다. 레빗은 같은 호의 답변에서 오류를 인정하고, 선거 대신 소방관 수를 도구로 쓰는 등 새 방법으로 경찰이 범죄를 크게 줄인다는 결과를 다시 내놓았다. 좋은 아이디어(도구 변수)는 남았고, 숫자는 검증을 거친다. (그래프는 개념 그림이다.)",
       tags: ["경제", "계량경제학", "도구변수", "범죄", "레빗", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 5400;                       // 0 닭과 달걀 | 1080 선거철 | 2160 도구 변수 | 3240 결과 | 4320 반론·재반론
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#0e1424"], [1, "#1c2640"]]); lg("floor", [[0, "#2a2e3a"], [.2, "#1a1c24"], [1, "#08090c"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  // 밤 도시 실루엣
  for (let x = 0; x < WW; x += 70) {const h = 120 + (x * 37 % 200); S("rect", {x, y: 1060 - h - 600, width: 60, height: h, fill: "#1a2236", opacity: .7}, g);
    for (let k = 0; k < 3; k++) S("rect", {x: x + 12 + k * 14, y: 1060 - h - 580 + (x % 3) * 20, width: 8, height: 10, fill: GOLD, opacity: .25}, g)}
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .94}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const arrow = (x1, y1, x2, y2, c, wd) => {const gg = S("g", {opacity: 0}, g); const a = Math.atan2(y2 - y1, x2 - x1), L = 26;
    S("line", {x1, y1, x2: x2 - Math.cos(a) * 10, y2: y2 - Math.sin(a) * 10, stroke: c, "stroke-width": wd || 8, "stroke-linecap": "round"}, gg);
    S("path", {d: `M${x2} ${y2} L${x2 - L * Math.cos(a - .45)} ${y2 - L * Math.sin(a - .45)} L${x2 - L * Math.cos(a + .45)} ${y2 - L * Math.sin(a + .45)} Z`, fill: c}, gg); return gg};
  // 0: 닭과 달걀 — 도시 비교 산점도
  panel(0, "도시끼리 비교하면"); concept(0);
  const sx0 = 200, sx1 = 900, sy0 = 900, sy1 = 470;
  S("line", {x1: sx0, y1: sy0, x2: sx1, y2: sy0, stroke: "#9fb0c8", "stroke-width": 4}, g); S("line", {x1: sx0, y1: sy0, x2: sx0, y2: sy1, stroke: "#9fb0c8", "stroke-width": 4}, g);
  ST(g, (sx0 + sx1) / 2, sy0 + 50, "경찰 수 →", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"});
  const yl = ST(g, sx0 - 40, (sy0 + sy1) / 2, "범죄 →", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"}); yl.setAttribute("transform", `rotate(-90 ${sx0 - 40} ${(sy0 + sy1) / 2})`);
  w.dots = Array.from({length: 14}, (_, i) => {const r = rng(65 + i), t = (i + .5) / 14; const cx = sx0 + 40 + t * (sx1 - sx0 - 80), cy = sy0 - 40 - t * (sy0 - sy1 - 100) + (r() - .5) * 110;
    return S("circle", {cx, cy, r: 14, fill: CORAL, opacity: 0}, g)});
  w.sc = ST(g, 540, 1005, "", {"font-size": 32, "font-weight": 900, fill: GOLD, ...halo});
  w.cop = img(w.layer, "police_car_light", 330, 640, 110); w.cop.style.opacity = 0;
  w.crime = img(w.layer, "collision", 750, 640, 110); w.crime.style.opacity = 0;
  w.loopA = arrow(400, 560, 690, 560, GOLD); w.loopB = arrow(690, 660, 400, 660, CORAL);
  w.loopT = ST(g, 545, 740, "", {"font-size": 32, "font-weight": 900, fill: "#fff", ...halo});
  // 1080: 선거철 경찰 채용
  const X = 1080; panel(X, "선거가 있는 해에 경찰 증원이 몰렸다"); concept(X);
  w.yrs = Array.from({length: 8}, (_, i) => {const x = X + 170 + i * 105, el = i % 4 === 3;
    const bar = S("rect", {x: x - 35, y: 900, width: 70, height: 0, rx: 8, fill: el ? GOLD : GRAY}, g);
    const lab = ST(g, x, 950, `${i + 1}년`, {"font-size": 26, "font-weight": 800, fill: "#cfd8e6", opacity: 0});
    const bal = el ? img(w.layer, "ballot", x, 0, 80) : null; if (bal) bal.style.opacity = 0; return {x, el, bar, lab, bal, h: el ? 300 : 110 + (i * 23) % 50}});
  w.elT = ST(g, X + 540, 470, "", {"font-size": 34, "font-weight": 900, fill: GOLD, ...halo});
  w.elS = ST(g, X + 540, 1005, "1970~1992년 · 미국 큰 도시들", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6", opacity: 0, ...halo});
  // 2160: 도구 변수
  const Z = 2160; panel(Z, "도구 변수(Instrumental Variable)");
  const box = (x, y, t, c) => {const gg = S("g", {opacity: 0}, g); S("rect", {x: x - 120, y: y - 55, width: 240, height: 110, rx: 20, fill: "#24324a", stroke: c, "stroke-width": 5}, gg);
    ST(gg, x, y + 14, t, {"font-size": 42, "font-weight": 900, fill: c}); return gg};
  w.bE = box(Z + 220, 560, "선거", GOLD); w.bP = box(Z + 540, 560, "경찰", BLUE); w.bC = box(Z + 860, 560, "범죄", CORAL);
  w.aEP = arrow(Z + 345, 560, Z + 415, 560, GOLD); w.aPC = arrow(Z + 665, 560, Z + 735, 560, BLUE);
  w.noEC = S("g", {opacity: 0}, g); S("path", {d: `M${Z + 220} 625 Q${Z + 540} 800 ${Z + 860} 625`, stroke: GRAY, "stroke-width": 6, fill: "none", "stroke-dasharray": "14 10"}, w.noEC);
  ST(w.noEC, Z + 540, 745, "✕", {"font-size": 70, "font-weight": 900, fill: RED});
  w.iv1 = ST(g, Z + 540, 850, "", {"font-size": 32, "font-weight": 900, fill: "#cfd8e6", ...halo});
  w.iv2 = ST(g, Z + 540, 930, "", {"font-size": 34, "font-weight": 900, fill: GOLD, ...halo});
  // 3240: 결과
  const Q = 3240; panel(Q, "선거로 늘어난 경찰 → 범죄는?"); concept(Q);
  const by0 = 560;
  S("line", {x1: Q + 160, y1: by0, x2: Q + 920, y2: by0, stroke: "#9fb0c8", "stroke-width": 4}, g);
  ST(g, Q + 140, by0 - 14, "0", {"font-size": 28, "font-weight": 800, fill: "#cfd8e6", "text-anchor": "end"});
  w.res = [[Q + 380, "강력 범죄", 300, RED, "크게 ↓"], [Q + 700, "재산 범죄", 110, CORAL, "덜 ↓"]].map(([x, t, h, c, s]) => {
    const bar = S("rect", {x: x - 80, y: by0, width: 160, height: 0, rx: 12, fill: c}, g);
    const lab = ST(g, x, by0 - 20, t, {"font-size": 32, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    const val = ST(g, x, 0, s, {"font-size": 38, "font-weight": 900, fill: c, opacity: 0, ...halo});
    const err = S("line", {x1: x, y1: by0 + h - 90, x2: x, y2: by0 + h + 90, stroke: "#fff", "stroke-width": 5, opacity: 0}, g);
    return {x, h, bar, lab, val, err}});
  w.cav = ST(g, Q + 540, 1005, "", {"font-size": 30, "font-weight": 900, fill: "#cfd8e6", ...halo});
  // 4320: 반론과 재반론
  const R = 4320; panel(R, "2002년, 같은 학술지에서");
  w.c1 = img(w.layer, "page", R + 230, 600, 150); w.c1.style.opacity = 0;
  w.c1t = ST(g, R + 230, 650, "맥크레리의 반론", {"font-size": 32, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  w.c1a = ST(g, R + 230, 720, "프로그램 가중치 오류", {"font-size": 30, "font-weight": 800, fill: "#fff", opacity: 0, ...halo});
  w.c1b = ST(g, R + 230, 770, "고치면: 결론이 흐려짐", {"font-size": 30, "font-weight": 800, fill: "#fff", opacity: 0, ...halo});
  w.warn = img(w.layer, "warning", R + 330, 520, 80); w.warn.style.opacity = 0;
  w.c2 = img(w.layer, "firefighter", R + 790, 600, 150); w.c2.style.opacity = 0;
  w.c2t = ST(g, R + 790, 650, "레빗의 답변", {"font-size": 32, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.c2a = ST(g, R + 790, 720, "도구: 소방관 ↑ → 경찰 ↑", {"font-size": 30, "font-weight": 800, fill: "#fff", opacity: 0, ...halo});
  w.c2b = ST(g, R + 790, 770, "결과: 경찰 ↑ → 범죄 ↓", {"font-size": 30, "font-weight": 800, fill: "#fff", opacity: 0, ...halo});
  S("line", {x1: R + 540, y1: 430, x2: R + 540, y2: 880, stroke: "#4a5a74", "stroke-width": 3, "stroke-dasharray": "6 8"}, g);
  w.less = ST(g, R + 540, 960, "", {"font-size": 34, "font-weight": 900, fill: GOLD, ...halo});
  // 앞쪽(흐린) 가로등: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 880) {S("rect", {x: x + 200, y: 1300, width: 24, height: 420, fill: "#2a3040"}, fs); S("circle", {cx: x + 212, cy: 1290, r: 40, fill: GOLD, opacity: .5}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.chick = (lt, t0, tS, tL, tT) => {const sc = lt < tL; w.dots.forEach((dd, i) => dd.setAttribute("opacity", sc ? P(lt, t0 + i * .05, .3) : 1 - P(lt, tL, .3)));
    w.sc.textContent = lt > tS && sc ? "경찰 많은 도시 = 범죄도 많은 도시" : "";
    w.cop.style.opacity = P(lt, tL, .3); w.crime.style.opacity = P(lt, tL, .3);
    w.loopA.setAttribute("opacity", P(lt, tL + .3, .3)); w.loopB.setAttribute("opacity", P(lt, tT, .3));
    w.loopT.textContent = lt > tT ? "범죄가 많아서 경찰을 늘렸을 수도" : lt > tL + .3 ? "경찰이 범죄를 줄이나?" : ""};
  w.elec = (lt, t0, tH, tS) => {w.yrs.forEach((y, i) => {const h = y.h * ease((lt - (y.el ? tH : t0) - i * .05) / .7); y.bar.setAttribute("y", 900 - h); y.bar.setAttribute("height", h);
      y.lab.setAttribute("opacity", P(lt, t0, .3)); if (y.bal) {y.bal.style.opacity = P(lt, tH + .4, .3); imgAt(y.bal, y.x, 900 - y.h - 10, 1, 0)}});
    w.elT.textContent = lt > tH + .3 ? "시장·주지사 선거가 있는 해" : ""; w.elS.setAttribute("opacity", P(lt, tS, .3))};
  w.ivS = (lt, t0, tX, t1, t2) => {[w.bE, w.bP, w.bC].forEach((b, i) => b.setAttribute("opacity", P(lt, t0 + i * .3, .3)));
    w.aEP.setAttribute("opacity", P(lt, t0 + .4, .3)); w.aPC.setAttribute("opacity", P(lt, t0 + .9, .3)); w.noEC.setAttribute("opacity", P(lt, tX, .3));
    w.iv1.textContent = lt > tX + .2 ? "선거 자체는 범죄와 직접 상관없다고 가정" : ""; w.iv1.setAttribute("opacity", lt > t1 ? .4 : 1);
    w.iv2.textContent = lt > t1 ? "선거 때문에 늘어난 경찰만 → 범죄 변화를 본다" : ""; w.iv2.setAttribute("opacity", lt > t2 ? 1 : 1)};
  w.resS = (lt, t0, t1, tC) => {w.res.forEach((b, i) => {const tb = i ? t1 : t0; const h = b.h * ease((lt - tb) / .8); b.bar.setAttribute("height", h);
      b.lab.setAttribute("opacity", P(lt, tb, .3)); b.val.setAttribute("x", b.x + 150); b.val.setAttribute("y", by0 + h * .5 + 14); b.val.setAttribute("opacity", P(lt, tb + .6, .3)); b.err.setAttribute("opacity", P(lt, tC, .3))});
    w.cav.textContent = lt > tC ? "다만 선거로 늘어난 경찰이 적어, 추정이 흐릿했다" : ""};
  w.rebut = (lt, t0, t1, t2, tL, t3, t4) => {if (t3 == null) {t3 = t2 + .5; t4 = t2 + 1.2}w.c1.style.opacity = P(lt, t0, .3); w.c1t.setAttribute("opacity", P(lt, t0, .3)); w.warn.style.opacity = P(lt, t0 + .4, .3);
    w.c1a.setAttribute("opacity", P(lt, t0 + .5, .3)); w.c1b.setAttribute("opacity", P(lt, t1, .3));
    w.c2.style.opacity = P(lt, t2, .3); w.c2t.setAttribute("opacity", P(lt, t2, .3)); w.c2a.setAttribute("opacity", P(lt, t3, .3)); w.c2b.setAttribute("opacity", P(lt, t4, .3));
    w.less.textContent = lt > tL ? "아이디어는 남고, 숫자는 검증을 거친다" : ""};
  w.chick(-99, 99, 99, 99, 99); w.elec(-99, 99, 99, 99); w.ivS(-99, 99, 99, 99, 99); w.resS(-99, 99, 99, 99); w.rebut(-99, 99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["경찰이 늘면 **범죄가 줄까**?", "경찰이 늘면, 범죄가 줄어들까요?", "pop"],
  ["1997년 **AER** 논문", "천구백구십칠 년, 아메리칸 이코노믹 리뷰에 실린 논문입니다."],
  ["저자: 스티븐_레빗_교수", "이 논문은, 스티븐 레빗 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "경찰 ↑ = **범죄 ↓**?", 96);
    c.j = kin(hud, 120, "**1997** · AER", 84);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.chick(lt, -9, 99, .3, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 닭과 달걀 */
scene({id: "chicken", lines: [
  ["도시끼리 비교하면: **경찰 많은 곳에 범죄도 많다**", "그런데 도시끼리 비교하면, 경찰이 많은 도시에 범죄도 많습니다.", "whoosh@0.1"],
  ["경찰이 범죄를 부른다? **아니다**", "그렇다고 경찰이 범죄를 부르는 걸까요? 아닙니다."],
  ["범죄가 많아서 **경찰을 늘렸을** 수도", "범죄가 많으니까, 경찰을 늘렸을 수도 있죠.", "pop"],
  ["원인과 결과가 **얽혀** 있다", "원인과 결과가, 서로 얽혀 있는 겁니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 8))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.chick(lt, .5, 1.6, L[1] + .3, L[2] + .2);
    c.o.up(lt, {mood: lt > L[1] && lt < L[2] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 선거철 */
scene({id: "election", lines: [
  ["레빗의 아이디어: 범죄와 **상관없이** 경찰이 느는 때", "레빗 교수는, 범죄와 상관없이 경찰이 늘어나는 때를 찾았습니다.", "whoosh@0.1"],
  ["바로 **선거철**: 시장·주지사_선거가 있는 해", "바로 선거철입니다. 시장이나 주지사 선거가 있는 해에, 경찰 증원이 몰렸죠.", "pop"],
  ["1970~1992년 미국 **큰_도시들**의 자료", "천구백칠십 년부터 천구백구십이 년까지, 미국 큰 도시들의 자료를 봤습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.chick(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.elec(lt, .9, L[1] + .3, L[2] + .2);
    c.o.up(lt, {mood: lt > L[1] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 4. 도구 변수 */
scene({id: "iv", lines: [
  ["선거 → 경찰 → 범죄", "선거는 경찰을 늘리고, 경찰은 범죄에 영향을 줍니다.", "whoosh@0.1"],
  ["선거 자체는 범죄와 **직접 상관없다**고 가정", "선거 자체는, 범죄와 직접 상관이 없다고 보는 거죠."],
  ["선거 때문에 늘어난 경찰만 골라 **범죄 변화**를 본다", "그래서 선거 때문에 늘어난 경찰만 골라, 범죄가 어떻게 변했는지 봅니다.", "pop"],
  ["이 방법이 **도구_변수**(Instrumental Variable)", "이런 방법을, 도구 변수라고 부릅니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.elec(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.ivS(lt, .8, L[1] + .2, L[2] + .2, L[3]);
    c.o.up(lt, {mood: lt > L[3] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 5. 결과 */
scene({id: "result", lines: [
  ["결과: **강력_범죄**가 크게 줄었다", "결과를 보면, 경찰이 늘자, 강력 범죄가 크게 줄었고,", "whoosh@0.1"],
  ["**재산_범죄**는 덜 줄었다", "재산 범죄는, 그보다 덜 줄었습니다.", "pop"],
  ["다만 추정은 **흐릿**: 선거로 늘어난 경찰이 적었다", "다만, 선거로 늘어난 경찰이 많지 않아서, 추정이 흐릿하다고, 레빗 교수도 밝혔죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.ivS(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.resS(lt, 1.2, L[1] + .2, L[2] + .3);
    c.o.up(lt, {mood: lt > L[2] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 6. 반론과 재반론 */
scene({id: "rebut", lines: [
  ["2002년, **맥크레리**가 프로그램 오류를 찾았다", "그런데 이천이 년, 맥크레리라는 경제학자가, 레빗 교수의 계산 프로그램에서 가중치 오류를 찾아냈습니다.", "whoosh@0.1"],
  ["바르게 고치면 결론이 **뚜렷하지 않았다**", "바르게 고치면, 원래 결론이 뚜렷하게 나오지 않았죠.", "pop"],
  ["레빗: 오류를 **인정**하고 다시 분석", "레빗 교수는, 같은 학술지의 답변 글에서, 오류를 인정하고, 다시 분석했습니다."],
  ["이번엔 선거 대신 **소방관 수**를 도구로", "이번에는 선거 대신, 소방관의 숫자를 도구로 썼습니다.", "pop"],
  ["소방관 수: 경찰과 **함께 움직이고**, 범죄와는 무관", "소방관 수는 경찰 수와 함께 움직이지만, 범죄에는 직접 영향을 주지 않는다고 본 거죠."],
  ["결과: 경찰이 범죄를 **크게 줄인다**", "그렇게 다시 계산해 보니, 경찰이 범죄를 크게 줄인다는 결과가 나왔습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.resS(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.rebut(lt, .9, L[1] + .2, L[2] + .2, 99, L[3] + .3, L[5] + .2);
    c.o.up(lt, {mood: lt > L[5] ? "happy" : lt > L[1] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 7. 교훈·마무리 */
scene({id: "outro", tail: .7, lines: [
  ["좋은 아이디어는 남고, **숫자는 검증**을 거친다", "좋은 아이디어는 남고, 숫자는 검증을 거친다는 걸 보여 준 논문입니다.", "ding"],
  ["〈선거_주기_경찰_채용으로_본 **경찰의_범죄_효과**〉", "논문 제목은, 선거 주기의 경찰 채용으로, 경찰이 범죄에 주는 효과 추정하기입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(4320); w.rebut(lt, -9, -9, -9, .3);
    c.dim.style.opacity = P(lt, L[1] - .3, .5); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
