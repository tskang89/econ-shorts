/* 오늘의 경제 056 — 자주 볼수록 무서운 주식 (v3: 부엉이 진행자·한 공간 카메라 이동·주식/채권 그래프·저울·확인 달력·평가 주기 다이얼)
   논문: Benartzi, S. & Thaler, R. H. (1995) "Myopic Loss Aversion and the Equity Premium Puzzle",
         Quarterly Journal of Economics 110(1): 73–92.
   확인(2026-12-13, 원문 PDF는 막힘 — IDEAS/EconPapers 서지, NBER w4369 초록·본문 스니펫, OUP 초록):
   - 손실 회피: 이익보다 손실에 훨씬 더 민감(초록)
   - 장기 투자자도 포트폴리오를 자주 평가(초록) → 둘을 합쳐 '근시안적 손실 회피'라 부름
   - 시뮬레이션: 1년마다 평가한다고 하면 주식 프리미엄 크기가 이전에 추정된 전망 이론 모수와 맞음(초록)
   - 투자자는 약 1년의 시계로 포트폴리오를 고르는 것처럼 보임(작업 논문 초록)
   - 평가 주기가 2년이면 주식 프리미엄이 4.65%로 떨어짐(작업 논문 본문 스니펫)
   주식·채권 곡선, 하루/1년/10년 손실 빈도 막대, 저울은 개념 그림. 손실 회피 배수(2.25 등)는 이 논문 기준으로 확인 못 해 쓰지 않음. */
