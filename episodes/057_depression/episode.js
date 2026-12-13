/* 오늘의 경제 057 — 젊을 때 본 주식시장 (v3: 부엉이 진행자·한 공간 카메라 이동·주가 연표·세대 기억 말풍선·설문·결과 목록·기억 무게 막대)
   논문: Malmendier, U. & Nagel, S. (2011) "Depression Babies: Do Macroeconomic Experiences Affect Risk Taking?",
         Quarterly Journal of Economics 126(1): 373–416.
   확인(2026-12-14, 원문은 유료 — EconPapers의 QJE 초록, NBER w14813 초록, Stanford GSB 소개):
   - 1960~2007년 소비자 금융 조사(SCF) 자료(QJE 초록; 작업 논문은 1964~2004)
   - 살면서 낮은 주식 수익률을 겪은 사람: 위험 감수 의향 낮음, 주식 보유 가능성 낮음, 보유해도 유동 자산 중 주식 비중 낮음, 미래 주식 수익 기대 낮음
   - 낮은 채권 수익률을 겪으면 채권 보유 가능성 낮음
   - 나이·연도·가구 특성을 통제
   - 최근 경험일수록 효과가 크고, 특히 젊은 사람에게서; 어릴 때 경험도 수십 년 뒤까지 유의(작업 논문 초록)
   주가 연표·기억 무게 막대는 개념 그림. 효과 크기 숫자는 확인 못 해 쓰지 않음. */
