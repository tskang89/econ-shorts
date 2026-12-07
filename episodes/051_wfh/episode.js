/* 오늘의 경제 051 — 재택근무 실험 (v3: 부엉이 진행자·한 공간 카메라 이동·콜센터·생일 제비뽑기·성과 막대)
   논문: Bloom, N., Liang, J., Roberts, J. & Ying, Z. J. (2015) "Does Working from Home Work? Evidence from a Chinese Experiment",
         Quarterly Journal of Economics 130(1): 165–218. doi:10.1093/qje/qju032
   확인(2026-12-08, 원문 PDF는 이 세션에서 막힘 — QJE·NBER WP 18871 초록, NBER Digest(2013.9), J-PAL 요약, 스탠퍼드 GSB 기사로 확인):
   - 씨트립(Ctrip) 상하이 콜센터, 재택을 원한 직원 중 조건(근속 6개월·광대역·집에 독립된 방)을 갖춘 249명(NBER Digest)
   - 생일이 짝수 날이면 집, 홀수 날이면 사무실; 9개월(초록·Digest)
   - 재택 성과 13% 향상: 약 9%는 교대당 더 많이 일한 시간(쉬는 시간·병가 감소), 약 4%는 분당 통화 증가(더 조용하고 편한 환경)(초록)
   - 퇴사율 50% 감소; 성과를 같게 놓고 본 승진율은 낮아짐(초록)
   - 실험 뒤 전사 도입·다시 고르게 함 → 약 절반이 선택을 바꿈(초록 'over half switched', Digest '거의 절반이 사무실로')
   - 외로움을 돌아온 큰 이유로 꼽음(저자 설명)
   막대·사람 수·문 그림은 개념 그림. */
