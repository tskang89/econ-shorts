/* 오늘의 경제 068 — 운동하면 돈을 주면 습관이 될까 (v3: 부엉이 진행자·한 공간 카메라 이동·걱정·세 무리·보상 뒤 출석·누가 바뀌었나·건강 지표)
   논문: Charness, G. & Gneezy, U. (2009) "Incentives to Exercise", Econometrica 77(3): 909–931. doi:10.3982/ECTA7416
   확인(2026-12-25, 원문 PDF 는 네트워크 차단 — RePEc 초록, 검색 스니펫):
   - 한 달 동안 헬스장에 여러 번 가면 돈을 주는 개입의 '개입 뒤' 효과를 연구. 두 실험 모두 대조군보다 개입 뒤 출석이 뚜렷이 늘었다(초록)
   - 무리: 대조군, 25달러만(낮은 보상), 25달러+100달러(높은 보상)(본문 스니펫)
   - 실험 전 주당 방문: 높은 0.60, 낮은 0.70, 대조 0.59회(본문 스니펫)
   - 돈을 받은 사람의 출석은 개입이 끝난 한참 뒤에도 받지 않은 경우의 두 배쯤(워킹페이퍼 초록)
   - 효과는 원래 안 가던 사람에게서 나왔고, 원래 자주 가던 사람은 거의 그대로(워킹페이퍼 초록)
   - 두 번째 실험: 몸무게·허리둘레·맥박 등 건강 지표 개선(검색 요약)
   100달러를 받기 위한 정확한 방문 횟수는 확인 못 해 '여러 번'으로 쓴다. 그래프 크기는 개념 그림. */
