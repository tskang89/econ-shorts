/* 오늘의 경제 061 — 시급을 올려 주면 더 열심히 할까 (v3: 부엉이 진행자·한 공간 카메라 이동·모집 포스터·깜짝 선물·노력 곡선·모금 집집·고용주 계산)
   논문: Gneezy, U. & List, J. A. (2006) "Putting Behavioral Economics to Work: Testing for Gift Exchange in Labor Markets Using Field Experiments",
         Econometrica 74(5): 1365–1384.
   확인(2026-12-18, 원문은 유료 — EconPapers/Econometric Society 초록, NBER w12063 본문 스니펫):
   - 도서관 자료 입력: 포스터로 '한 번, 6시간, 시급 12달러(72달러)' 모집 → 일부는 설명 뒤 '12달러가 아니라 20달러' 통보
   - 20달러 쪽이 처음 90분 동안 노력이 유의하게 높음; 90분 뒤에는 차이 없음
   - 집집 방문 모금(연구 센터): 광고 10달러 → 교육 뒤 20달러 통보; 처음 몇 시간 더 많이 모금
   - 전체적으로 선물 처리는 고용주에게 더 나쁜 결과: 같은 예산이면 시장 임금이 입력·모금을 더 많이
   노력 곡선은 개념 그림(정확한 권수·금액은 쓰지 않음). */
