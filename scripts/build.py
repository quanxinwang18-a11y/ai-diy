"""Build the local AI DIY documentation-style primary-source handbook (Python 3.9+ stdlib)."""
import json
from html import escape as h
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "content"
OUT = ROOT / "read"
OUT.mkdir(exist_ok=True)

TYPES = ("课程", "教材", "论文", "文档", "代码", "文章", "基准", "报告")
TYPE_LEGEND = [
    ("课程", "大学公开课、系列课程主页与成套讲义作业入口"),
    ("教材", "开源书籍、系统教科书与在线专著主页"),
    ("论文", "里程碑学术论文、模型技术报告与综述原文"),
    ("文档", "官方框架文档、API 规范与核心协议主页"),
    ("代码", "开源参考实现、代表项目仓库与教学代码库"),
    ("文章", "工程博客长文、机制图解与交互式可视化"),
    ("基准", "公开数据集、评测基准与标准化评估框架"),
    ("报告", "行业指数年报、治理框架、算力与政策研究报告"),
]

BRAND_MARK_SVG = (
    '<svg class="brand-mark" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">'
    '<path d="M9.6 3h4.8l6.2 18h-3.6l-1.3-4.1H8.3L7 21H3.4L9.6 3Zm2.4 4.2-2.6 7.1h5.2L12 7.2Z"/>'
    '<rect x="10.75" y="18.2" width="2.5" height="2.8"/></svg>'
)

STAR_SVG = (
    '<svg class="star-glyph" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">'
    '<path d="M8 0.8 9.65 6.35 15.2 8 9.65 9.65 8 15.2 6.35 9.65 0.8 8 6.35 6.35 Z"/></svg>'
)

GOOGLE_FONTS_HTML = (
    '<link rel="preconnect" href="https://fonts.googleapis.com">'
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'
    'family=IBM+Plex+Mono:wght@400;500&amp;'
    'family=Inter:wght@400;500;600&amp;'
    'family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&amp;'
    'family=Noto+Serif+SC:wght@500;600&amp;display=swap">'
)

ICONS = {
    "search": '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
    "menu": '<path d="M3 6h18M3 12h18M3 18h18"/>',
    "close": '<path d="M5 5l14 14M19 5 5 19"/>',
    "next": '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    "back": '<path d="M20 12H4m6-6-6 6 6 6"/>',
    "chev": '<path d="m9 6 6 6-6 6"/>',
    "dchev": '<path d="m6 7 5 5-5 5M13 7l5 5-5 5"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
    "moon": '<path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z"/>',
    "monitor": '<rect x="3" y="4" width="18" height="12" rx="1.8"/><path d="M8 20h8M12 16v4"/>',
    "panelLeft": '<rect x="3" y="4" width="18" height="16" rx="1.8"/><path d="M9 4v16"/>',
    "panelRight": '<rect x="3" y="4" width="18" height="16" rx="1.8"/><path d="M15 4v16"/>',
    "toc": '<path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/>',
    "copy": '<rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
}


def icon(k):
    cls = "i chev" if k in ("chev", "dchev") else f"i {k}"
    return (
        f'<svg class="{cls}" aria-hidden="true" viewBox="0 0 24 24" fill="none" '
        f'stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'
        f'{ICONS[k]}</svg>'
    )


def host_of(url):
    parts = urlsplit(url)
    assert parts.scheme in ("http", "https") and parts.hostname and " " not in url, url
    host = parts.hostname.lower()
    return host[4:] if host.startswith("www.") else host


guide = json.loads((SRC / "guide.json").read_text(encoding="utf-8"))
library = json.loads((SRC / "library.json").read_text(encoding="utf-8"))
glossary = [
    line.split("\t")
    for line in (SRC / "glossary.tsv").read_text(encoding="utf-8").splitlines()
    if line.strip()
]

chapters = {}
for path in sorted((SRC / "chapters").glob("*.json")):
    ch = json.loads(path.read_text(encoding="utf-8"))
    assert path.stem == ch["id"] + "-" + ch["slug"], path
    assert all(r in chapters for r in ch["requires"]), (path, ch["requires"])
    assert 2 <= len(ch["sections"]) <= 4 and all(s["resources"] for s in ch["sections"]), path
    chapters[ch["id"]] = ch
assert list(chapters) == [f"{i:02}" for i in range(1, 33)]

GET_STARTED = {
    "home": "概览",
    "start": "关于与索引说明",
    "atlas": "知识地图",
    "routes": "专题视角与先修",
    "environment": "环境与算力参考",
}
REFERENCE = {
    "catalog": "全站资源总表",
    "books": "课程与教材",
    "papers": "论文与报告",
    "projects": "开源代码",
    "datasets": "基准与数据集",
    "labs": "机构与博客",
    "glossary": "中英文术语表",
}
titles = {**GET_STARTED, **{n: c["title"] for n, c in chapters.items()}, **REFERENCE}

groups = []
for g in guide["groups"]:
    ids = [n for n in chapters if g["start"] <= n <= g["end"]]
    groups.append({**g, "ids": ids})
assert [n for g in groups for n in g["ids"]] == list(chapters)

chapter_group = {n: g for g in groups for n in g["ids"]}
order = list(GET_STARTED) + list(chapters) + list(REFERENCE)
assert len(order) == 44
group_name = {
    **{n: "开始" for n in GET_STARTED},
    **{n: chapter_group[n]["title"] for n in chapters},
    **{n: "参考索引" for n in REFERENCE},
}
pages = {
    n: ("index.html" if n == "home" else "read/" + (f'{n}-{chapters[n]["slug"]}' if n in chapters else n) + ".html")
    for n in order
}


