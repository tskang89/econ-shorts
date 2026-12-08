/* 오늘의 경제 052 — 가격표에 세금을 붙였더니 (v3: 부엉이 진행자·한 공간 카메라 이동·마트 진열대·가격표 두 장·손전등)
   논문: Chetty, R., Looney, A. & Kroft, K. (2009) "Salience and Taxation: Theory and Evidence",
         American Economic Review 99(4): 1145–1177. doi:10.1257/aer.99.4.1145
   확인(2026-12-09, 원문 PDF는 이 세션에서 막힘 — NBER WP 13330·연준 FEDS 2009-11 초록, NBER Digest(2008.1), Harvard DASH·Yale 발표 요약으로 확인):
   - 미국 한 슈퍼마켓, 판매세 7.375%는 계산대에서 붙고 진열 가격엔 없음
   - 3주 동안 화장품·머리 손질 용품·데오도란트 약 750개 상품에 세금 포함 가격표를 원래 가격표 아래에 붙임
   - 붙인 상품의 수요 약 8% 감소(대조: 다른 상품·근처 다른 매장)(초록)
   - 설문: 손님 중앙값이 8개 중 7개 상품의 과세 여부를 맞힘 → 몰라서가 아니라 눈에 띄지 않아서(현저성)
   - 술: 가격에 포함되는 주세 인상이 계산대에서 붙는 판매세 인상보다 소비를 더 줄임(초록)
   - 저자 스스로 새 가격표가 낯설어서 생긴 효과일 가능성도 따짐(설명란)
   $10.00 → $10.74 는 7.375% 를 적용한 예시. 막대·손전등은 개념 그림. */
