/* 오늘의 경제 076 — 남들도 찬성한다는 걸 알면 생각이 바뀔까 (v3: 부엉이 진행자·한 공간 카메라 이동·익명 설문·과소평가·알려 주기·앱 선택·몇 달 뒤)
   논문: Bursztyn, L., González, A. L. & Yanagizawa-Drott, D. (2020) "Misperceived Social Norms: Women Working Outside the Home in Saudi Arabia",
         American Economic Review 110(10): 2997–3029.
   확인(2027-01-02, AER 초록·NBER w24736·시카고대 BFI 요약·J-PAL·세계은행 블로그 검색 스니펫):
   - 리야드의 18~35세 기혼 남성 500명
   - 익명 설문에서 87%가 "여성이 집 밖에서 일해도 된다"에 찬성, 약 4분의 3은 다른 남성의 찬성을 실제보다 낮게 봄(과소평가)
   - 일부에게 실제 찬성 비율을 알려 준 뒤, 온라인 상품권과 아내를 위한 여성 구직 앱 등록 중 고르게 함
   - 앱 등록: 알려 주지 않은 쪽 23% → 알려 준 쪽 9%p 높음(약 32%, 36% 증가)
   - 몇 달 뒤(작업 논문 기준 약 4개월): 아내가 집 밖 일자리에 지원한 비율 6% → +10%p, 면접 1% → +5%p
   막대 길이는 숫자대로, 사람 아이콘 10개 중 9개 색칠(87%)은 개념 그림. */
