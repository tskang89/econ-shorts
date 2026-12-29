/* 오늘의 경제 072 — 돈 말고 무엇이 사람을 움직일까 (v3: 부엉이 진행자·한 공간 카메라 이동·a-b 키·전문가 예측·심리 동기·아주 적은 돈)
   논문: DellaVigna, S. & Pope, D. (2018) "What Motivates Effort? Evidence and Expert Forecasts", Review of Economic Studies 85(2): 1029–1069.
   확인(2026-12-29, 원문은 네트워크 차단 — NBER w22193·RePEc 초록, CEPR 칼럼·후속 논문 검색 스니펫):
   - 아마존 메커니컬 터크 참가자 약 1만 명(판본마다 9,800/9,861, 후속 논문 'nearly 10,000'), 10분 동안 'a'와 'b' 키를 번갈아 눌러 a-b 한 번에 1점
   - 처치 18가지: 보통의 돈 보상, 사회적 선호·준거 의존 등 행동 요인, 심리학의 비금전 동기
   - 전문가 314명에게 연락해 208명이 전체 예측 제출(결과 보기 전, 사전 등록)
   - 심리적 동기 3가지가 무보상 대비 노력 15~21% 증가 / 심리적 동기는 효과가 있었지만 돈 보상보다는 약함
   - 아주 적은 보상: 전문가 평균 12% 감소(밀어내기) 예측 → 실제는 무보상보다 24% 더 노력, 밀어내기 없음
   돈 보상 막대는 개념 그림(구체 수치 쓰지 않음). */