Object.assign(EP, {no: 51, style: "v2", title: "재택근무 실험", hook: "집에서 일하면 일을 덜 할까?",
  bgm: {seed: 151, bpm: 104, mood: "bright"},
  paper: {journal: "Quarterly Journal of Economics", year: 2015, authors: "Nicholas Bloom, James Liang, John Roberts & Zhichun Jenny Ying",
          title: "Does Working from Home Work? Evidence from a Chinese Experiment", ko: "재택근무는 효과가 있을까? 중국의 실험",
          cite: "130(1): 165–218", url: "https://doi.org/10.1093/qje/qju032"},
  yt: {title: "집에서 일하면 일을 덜 할까? 생일로 나눈 재택근무 실험 #경제 #shorts",
       desc: "연구진은 중국 여행사 씨트립(Ctrip)의 상하이 콜센터에서 실험을 했다. 재택근무를 원한 직원 가운데 조건을 갖춘 249명이 참여했다. 생일이 짝수 날인 사람은 집에서, 홀수 날인 사람은 사무실에서 9개월 동안 일했다. 생일은 우연히 정해지니 두 무리는 처음에 서로 비슷하다. 결과, 집에서 일한 직원의 성과가 13% 높아졌다. 그중 약 9%는 쉬는 시간과 병가가 줄어 더 오래 일한 덕분이고, 약 4%는 같은 시간에 전화를 더 많이 받은 덕분이었다. 연구진은 이것을 집이 더 조용하고 편한 덕분으로 봤다. 회사를 그만두는 비율도 절반으로 줄었다. 하지만 성과가 같아도 승진은 덜 됐다. 실험이 끝난 뒤 다시 고르게 하자 약 절반이 선택을 바꿨고, 연구진은 집에서 일하며 느낀 외로움을 사무실로 돌아온 큰 이유로 꼽았다. (막대와 사람 그림은 개념 그림이다.)",
       tags: ["경제", "노동경제학", "재택근무", "생산성", "실험경제학", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d";
const WW = 4320;                       // 0 콜센터 | 1080 생일 제비뽑기 | 2160 성과 | 3240 퇴사·승진·다시 고르기
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function officeWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c, op]) => S("stop", {offset: of, "stop-color": c, "stop-opacity": op == null ? 1 : op}, l))};
  lg("wall", [[0, "#2a3550"], [1, "#3c4a6a"]]); lg("floor", [[0, "#4a4f5e"], [.2, "#2c303a"], [1, "#11141a"]]); lg("desk", [[0, "#d8dee8"], [1, "#8a96a8"]]);
  lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 60; x < WW; x += 360) {S("rect", {x, y: 140, width: 240, height: 180, rx: 10, fill: "#9fc4e8", opacity: .25}, g);
    S("line", {x1: x + 120, y1: 140, x2: x + 120, y2: 320, stroke: "#2a3550", "stroke-width": 6}, g)}
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  // 0: 콜센터 — 책상 줄 + 헤드셋 직원
  w.plane = img(w.layer, "airplane", 860, 300, 110);
  ST(g, 540, 440, "여행사 콜센터", {"font-size": 46, "font-weight": 900, fill: "#fff", ...halo});
  w.desks = [0, 1, 2, 3].map(i => {const x = 160 + i * 253;
    S("rect", {x: x - 105, y: 960, width: 210, height: 110, rx: 10, fill: U("desk")}, g);
    const pc = img(w.layer, "desktop_computer", x + 50, 965, 90);
    const im = img(w.layer, ["woman", "man", "person", "woman"][i], x - 30, 1000, 190);
    const hp = img(w.layer, "headphone", x - 30, 860, 60);
    const ph = img(w.layer, "telephone_receiver", x + 40, 820, 60); ph.style.opacity = 0;
    return {x, im, hp, ph}});
  // 1080: 생일 제비뽑기
  const X = 1080;
  w.cal = img(w.layer, "spiral_calendar", X + 540, 470, 170);
  w.calT = ST(g, X + 540, 530, "", {"font-size": 64, "font-weight": 900, fill: "#10182a"});
  w.homeB = img(w.layer, "house_with_garden", X + 250, 760, 200); w.offB = img(w.layer, "door", X + 830, 760, 180);
  w.homeL = ST(g, X + 250, 820, "짝수 생일 → 집", {"font-size": 40, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.offL = ST(g, X + 830, 820, "홀수 생일 → 사무실", {"font-size": 40, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  w.ppl = Array.from({length: 10}, (_, k) => ({im: img(w.layer, ["woman", "man", "person"][k % 3], 0, 0, 110), even: k % 2 === 0, k}));
  w.n249 = ST(g, X + 540, 290, "참여 249명", {"font-size": 52, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.same = ST(g, X + 540, 1150, "생일은 우연 → 두 무리는 비슷", {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.months = ST(g, X + 540, 640, "9개월", {"font-size": 56, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  // 2160: 성과 막대
  const Z = 2160;
  w.pb = [["사무실", 380, GOLD], ["집", 380, TEAL]].map(([t, h, c], i) => {const x = Z + 230 + i * 570;
    const bar = S("rect", {x: x - 110, y: 0, width: 220, height: 0, rx: 16, fill: c}, g);
    const lab = ST(g, x, 1020, t, {"font-size": 44, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    return {x, h, bar, lab}});
  w.seg9 = S("rect", {x: Z + 800 - 110, y: 0, width: 220, height: 0, fill: BLUE}, g);
  w.seg4 = S("rect", {x: Z + 800 - 110, y: 0, width: 220, height: 0, fill: "#b48cff"}, g);
  w.pT = ST(g, Z + 540, 330, "성과 (개념 그림)", {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.p13 = ST(g, Z + 800, 450, "", {"font-size": 72, "font-weight": 900, fill: TEAL, ...halo});
  w.l9 = ST(g, Z + 670, 575, "약 9%: 더 오래 일함", {"font-size": 34, "text-anchor": "end", "font-weight": 900, fill: BLUE, opacity: 0, ...halo});
  w.l4 = ST(g, Z + 670, 520, "약 4%: 전화 더 받음", {"font-size": 34, "text-anchor": "end", "font-weight": 900, fill: "#c9a8ff", opacity: 0, ...halo});
  w.ic9 = [img(w.layer, "coffee", Z + 470, 700, 80), img(w.layer, "face_with_thermometer", Z + 570, 700, 80)];
  w.x9 = ST(g, Z + 640, 690, "", {"font-size": 70, "font-weight": 900, fill: RED, ...halo});
  w.quiet = img(w.layer, "couch_and_lamp", Z + 515, 900, 140); w.quiet.style.opacity = 0;
  w.quietT = ST(g, Z + 515, 940, "조용하고 편한 집", {"font-size": 32, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  // 3240: 퇴사 · 승진 · 다시 고르기
  const Y = 3240;
  w.cards = [[330, "퇴사율"], [750, "승진"]].map(([dx, t]) => {const grp = S("g", {opacity: 0}, g);
    S("rect", {x: Y + dx - 190, y: 300, width: 380, height: 470, rx: 24, fill: U("panel"), opacity: .85}, grp);
    ST(grp, Y + dx, 365, t, {"font-size": 44, "font-weight": 900, fill: "#fff"});
    const res = ST(grp, Y + dx, 740, "", {"font-size": 42, "font-weight": 900, fill: TEAL});
    return {x: Y + dx, grp, res}});
  w.doors = [0, 1].map(k => img(w.layer, "door", Y + 270 + k * 120, 640, 120));
  w.stair = img(w.layer, "chart_decreasing", Y + 750, 620, 170); w.stair.style.opacity = 0;
  w.sw = Array.from({length: 6}, (_, k) => ({im: img(w.layer, ["woman", "man", "person"][k % 3], 0, 0, 100), sw: k % 2 === 0}));
  w.swT = ST(g, Y + 540, 880, "다시 고르게 하자 약 절반이 바꿈", {"font-size": 40, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  w.lonely = img(w.layer, "pensive_face", Y + 290, 1185, 80); w.lonely.style.opacity = 0;
  w.lonT = ST(g, Y + 620, 1160, "이유: 집에서 느낀 외로움(저자)", {"font-size": 36, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.swH = img(w.layer, "house_with_garden", Y + 240, 1040, 110); w.swO = img(w.layer, "door", Y + 840, 1040, 110);
  [w.swH, w.swO].forEach(e => e.style.opacity = 0);
  // 앞쪽(흐린) 화분·의자: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 900) {S("rect", {x: x + 20, y: 1700, width: 120, height: 220, rx: 14, fill: "#3a2a20"}, fs);
    S("ellipse", {cx: x + 80, cy: 1640, rx: 110, ry: 120, fill: "#2a5a2a"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.anim = lt => {w.desks.forEach((dk, i) => {const b = 4 * Math.abs(Math.sin(lt * 3 + i)); imgAt(dk.im, dk.x - 30, 1000 - b, 1, 0); imgAt(dk.hp, dk.x - 30, 860 - b, 1, 0);
      const ring = Math.sin(lt * 2 + i * 1.7) > .6; dk.ph.style.opacity = ring ? 1 : 0; imgAt(dk.ph, dk.x + 40, 820, 1, ring ? 12 * Math.sin(lt * 30) : 0)});
    imgAt(w.plane, 860 + 30 * Math.sin(lt), 300 - 10 * Math.sin(lt * 1.3), 1, -8)};
  w.lottery = (lt, tN, tC, tS, tSame, tM) => {w.n249.setAttribute("opacity", P(lt, tN, .3));
    const day = lt > tC ? 1 + Math.floor((lt - tC) * 3) % 31 : 0; w.calT.textContent = day ? String(day) : "";
    w.cal.style.opacity = P(lt, tC - .3, .3);
    w.homeL.setAttribute("opacity", P(lt, tS, .3)); w.offL.setAttribute("opacity", P(lt, tS + .3, .3));
    w.ppl.forEach(p => {const u = ease((lt - tS - .6 - p.k * .12) / .8), x0 = 1080 + 140 + p.k * 88, y0 = 1080;
      const xs = p.even ? 1080 + 120 + (p.k / 2) * 65 : 1080 + 700 + ((p.k - 1) / 2) * 65;
      p.im.style.opacity = P(lt, tN, .3); imgAt(p.im, lerp(x0, xs, u), lerp(y0, 1000, u) - 50 * Math.sin(u * Math.PI) - 3 * Math.abs(Math.sin(lt * 4 + p.k)), 1, 0)});
    w.same.setAttribute("opacity", P(lt, tSame, .3)); w.months.setAttribute("opacity", P(lt, tM, .3))};
  w.perf = (lt, t0, t9, t4, tQ) => {w.pT.setAttribute("opacity", P(lt, t0, .3));
    w.pb.forEach((b, i) => {const h = b.h * ease((lt - t0 - i * .2) / .8); b.bar.setAttribute("y", 980 - h); b.bar.setAttribute("height", h); b.lab.setAttribute("opacity", P(lt, t0, .3))});
    const base = 980 - 380, h9 = 380 * .09 * ease((lt - t0 - 1) / .7) * 2.2, h4 = 380 * .04 * ease((lt - t0 - 1.4) / .7) * 2.2;
    w.seg9.setAttribute("y", base - h9); w.seg9.setAttribute("height", h9); w.seg4.setAttribute("y", base - h9 - h4); w.seg4.setAttribute("height", h4);
    w.p13.textContent = lt > t0 + 1 ? "+" + Math.round(lerp(0, 13, ease((lt - t0 - 1) / 1))) + "%" : "";
    w.l9.setAttribute("opacity", P(lt, t9, .3)); w.l4.setAttribute("opacity", P(lt, t4, .3));
    w.ic9.forEach((e, k) => {e.style.opacity = P(lt, t9 + .3 + k * .2, .3); imgAt(e, 2160 + 470 + k * 100, 700, 1, 0)});
    w.x9.textContent = lt > t9 + .9 ? "↓" : "";
    w.quiet.style.opacity = P(lt, tQ, .3); w.quietT.setAttribute("opacity", P(lt, tQ + .2, .3))};
  w.after = (lt, tA, tP, tS, tL) => {w.cards.forEach((c, i) => {c.grp.setAttribute("opacity", P(lt, i ? tP : tA, .3)); c.res.textContent = i ? "성과 같아도 ↓" : "절반으로 ↓"});
    w.doors.forEach((dr, k) => {const on = P(lt, tA, .3) * (k ? 1 - P(lt, tA + .8, .4) : 1); dr.style.opacity = on});
    w.stair.style.opacity = P(lt, tP + .2, .3);
    w.swT.setAttribute("opacity", P(lt, tS, .3)); [w.swH, w.swO].forEach(e => e.style.opacity = P(lt, tS, .3));
    w.sw.forEach((p, k) => {const home0 = k < 3, x0 = home0 ? 3240 + 370 + k * 70 : 3240 + 570 + (k - 3) * 70, u = p.sw ? ease((lt - tS - .5 - k * .1) / .9) : 0;
      const x1 = home0 ? 3240 + 650 + k * 50 : 3240 + 330 + (k - 3) * 50;
      p.im.style.opacity = P(lt, tS, .3); imgAt(p.im, lerp(x0, x1, u), 1040 - 40 * Math.sin(u * Math.PI) - 3 * Math.abs(Math.sin(lt * 4 + k)), 1, 0)});
    w.lonely.style.opacity = P(lt, tL, .3); w.lonT.setAttribute("opacity", P(lt, tL + .2, .3))};
  w.lottery(-99, 99, 99, 99, 99, 99); w.perf(-99, 99, 99, 99, 99); w.after(-99, 99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["집에서 일하면 **일을 덜 할까?**", "집에서 일하면, 정말 일을 덜 할까요?", "pop"],
  ["2015년 **QJE**에 실린 논문", "이천십오 년에 나온 논문입니다."],
  ["저자: 블룸·량·로버츠·잉", "이 논문은, 블룸, 량, 로버츠, 잉, 네 사람이 썼습니다."]],
  build(el, hud) {
    const c = {w: officeWorld(el)};
    c.h = kin(hud, 120, "재택근무 = **일을 덜 한다**?", 88);
    c.j = kin(hud, 120, "**2015** · QJE", 96);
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

/* 2. 실험 설계 */
scene({id: "setup", lines: [
  ["중국 여행사 **씨트립**(Ctrip)의 상하이 콜센터", "연구진은, 중국 여행사 씨트립의, 상하이 콜센터에서 실험을 했습니다.", "whoosh@0.1"],
  ["재택을 원한 직원 중 조건을 갖춘 **249명**", "재택근무를 원한 직원 가운데, 조건을 갖춘 이백사십구 명이 참여했습니다."],
  ["생일이 **짝수 날**이면 집, **홀수 날**이면 사무실", "생일이 짝수 날인 사람은 집에서, 홀수 날인 사람은 사무실에서 일하게 했습니다.", "pop"],
  ["생일은 **우연**이라 두 무리는 처음에 비슷", "생일은 우연히 정해지니, 두 무리는 처음에 서로 비슷합니다."],
  ["이렇게 **아홉 달** 동안 비교", "이렇게 아홉 달 동안, 두 무리를 비교했습니다."]],
  build(el, hud) {
    const c = {w: officeWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(lt < L[1] ? 0 : whip(lt, L[1], 0, 1080, .9)); w.lottery(lt, L[1] + .5, L[2] + .1, L[2] + .6, L[3] + .2, L[4] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 3. 성과 */
scene({id: "perf", lines: [
  ["재택 직원의 성과 **13%↑**", "결과, 집에서 일한 직원의 성과가, 십삼 퍼센트 높아졌습니다.", "coin"],
  ["약 9%: **더 오래** 일함 — 쉬는 시간·병가↓", "그중 약 구 퍼센트는, 쉬는 시간과 병가가 줄어서, 더 오래 일한 덕분이었습니다."],
  ["약 4%: 같은 시간에 **전화를 더** 받음", "나머지 약 사 퍼센트는, 같은 시간에 전화를 더 많이 받은 덕분입니다."],
  ["연구진: 집이 **조용하고 편한** 덕분", "연구진은 이것을, 집이 더 조용하고 편한 덕분으로 봤습니다."]],
  build(el, hud) {
    const c = {w: officeWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.lottery(99, 0, 0, 0, 0, 0); w.pan(whip(lt, 0, 1080, 2160, .9)); w.perf(lt, .6, L[1] + .2, L[2] + .2, L[3] + .2);
    c.o.up(lt, {mood: lt > 1.6 && lt < L[1] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 4. 그 밖의 결과 */
scene({id: "after", lines: [
  ["회사를 그만두는 비율 **절반**으로", "회사를 그만두는 비율도, 절반으로 줄었습니다.", "whoosh@0.1"],
  ["하지만 성과가 같아도 **승진은 덜** 됐다", "하지만 성과가 같아도, 승진은 덜 됐습니다."],
  ["실험 뒤 다시 고르게 하자 **약 절반**이 바꿨다", "실험이 끝난 뒤, 다시 고르게 하자, 약 절반이 선택을 바꿨습니다.", "pop"],
  ["연구진: 큰 이유는 집에서 느낀 **외로움**", "연구진은, 집에서 느낀 외로움을, 사무실로 돌아온 큰 이유라고 설명했습니다.", "ding"]],
  build(el, hud) {
    const c = {w: officeWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.perf(99, 0, 0, 0, 0); w.pan(whip(lt, 0, 2160, 3240, .9)); w.after(lt, .7, L[1] + .2, L[2] + .2, L[3] + .2);
    c.o.up(lt, {mood: lt > L[3] ? "skeptical" : (lt > L[1] ? "normal" : "happy"), look: [.7, -.6]});
  }
});

/* 5. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문: 〈**재택근무는 효과가 있을까?_중국의 실험**〉", "논문 제목은, 재택근무는 효과가 있을까, 중국의 실험입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: officeWorld(el)};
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
