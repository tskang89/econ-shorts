/* 오늘의 경제 074 — 모기장은 공짜로 줘야 할까, 돈을 받아야 할까 (v3: 부엉이 진행자·한 공간 카메라 이동·모기·진료소·가격·수요·사용·결론)
   논문: Cohen, J. & Dupas, P. (2010) "Free Distribution or Cost-Sharing? Evidence from a Randomized Malaria Prevention Experiment",
         Quarterly Journal of Economics 125(1): 1–45.
   확인(2026-12-31, NBER w14406 초록·J-PAL 요약·Brookings 요약 검색 스니펫):
   - 케냐 산전 진료소 20곳: 4곳은 비교군, 나머지 16곳에 무작위로 네 가지 가격(공짜~40실링, 약 0.60달러)으로 살충 처리 모기장을 임신부에게 판매
   - 가격이 0에서 0.60달러로 오르자 구매가 60%포인트 떨어짐(0.60달러도 90% 보조금, 당시 임신부 판매가보다 0.15달러 낮음)
   - 돈을 낸 사람이 공짜로 받은 사람보다 더 잘 쓰지 않음(사용률 차이 없음)
   - 돈을 받는다고 더 필요한 사람(빈혈 등 더 아픈 사람)이 골라지지도 않음
   - 공짜 배포가 비용 분담보다 훨씬 많은 생명을 구할 수 있고, 생명 하나당 비용도 더 낮을 가능성(초록 결론)
   중간 가격 값은 확인하지 못해 쓰지 않음. 수요 막대 길이는 개념 그림(차이 60%p만 확인). */