def chapter_resources(ch):
    return [r for s in ch["sections"] for r in s["resources"]]


def aggregate_by_types(type_set, exclude_urls=None):
    excluded = set(exclude_urls or ())
    seen = {}
    for n, ch in chapters.items():
        for sec in ch["sections"]:
            for r in sec["resources"]:
                if r["type"] not in type_set or r["url"] in excluded:
                    continue
                if r["url"] not in seen:
                    seen[r["url"]] = {**r, "chapters": [n], "group": chapter_group[n]["code"]}
                elif n not in seen[r["url"]]["chapters"]:
                    seen[r["url"]]["chapters"].append(n)
    by_group = []
    for g in groups:
        items = [item for item in seen.values() if item["group"] == g["code"]]
        if items:
            by_group.append((g, items))
    return by_group, list(seen.values())


all_ch_resources = [r for ch in chapters.values() for r in chapter_resources(ch)]
unique_ch_urls = {r["url"] for r in all_ch_resources}
agg_books, list_books = aggregate_by_types({"课程", "教材"})
agg_papers, list_papers = aggregate_by_types({"论文"})
agg_projects, list_projects = aggregate_by_types({"代码"})
agg_datasets, list_datasets = aggregate_by_types({"基准"})
labs_curated_urls = {r["url"] for s in library["labs"] for r in s["resources"]}
agg_reports, list_reports = aggregate_by_types({"报告"}, exclude_urls=labs_curated_urls)


def link(n, label=None, cls="doc-link", anchor=""):
    cls_attr = f' class="{cls}"' if cls else ""
    return f'<a{cls_attr} href="{root}{pages[n]}{anchor}">{label if label is not None else h(titles[n])}</a>'


def prior_reading(ids):
    needed = set(ids)
    for n in reversed(chapters):
        if n in needed:
            needed.update(chapters[n]["requires"])
    return sorted(needed.difference(ids))


def collect(anchor, title, kind, *items):
    text = " ".join(str(i) for i in items if i)
    search.append([pages[page] + anchor, display, title, text, kind])


def heading(sec_id, title, level=2, add_toc=True):
    if add_toc:
        toc.append((sec_id, title, level == 3))
    tag = f"h{level}"
    return f'<{tag} id="{h(sec_id)}"><a href="#{h(sec_id)}">{h(title)}</a></{tag}>'


def doc_head(title, meta_html):
    return (
        '<div class="doc-head">'
        f"<h1>{h(title)}</h1>"
        '<div class="doc-meta">'
        f'<div class="doc-meta-info">{meta_html}</div>'
        f'<button type="button" class="copy-link" id="copyLink">{icon("copy")}<span>复制链接</span></button>'
        "</div></div>"
    )


def type_label(r):
    return f'{r["type"]} · 中文' if r["lang"] == "中" else r["type"]


def ref_row(r, third_col=None, include_url=False):
    url = r["url"]
    host = host_of(url)
    urls.add(url)
    note = r.get("note", "")
    col3 = third_col if third_col is not None else h(type_label(r))
    url_attr = f' data-url="{h(url)}"' if include_url else ""
    return (
        f'<tr data-row data-type="{h(r["type"])}" data-lang="{h(r["lang"])}" data-host="{h(host)}"{url_attr}>'
        f'<td class="col-res"><a class="doc-link" href="{h(url)}" target="_blank" rel="noreferrer">{h(r["title"])}</a></td>'
        f'<td class="col-note">{h(note)}</td>'
        f'<td class="col-type">{col3}</td>'
        "</tr>"
    )


def ref_table(rows_html, headers=("资源", "说明", "类型")):
    th = "".join(f"<th>{h(col)}</th>" for col in headers)
    return f'<div class="table-wrap"><table class="ref-table"><thead><tr>{th}</tr></thead><tbody>{"".join(rows_html)}</tbody></table></div>'


def filter_bar(mode, show_area=False, types_list=None, show_zh=True, placeholder="筛选标题、说明或域名…"):
    controls = [f'<input type="search" name="text" placeholder="{h(placeholder)}" aria-label="关键词筛选">']
    if show_area:
        opts = ['<option value="">全部领域</option>']
        for g in groups:
            sub = [f'<option value="group:{h(g["code"])}">{h(g["title"])}（全部）</option>']
            sub += [f'<option value="{n}">{n} {h(chapters[n]["title"])}</option>' for n in g["ids"]]
            opts.append(f'<optgroup label="{h(g["title"])}">' + "".join(sub) + "</optgroup>")
        controls.append(f'<select name="area" aria-label="按领域或篇目筛选">{"".join(opts)}</select>')
    if types_list:
        opts = ['<option value="">全部类型</option>'] + [f'<option value="{h(t)}">{h(t)}</option>' for t in types_list]
        controls.append(f'<select name="kind" aria-label="按类型筛选">{"".join(opts)}</select>')
    if show_zh:
        controls.append('<label class="check-opt"><input type="checkbox" name="lang" value="中">仅看中文</label>')
    controls.append('<button type="reset" class="text-btn">重置</button>')
    return (
        f'<form class="filter-form" data-table-filter="{h(mode)}">{"".join(controls)}</form>'
        '<p id="count" class="filter-count" role="status"></p>'
    )


