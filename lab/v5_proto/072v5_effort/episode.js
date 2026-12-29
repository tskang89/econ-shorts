/* v5 시범: 072 「돈 말고 무엇이 움직일까」를 실사풍 장면 그림(Canva 생성) + 느린 카메라 + 흰 박스 자막 + 초록 강조 제목 + 입체 숫자로 다시 만든 판.
   내용·숫자·내레이션은 episodes/072_effort 와 같다(확인 내역은 그 파일 머리말). 진행자(부엉이) 없음. 장면 그림은 개념 그림. */
Object.assign(EP, {no: 72, style: "v5", title: "돈 말고 무엇이 움직일까", hook: "돈 말고 무엇이 사람을 열심히 하게 할까?",
  bgm: {seed: 172, bpm: 96, mood: "bright"},
  paper: {journal: "Review of Economic Studies", year: 2018, authors: "Stefano DellaVigna · Devin Pope",
          title: "What Motivates Effort? Evidence and Expert Forecasts",
          ko: "무엇이 노력을 이끄는가? 증거와 전문가 예측", cite: "85(2): 1029–1069", url: "https://econpapers.repec.org/RePEc:oup:restud:v:85:y:2018:i:2:p:1029-1069."},
  yt: {title: "돈 말고 무엇이 사람을 열심히 하게 할까? (v5 시범)", desc: "v5 스타일 시범판.", tags: ["경제", "shorts"]}});

const pop = (lt, t0, d) => clamp(spr((lt - t0) / (d || .5)), 0, 1.2);
const fade = (lt, a, b) => P(lt, a, .35) * (b == null ? 1 : 1 - ease((lt - b) / .35));
const still = () => ({x: 540, y: 960, s: 1});
function shade(el, top) {   // 아래쪽 자막 자리를 어둡게
  return E("div", "a", null, {left: 0, top: 0, width: W + "px", height: H + "px",
    background: `linear-gradient(180deg,rgba(0,0,0,${top || .15}) 0%,rgba(0,0,0,0) 30%,rgba(0,0,0,0) 62%,rgba(0,0,0,.6) 100%)`}, el);
}

/* 1. 질문 */
scene({id: "hook", lines: [
  ["돈 말고 무엇이 **열심히** 하게 할까?", "돈 말고, 무엇이 사람을 열심히 하게 만들까요?", "pop"],
  ["2018년 **REStud** 논문", "이천십팔 년, 경제학 학술지인, 리뷰 오브 이코노믹 스터디스에 실렸습니다."],
  ["저자: 델라비냐 · 포프", "저자는, 경제학자 스테파노 델라비냐와, 데빈 포프입니다."]],
  build(el, hud) {
    const c = {bg: bg5(el, "img:hook")}; shade(el, .35);
    c.k = kin(hud, 640, "돈 말고<br>**무엇이** 움직일까?", 112);
    c.p1 = pill5(hud, 540, 920, "Review of Economic Studies · 2018");
    c.p2 = pill5(hud, 540, 1000, "DellaVigna · Pope");
    return c;
  },
  cam: still,
  update(c, lt, L) {
    kb5(c.bg, lt, c.dur || 12, {z: [1.18, 1.04], y: [-40, 0]});
    kinUp(c.k, lt, .2);
    c.p1.style.opacity = fade(lt, L[1] + .1); c.p2.style.opacity = fade(lt, L[2] + .1);
  }
});

