/* 오늘의 경제 075 — 쟁기가 여성의 역할을 정했을까 (v3: 부엉이 진행자·한 공간 카메라 이동·괭이와 쟁기·오늘의 차이·세 겹 비교·이민자 자녀·땅과 기후)
   논문: Alesina, A., Giuliano, P. & Nunn, N. (2013) "On the Origins of Gender Roles: Women and the Plough", Quarterly Journal of Economics 128(2): 469–530.
   확인(2027-01-01, Harvard DASH 초록·NBER w17098 초록·IZA dp5735·OUP 블로그·VoxEU 검색 스니펫):
   - 보서럽(1970) 가설: 쟁기는 괭이·뒤지개와 달리 상체 힘·쥐는 힘·순간적인 힘이 많이 필요 → 쟁기 농사 사회에서 남녀 분업이 생김. 괭이 농사에서는 여성이 농사일을 많이 함
   - 전통적으로 쟁기를 쓴 사회의 후손일수록 오늘날 성 역할 인식이 덜 평등하고, 여성의 노동 참여·회사 소유·정치 참여가 낮음
   - 나라 사이, 한 나라 안의 지역 사이, 같은 지역 안의 민족 사이에서도 성립
   - 유럽·미국의 이민자 자녀(2세)에게서도 같은 경향 → 문화가 이어짐
   - 인과 확인: 어떤 작물이 쟁기에 유리한지 정하는 옛 흙과 날씨(땅과 기후) 조건을 이용(도구변수), 결과가 같음
   효과 크기 숫자는 확인하지 못해 쓰지 않음. 화살표·크기는 개념 그림. */
