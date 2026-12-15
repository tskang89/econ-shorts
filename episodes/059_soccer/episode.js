/* 오늘의 경제 059 — 월드컵에서 지면 주가도 진다 (v3: 부엉이 진행자·한 공간 카메라 이동·경기장 전광판·기분 저울·세계 39개국·다음 날 주가 화살표·조건 목록)
   논문: Edmans, A., García, D. & Norli, Ø. (2007) "Sports Sentiment and Stock Returns",
         Journal of Finance 62(4): 1967–1998.
   확인(2026-12-16, 원문 PDF는 막힘 — EconPapers·Penn 저장소 초록, 공개 본문 스니펫, LBS·Alpha Architect 요약):
   - 39개국, 국제 축구 경기 1,100건 넘는 관측(초록)
   - 축구에서 지면 그 나라 주식시장이 유의하게 하락; 월드컵 토너먼트(탈락 단계) 패배 다음 날 비정상 수익률 −49bp(초록)
   - 작은 주식, 중요한 경기일수록 효과가 큼(초록)
   - 크리켓·럭비·농구에서도 패배 효과, 다만 축구보다 작음(초록·본문)
   - 이겼을 때 오르는 효과는 뚜렷하지 않음(요약들; 화면엔 '뚜렷하지 않음'으로만)
   0.49% 를 100만 원에 적용한 4,900원은 계산 예시. 경기장·사람 그림은 개념 그림. */
