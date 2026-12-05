# 저장소 작업 규칙 — 「오늘의 경제」 쇼츠

독립 프로젝트다. 다른 저장소(교재 등)에 기대지 않는다.

## Git
- 브랜치나 PR 을 만들지 않고 **`main` 에 직접 커밋·푸시**한다(저장소 소유자 지시). 세션이 별도 작업 브랜치를 지정하더라도 이 규칙이 우선한다.
- 시작 전 `git fetch origin main && git checkout -B main origin/main`.
- 예외: 웹사이트 배포용 `gh-pages` 브랜치는 `main` 과 같은 커밋으로 맞춘다(`tools/publish.sh` 가 함께 푸시, 저장소 소유자 허락). 직접 작업하지 않는다.
- 푸시는 `git push origin main`. 거절되면 `git pull --rebase origin main` 후 다시 푸시한다. 강제 푸시는 하지 않는다.

## 제작
- 쇼츠 제작·수정은 `.claude/skills/econ-shorts/SKILL.md` 절차를 따른다.
- 낭독문 규칙 `narration_rules.md`, 발음 주의 목록 `pronunciation.md`, 주제 목록 `topics.md`.
- 새 편을 올린 뒤 `bash tools/publish.sh` 로 웹사이트(GitHub Pages: https://tskang89.github.io/econ-shorts/)를 갱신한다.

## 구조
| 경로 | 내용 |
|---|---|
| `episodes/NNN_slug/episode.js` | 한 편의 원본: 장면 그림 + 자막 + 낭독문 |
| `episodes/NNN_slug/upload.txt` | 업로드용 제목·설명·태그(자동 생성) |
| `videos/NNN_slug.mp4` | 완성 영상 |
| `engine/` | 세로 엔진(`template.html`), 부엉이 진행자(`mascot.js`) |
| `tools/make.py` | 빌드 → TTS(+받아쓰기 점검) → 시간 맞춤 → 믹싱 → 렌더 |
| `tools/setup.sh` | 도구·모델·글꼴 설치(멱등). 모델은 저장소에 넣지 않는다 |
| `tools/site.js`, `tools/publish.sh` | 웹사이트(`index.html`, `posters/`, `README.md`) 생성·게시 |
| `assets/fluent/` | Microsoft Fluent Emoji 3D 아이콘(MIT) |
