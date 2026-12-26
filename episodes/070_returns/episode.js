/* 오늘의 경제 070 — 공부의 대가를 알려 주기만 해도 학교를 더 다닐까 (v3: 부엉이 진행자·한 공간 카메라 이동·졸업률·생각 대 실제·정보 실험·결과·가장 가난한 집)
   논문: Jensen, R. (2010) "The (Perceived) Returns to Education and the Demand for Schooling", Quarterly Journal of Economics 125(2): 515–548.
   확인(2026-12-27, 원문은 네트워크 차단 — RePEc 초록, J-PAL 평가 요약 검색 스니펫):
   - 도미니카 공화국 8학년(중2) 남학생 설문: 고등학교의 '인식된' 수익은 매우 낮지만 실제 측정된 수익은 높다(초록)
   - 무작위로 고른 학교 학생에게 더 높은 실제 수익 정보를 주자, 다음 4년 동안 평균 0.20~0.35년 더 학교를 다님(초록)
   - 표본 2,250명(J-PAL). 초등학교는 80% 넘게 마치지만 고등학교는 25~30%만 마침(J-PAL)
   - 가장 가난한 가정: 인식 변화는 비슷했지만 학교 교육의 유의한 증가 없음(J-PAL)
   생각·실제 수익 막대 크기는 개념 그림. */
