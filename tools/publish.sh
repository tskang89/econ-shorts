#!/bin/bash
# 웹사이트 갱신: 썸네일(posters/) → index.html·README.md → 커밋·푸시.
# 사용: [TRAILER="커밋 끝에 붙일 줄"] bash tools/publish.sh
set -e
cd "$(dirname "$0")/.."
mkdir -p posters
for v in videos/*.mp4; do s=$(basename "$v" .mp4)
  [ "posters/$s.jpg" -nt "$v" ] || ffmpeg -loglevel error -y -ss 1.6 -i "$v" -frames:v 1 -vf scale=360:-2 -q:v 4 "posters/$s.jpg"; done
node tools/site.js
git add index.html README.md .nojekyll posters
sync(){ git -c push.negotiate=true push -q origin main:gh-pages 2>&1 | grep -v negotiat || true; }   # Pages 는 gh-pages 브랜치에서 배포
git diff --cached --quiet && { sync; echo "사이트: 바뀐 것 없음(gh-pages 맞춤)"; exit 0; }
git commit -qm "사이트 갱신${TRAILER:+

$TRAILER}"
for t in 1 2 3 4; do git -c push.negotiate=true push -q origin main && { sync; echo "사이트: 푸시 완료"; exit 0; }; sleep $((t*4)); git pull -q --rebase origin main || true; done
exit 1