def homepage():
    body = doc_head(
        "AI DIY",
        "人工智能全领域原始学习资源索引",
    )
    body += (
        "<p>AI DIY 是一份面向系统掌握人工智能全行业知识体系与技术判断的原始学习资源索引。"
        "全站涵盖 7 大领域、32 篇专题，直接指向大学公开课主页、开源教材、里程碑论文、官方文档与开源实现，减少二手转述与碎片拆分。</p>"
        f'<p>可按左侧目录顺序查阅，或先浏览 {link("atlas")} 把握全领域坐标、按 {link("routes")} 切入目标方向，'
        f'也可前往 {link("catalog")} 按领域、类型与关键词筛选全站资料。</p>'
    )
    for g in groups:
        area_id = f'area-{g["code"].lower()}'
        body += heading(area_id, g["title"])
        body += f'<p>{h(g["summary"])}</p>'
        items = "".join(
            f'<li>{link(n, n + " " + h(chapters[n]["title"]))}：{h(chapters[n]["summary"])}</li>'
            for n in g["ids"]
        )
        body += f'<ul class="doc-list">{items}</ul>'

    ref_desc = {
        "catalog": f"汇集全部 32 篇共 {len(all_ch_resources)} 条一手资源，支持按领域、类型与语言筛选。",
        "books": f"自动汇总去重后的 {len(list_books)} 条大学公开课与经典教材主入口。",
        "papers": f"自动汇总去重后的 {len(list_papers)} 篇里程碑学术论文与模型技术报告。",
        "projects": f"自动汇总去重后的 {len(list_projects)} 个代表开源实现与核心代码仓库。",
        "datasets": f"自动汇总去重后的 {len(list_datasets)} 项评测基准、公开数据集与评估框架。",
        "labs": "前沿实验室研究与工程博客、论文追踪平台及全站行业报告汇总。",
        "glossary": f"收录 {len(glossary)} 个中英文核心术语，按首次集中出现的领域编排。",
    }
    body += heading("reference", "参考索引")
    ref_items = "".join(f'<li>{link(k)}：{h(ref_desc[k])}</li>' for k in REFERENCE)
    body += f'<ul class="doc-list">{ref_items}</ul>'
    return body


def chapter_body(c):
    g = chapter_group[page]
    meta_parts = [f'{h(g["title"])} · 第 {page} 篇']
    if c["requires"]:
        req_links = "、".join(link(r, f'{r} {h(titles[r])}') for r in c["requires"])
        meta_parts.append(f"· 先修：{req_links}")
    body = doc_head(c["title"], " ".join(meta_parts))
    body += f'<p>{h(c["summary"])}</p>'
    body += f'<p class="doc-scope">涵盖议题：{"、".join(h(t) for t in c["scope"])}。</p>'

    for sec in c["sections"]:
        sid = sec["id"]
        body += heading(sid, sec["title"])
        body += ref_table([ref_row(r) for r in sec["resources"]])
        collect(
            "#" + sid,
            sec["title"],
            "索引",
            *(f'{r["title"]} {r.get("note", "")} {host_of(r["url"])}' for r in sec["resources"]),
        )

    onward = [n for n, other in chapters.items() if page in other["requires"]]
    if onward:
        body += heading("onward", "后续关联")
        items = "".join(
            f'<li>{link(n, n + " " + h(chapters[n]["title"]))}：{h(chapters[n]["summary"])}</li>'
            for n in onward
        )
        body += f'<ul class="doc-list">{items}</ul>'
    return body


def aggregated_page(title, lead, grouped, flat_items, types_list=None):
    body = doc_head(title, f"参考索引 · 共 {len(flat_items)} 条去重资源")
    body += f"<p>{h(lead)}</p>"
    body += filter_bar("ref", show_area=False, types_list=types_list, show_zh=True)
    for g, items in grouped:
        gid = f'group-{g["code"].lower()}'
        rows = []
        for item in items:
            chs = ", ".join(link(n, n) for n in item["chapters"])
            lang_note = " · 中文" if item["lang"] == "中" else ""
            if types_list and len(types_list) > 1:
                col3 = f'{h(item["type"])}{lang_note} · {chs}'
            else:
                col3 = f'{chs}{lang_note}'
            rows.append(ref_row(item, third_col=col3))
        body += f'<section class="filter-group" data-code="{h(g["code"])}">'
        body += heading(gid, g["title"])
        body += ref_table(rows, headers=("资源", "说明", "关联篇目"))
        body += "</section>"
    body += '<p class="empty-msg" data-filter-empty hidden>没有匹配的资料，请尝试清除筛选或缩短关键词。</p>'
    return body


def catalog_page():
    body = doc_head(titles[page], f"参考索引 · {len(all_ch_resources)} 条索引 · {len(unique_ch_urls)} 独立链接")
    body += "<p>汇集全部 32 篇的一手原始资源。可按关键词、领域或篇目、资料类型与语言即时筛选。</p>"
    body += filter_bar("catalog", show_area=True, types_list=TYPES, show_zh=True)
    for g in groups:
        area_id = f'area-{g["code"].lower()}'
        body += f'<section class="filter-group catalog-area" data-code="{h(g["code"])}">'
        body += heading(area_id, g["title"])
        for n in g["ids"]:
            ch = chapters[n]
            rows = []
            for sec in ch["sections"]:
                sec_link = link(n, h(sec["title"]), "doc-link", "#" + sec["id"])
                for r in sec["resources"]:
                    col3 = f'{h(type_label(r))} · {sec_link}'
                    rows.append(ref_row(r, third_col=col3, include_url=True))
            body += f'<div class="catalog-list" data-n="{n}">'
            body += f'<h3>{link(n, n + " " + h(ch["title"]), "")}</h3>'
            body += ref_table(rows, headers=("资源", "说明", "类型与归属"))
            body += "</div>"
        body += "</section>"
    body += '<p class="empty-msg" data-filter-empty hidden>没有匹配的资料，请尝试清除筛选或缩短关键词。</p>'
    return body