Object.assign(EP, {no: 72, style: "v2", title: "돈 말고 무엇이 움직일까", hook: "돈 말고 무엇이 사람을 열심히 하게 할까?",
  bgm: {seed: 172, bpm: 102, mood: "bright"},
  paper: {journal: "Review of Economic Studies", year: 2018, authors: "Stefano DellaVigna · Devin Pope",
          title: "What Motivates Effort? Evidence and Expert Forecasts",
          ko: "무엇이 노력을 이끄는가? 증거와 전문가 예측", cite: "85(2): 1029–1069", url: "https://econpapers.repec.org/RePEc:oup:restud:v:85:y:2018:i:2:p:1029-1069."},
  yt: {title: "돈 말고 무엇이 사람을 열심히 하게 할까? 1만 명 실험과 전문가 예측 #경제 #shorts",
       desc: "델라비냐와 포프는 온라인 참가자 약 1만 명에게 10분 동안 키보드의 a와 b를 번갈아 누르게 했다. 18가지 조건에서 돈, 기부, 비교 같은 동기를 바꿔 가며 얼마나 열심히 누르는지 쟀다. 결과를 보기 전에 전문가 208명이 미리 예측했다. 심리적 동기도 효과가 있어서, 아무 보상이 없을 때보다 15~21% 더 열심히 했지만 돈 보상만큼은 아니었다. 가장 크게 빗나간 예측은 아주 적은 돈이었다. 전문가들은 쥐꼬리만 한 돈이 의욕을 평균 12% 떨어뜨릴 거라고 봤지만, 실제로는 무보상보다 24% 더 열심히 했다. (돈 보상 막대는 개념 그림이다.)",
       tags: ["경제", "행동경제학", "동기", "인센티브", "전문가예측", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 5400;                       // 0 책상 | 1080 a-b 키 | 2160 전문가 | 3240 심리 동기 | 4320 아주 적은 돈
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#141c34"], [1, "#2a2448"]]); lg("floor", [[0, "#3a2c4a"], [.2, "#221a2e"], [1, "#0a080e"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  const r = rng(72);
  for (let i = 0; i < 70; i++) {const x = r() * WW, y = 60 + r() * 220; S("rect", {x, y, width: 40 + r() * 60, height: 8, rx: 4, fill: [BLUE, TEAL, GOLD][i % 3], opacity: .12 + r() * .15}, g)}   // 화면 빛 줄
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 36, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const ic = (nm, x, y, sz) => {const e = img(w.layer, nm, x, y, sz); e.style.opacity = 0; return e};
  // 0: 훅
  w.pc = ic("desktop_computer", 420, 860, 300); w.coin0 = ic("coin", 780, 760, 130); w.heart0 = ic("red_heart", 800, 960, 120); w.qm = lab(640, 620, "?", GOLD, 150);
  // 1080: a-b 키
  const X = 1080; panel(X, "10분 동안 a, b 번갈아 누르기");
  w.keys = [["a", X + 400], ["b", X + 680]].map(([t, x]) => {const gg = S("g", {opacity: 0}, g);
    const k = S("rect", {x: x - 100, y: 450, width: 200, height: 200, rx: 28, fill: "#e8ecf4", stroke: "#9aa4b8", "stroke-width": 8}, gg);
    ST(gg, x, 590, t, {"font-size": 120, "font-weight": 900, fill: "#10182a"}); return {gg, k}});
  w.score = ST(g, X + 540, 760, "", {"font-size": 56, "font-weight": 900, fill: GOLD, ...halo});
  w.n = lab(X + 540, 850, "온라인 참가자 약 1만 명", "#fff", 40);
  w.tiles = Array.from({length: 18}, (_, i) => S("rect", {x: X + 150 + (i % 9) * 88, y: 880 + Math.floor(i / 9) * 62, width: 72, height: 50, rx: 10, fill: [GOLD, CORAL, TEAL][Math.floor(i / 6)], opacity: 0}, g));
  w.tl = lab(X + 540, 1048, "18가지 조건: 돈 · 기부 · 비교 · 칭찬 …", "#fff", 32);
  // 2160: 전문가
  const Z = 2160; panel(Z, "결과 보기 전, 전문가 예측");
  w.ex = Array.from({length: 15}, (_, i) => ic("teacher", Z + 200 + (i % 5) * 170, 540 + Math.floor(i / 5) * 160, 120));
  w.exT = lab(Z + 540, 1010, "전문가 208명이 미리 예측", GOLD, 42);
  // 3240: 심리 동기
  const Q = 3240; panel(Q, "아무 보상 없을 때 = 100"); concept(Q);
  const by = 930, bw = 220, hs = 2.6;
  S("line", {x1: Q + 130, y1: by, x2: Q + 950, y2: by, stroke: "#9fb0c8", "stroke-width": 4}, g);
  w.qb = [["보상 없음", 100, GRAY, Q + 260, "100"], ["심리적 동기", 121, TEAL, Q + 540, "115~121"], ["돈 보상", 160, GOLD, Q + 820, "더 큼"]].map(([t, v, c, x, vt]) => ({
    bar: S("rect", {x: x - bw / 2, y: by, width: bw, height: 0, rx: 12, fill: c}, g), v, x,
    t: lab(x, by + 52, t, "#fff", 36), val: lab(x, 0, vt, c, 44)}));
  w.band = S("rect", {x: Q + 540 - bw / 2, y: by - 121 * hs * .4, width: bw, height: 0, fill: "#10182a", opacity: 0}, g);   // (미사용 자리)
  // 4320: 아주 적은 돈
  const R = 4320; panel(R, "아주 적은 돈을 주면?");
  w.coin = ic("coin", R + 540, 470, 90);
  const cy = 720, sc = 11;
  S("line", {x1: R + 540, y1: 560, x2: R + 540, y2: 900, stroke: "#9fb0c8", "stroke-width": 4}, g);
  w.fb = [["전문가 예측", -12, CORAL, 640, "−12%"], ["실제 결과", 24, GREEN, 820, "+24%"]].map(([t, v, c, y, vt]) => ({
    bar: S("rect", {x: R + 540, y: y - 40, width: 0, height: 80, rx: 12, fill: c}, g), v, y,
    t: lab(v < 0 ? R + 760 : R + 330, y + 14, t, "#fff", 38), val: lab(0, y + 16, vt, c, 46)}));
  w.base = lab(R + 540, 950, "(보상 없을 때와 비교)", "#9fb0c8", 32);
  w.miss = lab(R + 540, 1010, "가장 크게 빗나간 예측", GOLD, 42);
  // 앞쪽(흐린) 의자 등받이: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 620) {S("rect", {x: x + 60, y: 1560, width: 300, height: 200, rx: 60, fill: "#4a3a6a", opacity: .6}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {w.pc.style.opacity = P(lt, t0, .3); w.coin0.style.opacity = P(lt, t0 + .4, .3); w.heart0.style.opacity = P(lt, t0 + .6, .3);
    imgAt(w.heart0, 800, 960, 1 + .08 * Math.sin(lt * 6), 0); w.qm.setAttribute("opacity", P(lt, t0 + .9, .3))};
  w.keyS = (lt, t0, tN, tT) => {w.keys.forEach((k, i) => {k.gg.setAttribute("opacity", P(lt, t0, .3));
      const on = lt > t0 + .3 && Math.floor((lt - t0) * 6) % 2 === i; k.k.setAttribute("fill", on ? GOLD : "#e8ecf4")});
    const pts = lt > t0 + .3 ? Math.floor((lt - t0 - .3) * 3) : -1; w.score.textContent = pts >= 0 ? `${pts}점` : "";
    w.n.setAttribute("opacity", P(lt, tN, .3)); w.tiles.forEach((t, i) => t.setAttribute("opacity", .9 * P(lt, tT + i * .04, .2))); w.tl.setAttribute("opacity", P(lt, tT + .5, .3))};
  w.exS = (lt, t0, tT) => {w.ex.forEach((e, i) => e.style.opacity = P(lt, t0 + i * .05, .2)); w.exT.setAttribute("opacity", P(lt, tT, .3))};
  w.qbS = (lt, ta, tb, tc) => {w.qb.forEach((b, i) => {const a = [ta, tb, tc][i], h = b.v * hs * ease((lt - a) / .8);
      b.bar.setAttribute("y", by - h); b.bar.setAttribute("height", h); b.t.setAttribute("opacity", P(lt, a, .3));
      b.val.setAttribute("y", by - h - 18); b.val.setAttribute("opacity", P(lt, a + .6, .3))})};
  w.fbS = (lt, t0, ta, tb, tM) => {w.coin.style.opacity = P(lt, t0, .3); w.base.setAttribute("opacity", P(lt, ta, .3));
    w.fb.forEach((b, i) => {const a = i ? tb : ta, wd = Math.abs(b.v) * sc * ease((lt - a) / .8);
      b.bar.setAttribute("x", b.v < 0 ? R0 - wd : R0); b.bar.setAttribute("width", wd); b.t.setAttribute("opacity", P(lt, a, .3));
      b.val.setAttribute("x", b.v < 0 ? R0 - wd - 64 : R0 + wd + 64); b.val.setAttribute("opacity", P(lt, a + .6, .3))});
    w.miss.setAttribute("opacity", P(lt, tM, .3))};
  const R0 = R + 540;
  w.hookS(-99, 99); w.keyS(-99, 99, 99, 99); w.exS(-99, 99, 99); w.qbS(-99, 99, 99); w.fbS(-99, 99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["돈 말고 무엇이 **열심히** 하게 할까?", "돈 말고, 무엇이 사람을 열심히 하게 만들까요?", "pop"],
  ["2018년 **REStud** 논문", "이천십팔 년, 경제학 학술지인, 리뷰 오브 이코노믹 스터디스에 실렸습니다."],
  ["저자: 델라비냐 · 포프", "저자는, 경제학자 스테파노 델라비냐와, 데빈 포프입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "돈 말고 **무엇이**?", 100);
    c.j = kin(hud, 120, "**2018** · REStud", 84);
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

/* 2. 실험 */
scene({id: "task", lines: [
  ["10분 동안 **a와_b**를 번갈아", "연구팀은, 온라인 참가자 약 만 명에게, 십 분 동안, 키보드의 에이와 비를 번갈아 누르게 했습니다.", "whoosh@0.1"],
  ["한 번 오갈 때마다 **1점**", "에이와 비를 한 번씩 누르면, 점수가 일 점 올라갑니다."],
  ["**18가지** 조건으로 동기를 바꿨다", "그리고 열여덟 가지 조건으로, 돈, 기부, 남과 비교하기 같은 동기를 바꿔 가며, 얼마나 열심히 누르는지 쟀습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 8))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.keyS(lt, .8, 2.4, L[2] + .3);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 전문가 */
scene({id: "experts", lines: [
  ["결과 보기 전, **전문가_208명**이 예측", "결과를 보기 전에, 경제학자 같은 이백팔명의 전문가가, 결과를 미리 예측했습니다.", "whoosh@0.1"],
  ["전문가 예측은 **얼마나_맞았을까**?", "과연 전문가들의 예측은, 얼마나 맞았을까요?", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.keyS(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.exS(lt, .8, 1.8);
    c.o.up(lt, {mood: lt > L[1] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 4. 심리 동기 */
scene({id: "psych", lines: [
  ["**심리적_동기**도 효과가 있었다", "먼저, 돈이 아닌 심리적 동기도, 효과가 있었습니다.", "whoosh@0.1"],
  ["보상 없을 때보다 **15~21%** 더", "아무 보상이 없을 때보다, 십오에서 이십일 퍼센트 더 열심히 눌렀죠.", "ding"],
  ["하지만 **돈_보상**만큼은 아니었다", "하지만, 돈 보상만큼 효과가 크지는 않았습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.exS(lt, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.qbS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 5. 아주 적은 돈 */
scene({id: "lowpay", lines: [
  ["가장 크게 빗나간 예측: **아주_적은_돈**", "가장 크게 빗나간 예측은, 아주 적은 돈을 줄 때였습니다.", "whoosh@0.1"],
  ["전문가: 의욕이 **12%** 줄 것", "전문가들은, 쥐꼬리만 한 돈이, 오히려 의욕을 평균 십이 퍼센트 떨어뜨릴 거라고 봤죠."],
  ["실제: 보상 없을 때보다 **24%** 더", "하지만 실제로는, 아무 보상이 없을 때보다, 이십사 퍼센트 더 열심히 했습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.qbS(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.fbS(lt, .9, L[1] + .2, L[2] + .2, 1.4);
    c.o.up(lt, {mood: lt > L[2] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["전문가 감보다 **실험**으로 확인", "전문가의 감도 빗나갈 수 있으니, 실험으로 확인해야 한다는 걸 보여 준 논문입니다.", "ding"],
  ["〈무엇이 **노력을_이끄는가**?〉", "논문 제목은, 무엇이 노력을 이끄는가, 증거와 전문가 예측입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "예측보다 **실험**", 100);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(4320); w.fbS(lt, -9, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