Object.assign(EP, {no: 68, style: "v2", title: "운동하면 돈을 준다면", hook: "운동하면 돈을 주면 습관이 될까?",
  bgm: {seed: 168, bpm: 104, mood: "bright"},
  paper: {journal: "Econometrica", year: 2009, authors: "Gary Charness, Uri Gneezy",
          title: "Incentives to Exercise",
          ko: "운동하게 만드는 유인", cite: "77(3): 909–931", url: "https://doi.org/10.3982/ECTA7416"},
  yt: {title: "운동하면 돈을 주면 습관이 될까? 헬스장 실험 #경제 #shorts",
       desc: "운동하면 돈을 준다면, 돈 주기가 끝난 뒤에도 계속 운동할까? 차니스와 그니지는 참가자들을 무작위로 세 무리로 나눴다. 아무 돈도 받지 않는 무리, 한 주 안에 헬스장에 한 번 가면 25달러를 받는 무리, 25달러에 더해 한 달 동안 여러 번 더 가면 100달러를 더 받는 무리다. 실험 전에는 세 무리 모두 일주일에 0.6~0.7번쯤 헬스장에 갔다. 보상이 끝난 뒤에도 100달러 무리는 돈을 받지 않은 경우보다 두 배쯤 자주 갔다. 이 변화는 원래 헬스장에 잘 안 가던 사람들에게서 나왔고, 원래 자주 가던 사람은 거의 달라지지 않았다. 두 번째 실험에서는 몸무게, 허리둘레, 맥박 같은 건강 지표도 좋아졌다. (그래프는 개념 그림이다.)",
       tags: ["경제", "행동경제학", "습관", "운동", "현장실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 5400;                       // 0 헬스장 | 1080 걱정 | 2160 세 무리 | 3240 보상 뒤 | 4320 누가·건강
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#1e2a3e"], [1, "#2e3e58"]]); lg("floor", [[0, "#4a3a2a"], [.2, "#2a2018"], [1, "#0e0a08"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 80; x < WW; x += 360) {S("rect", {x, y: 160, width: 200, height: 260, rx: 8, fill: "#3a4e6e", opacity: .45}, g);
    S("line", {x1: x + 100, y1: 160, x2: x + 100, y2: 420, stroke: "#1e2a3e", "stroke-width": 6, opacity: .5}, g)}   // 창문
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  for (let x = 0; x < WW; x += 120) S("line", {x1: x, y1: 1060, x2: x - 300, y2: H, stroke: "#5a4632", "stroke-width": 2, opacity: .35}, g);   // 마루
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 36, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const ic = (nm, x, y, sz) => {const e = img(w.layer, nm, x, y, sz); e.style.opacity = 0; return e};
  // 0: 헬스장 (훅)
  w.lift = ic("lifter", 540, 880, 330); w.cash = ic("dollar_banknote", 790, 620, 150);
  // 1080: 걱정
  const X = 1080; panel(X, "어떤 학자들의 걱정");
  w.think = ic("thinking_face", X + 540, 640, 200);
  w.wA = lab(X + 540, 760, "돈을 주면 스스로 하려는 마음이 꺾일까?", "#fff", 38);
  w.couch = ic("couch_and_lamp", X + 540, 970, 170);
  w.wB = lab(X + 540, 1030, "보상이 끝나면 더 안 갈 수도", CORAL, 36);
  // 2160: 세 무리
  const Z = 2160; panel(Z, "참가자를 무작위로 세 무리로");
  w.grp = [[Z + 250, "돈 없음", "", GRAY, 0], [Z + 540, "한 번 가면", "25달러", BLUE, 1], [Z + 830, "25달러 +", "더 가면 100달러", GOLD, 5]].map(([x, t1, t2, c, k]) => {
    const p = ic("person_running", x, 720, 170);
    const cs = Array.from({length: k}, (_, i) => ic("dollar_banknote", x + (i % 2 ? 14 : -14), 860 - i * 22, 90));
    return {x, p, cs, t1: lab(x, 930, t1, c, 36), t2: lab(x, 985, t2, c, t2.length > 6 ? 34 : 40)}});
  // 3240: 보상 뒤
  const Q = 3240; panel(Q, "헬스장 방문 (주당)"); concept(Q);
  const by0 = 920, u = 300;
  S("line", {x1: Q + 130, y1: by0, x2: Q + 950, y2: by0, stroke: "#9fb0c8", "stroke-width": 4}, g);
  w.base = S("line", {x1: Q + 130, y1: by0 - .62 * u, x2: Q + 950, y2: by0 - .62 * u, stroke: "#cfd8e6", "stroke-width": 3, "stroke-dasharray": "10 8", opacity: 0}, g);
  w.baseT = lab(Q + 300, by0 - .62 * u - 18, "실험 전: 주 0.6~0.7번", "#cfd8e6", 32);
  w.res = [[Q + 270, "돈 없음", .62, GRAY], [Q + 540, "25달러", .7, BLUE], [Q + 810, "100달러 무리", 1.3, GOLD]].map(([x, t, v, c]) => {
    const bar = S("rect", {x: x - 80, y: by0, width: 160, height: 0, rx: 12, fill: c}, g); return {v, bar, t: lab(x, by0 + 52, t, "#fff", 36)}});
  w.x2 = lab(Q + 810, by0 - 1.3 * u - 30, "두 배쯤", GOLD, 48);
  w.after = lab(Q + 540, 450, "보상이 끝난 뒤", TEAL, 44);
  // 4320: 누가 바뀌었나 + 건강
  const R = 4320; panel(R, "누가 바뀌었나");
  w.who = [[R + 290, "couch", "원래 안 가던 사람", "↑ 크게 늘었다", GOLD], [R + 790, "lifter", "원래 자주 가던 사람", "거의 그대로", GRAY]].map(([x, nm, t, v, c]) => ({
    e: ic(nm, x, 640, 170), t: lab(x, 700, t, "#fff", 34), v: lab(x, 760, v, c, 42)}));
  w.hT = lab(R + 540, 870, "두 번째 실험: 건강 지표도 좋아짐", TEAL, 38);
  w.health = [["scale", "몸무게"], ["straight_ruler", "허리둘레"], ["red_heart", "맥박"]].map(([nm, t], i) => {const x = R + 290 + i * 250;
    return {e: ic(nm, x, 990, 90), t: lab(x, 1035, t, "#cfd8e6", 30)}});
  // 앞쪽(흐린) 덤벨 받침: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 880) {S("rect", {x: x + 60, y: 1620, width: 340, height: 24, rx: 10, fill: "#6a6a7a"}, fs);
    S("rect", {x: x + 40, y: 1580, width: 40, height: 104, rx: 10, fill: "#3a3a48"}, fs); S("rect", {x: x + 380, y: 1580, width: 40, height: 104, rx: 10, fill: "#3a3a48"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {w.lift.style.opacity = P(lt, t0, .3); imgAt(w.lift, 540, 880 - 14 * Math.abs(Math.sin(lt * 2.6)) * (lt > t0 ? 1 : 0), 1, 0);
    w.cash.style.opacity = P(lt, t0 + .6, .3); imgAt(w.cash, 790, 620 + 10 * Math.sin(lt * 2), 1, Math.sin(lt * 1.5) * 8)};
  w.worS = (lt, t0, tB) => {w.think.style.opacity = P(lt, t0, .3); w.wA.setAttribute("opacity", P(lt, t0 + .5, .3));
    w.couch.style.opacity = P(lt, tB, .3); w.wB.setAttribute("opacity", P(lt, tB + .3, .3))};
  w.grpS = (lt, tg) => {w.grp.forEach((gp, j) => {const a = tg[j]; gp.p.style.opacity = P(lt, a, .3); gp.t1.setAttribute("opacity", P(lt, a + .3, .3)); gp.t2.setAttribute("opacity", P(lt, a + .6, .3));
      gp.cs.forEach((c, i) => {const b = a + .7 + i * .12; c.style.opacity = P(lt, b, .15); imgAt(c, gp.x + (i % 2 ? 14 : -14), 860 - i * 22 - 50 * (1 - ease((lt - b) / .3)), 1, 0)})})};
  w.resS = (lt, tB, tA, tX) => {w.base.setAttribute("opacity", P(lt, tB, .3)); w.baseT.setAttribute("opacity", P(lt, tB, .3) * (1 - P(lt, tX, .3)));
    w.after.setAttribute("opacity", P(lt, tA, .3));
    w.res.forEach((b, i) => {const a = i < 2 ? tA + .3 + i * .3 : tX, h = u * b.v * ease((lt - a) / .8); b.bar.setAttribute("y", by0 - h); b.bar.setAttribute("height", h);
      b.t.setAttribute("opacity", P(lt, tA + .3, .3))});
    w.x2.setAttribute("opacity", P(lt, tX + .8, .3))};
  w.whoS = (lt, tA, tB, tH) => {w.who.forEach((o, i) => {const a = i ? tB : tA; o.e.style.opacity = P(lt, a, .3); o.t.setAttribute("opacity", P(lt, a, .3)); o.v.setAttribute("opacity", P(lt, a + .6, .3))});
    w.hT.setAttribute("opacity", P(lt, tH, .3)); w.health.forEach((h, i) => {h.e.style.opacity = P(lt, tH + .5 + i * .4, .3); h.t.setAttribute("opacity", P(lt, tH + .5 + i * .4, .3))})};
  w.hookS(-99, 99); w.worS(-99, 99, 99); w.grpS(-99, [99, 99, 99]); w.resS(-99, 99, 99, 99); w.whoS(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["운동하면 돈을 주면 **습관**이 될까?", "운동하면 돈을 준다면, 운동이 습관이 될까요?", "pop"],
  ["2009년 **Econometrica** 논문", "이천구 년, 경제학 학술지인, 이코노메트리카에 실렸습니다."],
  ["저자: 차니스·그니지_교수", "저자는, 게리 차니스 교수와, 유리 그니지 교수입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "돈 → **운동 습관**?", 96);
    c.j = kin(hud, 120, "**2009** · Econometrica", 80);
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

/* 2. 걱정 */
scene({id: "worry", lines: [
  ["돈을 주면 오히려 **의욕이_꺾일까**?", "어떤 학자들은 걱정했습니다. 돈을 주면, 스스로 하려는 마음이 오히려 꺾이지 않을까?", "whoosh@0.1"],
  ["보상이 끝나면 **더_안_갈** 수도", "보상이 끝나면, 오히려 더 안 갈 수도 있으니까요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.worS(lt, .8, L[1] + .2);
    c.o.up(lt, {mood: "skeptical", look: [.7, -.6]});
  }
});

/* 3. 실험 설계 */
scene({id: "design", lines: [
  ["참가자를 무작위로 **세_무리**로", "연구팀은, 참가자들을 무작위로 골라, 세 무리로 나눴습니다.", "whoosh@0.1"],
  ["① 아무 돈도 **없음**", "첫째 무리는, 돈을 전혀 받지 않았습니다."],
  ["② 한 주에 한 번 가면 **25달러**", "둘째 무리는, 한 주 안에 헬스장에 한 번 가면, 이십오 달러를 받았죠.", "coin"],
  ["③ 25달러 + 한 달 동안 더 가면 **100달러**", "셋째 무리는, 이십오 달러에 더해, 한 달 동안 여러 번 더 가면, 백 달러를 더 받았습니다.", "coin"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.worS(lt, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.grpS(lt, [L[1] + .2, L[2] + .2, L[3] + .2]);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "result", lines: [
  ["실험 전: 세 무리 모두 주 **0.6~0.7번**", "실험 전에는, 세 무리 모두, 일주일에 영 점 육 번에서 칠 번쯤, 헬스장에 갔습니다.", "whoosh@0.1"],
  ["핵심은 돈 주기가 **끝난_뒤**", "핵심은, 돈 주기가 끝난 뒤였습니다."],
  ["100달러 무리: 끝난 뒤에도 **두_배쯤**", "백 달러 무리는, 보상이 끝난 뒤에도, 돈을 받지 않은 경우보다, 두 배쯤 자주 갔습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.grpS(lt, [-9, -9, -9]); w.pan(whip(lt, 0, 2160, 3240, .9)); w.resS(lt, 1.0, L[1] + .2, L[2] + .3);
    c.o.up(lt, {mood: lt > L[2] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 누가 바뀌었나 */
scene({id: "who", lines: [
  ["변화는 원래 **안_가던_사람**에게서", "이 변화는, 원래 헬스장에 잘 안 가던 사람들에게서 나왔고,", "whoosh@0.1"],
  ["원래 자주 가던 사람은 **거의_그대로**", "원래 자주 가던 사람은, 거의 달라지지 않았습니다.", "pop"],
  ["두 번째 실험: **건강_지표**도 좋아졌다", "두 번째 실험에서는, 몸무게와 허리둘레, 맥박 같은 건강 지표도 좋아졌습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.resS(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.whoS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["한 달의 보상이 **습관의_씨앗**", "한 달 동안의 보상이, 운동 습관의 씨앗이 될 수 있다는 걸 보여 준 논문입니다.", "ding"],
  ["〈운동하게 만드는 **유인**〉", "논문 제목은, 운동하게 만드는 유인입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "보상 한 달 → **습관**", 100);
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
