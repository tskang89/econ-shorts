"""폰트 부분집합(Pretendard + Noto CJK 보충)과 받아쓰기 글자 오류율(CER)."""
import base64, io, os, re
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOTO = "/usr/share/fonts/opentype/noto/"
PRET = os.path.join(ROOT, "node_modules", "pretendard", "dist", "public", "static")


def subset_font(path, text):
    f = TTFont(path, fontNumber=1) if path.endswith(".ttc") else TTFont(path)  # TTC 안의 1번 = KR
    o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["*"]; o.name_IDs = ["*"]
    s = subset.Subsetter(o); s.populate(text=text); s.subset(f)
    b = io.BytesIO(); f.flavor = "woff2"; f.save(b)
    return base64.b64encode(b.getvalue()).decode()


DIG = "영일이삼사오육칠팔구"


def ko_int(n):
    if n == 0:
        return "영"
    out, units = "", [(10000, "만"), (1000, "천"), (100, "백"), (10, "십")]
    for u, w in units:
        q, n = divmod(n, u)
        if q:
            out += ("" if q == 1 and u != 10000 else ko_int(q)) + w
    return out + (DIG[n] if n else "")


def ko_num(m):  # 받아쓰기 결과의 아라비아 숫자를 원고 읽기(“영 점 칠오”, “이십오”)로 바꿔 비교한다
    s = m.group(0)
    if "." in s:
        i, f = s.split(".", 1)
        return (ko_int(int(i)) if i else "") + "점" + "".join(DIG[int(c)] for c in f if c.isdigit())
    return ko_int(int(s)) if len(s) < 9 else "".join(DIG[int(c)] for c in s)


def norm(s):
    s = re.sub(r"\d+(?:\.\d+)?|\.\d+", ko_num, s)
    return re.sub(r"[^가-힣]", "", s)


def cer(ref, hyp):
    r, h = norm(ref), norm(hyp)
    if not r:
        return 0.0
    prev = list(range(len(h) + 1))
    for i, rc in enumerate(r, 1):
        cur = [i] + [0] * len(h)
        for j, hc in enumerate(h, 1):
            cur[j] = min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (rc != hc))
        prev = cur
    return prev[-1] / len(r)
