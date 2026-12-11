/* 오늘의 경제 054 — 쌍둥이에게 물은 학교 1년의 값 (v3: 부엉이 진행자·한 공간 카메라 이동·쌍둥이 쌍·학력 막대·나눗셈·말풍선 대조·결과 막대)
   논문: Ashenfelter, O. & Krueger, A. (1994) "Estimates of the Economic Return to Schooling from a New Sample of Twins",
         American Economic Review 84(5): 1157–1173.
   확인(2026-12-11, 원문 PDF는 막힘 — EconPapers·IDEAS 초록, NBER w4143 초록, Christian Science Monitor 1992 기사, Neumark 노트·Rouse 후속 초록):
   - 새 설문으로 유전적으로 같은 일란성 쌍둥이 중 학력이 다른 쌍의 임금 비교(초록)
   - 오하이오 트윈스버그 쌍둥이 축제(1991년 8월)에서 조사(CSM 기사)
   - 쌍둥이 각자에게 형제의 학력도 따로 물어 학력 응답의 오차를 잼
   - 측정 오차 보정 후 학교 1년 → 임금 12~16% 증가(작업 논문 초록)
   - 빠진 능력 변수가 수익률을 위로 부풀린다는 증거 없음, 측정 오차는 아래로 낮춤(초록)
   쌍 수는 확인 못 해 쓰지 않음. 16년·14년·28% 는 나눗셈 예시 숫자. 막대는 개념 그림. */
