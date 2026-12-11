/* 오늘의 경제 055 — 벌을 줄 수 있게 했더니 (v3: 부엉이 진행자·한 공간 카메라 이동·탁자와 공동 금고·동전 흐름·회차 그래프·벌점)
   논문: Fehr, E. & Gächter, S. (2000) "Cooperation and Punishment in Public Goods Experiments",
         American Economic Review 90(4): 980–994. doi:10.1257/aer.90.4.980
   확인(2026-12-12, 원문 PDF는 이 세션에서 막힘 — IDEAS/EconPapers 서지, CESifo·취리히대 작업 논문 초록 스니펫, MIT 강의 슬라이드(Fehr), IZA 강의 슬라이드):
   - 4명 한 조, 각자 20 토큰, 공동 계좌 1토큰마다 조원 모두에게 0.4씩 (강의 슬라이드: n=4, y=20, α=0.4)
   - 10회 반복. 같은 조 유지(파트너) / 매번 조가 바뀜(낯선 사람)
   - 처벌 없으면 평균 기여가 완전 무임승차 쪽으로 수렴
   - 처벌 단계: 벌점 1점마다 상대의 1단계 수익 10% 감소, 벌주는 사람도 비용을 냄, 물질적 이득 없음
   - 평균보다 적게 낼수록 더 세게 처벌받음
   - 처벌이 있으면 평균 기여가 줄지 않거나 오히려 늘고, 거의 완전한 협력까지 유지(작업 논문 초록·요약)
   - 다시 만날 일 없는 낯선 사람 조건에서도 처벌이 나타남
   그래프 곡선은 개념 그림(회차별 실제 평균 수치는 확인 못 해 쓰지 않음). 벌주는 비용의 정확한 크기도 쓰지 않음. 32 는 설계(20×4×0.4)에서 바로 계산. */
