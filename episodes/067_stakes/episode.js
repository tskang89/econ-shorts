/* 오늘의 경제 067 — 상여금을 크게 주면 일을 더 잘할까 (v3: 부엉이 진행자·한 공간 카메라 이동·인도 실험·세 무리 상금·성적·MIT 자판 대 덧셈)
   논문: Ariely, D., Gneezy, U., Loewenstein, G. & Mazar, N. (2009) "Large Stakes and Big Mistakes",
         Review of Economic Studies 76(2): 451–469. (보스턴 연준 WP 05-11)
   확인(2026-12-24, 원문 PDF 는 네트워크 차단 — RePEc 초록, 검색 스니펫):
   - 미국과 인도에서 성과급을 작은 수준부터 평소 보수에 비해 아주 큰 수준까지 바꿔 가며 실험. 아주 높은 보상은 성과를 떨어뜨렸다(예외 있음)(초록)
   - 인도 마두라이(나라야난 대학 연구 조교), 참가자 87명, 과녁에 공 던지기·숫자 외우기 등 게임 6가지(본문 스니펫)
   - 세 무리 무작위 배정: 상금 작음·중간·아주 큼(6게임 모두)(본문 스니펫)
   - 큰 상금 무리의 한 게임 최대 상금 400루피 ≈ 시골 평균 월 소비 지출(본문 스니펫)
   - MIT 학생 실험: 자판 누르기는 상금이 클수록 성적↑, 덧셈은 상금이 클수록 성적↓(본문 스니펫)
   작은·중간 상금 금액, 성적 숫자는 확인 못 해 쓰지 않음. 그래프 크기는 개념 그림. */