Object.assign(EP, {no: 52, style: "v2", title: "가격표에 세금을 붙였더니", hook: "가격표에 세금을 적었을 뿐인데 덜 팔렸다?",
  bgm: {seed: 152, bpm: 108, mood: "bright"},
  paper: {journal: "American Economic Review", year: 2009, authors: "Raj Chetty, Adam Looney & Kory Kroft",
          title: "Salience and Taxation: Theory and Evidence", ko: "세금의 현저성: 이론과 증거", cite: "99(4): 1145–1177", url: "https://doi.org/10.1257/aer.99.4.1145"},
  yt: {title: "가격표에 세금을 적었을 뿐인데 덜 팔렸다? #경제 #shorts",
       desc: "미국은 진열대 가격에 판매세가 빠져 있고, 계산대에서 붙는다. 연구진은 판매세가 7.375%인 한 슈퍼마켓에서 3주 동안 화장품·머리 손질 용품·데오도란트 약 750개 상품의 원래 가격표 아래에 세금을 포함한 가격표를 하나 더 붙였다. 값은 하나도 바꾸지 않았다. 다른 상품, 그리고 근처 다른 매장과 비교하니 이 상품들의 판매가 약 8% 줄었다. 손님들이 세금을 몰라서였을까? 설문에서 손님들은 대부분 어떤 물건에 세금이 붙는지 알고 있었다(8개 중 7개를 맞힌 사람이 중간). 알지만, 눈앞에 보이는 가격만 보고 고른다는 뜻이다. 이렇게 얼마나 눈에 띄느냐를 현저성(salience)이라고 한다. 연구진은 술에서도 가격에 들어가는 주세를 올릴 때가 계산대에서 붙는 판매세를 올릴 때보다 소비가 더 줄어드는 것을 보였다. 세금이 얼마인지뿐 아니라 얼마나 눈에 띄는지가 행동을 바꾼다. (저자들은 새 가격표가 낯설어서 생긴 효과일 가능성도 따져 봤다. 막대와 손전등은 개념 그림이다.)",
       tags: ["경제", "행동경제학", "세금", "현저성", "공공경제학", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d";
const WW = 4320;                       // 0 진열대·계산대 | 1080 가격표 실험 | 2160 결과 | 3240 현저성·술
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function shopWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c, op]) => S("stop", {offset: of, "stop-color": c, "stop-opacity": op == null ? 1 : op}, l))};
  lg("wall", [[0, "#2c3e58"], [1, "#3e5878"]]); lg("floor", [[0, "#505866"], [.2, "#2e333c"], [1, "#11141a"]]); lg("shelf", [[0, "#e8eef5"], [1, "#a8b4c4"]]);
  lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  for (let x = 0; x < WW; x += 120) S("line", {x1: x, y1: 1060, x2: x, y2: H, stroke: "#000", "stroke-width": 2, opacity: .15}, g);
  const tag = (grp, x, y, top, bot, c) => {S("rect", {x: x - 95, y, width: 190, height: 70, rx: 8, fill: "#fffbe8"}, grp);
    ST(grp, x, y + 50, top, {"font-size": 38, "font-weight": 900, fill: "#10182a"});
    if (bot) {S("rect", {x: x - 95, y: y + 78, width: 190, height: 70, rx: 8, fill: c || GOLD}, grp);
      ST(grp, x, y + 128, bot, {"font-size": 38, "font-weight": 900, fill: "#10182a"})}};
  // 0: 진열대 + 계산대
  S("rect", {x: 80, y: 420, width: 560, height: 600, rx: 16, fill: U("shelf")}, g);
  [560, 780].forEach(y => S("rect", {x: 80, y, width: 560, height: 14, fill: "#7a8698"}, g));
  w.prod0 = [["lipstick", 200, 550], ["lotion_bottle", 360, 550], ["hair_pick", 520, 550], ["lotion_bottle", 200, 770], ["lipstick", 360, 770], ["hair_pick", 520, 770]]
    .map(([k, x, y]) => img(w.layer, k, x, y, 100));
  const t0 = S("g", {}, g); tag(t0, 360, 860, "$10.00");
  S("rect", {x: 720, y: 820, width: 300, height: 240, rx: 14, fill: "#3a4a5e"}, g);
  w.reg = S("rect", {x: 760, y: 700, width: 220, height: 130, rx: 12, fill: "#0e1522", stroke: TEAL, "stroke-width": 4}, g);
  w.regT = ST(g, 870, 785, "", {"font-size": 50, "font-weight": 900, fill: TEAL});
  w.regL = ST(g, 870, 660, "계산대", {"font-size": 38, "font-weight": 900, fill: "#fff", ...halo});
  w.taxL = ST(g, 870, 1120, "", {"font-size": 38, "font-weight": 900, fill: CORAL, ...halo});
  w.shopper = img(w.layer, "woman", 660, 1100, 220); w.cart = img(w.layer, "shopping_cart", 560, 1100, 130);
  // 1080: 실험 — 원래 가격표 아래 세금 포함 가격표
  const X = 1080;
  S("rect", {x: X + 60, y: 360, width: 960, height: 640, rx: 16, fill: U("shelf")}, g);
  [600, 860].forEach(y => S("rect", {x: X + 60, y, width: 960, height: 14, fill: "#7a8698"}, g));
  w.cats = [["lipstick", "화장품"], ["hair_pick", "머리 손질"], ["lotion_bottle", "데오도란트"]].map(([k, t], i) => {const x = X + 220 + i * 320;
    img(w.layer, k, x, 590, 110); ST(g, x, 340, t, {"font-size": 38, "font-weight": 900, fill: "#fff", ...halo});
    const tg = S("g", {}, g); tag(tg, x, 640, "$10.00");
    const nt = S("g", {opacity: 0}, g); S("rect", {x: x - 95, y: 718, width: 190, height: 70, rx: 8, fill: GOLD}, nt);
    ST(nt, x, 768, "세금 포함 $10.74", {"font-size": 28, "font-weight": 900, fill: "#10182a"});
    return {x, nt}});
  w.n750 = ST(g, X + 540, 940, "약 750개 상품 · 3주", {"font-size": 46, "font-weight": 900, fill: "#10182a"});
  w.n750.setAttribute("opacity", 0);
  w.same = ST(g, X + 540, 1130, "값은 그대로 — 가격표만 하나 더", {"font-size": 40, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  // 2160: 결과 막대
  const Z = 2160;
  w.sb = [["다른 상품·다른 매장", 380, BLUE], ["가격표 붙인 상품", 380, CORAL]].map(([t, h, c], i) => {const x = Z + 300 + i * 480;
    const bar = S("rect", {x: x - 120, y: 0, width: 240, height: 0, rx: 16, fill: c}, g);
    const lab = ST(g, x, 1030, t, {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    return {x, h, bar, lab}});
  w.sT = ST(g, Z + 540, 360, "판매량 (개념 그림)", {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.s8 = ST(g, Z + 780, 520, "", {"font-size": 80, "font-weight": 900, fill: CORAL, ...halo});
  w.gap = S("rect", {x: Z + 780 - 120, y: 600, width: 240, height: 0, fill: "none", stroke: CORAL, "stroke-width": 4, "stroke-dasharray": "12 8"}, g);
  // 3240: 현저성 — 손전등 · 설문 · 술
  const Y = 3240;
  S("rect", {x: Y + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .8}, g);
  w.beam = S("path", {d: `M${Y + 230},430 L${Y + 520},560 L${Y + 520},740 Z`, fill: "#fff6c0", opacity: 0}, g);
  w.torch = img(w.layer, "flashlight", Y + 200, 480, 110); w.torch.style.opacity = 0;
  const lit = S("g", {opacity: 0}, g); tag(lit, Y + 620, 610, "$10.00"); w.lit = lit;
  w.hid = ST(g, Y + 860, 660, "+ 세금", {"font-size": 40, "font-weight": 900, fill: "#55627a", opacity: 0}, g);
  w.quiz = img(w.layer, "thinking_face", Y + 220, 900, 110); w.quiz.style.opacity = 0;
  w.quizT = ST(g, Y + 600, 860, "설문: 8개 중 7개 맞힘(중간값)", {"font-size": 38, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.quizT2 = ST(g, Y + 600, 920, "알지만, 보이는 값만 본다", {"font-size": 40, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  w.beer = img(w.layer, "beer_mug", Y + 220, 1010, 100); w.beer.style.opacity = 0;
  w.beerT = ST(g, Y + 600, 1010, "술: 값에 든 세금↑ > 계산대 세금↑", {"font-size": 36, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  // 앞쪽(흐린) 진열대 끝: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 900) {S("rect", {x, y: 1560, width: 200, height: 360, rx: 12, fill: "#26303e"}, fs);
    S("rect", {x: x + 20, y: 1600, width: 160, height: 40, rx: 6, fill: CORAL, opacity: .7}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.anim = lt => {imgAt(w.shopper, 660, 1100 - 4 * Math.abs(Math.sin(lt * 3)), 1, 0)};
  w.checkout = (lt, tR, tT) => {w.regT.textContent = lt > tR ? (lt > tT ? "$10.74" : "$10.00") : "";
    w.regT.setAttribute("fill", lt > tT ? CORAL : TEAL); w.taxL.textContent = lt > tT ? "계산대에서 세금 7.375%" : "";
    const u = ease((lt - tR + .8) / .8); imgAt(w.cart, lerp(560, 860, u), 1100, 1, 0); imgAt(w.shopper, lerp(660, 960, u), 1100 - 4 * Math.abs(Math.sin(lt * 3)), 1, 0)};
  w.exp = (lt, tTag, tN, tS) => {w.cats.forEach((c, i) => c.nt.setAttribute("opacity", P(lt, tTag + i * .25, .3)));
    w.n750.setAttribute("opacity", P(lt, tN, .3)); w.same.setAttribute("opacity", P(lt, tS, .3))};
  w.result = (lt, t0, tD) => {w.sT.setAttribute("opacity", P(lt, t0, .3));
    w.sb.forEach((b, i) => {const dn = i ? .08 * 4 * ease((lt - tD) / .9) : 0, h = b.h * (1 - dn) * ease((lt - t0 - i * .2) / .8);
      b.bar.setAttribute("y", 980 - h); b.bar.setAttribute("height", h); b.lab.setAttribute("opacity", P(lt, t0, .3))});
    const gh = 380 * .32 * ease((lt - tD) / .9); w.gap.setAttribute("height", gh); w.gap.setAttribute("y", 600);
    w.s8.textContent = lt > tD ? "−" + Math.round(lerp(0, 8, ease((lt - tD) / .9))) + "%" : ""};
  w.salience = (lt, tL, tQ, tQ2, tB) => {const on = P(lt, tL, .3);
    w.torch.style.opacity = on; w.beam.setAttribute("opacity", .35 * on * (.85 + .15 * Math.sin(lt * 7))); w.lit.setAttribute("opacity", on); w.hid.setAttribute("opacity", P(lt, tL + .5, .3));
    w.quiz.style.opacity = P(lt, tQ, .3); w.quizT.setAttribute("opacity", P(lt, tQ + .2, .3)); w.quizT2.setAttribute("opacity", P(lt, tQ2, .3));
    w.beer.style.opacity = P(lt, tB, .3); w.beerT.setAttribute("opacity", P(lt, tB + .2, .3))};
  w.checkout(-99, 99, 99); w.exp(-99, 99, 99, 99); w.result(-99, 99, 99); w.salience(-99, 99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["가격표에 세금을 적었을 뿐인데 **덜 팔렸다?**", "가격표에 세금을 적었을 뿐인데, 덜 팔렸다면, 믿어지시나요?", "pop"],
  ["2009년 **AER**에 실린 논문", "이천구 년에 나온 논문입니다."],
  ["저자: 체티·루니·크로프트", "이 논문은, 체티, 루니, 크로프트, 세 사람이 썼습니다."]],
  build(el, hud) {
    const c = {w: shopWorld(el)};
    c.h = kin(hud, 120, "세금만 적었는데 **덜 팔렸다**?", 86);
    c.j = kin(hud, 120, "**2009** · AER", 96);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(0);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 배경: 계산대에서 붙는 세금 */
scene({id: "bg", lines: [
  ["미국은 진열대 가격에 **판매세**가 빠져 있다", "미국에서는, 진열대 가격에 판매세가 빠져 있습니다.", "whoosh@0.1"],
  ["세금은 **계산대**에서 붙는다", "세금은, 계산대에서 따로 붙습니다.", "coin"]],
  build(el, hud) {
    const c = {w: shopWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: lerp(1, 1.04, ease(lt / 5))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.checkout(lt, L[1] - .2, L[1] + .5);
    c.o.up(lt, {mood: lt > L[1] + .6 ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 3. 실험 */
scene({id: "exp", lines: [
  ["판매세가 **7.375%**인 슈퍼마켓", "연구진은, 판매세가 칠 점 삼칠오 퍼센트인, 한 슈퍼마켓에서 실험을 했습니다.", "whoosh@0.1"],
  ["화장품·머리 손질 용품·**데오도란트**", "대상은, 화장품과 머리 손질 용품, 그리고 데오도란트였습니다."],
  ["원래 가격표 아래 **세금 포함 가격표**를 하나 더", "원래 가격표 아래에, 세금을 포함한 가격표를 하나 더 붙였습니다.", "pop"],
  ["약 **750개** 상품, **3주** 동안", "약 칠백오십 개 상품에, 삼 주 동안 붙였습니다."],
  ["값은 그대로 — **보이는 것만** 바뀌었다", "값은 하나도 바꾸지 않았습니다. 보이는 것만 바뀐 거죠."]],
  build(el, hud) {
    const c = {w: shopWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.checkout(lt, -9, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.exp(lt, L[2] + .3, L[3] + .2, L[4] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "result", lines: [
  ["다른 상품, 근처 **다른 매장**과 비교", "그리고 다른 상품, 또 근처의 다른 매장과 비교했습니다.", "whoosh@0.1"],
  ["가격표 붙인 상품 판매 **약 8%↓**", "그러자 가격표를 붙인 상품의 판매가, 약 팔 퍼센트 줄었습니다.", "coin"]],
  build(el, hud) {
    const c = {w: shopWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.exp(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.result(lt, .7, L[1] + .4);
    c.o.up(lt, {mood: lt > L[1] + .6 ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 왜: 현저성 */
scene({id: "why", lines: [
  ["손님들이 세금을 **몰랐을까?**", "손님들이 세금을 몰랐던 걸까요?", "whoosh@0.1"],
  ["설문: 8개 중 **7개**의 과세 여부를_맞힘(중간값)", "설문을 해 보니, 손님들은 여덟 개 중 일곱 개 상품에, 세금이 붙는지 맞혔습니다."],
  ["알지만, 눈앞에 **보이는 값**만 보고 고른다", "알기는 하지만, 눈앞에 보이는 가격만 보고 고른다는 뜻입니다."],
  ["얼마나 눈에 띄는가 = **현저성**(Salience)", "이렇게 얼마나 눈에 띄는지를, 현저성이라고 합니다.", "ding"],
  ["술: 값에 든 세금↑이 **계산대 세금↑**보다 소비를 더 줄임", "연구진은 술에서도, 가격에 들어간 세금을 올릴 때가, 계산대에서 붙는 세금을 올릴 때보다, 소비가 더 줄어드는 것을 보였습니다."]],
  build(el, hud) {
    const c = {w: shopWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.result(lt, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.salience(lt, L[2] + .1, L[1] + .2, L[2] + .6, L[4] + .2);
    c.o.up(lt, {mood: lt > L[3] ? "happy" : (lt < L[1] ? "skeptical" : "normal"), look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문: 〈**세금의_현저성:** 이론과_증거〉", "논문 제목은, 세금의 현저성, 이론과 증거입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: shopWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(0);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
