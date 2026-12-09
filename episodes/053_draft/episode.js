/* 오늘의 경제 053 — 추첨 번호와 평생 소득 (v3: 부엉이 진행자·한 공간 카메라 이동·추첨 통·번호 줄·나눗셈·결과 막대)
   논문: Angrist, J. D. (1990) "Lifetime Earnings and the Vietnam Era Draft Lottery: Evidence from Social Security Administrative Records",
         American Economic Review 80(3): 313–336.
   확인(2026-12-10, 원문 PDF는 이 세션에서 막힘 — AER 초록(EconPapers·IDEAS), MIT 논문 페이지, Princeton IR 작업 논문 초록, Angrist & Chen 후속 초록으로 확인):
   - 베트남전 징병 추첨: 생일마다 무작위 번호, 번호가 낮으면 먼저 징집 → 참전 위험이 무작위로 정해짐 → 도구변수
   - 자료: 사회보장(Social Security) 행정 기록의 소득
   - 1980년대 초, 백인 참전 군인의 소득이 비슷한 비참전자보다 약 15% 낮음(초록)
   - 비백인 참전 군인에게는 오래가는 소득 감소의 증거 없음(초록)
   - 작업 논문: 민간 노동시장 경력 약 2년을 잃은 것과 같은 크기(설명란·화면 '작업 논문')
   - 후속(Angrist & Chen): 2000년 인구조사로 보면 소득 손실은 0에 가까움(설명란)
   나눗셈의 1.5%·10%p 는 15% 를 설명하려는 예시 숫자. 막대·사람 수는 개념 그림. */