Object.assign(EP, {no: 56, style: "v2", title: "자주 볼수록 무서운 주식", hook: "주식 계좌를 자주 볼수록 주식이 무서워진다?",
  bgm: {seed: 156, bpm: 94, mood: "calm"},
  paper: {journal: "Quarterly Journal of Economics", year: 1995, authors: "Shlomo Benartzi, Richard H. Thaler",
          title: "Myopic Loss Aversion and the Equity Premium Puzzle",
          ko: "근시안적 손실 회피와 주식 프리미엄 수수께끼", cite: "110(1): 73–92", url: "https://ideas.repec.org/a/oup/qjecon/v110y1995i1p73-92..html"},
  yt: {title: "주식 계좌를 자주 볼수록 주식이 무서워진다? 근시안적 손실 회피 #경제 #shorts",
       desc: "주식은 오랫동안 채권보다 훨씬 많이 벌었다. 그런데도 사람들은 채권을 많이 산다. 기존 이론으로 이 차이(주식 프리미엄)를 설명하려면 사람들이 믿기 힘들 만큼 겁이 많아야 해서, 경제학자들은 이것을 '주식 프리미엄 수수께끼'라고 불렀다. 베나치와 세일러는 두 가지를 합쳤다. 첫째, 사람들은 같은 크기라도 이익보다 손실을 훨씬 더 아프게 느낀다(손실 회피). 둘째, 오래 투자할 사람도 계좌를 자주 들여다본다. 주식은 길게 보면 대개 오르지만, 짧게 끊어 보면 떨어진 날이 자주 보인다. 자주 볼수록 손실을 자주 만나고, 손실이 더 아프니 주식이 무서워진다. 이것이 '근시안적 손실 회피'다. 시뮬레이션해 보니, 사람들이 1년마다 계좌를 평가한다고 하면 실제 주식 프리미엄 크기가 설명됐다. 평가 주기를 2년으로 늘리면 필요한 프리미엄이 4.65%로 줄었다. (화면의 그래프·막대는 개념 그림이다.)",
       tags: ["경제", "행동경제학", "재무", "손실회피", "주식", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a";
const WW = 5400;                       // 0 주식 vs 채권 | 1080 저울 | 2160 확인 달력 | 3240 손실 빈도 막대 | 4320 평가 주기
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function myWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#1c2a3a"], [1, "#2c4058"]]); lg("floor", [[0, "#2a3442"], [.2, "#1a2028"], [1, "#0a0c10"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 0; x < WW; x += 90) S("rect", {x, y: 0, width: 2, height: 1060, fill: "#fff", opacity: .04}, g);
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .84}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  // 0: 주식 vs 채권 장기 곡선
  panel(0, "오랫동안: 주식 vs 채권"); concept(0);
  const R = rng(56); let sv = 0, bv = 0; const sp = [], bp = [];
  for (let i = 0; i <= 60; i++) {sv += .9 + (R() - .45) * 6; bv += .35; sp.push([170 + i * 12.6, 940 - sv * 7]); bp.push([170 + i * 12.6, 940 - bv * 7])}
  w.sPath = S("path", {d: "", stroke: GREEN, "stroke-width": 9, fill: "none", "stroke-linejoin": "round"}, g);
  w.bPath = S("path", {d: "", stroke: BLUE, "stroke-width": 9, fill: "none"}, g);
  w.sL = ST(g, 860, 520, "주식", {"font-size": 40, "font-weight": 900, fill: GREEN, opacity: 0, ...halo});
  w.bL = ST(g, 860, 800, "채권", {"font-size": 40, "font-weight": 900, fill: BLUE, opacity: 0, ...halo});
  w.q = ST(g, 540, 460, "", {"font-size": 40, "font-weight": 900, fill: GOLD, ...halo});
  w.sp = sp; w.bp = bp;
  // 1080: 손실 회피 저울
  const X = 1080; panel(X, "같은 크기라도"); concept(X);
  w.beam = S("g", {}, g); S("rect", {x: -330, y: -10, width: 660, height: 20, rx: 10, fill: "#cfd8e6"}, w.beam);
  w.panL = S("g", {}, g); w.panR = S("g", {}, g);
  [[w.panL, GREEN, "이익 +10"], [w.panR, RED, "손실 −10"]].forEach(([pg, c, t]) => {S("path", {d: "M-120 0 L120 0 L90 40 L-90 40 Z", fill: c, opacity: .85}, pg);
    ST(pg, 0, 95, t, {"font-size": 40, "font-weight": 900, fill: c, ...halo})});
  S("rect", {x: X + 530, y: 600, width: 20, height: 380, fill: "#8090a8"}, g); S("rect", {x: X + 440, y: 970, width: 200, height: 24, rx: 10, fill: "#8090a8"}, g);
  w.la = ST(g, X + 540, 470, "", {"font-size": 44, "font-weight": 900, fill: CORAL, ...halo});
  // 2160: 계좌 확인 — 하루하루 오르내림 칸
  const Z = 2160; panel(Z, "주식은 짧게 끊어 보면"); concept(Z);
  w.days = Array.from({length: 30}, (_, k) => {const up = R() < .55; const x = Z + 180 + (k % 6) * 145, y = 430 + Math.floor(k / 6) * 100;
    const r = S("rect", {x, y, width: 125, height: 85, rx: 14, fill: up ? GREEN : RED, opacity: 0}, g);
    const t = ST(g, x + 62, y + 56, up ? "▲" : "▼", {"font-size": 40, "font-weight": 900, fill: "#10182a", opacity: 0}); return {r, t}});
  w.phone = img(w.layer, "mobile_phone", Z + 170, 1050, 100); w.phone.style.opacity = 0;
  // 3240: 손실을 보는 빈도
  const Y = 3240; panel(Y, "손실을 보는 횟수"); concept(Y, 410);
  w.fb = [["매일", .9], ["1년마다", .45], ["10년마다", .12]].map(([t, f], i) => {const x = Y + 260 + i * 280;
    const bar = S("rect", {x: x - 95, y: 0, width: 190, height: 0, rx: 14, fill: [RED, CORAL, GOLD][i]}, g);
    const lab = ST(g, x, 1010, t, {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo}); return {x, f, bar, lab}});
  w.fq = ST(g, Y + 540, 450, "", {"font-size": 40, "font-weight": 900, fill: GOLD, ...halo});
  // 4320: 평가 주기 결과
  const Q = 4320; panel(Q, "시뮬레이션 결과");
  w.cal = img(w.layer, "spiral_calendar", Q + 540, 640, 200); w.cal.style.opacity = 0;
  w.r1 = ST(g, Q + 540, 740, "", {"font-size": 50, "font-weight": 900, fill: GOLD, ...halo});
  w.r1b = ST(g, Q + 540, 810, "", {"font-size": 38, "font-weight": 900, fill: "#fff", ...halo});
  w.r2 = ST(g, Q + 540, 920, "", {"font-size": 42, "font-weight": 900, fill: TEAL, ...halo});
  w.r2b = ST(g, Q + 540, 985, "", {"font-size": 34, "font-weight": 900, fill: "#cfd8e6", ...halo});
  // 앞쪽(흐린) 모니터: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 880) {S("rect", {x: x + 40, y: 1520, width: 260, height: 170, rx: 14, fill: "#2a3a52"}, fs);
    S("path", {d: `M${x + 60} 1650 L${x + 120} 1600 L${x + 170} 1630 L${x + 280} 1550`, stroke: GREEN, "stroke-width": 8, fill: "none"}, fs);
    S("rect", {x: x + 160, y: 1690, width: 20, height: 220, fill: "#1a2232"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  const part = (pts, u) => {const k = Math.max(1, Math.round(u * (pts.length - 1))); return u > 0 ? "M" + pts.slice(0, k + 1).map(p => p.join(" ")).join(" L") : ""};
  w.chart = (lt, t0, tQ) => {const u = clamp((lt - t0) / 2, 0, 1); w.sPath.setAttribute("d", part(w.sp, u)); w.bPath.setAttribute("d", part(w.bp, u));
    w.sL.setAttribute("opacity", P(lt, t0 + 2, .3)); w.bL.setAttribute("opacity", P(lt, t0 + 2, .3));
    w.q.textContent = lt > tQ ? "그런데 왜 채권을 많이 살까?" : ""};
  w.scale = (lt, t0, tT) => {const a = lerp(0, 14, ease((lt - tT) / .8)) + (lt > tT + .8 ? 1.2 * Math.sin((lt - tT) * 4) : 0), rad = a * Math.PI / 180;
    w.beam.setAttribute("transform", `translate(${1080 + 540},600) rotate(${a})`);
    const L = [1080 + 540 - 300 * Math.cos(rad), 600 - 300 * Math.sin(rad)], Rr = [1080 + 540 + 300 * Math.cos(rad), 600 + 300 * Math.sin(rad)];
    w.panL.setAttribute("transform", `translate(${L[0]},${L[1] + 40})`); w.panR.setAttribute("transform", `translate(${Rr[0]},${Rr[1] + 40})`);
    w.panL.setAttribute("opacity", P(lt, t0, .3)); w.panR.setAttribute("opacity", P(lt, t0 + .3, .3));
    w.la.textContent = lt > tT + .3 ? "손실이 훨씬 더 아프다" : ""};
  w.daysUp = (lt, t0, tP) => {w.days.forEach((dd, k) => {const o = P(lt, t0 + k * .06, .15); dd.r.setAttribute("opacity", o * .9); dd.t.setAttribute("opacity", o)});
    w.phone.style.opacity = P(lt, tP, .3); imgAt(w.phone, 2160 + 170, 1050 - 10 * Math.abs(Math.sin(lt * 6)), 1, lt > tP ? 6 * Math.sin(lt * 9) : 0)};
  w.freq = (lt, t0, tQ) => {w.fb.forEach((b, i) => {const h = 420 * b.f * ease((lt - t0 - i * .5) / .7); b.bar.setAttribute("y", 960 - h); b.bar.setAttribute("height", h); b.lab.setAttribute("opacity", P(lt, t0 + i * .5, .3))});
    w.fq.textContent = lt > tQ ? "자주 볼수록 → 손실을 자주 만난다" : ""};
  w.res = (lt, t0, t1, t2) => {w.cal.style.opacity = P(lt, t0, .3);
    w.r1.textContent = lt > t1 ? "1년마다 평가 →" : ""; w.r1b.textContent = lt > t1 + .5 ? "실제 주식 프리미엄 크기가 설명된다" : "";
    w.r2.textContent = lt > t2 ? "2년마다 평가 → " + (lerp(0, 4.65, ease((lt - t2) / .8))).toFixed(2) + "%" : "";
    w.r2b.textContent = lt > t2 + .6 ? "(필요한 프리미엄이 줄어든다)" : ""};
  w.chart(-99, 99, 99); w.scale(-99, 99, 99); w.daysUp(-99, 99, 99); w.freq(-99, 99, 99); w.res(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["주식 계좌를 **자주 볼수록** 주식이 무서워진다?", "주식 계좌를 자주 볼수록, 주식이 무서워진다면, 믿어지시나요?", "pop"],
  ["1995년 **QJE**에 실린 논문", "천구백구십오 년에 나온 논문입니다."],
  ["저자: 베나치·세일러_교수", "이 논문은, 베나치 교수와 세일러 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: myWorld(el)};
    c.h = kin(hud, 120, "자주 보면 **무섭다**?", 96);
    c.j = kin(hud, 120, "**1995** · QJE", 96);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.chart(lt, .3, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 수수께끼 */
scene({id: "puzzle", lines: [
  ["오랫동안 주식은 채권보다 **훨씬 많이** 벌었다", "오랫동안, 주식은 채권보다 훨씬 많이 벌었습니다.", "whoosh@0.1"],
  ["그런데도 사람들은 **채권**을 많이 산다", "그런데도 사람들은, 채권을 많이 삽니다."],
  ["이 차이 = **주식 프리미엄**", "주식이 더 버는 이 차이를, 주식 프리미엄이라고 하는데요,"],
  ["설명하려면 사람들이 **믿기 힘들 만큼** 겁이 많아야", "기존 이론으로 설명하려면, 사람들이 믿기 힘들 만큼 겁이 많아야 했습니다."],
  ["그래서 **수수께끼**라고 불렀다", "그래서 경제학자들은 이것을, 수수께끼라고 불렀죠."]],
  build(el, hud) {
    const c = {w: myWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 8))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.chart(lt, -9, L[1] + .1);
    c.o.up(lt, {mood: lt > L[3] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 손실 회피 */
scene({id: "loss", lines: [
  ["베나치와 세일러는 **두 가지**를 합쳤다", "베나치와 세일러는, 두 가지를 합쳤습니다.", "whoosh@0.1"],
  ["첫째: 같은 크기라도 **손실**이 더 아프다", "첫째, 사람들은 같은 크기라도, 이익보다 손실을 훨씬 더 아프게 느낍니다.", "pop"],
  ["이것을 **손실 회피**라고 한다", "이것을, 손실 회피라고 합니다."]],
  build(el, hud) {
    const c = {w: myWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.chart(lt, -9, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.scale(lt, .8, L[1] + .4);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 근시안 */
scene({id: "myopia", lines: [
  ["둘째: 오래 투자할 사람도 **자주** 들여다본다", "둘째, 긴 시간 투자할 사람도, 계좌를 자주 들여다봅니다.", "whoosh@0.1"],
  ["주식은 길게 보면 대부분 오르지만", "주식은 길게 보면, 대부분 오르지만,"],
  ["짧게 끊어 보면 **떨어진 날**이 자주 보인다", "짧게 끊어 보면, 떨어진 날이 자주 보입니다."],
  ["자주 볼수록 → **손실**을 자주 만난다", "그러니 자주 볼수록, 손실을 자주 만나게 되죠."],
  ["손실이 더 아프니 → 주식이 **무서워진다**", "손실이 더 아프니, 주식이 무서워집니다."],
  ["이것이 **근시안적_손실 회피**", "이것을, 근시안적 손실 회피라고 부릅니다.", "ding"]],
  build(el, hud) {
    const c = {w: myWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.scale(lt, -9, -9); const x = lt < L[3] ? whip(lt, 0, 1080, 2160, .9) : whip(lt, L[3], 2160, 3240, .9);
    w.pan(x); w.daysUp(lt, L[2], .6); w.freq(lt, L[3] + .6, L[4]);
    c.o.up(lt, {mood: lt > L[4] && lt < L[5] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 결과 */
scene({id: "result", lines: [
  ["**시뮬레이션**으로 따져 보니", "두 사람이 시뮬레이션으로 따져 보니,", "whoosh@0.1"],
  ["**1년마다** 계좌를 평가한다고 하면", "사람들이 일 년마다 계좌를 평가한다고 하면,"],
  ["실제 주식 프리미엄 크기가 **설명됐다**", "실제 주식 프리미엄의 크기가, 설명됐습니다.", "ding"],
  ["**2년마다** 보면 필요한 프리미엄 **4.65%**로", "평가 주기를 이 년으로 늘리면, 필요한 프리미엄은 사 점 육오 퍼센트로 줄었습니다.", "coin"],
  ["덜 자주 볼수록 → 주식이 **덜 무섭다**", "덜 자주 볼수록, 주식이 덜 무섭다는 뜻이죠."]],
  build(el, hud) {
    const c = {w: myWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.freq(lt, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.res(lt, .8, L[1] + .1, L[3] + .2);
    c.o.up(lt, {mood: lt > L[4] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**근시안적_손실 회피와** **주식_프리미엄 수수께끼**〉", "논문 제목은, 근시안적 손실 회피와, 주식 프리미엄의 수수께끼입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: myWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.chart(lt, -9, 99);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
