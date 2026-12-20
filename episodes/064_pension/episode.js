/* 오늘의 경제 064 — 20달러 편지가 동료의 연금 가입까지 바꿨을까 (v3: 부엉이 진행자·한 공간 카메라 이동·대학 연금·부서 무작위·20달러 편지·참석 배수·가입 비교)
   논문: Duflo, E. & Saez, E. (2003) "The Role of Information and Social Interactions in Retirement Plan Decisions: Evidence from a Randomized Experiment",
         Quarterly Journal of Economics 118(3): 815–842. doi:10.1162/00335530360698432 (NBER w8885)
   확인(2026-12-21, 원문 PDF 는 네트워크 차단 — RePEc/EconPapers 초록, AEA 실험 등록부, 검색 스니펫):
   - 큰 대학, 세금 이연 연금 계좌(TDA) 가입 연구. 일부 부서를 무작위로 고르고, 그 부서 직원 중 무작위 일부에게 복리후생 설명회 참석 시 20달러 보상 약속
   - QJE 초록: 편지 받은 사람의 참석률을 (대조군 대비) 다섯 배 넘게, 같은 부서의 편지 못 받은 사람은 세 배로
     (NBER 판 초록은 '세 배 넘게 / 두 배' — 출판본 수치 사용)
   - 설명회 5·11개월 뒤 TDA 가입: 편지가 간 부서가 아무도 안 받은 부서보다 유의하게 높음
   - 가입 효과는 편지를 못 받은 같은 부서 사람도 받은 사람과 거의 같은 크기
   - 연구진 설명 후보: 처치 효과 차이, 사회 연결망(동료) 효과, 보상의 동기 효과
   참석 배수 외 그래프 크기는 개념 그림. 가입률 수치는 확인 못 해 쓰지 않음. */
