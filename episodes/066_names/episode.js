/* 오늘의 경제 066 — 이름이 인생을 바꿀까 (v3: 부엉이 진행자·한 공간 카메라 이동·출생 기록 잇기·1970년대 변화·40%·가정환경 신호·같은 형편 비교)
   논문: Fryer, R. G. Jr. & Levitt, S. D. (2004) "The Causes and Consequences of Distinctively Black Names",
         Quarterly Journal of Economics 119(3): 767–805. (NBER w9938)
   확인(2026-12-23, 원문 PDF 는 네트워크 차단 — NBER·RePEc 초록, 검색 스니펫):
   - 1960년대에는 흑인과 백인이 비교적 비슷한 이름을 지었다. 1970년대 초 짧은 기간에 크게 바뀌었고,
     특히 인종적으로 분리된 동네에 사는 흑인 부모가 점점 더 고유한 이름을 골랐다(초록)
   - 최근 캘리포니아 흑인 여자아이의 40% 넘게가, 그해 태어난 약 10만 명의 백인 여자아이 중 아무도 받지 않은 이름을 받았다(본문, 검색 스니펫)
   - 캘리포니아 행정 자료: 아이의 출생 기록을 엄마의 출생 기록과 연결(검색 스니펫)
   - 지난 20년 사이 태어난 흑인 아이에게 이름은 사회경제적 지위의 강한 신호(초록)
   - 태어날 때의 형편을 통제하면, 흑인 고유 이름과 이후 삶의 성과 사이에 부정적 관계가 없다(초록)
   그 밖의 비율·그래프 크기는 개념 그림. 실제 이름 예시는 쓰지 않는다. */
