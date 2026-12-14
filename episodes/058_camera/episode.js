/* 오늘의 경제 058 — 카메라 한 대와 교사 결근 (v3: 부엉이 진행자·한 공간 카메라 이동·학교·불시 방문·날짜 찍힌 사진 두 장·급여 동전·출석 막대·점수)
   논문: Duflo, E., Hanna, R. & Ryan, S. P. (2012) "Incentives Work: Getting Teachers to Come to School",
         American Economic Review 102(4): 1241–1278.
   확인(2026-12-15, 원문 PDF는 막힘 — EconPapers·Harvard Kennedy School 초록, J-PAL 평가 요약, NBER w11880 초록):
   - 인도 라자스탄 우다이푸르 시골, 비정부기구 세바 만디르의 학교(J-PAL)
   - 교사에게 날짜·시각이 찍히고 고칠 수 없는 카메라 → 수업 시작과 끝에 아이들과 사진(J-PAL)
   - 두 사진 사이 간격이 충분해야 출석 인정(정확한 시간은 확인 못 해 쓰지 않음)
   - 급여: 원래 월 1,000루피(21일 수업); 카메라 학교는 기본 500루피 보장 + 출석일에 따라 늘어남(J-PAL; 하루당 금액은 확인 못 해 쓰지 않음)
   - 결근이 비교 학교보다 21%p 줄고(AER 초록), 출석률 58% → 79%(J-PAL), 시험 점수 0.17 표준편차 상승(AER 초록)
   - 학교에 있을 때 가르치는 정도는 비교 학교와 같음(J-PAL)
   막대 길이는 숫자 그대로, 아이·교사 그림은 개념 그림. */