Object.assign(EP, {no: 67, style: "v2", title: "상여금을 크게 주면", hook: "상여금을 크게 주면 일을 더 잘할까?",
  bgm: {seed: 167, bpm: 100, mood: "bright"},
  paper: {journal: "Review of Economic Studies", year: 2009, authors: "Dan Ariely, Uri Gneezy, George Loewenstein, Nina Mazar",
          title: "Large Stakes and Big Mistakes",
          ko: "큰 판돈, 큰 실수", cite: "76(2): 451–469", url: "https://ideas.repec.org/a/oup/restud/v76y2009i2p451-469.html"},
  yt: {title: "상여금을 크게 주면 일을 더 잘할까? 인도 실험 #경제 #shorts",
       desc: "보상을 크게 걸면 사람들은 더 잘할까? 애리얼리, 그니지, 로웬스타인, 마자르는 인도 마두라이에서 참가자 87명에게 과녁에 공 던지기, 숫자 외우기 같은 게임 여섯 가지를 시켰다. 잘하면 상금을 주는데, 참가자를 무작위로 상금이 작은 무리, 중간인 무리, 아주 큰 무리로 나눴다. 가장 큰 무리는 한 게임에 최대 400루피, 그 지역 시골의 한 달 소비에 가까운 돈을 받을 수 있었다. 결과는 작은 상금과 중간 상금 무리가 비슷했고, 아주 큰 상금 무리는 오히려 성적이 떨어졌다. 미국 MIT 학생 실험에서는 단순히 자판을 누르는 일은 상금이 클수록 잘했지만, 머리를 쓰는 덧셈은 상금이 클수록 못했다. 보상이 클수록 늘 좋은 것은 아니다. (그래프는 개념 그림이다.)",
       tags: ["경제", "행동경제학", "성과급", "인센티브", "현장실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 5400;                       // 0 상금 | 1080 인도 실험 | 2160 세 무리 | 3240 결과 | 4320 MIT
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#3a2a24"], [1, "#5a3e30"]]); lg("floor", [[0, "#5a4430"], [.2, "#2e2218"], [1, "#0e0a08"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 0; x < WW; x += 180) S("path", {d: `M${x} 1060 L${x + 90} 980 L${x + 180} 1060 Z`, fill: "#6e4a34", opacity: .35}, g);   // 벽 무늬
  for (let x = 60; x < WW; x += 540) {S("circle", {cx: x, cy: 150, r: 22, fill: "#ffcf7a", opacity: .8}, g); S("circle", {cx: x, cy: 150, r: 60, fill: "#ffcf7a", opacity: .12}, g)}   // 등불
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 34, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const coins = (x, k, by, s) => Array.from({length: k}, (_, i) => {const e = img(w.layer, "coin", x + (i % 2 ? 6 : -6), by - i * 26 * s, 90 * s); e.style.opacity = 0; return e});
  // 0: 상금 (훅)
  w.bag = img(w.layer, "money_bag", 540, 820, 340); w.bag.style.opacity = 0;
  w.q = lab(540, 930, "상금 ↑ → 성적 ↑ ?", GOLD, 56);
  // 1080: 인도 실험
  const X = 1080; panel(X, "인도 마두라이의 실험");
  w.temple = img(w.layer, "hindu_temple", X + 540, 640, 210); w.temple.style.opacity = 0;
  w.n87 = lab(X + 540, 720, "참가자 87명 · 게임 6가지", "#fff", 40);
  w.games = [["bullseye", "공 던지기"], ["input_numbers", "숫자 외우기"], ["brain", "그 밖의 게임"]].map(([nm, t], i) => {
    const x = X + 250 + i * 290, e = img(w.layer, nm, x, 930, 130); e.style.opacity = 0; return {e, t: lab(x, 995, t, TEAL, 38)}});
  // 2160: 세 무리
  const Z = 2160; panel(Z, "잘하면 상금 — 세 무리로 무작위");
  w.grp = [[Z + 250, "작은 상금", 1, GRAY], [Z + 540, "중간 상금", 4, BLUE], [Z + 830, "아주 큰 상금", 12, GOLD]].map(([x, t, k, c]) => ({
    x, cs: coins(x, k, 960, 1), t: lab(x, 1018, t, c, 38)}));
  w.big = lab(Z + 540, 470, "한 게임 최대 400루피", GOLD, 48);
  w.big2 = lab(Z + 540, 530, "≈ 그 지역 시골의 한 달 소비", "#fff", 36);
  ST(g, Z + 190, 600, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  // 3240: 결과
  const Q = 3240; panel(Q, "게임 성적"); concept(Q);
  const by0 = 930;
  w.res = [[Q + 250, "작은 상금", .62, GRAY], [Q + 540, "중간 상금", .64, BLUE], [Q + 830, "아주 큰 상금", .36, GOLD]].map(([x, t, v, c]) => {
    const bar = S("rect", {x: x - 80, y: by0, width: 160, height: 0, rx: 12, fill: c}, g); return {v, bar, t: lab(x, by0 + 52, t, "#fff", 38)}});
  S("line", {x1: Q + 130, y1: by0, x2: Q + 950, y2: by0, stroke: "#9fb0c8", "stroke-width": 4}, g);
  w.sim = lab(Q + 395, 450, "비슷", TEAL, 44);
  w.down = lab(Q + 830, 560, "오히려 ↓", RED, 48);
  w.sweat = img(w.layer, "anxious_face_with_sweat", Q + 830, 700, 120); w.sweat.style.opacity = 0;
  // 4320: MIT
  const R = 4320; panel(R, "미국 MIT 학생 실험"); concept(R);
  w.kb = img(w.layer, "keyboard", R + 290, 620, 170); w.kb.style.opacity = 0;
  w.ab = img(w.layer, "abacus", R + 790, 620, 170); w.ab.style.opacity = 0;
  w.kbT = lab(R + 290, 680, "자판 누르기", BLUE, 40); w.abT = lab(R + 790, 680, "덧셈 문제", CORAL, 40);
  const mini = (cx, up, c) => {const gg = S("g", {opacity: 0}, g);
    S("line", {x1: cx - 160, y1: 960, x2: cx + 160, y2: 960, stroke: "#9fb0c8", "stroke-width": 4}, gg);
    S("line", {x1: cx - 160, y1: 960, x2: cx - 160, y2: 740, stroke: "#9fb0c8", "stroke-width": 4}, gg);
    const p = S("path", {d: up ? `M${cx - 140} 930 L${cx + 140} 770` : `M${cx - 140} 770 L${cx + 140} 930`, stroke: c, "stroke-width": 9, "stroke-linecap": "round", fill: "none"}, gg);
    ST(gg, cx, 1005, "상금 →", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"});
    ST(gg, cx - 165, 725, "성적", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"}); return gg};
  w.mkb = mini(R + 290, true, BLUE); w.mab = mini(R + 790, false, CORAL);
  w.kbV = lab(R + 290, 780, "↑", BLUE, 60); w.abV = lab(R + 790, 780, "↓", CORAL, 60);
  // 앞쪽(흐린) 화분: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 880) {S("path", {d: `M${x + 80} 1600 L${x + 300} 1600 L${x + 270} 1760 L${x + 110} 1760 Z`, fill: "#8a5a3a"}, fs);
    S("ellipse", {cx: x + 190, cy: 1560, rx: 140, ry: 70, fill: "#3a6a3a"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {w.bag.style.opacity = P(lt, t0, .3); imgAt(w.bag, 540, 820 - 12 * Math.abs(Math.sin(lt * 2.2)) * (lt > t0 ? 1 : 0), lerp(.7, 1, spr((lt - t0) / .7)), 0);
    w.q.setAttribute("opacity", P(lt, t0 + .6, .3))};
  w.indS = (lt, t0, tN, tG) => {w.temple.style.opacity = P(lt, t0, .3); w.n87.setAttribute("opacity", P(lt, tN, .3));
    w.games.forEach((gm, i) => {gm.e.style.opacity = P(lt, tG + i * .3, .3); gm.t.setAttribute("opacity", P(lt, tG + i * .3, .3))})};
  w.grpS = (lt, t0, tB) => {w.grp.forEach((gp, j) => {gp.t.setAttribute("opacity", P(lt, t0 + j * .4, .3));
      gp.cs.forEach((c, i) => {const a = t0 + j * .4 + i * .07; c.style.opacity = P(lt, a, .15); imgAt(c, gp.x + (i % 2 ? 6 : -6), 960 - i * 26 - 60 * (1 - ease((lt - a) / .3)), 1, 0)})});
    w.big.setAttribute("opacity", P(lt, tB, .3)); w.big2.setAttribute("opacity", P(lt, tB + 1.4, .3))};
  w.resS = (lt, t0, tS, tD) => {w.res.forEach((b, i) => {const a = i < 2 ? t0 + i * .3 : tD, h = 520 * b.v * ease((lt - a) / .8);
      b.bar.setAttribute("y", by0 - h); b.bar.setAttribute("height", h); b.t.setAttribute("opacity", P(lt, t0, .3))});
    w.sim.setAttribute("opacity", P(lt, tS, .3)); w.down.setAttribute("opacity", P(lt, tD + .8, .3)); w.sweat.style.opacity = P(lt, tD + 1.2, .3)};
  w.mitS = (lt, t0, tK, tA) => {w.kb.style.opacity = w.ab.style.opacity = P(lt, t0, .3); w.kbT.setAttribute("opacity", P(lt, t0, .3)); w.abT.setAttribute("opacity", P(lt, t0, .3));
    w.mkb.setAttribute("opacity", P(lt, tK, .3)); w.kbV.setAttribute("opacity", P(lt, tK + .6, .3));
    w.mab.setAttribute("opacity", P(lt, tA, .3)); w.abV.setAttribute("opacity", P(lt, tA + .6, .3))};
  w.hookS(-99, 99); w.indS(-99, 99, 99, 99); w.grpS(-99, 99, 99); w.resS(-99, 99, 99, 99); w.mitS(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["상여금을 **크게** 주면 더 잘할까?", "상여금을 아주 크게 주면, 일을 더 잘할까요?", "pop"],
  ["2009년 **REStud** 논문", "이천구 년, 경제학 학술지인, 리뷰 오브 이코노믹 스터디스에 실렸습니다."],
  ["저자: 애리얼리 교수 등 **네_명**", "댄 애리얼리 교수를 비롯한, 네 명의 연구자가 썼습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "상금 ↑ = **성적 ↑**?", 96);
    c.j = kin(hud, 120, "**2009** · REStud", 84);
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

/* 2. 인도 실험 */
scene({id: "india", lines: [
  ["인도 남부 **마두라이**에서 실험", "연구팀은, 인도 남부의 도시 마두라이에서 실험을 했습니다.", "whoosh@0.1"],
  ["참가자 **87명**, 게임 **6가지**", "참가자 팔십칠 명이, 여섯 가지 게임을 했죠."],
  ["과녁에 공 던지기, **숫자_외우기** 등", "과녁에 공 던지기, 숫자 외우기 같은 게임이었습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.indS(lt, .8, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 세 무리 */
scene({id: "groups", lines: [
  ["잘하면 상금 — **세_무리**로 무작위", "잘하면 상금을 주는데, 참가자를 무작위로 세 무리로 나눴습니다.", "whoosh@0.1"],
  ["상금이 **작은**·**중간**·**아주_큰** 무리", "상금이 작은 무리, 중간인 무리, 그리고 아주 큰 무리입니다.", "coin"],
  ["가장 큰 무리: 한 게임 최대 **400루피**", "가장 큰 무리는, 한 게임에서 최대 사백 루피를 받을 수 있었습니다.", "pop"],
  ["그 지역 시골의 **한_달_소비**에 가까운 돈", "그 지역 시골 사람들의, 한 달 소비에 가까운 돈이었죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.indS(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.grpS(lt, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[3] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "result", lines: [
  ["결과: 작은·중간 상금 무리는 **비슷**", "결과를 보면, 작은 상금과 중간 상금 무리는, 성적이 비슷했습니다.", "whoosh@0.1"],
  ["아주 큰 상금 무리는 **오히려_떨어졌다**", "그런데 아주 큰 상금을 건 무리는, 오히려 성적이 떨어졌습니다.", "ding"],
  ["너무 큰 돈이 주는 **부담**", "연구팀은, 너무 큰 돈이 주는 부담 때문으로 봤습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.grpS(lt, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.resS(lt, 1.0, L[0] + 2.6, L[1] + .3);
    c.o.up(lt, {mood: lt > L[1] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. MIT */
scene({id: "mit", lines: [
  ["미국 **MIT** 학생들로도 실험", "미국 엠아이티 학생들로도 실험했습니다.", "whoosh@0.1"],
  ["단순한 **자판_누르기**: 상금 ↑ → 성적 ↑", "단순히 자판을 누르는 일은, 상금이 클수록 잘했지만,", "pop"],
  ["머리 쓰는 **덧셈**: 상금 ↑ → 성적 ↓", "머리를 써야 하는 덧셈 문제는, 상금이 클수록 오히려 못했습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.resS(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.mitS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["보상이 **클수록 좋은** 건 아니다", "보상이 클수록, 항상 좋은 건 아니라는 걸 보여 준 논문입니다.", "ding"],
  ["〈큰_판돈, **큰_실수**〉", "논문 제목은, 큰 판돈, 큰 실수입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "큰 보상 ≠ **큰 성과**", 100);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(3240); w.resS(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