Object.assign(EP, {no: 61, style: "v2", title: "시급을 올려 주면 더 열심히 할까", hook: "시급을 올려 주면 더 열심히 일할까?",
  bgm: {seed: 161, bpm: 98, mood: "bright"},
  paper: {journal: "Econometrica", year: 2006, authors: "Uri Gneezy, John A. List",
          title: "Putting Behavioral Economics to Work: Testing for Gift Exchange in Labor Markets Using Field Experiments",
          ko: "행동경제학을 일터에서: 현장 실험으로 본 선물 교환", cite: "74(5): 1365–1384", url: "https://econpapers.repec.org/RePEc:ecm:emetrp:v:74:y:2006:i:5:p:1365-1384"},
  yt: {title: "시급을 올려 주면 더 열심히 일할까? 깜짝 임금 인상 실험 #경제 #shorts",
       desc: "월급을 더 주면 사람들은 고마운 마음에 더 열심히 일할까? 실험실에서는 그렇다는 결과가 많았다. 그니지와 리스트는 진짜 일터에서 시험했다. 대학 도서관 자료 입력 일을 '6시간, 시급 12달러'로 모집한 뒤, 일부에게는 일을 설명하고 나서 '12달러가 아니라 20달러를 주겠다'고 알렸다. 깜짝 선물을 받은 사람들은 처음 90분 동안 확실히 더 많이 입력했다. 그런데 90분이 지나자 두 무리의 차이가 사라졌다. 집집마다 다니는 모금 일에서도 10달러를 20달러로 올려 주자 처음 몇 시간은 더 많이 모았지만 오래가지 않았다. 결국 같은 예산이라면 원래 시급을 주는 편이 입력도, 모금도 더 많았다. 고마움의 효과는 진짜지만, 금방 식는다. (노력 곡선은 개념 그림이다.)",
       tags: ["경제", "행동경제학", "노동경제학", "현장실험", "임금", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a";
const WW = 5400;                       // 0 포스터 | 1080 깜짝 선물 | 2160 노력 곡선 | 3240 모금 | 4320 고용주 계산
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#3a2a22"], [1, "#5a4434"]]); lg("floor", [[0, "#5a3e2a"], [.2, "#3a281a"], [1, "#120c08"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 0; x < WW; x += 300) {S("rect", {x: x + 20, y: 140, width: 260, height: 880, fill: "#2a1c14", opacity: .5}, g);
    for (let r = 0; r < 6; r++) for (let b = 0; b < 9; b++) S("rect", {x: x + 30 + b * 27, y: 160 + r * 145, width: 22, height: 110 - (b * 13 % 30), fill: ["#8a3a2a", "#2a5a7a", "#7a6a2a", "#3a6a4a"][(b + r) % 4], opacity: .35}, g)}
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .9}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  // 0: 모집 포스터
  S("rect", {x: 240, y: 300, width: 600, height: 620, rx: 16, fill: "#fff8e6"}, g); S("rect", {x: 240, y: 300, width: 600, height: 110, rx: 16, fill: "#2a5a7a"}, g);
  ST(g, 540, 375, "구인", {"font-size": 56, "font-weight": 900, fill: "#fff"});
  w.post = ["도서관 자료 입력", "한 번, 6시간", "시급 12달러"].map((t, i) => ST(g, 540, 500 + i * 100, t, {"font-size": [44, 44, 58][i], "font-weight": 900, fill: i === 2 ? "#b04a30" : "#2a2a2a", opacity: 0}));
  w.p72 = ST(g, 540, 850, "= 72달러", {"font-size": 40, "font-weight": 900, fill: "#5a5a5a", opacity: 0});
  w.books = img(w.layer, "books", 900, 1050, 170); w.books.style.opacity = 0;
  // 1080: 깜짝 선물
  const X = 1080; panel(X, "일을 설명한 뒤…");
  w.worker = [[X + 300, "man", "그대로 12달러", "#8fa0b8"], [X + 780, "woman", "12달러 말고 20달러!", GOLD]].map(([x, nm, t, c]) => {
    const im = img(w.layer, nm, x, 900, 260); im.style.opacity = 0;
    const lab = ST(g, x, 990, t, {"font-size": 38, "font-weight": 900, fill: c, opacity: 0, ...halo}); return {im, lab}});
  w.gift = img(w.layer, "wrapped_gift", X + 900, 640, 140); w.gift.style.opacity = 0;
  w.gq = ST(g, X + 540, 470, "", {"font-size": 40, "font-weight": 900, fill: TEAL, ...halo});
  // 2160: 노력 곡선
  const Z = 2160; panel(Z, "시간에 따른 입력량"); concept(Z);
  const gx0 = Z + 170, gx1 = Z + 930, gy0 = 930, gy1 = 470;
  S("line", {x1: gx0, y1: gy0, x2: gx1, y2: gy0, stroke: "#9fb0c8", "stroke-width": 4}, g); S("line", {x1: gx0, y1: gy0, x2: gx0, y2: gy1, stroke: "#9fb0c8", "stroke-width": 4}, g);
  ST(g, gx0 + 20, gy0 + 50, "시작", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"}); ST(g, gx1 - 40, gy0 + 50, "6시간", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"});
  const xm = gx0 + (gx1 - gx0) * 1.5 / 6;
  w.mark = S("line", {x1: xm, y1: gy0, x2: xm, y2: gy1 + 20, stroke: GOLD, "stroke-width": 4, "stroke-dasharray": "10 8", opacity: 0}, g);
  w.markL = ST(g, xm, gy1 + 10, "90분", {"font-size": 32, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  const curve = (f) => Array.from({length: 25}, (_, i) => {const t = i / 24; return [gx0 + 20 + t * (gx1 - gx0 - 40), gy0 - f(t) * (gy0 - gy1 - 60)]});
  w.c12 = curve(t => .55 - .05 * t); w.c20 = curve(t => .55 - .05 * t + .25 * Math.exp(-Math.pow(t / .2, 3)));
  w.l12 = S("path", {d: "", stroke: "#8fa0b8", "stroke-width": 9, fill: "none"}, g); w.l20 = S("path", {d: "", stroke: GOLD, "stroke-width": 9, fill: "none"}, g);
  w.k12 = ST(g, gx1 - 60, 700, "12달러", {"font-size": 32, "font-weight": 900, fill: "#cfd8e6", opacity: 0, ...halo});
  w.k20 = ST(g, gx0 + 110, 575, "20달러", {"font-size": 32, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  // 3240: 모금
  const Y = 3240; panel(Y, "집집마다 모금도");
  w.houses = [Y + 220, Y + 420, Y + 620, Y + 820].map(x => {const im = img(w.layer, "house", x, 700, 150); im.style.opacity = 0; return im});
  w.fr = ST(g, Y + 540, 800, "", {"font-size": 42, "font-weight": 900, fill: GOLD, ...halo});
  w.fr2 = ST(g, Y + 540, 880, "", {"font-size": 38, "font-weight": 900, fill: GREEN, ...halo});
  w.fr3 = ST(g, Y + 540, 960, "", {"font-size": 38, "font-weight": 900, fill: CORAL, ...halo});
  // 4320: 고용주 계산
  const Q = 4320; panel(Q, "같은 예산으로 해낸 일의 양");
  w.bud = [[Q + 300, "시장 임금", 1, TEAL], [Q + 780, "깜짝 인상", .72, "#8fa0b8"]].map(([x, t, f, c]) => {
    const bar = S("rect", {x: x - 110, y: 0, width: 220, height: 0, rx: 14, fill: c}, g);
    const lab = ST(g, x, 1020, t, {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo}); return {x, f, bar, lab}});
  w.bT = ST(g, Q + 540, 450, "", {"font-size": 36, "font-weight": 900, fill: GOLD, ...halo});
  w.bC = ST(g, Q + 930, 500, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8", opacity: 0});
  // 앞쪽(흐린) 책상: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 880) {S("rect", {x: x + 40, y: 1580, width: 300, height: 40, rx: 8, fill: "#6a4a30"}, fs);
    S("rect", {x: x + 120, y: 1490, width: 140, height: 90, rx: 8, fill: "#2a3446"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.poster = (lt, t0) => {w.post.forEach((p, i) => p.setAttribute("opacity", P(lt, t0 + i * .4, .3))); w.p72.setAttribute("opacity", P(lt, t0 + 1.4, .3)); w.books.style.opacity = P(lt, t0, .3)};
  w.surprise = (lt, t0, tG, tQ) => {w.worker.forEach((k, i) => {const o = P(lt, t0 + i * .3, .3); k.im.style.opacity = o; k.lab.setAttribute("opacity", P(lt, i ? tG : t0 + .3, .3))});
    w.gift.style.opacity = P(lt, tG, .3); imgAt(w.gift, 1080 + 900, 640 - 30 * Math.abs(Math.sin((lt - tG) * 4)) * (lt > tG && lt < tG + 1.5 ? 1 : 0), 1, 0);
    w.gq.textContent = lt > tQ ? "고마워서 더 열심히 할까?" : ""};
  const path = (pts, u) => u > 0 ? "M" + pts.slice(0, Math.max(2, Math.round(u * 24) + 1)).map(p => p.join(" ")).join(" L") : "";
  w.effort = (lt, t0, tM) => {const u = clamp((lt - t0) / 2.6, 0, 1); w.l12.setAttribute("d", path(w.c12, u)); w.l20.setAttribute("d", path(w.c20, u));
    w.k12.setAttribute("opacity", P(lt, t0 + 2.4, .3)); w.k20.setAttribute("opacity", P(lt, t0 + .6, .3));
    w.mark.setAttribute("opacity", P(lt, tM, .3)); w.markL.setAttribute("opacity", P(lt, tM, .3))};
  w.fund = (lt, t0, t1, t2) => {w.houses.forEach((h, i) => h.style.opacity = P(lt, t0 + i * .15, .3));
    w.fr.textContent = lt > t0 + .3 ? "광고 10달러 → 와서 20달러" : ""; w.fr2.textContent = lt > t1 ? "처음 몇 시간: 더 많이 모금" : "";
    w.fr3.textContent = lt > t2 ? "그 뒤로는: 차이가 사라짐" : ""};
  w.boss = (lt, t0, tT) => {w.bud.forEach((b, i) => {const h = 440 * b.f * ease((lt - t0 - i * .4) / .8); b.bar.setAttribute("y", 980 - h); b.bar.setAttribute("height", h); b.lab.setAttribute("opacity", P(lt, t0, .3))});
    w.bC.setAttribute("opacity", P(lt, t0, .3)); w.bT.textContent = lt > tT ? "같은 예산 → 입력도 모금도 시장 임금이 더 많다" : ""};
  w.poster(-99, 99); w.surprise(-99, 99, 99, 99); w.effort(-99, 99, 99); w.fund(-99, 99, 99, 99); w.boss(-99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["시급을 올려 주면 **더 열심히** 일할까?", "시급을 올려 주면, 사람들은 더 열심히 일할까요?", "pop"],
  ["2006년 **Econometrica** 논문", "이천육 년에 나온 논문입니다."],
  ["저자: 그니지·리스트_교수", "이 논문은, 그니지 교수와 리스트 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "시급 ↑ = **노력 ↑**?", 96);
    c.j = kin(hud, 120, "**2006** · Econometrica", 84);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.poster(lt, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 모집 */
scene({id: "recruit", lines: [
  ["실험실에선 **고마움**에 더 일한다는 결과가 많았다", "실험실에서는, 돈을 더 주면, 고마운 마음에 더 일한다는 결과가 많았습니다.", "whoosh@0.1"],
  ["그래서 **진짜_일터**에서 시험했다", "그래서 그니지와 리스트는, 진짜 일터에서 시험해 봤죠."],
  ["도서관 자료 입력, **6시간**, 시급 **12달러**", "대학 도서관의 자료 입력 일을, 여섯 시간, 시급 십이 달러로 모집했습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.poster(lt, L[2] + .1);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 깜짝 선물 */
scene({id: "gift", lines: [
  ["일을 설명한 뒤, 일부에게만:", "그리고 사람들이 와서, 일을 설명들은 뒤,", "whoosh@0.1"],
  ["**12달러 말고 20달러**를 주겠다", "일부에게만, 십이 달러가 아니라, 이십 달러를 주겠다고 알렸습니다.", "ding"],
  ["깜짝 **선물**을 받은 셈", "약속보다 훨씬 많은, 깜짝 선물을 받은 셈이죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.poster(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.surprise(lt, .8, L[1] + .3, L[2] + .3);
    c.o.up(lt, {mood: lt > L[1] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "effort", lines: [
  ["20달러 무리: 처음엔 **확실히** 더 많이 입력", "결과를 보니, 이십 달러를 받은 사람들은, 처음엔 확실히 더 많이 입력했습니다.", "whoosh@0.1"],
  ["그런데 **90분**이 지나자", "그런데, 구십 분이 지나자,"],
  ["두 무리의 차이가 **사라졌다**", "두 무리의 차이가, 사라졌습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.surprise(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.effort(lt, .9, L[1] + .1);
    c.o.up(lt, {mood: lt > L[2] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 모금 */
scene({id: "fund", lines: [
  ["집집마다 다니는 **모금** 일도 시험했다", "집집마다 다니며, 돈을 모으는 일에서도 시험했습니다.", "whoosh@0.1"],
  ["광고는 **10달러**, 와서_보니 **20달러**", "광고에는 시급 십 달러였는데, 와서 이십 달러로 올려 줬죠.", "coin"],
  ["처음 몇 시간은 **더 많이** 모았지만", "처음 몇 시간은, 더 많이 모았지만,"],
  ["그 효과도 **오래가지 않았다**", "그 효과도, 오래가지 않았습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.effort(lt, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.fund(lt, .8, L[2] + .1, L[3] + .1);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 6. 고용주 */
scene({id: "boss", lines: [
  ["고용주 입장에선: **같은 예산**이라면", "고용주 입장에서 보면, 같은 예산이라면,", "whoosh@0.1"],
  ["원래 시급을 주는_편이 **더 많이** 해냈다", "원래 시급을 주는 편이, 입력도 모금도, 더 많이 해냈습니다.", "ding"],
  ["고마움은 진짜지만, **금방 식는다**", "고마움의 효과는 진짜지만, 금방 식는다는 거죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.fund(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.boss(lt, .9, L[1] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**행동경제학을_일터에서**: 현장_실험으로 본 선물_교환〉", "논문 제목은, 행동 경제학을, 일터에서, 현장 실험으로 본 선물 교환입니다.", "ding"],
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
    const w = c.w; w.pan(0); w.poster(lt, -9);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