Object.assign(EP, {no: 74, style: "v2", title: "모기장, 공짜냐 유료냐", hook: "모기장은 공짜로 줘야 할까, 돈을 받아야 할까?",
  bgm: {seed: 174, bpm: 92, mood: "bright"},
  paper: {journal: "Quarterly Journal of Economics", year: 2010, authors: "Jessica Cohen · Pascaline Dupas",
          title: "Free Distribution or Cost-Sharing? Evidence from a Randomized Malaria Prevention Experiment",
          ko: "공짜 배포냐 비용 분담이냐? 말라리아 예방 무작위 실험의 증거", cite: "125(1): 1–45", url: "https://doi.org/10.1162/qjec.2010.125.1.1"},
  yt: {title: "모기장은 공짜로 줘야 할까, 돈을 받아야 할까? 케냐 실험 #경제 #shorts",
       desc: "돈을 내야 물건을 소중히 쓴다는 주장이 있다. 코헨과 뒤파는 케냐 산전 진료소 20곳에서 살충 처리 모기장 가격을 공짜부터 40실링(약 0.60달러)까지 무작위로 정해 임신부에게 팔았다. 가격이 0에서 0.60달러로 오르자 구매는 60%포인트 떨어졌다. 그런데 돈을 낸 사람이 공짜로 받은 사람보다 모기장을 더 잘 쓰지도 않았고, 돈을 받는다고 더 필요한 사람이 골라지지도 않았다. 연구팀은 공짜 배포가 더 많은 생명을, 아마 더 적은 비용으로 구할 수 있다고 결론지었다. (수요 막대 길이는 개념 그림이다.)",
       tags: ["경제", "개발경제학", "보건", "가격", "현장실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 6480;                       // 0 훅 | 1080 배경 | 2160 실험 | 3240 수요 | 4320 사용·선별 | 5400 결론
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("sky", [[0, "#1a2a4a"], [.6, "#3a4a6a"], [1, "#7a6a5a"]]); lg("floor", [[0, "#6a4a2a"], [.2, "#4a3020"], [1, "#140c08"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  const pat = S("pattern", {id: id("mesh"), width: 18, height: 18, patternUnits: "userSpaceOnUse"}, d);
  S("path", {d: "M0 0L18 18M18 0L0 18", stroke: "#dfe8f5", "stroke-width": 1.5, opacity: .55}, pat);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  const r = rng(74);
  for (let i = 0; i < 160; i++) S("circle", {cx: r() * WW, cy: r() * 700, r: r() * 2 + .5, fill: "#fff", opacity: .3 + r() * .5}, g);
  for (let x = 80; x < WW; x += 380) {S("rect", {x: x + 18, y: 900, width: 14, height: 160, fill: "#2a1e14"}, g); S("circle", {cx: x + 25, cy: 880, r: 64, fill: "#24402a", opacity: .9}, g)}
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .93}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 36, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const ic = (nm, x, y, sz) => {const e = img(w.layer, nm, x, y, sz); e.style.opacity = 0; return e};
  const net = (cx, cy, wd, ht) => S("path", {d: `M${cx - wd / 2} ${cy + ht / 2} L${cx - wd / 2} ${cy - ht / 4} Q${cx} ${cy - ht} ${cx + wd / 2} ${cy - ht / 4} L${cx + wd / 2} ${cy + ht / 2} Z`,
    fill: U("mesh"), stroke: "#dfe8f5", "stroke-width": 3, opacity: 0}, g);
  // 0: 훅
  w.bed = ic("bed", 540, 900, 300); w.net0 = net(540, 860, 360, 300);
  w.free = lab(270, 560, "공짜?", GREEN, 80); w.paid = lab(810, 560, "유료?", GOLD, 80);
  w.mq = [0, 1, 2].map(i => ic("mosquito", 0, 0, 90));
  // 1080: 배경
  const X = 1080; panel(X, "돈을 내야 소중히 쓴다?");
  w.mq1 = ic("mosquito", X + 260, 540, 140); w.mal = lab(X + 260, 660, "말라리아", RED, 40);
  w.bed1 = ic("bed", X + 760, 580, 180); w.net1 = net(X + 760, 560, 230, 200); w.ntx = lab(X + 760, 700, "살충 모기장", TEAL, 40);
  w.claim = lab(X + 540, 840, "\u201c돈을 내야 더 잘 쓴다\u201d", GOLD, 46);
  w.claim2 = lab(X + 540, 920, "\u201c필요한 사람만 산다\u201d", GOLD, 46);
  // 2160: 실험
  const Z = 2160; panel(Z, "케냐 산전 진료소 20곳");
  w.cl = Array.from({length: 20}, (_, i) => ic("hospital", Z + 170 + (i % 5) * 185, 480 + Math.floor(i / 5) * 105, 84));
  w.cmp = lab(Z + 540, 930, "4곳 비교 · 16곳은 가격을 무작위로", "#fff", 38);
  w.pr = lab(Z + 540, 1010, "임신부에게 공짜 ~ 40실링(약 0.6달러)", GOLD, 38);
  // 3240: 수요
  const Q = 3240; panel(Q, "모기장을 산 비율"); concept(Q);
  const by = 980, sc = 5.6;
  w.bars = [["공짜", Q + 330, 92, GREEN], ["40실링\n(약 0.6달러)", Q + 750, 32, GOLD]].map(([t, x, v, c]) => ({
    t: ST(g, x, by + 46, t.split("\n")[0], {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0}),
    t2: ST(g, x, by + 46 + 44, t.split("\n")[1] || "", {"font-size": 30, "font-weight": 700, fill: "#cfd8e6", opacity: 0}),
    bar: S("rect", {x: x - 90, y: by, width: 180, height: 0, rx: 12, fill: c}, g), v, x}));
  w.arrow = S("path", {d: `M${Q + 540} ${by - 92 * sc + 20} L${Q + 540} ${by - 32 * sc - 20}`, stroke: RED, "stroke-width": 10, "marker-end": "", opacity: 0}, g);
  w.dn = lab(Q + 585, by - 62 * sc + 20, "−60%p", RED, 72);
  w.sub = lab(Q + 750, by - 32 * sc - 30, "그래도 90% 보조금 가격", "#cfd8e6", 30);
  // 4320: 사용·선별
  const R = 4320; panel(R, "돈을 낸 사람은 달랐을까?");
  w.u = lab(R + 540, 450, "① 더 잘 썼나?", "#fff", 44);
  w.ua = {i: ic("bed", R + 330, 590, 130), t: lab(R + 330, 690, "공짜로 받은 사람", GREEN, 34)};
  w.ub = {i: ic("bed", R + 750, 590, 130), t: lab(R + 750, 690, "돈을 낸 사람", GOLD, 34)};
  w.ueq = lab(R + 540, 610, "=", "#fff", 90); w.un = lab(R + 540, 760, "사용률 차이 없음", TEAL, 40);
  w.s = lab(R + 540, 860, "② 더 필요한 사람이 샀나?", "#fff", 44);
  w.sn = lab(R + 540, 950, "더 아픈 사람이 골라지지 않음", TEAL, 40);
  // 5400: 결론
  const T = 5400; panel(T, "결론");
  w.h1 = ic("red_heart", T + 300, 560, 160); w.c1 = lab(T + 300, 690, "더 많은 생명", CORAL, 44);
  w.h2 = ic("coin", T + 780, 560, 150); w.c2 = lab(T + 780, 690, "생명 하나당 비용 ↓", GOLD, 44);
  w.fr = lab(T + 540, 880, "공짜 배포가 낫다", GREEN, 70);
  // 앞쪽(흐린) 풀숲: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 140) S("ellipse", {cx: x, cy: 1760, rx: 110, ry: 120, fill: "#1e3418", opacity: .6}, fs);
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {w.bed.style.opacity = P(lt, t0, .3); w.net0.setAttribute("opacity", P(lt, t0 + .5, .4));
    w.mq.forEach((m, i) => {const a = lt * 1.3 + i * 2.1; m.style.opacity = P(lt, t0 + .2, .3) * (1 - P(lt, t0 + .9, .4) * .0);
      imgAt(m, 540 + Math.cos(a) * (230 + i * 25), 880 + Math.sin(a * 1.7) * 90 - i * 20, 1, Math.sin(a * 3) * 15)});
    w.free.setAttribute("opacity", P(lt, t0 + 1, .3)); w.paid.setAttribute("opacity", P(lt, t0 + 1.4, .3))};
  w.bgS = (lt, t0, tC, tC2) => {w.mq1.style.opacity = P(lt, t0, .3); imgAt(w.mq1, X + 260 + Math.sin(lt * 3) * 12, 540 + Math.cos(lt * 4) * 10, 1);
    w.mal.setAttribute("opacity", P(lt, t0 + .2, .3)); w.bed1.style.opacity = P(lt, t0 + .5, .3); w.net1.setAttribute("opacity", P(lt, t0 + .8, .4)); w.ntx.setAttribute("opacity", P(lt, t0 + .8, .3));
    w.claim.setAttribute("opacity", P(lt, tC, .3)); w.claim2.setAttribute("opacity", P(lt, tC2, .3))};
  w.exS = (lt, t0, tC, tP) => {w.cl.forEach((c, i) => {c.style.opacity = P(lt, t0 + i * .04, .2) * (lt > tC && i < 4 ? .45 : 1)});
    w.cmp.setAttribute("opacity", P(lt, tC, .3)); w.pr.setAttribute("opacity", P(lt, tP, .3))};
  w.dmS = (lt, ta, tb, tS) => {w.bars.forEach((b, i) => {const a = i ? tb : ta, h = b.v * sc * ease((lt - a) / .9);
      b.bar.setAttribute("y", by - h); b.bar.setAttribute("height", h); b.t.setAttribute("opacity", P(lt, a, .3)); b.t2.setAttribute("opacity", P(lt, a, .3))});
    w.dn.setAttribute("opacity", P(lt, tb + 1, .3)); w.sub.setAttribute("opacity", P(lt, tS, .3))};
  w.usS = (lt, tU, tS, tN) => {if (tN == null) tN = tU + 1.2; w.u.setAttribute("opacity", P(lt, tU, .3));
    [w.ua, w.ub].forEach((o, i) => {const op = P(lt, tU + .4 + i * .3, .3); o.i.style.opacity = op; o.t.setAttribute("opacity", op)});
    w.ueq.setAttribute("opacity", P(lt, tN, .3)); w.un.setAttribute("opacity", P(lt, tN + .3, .3));
    w.s.setAttribute("opacity", P(lt, tS, .3)); w.sn.setAttribute("opacity", P(lt, tS + .8, .3))};
  w.coS = (lt, t1, t2, tF) => {w.h1.style.opacity = P(lt, t1, .3); w.c1.setAttribute("opacity", P(lt, t1 + .2, .3));
    w.h2.style.opacity = P(lt, t2, .3); w.c2.setAttribute("opacity", P(lt, t2 + .2, .3)); w.fr.setAttribute("opacity", P(lt, tF, .3))};
  w.hookS(-99, 99); w.bgS(-99, 99, 99, 99); w.exS(-99, 99, 99, 99); w.dmS(-99, 99, 99, 99); w.usS(-99, 99, 99); w.coS(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["모기장, **공짜로** 줄까, **돈을** 받을까?", "말라리아를 막는 모기장, 공짜로 줘야 할까요, 돈을 받아야 할까요?", "pop"],
  ["2010년 **QJE** 논문", "이천십 년, 경제학 학술지인, 쿼털리 저널 오브 이코노믹스에 실렸습니다."],
  ["저자: 제시카_코헨 · 파스칼린_뒤파", "저자는, 경제학자 제시카 코헨과, 파스칼린 뒤파입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "공짜 vs **유료**?", 100);
    c.j = kin(hud, 120, "**2010** · QJE", 84);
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
scene({id: "why", lines: [
  ["모기장은 **말라리아**를 막는다", "살충 처리한 모기장은, 모기가 옮기는 말라리아를 막아 줍니다.", "whoosh@0.1"],
  ["\u201c돈을 내야 **더_잘** 쓴다\u201d", "그런데, 돈을 조금이라도 내야, 더 소중히 쓴다는 주장이 있었습니다."],
  ["\u201c**필요한_사람**만 산다\u201d", "또, 돈을 받으면, 정말 필요한 사람만 사 갈 거라는 주장도 있었죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 8))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.bgS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[1] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 실험 */
scene({id: "design", lines: [
  ["케냐 산전 진료소 **20곳**", "연구팀은, 아프리카 케냐에서, 임신부가 다니는 진료소 스무 곳을 골랐습니다.", "whoosh@0.1"],
  ["4곳은 비교, 16곳은 **가격을_무작위로**", "네 곳은 비교군으로 두고, 나머지 열여섯 곳은, 모기장 가격을 무작위로 정했죠."],
  ["공짜부터 **40실링**(약 0.6달러)까지", "가격은 공짜부터, 케냐 돈 사십 실링, 약 육십 센트까지였고, 임신부에게 팔았습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.bgS(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.exS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 수요 */
scene({id: "demand", lines: [
  ["값을 받자 **구매가_뚝**", "결과는 분명했습니다. 값을 받자, 모기장을 사 가는 사람이 확 줄었죠.", "whoosh@0.1"],
  ["공짜 → 0.6달러: 구매 **60%p** 감소", "가격이 공짜에서 육십 센트로 오르자, 산 사람의 비율이, 육십 퍼센트포인트나 떨어졌습니다.", "ding"],
  ["40실링도 **90%_보조금** 가격", "육십 센트도, 원가의 구십 퍼센트를 보조해 준, 아주 싼 가격이었는데 말이죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.exS(lt, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.dmS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[1] + 1 ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 사용·선별 */
scene({id: "use", lines: [
  ["돈을 낸 사람이 **더_잘** 썼을까?", "그럼, 돈을 낸 사람은, 모기장을 더 잘 썼을까요?", "whoosh@0.1"],
  ["사용률 **차이_없음**", "아니었습니다. 공짜로 받은 사람과, 쓰는 비율이 다르지 않았죠.", "pop"],
  ["더 아픈 사람이 **골라지지도_않음**", "돈을 받는다고, 더 아프고 더 필요한 사람이 골라지지도 않았습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.dmS(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.usS(lt, .9, L[2] + .2, L[1] + .3);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 6. 결론 */
scene({id: "verdict", lines: [
  ["공짜 배포가 **더_많은_생명**을", "그래서 연구팀은, 공짜로 나눠 주는 게, 더 많은 생명을 구할 수 있고,", "whoosh@0.1"],
  ["생명 하나당 **비용도_더_적게**", "생명 하나를 구하는 비용도, 더 적을 거라고 결론지었습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.usS(lt, -9, -9); w.pan(whip(lt, 0, 4320, 5400, .9)); w.coS(lt, .9, L[1] + .1, L[1] + 1.2);
    c.o.up(lt, {mood: lt > L[1] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["작은 값도 **큰_장벽**이 된다", "아주 작은 값도, 꼭 필요한 물건을 막는, 큰 장벽이 될 수 있다는 걸 보여 준 논문입니다.", "ding"],
  ["〈공짜 배포냐 **비용_분담이냐**?〉", "논문 제목은, 공짜로 나눠 주느냐, 비용을 나눠 내느냐, 말라리아 예방 실험의 증거입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "작은 값 → **큰 장벽**", 100);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(3240); w.dmS(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
