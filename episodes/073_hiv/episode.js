/* 오늘의 경제 073 — 아주 작은 돈이 검사 결과를 보러 가게 할까 (v3: 부엉이 진행자·한 공간 카메라 이동·마을 검사·쿠폰·두 배·거리·콘돔)
   논문: Thornton, R. L. (2008) "The Demand for, and Impact of, Learning HIV Status", American Economic Review 98(5): 1829–1863.
   확인(2026-12-30, RePEc·EconPapers 초록, J-PAL 평가 요약, PMC 인용 논문 검색 스니펫):
   - 말라위 시골에서 집집마다 무료 HIV 검사를 하고, 결과를 확인하면 받는 0~3달러 쿠폰을 무작위로 나눠 줌. 결과 상담소까지의 거리도 무작위(초록·J-PAL)
   - 약 120개 마을 2,812명(J-PAL)
   - 보상이 없으면 34%만 결과를 확인, 가장 작은 보상만으로도 그 비율이 두 배(초록). 가장 작은 보상은 하루 품삯의 약 10분의 1(J-PAL)
   - 상담소에서 1.5km 넘게 사는 사람은 1.5km 안쪽보다 결과 확인이 3.8%p 낮음(J-PAL)
   - 성생활을 하는 HIV 양성자가 결과를 알면 두 달 뒤 콘돔을 살 가능성이 약 세 배지만, 산 콘돔은 2개 더 많은 정도. 음성 결과는 콘돔 구매에 유의한 효과 없음(초록)
   34% 막대 옆의 '두 배' 막대 길이와 거리 그림은 개념 그림. */
