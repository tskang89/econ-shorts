/* 오늘의 경제 062 — 거래 고수도 내 물건에 집착할까 (v3: 부엉이 진행자·한 공간 카메라 이동·머그컵 회상·카드 박람회·바꿀래요·결과 막대·1년 뒤 21명)
   논문: List, J. A. (2003) "Does Market Experience Eliminate Market Anomalies?", Quarterly Journal of Economics 118(1): 41–71.
   확인(2026-12-19, 원문 PDF: fieldexperiments-papers2 사본):
   - 41쪽 초록: 시장 경험이 늘수록 행동이 신고전파 예측에 수렴, 시장 경험이 소유 효과를 없애는 데 유의한 역할
   - 44쪽: Knetsch(1989) 머그컵 받은 사람 89%가 머그컵, 초콜릿 받은 사람 90%가 초콜릿을 지킴 → "열에 아홉"
   - 45–46쪽: 올랜도 스포츠 카드 박람회, 설문 답례로 기념품 A(칼 립켄 경기 입장권) 또는 B(놀런 라이언 증서), 뒤에 교환 제안
             사전 조사 50명 중 27명 A, 23명 B → 가치 비슷. 소유 효과가 없으면 약 50%가 바꿔야 함(44쪽)
   - 표 II: 상인 45.7% / 43.6% 교환(약 45%), 일반 손님 20.0% / 25.6% (본문 "20–25 percent")
   - 표 III: 손님 중 한 달 6회 이상 거래 46.7%(14/30), 6회 미만 6.8%(3/44)
   - 표 IX·59–60쪽: 1년 뒤 같은 박람회 재실험(53명). 첫해에 안 바꾼 42명 중 거래가 늘어난 21명 → 13명 교환,
             줄어든 13명 → 2명, 그대로 8명 → 1명 (줄거나 그대로 21명 → 3명)
   - 디즈니 엡콧 배지 거래 시장에서도 같은 흐름(초록 "both markets")
   막대 높이 = 표의 값(손님 20~25% 는 22.5 로 그림). */
