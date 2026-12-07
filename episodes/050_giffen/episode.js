/* 오늘의 경제 050 — 쌀값이 내리자 쌀을 덜 샀다 (v3: 부엉이 진행자·한 공간 카메라 이동·마을·쿠폰·지갑과 밥그릇·역U자)
   논문: Jensen, R. T. & Miller, N. H. (2008) "Giffen Behavior and Subsistence Consumption",
         American Economic Review 98(4): 1553–1577. doi:10.1257/aer.98.4.1553
   확인(2026-12-07, 원문 PDF는 이 세션에서 막힘 — AER 초록(EconPapers·IDEAS), NBER WP 13243 초록, J-PAL 평가 요약으로 확인):
   - 중국 후난·간쑤 두 성의 아주 가난한 가구, 무작위로 고른 가구에 다섯 달 동안 주식 값 보조 쿠폰(후난 쌀, 간쑤 밀가루)
   - 보조 수준 세 가지: 500g당 0.10·0.20·0.30위안(J-PAL 요약), 조사 가구 약 1,300곳(J-PAL 요약)
   - 후난: 쌀 기펜 행동의 강한 증거 — 보조로 값이 내리자 쌀 수요가 줄고, 보조를 없애자 반대(초록·NBER)
   - 간쑤 밀가루: 증거가 더 약함(초록)
   - 주식 값 상승에 대한 소비 반응이 역U자 모양, 생존(최저 칼로리) 걱정과 맞음; 반응은 가난의 정도에 따라 비선형으로 달라짐(초록)
   지갑·동전·밥그릇 수, 막대, 역U자 곡선은 개념 그림(실제 수치 아님). */