Object.assign(EP, {no: 70, style: "v2", title: "공부의 대가를 알려 주면", hook: "공부의 대가를 알려 주기만 해도 학교를 더 다닐까?",
  bgm: {seed: 170, bpm: 98, mood: "bright"},
  paper: {journal: "Quarterly Journal of Economics", year: 2010, authors: "Robert Jensen",
          title: "The (Perceived) Returns to Education and the Demand for Schooling",
          ko: "교육의 (기대) 수익과 학교 교육의 수요", cite: "125(2): 515–548", url: "https://ideas.repec.org/a/oup/qjecon/v125y2010i2p515-548..html"},
  yt: {title: "공부의 대가를 알려 주기만 해도 학교를 더 다닐까? #경제 #shorts",
       desc: "도미니카 공화국에서는 초등학교는 80% 넘게 마치지만, 고등학교까지 마치는 청소년은 25~30%뿐이다. 젠슨은 중학교 2학년 남학생 2,250명에게 고등학교를 마치면 얼마나 더 벌 것 같은지 물었다. 학생들은 아주 조금 더 번다고 생각했지만, 실제 자료로는 훨씬 더 많이 벌었다. 무작위로 고른 학교의 학생들에게만 실제 수입 차이를 알려 주자, 다음 4년 동안 학교를 평균 0.20~0.35년 더 다녔다. 돈이나 장학금 없이 정보만 준 결과다. 다만 가장 가난한 집 학생들은 생각은 똑같이 바뀌었는데도 학교를 더 다니지 못했다. (막대 크기는 개념 그림이다.)",
       tags: ["경제", "개발경제학", "교육", "정보", "현장실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 5400;                       // 0 졸업모 | 1080 졸업률 | 2160 생각 대 실제 | 3240 정보 실험 | 4320 결과
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#1e3a3a"], [1, "#2e5250"]]); lg("floor", [[0, "#4a3a28"], [.2, "#2a2016"], [1, "#0e0a06"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 120; x < WW; x += 540) {S("rect", {x, y: 150, width: 300, height: 180, rx: 10, fill: "#1a2a22", stroke: "#8a6a3a", "stroke-width": 10, opacity: .7}, g);   // 칠판
    S("path", {d: `M${x + 40} ${270} q40 -60 80 0 t80 0`, stroke: "#e8e8e0", "stroke-width": 4, fill: "none", opacity: .4}, g)}
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 36, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const ic = (nm, x, y, sz) => {const e = img(w.layer, nm, x, y, sz); e.style.opacity = 0; return e};
  // 0: 훅
  w.cap = ic("graduation_cap", 420, 860, 280); w.bag = ic("money_bag", 760, 860, 220); w.qm = lab(590, 600, "?", GOLD, 160);
  // 1080: 졸업률
  const X = 1080; panel(X, "도미니카 공화국: 10명 중");
  w.rows = [["초등학교 졸업", 8.3, BLUE, 560], ["고등학교 졸업", 2.75, CORAL, 850]].map(([t, v, c, y]) => ({
    t: lab(X + 540, y - 90, t, c, 40),
    kids: Array.from({length: 10}, (_, i) => ({e: ic("child", X + 150 + i * 86, y + 40, 84), on: i < Math.floor(v), part: i === Math.floor(v) ? v % 1 : 0})),
    v: lab(X + 540, y + 100, t === "초등학교 졸업" ? "80% 넘게" : "25~30%", c, 44)}));
  // 2160: 생각 대 실제
  const Z = 2160; panel(Z, "고등학교를 마치면 얼마나 더 벌까?"); concept(Z);
  const by0 = 920;
  w.boys = ic("boy", Z + 540, 530, 110); w.n = lab(Z + 540, 585, "중2 남학생 2,250명", "#fff", 38);
  w.bars = [[Z + 330, "학생들의 생각", .18, GRAY], [Z + 750, "실제 자료", .9, GOLD]].map(([x, t, v, c]) => ({
    bar: S("rect", {x: x - 90, y: by0, width: 180, height: 0, rx: 12, fill: c}, g), v, t: lab(x, by0 + 54, t, "#fff", 38)}));
  S("line", {x1: Z + 150, y1: by0, x2: Z + 930, y2: by0, stroke: "#9fb0c8", "stroke-width": 4}, g);
  w.little = lab(Z + 330, 0, "아주 조금", GRAY, 38); w.much = lab(Z + 750, 0, "훨씬 더", GOLD, 44);
  // 3240: 정보 실험
  const Q = 3240; panel(Q, "무작위로 고른 학교에만");
  w.sch = Array.from({length: 8}, (_, i) => {const x = Q + 200 + (i % 4) * 225, y = 600 + Math.floor(i / 4) * 210, t = [0, 2, 5, 7].includes(i);
    return {e: ic("school", x, y, 140), m: t ? ic("memo", x + 60, y - 90, 70) : null}});
  w.info = lab(Q + 540, 1000, "실제 수입 차이 정보만 (돈·장학금 없음)", GOLD, 36);
  // 4320: 결과
  const R = 4320; panel(R, "다음 4년 동안");
  w.yrs = ST(g, R + 540, 560, "", {"font-size": 130, "font-weight": 900, fill: GOLD, ...halo});
  w.yrsT = lab(R + 540, 640, "평균 더 다닌 기간", "#fff", 40);
  w.poor = ic("derelict_house", R + 260, 980, 190); w.poorX = ic("cross_mark", R + 370, 900, 90);
  w.poorT = lab(R + 680, 840, "가장 가난한 집:", CORAL, 44); w.poorT2 = lab(R + 680, 905, "생각은 바뀌었지만", "#fff", 40);
  w.poorT3 = lab(R + 680, 970, "학교는 더 못 다녔다", CORAL, 44);
  // 앞쪽(흐린) 책상: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 700) {S("rect", {x: x + 40, y: 1590, width: 420, height: 30, rx: 8, fill: "#9a7448"}, fs);
    S("rect", {x: x + 70, y: 1620, width: 24, height: 140, fill: "#5a4228"}, fs); S("rect", {x: x + 406, y: 1620, width: 24, height: 140, fill: "#5a4228"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {w.cap.style.opacity = P(lt, t0, .3); imgAt(w.cap, 420, 860 - 12 * Math.abs(Math.sin(lt * 2)) * (lt > t0 ? 1 : 0), 1, Math.sin(lt * 1.4) * 5);
    w.bag.style.opacity = P(lt, t0 + .4, .3); w.qm.setAttribute("opacity", P(lt, t0 + .8, .3))};
  w.rowS = (lt, ta, tb) => {w.rows.forEach((r, j) => {const a = j ? tb : ta; r.t.setAttribute("opacity", P(lt, a, .3));
      r.kids.forEach((k, i) => {const o = P(lt, a + i * .05, .2); k.e.style.opacity = o * (k.on ? 1 : .3); k.e.style.filter = k.on ? "" : "grayscale(1)"});
      r.v.setAttribute("opacity", P(lt, a + .9, .3))})};
  w.barS = (lt, t0, ta, tb) => {w.boys.style.opacity = P(lt, t0, .3); w.n.setAttribute("opacity", P(lt, t0 + .3, .3));
    w.bars.forEach((b, i) => {const a = i ? tb : ta, h = 250 * b.v * ease((lt - a) / .8); b.bar.setAttribute("y", by0 - h); b.bar.setAttribute("height", h); b.t.setAttribute("opacity", P(lt, ta - .3, .3))});
    w.little.setAttribute("y", by0 - 250 * .18 - 20); w.little.setAttribute("opacity", P(lt, ta + .6, .3));
    w.much.setAttribute("y", by0 - 250 * .9 - 20); w.much.setAttribute("opacity", P(lt, tb + .6, .3))};
  w.schS = (lt, t0, tM, tI) => {w.sch.forEach((s, i) => {s.e.style.opacity = P(lt, t0 + i * .06, .2); if (s.m) {s.m.style.opacity = P(lt, tM + i * .05, .2);
      imgAt(s.m, (3240 + 200 + (i % 4) * 225) + 60, 600 + Math.floor(i / 4) * 210 - 90 - 40 * (1 - ease((lt - tM - i * .05) / .4)), 1, 0)}});
    w.info.setAttribute("opacity", P(lt, tI, .3))};
  w.resS = (lt, t0, tP) => {const k = clamp((lt - t0) / 1.0); w.yrs.textContent = lt > t0 ? `+${(.20 * ease(k)).toFixed(2)}~${(.35 * ease(k)).toFixed(2)}년` : "";
    w.yrsT.setAttribute("opacity", P(lt, t0 + .3, .3));
    w.poor.style.opacity = P(lt, tP, .3); w.poorX.style.opacity = P(lt, tP + 1.4, .3);
    [w.poorT, w.poorT2, w.poorT3].forEach((e, i) => e.setAttribute("opacity", P(lt, tP + .2 + i * .6, .3)))};
  w.hookS(-99, 99); w.rowS(-99, 99, 99); w.barS(-99, 99, 99, 99); w.schS(-99, 99, 99, 99); w.resS(-99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["공부의 대가를 **알려_주기만** 하면?", "공부하면 얼마나 더 버는지, 알려 주기만 해도, 학교를 더 다닐까요?", "pop"],
  ["2010년 **QJE** 논문", "이천십 년, 경제학 학술지인, 쿼털리 저널 오브 이코노믹스에 실렸습니다."],
  ["저자: 로버트_젠슨_교수", "저자는, 경제학자 로버트 젠슨입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "정보 → **학교 더**?", 100);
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
scene({id: "context", lines: [
  ["도미니카 공화국: 초등학교는 **80%_넘게** 마친다", "카리브해의 도미니카 공화국에서는, 초등학교는 팔십 퍼센트 넘게 마치지만,", "whoosh@0.1"],
  ["고등학교 졸업은 **25~30%**뿐", "고등학교까지 마치는 청소년은, 이십오에서 삼십 퍼센트뿐입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.rowS(lt, .9, L[1] + .2);
    c.o.up(lt, {mood: lt > L[1] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 3. 설문 */
scene({id: "survey", lines: [
  ["중2 남학생 **2,250명**에게 물었다", "연구팀은, 중학교 이 학년 남학생, 이천이백오십 명에게 물었습니다.", "whoosh@0.1"],
  ["고등학교를 마치면 **얼마나_더** 벌까?", "고등학교를 마치면, 얼마나 더 벌 것 같으냐고요."],
  ["학생들의 생각: **아주_조금**", "학생들은, 아주 조금 더 번다고 생각했습니다."],
  ["실제 자료: **훨씬_더** 번다", "하지만 실제 자료로는, 훨씬 더 많이 벌었죠.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.rowS(lt, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.barS(lt, .8, L[2] + .2, L[3] + .2);
    c.o.up(lt, {mood: lt > L[3] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 4. 실험 */
scene({id: "exp", lines: [
  ["무작위로 고른 학교에만 **실제_수입_차이**를", "연구팀은, 무작위로 고른 학교의 학생들에게만, 실제 수입 차이를 알려 줬습니다.", "whoosh@0.1"],
  ["돈도 장학금도 없이, **정보만**", "돈이나 장학금을 준 게 아니라, 정보만 준 겁니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.barS(lt, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.schS(lt, .8, 2.2, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 5. 결과 */
scene({id: "result", lines: [
  ["4년 동안 학교를 **0.20~0.35년** 더", "그러자 다음 사 년 동안, 학교를 평균 영 점 이 년에서, 영 점 삼 오 년을 더 다녔습니다.", "ding"],
  ["하지만 **가장_가난한_집**은 그대로", "하지만 제일 가난한 집 학생들은, 생각은 똑같이 바뀌었는데도, 학교를 더 다니지 못했습니다."],
  ["알아도 **돈_문제**가 가로막을 수 있다", "알아도, 돈 문제가 가로막을 수 있다는 거죠.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.schS(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.resS(lt, 1.0, L[1] + .2);
    c.o.up(lt, {mood: lt > L[1] ? "skeptical" : "happy", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["**정보** 하나도 값싼 교육 정책", "정보 하나가, 값싼 교육 정책이 될 수 있다는 걸 보여 준 논문입니다.", "ding"],
  ["〈교육의_기대_수익과 **학교_교육의_수요**〉", "논문 제목은, 교육의 기대 수익과, 학교 교육의 수요입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "정보 한 장 → **학교 더**", 96);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(4320); w.resS(lt, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