Object.assign(EP, {no: 57, style: "v2", title: "젊을 때 본 주식시장", hook: "젊을 때 본 주식시장이 평생 투자를 정한다?",
  bgm: {seed: 157, bpm: 90, mood: "calm"},
  paper: {journal: "Quarterly Journal of Economics", year: 2011, authors: "Ulrike Malmendier, Stefan Nagel",
          title: "Depression Babies: Do Macroeconomic Experiences Affect Risk Taking?",
          ko: "대공황 세대: 경제 경험이 위험 감수를 바꾸는가", cite: "126(1): 373–416", url: "https://econpapers.repec.org/RePEc:oup:qjecon:v:126:y:2011:i:1:p:373-416"},
  yt: {title: "젊을 때 본 주식시장이 평생 투자를 정한다? 대공황 세대 #경제 #shorts",
       desc: "대공황을 겪은 세대는 평생 주식을 멀리했다는 말이 있다. 정말일까? 말멘디어와 나겔은 1960년부터 2007년까지 미국 가계를 조사한 소비자 금융 조사 자료를 썼다. 같은 해에 조사해도 나이가 다르면, 살면서 본 주식시장이 다르다. 두 사람은 각자가 태어나서 지금까지 겪은 주식 수익률을 계산하고, 나이와 연도, 가구 특성의 영향은 빼고 비교했다. 그 결과 낮은 주식 수익률을 겪은 사람일수록 금융 위험을 덜 지려 했고, 주식을 가질 가능성이 낮았으며, 가져도 주식 비중이 작았고, 앞으로의 주식 수익도 낮게 기대했다. 채권도 마찬가지로, 낮은 채권 수익을 겪은 사람은 채권을 덜 가졌다. 최근 경험일수록, 특히 젊은 사람에게 영향이 컸지만, 어릴 때 겪은 일도 수십 년 뒤까지 영향을 남겼다. (화면의 주가 연표와 기억 막대는 개념 그림이다.)",
       tags: ["경제", "행동경제학", "재무", "경험", "주식", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a";
const WW = 5400;                       // 0 주가 연표 | 1080 두 세대 | 2160 설문 | 3240 결과 | 4320 기억 무게
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function dbWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#3a3226"], [1, "#54483a"]]); lg("floor", [[0, "#3a2e22"], [.2, "#241c14"], [1, "#0e0a08"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 0; x < WW; x += 360) S("rect", {x: x + 40, y: 120, width: 120, height: 150, rx: 8, fill: "#000", opacity: .08}, g);
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .84}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  // 0: 주가 연표 (개념)
  panel(0, "미국 주식시장, 세대마다 다른 기억"); concept(0);
  const R = rng(57), pts = []; let v = 40;
  for (let i = 0; i <= 77; i++) {const yr = 1930 + i; v += yr < 1933 ? -6 : yr < 1950 ? .6 : yr < 1966 ? 1.6 : yr < 1982 ? -.4 + (R() - .5) * 3 : yr < 2000 ? 2.6 : yr < 2003 ? -5 : 1.5;
    v = Math.max(8, v); pts.push([150 + i * 10.3, 960 - v * 3.4])}
  w.tl = S("path", {d: "", stroke: GOLD, "stroke-width": 8, fill: "none", "stroke-linejoin": "round"}, g); w.tlP = pts;
  [[1930, "1930"], [1970, "1970"], [2007, "2007"]].forEach(([y, t]) => ST(g, 150 + (y - 1930) * 10.3, 1000, t, {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"}));
  w.dep = ST(g, 300, 820, "대공황", {"font-size": 40, "font-weight": 900, fill: RED, opacity: 0, ...halo});
  w.boom = ST(g, 800, 470, "호황", {"font-size": 40, "font-weight": 900, fill: GREEN, opacity: 0, ...halo});
  // 1080: 두 세대
  const X = 1080; panel(X, "같은 해, 다른 기억");
  w.gen = [[X + 300, "older_person", "chart_decreasing", "대공황을 겪은 세대", RED], [X + 780, "person", "chart_increasing", "호황만 본 세대", GREEN]].map(([x, p, ic, t, c]) => {
    const im = img(w.layer, p, x, 940, p === "person" ? 260 : 170); im.style.opacity = 0;
    const bub = S("g", {opacity: 0}, g); S("ellipse", {cx: x, cy: 520, rx: 150, ry: 110, fill: "#fff"}, bub);
    S("circle", {cx: x - 40, cy: 650, r: 18, fill: "#fff"}, bub); S("circle", {cx: x - 60, cy: 690, r: 10, fill: "#fff"}, bub);
    const ii = img(w.layer, ic, x, 590, 130); ii.style.opacity = 0;
    const lab = ST(g, x, 1010, t, {"font-size": 34, "font-weight": 900, fill: c, opacity: 0, ...halo});
    return {im, bub, ii, lab}});
  // 2160: 설문
  const Z = 2160; panel(Z, "자료: 미국 가계 설문");
  w.clip = img(w.layer, "clipboard", Z + 540, 620, 200); w.clip.style.opacity = 0;
  w.s1 = ST(g, Z + 540, 700, "", {"font-size": 46, "font-weight": 900, fill: GOLD, ...halo});
  w.s2 = ST(g, Z + 540, 790, "", {"font-size": 36, "font-weight": 900, fill: "#fff", ...halo});
  w.s3 = ST(g, Z + 540, 880, "", {"font-size": 36, "font-weight": 900, fill: TEAL, ...halo});
  w.s4 = ST(g, Z + 540, 960, "", {"font-size": 34, "font-weight": 900, fill: "#cfd8e6", ...halo});
  // 3240: 결과 목록
  const Y = 3240; panel(Y, "낮은 주식 수익률을 겪은 사람");
  w.rows = ["금융 위험을 덜 지려 한다", "주식을 가질 가능성 ↓", "가져도 주식 비중 ↓", "앞으로의 수익 기대 ↓"].map((t, i) => {
    const gg = S("g", {opacity: 0}, g); S("rect", {x: Y + 130, y: 440 + i * 120, width: 820, height: 96, rx: 20, fill: "#24324a"}, gg);
    ST(gg, Y + 540, 502 + i * 120, t, {"font-size": 40, "font-weight": 900, fill: i ? CORAL : GOLD}); return gg});
  w.bond = ST(g, Y + 540, 1020, "채권도 마찬가지: 낮은 채권 수익 → 채권 덜 보유", {"font-size": 32, "font-weight": 900, fill: BLUE, opacity: 0, ...halo});
  // 4320: 기억 무게
  const Q = 4320; panel(Q, "얼마나 오래 남을까?"); concept(Q, 420);
  w.wb = Array.from({length: 12}, (_, k) => {const x = Q + 170 + k * 66, f = .18 + .82 * Math.pow(k / 11, 2);
    return {x, f, bar: S("rect", {x, y: 0, width: 48, height: 0, rx: 8, fill: k > 8 ? GOLD : "#8fa0b8"}, g)}});
  ST(g, Q + 200, 1000, "어릴 때", {"font-size": 32, "font-weight": 800, fill: "#cfd8e6"}); ST(g, Q + 860, 1000, "최근", {"font-size": 32, "font-weight": 800, fill: "#cfd8e6"});
  w.wR = ST(g, Q + 760, 500, "", {"font-size": 38, "font-weight": 900, fill: GOLD, ...halo});
  w.wE = ST(g, Q + 330, 700, "", {"font-size": 34, "font-weight": 900, fill: TEAL, ...halo});
  // 앞쪽(흐린) 액자: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 900) {S("rect", {x: x + 40, y: 1540, width: 220, height: 160, rx: 10, fill: "#6a5030"}, fs);
    S("rect", {x: x + 58, y: 1558, width: 184, height: 124, fill: "#c8b898"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.time = (lt, t0, tD, tB) => {const u = clamp((lt - t0) / 2.4, 0, 1), k = Math.max(1, Math.round(u * 77));
    w.tl.setAttribute("d", lt > t0 ? "M" + w.tlP.slice(0, k + 1).map(p => p.join(" ")).join(" L") : "");
    w.dep.setAttribute("opacity", P(lt, tD, .3)); w.boom.setAttribute("opacity", P(lt, tB, .3))};
  w.gens = (lt, t0, tB) => w.gen.forEach((gg, i) => {const o = P(lt, t0 + i * .3, .3); gg.im.style.opacity = o; gg.lab.setAttribute("opacity", o);
    const b = P(lt, tB + i * .4, .3); gg.bub.setAttribute("opacity", b); gg.ii.style.opacity = b});
  w.survey = (lt, t0, t2, t3, t4) => {w.clip.style.opacity = P(lt, t0, .3); w.s1.textContent = lt > t0 + .3 ? "1960~2007년" : "";
    w.s2.textContent = lt > t2 ? "각자 살면서 겪은 주식 수익률 계산" : ""; w.s3.textContent = lt > t3 ? "나이·연도·가구 특성은 빼고 비교" : "";
    w.s4.textContent = lt > t4 ? "(소비자 금융 조사)" : ""};
  w.res = (lt, ts, tB) => {w.rows.forEach((r, i) => r.setAttribute("opacity", P(lt, ts[i], .3))); w.bond.setAttribute("opacity", P(lt, tB, .3))};
  w.mem = (lt, t0, tR, tE) => {w.wb.forEach((b, k) => {const h = 420 * b.f * ease((lt - t0 - k * .08) / .5); b.bar.setAttribute("y", 960 - h); b.bar.setAttribute("height", h)});
    w.wR.textContent = lt > tR ? "최근 경험이 더 크게" : ""; w.wE.textContent = lt > tE ? "어릴 때 경험도 남는다" : ""};
  w.time(-99, 99, 99, 99); w.gens(-99, 99, 99); w.survey(-99, 99, 99, 99, 99); w.res(-99, [99, 99, 99, 99], 99); w.mem(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["젊을 때 본 주식시장이 **평생 투자**를 정한다?", "젊을 때 본 주식시장이, 평생 투자를 정한다면, 믿어지시나요?", "pop"],
  ["2011년 **QJE**에 실린 논문", "이천십일 년에 나온 논문입니다."],
  ["저자: 말멘디어·나겔_교수", "이 논문은, 말멘디어 교수와 나겔 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: dbWorld(el)};
    c.h = kin(hud, 120, "젊을 때 본 시장 = **평생 투자**?", 80);
    c.j = kin(hud, 120, "**2011** · QJE", 96);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.time(lt, .3, 99, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 질문의 배경 */
scene({id: "story", lines: [
  ["**대공황**을 겪은 세대는", "천구백삼십 년대, 대공황을 겪은 세대는,", "whoosh@0.1"],
  ["평생 **주식을 멀리했다**는 말이 있다", "평생 주식을 멀리했다는 말이 있습니다."],
  ["반대로 **호황**만 본 세대는?", "반대로, 주식이 오르기만 하던 때를 본 세대는 어떨까요?"],
  ["같은 해라도 **나이**가 다르면 본 시장이 다르다", "같은 해라도, 나이가 다르면, 살면서 본 주식시장이 다릅니다.", "pop"]],
  build(el, hud) {
    const c = {w: dbWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.time(lt, -9, .3, L[2] + .1); w.pan(lt < L[3] ? 0 : whip(lt, L[3], 0, 1080, .9)); w.gens(lt, L[3] + .7, L[3] + 1.3);
    c.o.up(lt, {mood: lt > L[3] ? "normal" : "skeptical", look: [.7, -.6]});
  }
});

/* 3. 자료와 방법 */
scene({id: "data", lines: [
  ["자료: **1960~2007년** 미국 가계 설문", "말멘디어와 나겔은, 천구백육십 년부터, 이천칠 년까지의, 미국 가계 설문 자료를 썼습니다.", "whoosh@0.1"],
  ["각자 **살면서 겪은** 주식 수익률을 계산", "그리고 사람마다, 태어나서 지금까지 겪은 주식 수익률을 계산했죠."],
  ["**나이·연도·가구 특성**은 빼고 비교", "나이와 연도, 가구 특성의 영향은 빼고, 비교했습니다."]],
  build(el, hud) {
    const c = {w: dbWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.gens(lt, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.survey(lt, .7, L[1] + .2, L[2] + .2, L[0] + 2.5);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "result", lines: [
  ["낮은 주식 수익률을 겪은 사람은", "그 결과, 낮은 주식 수익률을 겪은 사람일수록,", "whoosh@0.1"],
  ["금융 **위험을 덜** 지려 했고", "금융 위험을 덜 지려 했고,"],
  ["주식을 가질 **가능성도** 낮았고", "주식을 가질 가능성도, 낮았으며,"],
  ["가져도 주식 **비중**이 작았다", "가져도, 주식 비중이 작았습니다."],
  ["앞으로의 주식 수익도 **낮게** 기대했다", "앞으로의 주식 수익도, 낮게 기대했죠.", "ding"],
  ["**채권**도 마찬가지", "채권도 마찬가지로, 낮은 채권 수익을 겪은 사람은, 채권을 덜 가졌습니다."]],
  build(el, hud) {
    const c = {w: dbWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.survey(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.res(lt, [L[1], L[2], L[3], L[4]], L[5] + .2);
    c.o.up(lt, {mood: lt > L[4] && lt < L[5] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 기억의 무게 */
scene({id: "memory", lines: [
  ["**최근** 경험일수록 영향이 컸다", "최근 경험일수록, 영향이 더 컸고,", "whoosh@0.1"],
  ["특히 **젊은 사람**에게서", "특히 젊은 사람에게서 그랬습니다."],
  ["그래도 **어릴 때** 겪은 일은 수십 년 뒤까지 남았다", "그래도 어릴 때 겪은 일은, 수십 년 뒤까지 영향을 남겼죠.", "ding"],
  ["겪은 경제가 **투자 성향**을 만든다", "결국, 살면서 겪은 경제가, 투자 성향을 만든다는 뜻입니다."]],
  build(el, hud) {
    const c = {w: dbWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.res(lt, [-9, -9, -9, -9], -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.mem(lt, .8, .9, L[2] + .2);
    c.o.up(lt, {mood: lt > L[3] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**대공황_세대**: 경제_경험이 위험_감수를 바꾸는가〉", "논문 제목은, 대공황 세대, 경제 경험이 위험 감수를 바꾸는가, 입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: dbWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.time(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