def render_atlas_dag():
    depth = {}
    for cid, ch in chapters.items():
        depth[cid] = 0 if not ch["requires"] else 1 + max(depth[r] for r in ch["requires"])
    layers = {}
    for cid, d in depth.items():
        layers.setdefault(d, []).append(cid)

    children = {cid: [] for cid in chapters}
    for cid, ch in chapters.items():
        for r in ch["requires"]:
            children[r].append(cid)

    pos = {}
    max_d = max(layers)
    for d in sorted(layers):
        layers[d].sort()
        for i, cid in enumerate(layers[d]):
            pos[cid] = (i + 0.5) / len(layers[d])
    for _ in range(6):
        for d in range(1, max_d + 1):
            layers[d].sort(
                key=lambda cid: (
                    sum(pos[r] for r in chapters[cid]["requires"]) / max(1, len(chapters[cid]["requires"])),
                    int(cid),
                )
            )
            for i, cid in enumerate(layers[d]):
                pos[cid] = (i + 0.5) / len(layers[d])
        for d in range(max_d - 1, -1, -1):
            layers[d].sort(
                key=lambda cid: (
                    sum(pos[c] for c in children[cid]) / max(1, len(children[cid])) if children[cid] else pos[cid],
                    int(cid),
                )
            )
            for i, cid in enumerate(layers[d]):
                pos[cid] = (i + 0.5) / len(layers[d])

    w, h_svg = 1060, 720
    nw, nh = 136, 46
    py, row_step = 24, 88
    coords = {}
    for d in sorted(layers):
        row = layers[d]
        k = len(row)
        gap = 12 if k >= 7 else (24 if k >= 5 else 40)
        total_w = k * nw + (k - 1) * gap
        x0 = (w - total_w) / 2
        y = py + d * row_step
        for i, cid in enumerate(row):
            x = x0 + i * (nw + gap)
            coords[cid] = (x, y, x + nw / 2, y + nh / 2)

    # Distribute outgoing & incoming anchor X offsets cleanly by peer X position
    out_edges = {cid: sorted(children[cid], key=lambda c: coords[c][2]) for cid in chapters}
    in_edges = {cid: sorted(chapters[cid]["requires"], key=lambda r: coords[r][2]) for cid in chapters}

    def anchor_x(cid, peer, peers):
        cx = coords[cid][2]
        deg = len(peers)
        if deg <= 1:
            return cx
        idx = peers.index(peer)
        spread = min(nw * 0.64, (deg - 1) * 12)
        return cx - spread / 2 + idx * (spread / (deg - 1))

    edge_paths = []
    for cid, ch in chapters.items():
        for r in ch["requires"]:
            x1 = anchor_x(r, cid, out_edges[r])
            y1 = coords[r][1] + nh
            x2 = anchor_x(cid, r, in_edges[cid])
            y2 = coords[cid][1] - 2
            dy = max(28, (y2 - y1) * 0.48)
            d_attr = f"M{x1:.1f} {y1:.1f} C{x1:.1f} {y1 + dy:.1f}, {x2:.1f} {y2 - dy:.1f}, {x2:.1f} {y2:.1f}"
            edge_paths.append(
                f'<path class="dag-edge" data-from="{r}" data-to="{cid}" d="{d_attr}" marker-end="url(#dag-arrow)"/>'
            )

    node_elems = []
    for d in sorted(layers):
        for cid in layers[d]:
            ch = chapters[cid]
            x, y, _, _ = coords[cid]
            gcode = chapter_group[cid]["code"]
            href = f"{root}{pages[cid]}"
            node_elems.append(
                f'<g class="dag-node" data-id="{cid}" data-group="{h(gcode)}" data-href="{h(href)}" '
                f'tabindex="0" role="button" aria-label="{cid} {h(ch["title"])}">'
                f'<rect x="{x:.1f}" y="{y:.1f}" width="{nw}" height="{nh}" rx="4"/>'
                f'<text class="dag-id" x="{x + 9:.1f}" y="{y + 16:.1f}">{cid}</text>'
                f'<text class="dag-grp" x="{x + nw - 9:.1f}" y="{y + 16:.1f}" text-anchor="end">{h(gcode)}</text>'
                f'<text class="dag-title" x="{x + 9:.1f}" y="{y + 34:.1f}">{h(ch["title"])}</text>'
                "</g>"
            )

    preset_opts = ['<option value="">全部领域（32 篇）</option>']
    preset_opts.append(
        '<optgroup label="按专题视角">'
        + "".join(f'<option value="track:{h(tr["id"])}">{h(tr["title"])}</option>' for tr in guide["tracks"])
        + "</optgroup>"
    )
    preset_opts.append(
        '<optgroup label="按 7 大领域">'
        + "".join(f'<option value="group:{h(g["code"])}">{h(g["title"])}</option>' for g in groups)
        + "</optgroup>"
    )

    graph_payload = {
        "nodes": {
            cid: {
                "id": cid,
                "title": ch["title"],
                "summary": ch["summary"],
                "group": chapter_group[cid]["code"],
                "groupTitle": chapter_group[cid]["title"],
                "requires": ch["requires"],
                "next": children[cid],
                "href": f"{root}{pages[cid]}",
            }
            for cid, ch in chapters.items()
        },
        "groups": {g["code"]: {"title": g["title"], "summary": g["summary"], "ids": g["ids"]} for g in groups},
        "tracks": {tr["id"]: {"title": tr["title"], "summary": tr["summary"], "ids": tr["chapters"]} for tr in guide["tracks"]},
    }
    json_blob = json.dumps(graph_payload, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

    return (
        '<section class="dag-wrap" aria-label="知识依赖有向图">'
        '<div class="dag-toolbar">'
        '<div class="dag-controls-left">'
        '<label class="dag-label" for="dagPreset">视角</label>'
        f'<select id="dagPreset" aria-label="按专题或领域高亮子图">{"".join(preset_opts)}</select>'
        '<span class="dag-legend" aria-hidden="true">'
        '<span class="leg-item"><i class="leg-line leg-up"></i>上游先修</span>'
        '<span class="leg-item"><i class="leg-line leg-down"></i>下游延伸</span>'
        "</span>"
        "</div>"
        '<div class="dag-controls-right">'
        '<button type="button" class="dag-btn" id="dagZoomOut" aria-label="缩小图谱">−</button>'
        '<span class="dag-zoom-val" id="dagZoomVal">100%</span>'
        '<button type="button" class="dag-btn" id="dagZoomIn" aria-label="放大图谱">+</button>'
        '<button type="button" class="text-btn" id="dagReset">重置</button>'
        "</div>"
        "</div>"
        '<div class="dag-stage" id="dagStage">'
        f'<svg id="atlasDag" viewBox="0 0 {w} {h_svg}" role="img" aria-label="AI 全领域 32 篇先修有向无环图">'
        "<defs>"
        '<marker id="dag-arrow" viewBox="0 0 6 5" refX="5" refY="2.5" markerWidth="5.5" markerHeight="5" orient="auto"><path class="dag-mark-base" d="M0 0.4 5.5 2.5 0 4.6Z"/></marker>'
        '<marker id="dag-arrow-up" viewBox="0 0 6 5" refX="5" refY="2.5" markerWidth="6" markerHeight="5.5" orient="auto"><path class="dag-mark-up" d="M0 0.4 5.5 2.5 0 4.6Z"/></marker>'
        '<marker id="dag-arrow-down" viewBox="0 0 6 5" refX="5" refY="2.5" markerWidth="6" markerHeight="5.5" orient="auto"><path class="dag-mark-down" d="M0 0.4 5.5 2.5 0 4.6Z"/></marker>'
        "</defs>"
        f'<g class="dag-edges">{"".join(edge_paths)}</g>'
        f'<g class="dag-nodes">{"".join(node_elems)}</g>'
        "</svg>"
        "</div>"
        '<div class="dag-info" id="dagInfo" role="status" aria-live="polite">'
        '<span class="dag-hint">点击任意节点聚焦上游先修链与下游延伸 · 双击节点打开本篇 · 按 <code>Esc</code> 重置</span>'
        "</div>"
        f'<script type="application/json" id="atlas-graph-data">{json_blob}</script>'
        "</section>"
    )


def guide_body():
    title = titles[page]
    if page == "home":
        return homepage()
    if page == "catalog":
        return catalog_page()
    if page == "books":
        return aggregated_page(
            title,
            "自动去重汇总 32 篇收录的全部大学公开课与经典教材主入口，按 7 大领域归类。",
            agg_books,
            list_books,
            types_list=("课程", "教材"),
        )
    if page == "papers":
        return aggregated_page(
            title,
            "自动去重汇总 32 篇收录的里程碑学术论文与代表性模型技术报告。",
            agg_papers,
            list_papers,
        )
    if page == "projects":
        return aggregated_page(
            title,
            "自动去重汇总 32 篇收录的核心开源仓库与教学参考实现。",
            agg_projects,
            list_projects,
        )
    if page == "datasets":
        return aggregated_page(
            title,
            "自动去重汇总 32 篇收录的主流评测基准、公开数据集与自动化评估框架。",
            agg_datasets,
            list_datasets,
        )

    if page == "atlas":
        body = doc_head(title, f"开始 · 7 大领域 · 32 篇专题 · {len(all_ch_resources)} 条资源")
        body += "<p>按先修依赖与 7 大领域一览 32 篇知识坐标。点击有向图节点可聚焦其完整上游先修链与下游延伸，折叠左右栏可获更宽阅图视野。</p>"
        body += heading("dag", "先修关系有向图")
        body += render_atlas_dag()
        for g in groups:
            area_id = f'area-{g["code"].lower()}'
            body += heading(area_id, g["title"])
            body += f'<p>{h(g["summary"])}</p>'
            rows = []
            for n in g["ids"]:
                ch = chapters[n]
                req = "、".join(link(r, r) for r in ch["requires"]) if ch["requires"] else "无"
                rows.append(
                    "<tr>"
                    f'<td class="col-narrow">{link(n, n + " " + h(ch["title"]))}</td>'
                    f'<td>{h(ch["summary"])}</td>'
                    f'<td class="col-ch cell-muted">{req}</td>'
                    "</tr>"
                )
            body += ref_table(rows, headers=("篇目", "范围说明", "先修"))
        return body

    if page == "routes":
        body = doc_head(title, f'开始 · {len(guide["tracks"])} 条专题视角 · 32 篇先修对照')
        body += "<p>32 篇可按 01–32 顺序查阅，也可按以下 6 条非强制专题视角切入，或直接对照文末先修表按需补读。</p>"
        body += heading("tracks", "专题视角")
        for tr in guide["tracks"]:
            tid = f'track-{tr["id"]}'
            body += heading(tid, tr["title"], level=3)
            body += f'<p>{h(tr["summary"])}</p>'
            flow = '<span class="arrow">→</span>'.join(
                link(n, f'{n} {h(titles[n])}') for n in tr["chapters"]
            )
            body += f'<p class="track-flow">{flow}</p>'
            extra = prior_reading(tr["chapters"])
            if extra:
                extra_links = "、".join(link(n, f'{n} {h(titles[n])}') for n in extra)
                body += (
                    f'<details class="prior"><summary>{icon("chev")}沿途涉及的其余先修篇目（{len(extra)} 篇）</summary>'
                    f'<div class="prior-body">{extra_links}</div></details>'
                )
            collect("#" + tid, tr["title"], "视角", tr["summary"], *(titles[n] for n in tr["chapters"]))

        body += heading("prereqs", "全书先修对照")
        dep_rows = []
        for n, ch in chapters.items():
            req = "、".join(link(r, f'{r} {h(titles[r])}') for r in ch["requires"]) if ch["requires"] else '<span class="cell-muted">无</span>'
            dep_rows.append(
                f'<tr><td class="col-narrow">{link(n, n + " " + h(ch["title"]))}</td><td>{req}</td></tr>'
            )
        body += ref_table(dep_rows, headers=("篇目", "先修参考"))
        return body

    if page == "glossary":
        body = doc_head(title, f"参考索引 · 共 {len(glossary)} 条中英文术语")
        body += "<p>按术语首次集中出现的领域编排，支持即时筛选与全站 <code>⌘K</code> 检索。</p>"
        body += filter_bar("glossary", show_area=False, types_list=None, show_zh=False, placeholder="筛选中文名、英文缩写或释义…")
        for g in groups:
            gid = f'group-{g["code"].lower()}'
            items = [(idx, row) for idx, row in enumerate(glossary, 1) if row[0] in g["ids"]]
            items.sort(key=lambda pair: (pair[1][0], pair[0]))
            rows = []
            for idx, (n, cn, en, desc) in items:
                aid = f"word-{idx}"
                rows.append(
                    f'<tr id="{aid}" data-row>'
                    f'<td class="col-term"><strong>{h(cn)}</strong><span class="term-en" lang="en">{h(en)}</span></td>'
                    f'<td class="col-def">{h(desc)}</td>'
                    f'<td class="col-ch">{link(n, f"第 {n} 篇")}</td>'
                    "</tr>"
                )
                collect("#" + aid, f"{cn} · {en}", "术语", desc, titles[n])
            body += f'<section class="filter-group" data-code="{h(g["code"])}">'
            body += heading(gid, g["title"])
            body += ref_table(rows, headers=("术语", "释义", "出处"))
            body += "</section>"
        body += '<p class="empty-msg" data-filter-empty hidden>没有匹配的术语，请缩短关键词或重置。</p>'
        return body

    if page == "labs":
        all_labs = [r for s in library["labs"] for r in s["resources"]] + list_reports
        present_types = [t for t in TYPES if any(r["type"] == t for r in all_labs)]
        body = doc_head(title, f"参考索引 · 共 {len(all_labs)} 条入口")
        body += "<p>汇总前沿实验室研究与工程博客、论文检索与评审平台，并自动追加全站 32 篇收录的行业研究与治理报告。</p>"
        body += filter_bar("ref", show_area=False, types_list=present_types, show_zh=True)
        for sec in library["labs"]:
            body += '<section class="filter-group">'
            body += heading(sec["id"], sec["title"])
            body += ref_table([ref_row(r) for r in sec["resources"]])
            body += "</section>"
            collect(
                "#" + sec["id"],
                sec["title"],
                "索引",
                *(f'{r["title"]} {r.get("note", "")} {host_of(r["url"])}' for r in sec["resources"]),
            )
        if list_reports:
            rep_rows = []
            for item in list_reports:
                chs = ", ".join(link(n, n) for n in item["chapters"])
                lang_note = " · 中文" if item["lang"] == "中" else ""
                rep_rows.append(ref_row(item, third_col=f'报告{lang_note} · {chs}'))
            body += '<section class="filter-group">'
            body += heading("chapter-reports", "行业与治理报告（全站汇总）")
            body += ref_table(rep_rows, headers=("报告", "说明", "关联篇目"))
            body += "</section>"
        body += '<p class="empty-msg" data-filter-empty hidden>没有匹配的资料，请尝试清除筛选或缩短关键词。</p>'
        return body

    if page == "environment":
        body = doc_head(title, "开始 · 本地工具链、云端算力与硬件参考")
        body += "<p>按所选领域的实验规模配置环境，先从本地最小环境入手，涉及大模型微调、集群通信或高并发压测时再按需使用 GPU。</p>"
        body += heading("tiers", "硬件档位参考")
        tier_rows = [
            '<tr><td class="col-tier"><strong>本地 CPU</strong></td><td class="col-spec">现代笔记本 · Python 3.10+</td><td class="col-fit">01–03 数理与经典 ML、06 数据工程、10–11 检索、16 Agent 编排、22–25 评测治理、30–32 产业研究</td></tr>',
            '<tr><td class="col-tier"><strong>单卡 GPU</strong></td><td class="col-spec">16–24 GB VRAM 或 Apple Silicon</td><td class="col-fit">04–09 深度学习/NLP/视觉/语音、12–15 小规模微调与扩散实验、17–18 算子与编译、20 单卡推理</td></tr>',
            '<tr><td class="col-tier"><strong>多卡 / 云端</strong></td><td class="col-spec">按需租用 A100 / H100 / H200</td><td class="col-fit">13 大规模后训练、19 分布式并行训练、20 分离推理压测、26–28 仿真与科学计算</td></tr>',
        ]
        body += ref_table(tier_rows, headers=("档位", "典型配置", "适用领域"))
        for sec in library["environment"]:
            body += heading(sec["id"], sec["title"])
            body += ref_table([ref_row(r) for r in sec["resources"]])
            collect(
                "#" + sec["id"],
                sec["title"],
                "索引",
                *(f'{r["title"]} {r.get("note", "")} {host_of(r["url"])}' for r in sec["resources"]),
            )
        return body

    if page == "start":
        body = doc_head(title, "开始 · 收录原则、分类标识与离线阅读")
        body += "<p>AI DIY 旨在为希望系统掌握 AI 全领域技术体系的读者提供一份干净、安静、直达一手源的参考索引。</p>"
        body += heading("principles", "收录与编排原则")
        body += (
            '<ul class="doc-list">'
            "<li><strong>原始一手入口优先</strong>：直接链接大学公开课主页、开源教材官网、里程碑论文与上游官方文档，仅附客观元信息。</li>"
            "<li><strong>去碎片化合并</strong>：同一公开课、教材或框架文档收敛为单一权威主入口，不再拆散为单讲录像、分章 PDF 或子页面。</li>"
            "<li><strong>自主路径与离线可用</strong>：先修关系仅作知识依赖参考而非强制顺序；纯静态本地文件构建，双击 <code>index.html</code> 即可离线阅读与搜索。</li>"
            "</ul>"
        )
        body += heading("types", "八类资源标识")
        legend_rows = [
            f'<tr><td class="col-tier"><strong>{h(t)}</strong></td><td>{h(desc)}</td></tr>'
            for t, desc in TYPE_LEGEND
        ]
        body += ref_table(legend_rows, headers=("类型", "涵盖范围"))
        body += heading("shortcuts", "快捷操作")
        shortcut_rows = [
            '<tr><td class="col-tier"><strong>全局检索</strong></td><td class="col-spec"><code>⌘K</code> / <code>Ctrl K</code> / <code>/</code></td><td class="col-fit">检索全部 32 篇资源标题、域名、议题、专题视角与术语</td></tr>',
            '<tr><td class="col-tier"><strong>目录跳转</strong></td><td class="col-spec">点击小节标题或右侧目录</td><td class="col-fit">直接定位至锚点位置，点顶部“复制链接”可分享当前页</td></tr>',
            '<tr><td class="col-tier"><strong>主题切换</strong></td><td class="col-spec">顶栏右上角图标</td><td class="col-fit">在浅色纸面与深色模式间切换并自动保存偏好</td></tr>',
        ]
        body += ref_table(shortcut_rows, headers=("操作", "方式", "说明"))
        credits = library.get("credits", [])
        if credits:
            body += heading("credits", "编排参考")
            body += ref_table([ref_row(r) for r in credits])
        return body

    raise ValueError(f"Unhandled page: {page}")


def navigation():
    def nav_link(n, show_id=False):
        active = ' class="here" aria-current="page"' if n == page else ""
        num = f'<span class="nav-id">{n}</span>' if show_id else ""
        return f'<a href="{root}{pages[n]}"{active}>{num}<span class="nav-t">{h(titles[n])}</span></a>'

    # 1. 开始 (flat, like Get Started)
    s1 = '<div class="nav-section"><div class="nav-heading">开始</div>'
    s1 += "".join(nav_link(n) for n in GET_STARTED) + "</div>"

    # 2. 领域 (collapsible, like Guides — collapsed on non-chapter pages so all 3 sections fit cleanly)
    s2 = '<div class="nav-section"><div class="nav-heading">领域</div>'
    for g in groups:
        opened = " open" if page in g["ids"] else ""
        s2 += f'<details{opened}><summary><span>{h(g["title"])}</span>{icon("dchev")}</summary><div class="sub-links">'
        s2 += "".join(nav_link(n, show_id=True) for n in g["ids"])
        s2 += "</div></details>"
    s2 += "</div>"

    # 3. 参考索引 (flat, like Reference)
    s3 = '<div class="nav-section"><div class="nav-heading">参考索引</div>'
    s3 += "".join(nav_link(n) for n in REFERENCE) + "</div>"

    return s1 + s2 + s3


def pagination():
    def item(n, prev):
        t = (f"{n} " if n in chapters else "") + titles[n]
        lbl = "上一篇" if prev else "下一篇"
        return (
            f'<a href="{root}{pages[n]}">'
            + (icon("back") if prev else "")
            + f"<span><small>{lbl}</small><strong>{h(t)}</strong></span>"
            + ("" if prev else icon("next"))
            + "</a>"
        )

    i = order.index(page)
    left = item(order[i - 1], True) if i else ""
    right = item(order[i + 1], False) if i + 1 < len(order) else f'<a href="{root}{pages["home"]}"><span><small>返回</small><strong>概览</strong></span>{icon("next")}</a>'
    return '<nav class="pager" aria-label="翻页">' + left + right + "</nav>"


def render(body):
    label = "AI DIY · 人工智能全领域原始索引" if page == "home" else f"{display} · AI DIY"
    outline_links = "".join(f'<a href="#{h(k)}" class="{"sub" if sub else ""}">{h(t)}</a>' for k, t, sub in toc)
    outline_html = (
        f'<aside class="outline"><nav aria-label="本页目录"><span class="toc-cursor" aria-hidden="true"></span>{outline_links}</nav></aside>'
        if toc
        else ""
    )
    mobile_toc = (
        f'<details class="mobileToc"><summary>{icon("toc")} 本页目录 {icon("chev")}</summary>{outline_links}</details>'
        if toc
        else ""
    )
    body_classes = [c for c in ("is-home" if page == "home" else "", "is-atlas" if page == "atlas" else "") if c]
    body_cls = f' class="{" ".join(body_classes)}"' if body_classes else ""
    right_toggle = (
        f'<button type="button" class="square panel-btn panel-right-btn" id="toggleRight" aria-label="折叠右侧目录" aria-expanded="true" title="折叠右侧目录">{icon("panelRight")}</button>'
        if toc
        else ""
    )
    return f'''<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{h(label)}</title><link rel="icon" href="{root}assets/mark.svg" type="image/svg+xml">
{GOOGLE_FONTS_HTML}
<link rel="stylesheet" href="{root}assets/style.css"><script src="{root}assets/theme.js"></script>
<script defer src="{root}assets/search-index.js"></script><script defer src="{root}assets/app.js"></script></head>
<body{body_cls} data-root="{root}" id="top"><canvas id="ambient" aria-hidden="true"></canvas><a href="#main" class="skip">跳到正文</a>
<header><div class="bar"><div class="bar-left">
<button type="button" class="navbtn square" id="openNav" aria-label="展开文档目录" aria-expanded="false" aria-controls="drawer">{icon("menu")}</button>
<button type="button" class="square panel-btn panel-left-btn" id="toggleLeft" aria-label="折叠左侧目录" aria-expanded="true" title="折叠左侧目录">{icon("panelLeft")}</button>
<a class="brand" href="{root}index.html">{BRAND_MARK_SVG}<span class="brand-name">AI DIY</span><span class="brand-sub">DOCS</span>{STAR_SVG}</a>
</div><div class="bar-right">
<button type="button" class="mob-search square" data-open-search aria-label="搜索文档" title="搜索文档 (⌘K)">{icon("search")}</button>
{right_toggle}
<button type="button" class="square" id="theme" aria-label="切换主题模式" title="切换主题模式">{icon("monitor")}{icon("sun")}{icon("moon")}</button>
</div></div></header>
<div class="shell"><aside class="side" id="drawer"><div class="mobileTop"><span>文档目录</span><button type="button" class="square" id="closeNav" aria-label="关闭文档目录">{icon("close")}</button></div>
<div class="side-search-wrap"><button type="button" id="search" aria-label="搜索文档">{icon("search")}<span>搜索文档</span><span class="search-keys"><kbd>⌘</kbd><kbd>K</kbd></span></button></div>
<nav aria-label="文档目录">{navigation()}</nav></aside>
<div class="content-grid"><main id="main">{mobile_toc}<article>{body}</article>{pagination()}
<footer><span>AI DIY · 人工智能全领域原始学习资源索引</span><span>静态离线可用 · ⌘K 检索</span></footer></main>
{outline_html}</div></div>
<dialog id="mobile" aria-label="文档目录"></dialog>
<dialog id="finder" aria-label="搜索文档"><form method="dialog">
<label for="q">{icon("search")}<span class="sr">搜索文档</span></label>
<input type="search" autocomplete="off" placeholder="搜索领域、课程、论文、域名或术语…" id="q" aria-controls="results">
<button class="square" aria-label="关闭搜索">{icon("close")}</button></form>
<div id="hint" role="status"></div><div id="results"></div>
<div class="help"><span><kbd>↑</kbd> <kbd>↓</kbd> 选择</span><span><kbd>↵</kbd> 打开</span><span><kbd>Esc</kbd> 关闭</span></div></dialog></body></html>
'''


search = []
urls = set()
for page in order:
    root = "" if page == "home" else "../"
    display = (f"{page} · " if page in chapters else "") + titles[page]
    toc = []
    c = chapters.get(page)
    if c:
        collect("", display, "章节", c["summary"], *c["scope"])
    else:
        collect("", display, "页面", group_name[page])
    content = chapter_body(c) if c else guide_body()
    (ROOT / pages[page]).write_text(render(content), encoding="utf-8")

(ROOT / "assets/search-index.js").write_text(
    "window.AIDiyIndex=" + json.dumps(search, ensure_ascii=False, separators=(",", ":")) + ";\n",
    encoding="utf-8",
)
print(
    f"{len(order)} pages, {len(search)} search entries, "
    f"{len(all_ch_resources)} chapter resources ({len(unique_ch_urls)} unique), "
    f"{len(urls)} total unique external URLs"
)