Object.assign(EP, {no: 64, style: "v2", title: "20달러 편지와 동료의 연금 가입", hook: "20달러 편지가 동료의 연금 가입까지 바꿨을까?",
  bgm: {seed: 164, bpm: 98, mood: "bright"},
  paper: {journal: "Quarterly Journal of Economics", year: 2003, authors: "Esther Duflo, Emmanuel Saez",
          title: "The Role of Information and Social Interactions in Retirement Plan Decisions: Evidence from a Randomized Experiment",
          ko: "퇴직 연금 결정에서 정보와 사회적 상호작용의 역할", cite: "118(3): 815–842", url: "https://doi.org/10.1162/00335530360698432"},
  yt: {title: "20달러 편지가 동료의 연금 가입까지 바꿨을까? #경제 #shorts",
       desc: "미국의 한 큰 대학에서, 세금 혜택이 있는 퇴직 연금 계좌(TDA)에 가입할지는 직원 각자가 정해야 했다. 뒤플로와 사에즈는 대학 부서 가운데 일부를 무작위로 고르고, 그 부서 직원 중에서도 무작위로 뽑은 일부에게만 '복리후생 설명회에 오면 20달러'라는 편지를 보냈다. 설명회 참석률은 편지를 받은 사람이 아무도 편지를 받지 않은 부서보다 다섯 배 넘게 높았고, 편지를 못 받은 같은 부서 동료도 세 배가 됐다. 다섯 달·열한 달 뒤 연금 가입은 편지가 간 부서에서 더 많았는데, 그 부서 안에서는 편지를 받은 사람과 못 받은 동료의 가입 증가가 거의 비슷했다. 연구팀이 꼽은 설명 가운데 하나는 동료끼리 주고받는 영향(동료 효과)이다. (가입 그래프는 개념 그림이다. 연구진은 보상 자체의 동기 효과 등 다른 설명도 함께 검토했다.)",
       tags: ["경제", "행동경제학", "연금", "동료효과", "현장실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 5400;                       // 0 대학 연금 | 1080 부서 무작위 | 2160 편지 | 3240 참석 | 4320 가입
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#2a3a2e"], [1, "#3e5244"]]); lg("floor", [[0, "#4a4436"], [.2, "#2a2620"], [1, "#0e0c08"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 0; x < WW; x += 360) S("rect", {x: x + 140, y: 130, width: 40, height: 930, fill: "#22302a", opacity: .5}, g);   // 기둥
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const person = (cx, cy, s) => {const head = S("circle", {cx, cy, r: 18 * s, fill: GRAY, opacity: 0}, g);
    const body = S("path", {d: `M${cx - 26 * s} ${cy + 52 * s} Q${cx} ${cy + 8 * s} ${cx + 26 * s} ${cy + 52 * s} Z`, fill: GRAY, opacity: 0}, g); return [head, body]};
  // 0: 대학 연금
  panel(0, "미국의 한 큰 대학");
  w.uni = img(w.layer, "classical_building", 300, 720, 260); w.uni.style.opacity = 0;
  w.bag = img(w.layer, "money_bag", 760, 640, 170); w.bag.style.opacity = 0;
  w.tda = ST(g, 760, 710, "퇴직 연금 계좌(TDA)", {"font-size": 36, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  w.tda2 = ST(g, 760, 760, "세금 혜택 · 가입은 각자 선택", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6", opacity: 0, ...halo});
  w.fair = img(w.layer, "spiral_calendar", 330, 1030, 110); w.fair.style.opacity = 0;
  w.fairT = ST(g, 600, 1000, "", {"font-size": 34, "font-weight": 900, fill: TEAL, ...halo});
  // 1080: 부서 무작위
  const X = 1080; panel(X, "부서를 고르고, 그 안에서 또 고르고");
  w.legend = [["편지 받은 사람", GOLD], ["같은 부서 동료", TEAL], ["다른 부서", GRAY]].map(([t, c], i) => {
    const e = ST(g, X + 230 + i * 300, 1020, "● " + t, {"font-size": 30, "font-weight": 900, fill: c, opacity: 0, ...halo}); return e});
  w.depts = Array.from({length: 6}, (_, k) => {const bx = X + 120 + (k % 3) * 290, by = 430 + Math.floor(k / 3) * 280, tr = [0, 2, 4].includes(k);
    const box = S("rect", {x: bx, y: by, width: 260, height: 240, rx: 18, fill: "none", stroke: "#4a5a74", "stroke-width": 4, opacity: 0}, g);
    const lab = ST(g, bx + 130, by + 40, `부서 ${"가나다라마바"[k]}`, {"font-size": 28, "font-weight": 800, fill: "#cfd8e6", opacity: 0});
    const ppl = Array.from({length: 6}, (_, i) => {const pr = person(bx + 50 + (i % 3) * 80, by + 80 + Math.floor(i / 3) * 80, .8);
      return {pr, letter: tr && [0, 4].includes(i)}}); return {box, lab, ppl, tr}});
  // 2160: 편지
  const Z = 2160; panel(Z, "편지 한 통");
  S("rect", {x: Z + 200, y: 450, width: 680, height: 420, rx: 18, fill: "#fff8e6"}, g);
  w.env = img(w.layer, "envelope", Z + 280, 560, 110);
  w.let1 = ST(g, Z + 560, 560, "복리후생 설명회에 오시면", {"font-size": 40, "font-weight": 900, fill: "#2a2a2a", opacity: 0});
  w.let2 = ST(g, Z + 560, 700, "20달러", {"font-size": 96, "font-weight": 900, fill: "#2a7a5a", opacity: 0});
  w.let3 = ST(g, Z + 560, 800, "를 드립니다", {"font-size": 40, "font-weight": 900, fill: "#2a2a2a", opacity: 0});
  w.coin = img(w.layer, "dollar_banknote", Z + 820, 730, 120); w.coin.style.opacity = 0;
  // 3240: 참석 배수 (QJE 초록)
  const Q = 3240; panel(Q, "설명회 참석률 (다른 부서 = 1)");
  const by0 = 900, unit = 80;
  w.att = [[Q + 270, "다른 부서", 1, "×1", GRAY], [Q + 540, "같은 부서 동료", 3, "×3", TEAL], [Q + 810, "편지 받은 사람", 5.3, "×5 넘게", GOLD]].map(([x, t, v, s, c]) => {
    const bar = S("rect", {x: x - 80, y: by0, width: 160, height: 0, rx: 12, fill: c}, g);
    const lab = ST(g, x, by0 + 50, t, {"font-size": 30, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    const val = ST(g, x, 0, s, {"font-size": 42, "font-weight": 900, fill: c, opacity: 0, ...halo}); return {v, bar, lab, val}});
  S("line", {x1: Q + 140, y1: by0, x2: Q + 940, y2: by0, stroke: "#9fb0c8", "stroke-width": 4}, g);
  // 4320: 가입
  const R = 4320; panel(R, "5달·11달 뒤 연금 가입"); concept(R);
  w.enr = [[R + 270, "다른 부서", .45, GRAY], [R + 540, "같은 부서 동료", .8, TEAL], [R + 810, "편지 받은 사람", .84, GOLD]].map(([x, t, v, c]) => {
    const bar = S("rect", {x: x - 80, y: by0, width: 160, height: 0, rx: 12, fill: c}, g);
    const lab = ST(g, x, by0 + 50, t, {"font-size": 30, "font-weight": 900, fill: "#fff", opacity: 0, ...halo}); return {v, bar, lab}});
  S("line", {x1: R + 140, y1: by0, x2: R + 940, y2: by0, stroke: "#9fb0c8", "stroke-width": 4}, g);
  w.eqB = S("path", {d: `M${R + 470} 520 Q${R + 675} 450 ${R + 880} 520`, stroke: GOLD, "stroke-width": 5, fill: "none", "stroke-dasharray": "10 8", opacity: 0}, g);
  w.eqT = ST(g, R + 675, 470, "거의 비슷", {"font-size": 40, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  w.up = ST(g, R + 270, 0, "", {"font-size": 32, "font-weight": 900, fill: "#cfd8e6", ...halo});
  // 앞쪽(흐린) 벤치: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 880) {S("rect", {x: x + 40, y: 1560, width: 380, height: 36, rx: 8, fill: "#5a4a30"}, fs);
    S("rect", {x: x + 70, y: 1596, width: 20, height: 80, fill: "#3a3020"}, fs); S("rect", {x: x + 370, y: 1596, width: 20, height: 80, fill: "#3a3020"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.uniS = (lt, t0, tT, tF) => {w.uni.style.opacity = P(lt, t0, .3); w.bag.style.opacity = P(lt, t0 + .4, .3);
    w.tda.setAttribute("opacity", P(lt, tT, .3)); w.tda2.setAttribute("opacity", P(lt, tT + .4, .3));
    w.fair.style.opacity = P(lt, tF, .3); w.fairT.textContent = lt > tF + .2 ? "복리후생 설명회" : ""};
  w.dept = (lt, t0, tD, tL, tG) => {w.depts.forEach((dp, k) => {const o = P(lt, t0 + k * .08, .3);
      dp.box.setAttribute("opacity", o); dp.lab.setAttribute("opacity", o);
      dp.box.setAttribute("stroke", dp.tr && lt > tD ? GOLD : "#4a5a74");
      dp.ppl.forEach(p => {const c = lt < tG ? (p.letter && lt > tL ? GOLD : GRAY) : (dp.tr ? (p.letter ? GOLD : TEAL) : GRAY);
        p.pr.forEach(e => {e.setAttribute("opacity", o); e.setAttribute("fill", c)})})});
    w.legend.forEach((e, i) => e.setAttribute("opacity", P(lt, tG + i * .3, .3)))};
  w.letter = (lt, t0) => {[w.let1, w.let2, w.let3].forEach((e, i) => e.setAttribute("opacity", P(lt, t0 + i * .3, .3)));
    w.coin.style.opacity = P(lt, t0 + .6, .3); imgAt(w.coin, 2160 + 820, 730 - 20 * Math.abs(Math.sin((lt - t0) * 4)) * (lt > t0 + .6 && lt < t0 + 2 ? 1 : 0), 1, 0)};
  w.attS = (lt, tb) => {w.att.forEach((b, i) => {const h = unit * b.v * ease((lt - tb[i]) / .8); b.bar.setAttribute("y", by0 - h); b.bar.setAttribute("height", h);
      b.lab.setAttribute("opacity", P(lt, tb[i], .3)); b.val.setAttribute("y", by0 - h - 18); b.val.setAttribute("opacity", P(lt, tb[i] + .6, .3))})};
  w.enrS = (lt, t0, tE) => {w.enr.forEach((b, i) => {const h = 440 * b.v * ease((lt - t0 - i * .3) / .8); b.bar.setAttribute("y", by0 - h); b.bar.setAttribute("height", h);
      b.lab.setAttribute("opacity", P(lt, t0, .3))});
    w.eqB.setAttribute("opacity", P(lt, tE, .3)); w.eqT.setAttribute("opacity", P(lt, tE, .3))};
  w.uniS(-99, 99, 99, 99); w.dept(-99, 99, 99, 99, 99); w.letter(-99, 99); w.attS(-99, [99, 99, 99]); w.enrS(-99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["**20달러** 편지가 동료의 **연금_가입**까지?", "이십 달러를 준다는 편지 한 통이, 받지 않은 동료의 연금 가입까지 바꿨을까요?", "pop"],
  ["2003년 **QJE** 논문", "이천삼 년, 경제학 학술지인, 쿼털리 저널 오브 이코노믹스에 실렸습니다."],
  ["저자: 뒤플로·사에즈_교수", "저자는, 에스테르 뒤플로와, 이매뉴얼 사에즈, 두 교수입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "편지 → **동료도 가입**?", 92);
    c.j = kin(hud, 120, "**2003** · QJE", 84);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(2160); w.letter(lt, .4);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 배경 */
scene({id: "uni", lines: [
  ["미국의 한 큰 대학, 직원들의 **퇴직_연금**", "미국의 한 큰 대학에서, 직원들이 퇴직 연금에 가입하는지를 연구했습니다.", "whoosh@0.1"],
  ["세금 혜택이 있는 계좌, 가입은 **각자_선택**", "세금 혜택이 있는 퇴직 연금 계좌인데, 가입은 각자가 알아서 정해야 했죠."],
  ["대학은 이 제도를 알리는 **복리후생_설명회**를 열었다", "대학은 이 제도를 알리는, 복리 후생 설명회를 열었습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.letter(lt, -9); w.pan(whip(lt, 0, 2160, 0, 1)); w.uniS(lt, .8, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 실험 설계 */
scene({id: "design", lines: [
  ["① 여러 부서 중 일부를 **무작위로**", "연구팀은 먼저, 대학의 여러 부서 가운데, 일부를 무작위로 골랐습니다.", "whoosh@0.1"],
  ["② 그 부서 **직원_중_일부에게만** 편지", "그리고 그 부서 직원 중에서도, 무작위로 뽑은 일부에게만, 편지를 보냈죠.", "pop"],
  ["편지: 설명회에 오면 **20달러**", "설명회에 오면, 이십 달러를 주겠다는 편지였습니다.", "coin"],
  ["그래서 생긴 **세 무리**", "그러면 직원들은, 세 무리로 나뉘게 됩니다.", "pop"],
  ["편지 받은 사람 · **같은_부서_동료** · 다른_부서", "편지를 받은 사람, 같은 부서지만 편지를 못 받은 동료, 그리고 아무도 편지를 받지 않은 다른 부서 직원입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.uniS(lt, -9, -9, -9);
    const x = lt < L[2] ? whip(lt, 0, 0, 1080, .9) : lt < L[3] ? whip(lt, L[2], 1080, 2160, .8) : whip(lt, L[3], 2160, 1080, .8);
    w.pan(x); w.dept(lt, .8, L[0] + 2.2, L[1] + .6, L[3] + .9); w.letter(lt, L[2] + .7);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 참석 */
scene({id: "attend", lines: [
  ["설명회 참석: 편지_받은_사람 **5배_넘게**", "설명회 참석률은, 편지를 받은 사람이, 다른 부서 직원보다, 다섯 배 넘게 높았습니다.", "whoosh@0.1"],
  ["편지 못 받은 **같은_부서_동료**도 **3배**", "놀랍게도, 편지를 못 받은 같은 부서 동료도, 세 배가 됐죠.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.dept(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 1080, 3240, 1.1)); w.attS(lt, [1.2, L[1] + .3, 2.2]);
    c.o.up(lt, {mood: lt > L[1] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 가입 */
scene({id: "enroll", lines: [
  ["진짜 관심사: 실제 **연금_가입**은?", "그렇다면, 정작 연금 가입은 어땠을까요?", "whoosh@0.1"],
  ["5달·11달 뒤: 편지가 간 부서에서 **가입이_더_많았다**", "설명회 다섯 달 뒤와 열한 달 뒤, 편지가 간 부서는, 아무도 받지 않은 부서보다, 가입이 더 많았습니다.", "pop"],
  ["그 부서 안에선: **받은_사람 ≈ 못_받은_동료**", "그런데 그 부서 안에서는, 편지를 받은 사람과 못 받은 동료의 가입 증가가, 거의 비슷했습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.attS(lt, [-9, -9, -9]); w.pan(whip(lt, 0, 3240, 4320, .9)); w.enrS(lt, L[1] + .3, L[2] + .3);
    c.o.up(lt, {mood: lt > L[2] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 6. 해석 */
scene({id: "why", lines: [
  ["연구팀이 꼽은 설명 하나: **동료_효과**(Peer Effect)", "연구팀이 꼽은 설명 가운데 하나는, 같은 부서 동료끼리 주고받는 영향, 곧 동료 효과입니다.", "whoosh@0.1"],
  ["작은 정보도 **동료를_타고** 퍼진다", "작은 정보 하나도, 동료를 타고 퍼질 수 있다는 거죠.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.enrS(lt, -9, -9); w.pan(whip(lt, 0, 4320, 1080, 1.2)); w.dept(lt, -9, -9, -9, -9);
    c.o.up(lt, {mood: lt > L[1] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["〈퇴직_연금_결정에서_정보와 **사회적_상호작용의_역할**〉", "논문 제목은, 퇴직 연금 결정에서, 정보와 사회적 상호 작용의 역할입니다.", "ding"],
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
    const w = c.w; w.pan(0); w.uniS(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