Object.assign(EP, {no: 50, style: "v2", title: "쌀값이 내리자 쌀을 덜 샀다", hook: "쌀이 싸졌는데 쌀을 덜 샀다?",
  bgm: {seed: 150, bpm: 98, mood: "calm"},
  paper: {journal: "American Economic Review", year: 2008, authors: "Robert T. Jensen & Nolan H. Miller",
          title: "Giffen Behavior and Subsistence Consumption", ko: "기펜 행동과 생존 소비", cite: "98(4): 1553–1577", url: "https://doi.org/10.1257/aer.98.4.1553"},
  yt: {title: "쌀이 싸졌는데 쌀을 덜 샀다? 기펜재를 찾은 실험 #경제 #shorts",
       desc: "보통은 값이 내리면 더 많이 산다(수요 법칙). 반대로 값이 내렸는데 덜 사는 상품을 기펜재(Giffen good)라고 한다. 교과서에는 나오지만 실제 증거는 찾기 어려웠다. 연구진은 중국 후난과 간쑤 두 성의 가난한 가구를 살펴봤다. 무작위로 고른 가구에 다섯 달 동안 주식 값을 깎아 주는 쿠폰을 줬다. 후난은 쌀, 간쑤는 밀가루였고, 깎아 주는 금액은 500g당 0.1, 0.2, 0.3위안 세 가지였다. 후난에서는 쌀이 싸지자 오히려 쌀을 덜 샀고, 쿠폰이 끝나자 반대로 움직였다. 간쑤의 밀가루에서는 증거가 더 약했다. 왜일까? 가난한 가구는 배를 채우려고 돈 대부분을 싼 쌀에 쓰고, 남는 돈으로 고기 같은 반찬을 조금 산다. 쌀이 싸지면 쌀에 드는 돈이 줄어 돈이 남고, 그 돈으로 고기를 더 산다. 배가 차니 쌀은 덜 산다. 연구진은 또 이런 반응이 아주 가난한 가구나 형편이 나은 가구에서는 약하고, 그 사이에서 나타난다는 역U자 모양을 보였다. 가난의 정도에 따라 값에 대한 반응이 크게 달라진다는 뜻이다. (지갑·동전·밥그릇 수, 막대, 곡선은 개념 그림이다.)",
       tags: ["경제", "미시경제학", "기펜재", "수요법칙", "개발경제학", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d";
const WW = 5400;                       // 0 마을 | 1080 수요 법칙 | 2160 쿠폰 실험·결과 | 3240 지갑과 밥그릇 | 4320 역U자
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function villageWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c, op]) => S("stop", {offset: of, "stop-color": c, "stop-opacity": op == null ? 1 : op}, l))};
  lg("sky", [[0, "#f0a860"], [.6, "#f6d39a"], [1, "#cfe0b0"]]); lg("ground", [[0, "#7a9a4a"], [.16, "#4a6a2a"], [.32, "#22341a"], [1, "#0e160a"]]);
  lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  for (let x = 0; x < WW; x += 600) S("path", {d: `M${x - 80},1060 L${x + 220},760 L${x + 520},1060 Z`, fill: "#8a9a7a", opacity: .5}, g);
  S("rect", {x: 0, y: 1040, width: WW, height: H - 1040, fill: U("ground")}, g);
  for (let x = 0; x < WW; x += 54) S("path", {d: `M${x},1062 l8,-26 l8,26`, stroke: "#5f8a2a", "stroke-width": 4, fill: "none"}, g);
  // 0: 마을 — 오두막·가족·볏단
  w.hut = img(w.layer, "hut", 300, 1080, 300);
  w.fam = [[600, "woman"], [760, "man"], [880, "person"]].map(([x, k], i) => ({x, im: img(w.layer, k, x, 1090, i === 2 ? 150 : 210)}));
  w.sheaf = img(w.layer, "sheaf_of_rice", 980, 1090, 120);
  // 1080: 수요 법칙 — 값표·장바구니
  const X = 1080;
  w.lawCards = [[X + 290, "보통 상품", "bread", TEAL, "값↓ → 더 산다"], [X + 790, "기펜재", "cooked_rice", CORAL, "값↓ → 덜 산다?"]].map(([x, t, ic, c, r], i) => {
    const grp = S("g", {opacity: 0}, g);
    S("rect", {x: x - 220, y: 380, width: 440, height: 620, rx: 26, fill: U("panel"), opacity: .85}, grp);
    ST(grp, x, 450, t, {"font-size": 46, "font-weight": 900, fill: c});
    const tag = ST(grp, x, 560, "", {"font-size": 44, "font-weight": 900, fill: "#fff"});
    const res = ST(grp, x, 960, r, {"font-size": 40, "font-weight": 900, fill: c});
    const items = Array.from({length: 5}, (_, k) => {const im = img(w.layer, ic, x - 140 + k * 70, 860, 90); im.style.opacity = 0; return im});
    return {x, grp, tag, res, items}});
  // 2160: 쿠폰 실험 — 두 성, 집들, 날아가는 쿠폰 / 결과 막대
  const Z = 2160;
  w.prov = [[Z + 290, "후난 · 쌀", "cooked_rice"], [Z + 790, "간쑤 · 밀가루", "bread"]].map(([x, t, ic]) => {
    const grp = S("g", {opacity: 0}, g);
    S("rect", {x: x - 230, y: 330, width: 460, height: 400, rx: 26, fill: U("panel"), opacity: .8}, grp);
    ST(grp, x, 395, t, {"font-size": 44, "font-weight": 900, fill: GOLD});
    const icon = img(w.layer, ic, x, 520, 90); icon.style.opacity = 0;
    const houses = Array.from({length: 6}, (_, k) => {const hx = x - 160 + (k % 3) * 160, hy = 620 + Math.floor(k / 3) * 90;
      const im = img(w.layer, "house", hx, hy, 80); im.style.opacity = 0; return {im, hx, hy, pick: k % 2 === 0}});
    return {x, grp, icon, houses}});
  w.tickets = Array.from({length: 6}, () => {const t = img(w.layer, "ticket", 0, 0, 70); t.style.opacity = 0; return t});
  w.vou = [["0.1위안", 0], ["0.2위안", 1], ["0.3위안", 2]].map(([t, i]) => ST(g, Z + 240 + i * 300, 850, t, {"font-size": 46, "font-weight": 900, fill: GOLD, opacity: 0, ...halo}));
  w.vouT = ST(g, Z + 540, 930, "500g당 깎아 주는 값", {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.months = ST(g, Z + 540, 270, "다섯 달 동안", {"font-size": 46, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  // 결과 막대(같은 자리, 실험 그림이 사라진 뒤)
  w.res = [["쿠폰 전", 300, TEAL], ["쿠폰 기간", 230, CORAL], ["쿠폰 끝", 300, TEAL]].map(([t, h, c], i) => {const x = Z + 240 + i * 300;
    const bar = S("rect", {x: x - 80, y: 0, width: 160, height: 0, rx: 14, fill: c}, g);
    const lab = ST(g, x, 1010, t, {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    return {x, h, bar, lab}});
  w.resT = ST(g, Z + 540, 420, "후난 가구가 산 쌀 (개념 그림)", {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.resA = ST(g, Z + 540, 520, "", {"font-size": 56, "font-weight": 900, fill: CORAL, ...halo});
  // 3240: 지갑과 밥그릇 (개념 그림) — 지갑 20, 쌀 한 그릇 2 → 1, 고기 4
  const Y = 3240;
  S("rect", {x: Y + 60, y: 300, width: 960, height: 760, rx: 30, fill: U("panel"), opacity: .75}, g);
  w.purse = img(w.layer, "purse", Y + 170, 470, 140);
  w.coinT = ST(g, Y + 170, 560, "", {"font-size": 44, "font-weight": 900, fill: GOLD, ...halo});
  w.priceR = ST(g, Y + 560, 380, "", {"font-size": 40, "font-weight": 900, fill: "#fff", ...halo});
  w.priceM = ST(g, Y + 860, 380, "고기 4", {"font-size": 40, "font-weight": 900, fill: "#fff", ...halo});
  w.bowls = Array.from({length: 8}, (_, k) => img(w.layer, "cooked_rice", Y + 380 + (k % 4) * 105, 560 + Math.floor(k / 4) * 120, 100));
  w.meats = Array.from({length: 3}, (_, k) => img(w.layer, "cut_of_meat", Y + 860, 560 + k * 120, 100));
  w.stom = S("rect", {x: Y + 140, y: 900, width: 800, height: 46, rx: 23, fill: "#0a0f1a", stroke: "#fff", "stroke-width": 3}, g);
  w.stomF = S("rect", {x: Y + 143, y: 903, width: 0, height: 40, rx: 20, fill: TEAL}, g);
  w.stomL = S("line", {x1: Y + 140 + 800 * .9, x2: Y + 140 + 800 * .9, y1: 885, y2: 960, stroke: GOLD, "stroke-width": 6}, g);
  ST(g, Y + 140 + 800 * .9, 995, "배부름", {"font-size": 32, "font-weight": 900, fill: GOLD, ...halo});
  w.budT = ST(g, Y + 540, 1010, "", {"font-size": 38, "font-weight": 900, fill: "#fff", ...halo});
  w.left = ST(g, Y + 170, 680, "", {"font-size": 40, "font-weight": 900, fill: TEAL, ...halo});
  ST(g, Y + 540, 280, "한 가구의 장보기 (개념 그림)", {"font-size": 36, "font-weight": 900, fill: "#fff", ...halo});
  // 4320: 역U자 (개념 그림)
  const Q = 4320, ax = Q + 140, ay = 980, aw = 820, ah = 520;
  S("line", {x1: ax, y1: ay, x2: ax + aw, y2: ay, stroke: "#fff", "stroke-width": 4}, g);
  S("line", {x1: ax, y1: ay, x2: ax, y2: ay - ah, stroke: "#fff", "stroke-width": 4}, g);
  ST(g, ax + aw / 2, ay + 60, "← 더 가난 · · · 형편이 나음 →", {"font-size": 36, "font-weight": 900, fill: "#fff", ...halo});
  ST(g, ax + 20, ay - ah - 30, "기펜 반응의 세기", {"font-size": 36, "font-weight": 900, fill: "#fff", "text-anchor": "start", ...halo});
  const pts = Array.from({length: 41}, (_, k) => {const u = k / 40; return [ax + 40 + u * (aw - 80), ay - 30 - 380 * Math.exp(-Math.pow((u - .5) / .2, 2))]});
  w.curve = S("path", {d: "M" + pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" L"), stroke: GOLD, "stroke-width": 10, fill: "none", "stroke-linecap": "round"}, g);
  w.curveLen = 1400; w.curve.setAttribute("stroke-dasharray", w.curveLen);
  w.uL = [[ax + 120, "아주 가난"], [ax + aw / 2, "그 사이"], [ax + aw - 120, "형편 나음"]].map(([x, t], i) =>
    ST(g, x, i === 1 ? 500 : 900, t, {"font-size": 38, "font-weight": 900, fill: i === 1 ? GOLD : TEAL, opacity: 0, ...halo}));
  // 앞쪽(흐린) 벼 이삭: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 900) {S("path", {d: `M${x},1920 Q${x + 50},1720 ${x + 10},1580 Q${x + 110},1740 ${x + 110},1920 Z`, fill: "#3a4a18"}, fs);
    S("ellipse", {cx: x + 30, cy: 1600, rx: 26, ry: 60, fill: "#b8a040", opacity: .9}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.anim = lt => w.fam.forEach((f, i) => imgAt(f.im, f.x, 1090 - 5 * Math.abs(Math.sin(lt * 2.6 + i)), 1, 0));
  w.law = (lt, t0, t1) => w.lawCards.forEach((c, i) => {const s = i ? t1 : t0, on = P(lt, s, .3), dn = ease((lt - s - .6) / .8);
    c.grp.setAttribute("opacity", on); c.tag.textContent = lt > s ? `값 ${dn > .5 ? "↓ 내림" : "그대로"}` : "";
    const n = i ? Math.round(3 - 1 * dn) : Math.round(3 + 2 * dn);
    c.items.forEach((im, k) => {im.style.opacity = on * (k < n ? 1 : 0); imgAt(im, c.x - 140 + k * 70, 860 - (k < n ? 4 * Math.abs(Math.sin(lt * 3 + k)) : 0), 1, 0)});
    c.res.setAttribute("opacity", P(lt, s + 1.4, .3))});
  w.exp = (lt, tP, tT, tV, tM, tOff) => {const off = 1 - P(lt, tOff, .4);
    w.prov.forEach((p, i) => {const on = P(lt, tP + i * .3, .3) * off; p.grp.setAttribute("opacity", on); p.icon.style.opacity = on;
      p.houses.forEach((h, k) => {h.im.style.opacity = on; const hit = p.pick && lt > tT + .9;
        imgAt(h.im, h.hx, h.hy - (hit ? 6 * Math.abs(Math.sin(lt * 4 + k)) : 0), hit ? 1.12 : 1, 0)})});
    const picks = w.prov.flatMap(p => p.houses.filter(h => h.pick));
    w.tickets.forEach((t, k) => {const h = picks[k], u = ease((lt - tT - k * .1) / .8);
      t.style.opacity = lt > tT ? off * (u < 1 ? 1 : .9) : 0; imgAt(t, lerp(2160 + 540, h.hx + 30, u), lerp(250, h.hy - 70, u) - 120 * Math.sin(u * Math.PI), .9, u * 20)});
    w.vou.forEach((v, k) => v.setAttribute("opacity", P(lt, tV + k * .25, .3) * off)); w.vouT.setAttribute("opacity", P(lt, tV + .8, .3) * off);
    w.months.setAttribute("opacity", P(lt, tM, .3) * off)};
  w.result = (lt, t0, t1, t2) => {w.resT.setAttribute("opacity", P(lt, t0, .3));
    w.res.forEach((r, i) => {const s = [t0, t1, t2][i], h = r.h * ease((lt - s) / .8); r.bar.setAttribute("y", 960 - h); r.bar.setAttribute("height", h);
      r.lab.setAttribute("opacity", P(lt, s, .3))});
    w.resA.textContent = lt > t2 + .5 ? "싸지면 ↓ · 돌아가면 ↑" : (lt > t1 + .6 ? "싸지자 쌀 ↓" : "")};
  // 장보기: tIn 시작(쌀 2), tSub 쌀 1로, tMeat 고기 더, tLess 쌀 한 그릇 덜
  w.shop = (lt, tIn, tSub, tMeat, tLess) => {const sub = lt > tSub, meat = lt > tMeat, less = lt > tLess;
    const rice = less ? 7 : 8, mt = meat ? 3 : 1, pr = sub ? 1 : 2, spent = rice * pr + mt * 4;
    w.priceR.textContent = `쌀 한 그릇 ${pr}`; w.priceR.setAttribute("fill", sub ? TEAL : "#fff");
    w.coinT.textContent = lt > tIn ? `지갑 20` : "";
    w.bowls.forEach((b, k) => {const on = P(lt, tIn + k * .08, .25), gone = k >= rice ? 1 - P(lt, tLess, .4) : 1;
      b.style.opacity = on * gone; imgAt(b, 3240 + 380 + (k % 4) * 105, 560 + Math.floor(k / 4) * 120 - (sub && !meat ? 4 * Math.abs(Math.sin(lt * 5 + k)) : 0), 1, 0)});
    w.meats.forEach((m, k) => {const on = k === 0 ? P(lt, tIn + .7, .3) : P(lt, tMeat + k * .3, .3); m.style.opacity = on; imgAt(m, 3240 + 860, 560 + k * 120, 1 + .1 * (on < 1 ? 1 - on : 0), 0)});
    const full = lt > tIn ? clamp((rice + mt) / 10, 0, 1) : 0; w.stomF.setAttribute("width", 794 * full * P(lt, tIn + .8, .6));
    w.budT.textContent = lt > tIn + .8 ? `쓴 돈 ${sub && !meat ? 8 + 4 : spent} / 20` : "";
    w.left.textContent = sub && !meat ? "남는 돈 8" : ""};
  w.ushape = (lt, t0, tL) => {w.curve.setAttribute("stroke-dashoffset", w.curveLen * (1 - ease((lt - t0) / 1.6)));
    w.uL.forEach((u, i) => u.setAttribute("opacity", P(lt, tL + [0, .6, 0][i] + (i === 2 ? .3 : 0), .3)))};
  w.law(-99, 99, 99); w.exp(-99, 99, 99, 99, 99, 99); w.result(-99, 99, 99, 99); w.shop(-99, 99, 99, 99, 99); w.ushape(-99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["쌀이 싸졌는데 **쌀을 덜 샀다?**", "쌀값이 싸졌는데, 오히려 쌀을 덜 샀다면, 믿어지시나요?", "pop"],
  ["2008년 **AER**에 실린 논문", "이천팔 년에 나온 논문입니다."],
  ["저자: 젠슨_교수와 밀러_교수", "이 논문은, 젠슨 교수, 그리고 밀러 교수, 두 사람이 썼습니다."]],
  build(el, hud) {
    const c = {w: villageWorld(el)};
    c.h = kin(hud, 120, "쌀이 싸졌는데 **덜 샀다**?", 88);
    c.j = kin(hud, 120, "**2008** · AER", 96);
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

/* 2. 수요 법칙과 기펜재 */
scene({id: "law", lines: [
  ["보통은 값이 내리면 **더 산다**(수요 법칙)", "보통은, 값이 내리면 더 많이 삽니다. 이것을 수요 법칙이라고 하죠.", "whoosh@0.1"],
  ["값이 내렸는데 **덜 사는** 상품 = **기펜재**(Giffen good)", "그런데, 값이 내렸는데 오히려 덜 사는 상품이 있다면, 그것을 기펜재라고 부릅니다."],
  ["교과서엔 나오지만 **실제 증거**는 찾기 어려웠다", "교과서에는 나오지만, 실제 증거는 찾기 어려웠습니다."]],
  build(el, hud) {
    const c = {w: villageWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(whip(lt, 0, 0, 1080, .9)); w.law(lt, .7, L[1] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 실험 */
scene({id: "exp", lines: [
  ["중국 **후난**·**간쑤** 두 지역의 가난한 가구", "연구진은, 중국 후난과 간쑤, 두 지역의 가난한 가구들을 살펴봤습니다.", "whoosh@0.1"],
  ["**무작위로** 고른 가구에 **할인 쿠폰**", "그리고 무작위로 고른 가구에, 할인 쿠폰을 나눠 줬습니다.", "pop"],
  ["후난은 **쌀**, 간쑤는 **밀가루** 값을 깎아 줌", "후난에서는 쌀, 간쑤에서는 밀가루 값을 깎아 주는 쿠폰입니다."],
  ["500g당 **0.1·0.2·0.3위안** 세 가지", "깎아 주는 금액은, 오백 그램당 영 점 일, 영 점 이, 영 점 삼 위안, 세 가지였습니다."],
  ["쿠폰은 **다섯 달** 동안", "쿠폰은 다섯 달 동안 쓸 수 있었습니다."]],
  build(el, hud) {
    const c = {w: villageWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.law(99, 0, 0); w.pan(whip(lt, 0, 1080, 2160, .9)); w.exp(lt, .7, L[1] + .2, L[3] + .2, L[4] + .2, 99);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "result", lines: [
  ["후난: 쌀이 싸지자 **쌀을 덜 샀다**", "결과는 놀라웠습니다. 후난에서는, 쌀이 싸지자 오히려 쌀을 덜 샀습니다.", "coin"],
  ["쿠폰이 끝나자 **반대로** 움직였다", "그리고 쿠폰이 끝나자, 반대로 움직였습니다."],
  ["간쑤의 밀가루: 증거가 **더 약했다**", "간쑤의 밀가루에서는, 증거가 더 약했습니다."]],
  build(el, hud) {
    const c = {w: villageWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(2160); w.exp(lt, -9, -9, -9, -9, 0); w.result(lt, .5, 1.2, L[1] + .3);
    c.o.up(lt, {mood: lt > .8 && lt < L[2] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 왜? 지갑과 밥그릇 */
scene({id: "why", lines: [
  ["가난한 집: 돈 대부분을 **싼 쌀**로 배를 채운다", "왜 그럴까요? 가난한 집은, 돈 대부분을 싼 쌀에 써서 배를 채웁니다.", "whoosh@0.1"],
  ["남는 돈으로 **고기**를 조금", "그리고 남는 돈으로, 고기 같은 반찬을 조금 삽니다."],
  ["쌀이 싸지면 쌀에 드는 돈이 줄어 **돈이 남는다**", "그런데 쌀이 싸지면, 쌀에 드는 돈이 줄어서, 돈이 남습니다.", "coin"],
  ["그 돈으로 **고기를 더** 산다", "그 돈으로, 더 맛있는 고기를 더 삽니다."],
  ["배가 차니 **쌀은 덜** 산다", "고기로 배가 차니, 쌀은 덜 사게 되는 거죠.", "ding"]],
  build(el, hud) {
    const c = {w: villageWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.result(99, 0, 0, 0); w.pan(whip(lt, 0, 2160, 3240, .9)); w.shop(lt, .7, L[2] + .2, L[3] + .2, L[4] + .2);
    c.o.up(lt, {mood: lt > L[4] ? "happy" : (lt > L[2] ? "surprised" : "normal"), look: [.7, -.6]});
  }
});

/* 6. 역U자 */
scene({id: "ushape", lines: [
  ["**아주 가난한** 집도, **형편이 나은** 집도 이런 반응은 약했다", "연구진은 또, 아주 가난한 집과 형편이 나은 집에서는, 이런 반응이 약하다는 것을 보였습니다.", "whoosh@0.1"],
  ["**그 사이** 가구에서 뚜렷 — **역U자** 모양", "그 사이에 있는 가구에서 뚜렷했고, 그래서 모양이 뒤집힌 유 자처럼 생겼습니다."],
  ["가난의 정도에 따라 **값에 대한 반응이 달라진다**", "가난의 정도에 따라, 값에 대한 반응이 크게 달라진다는 뜻입니다.", "ding"]],
  build(el, hud) {
    const c = {w: villageWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.shop(99, 0, 0, 0, 0); w.pan(whip(lt, 0, 3240, 4320, .9)); w.ushape(lt, .8, 1.6);
    c.o.up(lt, {mood: lt > L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문: 〈**기펜_행동과 생존_소비**〉", "논문 제목은, 기펜 행동과, 생존 소비입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: villageWorld(el)};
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