/* 2. 실험 */
scene({id: "task", lines: [
  ["10분 동안 **a와_b**를 번갈아", "연구팀은, 온라인 참가자 약 만 명에게, 십 분 동안, 키보드의 에이와 비를 번갈아 누르게 했습니다.", "whoosh@0.1"],
  ["한 번 오갈 때마다 **1점**", "에이와 비를 한 번씩 누르면, 점수가 일 점 올라갑니다."],
  ["**18가지** 조건으로 동기를 바꿨다", "그리고 열여덟 가지 조건으로, 돈, 기부, 남과 비교하기 같은 동기를 바꿔 가며, 얼마나 열심히 누르는지 쟀습니다.", "pop"]],
  build(el, hud) {
    const c = {a: bg5(el, "img:crowd"), b: bg5(el, "img:keys")}; shade(el, .3);
    c.n = big5(hud, 540, 420, "약 1만 명", 170, "cool");
    c.np = pill5(hud, 540, 540, "온라인 참가자 · 10분");
    c.pt = big5(hud, 540, 560, "+1점", 190);
    c.k18 = big5(hud, 540, 520, "18가지", 210);
    c.t18 = pill5(hud, 540, 650, "돈 · 기부 · 비교 · 칭찬 …");
    return c;
  },
  cam: still,
  update(c, lt, L) {
    kb5(c.a, lt, L[1] + .5, {z: [1.02, 1.16], y: [0, 40]});
    const sw = ease((lt - L[1] + .3) / .6); c.b.style.opacity = sw;
    kb5(c.b, lt - L[1], 14, {z: [1.12, 1.0], x: [20, -10]});
    big5At(c.n, .7 + .3 * pop(lt, .4), fade(lt, .4, L[1] - .2));
    c.np.style.opacity = fade(lt, 1.0, L[1] - .2);
    const beat = Math.max(0, Math.sin((lt - L[1]) * 9)) * .06;
    big5At(c.pt, (.6 + .4 * pop(lt, L[1] + .3)) * (1 + beat), fade(lt, L[1] + .3, L[2] - .2));
    big5At(c.k18, .6 + .4 * pop(lt, L[2] + .3), fade(lt, L[2] + .3), -6);
    c.t18.style.opacity = fade(lt, L[2] + .9);
  }
});

/* 3. 전문가 */
scene({id: "experts", lines: [
  ["결과 보기 전, **전문가_208명**이 예측", "결과를 보기 전에, 경제학자 같은 이백팔명의 전문가가, 결과를 미리 예측했습니다.", "whoosh@0.1"],
  ["전문가 예측은 **얼마나_맞았을까**?", "과연 전문가들의 예측은, 얼마나 맞았을까요?", "pop"]],
  build(el, hud) {
    const c = {bg: bg5(el, "img:experts")}; shade(el, .45);
    c.n = big5(hud, 540, 300, "208명", 200, "cool");
    c.p = pill5(hud, 540, 420, "결과 보기 전 · 미리 예측");
    c.q = big5(hud, 540, 1180, "?", 260);
    return c;
  },
  cam: still,
  update(c, lt, L) {
    kb5(c.bg, lt, 9, {z: [1.04, 1.16], x: [0, -40]});
    big5At(c.n, .7 + .3 * pop(lt, .6), fade(lt, .6));
    c.p.style.opacity = fade(lt, 1.2);
    big5At(c.q, (.5 + .5 * pop(lt, L[1] + .3)) * (1 + .04 * Math.sin(lt * 5)), fade(lt, L[1] + .3), 8 * Math.sin(lt * 2));
  }
});

/* 4. 심리 동기 */
scene({id: "psych", lines: [
  ["**심리적_동기**도 효과가 있었다", "먼저, 돈이 아닌 심리적 동기도, 효과가 있었습니다.", "whoosh@0.1"],
  ["보상 없을 때보다 **15~21%** 더", "아무 보상이 없을 때보다, 십오에서 이십일 퍼센트 더 열심히 눌렀죠.", "ding"],
  ["하지만 **돈_보상**만큼은 아니었다", "하지만, 돈 보상만큼 효과가 크지는 않았습니다."]],
  build(el, hud) {
    const c = {bg: bg5(el, "img:podium")}; shade(el, .2);
    c.l0 = pill5(hud, 228, 850, "보상 없음"); c.v0 = big5(hud, 228, 790, "100", 96, "cool");
    c.l1 = pill5(hud, 535, 640, "심리적 동기"); c.v1 = big5(hud, 535, 570, "+15~21%", 92);
    c.l2 = pill5(hud, 845, 460, "돈 보상"); c.v2 = big5(hud, 845, 390, "더 큼", 104);
    c.cn = pill5(hud, 900, 150, "개념 그림");
    return c;
  },
  cam: still,
  update(c, lt, L) {
    kb5(c.bg, lt, 13, {z: [1.1, 1.0], y: [30, 0]});
    c.l0.style.opacity = fade(lt, .8); big5At(c.v0, .7 + .3 * pop(lt, .8), fade(lt, .8));
    c.l1.style.opacity = fade(lt, L[1] + .2); big5At(c.v1, .6 + .4 * pop(lt, L[1] + .3), fade(lt, L[1] + .3));
    c.l2.style.opacity = fade(lt, L[2] + .2); big5At(c.v2, .6 + .4 * pop(lt, L[2] + .3), fade(lt, L[2] + .3));
    c.cn.style.opacity = .8 * fade(lt, .5);
  }
});

