"""Validate built HTML, links, anchors, search index, and strict content schemas."""
import json
import re
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
TYPES = {"课程", "教材", "论文", "文档", "代码", "文章", "基准", "报告"}
LANGS = {"中", "英"}
CHAPTER_KEYS = {"id", "slug", "title", "summary", "requires", "scope", "sections"}
SECTION_KEYS = {"id", "title", "resources"}
RES_REQUIRED = {"title", "url", "type", "lang"}
RES_ALLOWED = RES_REQUIRED | {"note"}
BANNED_NOTE_WORDS = ("先读", "再看", "手算", "试着", "建议", "核对", "思考", "留到", "跳过")
BANNED_SUMMARY_WORDS = ("先读", "再看", "手算", "试着", "核对")
SECTION_ID_RE = re.compile(r"^[a-z0-9-]+$")


class Page(HTMLParser):
    def __init__(self, p):
        super().__init__()
        self.path = p
        self.ids = set()
        self.refs = []
        self.h1 = 0
        self.external = set()
        self.feed(p.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if "id" in d:
            assert d["id"] not in self.ids, (self.path, "duplicate id", d["id"])
            self.ids.add(d["id"])
        if tag == "h1":
            self.h1 += 1
        for attr in ("src", "href"):
            if attr not in d:
                continue
            url = urlsplit(d[attr])
            if url.scheme:
                assert url.scheme in ("http", "https") and url.hostname, (self.path, d[attr])
                if tag == "link":
                    rel_tokens = set(d.get("rel", "").split())
                    assert rel_tokens & {"stylesheet", "preconnect"}, (self.path, tag, d)
                else:
                    assert d.get("rel") == "noreferrer", (self.path, d[attr])
                    self.external.add(d[attr])
            else:
                self.refs.append(d[attr])


url_occurrences = defaultdict(list)


def check_resource(r, ctx):
    assert isinstance(r, dict), (ctx, "resource not dict")
    keys = set(r)
    assert RES_REQUIRED <= keys <= RES_ALLOWED, (ctx, "unexpected resource keys", keys)
    title = r["title"]
    assert isinstance(title, str) and 2 <= len(title) <= 80, (ctx, "bad title", title)
    u = r["url"]
    parts = urlsplit(u)
    assert isinstance(u, str) and parts.scheme in ("http", "https") and parts.hostname and " " not in u, (
        ctx,
        "bad url",
        u,
    )
    assert r["type"] in TYPES, (ctx, "invalid type", r["type"])
    assert r["lang"] in LANGS, (ctx, "invalid lang", r["lang"])
    if "note" in r:
        note = r["note"]
        assert isinstance(note, str) and 1 <= len(note) <= 32, (ctx, "bad note length", note)
        for bad in BANNED_NOTE_WORDS:
            assert bad not in note, (ctx, f"banned lecturing word '{bad}' in note", note)
    url_occurrences[u].append((ctx, title, r["type"], r["lang"]))


# 1. HTML, local links, anchors, search index
index = ROOT / "index.html"
pages = {p: Page(p) for p in [index, *sorted((ROOT / "read").glob("*.html"))]}
assert len(pages) == 44, f"expected 44 pages, got {len(pages)}"

search_raw = (ROOT / "assets/search-index.js").read_text(encoding="utf-8")
search = json.loads(search_raw.split("=", 1)[1].rstrip(";\n"))
pages[index].refs.extend(item[0] for item in search)
assert len({item[0] for item in search}) == len(search), "duplicate search destination"

unreachable = set(pages)
for p, page in pages.items():
    assert page.h1 == 1, (p, "h1 count", page.h1)
    for ref in page.refs:
        parts = urlsplit(ref)
        dest = (p.parent / unquote(parts.path)).resolve() if parts.path else p
        assert dest.is_relative_to(ROOT) and dest.is_file(), (p, "missing local ref", ref)
        if parts.fragment:
            assert unquote(parts.fragment) in pages[dest].ids, (p, "missing anchor", ref)
        if p == index:
            unreachable.discard(dest)
assert not unreachable, ("unreachable pages", unreachable)

# 2. Strict Chapter JSON validation (32 chapters)
files = sorted((ROOT / "content/chapters").glob("*.json"))
assert len(files) == 32, f"expected 32 chapter files, got {len(files)}"
chapters = [json.loads(p.read_text(encoding="utf-8")) for p in files]
chapter_ids = [c["id"] for c in chapters]
assert chapter_ids == [f"{i:02}" for i in range(1, 33)], ("bad chapter ids", chapter_ids)

all_resources = []
for path, c in zip(files, chapters):
    assert set(c) == CHAPTER_KEYS, (path, "chapter keys mismatch", set(c))
    assert path.stem == f'{c["id"]}-{c["slug"]}', (path, "stem mismatch")
    assert isinstance(c["title"], str) and 2 <= len(c["title"]) <= 30, (path, "bad title")

    summary = c["summary"]
    assert isinstance(summary, str) and 10 <= len(summary) <= 65, (path, "bad summary length", len(summary))
    assert "?" not in summary and "？" not in summary, (path, "question mark in summary", summary)
    for bad in BANNED_SUMMARY_WORDS:
        assert bad not in summary, (path, f"banned word '{bad}' in summary", summary)

    reqs = c["requires"]
    assert isinstance(reqs, list) and len(reqs) == len(set(reqs)), (path, "duplicate requires")
    assert all(r in chapter_ids and r < c["id"] for r in reqs), (path, "invalid DAG requires", reqs)

    scope = c["scope"]
    assert isinstance(scope, list) and 4 <= len(scope) <= 6, (path, "scope count", len(scope))
    assert all(isinstance(s, str) and 2 <= len(s) <= 16 for s in scope), (path, "bad scope item", scope)

    sections = c["sections"]
    assert isinstance(sections, list) and 2 <= len(sections) <= 4, (path, "section count", len(sections))

    page = pages[ROOT / "read" / path.with_suffix(".html").name]
    sec_ids = set()
    ch_urls = set()
    ch_res_count = 0
    for sec in sections:
        assert set(sec) == SECTION_KEYS, (path, "section keys", set(sec))
        sid = sec["id"]
        assert isinstance(sid, str) and SECTION_ID_RE.match(sid) and sid not in sec_ids, (path, "bad section id", sid)
        assert sid in page.ids, (path, "section id missing in HTML", sid)
        sec_ids.add(sid)
        assert isinstance(sec["title"], str) and 2 <= len(sec["title"]) <= 14, (path, "bad section title", sec["title"])
        res_list = sec["resources"]
        assert isinstance(res_list, list) and len(res_list) >= 2, (path, sid, "need >= 2 resources")
        for r in res_list:
            check_resource(r, (path.name, sid))
            assert r["url"] not in ch_urls, (path, "duplicate URL in chapter", r["url"])
            assert r["url"] in page.external, (path, "URL missing in built HTML", r["url"])
            ch_urls.add(r["url"])
            all_resources.append(r)
            ch_res_count += 1
    assert 10 <= ch_res_count <= 24, (path, "chapter resource count out of 10..24", ch_res_count)

# 3. Catalog completeness
assert {r["url"] for r in all_resources} == pages[ROOT / "read/catalog.html"].external, "catalog external mismatch"

# 4. guide.json, library.json, glossary.tsv validation
guide = json.loads((ROOT / "content/guide.json").read_text(encoding="utf-8"))
assert set(guide) == {"groups", "tracks"}, ("guide.json keys", set(guide))
assert len(guide["groups"]) == 7, "expected 7 groups"
covered = []
for g in guide["groups"]:
    assert set(g) == {"code", "start", "end", "title", "summary"}, ("bad group keys", g)
    covered.extend(n for n in chapter_ids if g["start"] <= n <= g["end"])
assert covered == chapter_ids, "groups must cover 01..32 contiguously"
assert len(guide["tracks"]) >= 4, "expected tracks"
track_ids = set()
for tr in guide["tracks"]:
    assert set(tr) == {"id", "title", "summary", "chapters"}, ("bad track keys", tr)
    assert tr["id"] not in track_ids and tr["chapters"] and all(n in chapter_ids for n in tr["chapters"]), tr
    track_ids.add(tr["id"])

library = json.loads((ROOT / "content/library.json").read_text(encoding="utf-8"))
assert set(library) == {"environment", "labs", "credits"}, ("library.json keys", set(library))
for key in ("environment", "labs"):
    assert isinstance(library[key], list) and library[key], key
    for sec in library[key]:
        assert set(sec) == SECTION_KEYS, (key, sec)
        assert SECTION_ID_RE.match(sec["id"]) and sec["resources"], (key, sec["id"])
        for r in sec["resources"]:
            check_resource(r, (f"library.{key}", sec["id"]))
for r in library["credits"]:
    check_resource(r, "library.credits")

glossary_lines = [l for l in (ROOT / "content/glossary.tsv").read_text(encoding="utf-8").splitlines() if l.strip()]
for i, line in enumerate(glossary_lines, 1):
    cols = line.split("\t")
    assert len(cols) == 4 and cols[0] in chapter_ids and all(c.strip() for c in cols), ("glossary line", i, cols)

# 5. Cross-file same-URL metadata consistency (chapters + library.json)
url_conflicts = []
for u, entries in sorted(url_occurrences.items()):
    if len(entries) < 2:
        continue
    if len({(title, kind, lang) for _, title, kind, lang in entries}) > 1:
        diff_fields = [
            field
            for field, idx in (("title", 1), ("type", 2), ("lang", 3))
            if len({e[idx] for e in entries}) > 1
        ]
        lines = [f"  URL: {u} (mismatch: {', '.join(diff_fields)})"]
        for ctx, title, kind, lang in entries:
            loc = f"{ctx[0]}#{ctx[1]}" if isinstance(ctx, tuple) else str(ctx)
            lines.append(f"    - {loc}: title={title!r}, type={kind!r}, lang={lang!r}")
        url_conflicts.append("\n".join(lines))
assert not url_conflicts, (
    f"cross-file metadata mismatch on {len(url_conflicts)} URL(s):\n"
    + "\n".join(url_conflicts)
)

# 6. Summary stats
zh_cnt = sum(1 for r in all_resources if r["lang"] == "中")
print(
    f"{len(pages)} pages, {len(search)} search entries, "
    f"{sum(len(p.refs) for p in pages.values())} local links and files"
)
print(
    f"{sum(len(c['sections']) for c in chapters)} sections, {len(all_resources)} chapter resources "
    f"({len({r['url'] for r in all_resources})} unique, {zh_cnt} zh / {zh_cnt * 100 / len(all_resources):.1f}%), "
    f"{len(set.union(*(p.external for p in pages.values())))} total unique external URLs"
)
print(dict(Counter(r["type"] for r in all_resources)))