Object.assign(EP, {no: 76, style: "v2", title: "남들도 찬성한다면", hook: "남들도 찬성한다는 걸 알면 생각이 바뀔까?",
  bgm: {seed: 176, bpm: 96, mood: "bright"},
  paper: {journal: "American Economic Review", year: 2020, authors: "Leonardo Bursztyn · Alessandra L. González · David Yanagizawa-Drott",
          title: "Misperceived Social Norms: Women Working Outside the Home in Saudi Arabia",
          ko: "잘못 안 사회 규범: 사우디아라비아에서 집 밖에서 일하는 여성", cite: "110(10): 2997–3029", url: "https://www.aeaweb.org/doi/10.1257/aer.20180975"},
  yt: {title: "남들도 찬성한다는 걸 알면 생각이 바뀔까? 사우디 실험 #경제 #shorts",
       desc: "부르스틴, 곤살레스, 야나기자와드로트는 사우디 리야드의 18~35세 기혼 남성 500명에게 익명으로 물었다. 87%가 여성이 집 밖에서 일해도 된다고 답했지만, 약 4분의 3은 다른 남성들의 찬성을 실제보다 낮게 봤다. 실제 찬성 비율을 알려 주자, 상품권 대신 아내를 구직 앱에 등록해 주겠다는 비율이 23%에서 9%포인트 올랐다. 몇 달 뒤 이들의 아내는 집 밖 일자리에 지원한 비율이 6%에서 10%포인트, 면접을 본 비율이 1%에서 5%포인트 높았다. (사람 아이콘 그림은 개념 그림이다.)",
       tags: ["경제", "사회규범", "노동", "여성", "현장실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 6480;                       // 0 훅 | 1080 설문 | 2160 과소평가 | 3240 알려 주기·선택 | 4320 앱 등록 | 5400 몇 달 뒤
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("sky", [[0, "#2a3a6a"], [.55, "#c8886a"], [1, "#f2c48a"]]); lg("floor", [[0, "#c8a070"], [.2, "#8a6a44"], [1, "#2a1e12"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  const r = rng(76);
  for (let x = 0; x < WW; x += 110) {const h = 80 + r() * 260; S("rect", {x, y: 1060 - h, width: 90, height: h, fill: "#3a2e4a", opacity: .55}, g)}   // 먼 도시
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .93}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 36, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const ic = (nm, x, y, sz) => {const e = img(w.layer, nm, x, y, sz); e.style.opacity = 0; return e};
  const so = (e, v) => e.tagName && e.tagName.toLowerCase() === "img" ? e.style.opacity = v : e.setAttribute("opacity", v);
  // 0: 훅
  w.m0 = [330, 540, 750].map((x, i) => ic("man", x, 900, 190));
  w.b0 = [330, 540, 750].map(x => ic("thought_balloon", x + 40, 700, 130));
  w.q0 = [330, 540, 750].map(x => ST(g, x + 40, 712, "?", {"font-size": 64, "font-weight": 900, fill: "#10182a", opacity: 0}));
  // 1080: 설문
  const X = 1080; panel(X, "리야드의 기혼 남성 500명");
  w.men = Array.from({length: 10}, (_, i) => ic("man", X + 170 + (i % 5) * 185, 500 + Math.floor(i / 5) * 150, 110));
  w.age = lab(X + 540, 820, "18~35세", GOLD, 42);
  w.qs = ic("clipboard", X + 220, 950, 100); w.qt = lab(X + 580, 960, "\u201c여성이 집 밖에서 일해도 된다?\u201d", "#fff", 38);
  // 2160: 과소평가
  const Z = 2160; panel(Z, "익명으로 물었더니"); concept(Z, 1035);
  w.ag = Array.from({length: 10}, (_, i) => ic("man", Z + 170 + (i % 5) * 185, 500 + Math.floor(i / 5) * 140, 100));
  w.okm = w.ag.map((m, i) => lab(Z + 210 + (i % 5) * 185, 470 + Math.floor(i / 5) * 140, i < 9 ? "✓" : "", GREEN, 44));
  w.p87 = lab(Z + 540, 800, "87%가 찬성", GREEN, 60);
  w.gs = lab(Z + 540, 900, "그런데 \u201c남들은 반대하겠지\u201d", CORAL, 42);
  w.gs2 = lab(Z + 540, 970, "약 4분의 3이 남들의 찬성을 낮게 봤다", "#fff", 36);
  // 3240: 알려 주기·선택
  const Q = 3240; panel(Q, "실제 찬성 비율을 알려 주고");
  w.sp = ic("speech_balloon", Q + 280, 530, 180); w.spt = ST(g, Q + 280, 518, "87%", {"font-size": 46, "font-weight": 900, fill: "#10182a", opacity: 0}); w.spx = lab(Q + 620, 535, "→ 일부에게만 알려 줌", GOLD, 40);
  w.ch = lab(Q + 540, 680, "무엇을 고를까?", "#fff", 44);
  w.gf = ic("wrapped_gift", Q + 300, 820, 140); w.gft = lab(Q + 300, 940, "온라인 상품권", GRAY, 36);
  w.or = lab(Q + 540, 840, "또는", "#cfd8e6", 36);
  w.ph = ic("mobile_phone", Q + 780, 820, 140); w.pht = lab(Q + 780, 940, "아내를 구직 앱에 등록", TEAL, 36);
  // 4320: 앱 등록
  const R = 4320; panel(R, "아내를 구직 앱에 등록한 비율");
  const bx = R + 200, sc = 17;
  w.bars = [["알려 주지 않음", 23, GRAY, 560, "23%"], ["알려 줌", 32, TEAL, 760, "약 32%"]].map(([t, v, c, y, vt]) => ({
    t: ST(g, bx, y - 26, t, {"font-size": 38, "font-weight": 800, fill: "#fff", "text-anchor": "start", opacity: 0}),
    bar: S("rect", {x: bx, y, width: 0, height: 84, rx: 12, fill: c}, g), v, val: ST(g, 0, y + 60, vt, {"font-size": 50, "font-weight": 900, fill: c, "text-anchor": "start", opacity: 0, ...halo})}));
  w.up = lab(R + 540, 960, "+9%p (약 36% 증가)", GOLD, 50);
  // 5400: 몇 달 뒤
  const T = 5400; panel(T, "몇 달 뒤, 아내들은");
  w.wo = ic("woman_office_worker", T + 540, 500, 130);
  const cols = [[T + 300, "집 밖 일자리 지원", 6, 16, "6% → 16%"], [T + 780, "면접", 1, 6, "1% → 6%"]];
  w.cols = cols.map(([x, t, a, b, vt]) => ({
    t: lab(x, 630, t, "#fff", 38),
    a: S("rect", {x: x - 110, y: 960, width: 90, height: 0, rx: 10, fill: GRAY}, g), b: S("rect", {x: x + 20, y: 960, width: 90, height: 0, rx: 10, fill: GREEN}, g),
    va: a, vb: b, v: lab(x, 1015, vt, GOLD, 40)}));
  w.note = lab(T + 540, 700, "회색: 듣지 않은 쪽 · 초록: 들은 쪽", "#cfd8e6", 30);
  // 앞쪽(흐린) 도시: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 160) S("rect", {x, y: 1700, width: 120, height: 300, rx: 20, fill: "#4a3a2a", opacity: .5}, fs);
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {w.m0.forEach((m, i) => m.style.opacity = P(lt, t0 + i * .15, .3));
    w.b0.forEach((b, i) => {b.style.opacity = P(lt, t0 + .6 + i * .15, .3); imgAt(b, [370, 580, 790][i], 700 - 8 * Math.sin(lt * 2 + i), 1)});
    w.q0.forEach((q, i) => q.setAttribute("opacity", P(lt, t0 + .8 + i * .15, .3)))};
  w.svS = (lt, t0, tA, tQ) => {w.men.forEach((m, i) => m.style.opacity = P(lt, t0 + i * .05, .2)); so(w.age, P(lt, tA, .3));
    w.qs.style.opacity = P(lt, tQ, .3); so(w.qt, P(lt, tQ + .2, .3))};
  w.agS = (lt, t0, tG, tG2) => {w.ag.forEach((m, i) => m.style.opacity = P(lt, t0 + i * .05, .2) * (i < 9 ? 1 : .45));
    w.okm.forEach((o, i) => so(o, P(lt, t0 + .5 + i * .06, .2))); so(w.p87, P(lt, t0 + 1.1, .3)); so(w.gs, P(lt, tG, .3)); so(w.gs2, P(lt, tG2, .3))};
  w.chS = (lt, t0, tC) => {w.sp.style.opacity = P(lt, t0, .3); so(w.spt, P(lt, t0 + .2, .3)); so(w.spx, P(lt, t0 + .5, .3));
    so(w.ch, P(lt, tC, .3)); [w.gf, w.gft, w.or, w.ph, w.pht].forEach((e, i) => so(e, P(lt, tC + .3 + i * .15, .3)))};
  w.brS = (lt, ta, tb, tU) => {w.bars.forEach((b, i) => {const a = i ? tb : ta, wd = b.v * sc * ease((lt - a) / .9);
      b.t.setAttribute("opacity", P(lt, a, .3)); b.bar.setAttribute("width", wd); b.val.setAttribute("x", bx + wd + 20); b.val.setAttribute("opacity", P(lt, a + .7, .3))});
    so(w.up, P(lt, tU, .3))};
  w.laS = (lt, t0, t1, t2) => {w.wo.style.opacity = P(lt, t0, .3); so(w.note, P(lt, t0 + .3, .3));
    w.cols.forEach((c, i) => {const a = i ? t2 : t1, k = ease((lt - a) / .8), k2 = ease((lt - a - .5) / .8), sc2 = 14;
      so(c.t, P(lt, a, .3)); c.a.setAttribute("y", 960 - c.va * sc2 * k); c.a.setAttribute("height", c.va * sc2 * k);
      c.b.setAttribute("y", 960 - c.vb * sc2 * k2); c.b.setAttribute("height", c.vb * sc2 * k2); so(c.v, P(lt, a + 1, .3))})};
  w.hookS(-99, 99); w.svS(-99, 99, 99, 99); w.agS(-99, 99, 99, 99); w.chS(-99, 99, 99); w.brS(-99, 99, 99, 99); w.laS(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["남들도 찬성한다는 걸 알면 **생각이_바뀔까**?", "남들도 나와 같은 생각이라는 걸 알게 되면, 행동이 바뀔까요?", "pop"],
  ["2020년 **AER** 논문", "이천이십 년, 경제학 학술지인, 아메리칸 이코노믹 리뷰에 실렸습니다."],
  ["저자: 부르스틴 · 곤살레스 · 야나기자와드로트", "저자는, 경제학자 레오나르도 부르스틴, 알레산드라 곤살레스, 데이비드 야나기자와드로트입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "남들도 찬성한다면?", 100);
    c.j = kin(hud, 120, "**2020** · AER", 84);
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

/* 2. 설문 */
scene({id: "survey", lines: [
  ["사우디 리야드, **기혼_남성_500명**", "연구팀은, 사우디아라비아의 수도 리야드에서, 결혼한 남성 오백 명을 모았습니다.", "whoosh@0.1"],
  ["18~35세 젊은 남편들", "열여덟 살에서 서른다섯 살 사이의, 젊은 남편들이었죠."],
  ["\u201c여성이 **집_밖에서** 일해도 된다?\u201d", "그리고 익명으로 물었습니다. 여성이 집 밖에서 일해도 된다고 생각하나요?"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 8))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.svS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 과소평가 */
scene({id: "misperceive", lines: [
  ["**87%**가 찬성", "놀랍게도, 팔십칠 퍼센트가 찬성했습니다.", "ding"],
  ["그런데 \u201c**남들은_반대**하겠지\u201d", "그런데, 다른 남자들은 반대할 거라고 생각했죠."],
  ["약 **4분의_3**이 남들의 찬성을 낮게 봤다", "약 사분의 삼이, 남들의 찬성 비율을, 실제보다 낮게 짐작했습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.svS(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.agS(lt, .7, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[1] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 4. 알려 주기·선택 */
scene({id: "treat", lines: [
  ["일부에게 **실제_찬성_비율**을 알려 줬다", "연구팀은, 일부 남성에게만, 실제 찬성 비율을 알려 줬습니다.", "whoosh@0.1"],
  ["상품권 vs 아내를 **구직_앱**에 등록", "그리고, 온라인 상품권을 받을지, 아니면 아내를 여성 구직 앱에 등록해 줄지 고르게 했죠.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.agS(lt, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.chS(lt, .9, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 5. 앱 등록 */
scene({id: "signup", lines: [
  ["알려 주지 않으면 **23%**", "실제 비율을 듣지 않은 남성은, 이십삼 퍼센트가 앱을 골랐습니다.", "whoosh@0.1"],
  ["알려 주면 **9%p** 더", "비율을 들은 남성은, 구 퍼센트포인트 더 많이 골랐죠.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.chS(lt, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.brS(lt, 1.0, L[1] + .2, L[1] + 1.3);
    c.o.up(lt, {mood: lt > L[1] + 1 ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 6. 몇 달 뒤 */
scene({id: "later", lines: [
  ["몇 달 뒤, **아내들**은?", "몇 달 뒤, 아내들은 어떻게 됐을까요?", "whoosh@0.1"],
  ["일자리 지원 **6%_→_16%**", "실제 비율을 들은 남편의 부인들은, 집 바깥 일자리에 지원한 비율이, 육 퍼센트에서, 십 퍼센트포인트 더 높았고,", "ding"],
  ["면접 **1%_→_6%**", "면접을 본 비율도, 일 퍼센트에서, 오 퍼센트포인트 더 높았습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.brS(lt, -9, -9, -9); w.pan(whip(lt, 0, 4320, 5400, .9)); w.laS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["남의 생각을 **잘못_아는_것**도 장벽", "남들의 생각을 잘못 아는 것만으로도, 행동이 막힐 수 있다는 걸 보여 준 논문입니다.", "ding"],
  ["〈잘못 안 **사회_규범**〉", "논문 제목은, 잘못 안 사회 규범, 사우디아라비아에서 집 밖에서 일하는 여성입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "알려 주기만 해도 **바뀐다**", 92);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(2160); w.agS(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