/* 5. 아주 적은 돈 */
scene({id: "lowpay", lines: [
  ["가장 크게 빗나간 예측: **아주_적은_돈**", "가장 크게 빗나간 예측은, 아주 적은 돈을 줄 때였습니다.", "whoosh@0.1"],
  ["전문가: 의욕이 **12%** 줄 것", "전문가들은, 쥐꼬리만 한 돈이, 오히려 의욕을 평균 십이 퍼센트 떨어뜨릴 거라고 봤죠."],
  ["실제: 보상 없을 때보다 **24%** 더", "하지만 실제로는, 아무 보상이 없을 때보다, 이십사 퍼센트 더 열심히 했습니다.", "ding"]],
  build(el, hud) {
    const c = {bg: bg5(el, "img:coin")}; shade(el, .35);
    c.t = kin(hud, 330, "**아주&nbsp;적은&nbsp;돈**을 주면?", 92);
    c.ep = pill5(hud, 300, 560, "전문가 예측"); c.e = big5(hud, 300, 700, "−12%", 150, "red");
    c.x = E("div", "a", "✕", {left: "180px", top: "590px", width: "240px", textAlign: "center", fontSize: "220px", fontWeight: 900, color: "#ff4d4d",
      textShadow: "0 6px 0 #5a0d0d,0 16px 30px rgba(0,0,0,.6)", opacity: 0}, hud);
    c.ap = pill5(hud, 780, 560, "실제 결과"); c.a = big5(hud, 780, 700, "+24%", 170);
    return c;
  },
  cam: still,
  update(c, lt, L) {
    kb5(c.bg, lt, 13, {z: [1.0, 1.2], y: [0, 60]});
    kinUp(c.t, lt, .3);
    c.ep.style.opacity = fade(lt, L[1] + .1); big5At(c.e, .6 + .4 * pop(lt, L[1] + .2), fade(lt, L[1] + .2) * (lt > L[2] + .6 ? .55 : 1));
    c.ap.style.opacity = fade(lt, L[2] + .1); big5At(c.a, .5 + .5 * pop(lt, L[2] + .3, .6), fade(lt, L[2] + .3), -8);
    const xs = pop(lt, L[2] + .9, .35); c.x.style.opacity = clamp(xs); c.x.style.transform = `scale(${1.6 - .6 * clamp(xs)})`;
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["전문가 감보다 **실험**으로 확인", "전문가의 감도 빗나갈 수 있으니, 실험으로 확인해야 한다는 걸 보여 준 논문입니다.", "ding"],
  ["〈무엇이 **노력을_이끄는가**?〉", "논문 제목은, 무엇이 노력을 이끄는가, 증거와 전문가 예측입니다."],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {bg: bg5(el, "img:experts")};
    c.dim = E("div", "a", null, {left: 0, top: 0, width: W + "px", height: H + "px", background: "rgba(6,10,20,.62)"}, el);
    c.k = kin(hud, 300, "예측보다 **실험**", 116);
    c.p = paperCard(hud, 480);
    c.f = CX(hud, 1120, "<span class='chip' style='background:#1fbf75;color:#fff;border-color:#1fbf75'>구독하고 매일 하나씩 ▶</span>", "");
    return c;
  },
  cam: still,
  update(c, lt, L) {
    kb5(c.bg, lt, 10, {z: [1.16, 1.22], x: [-40, -60]});
    kinUp(c.k, lt, .3); ap(c.p, lt, L[1], null, {s: .92}); ap(c.f, lt, L[2], null, {s: .7, back: true});
  }
});