Object.assign(EP, {no: 55, style: "v2", title: "벌을 줄 수 있게 했더니", hook: "벌을 줄 수 있게 했더니 협력이 늘었다?",
  bgm: {seed: 155, bpm: 100, mood: "tense"},
  paper: {journal: "American Economic Review", year: 2000, authors: "Ernst Fehr, Simon Gächter",
          title: "Cooperation and Punishment in Public Goods Experiments",
          ko: "공공재 실험에서의 협력과 처벌", cite: "90(4): 980–994", url: "https://doi.org/10.1257/aer.90.4.980"},
  yt: {title: "벌을 줄 수 있게 했더니 협력이 늘었다? 공공재 게임과 처벌 #경제 #shorts",
       desc: "네 명이 한 조. 각자 토큰 20개를 받고, 원하는 만큼 공동 계좌에 넣는다. 공동 계좌에 넣은 토큰 1개는 조원 네 명 모두에게 0.4개씩 돌아간다. 모두가 20개를 다 넣으면 각자 32개를 받지만, 나 혼자만 보면 1개를 넣어 0.4개를 돌려받으니 안 넣는 게 이득이다. 그래서 같은 게임을 10번 반복하면 기여가 점점 줄어 거의 아무도 안 내는 쪽으로 간다. 페르와 게히터는 여기에 한 단계를 더했다. 각자 얼마 냈는지 본 뒤, 자기 돈을 써서 다른 사람에게 벌점을 줄 수 있게 한 것. 벌점 1점마다 상대의 수익이 10%씩 줄어든다. 벌을 줘도 벌주는 사람에게 돌아오는 이득은 없다. 그런데도 사람들은 평균보다 적게 낸 사람을, 적게 낼수록 더 세게 벌했다. 매번 조가 바뀌어 다시 만날 일이 없을 때도 마찬가지였다. 처벌이 가능해지자 기여는 줄지 않고 오히려 늘어, 거의 완전한 협력까지 유지됐다. (화면의 그래프는 개념 그림이다.)",
       tags: ["경제", "행동경제학", "실험경제학", "공공재", "협력", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d";
const WW = 5400;                       // 0 탁자 | 1080 금고 계산 | 2160 처벌 없음 그래프 | 3240 벌점 | 4320 처벌 있음 그래프
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};
const SEATS = [[300, "man"], [540, "woman"], [780, "man"], [1000, "woman"]];

function pgWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#26324a"], [1, "#3a4866"]]); lg("floor", [[0, "#3a3048"], [.2, "#221c2c"], [1, "#0c0a10"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  lg("table", [[0, "#8a6040"], [1, "#5a3c26"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 0; x < WW; x += 270) S("rect", {x: x + 120, y: 180, width: 30, height: 30, rx: 6, fill: "#fff", opacity: .06}, g);
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  // 0: 탁자 + 4명 + 공동 금고
  ST(g, 540, 340, "4명 한 조 · 각자 토큰 20개", {"font-size": 44, "font-weight": 900, fill: "#fff", ...halo});
  w.ppl = SEATS.map(([x, nm], k) => {const im = img(w.layer, nm, x - 120, 760, 220); return {im, x: x - 120, k}});
  S("rect", {x: 90, y: 780, width: 900, height: 60, rx: 18, fill: U("table")}, g);
  S("rect", {x: 130, y: 840, width: 30, height: 200, fill: "#4a3020"}, g); S("rect", {x: 920, y: 840, width: 30, height: 200, fill: "#4a3020"}, g);
  w.pot = img(w.layer, "money_bag", 540, 520, 170); w.pot.style.opacity = 0;
  w.potL = ST(g, 540, 560, "", {"font-size": 38, "font-weight": 900, fill: GOLD, ...halo});
  w.coins = Array.from({length: 8}, (_, k) => {const im = img(w.layer, "coin", 0, 0, 56); im.style.opacity = 0; return im});
  // 1080: 금고 계산
  const X = 1080;
  S("rect", {x: X + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .82}, g);
  ST(g, X + 540, 370, "공동 계좌의 규칙", {"font-size": 40, "font-weight": 900, fill: "#fff"});
  w.m1 = ST(g, X + 540, 480, "", {"font-size": 46, "font-weight": 900, fill: GOLD, ...halo});
  w.share = [0, 1, 2, 3].map(k => {const x = X + 240 + k * 200; const im = img(w.layer, k % 2 ? "woman" : "man", x, 720, 150); im.style.opacity = 0;
    return {im, x, t: ST(g, x, 770, "+0.4", {"font-size": 40, "font-weight": 900, fill: TEAL, opacity: 0, ...halo})}});
  w.m2 = ST(g, X + 540, 960, "", {"font-size": 42, "font-weight": 900, fill: CORAL, ...halo});
  w.m3 = ST(g, X + 540, 870, "", {"font-size": 42, "font-weight": 900, fill: TEAL, ...halo});
  // 그래프 공통
  const graph = (Z, title, pts, col, tag) => {const o = {};
    S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .82}, g);
    ST(g, Z + 540, 370, title, {"font-size": 40, "font-weight": 900, fill: "#fff"});
    ST(g, Z + 930, 1030, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
    const x0 = Z + 170, x1 = Z + 930, y0 = 950, y1 = 470;
    S("line", {x1: x0, y1: y0, x2: x1, y2: y0, stroke: "#9fb0c8", "stroke-width": 4}, g); S("line", {x1: x0, y1: y0, x2: x0, y2: y1, stroke: "#9fb0c8", "stroke-width": 4}, g);
    ST(g, x0 - 30, y1 + 10, "20", {"font-size": 30, "font-weight": 700, fill: "#9fb0c8"}); ST(g, x0 - 30, y0 + 10, "0", {"font-size": 30, "font-weight": 700, fill: "#9fb0c8"});
    ST(g, (x0 + x1) / 2, y0 + 55, "회차 1 → 10", {"font-size": 32, "font-weight": 800, fill: "#cfd8e6"});
    ST(g, x0 + 70, y1 - 20, "낸 토큰", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"});
    o.P = pts.map((v, i) => [x0 + 40 + i * (x1 - x0 - 80) / 9, y0 - (y0 - y1) * v / 20]);
    o.path = S("path", {d: "", stroke: col, "stroke-width": 10, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, g);
    o.dot = S("circle", {r: 14, fill: col, stroke: "#10182a", "stroke-width": 4, opacity: 0}, g);
    o.tag = ST(g, Z + 540, 445, tag, {"font-size": 40, "font-weight": 900, fill: col, opacity: 0, ...halo});
    o.draw = (lt, t0, dd) => {const u = clamp((lt - t0) / dd, 0, 1), m = u * 9, k = Math.floor(m), f = m - k;
      const pts2 = o.P.slice(0, k + 1); if (k < 9) pts2.push([lerp(o.P[k][0], o.P[k + 1][0], f), lerp(o.P[k][1], o.P[k + 1][1], f)]);
      o.path.setAttribute("d", lt > t0 ? "M" + pts2.map(p => p.join(" ")).join(" L") : ""); const e = pts2[pts2.length - 1];
      o.dot.setAttribute("cx", e[0]); o.dot.setAttribute("cy", e[1]); o.dot.setAttribute("opacity", lt > t0 ? 1 : 0)};
    return o};
  w.g1 = graph(2160, "처벌 없음: 10번 반복하면", [11, 10, 9, 8, 7, 6, 5, 4, 3, 2], CORAL, "점점 아무도 안 낸다");
  w.g2 = graph(4320, "벌점을 줄 수 있으면", [11, 13, 14, 15.5, 16.5, 17, 17.5, 18, 18.5, 18.8], TEAL, "줄지 않고 오히려 는다");
  w.ghost = S("path", {d: "M" + w.g1.P.map(p => [p[0] + 2160, p[1]].join(" ")).join(" L"), stroke: CORAL, "stroke-width": 6, fill: "none", "stroke-dasharray": "14 12", opacity: 0}, g);
  w.ghostL = ST(g, 4320 + 820, 900, "처벌 없음", {"font-size": 30, "font-weight": 800, fill: CORAL, opacity: 0, ...halo});
  // 3240: 벌점
  const Y = 3240;
  S("rect", {x: Y + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .82}, g);
  w.pT = ST(g, Y + 540, 370, "", {"font-size": 40, "font-weight": 900, fill: "#fff", ...halo});
  w.pun = img(w.layer, "woman", Y + 280, 780, 230); w.free = img(w.layer, "man", Y + 800, 780, 230);
  w.pun.style.opacity = 0; w.free.style.opacity = 0;
  w.cardL = ST(g, Y + 280, 830, "20개 냄", {"font-size": 36, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.cardR = ST(g, Y + 800, 830, "0개 냄", {"font-size": 36, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  w.ang = img(w.layer, "angry_face", Y + 150, 640, 90); w.ang.style.opacity = 0;
  w.bolt = S("g", {opacity: 0}, g); S("rect", {x: -60, y: -34, width: 120, height: 68, rx: 14, fill: RED, stroke: "#10182a", "stroke-width": 4}, w.bolt);
  ST(w.bolt, 0, 13, "벌점", {"font-size": 34, "font-weight": 900, fill: "#fff"});
  w.minus = ST(g, Y + 540, 450, "", {"font-size": 52, "font-weight": 900, fill: RED, ...halo});
  w.cost = ST(g, Y + 280, 900, "", {"font-size": 32, "font-weight": 900, fill: GOLD, ...halo});
  w.who = ST(g, Y + 540, 1000, "평균보다 적게 낼수록 → 더 센 벌", {"font-size": 36, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  // 앞쪽(흐린) 의자: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 860) {S("rect", {x: x + 40, y: 1560, width: 200, height: 40, rx: 10, fill: "#5a3c26"}, fs);
    S("rect", {x: x + 50, y: 1600, width: 22, height: 300, fill: "#3a2818"}, fs); S("rect", {x: x + 208, y: 1600, width: 22, height: 300, fill: "#3a2818"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.table = (lt, t0, tP, tC) => {w.ppl.forEach(p => {p.im.style.opacity = P(lt, t0 + p.k * .15, .3); imgAt(p.im, p.x, 760 - 6 * Math.abs(Math.sin(lt * 3 + p.k)), 1, 0)});
    w.pot.style.opacity = P(lt, tP, .3); w.potL.textContent = lt > tP ? "공동 계좌" : "";
    w.coins.forEach((c, k) => {const s = SEATS[k % 4][0] - 120, u = clamp((lt - tC - k * .18) / .6, 0, 1);
      c.style.opacity = lt > tC + k * .18 && u < 1 ? 1 : 0; imgAt(c, lerp(s, 540, u), lerp(600, 470, u) - 120 * Math.sin(u * Math.PI), 1, 0)})};
  w.rule = (lt, t1, t2, t3, t4) => {w.m1.textContent = lt > t1 ? "1개 넣으면" : "";
    w.share.forEach((s, k) => {const o = P(lt, t2 + k * .15, .3); s.im.style.opacity = o; s.t.setAttribute("opacity", o)});
    w.m2.textContent = lt > t3 ? "나한테 오는 건 0.4개 → 안 넣는 게 이득" : "";
    w.m3.textContent = lt > t4 ? "모두 20개씩 넣으면 각자 32개" : ""};
  w.punish = (lt, t0, tB, tM, tC, tW) => {w.pT.textContent = lt > t0 ? "얼마 냈는지 보고 → 벌점 주기" : "";
    w.pun.style.opacity = P(lt, t0, .3); w.free.style.opacity = P(lt, t0 + .2, .3);
    w.cardL.setAttribute("opacity", P(lt, t0 + .3, .3)); w.cardR.setAttribute("opacity", P(lt, t0 + .5, .3));
    w.ang.style.opacity = P(lt, tB - .3, .3);
    const u = clamp((lt - tB) / .7, 0, 1); w.bolt.setAttribute("opacity", lt > tB && u < 1 ? 1 : (lt > tB ? .0 : 0));
    w.bolt.setAttribute("transform", `translate(${lerp(3240 + 380, 3240 + 720, u)},${620 - 90 * Math.sin(u * Math.PI)})`);
    w.minus.textContent = lt > tM ? "벌점 1점 = 수익 −10%" : "";
    w.cost.textContent = lt > tC ? "벌주는 사람도 비용" : ""; w.who.setAttribute("opacity", P(lt, tW, .3));
    imgAt(w.free, 3240 + 800, 780 + (lt > tB + .7 ? 6 * Math.sin((lt - tB) * 30) * Math.max(0, 1 - (lt - tB - .7) * 2) : 0), 1, 0)};
  w.table(-99, 99, 99, 99); w.rule(-99, 99, 99, 99, 99); w.g1.draw(-99, 99, 1); w.g2.draw(-99, 99, 1); w.punish(-99, 99, 99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["벌을 줄 수 있게 했더니 **협력**이 늘었다?", "벌을 줄 수 있게 했더니, 협력이 늘었다면, 믿어지시나요?", "pop"],
  ["2000년 **AER**에 실린 논문", "이천 년에 나온 논문입니다."],
  ["저자: 페르·게히터_교수", "이 논문은, 페르 교수와 게히터 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: pgWorld(el)};
    c.h = kin(hud, 120, "벌점 → **협력**?", 96);
    c.j = kin(hud, 120, "**2000** · AER", 96);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.table(lt, .2, 99, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 게임 */
scene({id: "game", lines: [
  ["**4명**이 한 조, 각자 토큰 **20개**", "네 명이 한 조가 되고, 각자 토큰 이십 개를 받습니다.", "whoosh@0.1"],
  ["원하는 만큼 **공동_계좌**에 넣는다", "그리고 원하는 만큼, 공동 계좌에 넣습니다.", "coin"]],
  build(el, hud) {
    const c = {w: pgWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.table(lt, -9, L[1] - .3, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 규칙과 유혹 */
scene({id: "rule", lines: [
  ["넣은 토큰 **1개** →", "공동 계좌에 넣은 토큰 한 개는,", "whoosh@0.1"],
  ["조원 **4명 모두**에게 **0.4개**씩", "조원 네 명 모두에게, 영 점 사 개씩 돌아갑니다."],
  ["모두 20개씩 넣으면 각자 **32개**", "그래서 모두가 이십 개씩 다 넣으면, 각자 삼십이 개를 받습니다.", "ding"],
  ["그런데 나만 보면: 1개 내고 **0.4개** 받기", "그런데 나 혼자만 보면, 한 개를 내고, 영 점 사 개를 돌려받는 셈이죠."],
  ["그래서 **안 넣는 게** 이득", "그래서 내 돈은 안 넣고, 남이 넣은 것만 받는 게 이득입니다."]],
  build(el, hud) {
    const c = {w: pgWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.table(lt, -9, -9, 99); w.pan(whip(lt, 0, 0, 1080, .9)); w.rule(lt, .8, L[1] + .1, L[3] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[3] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 4. 처벌 없음 */
scene({id: "nopunish", lines: [
  ["같은 게임을 **10번** 반복하면", "이 게임을 열 번 반복하면,", "whoosh@0.1"],
  ["내는 토큰이 **점점 줄어든다**", "사람들이 내는 토큰은, 갈수록 줄어들고,"],
  ["결국 거의 **아무도 안 내는** 쪽으로", "결국, 거의 아무도 안 내는 쪽으로 가죠."]],
  build(el, hud) {
    const c = {w: pgWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.rule(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.g1.draw(lt, L[1] - .3, 2.6);
    w.g1.tag.setAttribute("opacity", P(lt, L[2], .3));
    c.o.up(lt, {mood: lt > L[2] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 5. 벌점 단계 */
scene({id: "punish", lines: [
  ["그래서 한 단계를 더했다: **벌점**", "그래서 페르와 게히터는, 한 단계를 더했습니다.", "whoosh@0.1"],
  ["얼마 냈는지 본 뒤, 다른 사람에게 **벌점**", "각자 얼마 냈는지 본 뒤, 다른 사람에게 벌점을 줄 수 있게 한 거죠.", "pop"],
  ["벌점 1점마다 상대 수익 **10%↓**", "벌점 한 점마다, 상대의 수익이 십 퍼센트씩 줄어듭니다."],
  ["벌주는 사람도 **자기 돈**을 낸다", "그런데 벌을 주려면, 자기 돈도 내야 하고, 돌아오는 이득은 없습니다."],
  ["그래도 벌했다: **적게 낼수록 더 세게**", "그런데도 사람들은, 평균보다 적게 낸 사람을, 적게 낼수록 더 세게 벌했습니다.", "ding"],
  ["다시 **만날 일 없는** 사람에게도", "매번 조가 바뀌어, 다시 만날 일이 없을 때도 마찬가지였죠."]],
  build(el, hud) {
    const c = {w: pgWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.g1.draw(lt, -9, 1); w.pan(whip(lt, 0, 2160, 3240, .9)); w.punish(lt, L[1] - .2, L[1] + 1.2, L[2] + .1, L[3] + .2, L[4] + .3);
    c.o.up(lt, {mood: lt > L[4] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 6. 결과 */
scene({id: "result", lines: [
  ["벌점이 생기자: 기여가 **줄지 않고 오히려 늘었다**", "벌점이 생기자, 내는 토큰이 줄지 않고, 오히려 늘었습니다.", "whoosh@0.1"],
  ["거의 **완전한 협력**까지 유지", "거의 모두가 다 내는, 협력까지 유지됐죠.", "coin"],
  ["손해를 보면서도 **벌하는 사람**이 협력을 지킨다", "손해를 보면서도 벌을 주는 사람들이, 협력을 지켜 준 셈입니다."]],
  build(el, hud) {
    const c = {w: pgWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.punish(lt, -9, -9, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9));
    w.ghost.setAttribute("opacity", .55 * P(lt, .9, .3)); w.ghostL.setAttribute("opacity", P(lt, .9, .3));
    w.g2.draw(lt, 1.1, 2.6); w.g2.tag.setAttribute("opacity", P(lt, 3.4, .3));
    c.o.up(lt, {mood: lt > L[1] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**공공재_실험에서의** **협력과_처벌**〉", "논문 제목은, 공공재 실험에서의 협력과 처벌입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: pgWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.table(lt, -9, -9, 99);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
