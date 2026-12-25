/* 오늘의 경제 069 — 이웃과 비교한 고지서가 전기를 아낄까 (v3: 부엉이 진행자·한 공간 카메라 이동·보고서·60만 가구·2.0%·요금 인상 환산·많이 쓰는 집)
   논문: Allcott, H. (2011) "Social Norms and Energy Conservation", Journal of Public Economics 95(9–10): 1082–1095. doi:10.1016/j.jpubeco.2011.03.003
   확인(2026-12-26, 원문은 네트워크 차단 — RePEc·MIT CEEPR 초록):
   - OPOWER 가 주택 전기 고객에게 이웃과 비교한 전기 사용량을 담은 '가정 에너지 보고서' 편지를 보냄(초록)
   - 미국 전역 60만 가구(처치·대조)의 무작위 자연 현장 실험(초록)
   - 평균 프로그램이 에너지 소비를 2.0% 줄임 = 단기 전기 요금 11~20% 인상과 같은 효과(초록)
   - 실험 전 소비 최상위 10%는 6.3% 감소, 최하위 10%는 0.3% 감소(초록)
   막대 길이는 위 숫자에 비례. 보고서 그림은 개념 그림. */
Object.assign(EP, {no: 69, style: "v2", title: "이웃과 비교한 전기 고지서", hook: "옆집과 비교한 고지서가 전기를 아낄까?",
  bgm: {seed: 169, bpm: 96, mood: "bright"},
  paper: {journal: "Journal of Public Economics", year: 2011, authors: "Hunt Allcott",
          title: "Social Norms and Energy Conservation",
          ko: "사회 규범과 에너지 절약", cite: "95(9–10): 1082–1095", url: "https://doi.org/10.1016/j.jpubeco.2011.03.003"},
  yt: {title: "옆집과 비교한 전기 고지서, 전기를 아낄까? 60만 가구 실험 #경제 #shorts",
       desc: "오파워라는 회사는 우리 집 전기 사용량을 비슷한 이웃과 비교해 보여 주는 '가정 에너지 보고서'를 보냈다. 돈을 주지도, 벌금을 매기지도 않고 그저 비교만 보여 준다. 올콧은 미국 여러 지역 60만 가구의 무작위 실험 자료로 효과를 쟀다. 편지를 받은 집은 평균 2.0% 전기를 덜 썼다. 이는 단기적으로 전기 요금을 11~20% 올린 것과 비슷한 효과다. 원래 가장 많이 쓰던 상위 10% 집은 6.3%를 줄였고, 가장 적게 쓰던 하위 10% 집은 0.3%만 줄였다. 가격을 바꾸지 않아도 비교만으로 행동이 바뀐다. (보고서 그림은 개념 그림이다.)",
       tags: ["경제", "행동경제학", "넛지", "에너지", "현장실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8";
const WW = 5400;                       // 0 집 | 1080 보고서 | 2160 60만 가구 | 3240 2.0% | 4320 많이 쓰는 집
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("sky", [[0, "#0c1430"], [.6, "#24305a"], [1, "#4a3a5a"]]); lg("floor", [[0, "#2a3a2a"], [.2, "#1a221a"], [1, "#080a08"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  const r = rng(69); for (let i = 0; i < 160; i++) S("circle", {cx: r() * WW, cy: r() * 300, r: 1 + r() * 1.6, fill: "#fff", opacity: .25 + r() * .4}, g);
  for (let x = 0; x < WW; x += 230) {const h = 140 + r() * 80; S("path", {d: `M${x} 1060 L${x} ${1060 - h} L${x + 100} ${1000 - h} L${x + 200} ${1060 - h} L${x + 200} 1060 Z`, fill: "#1c2238", opacity: .7}, g);
    if (r() < .6) S("rect", {x: x + 80, y: 1060 - h + 30, width: 40, height: 40, fill: "#ffcf7a", opacity: .45}, g)}   // 동네 지붕
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 36, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const ic = (nm, x, y, sz) => {const e = img(w.layer, nm, x, y, sz); e.style.opacity = 0; return e};
  // 0: 집 (훅)
  w.home = ic("house_with_garden", 420, 900, 300); w.bulb = ic("light_bulb", 760, 640, 150); w.env0 = ic("incoming_envelope", 760, 900, 160);
  // 1080: 보고서
  const X = 1080; panel(X, "가정 에너지 보고서"); concept(X, 420);
  S("rect", {x: X + 170, y: 440, width: 740, height: 540, rx: 18, fill: "#fbf7ee"}, g);
  w.rp = S("g", {opacity: 0}, g);
  ST(w.rp, X + 540, 510, "이웃과 비교한 우리 집 전기 사용량", {"font-size": 34, "font-weight": 900, fill: "#2a2a2a"});
  w.rb = [["효율 좋은 이웃", .45, GREEN], ["비슷한 이웃 평균", .7, GRAY], ["우리 집", .9, CORAL]].map(([t, v, c], i) => {const y = 600 + i * 120;
    ST(w.rp, X + 210, y + 42, t, {"font-size": 36, "font-weight": 800, fill: "#2a2a2a", "text-anchor": "start"});
    return {bar: S("rect", {x: X + 530, y: y, width: 0, height: 64, rx: 12, fill: c}, w.rp), v}});
  w.noMoney = lab(X + 540, 1042, "돈도 벌금도 없이, 비교만", TEAL, 36);
  // 2160: 60만 가구
  const Z = 2160; panel(Z, "미국 여러 지역 60만 가구");
  w.hs = Array.from({length: 18}, (_, i) => {const x = Z + 170 + (i % 6) * 148, y = 560 + Math.floor(i / 6) * 150, t = (i * 7) % 3 !== 0;
    return {e: ic("house", x, y, 100), m: t ? ic("envelope", x + 38, y - 50, 50) : null}});
  w.rnd = lab(Z + 540, 1000, "편지 받는 집 · 안 받는 집 = 무작위", GOLD, 38);
  // 3240: 2.0%
  const Q = 3240; panel(Q, "편지를 받은 집");
  w.pct = ST(g, Q + 540, 620, "", {"font-size": 180, "font-weight": 900, fill: GOLD, ...halo});
  w.pctT = lab(Q + 540, 700, "평균 전기 사용 감소", "#fff", 40);
  w.eqv = lab(Q + 540, 860, "= 전기 요금 11~20% 인상과 비슷", TEAL, 44);
  w.bill = ic("receipt", Q + 540, 1020, 110);
  // 4320: 많이 쓰는 집
  const R = 4320; panel(R, "원래 사용량에 따라");
  const bx0 = R + 400, sc = 70;
  w.dec = [["가장 많이 쓰던 10%", 6.3, CORAL, 560], ["가장 적게 쓰던 10%", .3, BLUE, 780]].map(([t, v, c, y]) => ({
    t: lab(R + 540, y - 50, t, "#fff", 38), bar: S("rect", {x: bx0 - 200, y: y - 20, width: 0, height: 80, rx: 12, fill: c}, g), v,
    val: lab(0, y + 36, `${v}% ↓`, c, 48)}));
  w.big = lab(R + 540, 980, "비교는 많이 쓰는 집에 크게 통했다", GOLD, 40);
  // 앞쪽(흐린) 울타리: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 90) S("rect", {x, y: 1600, width: 40, height: 180, rx: 8, fill: "#e8e0d0", opacity: .5}, fs);
  S("rect", {x: 0, y: 1650, width: WW * 1.3, height: 20, fill: "#e8e0d0", opacity: .5}, fs);
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {w.home.style.opacity = P(lt, t0, .3); w.bulb.style.opacity = P(lt, t0 + .4, .3) * (.75 + .25 * Math.sin(lt * 5));
    w.env0.style.opacity = P(lt, t0 + .9, .3); imgAt(w.env0, 760, 900 - 70 * (1 - ease((lt - t0 - .9) / .5)), 1, Math.sin(lt * 2) * 6)};
  w.repS = (lt, t0, tN) => {w.rp.setAttribute("opacity", P(lt, t0, .3)); w.rb.forEach((b, i) => b.bar.setAttribute("width", 320 * b.v * ease((lt - t0 - .4 - i * .4) / .7)));
    w.noMoney.setAttribute("opacity", P(lt, tN, .3))};
  w.hsS = (lt, t0, tR) => {w.hs.forEach((h, i) => {h.e.style.opacity = P(lt, t0 + i * .04, .2); if (h.m) h.m.style.opacity = P(lt, tR + i * .03, .2)});
    w.rnd.setAttribute("opacity", P(lt, tR + .4, .3))};
  w.pctS = (lt, t0, tE) => {const k = clamp((lt - t0) / 1.2); w.pct.textContent = lt > t0 ? (2 * ease(k)).toFixed(1) + "%" : "";
    w.pctT.setAttribute("opacity", P(lt, t0 + .4, .3)); w.eqv.setAttribute("opacity", P(lt, tE, .3)); w.bill.style.opacity = P(lt, tE + .4, .3)};
  w.decS = (lt, ta, tb, tB) => {w.dec.forEach((dd, i) => {const a = i ? tb : ta, wd = Math.max(8, dd.v * sc) * ease((lt - a) / .9);
      dd.t.setAttribute("opacity", P(lt, a, .3)); dd.bar.setAttribute("width", wd); dd.val.setAttribute("x", bx0 - 200 + wd + 100); dd.val.setAttribute("opacity", P(lt, a + .7, .3))});
    w.big.setAttribute("opacity", P(lt, tB, .3))};
  w.hookS(-99, 99); w.repS(-99, 99, 99); w.hsS(-99, 99, 99); w.pctS(-99, 99, 99); w.decS(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["옆집과 비교한 고지서, **전기를_아낄까**?", "옆집과 비교한 전기 고지서를 받으면, 전기를 아끼게 될까요?", "pop"],
  ["2011년 **공공경제학 학술지**", "이천십일 년, 저널 오브 퍼블릭 이코노믹스에 실렸습니다."],
  ["저자: 헌트_올콧_교수", "저자는, 헌트 올콧 교수입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "옆집 비교 → **절약**?", 96);
    c.j = kin(hud, 120, "**2011** · J. Public Econ.", 76);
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

/* 2. 보고서 */
scene({id: "report", lines: [
  ["오파워의 **가정_에너지_보고서**", "오파워라는 회사는, 가정 에너지 보고서라는 편지를 보냈습니다.", "whoosh@0.1"],
  ["우리 집 전기 사용량 vs **이웃**", "우리 집 전기 사용량을, 비슷한 이웃과 비교해서 보여 주는 편지였죠."],
  ["돈도 벌금도 없이, **비교만**", "돈을 주거나, 벌금을 매기는 것도 아니고, 그저 비교만 보여 줍니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.repS(lt, L[1] - .2, L[2] + .3);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 자료 */
scene({id: "data", lines: [
  ["미국 여러 지역 **60만_가구**", "연구는, 미국 여러 지역의 육십만 가구 자료를 썼습니다.", "whoosh@0.1"],
  ["편지 받는 집 · 안 받는 집 = **무작위**", "편지를 받는 집과 안 받는 집은, 무작위로 정했죠.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.repS(lt, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.hsS(lt, .8, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "result", lines: [
  ["편지 받은 집: 평균 **2.0%** 절약", "결과, 편지를 받은 집은 평균 이 퍼센트, 전기를 덜 썼습니다.", "ding"],
  ["= 전기 요금을 **11~20%** 올린 것과 비슷", "이건 단기적으로, 전기 요금을 십일에서 이십 퍼센트 올린 것과 비슷한 효과입니다.", "coin"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.hsS(lt, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.pctS(lt, 1.0, L[1] + .3);
    c.o.up(lt, {mood: lt > L[1] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 누가 줄였나 */
scene({id: "who", lines: [
  ["가장 많이 쓰던 10%: **6.3%** 절약", "원래 전기를 가장 많이 쓰던 집들은, 육 점 삼 퍼센트나 줄였고,", "whoosh@0.1"],
  ["가장 적게 쓰던 10%: **0.3%**", "가장 적게 쓰던 집들은, 영 점 삼 퍼센트만 줄였습니다."],
  ["비교가 **많이_쓰는_집**에 크게 통했다", "비교가, 많이 쓰는 집에 특히 크게 통한 거죠.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.pctS(lt, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.decS(lt, .9, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["가격 말고도 **비교**가 행동을 바꾼다", "가격을 바꾸지 않아도, 비교만으로 행동이 바뀐다는 걸 보여 준 논문입니다.", "ding"],
  ["〈사회_규범과 **에너지_절약**〉", "논문 제목은, 사회 규범과 에너지 절약입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "비교 한 장 → **2% 절약**", 96);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(1080); w.repS(lt, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