Object.assign(EP, {no: 58, style: "v2", title: "카메라 한 대와 교사 결근", hook: "카메라 한 대가 교사 결근을 줄였다?",
  bgm: {seed: 158, bpm: 98, mood: "bright"},
  paper: {journal: "American Economic Review", year: 2012, authors: "Esther Duflo, Rema Hanna, Stephen P. Ryan",
          title: "Incentives Work: Getting Teachers to Come to School",
          ko: "인센티브는 통한다: 교사를 학교에 오게 하기", cite: "102(4): 1241–1278", url: "https://econpapers.repec.org/RePEc:aea:aecrev:v:102:y:2012:i:4:p:1241-78"},
  yt: {title: "카메라 한 대가 교사 결근을 줄였다? 인도 학교 실험 #경제 #shorts",
       desc: "인도 라자스탄주 우다이푸르의 시골 학교들. 불시에 찾아가 보면 선생님이 없는 날이 많았다. 비정부기구 세바 만디르와 듀플로·한나·라이언은 한 가지를 시도했다. 선생님에게 날짜와 시각이 찍히고 고칠 수 없는 카메라를 주고, 수업 시작과 끝에 아이들과 함께 사진을 찍게 한 것. 두 사진 사이 시간이 충분하면 그날은 출석으로 인정했다. 원래 급여는 한 달 1,000루피였는데, 카메라 학교에서는 기본 500루피를 보장하고 출석한 날이 많을수록 더 받게 했다. 결과는 분명했다. 비교 학교의 출석률은 58%였지만 카메라 학교는 79%로, 결근이 21%p 줄었다. 학교에 나왔을 때 가르치는 정도는 비교 학교와 같았고, 아이들의 시험 점수는 0.17 표준편차 올랐다. (아이·교사 그림은 개념 그림이다.)",
       tags: ["경제", "개발경제학", "교육", "인센티브", "실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d", GREEN = "#5fd38a";
const WW = 5400;                       // 0 학교 | 1080 사진 두 장 | 2160 급여 | 3240 출석률 | 4320 점수
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function camWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c]) => S("stop", {offset: of, "stop-color": c}, l))};
  lg("sky", [[0, "#6a3e34"], [.45, "#c88a58"], [1, "#f0c88a"]]); lg("ground", [[0, "#b8865a"], [.25, "#7a5434"], [1, "#2a1a0e"]]); lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  for (let x = 0; x < WW; x += 540) S("path", {d: `M${x} 1060 Q${x + 140} 900 ${x + 300} 1060 Z`, fill: "#c89060", opacity: .5}, g);
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("ground")}, g);
  const panel = (Z, t) => {S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .86}, g);
    return ST(g, Z + 540, 370, t, {"font-size": 40, "font-weight": 900, fill: "#fff"})};
  // 0: 학교 — 아이들은 있는데 선생님 자리는 빔
  S("rect", {x: 160, y: 470, width: 760, height: 560, fill: "#f0e0c0", stroke: "#8a6040", "stroke-width": 8}, g);
  S("path", {d: "M120 480 L540 300 L960 480 Z", fill: "#b04a30"}, g);
  ST(g, 540, 430, "시골 학교", {"font-size": 40, "font-weight": 900, fill: "#fff", ...halo});
  S("rect", {x: 250, y: 540, width: 220, height: 150, rx: 8, fill: "#2a4a3a"}, g);
  w.desk = S("rect", {x: 560, y: 780, width: 260, height: 40, rx: 8, fill: "#8a6040"}, g);
  w.tch = img(w.layer, "teacher", 690, 780, 200); w.tch.style.opacity = 0;
  w.kids = [[280, "boy"], [400, "girl"], [520, "child"], [640, "girl"], [760, "boy"]].map(([x, nm]) => {const im = img(w.layer, nm, x, 1010, 130); im.style.opacity = 0; return {im, x}});
  w.absent = ST(g, 690, 740, "", {"font-size": 44, "font-weight": 900, fill: RED, ...halo});
  w.visit = img(w.layer, "clipboard", 900, 980, 110); w.visit.style.opacity = 0;
  w.visT = ST(g, 540, 240, "", {"font-size": 40, "font-weight": 900, fill: "#fff", ...halo});
  // 1080: 사진 두 장
  const X = 1080; panel(X, "고칠 수 없는 날짜·시각이 찍히는 카메라");
  w.cam = img(w.layer, "camera_with_flash", X + 540, 560, 160); w.cam.style.opacity = 0;
  w.ph = [[X + 300, "08:00", "시작"], [X + 780, "13:00", "끝"]].map(([x, tm, t]) => {const gg = S("g", {opacity: 0}, g);
    S("rect", {x: x - 160, y: 620, width: 320, height: 260, rx: 10, fill: "#fff"}, gg); S("rect", {x: x - 140, y: 640, width: 280, height: 180, fill: "#9cc4e4"}, gg);
    ST(gg, x + 90, 860, tm, {"font-size": 30, "font-weight": 900, fill: CORAL});
    const lab = ST(g, x, 940, "수업 " + t, {"font-size": 38, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
    const p1 = img(w.layer, "teacher", x - 60, 815, 120), p2 = img(w.layer, "child", x + 40, 815, 90), p3 = img(w.layer, "girl", x + 105, 815, 80);
    [p1, p2, p3].forEach(p => p.style.opacity = 0); return {gg, lab, ps: [p1, p2, p3]}});
  w.gap = ST(g, X + 540, 1020, "", {"font-size": 36, "font-weight": 900, fill: TEAL, ...halo});
  w.gapL = S("path", {d: `M${X + 470} 750 L${X + 610} 750`, stroke: TEAL, "stroke-width": 8, "marker-end": "", opacity: 0}, g);
  // 2160: 급여
  const Z = 2160; panel(Z, "급여 바꾸기 (한 달)");
  w.pay = [[Z + 300, "원래", "1,000루피", "#8fa0b8"], [Z + 780, "카메라 학교", "기본 500루피", GOLD]].map(([x, t, v, c]) => {
    const a = ST(g, x, 470, t, {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    const b = ST(g, x, 540, v, {"font-size": 42, "font-weight": 900, fill: c, opacity: 0, ...halo}); return {a, b}});
  w.stack = Array.from({length: 8}, (_, k) => {const im = img(w.layer, "coin", Z + 780 + (k % 2 ? 30 : -30), 900 - Math.floor(k / 2) * 30 - (k >= 4 ? 70 : 0), 80); im.style.opacity = 0; return im});
  w.base = Array.from({length: 4}, (_, k) => {const im = img(w.layer, "coin", Z + 300 + (k % 2 ? 30 : -30), 900 - Math.floor(k / 2) * 30, 80); im.style.opacity = 0; return im});
  w.plus = ST(g, Z + 780, 615, "+ 출석한 날만큼 더", {"font-size": 36, "font-weight": 900, fill: GREEN, opacity: 0, ...halo});
  w.oldT = ST(g, Z + 300, 615, "(21일 수업 기준)", {"font-size": 30, "font-weight": 800, fill: "#cfd8e6", opacity: 0, ...halo});
  // 3240: 출석률
  const Y = 3240; panel(Y, "선생님 출석률");
  w.att = [["비교 학교", 58, "#8fa0b8"], ["카메라 학교", 79, GOLD]].map(([t, v, c], i) => {const x = Y + 320 + i * 440;
    const bar = S("rect", {x: x - 120, y: 0, width: 240, height: 0, rx: 16, fill: c}, g);
    const lab = ST(g, x, 1020, t, {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    const val = ST(g, x, 0, "", {"font-size": 52, "font-weight": 900, fill: c, ...halo}); return {x, v, bar, lab, val}});
  w.dd = ST(g, Y + 540, 450, "", {"font-size": 40, "font-weight": 900, fill: GREEN, ...halo});
  // 4320: 점수와 수업
  const Q = 4320; panel(Q, "아이들에게는?");
  w.teach = ST(g, Q + 540, 480, "", {"font-size": 36, "font-weight": 900, fill: "#fff", ...halo});
  w.memo = img(w.layer, "memo", Q + 300, 820, 200); w.memo.style.opacity = 0;
  w.up = img(w.layer, "chart_increasing", Q + 720, 800, 180); w.up.style.opacity = 0;
  w.sc = ST(g, Q + 720, 900, "", {"font-size": 46, "font-weight": 900, fill: GOLD, ...halo});
  w.scL = ST(g, Q + 540, 1000, "", {"font-size": 34, "font-weight": 900, fill: "#cfd8e6", ...halo});
  // 앞쪽(흐린) 나무: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 840) {S("rect", {x: x + 100, y: 1560, width: 34, height: 360, fill: "#5a3a20"}, fs);
    S("ellipse", {cx: x + 117, cy: 1520, rx: 150, ry: 100, fill: "#4a7a3a"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.school = (lt, t0, tA, tV) => {w.kids.forEach((k, i) => {k.im.style.opacity = P(lt, t0 + i * .1, .3); imgAt(k.im, k.x, 1010 - 6 * Math.abs(Math.sin(lt * 3 + i)), 1, 0)});
    w.absent.textContent = lt > tA ? "선생님이 없다?" : ""; w.visit.style.opacity = P(lt, tV, .3);
    w.visT.textContent = lt > tV ? "불시 방문: 열 번 중 네 번꼴 결근" : ""};
  w.photos = (lt, t0, t1, t2, tG) => {w.cam.style.opacity = P(lt, t0, .3); imgAt(w.cam, 1080 + 540, 560, 1, lt > t1 && lt < t1 + .2 ? 4 : 0);
    w.ph.forEach((p, i) => {const o = P(lt, i ? t2 : t1, .3); p.gg.setAttribute("opacity", o); p.lab.setAttribute("opacity", o); p.ps.forEach(q => q.style.opacity = o)});
    w.gap.textContent = lt > tG ? "두 사진 사이가 충분히 길어야 → 출석 인정" : ""};
  w.salary = (lt, t0, t1, t2) => {w.pay[0].a.setAttribute("opacity", P(lt, t0, .3)); w.pay[0].b.setAttribute("opacity", P(lt, t0, .3)); w.oldT.setAttribute("opacity", P(lt, t0 + .3, .3));
    w.base.forEach((c, k) => c.style.opacity = P(lt, t0 + k * .1, .2));
    w.pay[1].a.setAttribute("opacity", P(lt, t1, .3)); w.pay[1].b.setAttribute("opacity", P(lt, t1, .3));
    w.stack.forEach((c, k) => c.style.opacity = k < 4 ? P(lt, t1 + k * .1, .2) : P(lt, t2 + (k - 4) * .2, .2)); w.plus.setAttribute("opacity", P(lt, t2, .3))};
  w.attend = (lt, t0, tD) => {w.att.forEach((a, i) => {const u = ease((lt - t0 - i * .6) / .9), h = 5.2 * a.v * u;
      a.bar.setAttribute("y", 980 - h); a.bar.setAttribute("height", h); a.lab.setAttribute("opacity", P(lt, t0 + i * .6, .3));
      a.val.setAttribute("y", 960 - h); a.val.textContent = lt > t0 + i * .6 ? Math.round(a.v * u) + "%" : ""});
    w.dd.textContent = lt > tD ? "결근 21%p 감소" : ""};
  w.score = (lt, t0, t1) => {w.teach.textContent = lt > t0 ? "학교에 있을 때 가르치는 정도는 비교 학교와 같았다" : "";
    w.memo.style.opacity = P(lt, t1, .3); w.up.style.opacity = P(lt, t1 + .3, .3);
    w.sc.textContent = lt > t1 + .5 ? "+" + lerp(0, .17, ease((lt - t1 - .5) / .8)).toFixed(2) : ""; w.scL.textContent = lt > t1 + .5 ? "시험 점수 (표준편차)" : ""};
  w.school(-99, 99, 99, 99); w.photos(-99, 99, 99, 99, 99); w.salary(-99, 99, 99, 99); w.attend(-99, 99, 99); w.score(-99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["카메라 한 대가 **교사 결근**을 줄였다?", "카메라 한 대가, 선생님의 결근을 줄였다면, 믿어지시나요?", "pop"],
  ["2012년 **AER**에 실린 논문", "이천십이 년에 나온 논문입니다."],
  ["저자: 듀플로·한나·라이언_교수", "이 논문은, 듀플로 교수, 한나 교수, 라이언 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: camWorld(el)};
    c.h = kin(hud, 120, "카메라 → **출석**?", 96);
    c.j = kin(hud, 120, "**2012** · AER", 96);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.school(lt, .3, 99, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 문제 */
scene({id: "problem", lines: [
  ["인도 **라자스탄**의 시골 학교들", "인도 라자스탄주, 우다이푸르의 시골 학교들.", "whoosh@0.1"],
  ["아이들은 왔는데 **선생님**이 없는 날이 많다", "아이들은 왔는데, 선생님이 없는 날이 많았습니다."],
  ["불시에 가 보면: **열_번 중 네_번꼴** 결근", "불시에 찾아가 보면, 열 번 중 네 번꼴로, 선생님이 없었죠."]],
  build(el, hud) {
    const c = {w: camWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.school(lt, -9, L[1] + .2, L[2] + .1);
    c.o.up(lt, {mood: lt > L[1] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 카메라 */
scene({id: "camera", lines: [
  ["해결책: **날짜·시각**이 찍히는 카메라", "그래서 연구진과 현지 단체 세바 만디르는, 선생님에게, 날짜와 시각이 찍히는 카메라를 줬습니다.", "whoosh@0.1"],
  ["찍힌 시각은 **고칠 수 없다**", "찍힌 시각은, 고칠 수 없게 돼 있었죠."],
  ["수업 **시작**에 아이들과 한 장", "선생님은 수업을 시작할 때, 아이들과 함께 사진을 한 장 찍고,", "pop"],
  ["수업 **끝**에 또 한 장", "수업이 끝날 때, 또 한 장을 찍습니다.", "pop"],
  ["두 사진 사이가 **충분히 길면** → 출석", "두 사진 사이 시간이 충분히 길면, 그날은 출석으로 인정했습니다."]],
  build(el, hud) {
    const c = {w: camWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.school(lt, -9, 99, 99); w.pan(whip(lt, 0, 0, 1080, .9)); w.photos(lt, .8, L[2] + .3, L[3] + .3, L[4] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 급여 */
scene({id: "pay", lines: [
  ["원래 급여: 한 달 **1,000루피**", "원래 선생님 급여는, 한 달에 천 루피였는데요,", "whoosh@0.1"],
  ["카메라 학교: **기본 500루피** 보장", "카메라 학교에서는, 기본으로 오백 루피를 보장하고,", "coin"],
  ["**출석한 날**이 많을수록 더 받는다", "출석한 날이 많을수록, 더 받게 했습니다.", "coin"]],
  build(el, hud) {
    const c = {w: camWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.photos(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.salary(lt, .8, L[1] + .2, L[2] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 5. 결과 */
scene({id: "result", lines: [
  ["비교 학교 선생님 출석률 **58%**", "결과는 분명했습니다. 비교 학교 선생님의 출석률은, 오십팔 퍼센트.", "whoosh@0.1"],
  ["카메라 학교는 **79%**", "카메라 학교는, 칠십구 퍼센트였죠.", "ding"],
  ["결근이 **21%p** 줄었다", "결근이, 이십일 퍼센트포인트 줄어든 겁니다."],
  ["학교에 있을 때 **가르치는 정도**는 그대로", "그리고 학교에 있을 때, 가르치는 정도는, 비교 학교와 같았습니다."],
  ["아이들 시험 점수 **0.17 표준편차↑**", "아이들의 시험 점수는, 영 점 일칠 표준편차 올랐습니다.", "coin"]],
  build(el, hud) {
    const c = {w: camWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.salary(lt, -9, -9, -9); const x = lt < L[3] ? whip(lt, 0, 2160, 3240, .9) : whip(lt, L[3], 3240, 4320, .9);
    w.pan(x); w.attend(lt, .9, L[2] + .1); w.score(lt, L[3] + .7, L[4] + .1);
    c.o.up(lt, {mood: lt > L[1] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**인센티브는_통한다**: 교사를_학교에 오게_하기〉", "논문 제목은, 인센티브는 통한다, 교사를 학교에 오게 하기입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: camWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.pan(0); w.school(lt, -9, 99, 99);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