Object.assign(EP, {no: 66, style: "v2", title: "이름이 인생을 바꿀까", hook: "이름이 아이의 인생을 바꿀까?",
  bgm: {seed: 166, bpm: 96, mood: "bright"},
  paper: {journal: "Quarterly Journal of Economics", year: 2004, authors: "Roland G. Fryer Jr., Steven D. Levitt",
          title: "The Causes and Consequences of Distinctively Black Names",
          ko: "흑인 고유 이름의 원인과 결과", cite: "119(3): 767–805", url: "https://ideas.repec.org/a/oup/qjecon/v119y2004i3p767-805..html"},
  yt: {title: "이름이 아이의 인생을 바꿀까? 출생 기록으로 본 답 #경제 #shorts",
       desc: "이력서 이름만 바꿔도 면접 연락이 달라진다는 실험이 있었다. 그렇다면 흑인 고유의 이름을 가진 아이는 평생 손해를 볼까? 프라이어와 레빗은 캘리포니아의 출생 기록을 모아, 아이의 기록을 엄마가 태어났을 때의 기록과 이었다. 1960년대에는 흑인과 백인 부모가 비슷한 이름을 지었지만, 1970년대 초 짧은 사이에 크게 달라졌고, 특히 흑인끼리 모여 사는 동네에서 고유한 이름이 늘었다. 최근 캘리포니아 흑인 여자아이의 40% 넘게가, 그해 태어난 백인 여자아이 약 10만 명 중 아무도 갖지 않은 이름을 받았다. 이런 이름은 가정환경을 알려 주는 신호가 됐다. 하지만 태어날 때의 형편이 같은 사람끼리 비교하면, 이름과 이후 삶 사이에 나쁜 관계는 보이지 않았다. 이름은 원인이라기보다 가정환경을 보여 주는 결과였다. (그래프는 개념 그림이다.)",
       tags: ["경제", "계량경제학", "상관과인과", "이름", "레빗", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 5400;                       // 0 이력서 | 1080 출생 기록 | 2160 시대 변화 | 3240 신호 | 4320 같은 형편 비교
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#2e2a44"], [1, "#463e5e"]]); lg("floor", [[0, "#3e3a50"], [.2, "#24202e"], [1, "#0c0a10"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 0; x < WW; x += 270) S("rect", {x: x + 100, y: 160, width: 150, height: 210, rx: 10, fill: "#3a3454", opacity: .55}, g);   // 벽 서랍(기록 보관실)
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const tag = (x, y, t, c, fs) => {const gg = S("g", {opacity: 0}, g);
    S("rect", {x: x - 125, y: y - 32, width: 250, height: 64, rx: 32, fill: c}, gg);
    ST(gg, x, y + 12, t, {"font-size": fs || 34, "font-weight": 900, fill: "#10182a"}); return gg};
  // 0: 이력서 실험(003편)
  panel(0, "이름만 바꾼 이력서");
  w.cv = [[300, "흔한 이름", BLUE, 3], [780, "흑인 고유 이름", GOLD, 2]].map(([x, t, c, k]) => {
    const e = img(w.layer, "page", x, 830, 260); e.style.opacity = 0;
    const tg = tag(x, 900, t, c, t.length > 5 ? 30 : 34);
    const ph = Array.from({length: k}, (_, i) => {const p = img(w.layer, "telephone_receiver", x - (k - 1) * 45 + i * 90, 1020, 80); p.style.opacity = 0; return p});
    return {e, tg, ph}});
  w.cvT = ST(g, 540, 470, "면접 연락이 달랐다", {"font-size": 44, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  // 1080: 출생 기록 잇기
  const X = 1080; panel(X, "캘리포니아 출생 기록");
  w.mom = img(w.layer, "woman", X + 270, 740, 250); w.mom.style.opacity = 0;
  w.kid = img(w.layer, "baby", X + 810, 740, 200); w.kid.style.opacity = 0;
  w.momC = img(w.layer, "identification_card", X + 270, 900, 150); w.momC.style.opacity = 0;
  w.kidC = img(w.layer, "identification_card", X + 810, 900, 150); w.kidC.style.opacity = 0;
  w.momT = ST(g, X + 270, 960, "엄마가 태어날 때 기록", {"font-size": 34, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.kidT = ST(g, X + 810, 960, "아이의 출생 기록", {"font-size": 34, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.link = S("path", {d: `M${X + 380} 830 Q${X + 540} 740 ${X + 700} 830`, stroke: GOLD, "stroke-width": 8, fill: "none", "stroke-linecap": "round", "stroke-dasharray": "16 12", opacity: 0}, g);
  w.linkT = ST(g, X + 540, 730, "연결", {"font-size": 40, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  w.grow = ST(g, X + 540, 480, "이름 → 자라서 엄마가 됐을 때의 삶", {"font-size": 38, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  // 2160: 시대 변화 (개념 그림) + 40%
  const Z = 2160; panel(Z, "흑인 고유 이름의 비율"); concept(Z, 555);
  const gx0 = Z + 160, gx1 = Z + 920, gy = 600, gh = 170;
  S("line", {x1: gx0, y1: gy, x2: gx1, y2: gy, stroke: "#9fb0c8", "stroke-width": 4}, g);
  [["1960", 0], ["1970", .33], ["1980", .66], ["1990", 1]].forEach(([t, u]) => ST(g, gx0 + 40 + u * (gx1 - gx0 - 80), gy + 40, t, {"font-size": 34, "font-weight": 800, fill: "#cfd8e6"}));
  const pts = [], fx = u => u < .3 ? .12 : u < .45 ? .12 + (u - .3) / .15 * .6 : .72 + (u - .45) * .4;
  for (let i = 0; i <= 60; i++) {const u = i / 60; pts.push([gx0 + 40 + u * (gx1 - gx0 - 80), gy - fx(u) * gh * 1.15])}
  w.curve = S("path", {d: "M" + pts.map(p => p.map(v => v.toFixed(1)).join(" ")).join(" L"), stroke: GOLD, "stroke-width": 7, fill: "none", "stroke-linecap": "round"}, g);
  w.jump = ST(g, Z + 330, 530, "1970년대 초 급변", {"font-size": 36, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  w.girls = Array.from({length: 10}, (_, i) => {const x = Z + 160 + (i % 5) * 190, y = 860 + Math.floor(i / 5) * 170;
    const e = img(w.layer, "girl", x, y, 110); e.style.opacity = 0; return {e, x, y, hi: i < 4}});
  w.uniq = Array.from({length: 4}, (_, i) => {const x = Z + 160 + i * 190; return S("circle", {cx: x, cy: 805, r: 70, fill: "rgba(242,193,78,.22)", stroke: GOLD, "stroke-width": 5, opacity: 0}, g)});
  w.pct = ST(g, Z + 540, 715, "", {"font-size": 36, "font-weight": 900, fill: GOLD, ...halo});
  // 3240: 신호
  const Q = 3240; panel(Q, "이름 = 가정환경의 단서");
  w.nm = tag(Q + 240, 640, "흑인 고유 이름", GOLD, 30);
  w.arr = S("path", {d: `M${Q + 370} 640 L${Q + 600} 640`, stroke: "#fff", "stroke-width": 8, "stroke-linecap": "round", opacity: 0}, g);
  w.arrH = S("path", {d: `M${Q + 612} 640 l-28 -18 l0 36 Z`, fill: "#fff", opacity: 0}, g);
  w.home = img(w.layer, "derelict_house", Q + 790, 720, 200); w.home.style.opacity = 0;
  w.homeT = ST(g, Q + 640, 800, "형편이 어려운 가정이 많았다", {"font-size": 40, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  w.q = ST(g, Q + 540, 930, "그럼 이름 때문에 삶이 나빠졌을까?", {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  // 4320: 같은 형편끼리 비교
  const R = 4320; panel(R, "태어날 때 형편이 같은 사람끼리");
  w.house = img(w.layer, "house_with_garden", R + 540, 540, 150); w.house.style.opacity = 0;
  w.pp = [[R + 300, "흔한 이름", BLUE], [R + 780, "흑인 고유 이름", GOLD]].map(([x, t, c]) => {
    const e = img(w.layer, "woman", x, 820, 210); e.style.opacity = 0; return {e, tg: tag(x, 860, t, c, t.length > 5 ? 30 : 34), x}});
  w.bars = [[R + 300, BLUE], [R + 780, GOLD]].map(([x, c]) => S("rect", {x: x - 70, y: 1000, width: 140, height: 0, rx: 10, fill: c, opacity: .9}, g));
  w.eq = ST(g, R + 540, 990, "=", {"font-size": 120, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.eqT = ST(g, R + 540, 610, "이후 삶: 나쁜 관계 없음", {"font-size": 42, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.lifeT = ST(g, R + 540, 1045, "이후 삶의 성과", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6", opacity: 0, ...halo});
  concept(R, 380);
  // 앞쪽(흐린) 서류 상자: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 880) {S("rect", {x: x + 60, y: 1560, width: 300, height: 160, rx: 10, fill: "#5a4a36"}, fs);
    S("rect", {x: x + 60, y: 1560, width: 300, height: 26, rx: 8, fill: "#6e5c44"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.cvS = (lt, t0, tP) => {w.cv.forEach((c, i) => {c.e.style.opacity = P(lt, t0 + i * .3, .3); c.tg.setAttribute("opacity", P(lt, t0 + .3 + i * .3, .3));
      c.ph.forEach((p, k) => {p.style.opacity = P(lt, tP + k * .25 + i * .1, .25)})});
    w.cvT.setAttribute("opacity", P(lt, tP + 1, .3))};
  w.recS = (lt, t0, tL, tG) => {w.mom.style.opacity = w.momC.style.opacity = P(lt, t0, .3); w.momT.setAttribute("opacity", P(lt, t0, .3));
    w.kid.style.opacity = w.kidC.style.opacity = P(lt, t0 + .5, .3); w.kidT.setAttribute("opacity", P(lt, t0 + .5, .3));
    w.link.setAttribute("opacity", P(lt, tL, .3)); w.link.style.strokeDashoffset = -lt * 30; w.linkT.setAttribute("opacity", P(lt, tL, .3));
    w.grow.setAttribute("opacity", P(lt, tG, .3))};
  const LEN = 1200;
  w.curve.setAttribute("stroke-dasharray", LEN);
  w.trS = (lt, t0, t1, tJ, tG) => {const u = clamp((lt - t0) / 1.2) * .2 + clamp((lt - t1) / 1.6) * .8;
    w.curve.setAttribute("stroke-dashoffset", LEN * (1 - u)); w.curve.setAttribute("opacity", lt > t0 ? 1 : 0);
    w.jump.setAttribute("opacity", P(lt, tJ, .3));
    w.girls.forEach((gi, i) => {gi.e.style.opacity = P(lt, tG + i * .06, .25)});
    w.uniq.forEach((t, i) => t.setAttribute("opacity", P(lt, tG + 1 + i * .2, .25)));
    w.pct.textContent = lt > tG + 1.8 ? "10명 중 4명 넘게: 백인 아이 중 아무도 없는 이름" : ""; };
  w.sigS = (lt, t0, tH, tQ) => {w.nm.setAttribute("opacity", P(lt, t0, .3)); [w.arr, w.arrH].forEach(e => e.setAttribute("opacity", P(lt, t0 + .5, .3)));
    w.home.style.opacity = P(lt, t0 + .8, .3); w.homeT.setAttribute("opacity", P(lt, tH, .3)); w.q.setAttribute("opacity", P(lt, tQ, .3))};
  w.cmpS = (lt, t0, tP, tE) => {w.house.style.opacity = P(lt, t0, .3);
    w.pp.forEach((p, i) => {p.e.style.opacity = P(lt, tP + i * .3, .3); p.tg.setAttribute("opacity", P(lt, tP + .2 + i * .3, .3))});
    w.bars.forEach((b, i) => {const h = 110 * ease((lt - tE - i * .2) / .8); b.setAttribute("y", 1000 - h); b.setAttribute("height", h)});
    w.eq.setAttribute("opacity", P(lt, tE + .8, .3)); w.eqT.setAttribute("opacity", P(lt, tE + .8, .3)); w.lifeT.setAttribute("opacity", P(lt, tE, .3))};
  w.cvS(-99, 99, 99); w.recS(-99, 99, 99, 99); w.trS(-99, 99, 99, 99, 99); w.sigS(-99, 99, 99, 99); w.cmpS(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["이름이 **인생을** 바꿀까?", "이름이, 아이의 인생을 바꿀까요?", "pop"],
  ["2004년 **QJE** 논문", "이천사 년, 경제학 학술지인, 쿼털리 저널 오브 이코노믹스에 실렸습니다."],
  ["저자: 프라이어·레빗_교수", "저자는, 롤런드 프라이어 교수와, 스티븐 레빗 교수입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "이름 → **인생**?", 100);
    c.j = kin(hud, 120, "**2004** · QJE", 84);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(1080); w.recS(lt, .3, 99, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 이력서 실험에서 출발 */
scene({id: "cv", lines: [
  ["이름만 바꾼 이력서: **면접_연락**이 달랐다", "앞서 소개한 이력서 실험이 있었죠. 이름만 흑인풍으로 바꿨더니, 면접 연락이 줄었습니다.", "whoosh@0.1"],
  ["그렇다면 그런 이름은 **평생_손해**일까?", "그렇다면, 그런 이름을 가진 아이는, 평생 손해를 볼까요?"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.recS(lt, -9, 99, 99); w.pan(whip(lt, 0, 1080, 0, 1)); w.cvS(lt, .8, 2.6);
    c.o.up(lt, {mood: lt > L[1] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 자료 */
scene({id: "data", lines: [
  ["캘리포니아의 **출생_기록**을 모았다", "연구팀은, 캘리포니아의 출생 기록을 모았습니다.", "whoosh@0.1"],
  ["아이 기록 ↔ **엄마가_태어날_때의_기록**", "그리고 아이의 출생 기록을, 엄마가 태어났을 때의 기록과 이어 붙였죠.", "pop"],
  ["어떤 이름의 여자아이가 **자라서_엄마가_됐을_때**를 본다", "그러면 어떤 이름으로 태어난 여자아이가, 자라서 엄마가 됐을 때의 삶을 볼 수 있습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.cvS(lt, -9, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.recS(lt, .8, L[1] + .4, L[2] + .3);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 시대 변화 */
scene({id: "trend", lines: [
  ["1960년대: 흑인·백인 부모의 이름이 **비슷했다**", "천구백육십 년대에는, 흑인과 백인 부모가, 비슷한 이름을 지었습니다.", "whoosh@0.1"],
  ["1970년대 초: 짧은 사이 **확_달라졌다**", "그런데 천구백칠십 년대 초, 짧은 사이에 확 달라졌죠.", "pop"],
  ["특히 **흑인끼리_모여_사는_동네**에서", "특히 흑인끼리 모여 사는 동네에서, 흑인만 쓰는 이름이 크게 늘었습니다."],
  ["흑인 여자아이 **40%_넘게**: 백인 중 아무도 없는 이름", "최근 캘리포니아에서는, 흑인 여자아이 중 사십 퍼센트 넘게가, 그해 태어난 백인 여자아이 약 십만 명 중, 아무도 갖지 않은 이름을 받았습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.recS(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.trS(lt, 1.0, L[1] + .2, L[1] + .8, L[3] + .2);
    c.o.up(lt, {mood: lt > L[3] + 3 ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 신호 */
scene({id: "signal", lines: [
  ["이런 이름은 **가정환경의_단서**가 됐다", "이런 이름은, 가정환경을 알려 주는 단서가 됐습니다.", "whoosh@0.1"],
  ["평균적으로 **형편이_어려운** 가정이 많았다", "평균적으로, 형편이 어려운 가정의 아이가 많았죠."],
  ["그럼 이름 **때문에** 삶이 나빠졌을까?", "그렇다면, 이름 때문에 삶이 나빠진 걸까요?", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.trS(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.sigS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 6. 결과 */
scene({id: "result", lines: [
  ["태어날 때 **형편이_같은** 사람끼리 비교", "연구팀은, 태어날 때의 형편이 같은 사람끼리 비교했습니다.", "whoosh@0.1"],
  ["이름과 이후 삶 사이 **나쁜_관계가_없었다**", "그러자, 흑인 고유 이름과, 커서 살아가는 모습 사이에, 나쁜 관계가 보이지 않았습니다.", "ding"],
  ["이름은 원인보다 **가정환경의_결과**", "이름은 원인이라기보다, 가정환경을 보여 주는 결과였던 거죠."],
  ["다만 이름만 보는 순간의 **차별까지_없다는_뜻은_아니다**", "다만, 이력서처럼 이름만 보고 판단하는 순간의 차별까지, 없다는 뜻은 아닙니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.sigS(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.cmpS(lt, .9, 1.6, L[1] + .2);
    c.o.up(lt, {mood: lt > L[3] ? "skeptical" : lt > L[1] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["같이 나타난다고 **원인은 아니다**", "같이 나타난다고, 원인은 아니라는 걸 보여 준 논문입니다.", "ding"],
  ["〈흑인_고유_이름의 **원인과_결과**〉", "논문 제목은, 흑인 고유 이름의 원인과 결과입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "상관 ≠ **인과**", 110);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(4320); w.cmpS(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