Object.assign(EP, {no: 59, style: "v2", title: "월드컵에서 지면 주가도 진다", hook: "월드컵에서 지면 다음 날 주가도 진다?",
  bgm: {seed: 159, bpm: 104, mood: "tense"},
  paper: {journal: "Journal of Finance", year: 2007, authors: "Alex Edmans, Diego García, Øyvind Norli",
          title: "Sports Sentiment and Stock Returns",
          ko: "스포츠 기분과 주식 수익률", cite: "62(4): 1967–1998", url: "https://econpapers.repec.org/RePEc:bla:jfinan:v:62:y:2007:i:4:p:1967-1998"},
  yt: {title: "월드컵에서 지면 다음 날 주가도 진다? 스포츠와 주식시장 #경제 #shorts",
       desc: "국가대표 축구 경기 결과가 기업의 이익을 바꿀 리는 없다. 그런데 온 나라의 기분은 바꾼다. 에드먼스·가르시아·놀리는 39개국에서 국제 축구 경기 1,100건이 넘는 결과와, 경기 다음 날 그 나라 주식시장을 맞춰 봤다. 그 결과 지고 난 다음 날 주가가 뚜렷하게 떨어졌다. 월드컵 토너먼트에서 져서 탈락하면, 다음 날 그 나라 주가 수익률이 평소보다 0.49% 낮았다. 작은 회사 주식에서, 그리고 중요한 경기일수록 효과가 컸다. 크리켓·럭비·농구에서도 지면 주가가 떨어졌지만 축구보다는 작았다. 반대로 이겼을 때 오르는 효과는 뚜렷하지 않았다. 숫자로 따지면 아무 관계 없는 일이 사람들의 기분을 통해 주가를 움직인 셈이다. (100만 원·4,900원은 계산 예시, 경기장 그림은 개념 그림이다.)",
       tags: ["경제", "행동재무학", "주식", "월드컵", "축구", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a";
const WW = 5400;                       // 0 경기장 | 1080 이익 vs 기분 | 2160 39개국 | 3240 다음 날 주가 | 4320 조건
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function sWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("sky", [[0, "#0c1430"], [1, "#24345a"]]); lg("pitch", [[0, "#3a8a44"], [.25, "#24602c"], [1, "#0a1e0e"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  for (let x = 0; x < WW; x += 25) S("circle", {cx: x, cy: 900 + 40 * Math.sin(x * .05), r: 9, fill: ["#e85d5d", "#f2c14e", "#5ab0ff", "#fff"][(x / 25) % 4], opacity: .35}, g);
  for (let x = 270; x < WW; x += 540) {S("rect", {x, y: 120, width: 12, height: 500, fill: "#8090a8"}, g); S("rect", {x: x - 40, y: 100, width: 92, height: 40, rx: 8, fill: "#fff7d0", opacity: .9}, g)}
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("pitch")}, g);
  for (let x = 0; x < WW; x += 200) S("rect", {x, y: 1060, width: 100, height: H - 1060, fill: "#fff", opacity: .03}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .88}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  // 0: 전광판 + 관중
  S("rect", {x: 190, y: 300, width: 700, height: 300, rx: 20, fill: "#10141c", stroke: "#3a4a62", "stroke-width": 8}, g);
  ST(g, 540, 370, "월드컵 토너먼트", {"font-size": 36, "font-weight": 900, fill: GOLD});
  w.score = ST(g, 540, 510, "", {"font-size": 110, "font-weight": 900, fill: "#fff"});
  w.out = ST(g, 540, 690, "", {"font-size": 52, "font-weight": 900, fill: RED, ...halo});
  w.ball = img(w.layer, "soccer_ball", 540, 900, 110); w.ball.style.opacity = 0;
  w.fans = [[200, "man"], [340, "woman"], [740, "man"], [880, "woman"]].map(([x, nm]) => {const im = img(w.layer, nm, x, 1040, 200); im.style.opacity = 0;
    const f = img(w.layer, "disappointed_face", x, 800, 80); f.style.opacity = 0; return {im, f, x}});
  // 1080: 이익 vs 기분
  const X = 1080; panel(X, "경기 결과가 바꾸는 것은?");
  w.q = [[X + 300, "factory", "회사의 이익", "거의 그대로"], [X + 780, "pensive_face", "온 나라의 기분", "가라앉음"]].map(([x, ic, t, v], i) => {
    const im = img(w.layer, ic, x, 700, 190); im.style.opacity = 0;
    const a = ST(g, x, 790, t, {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    const b = ST(g, x, 870, v, {"font-size": 44, "font-weight": 900, fill: i ? CORAL : TEAL, opacity: 0, ...halo}); return {im, a, b}});
  w.qT = ST(g, X + 540, 990, "", {"font-size": 38, "font-weight": 900, fill: GOLD, ...halo});
  // 2160: 39개국
  const Z = 2160; panel(Z, "자료");
  const flags = ["#e85d5d", "#f2c14e", "#5ab0ff", "#6fcfb7", "#ff8a65", "#ffffff", "#b07ae8"];
  w.fl = Array.from({length: 39}, (_, k) => {const x = Z + 175 + (k % 8) * 104, y = 440 + Math.floor(k / 8) * 74;
    const gg = S("g", {opacity: 0}, g); S("rect", {x, y, width: 78, height: 50, rx: 6, fill: flags[k % 7]}, gg);
    S("rect", {x, y: y + 17, width: 78, height: 16, fill: flags[(k + 3) % 7]}, gg); return gg});
  w.d1 = ST(g, Z + 540, 880, "", {"font-size": 46, "font-weight": 900, fill: GOLD, ...halo});
  w.d2 = ST(g, Z + 540, 960, "", {"font-size": 38, "font-weight": 900, fill: "#fff", ...halo});
  w.d3 = ST(g, Z + 540, 1030, "", {"font-size": 34, "font-weight": 900, fill: TEAL, ...halo});
  // 3240: 다음 날 주가
  const Y = 3240; panel(Y, "토너먼트 탈락 다음 날");
  const base = 760; S("line", {x1: Y + 150, y1: base, x2: Y + 930, y2: base, stroke: "#8090a8", "stroke-width": 4, "stroke-dasharray": "12 10"}, g);
  ST(g, Y + 240, base - 20, "평소", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6"});
  w.arr = S("path", {d: "", stroke: RED, "stroke-width": 14, fill: "none", "stroke-linecap": "round"}, g);
  w.head = S("path", {d: "M-30 -20 L0 25 L30 -20 Z", fill: RED, opacity: 0}, g);
  w.pct = ST(g, Y + 700, 560, "", {"font-size": 84, "font-weight": 900, fill: RED, ...halo});
  w.pctL = ST(g, Y + 700, 630, "", {"font-size": 34, "font-weight": 900, fill: "#fff", ...halo});
  w.ex = ST(g, Y + 540, 980, "", {"font-size": 36, "font-weight": 900, fill: GOLD, ...halo});
  w.exL = ST(g, Y + 540, 1035, "", {"font-size": 28, "font-weight": 800, fill: "#9fb0c8"});
  // 4320: 조건
  const Q = 4320; panel(Q, "더 들여다보니");
  w.rows = [["작은 회사 주식일수록 더 크게", GOLD], ["중요한 경기일수록 더 크게", GOLD], ["크리켓·럭비·농구도 (더 작게)", BLUE], ["이겼을 때 오르는 효과는 뚜렷하지 않음", TEAL]].map(([t, c], i) => {
    const gg = S("g", {opacity: 0}, g); S("rect", {x: Q + 120, y: 440 + i * 140, width: 840, height: 110, rx: 22, fill: "#24324a"}, gg);
    ST(gg, Q + 540, 508 + i * 140, t, {"font-size": 38, "font-weight": 900, fill: c}); return gg});
  // 앞쪽(흐린) 골대: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 900) S("path", {d: `M${x + 40} 1900 L${x + 40} 1560 L${x + 300} 1560 L${x + 300} 1900`, stroke: "#fff", "stroke-width": 16, fill: "none", opacity: .7}, fs);
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.match = (lt, t0, tL, tF) => {w.score.textContent = lt > tL ? "0 : 1" : (lt > t0 ? "0 : 0" : "");
    w.out.textContent = lt > tL + .3 ? "패배 → 탈락" : ""; w.ball.style.opacity = P(lt, t0, .3);
    imgAt(w.ball, 540 + 120 * Math.sin(lt * 2), 900 - 40 * Math.abs(Math.sin(lt * 4)), 1, lt * 200);
    w.fans.forEach((f, i) => {f.im.style.opacity = P(lt, t0 + i * .1, .3); f.f.style.opacity = P(lt, tF + i * .15, .3)})};
  w.mood = (lt, t0, t1, tT) => {w.q.forEach((q, i) => {const o = P(lt, i ? t1 : t0, .3); q.im.style.opacity = o; q.a.setAttribute("opacity", o); q.b.setAttribute("opacity", P(lt, (i ? t1 : t0) + .5, .3))});
    w.qT.textContent = lt > tT ? "기분이 주가를 움직일까?" : ""};
  w.data = (lt, t0, t1, t2) => {w.fl.forEach((f, k) => f.setAttribute("opacity", P(lt, t0 + k * .04, .15)));
    w.d1.textContent = lt > t0 + .4 ? Math.round(lerp(0, 39, ease((lt - t0 - .4) / 1))) + "개국" : "";
    w.d2.textContent = lt > t1 ? "국제 축구 경기 1,100건 넘게" : ""; w.d3.textContent = lt > t2 ? "경기 다음 날 그 나라 주가와 비교" : ""};
  w.drop = (lt, t0, tE) => {const u = ease((lt - t0) / .9), x0 = 3240 + 300, x1 = 3240 + 520, y1 = 760 + 140 * u;
    w.arr.setAttribute("d", lt > t0 ? `M${x0} 760 L${x1} ${y1}` : ""); w.head.setAttribute("opacity", lt > t0 ? 1 : 0);
    w.head.setAttribute("transform", `translate(${x1},${y1}) rotate(${-Math.atan2(x1 - x0, y1 - 760) * 57.3})`);
    w.pct.textContent = lt > t0 + .4 ? "−" + lerp(0, .49, ease((lt - t0 - .4) / .8)).toFixed(2) + "%" : "";
    w.pctL.textContent = lt > t0 + .4 ? "평소보다 낮은 수익률" : "";
    w.ex.textContent = lt > tE ? "예: 주식 100만 원어치 → 4,900원" : ""; w.exL.textContent = lt > tE ? "계산 예시" : ""};
  w.cond = (lt, ts) => w.rows.forEach((r, i) => r.setAttribute("opacity", P(lt, ts[i], .3)));
  w.match(-99, 99, 99, 99); w.mood(-99, 99, 99, 99); w.data(-99, 99, 99, 99); w.drop(-99, 99, 99); w.cond(-99, [99, 99, 99, 99]);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["월드컵에서 지면 **다음_날 주가**도 진다?", "월드컵에서 지면, 다음 날 주가도 진다면, 믿어지시나요?", "pop"],
  ["2007년 **Journal_of_Finance** 논문", "이천칠 년에 나온 논문입니다."],
  ["저자: 에드먼스·가르시아·놀리_교수", "이 논문은, 에드먼스 교수, 가르시아 교수, 놀리 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: sWorld(el)};
    c.h = kin(hud, 120, "지면 **주가도** 진다?", 96);
    c.j = kin(hud, 120, "**2007** · J. Finance", 88);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.match(lt, .3, 99, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 질문의 핵심 */
scene({id: "idea", lines: [
  ["국가대표가 **지고** 탈락하면", "국가대표 축구팀이 지고, 탈락하면,", "whoosh@0.1"],
  ["온 나라의 **기분**이 가라앉는다", "온 나라의 기분이 가라앉습니다."],
  ["하지만 **회사의 이익**은 거의 그대로", "하지만 경기 결과가, 회사의 이익을 바꿀 리는 거의 없죠."],
  ["그렇다면 **기분**만으로 주가가 움직일까?", "그렇다면, 기분만으로도, 주가가 움직일까요?"]],
  build(el, hud) {
    const c = {w: sWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.match(lt, -9, .3, L[1]); w.pan(lt < L[2] ? 0 : whip(lt, L[2], 0, 1080, .9)); w.mood(lt, L[2] + .7, L[2] + 1.2, L[3] + .2);
    c.o.up(lt, {mood: lt > L[3] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 자료 */
scene({id: "data", lines: [
  ["**39개국**의 국제 축구 경기", "세 사람은, 서른아홉 나라의 국제 축구 경기를 모았습니다.", "whoosh@0.1"],
  ["**1,100건**이 넘는 경기 결과", "모은 경기는, 모두 천백 번이 넘었죠."],
  ["경기 **다음 날** 그 나라 주가와 맞춰 봤다", "그리고 경기 다음 날, 그 나라 주식시장이 어땠는지 맞춰 봤습니다."]],
  build(el, hud) {
    const c = {w: sWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.mood(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.data(lt, .8, L[1] + .1, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 결과 */
scene({id: "result", lines: [
  ["지고 난 다음 날: 주가가 **뚜렷하게** 떨어졌다", "결과는 분명했습니다. 지고 난 다음 날, 주가가 뚜렷하게 떨어졌죠.", "whoosh@0.1"],
  ["월드컵 토너먼트에서 지면 다음 날 **−0.49%**", "월드컵 토너먼트에서 져서 탈락하면, 다음 날 그 나라 주가 수익률이, 평소보다 영 점 사구 퍼센트 낮았습니다.", "coin"],
  ["예: 주식 **100만 원**어치라면 **4,900원**", "예를 들어, 주식을 백만 원어치 가졌다면, 하루 만에 사천구백 원쯤이죠."],
  ["나라 전체 시장으로 보면 **큰 돈**", "작아 보여도, 나라 전체 주식시장으로 보면, 아주 큰 돈입니다."]],
  build(el, hud) {
    const c = {w: sWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.data(lt, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.drop(lt, L[1] - .1, L[2] + .1);
    c.o.up(lt, {mood: lt > L[1] + .5 && lt < L[3] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 조건 */
scene({id: "detail", lines: [
  ["**작은 회사** 주식일수록 더 크게", "더 들여다보니, 작은 회사 주식일수록,", "whoosh@0.1"],
  ["**중요한 경기**일수록 더 크게", "그리고 중요한 경기일수록, 효과가 컸습니다."],
  ["크리켓·럭비·농구도, 다만 **더 작게**", "크리켓, 럭비, 농구에서도 지면 주가가 떨어졌지만, 축구보다는 작았고요."],
  ["이겼을 때 오르는 효과는 **뚜렷하지 않았다**", "반대로, 이겼을 때 오르는 효과는, 뚜렷하지 않았습니다.", "ding"],
  ["**기분**이 주가를 움직인다", "숫자로는 아무 관계 없는 일이, 기분을 통해 주가를 움직인 셈입니다."]],
  build(el, hud) {
    const c = {w: sWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.drop(lt, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.cond(lt, [.8, L[1], L[2], L[3]]);
    c.o.up(lt, {mood: lt > L[4] ? "happy" : (lt > L[3] ? "surprised" : "normal"), look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**스포츠 기분과_주식 수익률**〉", "논문 제목은, 스포츠 기분과 주식 수익률입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: sWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.match(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