Object.assign(EP, {no: 54, style: "v2", title: "쌍둥이에게 물은 학교 1년의 값", hook: "학교 1년 더 다니면 얼마를 더 벌까?",
  bgm: {seed: 154, bpm: 96, mood: "bright"},
  paper: {journal: "American Economic Review", year: 1994, authors: "Orley Ashenfelter, Alan Krueger",
          title: "Estimates of the Economic Return to Schooling from a New Sample of Twins",
          ko: "새 쌍둥이 표본으로 본 교육의 경제적 수익", cite: "84(5): 1157–1173", url: "https://ideas.repec.org/a/aea/aecrev/v84y1994i5p1157-73.html"},
  yt: {title: "학교 1년 더 다니면 얼마를 더 벌까? 쌍둥이에게 물었다 #경제 #shorts",
       desc: "공부를 오래 한 사람이 돈을 더 번다. 그런데 그게 정말 학교 덕분일까, 원래 능력이나 집안이 달라서일까? 애셴펠터와 크루거는 1991년 여름 오하이오주 트윈스버그의 쌍둥이 축제에 가서 일란성 쌍둥이들을 조사했다. 일란성 쌍둥이는 유전자가 같고 같은 집에서 자랐으니, 쌍둥이 안에서 학력 차이와 임금 차이를 비교하면 능력과 집안의 영향이 빠진다. 문제는 사람들이 자기 학력을 가끔 틀리게 말한다는 것. 쌍둥이 사이의 학력 차이는 작아서, 작은 실수도 효과를 실제보다 작아 보이게 만든다. 그래서 두 사람은 쌍둥이 각자에게 형제의 학력도 따로 물어, 두 답을 맞춰 보며 오차를 보정했다. 그 결과 학교를 1년 더 다니면 임금이 약 12~16% 늘었다. 능력 차이가 효과를 부풀렸다는 증거는 없었고, 오히려 응답 오차가 효과를 낮춰 보이게 하고 있었다. (화면의 16년·14년·28% 는 나눗셈을 설명하기 위한 예시 숫자다. 같은 조사를 늘린 라우스의 후속 연구는 약 10% 를 보고했다.)",
       tags: ["경제", "노동경제학", "교육", "쌍둥이", "측정오차", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65";
const WW = 5400;                       // 0 축제 | 1080 그냥 비교 | 2160 쌍둥이 나눗셈 | 3240 응답 오차 | 4320 결과
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function twinWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("sky", [[0, "#2a4a7a"], [1, "#6a8ab8"]]); lg("grass", [[0, "#3e7a44"], [.25, "#24502a"], [1, "#0c1a0e"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("grass")}, g);
  const flags = ["#f2c14e", "#ff8a65", "#5ab0ff", "#6fcfb7"];
  for (let x = 0; x < WW; x += 60) S("path", {d: `M${x} 160 L${x + 60} 160 L${x + 30} 205 Z`, fill: flags[(x / 60) % 4], opacity: .85}, g);
  S("path", {d: `M0 160 Q${WW / 2} 175 ${WW} 160`, stroke: "#fff", "stroke-width": 3, fill: "none", opacity: .5}, g);
  // 0: 축제 현수막 + 쌍둥이 쌍들
  S("rect", {x: 170, y: 300, width: 740, height: 130, rx: 20, fill: "#fff", opacity: .92}, g);
  ST(g, 540, 385, "쌍둥이 축제 · 트윈스버그", {"font-size": 52, "font-weight": 900, fill: "#2a4a7a"});
  w.fest = [[220, "man"], [540, "woman"], [860, "man"]].map(([x, nm], k) => [x - 75, x + 75].map(px => {
    const im = img(w.layer, nm, px, 780, 260); return {im, px, k}}));
  w.festT = ST(g, 540, 485, "", {"font-size": 44, "font-weight": 900, fill: "#fff", ...halo});
  // 1080: 그냥 비교 — 학력 높은 사람 vs 낮은 사람, 뒤에 숨은 능력·집안
  const X = 1080;
  S("rect", {x: X + 70, y: 300, width: 940, height: 740, rx: 26, fill: U("panel"), opacity: .82}, g);
  w.cmp = [[X + 300, "graduation_cap", "오래 공부", GOLD], [X + 780, "backpack", "짧게 공부", TEAL]].map(([x, ic, t, c]) => {
    const p = img(w.layer, "person", x, 720, 300), cap = img(w.layer, ic, x, 500, 120);
    const lab = ST(g, x, 900, t, {"font-size": 40, "font-weight": 900, fill: c, opacity: 0});
    p.style.opacity = 0; cap.style.opacity = 0; return {x, p, cap, lab}});
  w.cmpQ = ST(g, X + 540, 380, "", {"font-size": 44, "font-weight": 900, fill: "#fff", ...halo});
  w.hid = [["brain", X + 200, "능력?"], ["house_with_garden", X + 400, "집안?"]].map(([ic, x, t]) => {
    const im = img(w.layer, ic, x, 990, 110); im.style.opacity = 0;
    return {im, x, t: ST(g, x + 70, 1015, t, {"font-size": 34, "font-weight": 900, fill: CORAL, opacity: 0, ...halo})}});
  // 2160: 쌍둥이 안에서 비교 (예시 숫자)
  const Z = 2160;
  S("rect", {x: Z + 70, y: 300, width: 940, height: 820, rx: 26, fill: U("panel"), opacity: .82}, g);
  ST(g, Z + 540, 370, "쌍둥이 안에서 비교 (예시 숫자)", {"font-size": 38, "font-weight": 900, fill: "#fff"});
  w.tw = [[Z + 330, 16, GOLD], [Z + 750, 14, TEAL]].map(([x, yr, c]) => {
    const p = img(w.layer, "man", x, 740, 240); p.style.opacity = 0;
    const bar = S("rect", {x: x - 130, y: 790, width: 0, height: 44, rx: 10, fill: c}, g);
    const t = ST(g, x, 880, "", {"font-size": 40, "font-weight": 900, fill: "#fff", ...halo});
    return {x, yr, p, bar, t}});
  w.same = ST(g, Z + 540, 440, "유전자 같음 · 같은 집", {"font-size": 36, "font-weight": 900, fill: BLUE, opacity: 0, ...halo});
  w.num = ST(g, Z + 540, 955, "", {"font-size": 44, "font-weight": 900, fill: CORAL, ...halo});
  w.line = S("rect", {x: Z + 260, y: 980, width: 0, height: 7, rx: 3, fill: "#fff"}, g);
  w.den = ST(g, Z + 540, 1035, "", {"font-size": 44, "font-weight": 900, fill: TEAL, ...halo});
  w.eq = ST(g, Z + 540, 1100, "", {"font-size": 52, "font-weight": 900, fill: GOLD, ...halo});
  // 3240: 응답 오차 — 서로의 학력을 따로 묻기
  const Y = 3240;
  S("rect", {x: Y + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .82}, g);
  w.errT = ST(g, Y + 540, 380, "", {"font-size": 40, "font-weight": 900, fill: "#fff", ...halo});
  w.pr = [[Y + 300, "형"], [Y + 780, "동생"]].map(([x, t]) => {const p = img(w.layer, "man", x, 960, 230); p.style.opacity = 0;
    ST(g, x, 1010, t, {"font-size": 36, "font-weight": 900, fill: "#cfd8e6"}); return {x, p}});
  w.bub = [[Y + 300, "나: 16년", GOLD, 560], [Y + 300, "동생: 14년", TEAL, 650], [Y + 780, "나: 15년?", CORAL, 560], [Y + 780, "형: 16년", GOLD, 650]].map(([x, t, c, y]) => {
    const gg = S("g", {opacity: 0}, g); S("rect", {x: x - 150, y: y - 45, width: 300, height: 70, rx: 35, fill: "#fff"}, gg);
    ST(gg, x, y + 4, t, {"font-size": 36, "font-weight": 900, fill: "#10182a"}); S("rect", {x: x - 8, y: y + 25, width: 16, height: 10, fill: "#fff"}, gg);
    return {gg, c}});
  w.chk = ST(g, Y + 540, 1125, "두 답을 맞춰 보면 → 오차 크기를 안다", {"font-size": 36, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  // 4320: 결과
  const R = 4320;
  S("rect", {x: R + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .82}, g);
  w.rT = ST(g, R + 540, 380, "학교 1년 더 → 임금", {"font-size": 44, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.rb = [["보정 전", .55, "#8fa0b8"], ["보정 후", 1, GOLD]].map(([t, f, c], i) => {const x = R + 320 + i * 440;
    const bar = S("rect", {x: x - 120, y: 0, width: 240, height: 0, rx: 16, fill: c}, g);
    const lab = ST(g, x, 1030, t, {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    return {x, f, bar, lab}});
  w.r16 = ST(g, R + 760, 470, "", {"font-size": 64, "font-weight": 900, fill: GOLD, ...halo});
  w.rConcept = ST(g, R + 320, 710, "", {"font-size": 34, "font-weight": 900, fill: "#cfd8e6", ...halo});
  w.ab = ST(g, R + 540, 1140, "능력이 부풀렸다는 증거 없음", {"font-size": 38, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  // 앞쪽(흐린) 풍선: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 820) {S("path", {d: `M${x + 80} 1880 L${x + 80} 1640`, stroke: "#ddd", "stroke-width": 4}, fs);
    S("ellipse", {cx: x + 80, cy: 1580, rx: 70, ry: 85, fill: flags[(x / 820) % 4]}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.festival = (lt, t0, tT) => {w.fest.forEach(pair => pair.forEach((p, j) => {p.im.style.opacity = P(lt, t0 + p.k * .2, .3);
      imgAt(p.im, p.px, 780 - 8 * Math.abs(Math.sin(lt * 3 + p.k + j * .3)), 1, 0)}));
    w.festT.textContent = lt > tT ? "일란성 쌍둥이를 조사" : ""};
  w.compare = (lt, t0, tH) => {w.cmp.forEach((c, i) => {const o = P(lt, t0 + i * .25, .3); c.p.style.opacity = o; c.cap.style.opacity = o; c.lab.setAttribute("opacity", o)});
    w.cmpQ.textContent = lt > tH ? "학교 덕분일까?" : (lt > t0 ? "오래 공부한 사람이 더 번다" : "");
    w.hid.forEach((h, i) => {const o = P(lt, tH + .3 + i * .3, .3); h.im.style.opacity = o; h.t.setAttribute("opacity", o)})};
  w.twins = (lt, t0, tB, tN, tD, tE) => {w.same.setAttribute("opacity", P(lt, t0 + .4, .3));
    w.tw.forEach((t, i) => {t.p.style.opacity = P(lt, t0 + i * .2, .3); const u = ease((lt - tB - i * .2) / .7);
      t.bar.setAttribute("width", 260 * t.yr / 16 * u); t.t.textContent = lt > tB ? Math.round(t.yr * u) + "년" : ""});
    w.num.textContent = lt > tN ? "임금 차이 28%" : ""; w.line.setAttribute("width", 560 * ease((lt - tD) / .5));
    w.den.textContent = lt > tD ? "학력 차이 2년" : ""; w.eq.textContent = lt > tE ? "= 1년에 " + Math.round(lerp(0, 14, ease((lt - tE) / .8))) + "%" : ""};
  w.errs = (lt, t0, tS, tB, tC) => {w.errT.textContent = lt > tS ? "그래서: 서로의 학력도 따로 묻기" : (lt > t0 ? "자기 학력을 틀리게 말하기도" : "");
    w.pr.forEach(p => p.p.style.opacity = P(lt, t0, .3));
    w.bub.forEach((b, i) => b.gg.setAttribute("opacity", i === 2 ? P(lt, t0 + .3, .3) : P(lt, tB + i * .25, .3)));
    w.chk.setAttribute("opacity", P(lt, tC, .3))};
  w.result = (lt, t0, tA) => {w.rT.setAttribute("opacity", P(lt, t0, .3));
    w.rb.forEach((b, i) => {const h = 440 * b.f * ease((lt - t0 - i * .4) / .8); b.bar.setAttribute("y", 980 - h); b.bar.setAttribute("height", h); b.lab.setAttribute("opacity", P(lt, t0, .3))});
    w.rConcept.textContent = lt > t0 + .3 ? "더 작게 보임" : "";
    w.r16.textContent = lt > t0 + .9 ? "+" + Math.round(lerp(0, 12, ease((lt - t0 - .9) / .6))) + "~" + Math.round(lerp(0, 16, ease((lt - t0 - .9) / .6))) + "%" : "";
    w.ab.setAttribute("opacity", P(lt, tA, .3))};
  w.festival(-99, 99, 99); w.compare(-99, 99, 99); w.twins(-99, 99, 99, 99, 99, 99); w.errs(-99, 99, 99, 99); w.result(-99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["학교 **1년** 더 다니면 얼마를 더 벌까?", "학교를 일 년 더 다니면, 돈을 얼마나 더 벌까요?", "pop"],
  ["1994년 **AER**에 실린 논문", "천구백구십사 년에 나온 논문입니다."],
  ["저자: 애셴펠터·크루거_교수", "이 논문은, 애셴펠터 교수와 크루거 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: twinWorld(el)};
    c.h = kin(hud, 120, "학교 1년 = **임금 몇 %**?", 88);
    c.j = kin(hud, 120, "**1994** · AER", 96);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.festival(lt, .2, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 문제: 그냥 비교하면 */
scene({id: "problem", lines: [
  ["오래 **공부한** 사람이 돈을 더 번다", "공부를 오래 한 사람이, 돈을 더 버는 건 사실입니다.", "whoosh@0.1"],
  ["그런데 그게 정말 **학교 덕분**일까?", "그런데 그게, 정말 학교 덕분일까요?"],
  ["원래 **능력**이나 **집안**이 달라서일 수도", "원래 능력이나 집안이 달라서, 공부도 오래 하고 돈도 더 버는 것일 수도 있습니다."]],
  build(el, hud) {
    const c = {w: twinWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.festival(lt, -9, 99); w.pan(whip(lt, 0, 0, 1080, .9)); w.compare(lt, .6, L[1] + .1);
    c.o.up(lt, {mood: lt > L[1] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 쌍둥이 축제 */
scene({id: "festival", lines: [
  ["그래서 찾아간 곳: **쌍둥이 축제** (1991년)", "그래서 두 사람은, 미국 오하이오주에서 열린, 쌍둥이 축제를 찾아갔습니다.", "whoosh@0.1"],
  ["**일란성 쌍둥이** = 유전자 같고, 같은 집", "일란성 쌍둥이는, 유전자가 같고, 같은 집에서 자랐습니다."],
  ["쌍둥이 **안에서** 비교하면 능력·집안 영향이 빠진다", "그러니 쌍둥이 안에서 비교하면, 능력과 집안의 영향이 빠집니다.", "ding"]],
  build(el, hud) {
    const c = {w: twinWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.compare(lt, -9, -9); w.pan(whip(lt, 0, 1080, 0, .9)); w.festival(lt, -9, L[1] + .1);
    c.o.up(lt, {mood: lt > L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 4. 쌍둥이 나눗셈 */
scene({id: "within", lines: [
  ["예: 형은 **16년**, 동생은 **14년** 공부", "예를 들어, 형은 십육 년, 동생은 십사 년 공부했다고 해 봅시다.", "whoosh@0.1"],
  ["두 사람의 **임금 차이**를", "그러면 두 사람의 임금 차이를,"],
  ["**학력 차이 2년**으로 나누면", "두 사람의 학력 차이, 두 해로 나누면,"],
  ["= 학교 **1년**의 값", "학교를 일 년 더 다닌 값이, 나옵니다.", "ding"]],
  build(el, hud) {
    const c = {w: twinWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.festival(lt, -9, -9); w.pan(whip(lt, 0, 0, 2160, 1.1)); w.twins(lt, .9, 1.4, L[1] + .2, L[2] + .2, L[3] + .1);
    c.o.up(lt, {mood: lt > L[3] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 5. 응답 오차 */
scene({id: "error", lines: [
  ["문제: 자기 학력을 **틀리게** 말하기도", "그런데 문제가 있습니다. 사람들은 자기 학력을, 가끔 틀리게 말합니다.", "whoosh@0.1"],
  ["쌍둥이 사이 차이는 **작아서** 작은 실수에도 흔들린다", "쌍둥이 사이의 학력 차이는 작아서, 작은 실수에도 크게 흔들립니다."],
  ["그러면 효과가 실제보다 **작아 보인다**", "그러면 학교의 효과가, 실제보다 작아 보이게 됩니다."],
  ["그래서: 서로의 학력도 **따로** 물었다", "그래서 두 사람은, 쌍둥이 각자에게 형제의 학력도 따로 물었습니다.", "pop"],
  ["두 답을 맞춰 보면 → **오차 크기**를 안다", "두 답을 맞춰 보면, 오차가 얼마나 되는지 알 수 있고, 그만큼 바로잡을 수 있습니다."]],
  build(el, hud) {
    const c = {w: twinWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.twins(lt, -9, -9, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.errs(lt, .6, L[3] + .1, L[3] + .4, L[4] + .2);
    c.o.up(lt, {mood: lt < L[3] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 6. 결과 */
scene({id: "result", lines: [
  ["바로잡고 나니: 학교 1년 → 임금 **약 12~16%↑**", "이렇게 바로잡고 나니, 학교를 일 년 더 다니면, 임금이 약 십이 퍼센트에서, 십육 퍼센트 늘었습니다.", "coin"],
  ["능력 차이가 부풀렸다는 **증거는 없었다**", "능력 차이가 효과를 부풀렸다는 증거는 없었습니다."],
  ["오히려 응답 **오차**가 효과를 낮춰 보이게 했다", "오히려 응답 오차가, 효과를 낮춰 보이게 하고 있었죠."]],
  build(el, hud) {
    const c = {w: twinWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.errs(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.result(lt, .8, L[1] + .2);
    c.o.up(lt, {mood: lt > 1.6 && lt < L[1] ? "surprised" : "happy", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**새 쌍둥이_표본으로 본** **교육의_경제적_수익**〉", "논문 제목은, 새 쌍둥이 표본으로 본, 교육의 경제적 수익입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: twinWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.festival(lt, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