Object.assign(EP, {no: 75, style: "v2", title: "쟁기와 여성의 역할", hook: "쟁기가 여성의 역할을 정했을까?",
  bgm: {seed: 175, bpm: 90, mood: "bright"},
  paper: {journal: "Quarterly Journal of Economics", year: 2013, authors: "Alberto Alesina · Paola Giuliano · Nathan Nunn",
          title: "On the Origins of Gender Roles: Women and the Plough",
          ko: "성 역할의 기원: 여성과 쟁기", cite: "128(2): 469–530", url: "https://www.nber.org/papers/w17098"},
  yt: {title: "쟁기가 여성의 역할을 정했을까? 수백 년 이어진 문화 #경제 #shorts",
       desc: "경제학자 보서럽은 쟁기 농사가 남녀 분업을 낳았다고 봤다. 쟁기는 괭이와 달리 상체 힘과 쥐는 힘이 많이 필요해서, 남성이 밭일을 맡고 여성은 집안일을 맡게 됐다는 것이다. 알레시나, 줄리아노, 넌은 이 가설을 확인했다. 전통적으로 쟁기를 쓴 사회의 후손일수록 오늘날 성 역할 인식이 덜 평등하고, 여성의 노동 참여·회사 소유·정치 참여가 낮았다. 이 경향은 나라 사이뿐 아니라 한 나라 안의 지역, 같은 지역 안의 민족 사이에서도, 그리고 유럽과 미국의 이민자 자녀에게서도 나타났다. 쟁기에 유리한 작물을 정하는 옛 땅과 기후 조건으로 따져 봐도 결과는 같았다. (화살표 등은 개념 그림이다.)",
       tags: ["경제", "문화", "성역할", "경제사", "노동", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a", GRAY = "#8fa0b8", PINK = "#ff9ec7";
const WW = 6480;                       // 0 훅 | 1080 보서럽 | 2160 오늘 | 3240 세 겹 | 4320 이민자 | 5400 땅과 기후
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function gWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("sky", [[0, "#3a6aa8"], [.6, "#9ac0d8"], [1, "#e8d8a8"]]); lg("floor", [[0, "#8a6a3a"], [.15, "#6a4a28"], [1, "#1a120a"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  const r = rng(75);
  for (let x = 0; x < WW; x += 320) S("ellipse", {cx: x + 160, cy: 1060, rx: 260, ry: 70 + r() * 70, fill: "#6a8a4a", opacity: .55}, g);
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  for (let y = 1090; y < H; y += 46) S("line", {x1: 0, y1: y, x2: WW, y2: y, stroke: "#3a2814", "stroke-width": 6, opacity: .5}, g);   // 밭고랑
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .93}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  const concept = (Z, y) => ST(g, Z + 930, y || 1035, "개념 그림", {"font-size": 28, "font-weight": 700, fill: "#9fb0c8"});
  const lab = (x, y, t, c, fs) => ST(g, x, y, t, {"font-size": fs || 36, "font-weight": 900, fill: c || "#fff", opacity: 0, ...halo});
  const ic = (nm, x, y, sz) => {const e = img(w.layer, nm, x, y, sz); e.style.opacity = 0; return e};
  const plough = (x, y, s) => {const gg = S("g", {transform: `translate(${x},${y}) scale(${s})`, opacity: 0}, g);
    S("path", {d: "M-90 -60 L40 20", stroke: "#8a5a2a", "stroke-width": 14, "stroke-linecap": "round"}, gg);
    S("path", {d: "M-90 -60 L-110 -90 M-90 -60 L-70 -92", stroke: "#8a5a2a", "stroke-width": 10, "stroke-linecap": "round"}, gg);
    S("path", {d: "M20 0 L80 30 L30 40 Z", fill: "#b8c0cc", stroke: "#5a6270", "stroke-width": 4}, gg); return gg};
  const hoe = (x, y, s) => {const gg = S("g", {transform: `translate(${x},${y}) scale(${s})`, opacity: 0}, g);
    S("path", {d: "M-60 -80 L40 40", stroke: "#8a5a2a", "stroke-width": 12, "stroke-linecap": "round"}, gg);
    S("path", {d: "M30 30 L70 20 L60 60 Z", fill: "#b8c0cc", stroke: "#5a6270", "stroke-width": 4}, gg); return gg};
  // 0: 훅
  w.ox = ic("ox", 400, 900, 260); w.pl0 = plough(640, 930, 1.3); w.man0 = ic("man_farmer", 780, 860, 200);
  w.wq = ic("woman_farmer", 540, 560, 170); w.q0 = lab(660, 520, "?", GOLD, 120);
  // 1080: 보서럽
  const X = 1080; panel(X, "보서럽의 생각 (1970)");
  S("line", {x1: X + 540, y1: 420, x2: X + 540, y2: 900, stroke: "#3a4a64", "stroke-width": 4}, g);
  w.hT = lab(X + 300, 450, "괭이 농사", TEAL, 44); w.hw = ic("woman_farmer", X + 230, 600, 150); w.hm = ic("man_farmer", X + 380, 600, 150); w.hoe = hoe(X + 300, 760, 1);
  w.hN = lab(X + 300, 860, "여성도 밭일을 많이", TEAL, 34);
  w.pT = lab(X + 780, 450, "쟁기 농사", GOLD, 44); w.pox = ic("ox", X + 700, 610, 150); w.pm = ic("man_farmer", X + 870, 600, 150); w.pl = plough(X + 780, 770, .9);
  w.pN = lab(X + 780, 860, "상체 힘·쥐는 힘이 필요", GOLD, 34);
  w.div = lab(X + 540, 980, "→ 남자는 밭, 여자는 집", CORAL, 44);
  // 2160: 오늘
  const Z = 2160; panel(Z, "쟁기를 쓰던 사회의 후손, 오늘날"); concept(Z);
  w.rows = [["briefcase", "여성이 일하는 비율"], ["woman_office_worker", "여성이 회사를 가진 비율"], ["ballot_box_with_ballot", "여성의 정치 참여"], ["balance_scale", "성 역할 인식의 평등"]].map(([icn, t], i) => {
    const y = 470 + i * 140; return {i: ic(icn, Z + 200, y, 100), t: ST(g, Z + 280, y + 14, t, {"font-size": 40, "font-weight": 800, fill: "#fff", "text-anchor": "start", opacity: 0}),
      a: lab(Z + 880, y + 24, "↓", RED, 80)}});
  // 3240: 세 겹 비교
  const Q = 3240; panel(Q, "어디서 비교해도");
  w.box = [[Q + 130, 430, 820, 540, BLUE, "나라 사이"], [Q + 230, 520, 620, 380, TEAL, "한 나라 안의 지역 사이"], [Q + 330, 610, 420, 220, GOLD, "같은 지역 안의 민족 사이"]].map(([x, y, wd, ht, c, t]) => ({
    r: S("rect", {x, y, width: wd, height: ht, rx: 24, fill: "none", stroke: c, "stroke-width": 6, opacity: 0}, g),
    t: ST(g, x + wd / 2, y + 52, t, {"font-size": 36, "font-weight": 900, fill: c, opacity: 0})}));
  w.same = lab(Q + 540, 1010, "같은 경향", GREEN, 48);
  // 4320: 이민자
  const R = 4320; panel(R, "이민자의 자녀도");
  w.air = ic("airplane", R + 540, 560, 130);
  w.eu = lab(R + 300, 575, "유럽", "#fff", 46); w.us = lab(R + 780, 575, "미국", "#fff", 46);
  w.kid = ic("woman_office_worker", R + 540, 740, 160); w.kt = lab(R + 540, 840, "같은 나라에서 자라도", "#fff", 40);
  w.kn = lab(R + 540, 930, "부모 고향의 쟁기 전통이 보인다", GOLD, 42);
  // 5400: 땅과 기후
  const T = 5400; panel(T, "정말 쟁기 때문일까?");
  w.soil = ic("seedling", T + 230, 560, 130); w.st = lab(T + 230, 680, "옛 흙·날씨", TEAL, 38);
  w.a1 = lab(T + 380, 575, "→", "#fff", 60);
  w.crop = ic("sheaf_of_rice", T + 540, 560, 130); w.ct = lab(T + 540, 680, "쟁기에 맞는 곡식", TEAL, 38);
  w.a2 = lab(T + 700, 575, "→", "#fff", 60);
  w.pl5 = plough(T + 860, 570, .8); w.pt5 = lab(T + 860, 680, "쟁기 사용", GOLD, 38);
  w.ok = lab(T + 540, 860, "이것으로 따져 봐도 결과가 같았다", GREEN, 42);
  // 앞쪽(흐린) 풀: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 140) S("ellipse", {cx: x, cy: 1760, rx: 110, ry: 120, fill: "#5a6a2a", opacity: .5}, fs);
  /* 상태 */
  const so = (e, v) => e.tagName === "IMG" || e.tagName === "img" ? e.style.opacity = v : e.setAttribute("opacity", v);
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.hookS = (lt, t0) => {const k = Math.sin(lt * 3) * 6; w.ox.style.opacity = P(lt, t0, .3); imgAt(w.ox, 400 + k, 900, 1);
    so(w.pl0, P(lt, t0 + .2, .3)); w.man0.style.opacity = P(lt, t0 + .3, .3); w.wq.style.opacity = P(lt, t0 + .8, .3); so(w.q0, P(lt, t0 + 1.1, .3))};
  w.boS = (lt, tH, tP, tD) => {[w.hT, w.hw, w.hm, w.hoe, w.hN].forEach((e, i) => so(e, P(lt, tH + i * .15, .3)));
    [w.pT, w.pox, w.pm, w.pl, w.pN].forEach((e, i) => so(e, P(lt, tP + i * .15, .3))); so(w.div, P(lt, tD, .3))};
  w.toS = (lt, t0, tA) => w.rows.forEach((r, i) => {const o = P(lt, t0 + i * .25, .3); r.i.style.opacity = o; r.t.setAttribute("opacity", o);
    r.a.setAttribute("opacity", P(lt, tA + i * .25, .25))});
  w.bxS = (lt, t0, tS) => {w.box.forEach((b, i) => {const o = P(lt, t0 + i * .7, .3); b.r.setAttribute("opacity", o); b.t.setAttribute("opacity", o)}); so(w.same, P(lt, tS, .3))};
  w.imS = (lt, t0, tK, tN) => {w.air.style.opacity = P(lt, t0, .3); imgAt(w.air, R + 540 + Math.sin(lt * 1.5) * 30, 560 - Math.abs(Math.sin(lt * 1.5)) * 14, 1);
    so(w.eu, P(lt, t0 + .3, .3)); so(w.us, P(lt, t0 + .5, .3)); w.kid.style.opacity = P(lt, tK, .3); so(w.kt, P(lt, tK + .2, .3)); so(w.kn, P(lt, tN, .3))};
  w.clS = (lt, t0, tO) => {[w.soil, w.st, w.a1, w.crop, w.ct, w.a2, w.pl5, w.pt5].forEach((e, i) => so(e, P(lt, t0 + i * .2, .3))); so(w.ok, P(lt, tO, .3))};
  w.hookS(-99, 99); w.boS(-99, 99, 99, 99); w.toS(-99, 99, 99); w.bxS(-99, 99, 99); w.imS(-99, 99, 99, 99); w.clS(-99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["**쟁기**가 여성의 역할을 정했을까?", "수백 년 전의 농사 도구, 쟁기가, 오늘날 여성의 역할을 정했을까요?", "pop"],
  ["2013년 **QJE** 논문", "이천십삼 년, 경제학 학술지인, 쿼털리 저널 오브 이코노믹스에 실렸습니다."],
  ["저자: 알레시나 · 줄리아노 · 넌", "저자는, 경제학자 알베르토 알레시나, 파올라 줄리아노, 네이선 넌입니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.h = kin(hud, 120, "쟁기 → **여성의 역할**?", 96);
    c.j = kin(hud, 120, "**2013** · QJE", 84);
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

/* 2. 보서럽 */
scene({id: "boserup", lines: [
  ["괭이 농사: **여성도** 밭일을 많이", "옛날 농사는 크게 두 가지였습니다. 사람이 손에 쥔 괭이로 땅을 파는 농사에서는, 여성도 밭일을 많이 했죠.", "whoosh@0.1"],
  ["쟁기는 **상체_힘**이 많이 필요", "그런데 소가 끌고 가는 쟁기는, 팔과 어깨의 힘, 꽉 쥐는 힘이 많이 필요했습니다."],
  ["→ **남자는_밭, 여자는_집**", "그래서 쟁기를 쓰던 곳에서는, 남자는 밖에서 밭일, 여자는 집안일로 나뉘었다는 게, 경제학자 보서럽의 생각이었습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 790, s: lerp(1, 1.04, ease(lt / 8))}},
  update(c, lt, L) {
    const w = c.w; w.hookS(lt, -9); w.pan(whip(lt, 0, 0, 1080, .9)); w.boS(lt, .9, L[1] + .2, L[2] + .6);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 오늘 */
scene({id: "today", lines: [
  ["쟁기를 쓰던 사회의 **후손**은 오늘날?", "연구팀은, 전통적으로 쟁기를 쓰던 사회의 후손들이, 오늘날 어떤지 살펴봤습니다.", "whoosh@0.1"],
  ["여성의 일·회사·정치 참여가 **더_낮았다**", "그러자, 여성이 일하는 비율도, 회사를 가진 비율도, 정치에 참여하는 비율도 더 낮았습니다.", "ding"],
  ["성 역할 인식도 **덜_평등**", "남녀 역할에 대한 생각도, 덜 평등했죠."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.boS(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.toS(lt, .9, L[1] + .3);
    c.o.up(lt, {mood: lt > L[1] + .5 ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 4. 세 겹 비교 */
scene({id: "levels", lines: [
  ["**나라** 사이에서도", "이 경향은, 나라와 나라를 비교해도 나타났고,", "whoosh@0.1"],
  ["한 나라 안 **지역** 사이에서도", "한 나라 안의 지역끼리 비교해도,"],
  ["같은 지역 안 **민족** 사이에서도", "같은 지역에 사는, 서로 다른 민족들끼리 비교해도 나타났습니다.", "pop"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.toS(lt, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9));
    w.box.forEach((b, i) => {const o = P(lt, [.9, L[1] + .1, L[2] + .1][i], .3); b.r.setAttribute("opacity", o); b.t.setAttribute("opacity", o)});
    w.same.setAttribute("opacity", P(lt, L[2] + 1.6, .3));
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 5. 이민자 */
scene({id: "immigrant", lines: [
  ["**이민자의_자녀**를 보면", "더 놀라운 건, 유럽과 미국으로 건너간, 이민자의 자녀들이었습니다.", "whoosh@0.1"],
  ["같은 나라에서 자라도 **부모_고향**의 전통이", "같은 나라에서 자랐는데도, 부모 고향에 쟁기 전통이 있으면, 같은 경향이 보였죠.", "ding"],
  ["생각이 **문화**로 이어진다", "수백 년 전의 생각이, 문화로 이어져 온 겁니다."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.bxS(lt, -9, -9); w.pan(whip(lt, 0, 3240, 4320, .9)); w.imS(lt, .9, L[1] + .2, L[1] + 1.4);
    c.o.up(lt, {mood: lt > L[1] + 1.2 ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 6. 땅과 기후 */
scene({id: "cause", lines: [
  ["정말 **쟁기_때문**일까?", "그럼, 정말 쟁기 때문일까요?", "whoosh@0.1"],
  ["옛 흙과 날씨 → **쟁기에_맞는_곡식**", "연구팀은, 옛날의 흙과 날씨가, 쟁기로 키우기 좋은 곡식에 맞았는지를 이용했습니다."],
  ["따져 봐도 **결과가_같았다**", "이렇게 따져 봐도, 결과는 같았습니다.", "ding"]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.imS(lt, -9, -9, -9); w.pan(whip(lt, 0, 4320, 5400, .9)); w.clS(lt, L[1] + .1, L[2] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "happy" : "skeptical", look: [.7, -.6]});
  }
});

/* 7. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["오래된 농사법이 **오늘의_생각**까지", "수백 년 전의 농사 방식이, 오늘날의 생각까지 바꿀 수 있다는 걸 보여 준 논문입니다.", "ding"],
  ["〈성 역할의 기원: **여성과_쟁기**〉", "논문 제목은, 성 역할의 기원, 여성과 쟁기입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: gWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.k = kin(hud, 200, "쟁기 → **문화**", 100);
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(1080); w.boS(lt, -9, -9, -9);
    c.dim.style.opacity = P(lt, 0, .5); kinUp(c.k, lt, .3, L[1] - .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[2] ? .5 + .5 * Math.sin((lt - L[2]) * 6) : 0, look: [.5, -.6]});
  }
});