Object.assign(EP, {no: 62, style: "v2", title: "거래 고수도 내 물건에 집착할까", hook: "손에 쥔 물건은 더 아까워질까?",
  bgm: {seed: 162, bpm: 96, mood: "bright"},
  paper: {journal: "Quarterly Journal of Economics", year: 2003, authors: "John A. List",
          title: "Does Market Experience Eliminate Market Anomalies?",
          ko: "시장 경험은 시장의 이상 현상을 없애는가?", cite: "118(1): 41–71", url: "https://doi.org/10.1162/00335530360535144"},
  yt: {title: "거래 고수도 내 물건에 집착할까? 스포츠 카드 박람회 실험 #경제 #shorts",
       desc: "일단 내 것이 되면 더 값지게 느끼는 마음을 소유 효과라고 한다. 실험실에서는 열에 아홉이 처음 받은 물건을 그대로 지켰다. 그렇다면 매일 물건을 사고파는 사람도 그럴까? 존 리스트는 미국 올랜도의 스포츠 카드 박람회에서, 설문 답례로 인기가 비슷한 야구 기념품 둘 중 하나를 무작위로 주고 다른 것으로 바꿔 갈지 물었다. 소유 효과가 없다면 약 절반이 바꿔야 한다. 일반 손님은 20~25%만 바꿨지만, 카드 상인은 약 45%가 바꿨다. 손님 중에서도 한 달 거래가 6번 미만인 사람은 7%만, 6번 이상인 사람은 47%가 바꿨다. 1년 뒤 같은 사람들을 다시 시험하자, 첫해에 안 바꿨던 사람 중 그사이 거래가 늘어난 21명은 13명이, 거래가 줄거나 그대로인 21명은 3명만 바꿨다. 디즈니 월드의 배지 거래 시장에서도 같은 흐름이었다. (1년 뒤 비교는 수십 명 규모라 표본이 작다. 리스트는 이후 2011년 연구에서 시장 경험을 무작위로 준 실험으로 같은 질문을 다시 시험했다.)",
       tags: ["경제", "행동경제학", "소유효과", "현장실험", "존리스트", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a";
const WW = 5400;                       // 0 머그컵 회상 | 1080 카드 박람회 | 2160 바꿀래요 | 3240 결과 막대 | 4320 1년 뒤
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#1c2a44"], [1, "#2c3c5c"]]); lg("floor", [[0, "#4a3a5a"], [.2, "#2a2038"], [1, "#0e0a16"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  // 박람회 깃발 줄
  for (let x = 0; x < WW; x += 90) S("path", {d: `M${x} 120 L${x + 90} 120 L${x + 45} 190 Z`, fill: [GOLD, CORAL, BLUE, TEAL][(x / 90) % 4], opacity: .35}, g);
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  // 0: 머그컵 회상
  panel(0, "실험실의 머그컵 실험");
  ST(g, 540, 440, "소유 효과(Endowment Effect)", {"font-size": 36, "font-weight": 900, fill: GOLD, ...halo});
  w.mug = [[300, "hot_beverage", "머그컵을 받은 사람"], [780, "chocolate_bar", "초콜릿을 받은 사람"]].map(([x, nm, t]) => {
    const im = img(w.layer, nm, x, 700, 200); im.style.opacity = 0;
    const lab = ST(g, x, 760, t, {"font-size": 34, "font-weight": 900, fill: "#cfd8e6", opacity: 0, ...halo});
    const k = ST(g, x, 860, "열에 아홉이 그대로", {"font-size": 38, "font-weight": 900, fill: GOLD, opacity: 0, ...halo}); return {im, lab, k}});
  w.mugT = ST(g, 540, 980, "", {"font-size": 36, "font-weight": 900, fill: TEAL, ...halo});
  // 1080: 카드 박람회
  const X = 1080; panel(X, "스포츠 카드 박람회");
  S("rect", {x: X + 160, y: 760, width: 760, height: 40, rx: 8, fill: "#6a4a30"}, g);
  w.goods = [[X + 360, "ticket", "기념 입장권", 27, BLUE], [X + 720, "page", "기념 증서", 23, CORAL]].map(([x, nm, t, v, c]) => {
    const im = img(w.layer, nm, x, 760, 190); im.style.opacity = 0;
    const lab = ST(g, x, 520, t, {"font-size": 36, "font-weight": 900, fill: c, opacity: 0, ...halo});
    const bar = S("rect", {x: x - 160, y: 900, width: 0, height: 44, rx: 10, fill: c}, g);
    const val = ST(g, x, 990, `${v}명`, {"font-size": 36, "font-weight": 900, fill: "#fff", opacity: 0, ...halo}); return {x, v, im, lab, bar, val}});
  w.ball = img(w.layer, "baseball", X + 540, 720, 110); w.ball.style.opacity = 0;
  w.poll = ST(g, X + 540, 870, "", {"font-size": 32, "font-weight": 800, fill: "#cfd8e6", ...halo});
  // 2160: 바꿀래요?
  const Z = 2160; panel(Z, "설문이 끝나면…");
  w.who = img(w.layer, "person", Z + 300, 900, 300); w.who.style.opacity = 0;
  w.mine = img(w.layer, "ticket", Z + 420, 760, 130); w.mine.style.opacity = 0;
  w.other = img(w.layer, "page", Z + 800, 760, 150); w.other.style.opacity = 0;
  w.swap = ST(g, Z + 620, 700, "⇄", {"font-size": 110, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  w.ask = ST(g, Z + 640, 520, "바꿔 갈래요?", {"font-size": 52, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.half = ST(g, Z + 540, 1010, "", {"font-size": 38, "font-weight": 900, fill: TEAL, ...halo});
  // 3240: 결과 막대 (원문 표 II·III)
  const Q = 3240; panel(Q, "다른 기념품으로 바꾼 비율");
  const by0 = 900, bh = 440, ytop = v => by0 - bh * v / 50;
  S("line", {x1: Q + 120, y1: by0, x2: Q + 960, y2: by0, stroke: "#9fb0c8", "stroke-width": 4}, g);
  w.fifty = S("line", {x1: Q + 120, y1: ytop(50), x2: Q + 960, y2: ytop(50), stroke: TEAL, "stroke-width": 4, "stroke-dasharray": "12 10", opacity: 0}, g);
  w.fiftyL = ST(g, Q + 640, ytop(50) - 48, "소유 효과가 없다면 약 50%", {"font-size": 30, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.bars = [[Q + 220, "일반 손님", 22.5, "20~25%", "#8fa0b8"], [Q + 420, "카드 상인", 44.6, "약 45%", GOLD],
            [Q + 660, "손님·월 6번 미만", 6.8, "7%", "#8fa0b8"], [Q + 860, "손님·월 6번 이상", 46.7, "47%", GOLD]].map(([x, t, v, s, c]) => {
    const bar = S("rect", {x: x - 70, y: by0, width: 140, height: 0, rx: 12, fill: c}, g);
    const [t1, t2] = t.split("·");
    const lab = ST(g, x, by0 + 50, t1, {"font-size": 30, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    const lab2 = ST(g, x, by0 + 90, t2 || "", {"font-size": 28, "font-weight": 800, fill: "#cfd8e6", opacity: 0, ...halo});
    const val = ST(g, x, 0, s, {"font-size": 38, "font-weight": 900, fill: c, opacity: 0, ...halo}); return {v, bar, lab, lab2, val}});
  S("line", {x1: Q + 540, y1: 560, x2: Q + 540, y2: 990, stroke: "#4a5a74", "stroke-width": 3, "stroke-dasharray": "6 8"}, g);
  // 4320: 1년 뒤 — 첫해 안 바꾼 사람만
  const R = 4320; panel(R, "1년 뒤, 첫 실험에서 안 바꾼 사람");
  w.grp = [[R + 300, "거래가 늘어난 21명", 13, GOLD], [R + 780, "줄거나 그대로인 21명", 3, "#8fa0b8"]].map(([cx, t, k, c]) => {
    const lab = ST(g, cx, 470, t, {"font-size": 32, "font-weight": 900, fill: c, opacity: 0, ...halo});
    const dots = Array.from({length: 21}, (_, i) => S("circle", {cx: cx - 150 + (i % 6) * 60, cy: 550 + Math.floor(i / 6) * 70, r: 22, fill: "#3a4a64", opacity: 0}, g));
    const val = ST(g, cx, 900, `${k}명 바꿈`, {"font-size": 46, "font-weight": 900, fill: c, opacity: 0, ...halo}); return {k, c, lab, dots, val}});
  w.pin = img(w.layer, "label", R + 230, 1035, 90); w.pin.style.opacity = 0;
  w.pinT = ST(g, R + 560, 1010, "", {"font-size": 32, "font-weight": 900, fill: TEAL, ...halo});
  // 앞쪽(흐린) 진열대: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 880) {S("rect", {x: x + 40, y: 1580, width: 340, height: 40, rx: 8, fill: "#5a3a5a"}, fs);
    for (let k = 0; k < 4; k++) S("rect", {x: x + 70 + k * 75, y: 1490, width: 60, height: 88, rx: 6, fill: [BLUE, CORAL, GOLD, TEAL][k], opacity: .7}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.mugs = (lt, t0, tK, tT) => {w.mug.forEach((m, i) => {m.im.style.opacity = P(lt, t0 + i * .3, .3); m.lab.setAttribute("opacity", P(lt, t0 + i * .3, .3)); m.k.setAttribute("opacity", P(lt, tK + i * .2, .3))});
    w.mugT.textContent = lt > tT ? "그럼 거래 고수도 그럴까?" : ""};
  w.show = (lt, t0, tP) => {w.goods.forEach((o, i) => {o.im.style.opacity = P(lt, t0 + i * .3, .3); o.lab.setAttribute("opacity", P(lt, t0 + i * .3, .3));
      o.bar.setAttribute("width", 320 * o.v / 30 * ease((lt - tP - i * .2) / .8)); o.val.setAttribute("opacity", P(lt, tP + .6, .3))});
    w.ball.style.opacity = P(lt, t0, .3); w.poll.textContent = lt > tP ? "미리 물어본 50명: 고른 기념품" : ""};
  w.ask2 = (lt, t0, tA, tH) => {w.who.style.opacity = P(lt, t0, .3); w.mine.style.opacity = P(lt, t0 + .2, .3); w.other.style.opacity = P(lt, tA, .3);
    w.swap.setAttribute("opacity", P(lt, tA + .2, .3)); w.ask.setAttribute("opacity", P(lt, tA, .3));
    imgAt(w.other, 2160 + 800, 760 - 20 * Math.abs(Math.sin((lt - tA) * 3)) * (lt > tA && lt < tA + 2 ? 1 : 0), 1, 0);
    w.half.textContent = lt > tH ? "소유 효과가 없다면 → 약 절반이 바꾼다" : ""};
  w.res = (lt, t0, tb) => {w.fifty.setAttribute("opacity", P(lt, t0, .3)); w.fiftyL.setAttribute("opacity", P(lt, t0, .3));
    w.bars.forEach((b, i) => {const h = bh * b.v / 50 * ease((lt - tb[i]) / .8); b.bar.setAttribute("y", by0 - h); b.bar.setAttribute("height", h);
      [b.lab, b.lab2].forEach(e => e.setAttribute("opacity", P(lt, tb[i], .3))); b.val.setAttribute("y", by0 - h - 18); b.val.setAttribute("opacity", P(lt, tb[i] + .6, .3))})};
  w.year = (lt, t0, tA, tB, tP) => {w.grp.forEach((o, j) => {const ta = j ? tB : tA; o.lab.setAttribute("opacity", P(lt, j ? tB - .2 : t0, .3));
      o.dots.forEach((dd, i) => {dd.setAttribute("opacity", P(lt, (j ? tB - .2 : t0) + i * .02, .3)); dd.setAttribute("fill", i < o.k && lt > ta + i * .06 ? o.c : "#3a4a64")});
      o.val.setAttribute("opacity", P(lt, ta + .8, .3))});
    w.pin.style.opacity = P(lt, tP, .3); w.pinT.textContent = lt > tP ? "디즈니 배지 거래 시장에서도 같은 흐름" : ""};
  w.mugs(-99, 99, 99, 99); w.show(-99, 99, 99); w.ask2(-99, 99, 99, 99); w.res(-99, 99, [99, 99, 99, 99]); w.year(-99, 99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["내 손에 들어온 물건은 **더 아까워질까**?", "물건이 내 손에 들어오면, 그게 더 아까워질까요?", "pop"],
  ["2003년 **QJE** 논문", "이천삼 년, 쿼털리 저널, 오브 이코노믹스에 실린 논문입니다."],
  ["저자: 존_리스트_교수", "이 논문은, 존 리스트 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "내 것 = **더 귀하다**?", 96);
    c.j = kin(hud, 120, "**2003** · QJE", 84);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(1080); w.show(lt, .3, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 소유 효과 */
scene({id: "endow", lines: [
  ["내 것이면 더 귀하다: **소유_효과**", "일단 내 것이 되면, 더 귀하게 느끼는 마음을, 소유 효과라고 부릅니다.", "whoosh@0.1"],
  ["1989년 실험: **열에_아홉**이 받은 걸 지켰다", "천구백팔십구 년의 실험에선, 열 명 중 아홉 명이, 처음 받은 물건을 그대로 지켰죠.", "pop"],
  ["그럼 **거래_고수**도 그럴까?", "그렇다면, 매일 물건을 사고파는 거래 고수도 그럴까요?"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.pan(whip(lt, 0, 1080, 0, .9)); w.mugs(lt, .6, L[1] + .3, L[2] + .1);
    c.o.up(lt, {mood: lt > L[2] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 카드 박람회 */
scene({id: "show", lines: [
  ["무대: 미국 올랜도 **스포츠_카드_박람회**", "리스트는, 미국 올랜도의, 스포츠 카드 박람회로 갔습니다.", "whoosh@0.1"],
  ["설문 답례로 **야구_기념품** 둘 중 하나를 무작위로", "설문에 답해 주면, 답례로, 야구 기념품 두 가지 중 하나를, 무작위로 줬죠.", "pop"],
  ["두 기념품의 인기는 비슷: 50명 중 **27 대 23**", "미리 물어보니, 두 기념품의 인기는, 오십 명 중 이십칠 대 이십삼으로, 비슷했습니다.", "coin"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.mugs(lt, -9, -9, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.show(lt, .8, L[2] + .3);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 바꿀래요 */
scene({id: "ask", lines: [
  ["설문이 끝나면: **바꿔 갈래요?**", "설문이 끝나면, 이렇게 묻습니다. 다른 기념품으로, 바꿔 갈래요?", "whoosh@0.1"],
  ["취향은 반반, 나눠 준 건 무작위", "취향이 반반이고, 기념품은 무작위로 나눠 줬으니,"],
  ["소유 효과가 없다면 **약_절반**이 바꾼다", "소유 효과가 없다면, 약 절반이 바꿔 가야 합니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.show(lt, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.ask2(lt, .7, 1.2, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 5. 결과 */
scene({id: "result", lines: [
  ["일반 손님: **20~25%**만 바꿨다", "결과를 보면, 일반 손님은, 이십에서 이십오 퍼센트만 바꿨습니다.", "whoosh@0.1"],
  ["카드 상인: **약_45%**가 바꿨다", "반면 카드를 파는 상인들은, 약 사십오 퍼센트가 바꿔서, 절반에 가까웠죠.", "pop"],
  ["손님 중 **한_달_거래_6번_미만**: **7%**", "손님 중에서도, 한 달 거래가 여섯 번이 안 되는 사람은, 약 칠 퍼센트만 바꿨고,", "pop"],
  ["한 달 거래 **6번_이상**: **47%**", "여섯 번 이상인 사람은, 사십칠 퍼센트가 바꿨습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.ask2(lt, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.res(lt, .8, [L[0] + 1.2, L[1] + .2, L[2] + .6, L[3] + .2]);
    c.o.up(lt, {mood: lt > L[3] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 6. 1년 뒤 */
scene({id: "year", lines: [
  ["경험이 바꾼 걸까, **원래** 그런 사람일까?", "그런데, 경험이 사람을 바꾼 걸까요? 아니면 원래 덜 집착하는 사람이, 거래를 많이 하는 걸까요?", "whoosh@0.1"],
  ["**1년 뒤** 같은 사람들을 다시 시험했다", "리스트는 일 년 뒤, 같은 박람회에서, 같은 사람들을 다시 시험했습니다."],
  ["첫 실험에서 안 바꾼 사람 중", "첫 실험에서 바꾸지 않았던 사람만 따로 보면,"],
  ["그사이 거래가 늘어난 21명: **13명** 바꿈", "그사이 거래가 늘어난 스물한 명 중에서는, 열세 명이 바꿨고,", "pop"],
  ["거래가 줄거나_그대로인 21명: **3명**만", "거래가 줄거나 그대로인 스물한 명 중에서는, 세 명만 바꿨습니다.", "pop"],
  ["디즈니 **배지_거래** 시장에서도 같은 흐름", "디즈니 월드의 배지 거래 시장에서도, 같은 흐름이 나타났죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.res(lt, -9, [-9, -9, -9, -9]);
    w.pan(lt < L[1] ? 3240 : whip(lt, L[1], 3240, 4320, .9)); w.year(lt, L[2], L[3] + .3, L[4] + .3, L[5] + .1);
    c.o.up(lt, {mood: lt < L[1] ? "skeptical" : lt > L[4] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 7. 결론·마무리 */
scene({id: "outro", tail: .7, lines: [
  ["결론: **시장 경험**이 소유 효과를 줄인다", "리스트의 결론은, 시장 경험이, 소유 효과를 없애는 데 큰 역할을 한다는 것입니다.", "ding"],
  ["논문 〈**시장_경험은** 시장의_이상_현상을 없애는가?〉", "논문 제목은, 시장 경험은, 시장의 이상 현상을 없애는가, 입니다."],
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
    const w = c.w; w.pan(1080); w.show(lt, -9, -9);
    c.dim.style.opacity = P(lt, L[1] - .3, .5); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