Object.assign(EP, {no: 73, style: "v2", title: "작은 돈과 HIV 검사 결과", hook: "아주 작은 돈이 검사 결과를 보러 가게 할까?",
  bgm: {seed: 173, bpm: 94, mood: "bright"},
  paper: {journal: "American Economic Review", year: 2008, authors: "Rebecca L. Thornton",
          title: "The Demand for, and Impact of, Learning HIV Status",
          ko: "HIV 감염 여부 확인의 수요와 효과", cite: "98(5): 1829–1863", url: "https://econpapers.repec.org/RePEc:aea:aecrev:v:98:y:2008:i:5:p:1829-63"},
  yt: {title: "아주 작은 돈이 HIV 검사 결과를 보러 가게 할까? 말라위 실험 #경제 #shorts",
       desc: "손턴은 말라위 시골 약 120개 마을의 2,812명에게 집으로 찾아가 무료 HIV 검사를 해 주었다. 결과는 근처 상담소에 직접 가야 들을 수 있었다. 결과를 확인하면 받는 0~3달러짜리 쿠폰을 무작위로 나눠 주고, 상담소까지의 거리도 무작위로 정했다. 쿠폰이 없을 때는 34%만 결과를 확인했지만, 하루 일당의 10분의 1쯤 되는 가장 작은 쿠폰만 줘도 그 비율이 두 배가 되었다. 상담소가 1.5km 넘게 떨어진 사람은 결과 확인이 3.8%포인트 낮았다. 결과를 안 뒤의 행동 변화는 작았다. 양성 결과를 안 사람은 콘돔을 살 가능성이 약 세 배가 됐지만 고작 두 개 더 산 정도였고, 음성 결과는 뚜렷한 효과가 없었다. (막대와 거리 그림 일부는 개념 그림이다.)",
       tags: ["경제", "개발경제학", "보건", "인센티브", "현장실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 6480;                       // 0 훅 | 1080 마을 검사 | 2160 쿠폰·거리 | 3240 두 배 | 4320 거리 | 5400 그 뒤
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("sky", [[0, "#2a4a7a"], [.6, "#d89a5a"], [1, "#f2c48a"]]); lg("floor", [[0, "#8a5a32"], [.2, "#5a3a20"], [1, "#1a100a"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  const r = rng(73);
  for (let x = 0; x < WW; x += 300) {const h = 60 + r() * 90; S("ellipse", {cx: x + 150, cy: 1060, rx: 220, ry: h, fill: "#4a5a3a", opacity: .6}, g)}   // 먼 언덕
  for (let x = 80; x < WW; x += 420) {S("rect", {x: x + 18, y: 900, width: 14, height: 160, fill: "#3a2a1a"}, g); S("circle", {cx: x + 25, cy: 880, r: 60, fill: "#3a5a2a", opacity: .85}, g)}   // 나무
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .93}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 36, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const ic = (nm, x, y, sz) => {const e = img(w.layer, nm, x, y, sz); e.style.opacity = 0; return e};
  // 0: 훅
  w.tube = ic("test_tube", 360, 900, 240); w.tk = ic("ticket", 720, 900, 220); w.qm = lab(540, 640, "?", GOLD, 150);
  // 1080: 마을 검사
  const X = 1080; panel(X, "말라위 시골, 집으로 찾아가는 검사");
  w.huts = Array.from({length: 8}, (_, i) => ic("hut", X + 190 + (i % 4) * 235, 540 + Math.floor(i / 4) * 170, 130));
  w.n = lab(X + 540, 820, "약 120개 마을 · 2,812명", GOLD, 42);
  w.free = lab(X + 540, 880, "무료 HIV 검사", "#fff", 38);
  w.hosp = ic("hospital", X + 300, 1030, 110); w.res = lab(X + 640, 990, "결과는 상담소에 직접 가서", CORAL, 36);
  // 2160: 쿠폰·거리
  const Z = 2160; panel(Z, "무작위로 정한 두 가지");
  w.cps = [0, 0.5, 1, 2, 3].map((v, i) => {const x = Z + 170 + i * 185;
    return {e: ic("ticket", x, 600, 120), t: lab(x, 650, v ? `$${v}` : "$0", v ? GOLD : GRAY, 40)}});
  w.cpT = lab(Z + 540, 720, "① 결과 확인 쿠폰: 0~3달러", "#fff", 40);
  w.walk = ic("person_walking", Z + 260, 960, 120); w.road = S("line", {x1: Z + 320, y1: 920, x2: Z + 320, y2: 920, stroke: "#c8b89a", "stroke-width": 10, "stroke-dasharray": "20 16"}, g);
  w.hos2 = ic("hospital", Z + 830, 960, 120); w.dT = lab(Z + 540, 1010, "② 상담소까지의 거리", "#fff", 40);
  // 3240: 두 배
  const Q = 3240; panel(Q, "결과를 확인한 비율"); concept(Q);
  const bx = Q + 200, sc = 9;
  w.bars = [["쿠폰 없음", 34, GRAY, 560, "34%"], ["가장 작은 쿠폰", 68, GREEN, 760, "두 배"]].map(([t, v, c, y, vt]) => ({
    t: ST(g, bx, y - 26, t, {"font-size": 38, "font-weight": 800, fill: "#fff", "text-anchor": "start", opacity: 0}),
    bar: S("rect", {x: bx, y, width: 0, height: 84, rx: 12, fill: c}, g), v, val: ST(g, 0, y + 60, vt, {"font-size": 50, "font-weight": 900, fill: c, "text-anchor": "start", opacity: 0, ...halo})}));
  w.tiny = lab(Q + 540, 960, "가장 작은 쿠폰 = 하루 일당의 10분의 1쯤", GOLD, 36);
  // 4320: 거리
  const R = 4320; panel(R, "상담소가 멀면?"); concept(R);
  w.near = {p: ic("person_walking", R + 240, 600, 110), h: ic("hospital", R + 480, 600, 110), t: lab(R + 760, 560, "1.5km 안쪽", TEAL, 40)};
  w.far = {p: ic("person_walking", R + 200, 820, 110), h: ic("hospital", R + 860, 820, 110), t: lab(R + 540, 880, "1.5km 넘게", CORAL, 40)};
  w.l1 = S("line", {x1: R + 280, y1: 560, x2: R + 280, y2: 560, stroke: TEAL, "stroke-width": 8, "stroke-dasharray": "16 12"}, g);
  w.l2 = S("line", {x1: R + 240, y1: 780, x2: R + 240, y2: 780, stroke: CORAL, "stroke-width": 8, "stroke-dasharray": "16 12"}, g);
  w.dd = lab(R + 540, 990, "먼 곳은 결과 확인 3.8%p ↓", GOLD, 44);
  // 5400: 그 뒤
  const T = 5400; panel(T, "결과를 안 뒤 콘돔 구매");
  w.pos = lab(T + 300, 470, "양성 결과를 안 사람", CORAL, 38); w.neg = lab(T + 780, 470, "음성 결과", TEAL, 38);
  w.pk = ic("package", T + 300, 680, 160); w.x3 = lab(T + 300, 770, "살 가능성 약 3배", GOLD, 40); w.two = lab(T + 300, 840, "하지만 고작 2개 더", "#fff", 38);
  w.nk = ic("package", T + 780, 680, 160); w.nx = lab(T + 780, 770, "뚜렷한 차이 없음", GRAY, 40);
  S("line", {x1: T + 540, y1: 440, x2: T + 540, y2: 880, stroke: "#3a4a64", "stroke-width": 4}, g);
  w.small = lab(T + 540, 990, "행동 변화는 작았다", GOLD, 44);
  // 앞쪽(흐린) 풀숲: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 140) S("ellipse", {cx: x, cy: 1760, rx: 110, ry: 120, fill: "#2a4a1a", opacity: .6}, fs);
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {w.tube.style.opacity = P(lt, t0, .3); w.tk.style.opacity = P(lt, t0 + .4, .3);
    imgAt(w.tk, 720, 900 - 14 * Math.abs(Math.sin(lt * 2.2)) * (lt > t0 ? 1 : 0), 1, Math.sin(lt * 1.6) * 6); w.qm.setAttribute("opacity", P(lt, t0 + .8, .3))};
  w.vilS = (lt, t0, tN, tR) => {w.huts.forEach((h, i) => h.style.opacity = P(lt, t0 + i * .06, .2));
    w.n.setAttribute("opacity", P(lt, tN, .3)); w.free.setAttribute("opacity", P(lt, tN + .5, .3));
    w.hosp.style.opacity = P(lt, tR, .3); w.res.setAttribute("opacity", P(lt, tR + .2, .3))};
  w.cpS = (lt, t0, tD) => {w.cps.forEach((c, i) => {const o = P(lt, t0 + i * .12, .25); c.e.style.opacity = o; c.t.setAttribute("opacity", o)});
    w.cpT.setAttribute("opacity", P(lt, t0 + .7, .3));
    w.walk.style.opacity = P(lt, tD, .3); w.hos2.style.opacity = P(lt, tD + .2, .3);
    w.road.setAttribute("x2", lerp(Z + 320, Z + 770, ease((lt - tD - .3) / .8))); w.dT.setAttribute("opacity", P(lt, tD + .4, .3))};
  w.barS = (lt, ta, tb, tT) => {w.bars.forEach((b, i) => {const a = i ? tb : ta, wd = b.v * sc * ease((lt - a) / .9);
      b.t.setAttribute("opacity", P(lt, a, .3)); b.bar.setAttribute("width", wd); b.val.setAttribute("x", bx + wd + 20); b.val.setAttribute("opacity", P(lt, a + .7, .3))});
    w.tiny.setAttribute("opacity", P(lt, tT, .3))};
  w.disS = (lt, t0, tD) => {[w.near, w.far].forEach((o, i) => {const a = t0 + i * .6, op = P(lt, a, .3); o.p.style.opacity = op; o.h.style.opacity = op; o.t.setAttribute("opacity", op)});
    w.l1.setAttribute("x2", lerp(R + 280, R + 430, ease((lt - t0 - .2) / .6))); w.l2.setAttribute("x2", lerp(R + 240, R + 810, ease((lt - t0 - .8) / .9)));
    w.dd.setAttribute("opacity", P(lt, tD, .3))};
  w.conS = (lt, tp, tw, tn, ts) => {w.pos.setAttribute("opacity", P(lt, tp, .3)); w.pk.style.opacity = P(lt, tp + .2, .3); w.x3.setAttribute("opacity", P(lt, tp + .5, .3));
    w.two.setAttribute("opacity", P(lt, tw, .3));
    [w.neg, w.nx].forEach(e => e.setAttribute("opacity", P(lt, tn, .3))); w.nk.style.opacity = .5 * P(lt, tn, .3); w.small.setAttribute("opacity", P(lt, ts, .3))};
  w.hookS(-99, 99); w.vilS(-99, 99, 99, 99); w.cpS(-99, 99, 99); w.barS(-99, 99, 99, 99); w.disS(-99, 99, 99); w.conS(-99, 99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["아주 작은 돈이, 검사 결과를 **보러_가게** 할까?", "아주 작은 돈이, 사람들을 검사 결과를 보러 가게 만들 수 있을까요?", "pop"],
  ["2008년 **AER** 논문", "이천팔 년, 경제학 학술지인, 아메리칸 이코노믹 리뷰에 실렸습니다."],
  ["저자: 레베카_손턴", "저자는, 경제학자 레베카 손턴입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "작은 돈 → **결과 확인**?", 96);
    c.j = kin(hud, 120, "**2008** · AER", 84);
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
scene({id: "village", lines: [
  ["말라위 시골, **집으로** 찾아가 무료 검사", "연구팀은, 아프리카 말라위의 시골 마을을 집집마다 찾아가, 무료로 에이즈 바이러스 검사를 해 주었습니다.", "whoosh@0.1"],
  ["약 120개 마을 **2,812명**", "약 백이십 개 마을에 사는, 이천 팔백 열두 명이었죠."],
  ["결과는 **상담소에_직접** 가서 듣는다", "그런데 검사 결과는, 근처 상담소에 직접 가야만 들을 수 있었습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 8))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.vilS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 실험 */
scene({id: "design", lines: [
  ["① 결과 확인 쿠폰 **0~3달러**를 무작위로", "연구팀은, 결과를 확인하면 받을 수 있는, 영에서 삼 달러짜리 쿠폰을, 무작위로 나눠 줬습니다.", "whoosh@0.1"],
  ["② 상담소까지의 **거리**도 무작위", "그리고 상담소까지의 거리도, 무작위로 정했죠.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.vilS(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.cpS(lt, .9, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 쿠폰 효과 */
scene({id: "double", lines: [
  ["쿠폰이 없으면 **34%**만 결과 확인", "쿠폰이 없을 때는, 삼십사 퍼센트만, 결과를 확인하러 갔습니다.", "ding"],
  ["가장 작은 쿠폰만 줘도 **두_배**", "그런데 가장 작은 쿠폰만 줘도, 그 비율이 두 배가 됐습니다.", "coin"],
  ["하루 일당의 **10분의_1**쯤인 돈", "하루 일당의, 십분의 일쯤 되는 돈이었죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.cpS(lt, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.barS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[1] + .8 ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 거리 */
scene({id: "distance", lines: [
  ["상담소가 **1.5km_넘게** 떨어지면", "거리도 중요했습니다. 상담소가 일 점 오 킬로미터 넘게 떨어진 사람은,", "whoosh@0.1"],
  ["결과 확인이 **3.8%p** 낮았다", "가까운 사람보다, 결과 확인이 삼 점 팔 퍼센트포인트 낮았죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.barS(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.disS(lt, .9, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 6. 그 뒤 */
scene({id: "after", lines: [
  ["결과를 안 뒤, **행동**은 바뀌었을까?", "그럼 결과를 안 뒤에, 행동은 바뀌었을까요?", "whoosh@0.1"],
  ["양성 결과: 콘돔 살 가능성 **약_3배**", "양성 결과를 안 사람은, 두 달 뒤 콘돔을 살 가능성이, 약 세 배가 됐지만,"],
  ["하지만 고작 **2개** 더", "실제로는, 고작 두 개 더 산 정도였습니다."],
  ["음성 결과는 **뚜렷한_차이_없음**", "음성 결과를 안 사람은, 뚜렷한 차이가 없었고요.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.disS(lt, -9, -9); w.pan(whip(lt, 0, 4320, 5400, .9)); w.conS(lt, L[1] + .1, L[2] + .2, L[3] + .2, L[3] + 1.6);
    c.o.up(lt, {mood: lt > L[2] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["작은 **장벽** 하나가 큰 차이", "아주 작은 돈과 거리 같은, 작은 장벽 하나가, 큰 차이를 만든다는 걸 보여 준 논문입니다.", "ding"],
  ["〈HIV 감염 여부 확인의 **수요와_효과**〉", "논문 제목은, 에이치아이브이 감염 여부 확인의, 수요와 효과입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "작은 돈 → **두 배**", 100);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(3240); w.barS(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
