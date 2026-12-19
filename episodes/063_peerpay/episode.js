/* 오늘의 경제 063 — 동료 연봉을 알면 덜 즐거워질까 (v3: 부엉이 진행자·한 공간 카메라 이동·연봉 검색 사이트·무작위 메일·설문·중간값 줄 세우기·결과)
   논문: Card, D., Mas, A., Moretti, E. & Saez, E. (2012) "Inequality at Work: The Effect of Peer Salaries on Job Satisfaction",
         American Economic Review 102(6): 2981–3003. doi:10.1257/aer.102.6.2981 (NBER w16396)
   확인(2026-12-20, 원문 PDF 는 네트워크 차단 — AEA·NBER·RePEc 초록, 검색 스니펫으로 확인):
   - 2008년 3월 새크라멘토 비(Sacramento Bee)가 캘리포니아 공공 직원(캘리포니아 대학 포함) 연봉 검색 사이트 개설(NBER 본문 스니펫)
   - 무작위로 뽑은 캘리포니아 대학 직원 일부에게 사이트를 알리는 메일 → 이후 모두에게 설문(초록)
   - 메일이 사이트 이용 비율을 대략 두 배로(초록: 새 이용자 대부분은 같은 부서 동료 연봉 조회)
     (스니펫 수치: 대조군 약 19–24%, 처치 효과 약 24–28%p → "약 두 배"만 사용)
   - 부서·직종 중간값보다 낮은 사람: 월급·직무 만족도 하락, 새 직장 찾을 가능성 상승 / 높은 사람: 만족도 변화 없음(초록)
   그래프는 모두 개념 그림(크기 숫자 없음). 실제 이직 여부는 확인 못 해 쓰지 않음. */