Object.assign(EP, {no: 53, style: "v2", title: "추첨 번호와 평생 소득", hook: "추첨 번호 하나가 평생 소득을 바꿨다?",
  bgm: {seed: 153, bpm: 92, mood: "calm"},
  paper: {journal: "American Economic Review", year: 1990, authors: "Joshua D. Angrist",
          title: "Lifetime Earnings and the Vietnam Era Draft Lottery: Evidence from Social Security Administrative Records",
          ko: "평생 소득과 베트남전 징병 추첨", cite: "80(3): 313–336", url: "https://www.jstor.org/stable/2006669"},
  yt: {title: "추첨 번호 하나가 평생 소득을 바꿨다? 징병 추첨 자연 실험 #경제 #shorts",
       desc: "군대에 다녀온 사람과 안 다녀온 사람의 소득을 그냥 비교하면 안 된다. 누가 입대하는지부터 사람마다 다르기 때문이다. 앵그리스트는 베트남전 때 미국의 징병 추첨에 주목했다. 생일마다 무작위로 번호를 뽑았고, 번호가 낮으면 먼저 징집됐다. 번호는 우연이니, 번호가 낮은 무리와 높은 무리는 참전 비율만 다르고 나머지는 비슷하다. 그래서 두 무리의 소득 차이를 참전 비율 차이로 나누면, 참전 한 번이 소득을 얼마나 바꿨는지 알 수 있다. 이런 방법을 도구변수(instrumental variable)라고 한다. 사회보장 행정 기록의 소득을 보니, 1980년대 초 백인 참전 군인의 소득은 비슷한 비참전자보다 약 15% 낮았다. 작업 논문에서는 이것을 민간 일자리 경력 약 2년을 잃은 것과 비슷한 크기로 봤다. 비백인 참전 군인에게서는 오래가는 소득 감소의 증거가 없었다. (덧붙여, 앵그리스트와 첸의 후속 연구는 2000년 자료로 보면 이 손실이 거의 사라졌다고 보고했다. 화면의 1.5%·10%p 는 나눗셈을 설명하기 위한 예시 숫자다.)",
       tags: ["경제", "노동경제학", "계량경제학", "도구변수", "자연실험", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d";
const WW = 4320;                       // 0 추첨 통 | 1080 번호 줄 | 2160 나눗셈 | 3240 결과
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function draftWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c, op]) => S("stop", {offset: of, "stop-color": c, "stop-opacity": op == null ? 1 : op}, l))};
  lg("wall", [[0, "#3a2e28"], [1, "#5a4636"]]); lg("floor", [[0, "#4a3a2e"], [.2, "#2a2018"], [1, "#100c08"]]); lg("glass", [[0, "#cfe6f5", .5], [1, "#8ab0c8", .35]]);
  lg("panel", [[0, "#1a2436"], [1, "#0e1522"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("wall")}, g);
  for (let x = 0; x < WW; x += 180) S("rect", {x, y: 0, width: 90, height: 1060, fill: "#000", opacity: .06}, g);
  S("rect", {x: 0, y: 1060, width: WW, height: H - 1060, fill: U("floor")}, g);
  // 0: 추첨 통(유리 통 + 캡슐)
  S("rect", {x: 330, y: 960, width: 420, height: 100, rx: 10, fill: "#6a4a30"}, g);
  w.drum = S("ellipse", {cx: 540, cy: 720, rx: 210, ry: 230, fill: U("glass"), stroke: "#e8f2fa", "stroke-width": 6}, g);
  const R = rng(53);
  w.caps = Array.from({length: 22}, () => ({a: R() * 6.28, r: 40 + R() * 140, s: .6 + R() * 1.2,
    e: S("ellipse", {cx: 0, cy: 0, rx: 22, ry: 13, fill: ["#f2c14e", "#e8eef5", "#5ab0ff"][Math.floor(R() * 3)], stroke: "#10182a", "stroke-width": 2}, g)}));
  w.pick = S("g", {opacity: 0}, g); S("ellipse", {cx: 0, cy: 0, rx: 70, ry: 40, fill: GOLD, stroke: "#10182a", "stroke-width": 4}, w.pick);
  w.pickT = ST(w.pick, 0, 14, "", {"font-size": 40, "font-weight": 900, fill: "#10182a"});
  w.lotL = ST(g, 540, 360, "", {"font-size": 46, "font-weight": 900, fill: "#fff", ...halo});
  w.cal = img(w.layer, "spiral_calendar", 880, 520, 120); w.cal.style.opacity = 0;
  // 1080: 번호 줄 — 낮은 번호(먼저 징집) vs 높은 번호
  const X = 1080;
  w.rows = [[X + 300, "낮은 번호", CORAL, 5], [X + 780, "높은 번호", TEAL, 2]].map(([x, t, c, nv]) => {
    const grp = S("g", {opacity: 0}, g);
    S("rect", {x: x - 220, y: 330, width: 440, height: 700, rx: 24, fill: U("panel"), opacity: .8}, grp);
    ST(grp, x, 395, t, {"font-size": 44, "font-weight": 900, fill: c});
    const ppl = Array.from({length: 8}, (_, k) => {const px = x - 150 + (k % 4) * 100, py = 620 + Math.floor(k / 4) * 220;
      const im = img(w.layer, k % 2 ? "man" : "person", px, py, 150); im.style.opacity = 0;
      const hm = img(w.layer, "military_helmet", px, py - 150, 62); hm.style.opacity = 0;
      return {im, hm, px, py, vet: k < nv}});
    const res = ST(grp, x, 1000, t === "낮은 번호" ? "참전 많음" : "참전 적음", {"font-size": 38, "font-weight": 900, fill: "#fff"});
    return {x, grp, ppl, res}});
  w.rowT = ST(g, X + 540, 280, "번호는 우연 → 다른 점은 참전 비율뿐", {"font-size": 40, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  // 2160: 나눗셈 (예시 숫자)
  const Z = 2160;
  S("rect", {x: Z + 70, y: 300, width: 940, height: 760, rx: 26, fill: U("panel"), opacity: .8}, g);
  ST(g, Z + 540, 370, "도구변수 계산 (예시 숫자)", {"font-size": 38, "font-weight": 900, fill: "#fff"});
  w.num = ST(g, Z + 540, 520, "", {"font-size": 46, "font-weight": 900, fill: CORAL, ...halo});
  w.bar = S("rect", {x: Z + 180, y: 565, width: 0, height: 8, rx: 4, fill: "#fff"}, g);
  w.den = ST(g, Z + 540, 650, "", {"font-size": 46, "font-weight": 900, fill: TEAL, ...halo});
  w.eq = ST(g, Z + 540, 820, "", {"font-size": 72, "font-weight": 900, fill: GOLD, ...halo});
  w.eqL = ST(g, Z + 540, 900, "참전 한 번의 효과", {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.ivT = ST(g, Z + 540, 1000, "도구변수(Instrumental variable)", {"font-size": 38, "font-weight": 900, fill: BLUE, opacity: 0, ...halo});
  // 3240: 결과 — 백인 참전 군인 소득 / 비백인
  const Y = 3240;
  w.rb = [["비참전자", 380, BLUE], ["백인 참전 군인", 380 * .85, CORAL]].map(([t, h, c], i) => {const x = Y + 300 + i * 420;
    const bar = S("rect", {x: x - 120, y: 0, width: 240, height: 0, rx: 16, fill: c}, g);
    const lab = ST(g, x, 1030, t, {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    return {x, h, bar, lab}});
  w.rT = ST(g, Y + 540, 330, "1980년대 초 소득 (사회보장 기록)", {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.r15 = ST(g, Y + 720, 520, "", {"font-size": 76, "font-weight": 900, fill: CORAL, ...halo});
  w.r2 = ST(g, Y + 540, 430, "≈ 민간 경력 약 2년 (작업 논문)", {"font-size": 36, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  w.nw = ST(g, Y + 540, 1120, "비백인 참전 군인: 오래가는 감소 증거 없음", {"font-size": 36, "font-weight": 900, fill: TEAL, opacity: 0, ...halo});
  w.helm = img(w.layer, "military_helmet", Y + 860, 700, 110); w.helm.style.opacity = 0;
  // 앞쪽(흐린) 깃대·의자: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 900) {S("rect", {x: x + 40, y: 1500, width: 18, height: 420, fill: "#6a5a4a"}, fs);
    S("rect", {x: x + 58, y: 1500, width: 150, height: 90, fill: "#3a4a6a"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.anim = lt => w.caps.forEach((c, k) => {const a = c.a + lt * c.s * 2, r = c.r;
    c.e.setAttribute("cx", 540 + r * Math.cos(a)); c.e.setAttribute("cy", 720 + r * .9 * Math.sin(a) + 20 * Math.sin(lt * 5 + k)); c.e.setAttribute("transform", `rotate(${(a * 57) % 360} ${540 + r * Math.cos(a)} ${720 + r * .9 * Math.sin(a)})`)});
  w.lottery = (lt, tP, tN) => {const u = ease((lt - tP) / .9); w.pick.setAttribute("opacity", lt > tP ? 1 : 0);
    w.pick.setAttribute("transform", `translate(${lerp(540, 880, u)},${lerp(720, 700, u) - 180 * Math.sin(u * Math.PI)}) scale(${lerp(.4, 1.2, u)})`);
    w.pickT.textContent = lt > tP ? String(1 + Math.floor(lt * 7) % 366 * (u < 1 ? 1 : 0) || 1) : "";
    w.cal.style.opacity = P(lt, tP + .9, .3); w.lotL.textContent = lt > tN ? "번호가 낮으면 먼저 징집" : (lt > tP ? "생일마다 번호 하나" : "")};
  w.lines = (lt, t0, tV, tT) => w.rows.forEach((r, i) => {const on = P(lt, t0 + i * .3, .3); r.grp.setAttribute("opacity", on);
    r.ppl.forEach((p, k) => {p.im.style.opacity = on; imgAt(p.im, p.px, p.py - 3 * Math.abs(Math.sin(lt * 3 + k)), 1, 0);
      p.hm.style.opacity = p.vet ? P(lt, tV + k * .1, .25) : 0});
    w.rowT.setAttribute("opacity", P(lt, tT, .3))});
  w.iv = (lt, tN, tD, tE, tI) => {w.num.textContent = lt > tN ? "두 무리의 소득 차이 1.5%" : "";
    w.bar.setAttribute("width", 720 * ease((lt - tD) / .5)); w.den.textContent = lt > tD ? "참전 비율 차이 10%p" : "";
    w.eq.textContent = lt > tE ? "= " + Math.round(lerp(0, 15, ease((lt - tE) / .8))) + "%" : ""; w.eqL.setAttribute("opacity", P(lt, tE + .4, .3));
    w.ivT.setAttribute("opacity", P(lt, tI, .3))};
  w.result = (lt, t0, t2, tN) => {w.rT.setAttribute("opacity", P(lt, t0, .3));
    w.rb.forEach((b, i) => {const h = b.h * ease((lt - t0 - i * .3) / .8); b.bar.setAttribute("y", 980 - h); b.bar.setAttribute("height", h); b.lab.setAttribute("opacity", P(lt, t0, .3))});
    w.helm.style.opacity = P(lt, t0 + .6, .3); imgAt(w.helm, 3240 + 720, 980 - 380 * .85 * ease((lt - t0 - .3) / .8) - 10, 1, 0);
    w.r15.textContent = lt > t0 + 1 ? "약 −" + Math.round(lerp(0, 15, ease((lt - t0 - 1) / .8))) + "%" : "";
    w.r2.setAttribute("opacity", P(lt, t2, .3)); w.nw.setAttribute("opacity", P(lt, tN, .3))};
  w.lottery(-99, 99, 99); w.lines(-99, 99, 99, 99); w.iv(-99, 99, 99, 99, 99); w.result(-99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["추첨 번호 하나가 **평생 소득**을 바꿨다?", "추첨 번호 하나가, 평생 소득을 바꿨다면, 믿어지시나요?", "pop"],
  ["1990년 **AER**에 실린 논문", "천구백구십 년에 나온 논문입니다."],
  ["저자: 앵그리스트_교수", "이 논문은, 앵그리스트 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: draftWorld(el)};
    c.h = kin(hud, 120, "추첨 번호 = **평생 소득**?", 88);
    c.j = kin(hud, 120, "**1990** · AER", 96);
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

/* 2. 문제: 그냥 비교하면 안 된다 */
scene({id: "problem", lines: [
  ["군대 다녀온 사람 vs 안 다녀온 사람, **그냥 비교?**", "군대에 다녀온 사람과, 안 다녀온 사람의 소득을, 그냥 비교하면 될까요?", "whoosh@0.1"],
  ["안 된다: **누가 입대하는지**부터 다르다", "안 됩니다. 누가 입대하는지부터, 사람마다 다르기 때문이죠."],
  ["그래서 주목한 것: 베트남전 **징병 추첨**", "그래서 앵그리스트는, 베트남전 때 미국의 징병 추첨에 주목했습니다.", "pop"],
  ["**생일마다** 무작위로 번호 하나", "생일마다, 무작위로 번호를 하나씩 뽑았습니다."],
  ["번호가 **낮으면** 먼저 징집", "그리고 번호가 낮으면, 먼저 징집됐습니다."]],
  build(el, hud) {
    const c = {w: draftWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: lerp(1, 1.04, ease(lt / 6))}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(0); w.lottery(lt, L[3] + .1, L[4] + .1);
    c.o.up(lt, {mood: lt < L[2] ? "skeptical" : "normal", look: [.7, -.6]});
  }
});

/* 3. 번호로 나눈 두 무리 */
scene({id: "groups", lines: [
  ["번호가 **낮은 무리**는 참전이 많고, **높은 무리**는 적다", "그러면 번호가 낮은 무리는 참전한 사람이 많고, 높은 무리는 적습니다.", "whoosh@0.1"],
  ["번호는 **우연** → 다른_점은 **참전 비율**뿐", "번호는 우연이니, 두 무리는 참전 비율만 다르고, 나머지는 비슷합니다."]],
  build(el, hud) {
    const c = {w: draftWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(whip(lt, 0, 0, 1080, .9)); w.lines(lt, .7, 1.6, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.6]});
  }
});

/* 4. 나눗셈: 도구변수 */
scene({id: "iv", lines: [
  ["두 무리의 **소득 차이**를", "그래서, 두 무리의 소득 차이를,", "whoosh@0.1"],
  ["**참전 비율 차이**로 나누면", "두 무리의 참전 비율 차이로 나누면,"],
  ["= 참전 **한 번**이 바꾼 소득", "참전 한 번이, 소득을 얼마나 바꿨는지 알 수 있습니다.", "ding"],
  ["이런 방법 = **도구변수**(Instrumental variable)", "이런 방법을, 도구변수라고 합니다."]],
  build(el, hud) {
    const c = {w: draftWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.lines(lt, -9, -9, -9); w.pan(whip(lt, 0, 1080, 2160, .9)); w.iv(lt, .8, L[1] + .2, L[2] + .2, L[3] + .2);
    c.o.up(lt, {mood: lt > L[2] ? "happy" : "normal", look: [.7, -.6]});
  }
});

/* 5. 결과 */
scene({id: "result", lines: [
  ["**사회보장 기록**의 소득으로 확인", "사회보장 행정 기록에 남은 소득으로 확인해 보니,", "whoosh@0.1"],
  ["1980년대 초 **백인 참전_군인** 소득 **약 15%↓**", "천구백팔십 년대 초, 백인 참전 군인의 소득은, 비슷한 비참전자보다 약 십오 퍼센트 낮았습니다.", "coin"],
  ["민간 일자리 경력 **약 2년**을 잃은 셈 (작업 논문)", "작업 논문에서는 이것을, 민간 일자리 경력 약 이 년을 잃은 것과 비슷한 크기로 봤습니다."],
  ["비백인 참전 군인: 오래가는 감소의 **증거 없음**", "비백인 참전 군인에게서는, 오래가는 소득 감소의 증거가 없었습니다."]],
  build(el, hud) {
    const c = {w: draftWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.iv(lt, -9, -9, -9, -9); w.pan(whip(lt, 0, 2160, 3240, .9)); w.result(lt, L[1] - .2, L[2] + .2, L[3] + .2);
    c.o.up(lt, {mood: lt > L[1] + .6 && lt < L[3] ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 〈**평생_소득과** **베트남전_징병_추첨**〉", "논문 제목은, 평생 소득과, 베트남전 징병 추첨입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: draftWorld(el)};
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