Object.assign(EP, {no: 63, style: "v2", title: "동료 연봉을 알면 덜 즐거워질까", hook: "동료 연봉을 알게 되면 일이 덜 즐거워질까?",
  bgm: {seed: 163, bpm: 94, mood: "calm"},
  paper: {journal: "American Economic Review", year: 2012, authors: "David Card, Alexandre Mas, Enrico Moretti, Emmanuel Saez",
          title: "Inequality at Work: The Effect of Peer Salaries on Job Satisfaction",
          ko: "일터의 불평등: 동료 연봉이 직무 만족에 주는 영향", cite: "102(6): 2981–3003", url: "https://doi.org/10.1257/aer.102.6.2981"},
  yt: {title: "동료 연봉을 알면 덜 즐거워질까? 연봉 공개 실험 #경제 #shorts",
       desc: "2008년 3월, 미국 새크라멘토 비 신문이 캘리포니아 공공 기관 직원의 연봉을 이름으로 검색할 수 있는 사이트를 열었다. 캘리포니아 대학 직원 연봉도 들어 있었다. 카드, 마스, 모레티, 사에즈는 대학 직원 중 무작위로 뽑은 일부에게만 이 사이트를 알리는 메일을 보냈고, 메일을 받은 쪽은 사이트를 써 본 비율이 약 두 배가 됐다. 새 이용자 대부분은 같은 부서 동료의 연봉을 찾아봤다. 그 뒤 모두에게 설문을 하자, 같은 부서·직종의 중간값보다 덜 받는 사람은 월급과 일에 대한 만족도가 떨어지고 다른 직장을 찾겠다는 답이 늘었다. 중간값보다 더 받는 사람은 만족도가 오르지 않았다. 남보다 적다는 사실은 아프지만, 더 받는다는 사실은 딱히 기쁘지 않았다. (그래프는 개념 그림이다. 만족도는 설문 응답으로 잰 것이다.)",
       tags: ["경제", "노동경제학", "행동경제학", "연봉", "현장실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a";
const WW = 5400;                       // 0 연봉 사이트 | 1080 무작위 메일 | 2160 설문 | 3240 중간값 | 4320 결과
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("wall", [[0, "#223042"], [1, "#34465c"]]); lg("floor", [[0, "#3a4656"], [.2, "#222a36"], [1, "#0c1016"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  // 사무실 창문
  for (let x = 60; x < WW; x += 540) {S("rect", {x, y: 140, width: 420, height: 120, rx: 10, fill: "#4a6a8a", opacity: .35}, g)}
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .92}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  // 0: 연봉 검색 사이트
  panel(0, "신문사의 연봉 검색 사이트");
  w.paper = img(w.layer, "newspaper", 220, 560, 150); w.paper.style.opacity = 0;
  S("rect", {x: 330, y: 430, width: 620, height: 520, rx: 18, fill: "#eef2f8"}, g);
  S("rect", {x: 360, y: 455, width: 560, height: 64, rx: 32, fill: "#fff", stroke: "#9fb0c8", "stroke-width": 3}, g);
  w.q = ST(g, 610, 498, "", {"font-size": 32, "font-weight": 800, fill: "#2a3446", "text-anchor": "start"}); w.q.setAttribute("x", 400);
  w.mag = img(w.layer, "mag", 880, 515, 56);
  w.rows = Array.from({length: 5}, (_, i) => {const y = 560 + i * 74;
    const r = S("g", {opacity: 0}, g);
    S("rect", {x: 370, y, width: 540, height: 56, rx: 10, fill: i % 2 ? "#dde4ee" : "#e8edf5"}, r);
    S("rect", {x: 390, y: y + 18, width: 170 + (i * 37) % 60, height: 20, rx: 6, fill: "#7a8aa2"}, r);
    S("rect", {x: 640, y: y + 18, width: 90, height: 20, rx: 6, fill: "#7a8aa2"}, r);
    ST(r, 870, y + 40, "$ " + "●●●", {"font-size": 28, "font-weight": 900, fill: "#2a7a5a"}); return r});
  w.webT = ST(g, 540, 1010, "", {"font-size": 34, "font-weight": 900, fill: GOLD, ...halo});
  // 1080: 무작위 메일
  const X = 1080; panel(X, "무작위로 뽑은 일부에게만 메일"); concept(X);
  w.ppl = Array.from({length: 18}, (_, i) => {const cx = X + 190 + (i % 6) * 140, cy = 470 + Math.floor(i / 6) * 120, t = [1, 3, 4, 8, 9, 12, 15, 17].includes(i);
    const head = S("circle", {cx, cy, r: 24, fill: "#8fa0b8", opacity: 0}, g); const body = S("path", {d: `M${cx - 34} ${cy + 70} Q${cx} ${cy + 10} ${cx + 34} ${cy + 70} Z`, fill: "#8fa0b8", opacity: 0}, g);
    const env = img(w.layer, "envelope", cx + 34, cy + 10, 52); env.style.opacity = 0; return {t, head, body, env}});
  w.use = [[X + 360, "메일 안 받은 쪽", 1, "#8fa0b8"], [X + 720, "메일 받은 쪽", 2, GOLD]].map(([x, t, f, c]) => {
    const bar = S("rect", {x: x - 90, y: 1000, width: 180, height: 0, rx: 12, fill: c}, g);
    const lab = ST(g, x, 1040, t, {"font-size": 30, "font-weight": 900, fill: "#fff", opacity: 0, ...halo}); return {x, f, bar, lab}});
  w.useT = ST(g, X + 540, 470, "", {"font-size": 32, "font-weight": 900, fill: "#cfd8e6", ...halo});
  w.x2 = ST(g, X + 720, 0, "약 2배", {"font-size": 40, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  // 2160: 설문
  const Z = 2160; panel(Z, "그 뒤, 직원 모두에게 설문");
  w.clip = img(w.layer, "clipboard", Z + 270, 760, 260); w.clip.style.opacity = 0;
  w.qs = ["월급에 만족하나요?", "일에 만족하나요?", "다른 직장을 찾고 있나요?"].map((t, i) => ST(g, Z + 700, 520 + i * 130, t, {"font-size": 36, "font-weight": 900, fill: "#fff", opacity: 0, ...halo}));
  w.cmp = ST(g, Z + 540, 990, "", {"font-size": 34, "font-weight": 900, fill: TEAL, ...halo});
  // 3240: 중간값
  const Q = 3240; panel(Q, "같은 부서·같은 직종 안에서"); concept(Q);
  w.sal = Array.from({length: 9}, (_, i) => {const x = Q + 170 + i * 92, h = 90 + i * 38;
    const bar = S("rect", {x: x - 34, y: 900, width: 68, height: 0, rx: 10, fill: "#8fa0b8"}, g); return {x, h, i, bar}});
  w.medL = S("line", {x1: Q + 150, y1: 900 - (90 + 4 * 38), x2: Q + 960, y2: 900 - (90 + 4 * 38), stroke: GOLD, "stroke-width": 4, "stroke-dasharray": "12 10", opacity: 0}, g);
  w.medT = ST(g, Q + 540, 470, "중간값(Median)", {"font-size": 36, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  w.lo = ST(g, Q + 290, 960, "덜 받는 쪽", {"font-size": 34, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  w.hi = ST(g, Q + 790, 960, "더 받는 쪽", {"font-size": 34, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.low = ST(g, Q + 540, 1010, "연봉 순서로 줄 세우기", {"font-size": 28, "font-weight": 800, fill: "#cfd8e6", opacity: 0});
  // 4320: 결과
  const R = 4320; panel(R, "동료 연봉을 알게 된 뒤"); concept(R);
  S("line", {x1: R + 540, y1: 420, x2: R + 540, y2: 1000, stroke: "#4a5a74", "stroke-width": 3, "stroke-dasharray": "6 8"}, g);
  w.rl = ST(g, R + 300, 450, "중간값보다 덜 받는 사람", {"font-size": 32, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  w.rh = ST(g, R + 780, 450, "중간값보다 더 받는 사람", {"font-size": 32, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.sadF = img(w.layer, "disappointed_face", R + 300, 640, 150); w.sadF.style.opacity = 0;
  w.r1 = ST(g, R + 300, 720, "만족도 ↓", {"font-size": 44, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  w.brief = img(w.layer, "briefcase", R + 300, 900, 120); w.brief.style.opacity = 0;
  w.r2 = ST(g, R + 300, 960, "다른 직장 찾기 ↑", {"font-size": 40, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  w.neuF = img(w.layer, "person_face", R + 780, 640, 150); w.neuF.style.opacity = 0;
  w.r3 = ST(g, R + 780, 720, "만족도: 변화 없음", {"font-size": 40, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  // 앞쪽(흐린) 책상: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 880) {S("rect", {x: x + 40, y: 1580, width: 320, height: 40, rx: 8, fill: "#5a4a3a"}, fs);
    S("rect", {x: x + 110, y: 1470, width: 170, height: 110, rx: 8, fill: "#2a3446"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.site = (lt, t0, tq, tT) => {w.paper.style.opacity = P(lt, t0, .3); w.rows.forEach((r, i) => r.setAttribute("opacity", P(lt, tq + .6 + i * .15, .3)));
    const s = "이름 검색"; w.q.textContent = lt > tq ? s.slice(0, Math.min(s.length, Math.floor((lt - tq) * 8))) : "";
    w.webT.textContent = lt > tT ? "캘리포니아 대학 직원 연봉도 이름으로 검색" : ""};
  w.mail = (lt, t0, tm, tu, tT) => {w.ppl.forEach((p, i) => {const o = P(lt, t0 + i * .03, .3); const c = p.t && lt > tm ? GOLD : "#8fa0b8";
      [p.head, p.body].forEach(e => {e.setAttribute("opacity", o * (1 - P(lt, tu - .3, .3))); e.setAttribute("fill", c)});
      p.env.style.opacity = p.t ? P(lt, tm + i * .04, .3) * (1 - P(lt, tu - .3, .3)) : 0});
    w.use.forEach((b, i) => {const h = 200 * b.f * ease((lt - tu - i * .4) / .8); b.bar.setAttribute("y", 1000 - h); b.bar.setAttribute("height", h); b.lab.setAttribute("opacity", P(lt, tu, .3))});
    w.useT.textContent = lt > tu ? "사이트를 써 본 비율" : ""; w.x2.setAttribute("y", 1000 - 400 - 18); w.x2.setAttribute("opacity", P(lt, tu + 1.2, .3));
    w.useT.setAttribute("opacity", lt > tT ? 0 : 1)};
  w.survey = (lt, t0, tC) => {w.clip.style.opacity = P(lt, t0, .3); w.qs.forEach((q, i) => q.setAttribute("opacity", P(lt, t0 + .4 + i * .4, .3)));
    w.cmp.textContent = lt > tC ? "메일 받은 쪽 vs 안 받은 쪽 → 동료 연봉을 안 효과" : ""};
  w.median = (lt, t0, tM, tS) => {w.sal.forEach(s => {const h = s.h * ease((lt - t0 - s.i * .08) / .6); s.bar.setAttribute("y", 900 - h); s.bar.setAttribute("height", h);
      s.bar.setAttribute("fill", lt < tS ? (s.i === 4 && lt > tM ? GOLD : "#8fa0b8") : s.i < 4 ? CORAL : s.i > 4 ? TEAL : GOLD)});
    w.low.setAttribute("opacity", P(lt, t0, .3) * (lt > tS ? 0 : 1));
    w.medL.setAttribute("opacity", P(lt, tM, .3)); w.medT.setAttribute("opacity", P(lt, tM, .3)); w.lo.setAttribute("opacity", P(lt, tS, .3)); w.hi.setAttribute("opacity", P(lt, tS + .3, .3))};
  w.result = (lt, t0, t2, t3) => {w.rl.setAttribute("opacity", P(lt, t0, .3)); w.sadF.style.opacity = P(lt, t0 + .3, .3); w.r1.setAttribute("opacity", P(lt, t0 + .6, .3));
    w.brief.style.opacity = P(lt, t2, .3); w.r2.setAttribute("opacity", P(lt, t2 + .3, .3));
    w.rh.setAttribute("opacity", P(lt, t3, .3)); w.neuF.style.opacity = P(lt, t3 + .3, .3); w.r3.setAttribute("opacity", P(lt, t3 + .6, .3))};
  w.site(-99, 99, 99, 99); w.mail(-99, 99, 99, 99, 99); w.survey(-99, 99, 99); w.median(-99, 99, 99, 99); w.result(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["동료 연봉을 알면 **덜 즐거워질까**?", "동료의 연봉을 알게 되면, 일이 덜 즐거워질까요?", "pop"],
  ["2012년 **AER** 논문", "이천십이 년, 아메리칸 이코노믹 리뷰에 실린 논문입니다."],
  ["저자: 카드·마스·모레티·사에즈", "이 논문은, 카드, 마스, 모레티, 그리고 사에즈 교수가, 함께 썼습니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "동료 연봉 = **내 기분**?", 96);
    c.j = kin(hud, 120, "**2012** · AER", 84);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.site(lt, .3, .6, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 사이트 */
scene({id: "site", lines: [
  ["2008년 3월, 신문사가 **연봉_검색_사이트**를 열었다", "이천팔 년 삼월, 미국의 새크라멘토 비 신문이, 캘리포니아 공공 기관 직원들의 연봉을 검색하는 사이트를 열었습니다.", "whoosh@0.1"],
  ["**캘리포니아_대학** 직원 연봉도 이름으로", "캘리포니아 대학 직원들의 연봉도, 이름만 치면 볼 수 있었죠.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.site(lt, -9, -9, L[1] + .1);
    c.o.up(lt, {mood: lt > L[1] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 3. 무작위 메일 */
scene({id: "mail", lines: [
  ["직원 일부에게만 **무작위로** 사이트 안내 메일", "연구팀은 대학 직원 중, 무작위로 뽑은 일부에게만, 이 사이트를 알려 주는 메일을 보냈습니다.", "whoosh@0.1"],
  ["메일 받은 쪽: 사이트를 써 본 비율 **약_두_배**", "메일을 받은 쪽은, 사이트를 써 본 비율이, 약 두 배가 됐습니다.", "coin"],
  ["대부분 **같은_부서_동료** 연봉을 찾아봤다", "새로 사이트를 쓴 사람 대부분은, 같은 부서 동료의 연봉을 찾아봤죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.site(lt, -9, -9, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.mail(lt, .8, 2.2, L[1] + .2, 99);
    c.o.up(lt, {mood: lt > L[2] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 4. 설문 */
scene({id: "survey", lines: [
  ["그 뒤 **모두에게** 설문: 얼마나 만족하나?", "그 뒤 연구팀은, 직원 모두에게 설문을 보내, 월급과 일에 얼마나 만족하는지 물었습니다.", "whoosh@0.1"],
  ["메일 받은 쪽 vs 안 받은 쪽을 비교", "메일을 받은 쪽과 안 받은 쪽을 비교하면, 동료 연봉을 알게 된 효과를 알 수 있죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.mail(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.survey(lt, .8, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 5. 중간값 */
scene({id: "median", lines: [
  ["기준: 같은 부서·직종의 **중간값**(Median)", "기준은, 같은 부서, 같은 직종에서, 연봉 순서로 줄을 세웠을 때, 한가운데에 있는 연봉입니다.", "whoosh@0.1"],
  ["그보다 **덜 받는 쪽**과 **더 받는 쪽**으로 나눴다", "이 중간값보다, 덜 받는 사람과 더 받는 사람을, 나눠서 봤습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.survey(lt, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.median(lt, .8, L[0] + 3.2, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 6. 결과 */
scene({id: "result", lines: [
  ["중간보다 **덜 받는** 사람: 만족도가 떨어졌다", "중간값보다 덜 받는 사람은, 월급과 일에 대한 만족도가 떨어졌고,", "whoosh@0.1"],
  ["**다른_직장**을 찾겠다는 답도 늘었다", "다른 직장을 찾아보겠다는 답도, 늘었습니다.", "pop"],
  ["중간보다 **더 받는** 사람: 만족도 **변화 없음**", "그런데 중간값보다 더 받는 사람은, 만족도가 오르지 않았습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.median(lt, -9, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.result(lt, .8, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "surprised" : "skeptical", look: [.7, -.6]});
  }
});

/* 7. 해석 */
scene({id: "why", lines: [
  ["적게 받는 건 **아프고**, 더 받는 건 **기쁘지 않다**", "남보다 적게 받는다는 사실은 아프지만, 더 받는다는 사실은, 딱히 기쁘지 않았던 거죠.", "whoosh@0.1"],
  ["연구팀: **동료와_비교한_위치**도 신경 쓴다", "연구팀은, 사람들이 연봉의 크기만이 아니라, 동료와 비교한 자기 위치에도 신경 쓴다고 해석했습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: lerp(1.02, 1.06, ease(lt / 8))}},
  update(c, lt, L) {
    const w = c.w; w.pan(4320); w.result(lt, -9, -9, -9);
    c.o.up(lt, {mood: lt > L[1] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 8. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**일터의_불평등**: 동료 연봉이 직무_만족에 주는 영향〉", "논문 제목은, 일터의 불평등, 동료 연봉이 직무 만족에 주는 영향입니다.", "ding"],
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
    const w = c.w; w.pan(0); w.site(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
