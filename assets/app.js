(() => {
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => Array.from(el.querySelectorAll(q));
  const html = document.documentElement;
  const root = document.body.dataset.root || "";
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const darkMQ = matchMedia("(prefers-color-scheme: dark)");

  /* Enable smoothstep theme & panel transitions only after first paint (zero load flash) */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.add("theme-transition-ready");
    });
  });

  /* System-First 3-state theme cycle: system -> light -> dark -> system */
  const themeBtn = $("#theme");
  const resolveTheme = pref => (pref === "system" ? (darkMQ.matches ? "dark" : "light") : pref);
  const applyTheme = (pref, persist = false) => {
    const resolved = resolveTheme(pref);
    html.dataset.themePref = pref;
    html.dataset.theme = resolved;
    if (persist) {
      try {
        if (pref === "system") localStorage.removeItem("ai-diy:theme");
        else localStorage.setItem("ai-diy:theme", pref);
      } catch { /* file:// may disable storage */ }
    }
    if (themeBtn) {
      const desc = pref === "system"
        ? `主题：跟随系统（当前${resolved === "dark" ? "深色" : "浅色"}），点击切换浅色`
        : pref === "light"
          ? "主题：浅色，点击切换深色"
          : "主题：深色，点击切换跟随系统";
      themeBtn.title = desc;
      themeBtn.setAttribute("aria-label", desc);
    }
  };
  applyTheme(html.dataset.themePref || "system", false);

  if (themeBtn) {
    themeBtn.onclick = () => {
      const order = ["system", "light", "dark"];
      const curr = html.dataset.themePref || "system";
      const next = order[(order.indexOf(curr) + 1) % order.length];
      applyTheme(next, true);
      if (!reducedMotion.matches) {
        themeBtn.classList.remove("spinning");
        void themeBtn.offsetWidth;
        themeBtn.classList.add("spinning");
      }
    };
  }
  darkMQ.addEventListener("change", () => {
    if ((html.dataset.themePref || "system") === "system") {
      applyTheme("system", false);
    }
  });

  /* Independent collapsible left & right desktop panels with persistence */
  const toggleLeftBtn = $("#toggleLeft");
  const toggleRightBtn = $("#toggleRight");
  const syncPanels = () => {
    const leftCollapsed = html.dataset.leftCollapsed === "1";
    const rightCollapsed = html.dataset.rightCollapsed === "1";
    if (toggleLeftBtn) {
      const lbl = leftCollapsed ? "展开左侧目录" : "折叠左侧目录";
      toggleLeftBtn.setAttribute("aria-expanded", String(!leftCollapsed));
      toggleLeftBtn.setAttribute("aria-label", lbl);
      toggleLeftBtn.title = lbl;
    }
    if (toggleRightBtn) {
      const lbl = rightCollapsed ? "展开右侧目录" : "折叠右侧目录";
      toggleRightBtn.setAttribute("aria-expanded", String(!rightCollapsed));
      toggleRightBtn.setAttribute("aria-label", lbl);
      toggleRightBtn.title = lbl;
    }
  };
  syncPanels();

  if (toggleLeftBtn) {
    toggleLeftBtn.onclick = () => {
      const next = html.dataset.leftCollapsed !== "1";
      if (next) html.dataset.leftCollapsed = "1";
      else delete html.dataset.leftCollapsed;
      try {
        if (next) localStorage.setItem("ai-diy:left-collapsed", "1");
        else localStorage.removeItem("ai-diy:left-collapsed");
      } catch { /* ignore */ }
      syncPanels();
      setTimeout(() => window.dispatchEvent(new Event("resize")), 290);
    };
  }
  if (toggleRightBtn) {
    toggleRightBtn.onclick = () => {
      const next = html.dataset.rightCollapsed !== "1";
      if (next) html.dataset.rightCollapsed = "1";
      else delete html.dataset.rightCollapsed;
      try {
        if (next) localStorage.setItem("ai-diy:right-collapsed", "1");
        else localStorage.removeItem("ai-diy:right-collapsed");
      } catch { /* ignore */ }
      syncPanels();
      setTimeout(() => window.dispatchEvent(new Event("resize")), 290);
    };
  }

  /* Quiet copy-link action with Earendil-style text-sweep feedback */
  const copyBtn = $("#copyLink");
  if (copyBtn) {
    copyBtn.onclick = async () => {
      const label = copyBtn.querySelector("span");
      const url = location.href;
      let ok = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
          ok = true;
        }
      } catch { /* fallback below */ }
      if (!ok) {
        try {
          const ta = document.createElement("textarea");
          ta.value = url;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.append(ta);
          ta.select();
          ok = document.execCommand("copy");
          ta.remove();
        } catch { /* ignore */ }
      }
      if (label) {
        const orig = label.textContent;
        label.textContent = ok ? "已复制" : "请复制地址栏";
        copyBtn.classList.remove("copied");
        void copyBtn.offsetWidth;
        copyBtn.classList.add("copied");
        setTimeout(() => {
          label.textContent = orig;
          copyBtn.classList.remove("copied");
        }, 1600);
      }
    };
  }

  /* Mobile sidebar drawer */
  const drawer = $("#drawer"), mobile = $("#mobile"), navButton = $("#openNav"), closeNav = $("#closeNav");
  function revealCurrent() {
    if (!drawer) return;
    const active = drawer.querySelector(".here");
    if (!active) return;
    const scroller = mobile && mobile.open ? mobile : drawer;
    const distance = active.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
    if (distance > scroller.clientHeight - 64 || distance < 0) {
      scroller.scrollTop += distance - scroller.clientHeight * 0.42;
    }
  }
  if (navButton && mobile && drawer) {
    navButton.onclick = () => {
      mobile.append(drawer);
      navButton.setAttribute("aria-expanded", "true");
      mobile.showModal();
      revealCurrent();
    };
    if (closeNav) closeNav.onclick = () => mobile.close();
    mobile.addEventListener("close", () => {
      const shell = $(".shell");
      if (shell) shell.prepend(drawer);
      navButton.setAttribute("aria-expanded", "false");
      revealCurrent();
    });
    matchMedia("(min-width:961px)").addEventListener("change", e => {
      if (e.matches && mobile.open) mobile.close();
      revealCurrent();
    });
  }
  revealCurrent();

  const mobileToc = $(".mobileToc");
  if (mobileToc) {
    $$(".mobileToc a").forEach(a => a.addEventListener("click", () => { mobileToc.open = false; }));
  }

  /* Right TOC scrollspy + fluid sliding monochrome cursor bar */
  const outline = $(".outline");
  const tocCursor = outline ? $(".toc-cursor", outline) : null;
  const anchors = outline ? $$(".outline nav a").map(a => [a, document.getElementById(a.hash.slice(1))]) : [];
  let lastActive;
  let cursorPositioned = false;

  const moveCursor = (linkEl, instant = false) => {
    if (!tocCursor || !linkEl) return;
    if (instant || !cursorPositioned) tocCursor.classList.add("no-anim");
    tocCursor.style.transform = `translateY(${linkEl.offsetTop + 3}px)`;
    tocCursor.style.height = `${Math.max(16, linkEl.offsetHeight - 6)}px`;
    tocCursor.style.opacity = "1";
    if (instant || !cursorPositioned) {
      void tocCursor.offsetHeight;
      tocCursor.classList.remove("no-anim");
      cursorPositioned = true;
    }
  };

  const highlight = (instant = false) => {
    if (!anchors.length || !outline) return;
    const header = $("header");
    const line = (header ? header.offsetHeight : 60) + 52;
    const visible = anchors.filter(([a, el]) => el && !a.hidden && el.getClientRects().length);
    if (!visible.length) {
      if (tocCursor) tocCursor.style.opacity = "0";
      return;
    }
    const bottom = scrollY > 1 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = bottom
      ? visible.at(-1)
      : (visible.filter(([, el]) => el.getBoundingClientRect().top < line).at(-1) || visible[0]);
    if (!current) return;
    if (lastActive !== current) {
      lastActive?.[0].classList.remove("on");
      lastActive = current;
      current[0].classList.add("on");
      const bounds = current[0].getBoundingClientRect();
      if (bounds.bottom > innerHeight || bounds.top < line - 40) {
        outline.scrollTop += bounds.top - innerHeight * 0.45;
      }
    }
    moveCursor(current[0], instant);
  };
  if (anchors.length && outline) {
    if (tocCursor) outline.classList.add("has-cursor");
    window.addEventListener("scroll", () => highlight(false), { passive: true });
    window.addEventListener("resize", () => highlight(true));
    highlight(true);
  }

  /* One-shot scroll reveal for below-fold sections (safe: never hides above-fold content) */
  const revealAllPending = () => {
    $$(".reveal-pending").forEach(el => {
      el.classList.remove("reveal-pending");
      el.classList.add("reveal-in");
    });
  };
  if (!reducedMotion.matches && !location.hash && "IntersectionObserver" in window) {
    const candidates = $$("article > h2, article > .table-wrap, article > .doc-list, article > .filter-group");
    const belowFold = candidates.filter(el => el.getBoundingClientRect().top > innerHeight * 0.96);
    if (belowFold.length) {
      const io = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("reveal-in");
            io.unobserve(entry.target);
          }
        }
      }, { rootMargin: "0px 0px -20px 0px", threshold: 0.01 });
      belowFold.forEach(el => {
        el.classList.add("reveal-pending");
        io.observe(el);
      });
      window.addEventListener("hashchange", revealAllPending);
      window.addEventListener("beforeprint", revealAllPending);
    }
  }

  /* Interactive SVG Prerequisite DAG (read/atlas.html) */
  const dagSvg = $("#atlasDag");
  const dagDataEl = $("#atlas-graph-data");
  if (dagSvg && dagDataEl) {
    const graph = JSON.parse(dagDataEl.textContent);
    const nodeEls = new Map($$(".dag-node", dagSvg).map(el => [el.dataset.id, el]));
    const edgeEls = $$(".dag-edge", dagSvg);
    const presetSelect = $("#dagPreset");
    const infoEl = $("#dagInfo");
    const zoomInBtn = $("#dagZoomIn");
    const zoomOutBtn = $("#dagZoomOut");
    const zoomValEl = $("#dagZoomVal");
    const resetBtn = $("#dagReset");
    const defaultHintHtml = '<span class="dag-hint">点击任意节点聚焦上游先修链与下游延伸 · 双击节点打开本篇 · 按 <code>Esc</code> 重置</span>';

    let lockedId = null;
    let activePreset = "";
    let zoom = 100;

    const getUpstream = id => {
      const up = new Set();
      const stack = [...(graph.nodes[id]?.requires || [])];
      while (stack.length) {
        const cur = stack.pop();
        if (up.has(cur)) continue;
        up.add(cur);
        for (const r of (graph.nodes[cur]?.requires || [])) stack.push(r);
      }
      return up;
    };

    const setEdgeMarker = (el, state) => {
      if (state === "up") el.setAttribute("marker-end", "url(#dag-arrow-up)");
      else if (state === "down") el.setAttribute("marker-end", "url(#dag-arrow-down)");
      else el.setAttribute("marker-end", "url(#dag-arrow)");
    };

    const clearVisualState = () => {
      for (const el of nodeEls.values()) el.removeAttribute("data-state");
      for (const el of edgeEls) {
        el.removeAttribute("data-state");
        setEdgeMarker(el, "");
      }
    };

    const makeJumpButtons = ids => {
      const frag = document.createDocumentFragment();
      ids.forEach((id, i) => {
        if (i > 0) frag.append("、");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dag-jump";
        btn.textContent = `${id} ${graph.nodes[id].title}`;
        btn.onclick = () => lockNode(id);
        frag.append(btn);
      });
      return frag;
    };

    const renderNodeInfo = (id, upSet, downSet) => {
      if (!infoEl) return;
      const n = graph.nodes[id];
      const top = document.createElement("div");
      top.className = "dag-info-top";

      const title = document.createElement("span");
      title.className = "dag-info-title";
      title.textContent = `${n.id} ${n.title}`;
      const sub = document.createElement("span");
      sub.className = "cell-muted";
      sub.textContent = ` · ${n.groupTitle}`;
      title.append(sub);

      const actions = document.createElement("div");
      actions.className = "dag-info-actions";
      const openLink = document.createElement("a");
      openLink.className = "doc-link";
      openLink.href = n.href;
      openLink.textContent = "打开本篇 ↗";
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "text-btn";
      clearBtn.textContent = "重置聚焦";
      clearBtn.onclick = resetAll;
      actions.append(openLink, clearBtn);
      top.append(title, actions);

      const summary = document.createElement("p");
      summary.className = "dag-info-summary";
      summary.textContent = n.summary;

      const chains = document.createElement("div");
      chains.className = "dag-info-chains";

      const upSorted = Array.from(upSet).sort();
      const upSpan = document.createElement("span");
      upSpan.append("上游先修：");
      if (upSorted.length) upSpan.append(makeJumpButtons(upSorted));
      else upSpan.append("无（起点）");

      const downSorted = Array.from(downSet).sort();
      const downSpan = document.createElement("span");
      downSpan.append("下游延伸：");
      if (downSorted.length) downSpan.append(makeJumpButtons(downSorted));
      else downSpan.append("无（终末专题）");

      chains.append(upSpan, downSpan);
      infoEl.replaceChildren(top, summary, chains);
    };

    const renderPresetInfo = (titleText, descText, ids) => {
      if (!infoEl) return;
      const top = document.createElement("div");
      top.className = "dag-info-top";
      const title = document.createElement("span");
      title.className = "dag-info-title";
      title.textContent = titleText;
      const actions = document.createElement("div");
      actions.className = "dag-info-actions";
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "text-btn";
      clearBtn.textContent = "重置视角";
      clearBtn.onclick = resetAll;
      actions.append(clearBtn);
      top.append(title, actions);

      const summary = document.createElement("p");
      summary.className = "dag-info-summary";
      summary.textContent = descText;

      const chains = document.createElement("div");
      chains.className = "dag-info-chains";
      const span = document.createElement("span");
      span.append(`包含篇目（${ids.length} 篇）：`);
      span.append(makeJumpButtons(ids));
      chains.append(span);
      infoEl.replaceChildren(top, summary, chains);
    };

    const highlightNode = (id, updateInfo) => {
      const upSet = getUpstream(id);
      const downSet = new Set(graph.nodes[id]?.next || []);
      const upScope = new Set(upSet);
      upScope.add(id);

      for (const [nid, el] of nodeEls) {
        if (nid === id) el.dataset.state = "active";
        else if (upSet.has(nid)) el.dataset.state = "up";
        else if (downSet.has(nid)) el.dataset.state = "down";
        else el.dataset.state = "dim";
      }
      for (const el of edgeEls) {
        const u = el.dataset.from;
        const v = el.dataset.to;
        let state = "dim";
        if (upSet.has(u) && upScope.has(v)) state = "up";
        else if (u === id && downSet.has(v)) state = "down";
        el.dataset.state = state;
        setEdgeMarker(el, state);
        if (state !== "dim") el.parentNode.append(el);
      }
      if (updateInfo) renderNodeInfo(id, upSet, downSet);
    };

    const applyPreset = val => {
      activePreset = val;
      lockedId = null;
      if (!val) {
        clearVisualState();
        if (infoEl) infoEl.innerHTML = defaultHintHtml;
        return;
      }
      const [kind, key] = val.split(":");
      const meta = kind === "track" ? graph.tracks[key] : graph.groups[key];
      if (!meta) return;
      const mainSet = new Set(meta.ids);
      const extraUp = new Set();
      for (const id of meta.ids) {
        for (const r of getUpstream(id)) {
          if (!mainSet.has(r)) extraUp.add(r);
        }
      }
      const allActive = new Set([...mainSet, ...extraUp]);
      for (const [nid, el] of nodeEls) {
        if (mainSet.has(nid)) el.dataset.state = "preset";
        else if (extraUp.has(nid)) el.dataset.state = "up";
        else el.dataset.state = "dim";
      }
      for (const el of edgeEls) {
        const u = el.dataset.from;
        const v = el.dataset.to;
        let state = "dim";
        if (mainSet.has(u) && mainSet.has(v)) state = "down";
        else if (allActive.has(u) && allActive.has(v)) state = "up";
        el.dataset.state = state;
        setEdgeMarker(el, state);
      }
      renderPresetInfo(meta.title, meta.summary, meta.ids);
    };

    const lockNode = id => {
      if (lockedId === id) {
        lockedId = null;
        if (activePreset) applyPreset(activePreset);
        else {
          clearVisualState();
          if (infoEl) infoEl.innerHTML = defaultHintHtml;
        }
        return;
      }
      lockedId = id;
      activePreset = "";
      if (presetSelect) presetSelect.value = "";
      highlightNode(id, true);
    };

    const applyZoom = next => {
      zoom = Math.max(85, Math.min(180, next));
      dagSvg.style.width = `${zoom}%`;
      dagSvg.style.minWidth = `${Math.round((720 * zoom) / 100)}px`;
      if (zoomValEl) zoomValEl.textContent = `${zoom}%`;
    };

    const resetAll = () => {
      lockedId = null;
      activePreset = "";
      if (presetSelect) presetSelect.value = "";
      clearVisualState();
      applyZoom(100);
      if (infoEl) infoEl.innerHTML = defaultHintHtml;
    };

    for (const [id, el] of nodeEls) {
      el.addEventListener("mouseenter", () => {
        if (!lockedId && !activePreset) highlightNode(id, false);
      });
      el.addEventListener("mouseleave", () => {
        if (!lockedId && !activePreset) clearVisualState();
      });
      el.addEventListener("click", e => {
        e.stopPropagation();
        lockNode(id);
      });
      el.addEventListener("dblclick", e => {
        e.stopPropagation();
        const href = el.dataset.href;
        if (href) location.href = href;
      });
      el.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          lockNode(id);
        }
      });
    }

    dagSvg.addEventListener("click", e => {
      if (e.target === dagSvg && (lockedId || activePreset)) resetAll();
    });
    if (presetSelect) presetSelect.onchange = () => applyPreset(presetSelect.value);
    if (zoomInBtn) zoomInBtn.onclick = () => applyZoom(zoom + 20);
    if (zoomOutBtn) zoomOutBtn.onclick = () => applyZoom(zoom - 15);
    if (resetBtn) resetBtn.onclick = resetAll;

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !$("#finder")?.open && !$("#mobile")?.open && (lockedId || activePreset)) {
        resetAll();
      }
    });
  }

  /* Global search modal (⌘K / Ctrl+K / '/') */
  const finder = $("#finder"), query = $("#q"), results = $("#results"), hint = $("#hint");
  const norm = s => String(s || "").normalize("NFKC").toLowerCase().replace(/[\s·\-_.，、/]/gu, "");
  const prepare = rows => rows.map(row => {
    const [url, chapter, title, desc, kind = "索引"] = row;
    return { url, chapter, title, desc: desc || "", kind, keys: [title, chapter, desc || ""].map(norm) };
  });
  let entries = prepare(window.AIDiyIndex || $$("#drawer nav a").map(a =>
    [a.getAttribute("href").slice(root.length), a.textContent.trim(), a.textContent.trim(), "", "页面"]));
  let loading = false;
  function retryIndex() {
    if (window.AIDiyIndex || loading) return;
    loading = true;
    const script = document.createElement("script");
    script.src = root + "assets/search-index.js";
    script.onload = script.onerror = () => {
      loading = false;
      if (window.AIDiyIndex) entries = prepare(window.AIDiyIndex);
      if (finder && finder.open) filterSearch();
      script.remove();
    };
    document.head.append(script);
  }
  const hot = ["CS336", "vLLM", "SGLang", "AlphaFold", "RAG", "Agent", "Scaling Laws", "MLIR"];
  let pos = 0;
  function pick(n) {
    if (!results || !query) return;
    const all = results.children;
    if (!all.length) return;
    all[pos]?.classList.remove("pick");
    pos = (n + all.length) % all.length;
    all[pos].classList.add("pick");
    all[pos].scrollIntoView({ block: "nearest" });
    query.setAttribute("aria-activedescendant", all[pos].id);
  }
  function filterSearch() {
    if (!results || !query || !hint) return;
    const raw = query.value.trim();
    const words = raw.split(/\s+/).map(norm).filter(Boolean);
    results.replaceChildren();
    query.removeAttribute("aria-activedescendant");
    if (!words.length) {
      hint.textContent = "常用检索词（支持领域、课程、论文、域名或中英文术语）";
      hot.forEach(w => {
        const a = document.createElement("a");
        a.href = "#";
        const head = document.createElement("div");
        head.className = "hit-head";
        const title = document.createElement("span");
        title.className = "hit-title";
        title.textContent = w;
        head.append(title);
        a.append(head);
        a.onclick = e => { e.preventDefault(); query.value = w; filterSearch(); query.focus(); };
        results.append(a);
      });
    } else {
      const found = [];
      for (const e of entries) {
        let score = 0;
        for (const word of words) {
          const i = e.keys.findIndex(k => k.includes(word));
          if (i < 0) { score = 0; break; }
          score += [40, 22, 12][i] + (e.keys[i].startsWith(word) ? 6 : 0) + (e.keys[i] === word ? 22 : 0);
        }
        if (score) found.push({ ...e, score });
      }
      found.sort((a, b) => b.score - a.score);
      const shown = found.slice(0, 60);
      hint.textContent = found.length
        ? `找到 ${found.length} 条结果${found.length > shown.length ? `（显示前 ${shown.length} 条）` : ""}`
        : "没有匹配条目，请尝试更短的关键词、英文缩写或域名。";
      const lowerRaw = raw.toLowerCase();
      for (const e of shown) {
        const a = document.createElement("a");
        a.href = root + e.url;
        const head = document.createElement("div");
        head.className = "hit-head";
        const title = document.createElement("span");
        title.className = "hit-title";
        title.textContent = e.title;
        const kind = document.createElement("span");
        kind.className = "hit-kind";
        kind.textContent = e.kind;
        head.append(title, kind);
        const small = document.createElement("small");
        const idx = e.desc.toLowerCase().indexOf(lowerRaw);
        const start = idx >= 0 ? Math.max(0, idx - 16) : 0;
        const snippet = (start ? "…" : "") + e.desc.slice(start, start + 68) + (e.desc.length > start + 68 ? "…" : "");
        small.textContent = e.title === e.chapter ? snippet : (e.chapter + (snippet ? " · " + snippet : ""));
        a.append(head, small);
        a.onclick = () => finder.close();
        results.append(a);
      }
    }
    Array.from(results.children).forEach((a, i) => { a.id = "hit-" + i; });
    if (!window.AIDiyIndex) hint.textContent = loading ? "正在加载搜索索引…" : "全文索引未载入，可按目录标题检索。";
    pos = 0;
    results.scrollTop = 0;
    pick(0);
  }
  const openSearch = () => {
    if (!finder || finder.open) return;
    if (mobile && mobile.open) mobile.close();
    finder.showModal();
    query.value = "";
    retryIndex();
    filterSearch();
    query.focus();
  };
  if (finder && query) {
    query.oninput = filterSearch;
    query.onkeydown = e => {
      if (e.isComposing || e.keyCode === 229) return;
      if (["ArrowDown", "ArrowUp", "Enter"].includes(e.key)) {
        e.preventDefault();
        if (e.key === "Enter") results.children[pos]?.click();
        else pick(pos + (e.key === "ArrowDown" ? 1 : -1));
      } else if (e.key === "Escape") {
        e.preventDefault();
        finder.close();
      }
    };
    const searchBtn = $("#search");
    if (searchBtn) searchBtn.onclick = openSearch;
    $$("[data-open-search]").forEach(btn => { btn.onclick = openSearch; });
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
      const keys = $("#search .search-keys");
      if (keys) keys.innerHTML = "<kbd>Ctrl</kbd><kbd>K</kbd>";
    }
    document.addEventListener("keydown", e => {
      if (e.isComposing || e.keyCode === 229 || (e.target instanceof Element && e.target.matches("input,textarea,select,[contenteditable]"))) return;
      if (e.key === "/" || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        openSearch();
      }
    });
  }
  for (const d of [finder, mobile].filter(Boolean)) {
    d.addEventListener("click", e => {
      const r = d.getBoundingClientRect();
      if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
        d.close();
      }
    });
  }

  /* Unified minimal monochrome table filter */
  const form = $("form.filter-form[data-table-filter]");
  if (form) {
    const mode = form.dataset.tableFilter;
    const areaSelect = form.elements.namedItem("area");
    const kindSelect = form.elements.namedItem("kind");
    const langCheck = form.elements.namedItem("lang");
    const textInput = form.elements.namedItem("text");
    const countEl = $("#count");
    const emptyEl = $("[data-filter-empty]");

    const areas = $$(".filter-group").map(area => {
      const h = area.querySelector("h2[id]");
      const id = h ? h.id : "";
      const subs = $$(".catalog-list", area);
      return {
        area,
        code: area.dataset.code || "",
        tocLinks: id ? $$(`a[href="#${CSS.escape(id)}"]`).filter(a => !area.contains(a)) : [],
        subs: subs.length
          ? subs.map(list => {
              const title = list.querySelector("h3")?.textContent || "";
              return {
                list,
                n: list.dataset.n || "",
                rows: $$("tr[data-row]", list).map(tr => ({
                  tr,
                  type: tr.dataset.type || "",
                  lang: tr.dataset.lang || "",
                  url: tr.dataset.url || "",
                  text: (title + " " + tr.textContent + " " + (tr.dataset.host || "")).toLowerCase()
                }))
              };
            })
          : [{
              list: null,
              n: "",
              rows: $$("tr[data-row]", area).map(tr => ({
                tr,
                type: tr.dataset.type || "",
                lang: tr.dataset.lang || "",
                url: tr.dataset.url || "",
                text: (tr.textContent + " " + (tr.dataset.host || "")).toLowerCase()
              }))
            }]
      };
    });

    const updateFilter = () => {
      const areaVal = areaSelect ? areaSelect.value : "";
      const kindVal = kindSelect ? kindSelect.value : "";
      const zhOnly = langCheck ? langCheck.checked : false;
      const qWords = textInput ? textInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean) : [];
      const groupCode = areaVal.startsWith("group:") ? areaVal.slice(6) : "";
      const chapterId = groupCode ? "" : areaVal;

      let count = 0;
      let chaptersMatched = 0;
      const uniqueUrls = new Set();

      for (const g of areas) {
        let gCount = 0;
        const groupOk = !groupCode || g.code === groupCode;
        for (const sub of g.subs) {
          let sCount = 0;
          const chOk = groupOk && (!chapterId || sub.n === chapterId);
          for (const item of sub.rows) {
            const ok = chOk
              && (!kindVal || item.type === kindVal)
              && (!zhOnly || item.lang === "中")
              && (!qWords.length || qWords.every(w => item.text.includes(w)));
            item.tr.hidden = !ok;
            if (ok) {
              sCount++;
              if (item.url) uniqueUrls.add(item.url);
            }
          }
          if (sub.list) sub.list.hidden = sCount === 0;
          if (sCount > 0 && sub.n) chaptersMatched++;
          gCount += sCount;
        }
        g.area.hidden = gCount === 0;
        g.tocLinks.forEach(a => { a.hidden = g.area.hidden; });
        count += gCount;
      }

      if (areaVal || kindVal || zhOnly || qWords.length) revealAllPending();

      if (countEl) {
        if (!count) {
          countEl.textContent = "没有匹配条目，请尝试清除筛选或缩短关键词。";
        } else if (mode === "catalog") {
          countEl.textContent = `共 ${chaptersMatched} 篇 · ${count} 条资源（${uniqueUrls.size} 个独立链接）`;
        } else if (mode === "glossary") {
          countEl.textContent = `共 ${count} 条术语`;
        } else {
          countEl.textContent = `共 ${count} 条资源`;
        }
      }
      if (emptyEl) emptyEl.hidden = count > 0;

      if (mode === "catalog" && location.protocol !== "file:") {
        const params = new URLSearchParams();
        if (areaVal) params.set("area", areaVal);
        if (kindVal) params.set("kind", kindVal);
        if (zhOnly) params.set("lang", "中");
        if (textInput && textInput.value.trim()) params.set("text", textInput.value.trim());
        const qs = params.toString();
        history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
      }
      window.dispatchEvent(new Event("resize"));
    };

    if (mode === "catalog") {
      for (const [key, value] of new URLSearchParams(location.search)) {
        if (key === "lang" && langCheck) langCheck.checked = value === "中";
        else if (["area", "kind", "text"].includes(key)) {
          const field = form.elements.namedItem(key);
          if (field) field.value = value;
        }
      }
    }

    form.onsubmit = e => e.preventDefault();
    form.oninput = updateFilter;
    form.onchange = updateFilter;
    form.onreset = () => setTimeout(updateFilter, 0);
    window.addEventListener("pageshow", updateFilter);
    updateFilter();
  }

  /* Monochrome Diffusing Stars Canvas + Click 4-Point Starburst Diffusion */
  const canvas = $("#ambient");
  if (canvas && !reducedMotion.matches) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const isHome = document.body.classList.contains("is-home");
      const speedScale = isHome ? 1.0 : 0.48;
      const intensity = isHome ? 1.0 : 0.64;
      let w = 0, h = 0, dpr = 1, rafId = 0, lastTs = 0;

      const emitters = [];
      const ambientStars = [];
      const burstStars = [];

      const smoothstep = t => {
        const c = Math.max(0, Math.min(1, t));
        return c * c * (3 - 2 * c);
      };

      const drawStar = (x, y, r, angle, alpha, rgb, shaped) => {
        if (alpha <= 0.002 || r <= 0.2) return;
        ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(4)})`;
        if (!shaped || r < 1.9) {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        const inner = r * 0.24;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(inner * 0.55, -inner * 0.55, r, 0);
        ctx.quadraticCurveTo(inner * 0.55, inner * 0.55, 0, r);
        ctx.quadraticCurveTo(-inner * 0.55, inner * 0.55, -r, 0);
        ctx.quadraticCurveTo(-inner * 0.55, -inner * 0.55, 0, -r);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const spawnAmbientStar = (prewarm = false) => {
        const em = emitters[Math.floor(Math.random() * emitters.length)];
        const angle = Math.random() * Math.PI * 2;
        const speed = (10 + Math.random() * 24) * speedScale;
        const maxLife = 6.5 + Math.random() * 8.5;
        const shaped = Math.random() < 0.38;
        const baseR = shaped ? (2.4 + Math.random() * 3.1) : (0.75 + Math.random() * 1.15);
        const startDist = 6 + Math.random() * 26;
        const life = prewarm ? Math.random() * maxLife : 0;
        const dist = startDist + speed * life;
        return {
          originX: em.x,
          originY: em.y,
          angle,
          curl: (Math.random() - 0.5) * 0.14,
          speed,
          dist,
          life,
          maxLife,
          baseR,
          shaped,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.45 * speedScale,
          twinklePhase: Math.random() * Math.PI * 2
        };
      };

      const seedAmbient = () => {
        emitters.length = 0;
        emitters.push(
          { x: w * 0.84, y: h * 0.24 },
          { x: w * 0.14, y: h * 0.72 },
          { x: w * 0.78, y: h * 0.78 },
          { x: w * 0.42, y: h * 0.16 }
        );
        ambientStars.length = 0;
        const targetCount = isHome
          ? Math.min(60, Math.max(34, Math.floor((w * h) / 23000)))
          : Math.min(38, Math.max(22, Math.floor((w * h) / 36000)));
        for (let i = 0; i < targetCount; i++) {
          ambientStars.push(spawnAmbientStar(true));
        }
      };

      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        seedAmbient();
      };

      const spawnStarburst = (x, y) => {
        if (burstStars.length > 96) burstStars.splice(0, 24);
        const now = performance.now();
        const count = 16;
        for (let i = 0; i < count; i++) {
          const baseAngle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.34;
          const shaped = i % 3 !== 2;
          const maxDist = 42 + Math.random() * 108;
          const r = shaped ? (2.6 + Math.random() * 4.2) : (0.9 + Math.random() * 1.1);
          burstStars.push({
            x,
            y,
            angle: baseAngle,
            maxDist,
            r,
            shaped,
            rot0: Math.random() * Math.PI,
            rotDelta: (Math.random() - 0.5) * Math.PI * 1.4,
            born: now + Math.random() * 45,
            duration: 980 + Math.random() * 480
          });
        }
      };

      document.addEventListener("click", e => {
        if (document.hidden || reducedMotion.matches) return;
        if (e.target instanceof Element && e.target.closest("a,button,input,select,summary,label,dialog,.dag-node")) return;
        spawnStarburst(e.clientX, e.clientY);
      });

      const frame = ts => {
        rafId = requestAnimationFrame(frame);
        if (document.hidden) { lastTs = ts; return; }
        const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
        lastTs = ts;

        const isDark = html.dataset.theme === "dark";
        const rgb = isDark ? "244,244,244" : "24,24,24";
        ctx.clearRect(0, 0, w, h);

        /* Ambient diffusing 4-point stars & starlight dust */
        const baseAlpha = (isDark ? 0.22 : 0.13) * intensity;
        for (let i = 0; i < ambientStars.length; i++) {
          const s = ambientStars[i];
          s.life += dt;
          if (s.life >= s.maxLife) {
            ambientStars[i] = spawnAmbientStar(false);
            continue;
          }
          const p = s.life / s.maxLife;
          s.dist += s.speed * dt * (1 - p * 0.35);
          s.angle += s.curl * dt * speedScale;
          s.rot += s.vRot * dt;

          const x = s.originX + Math.cos(s.angle) * s.dist;
          const y = s.originY + Math.sin(s.angle) * s.dist;
          const fadeIn = smoothstep(p / 0.18);
          const fadeOut = 1 - smoothstep((p - 0.58) / 0.42);
          const twinkle = 0.72 + 0.28 * Math.sin(ts * 0.0014 * speedScale + s.twinklePhase);
          const alpha = baseAlpha * fadeIn * fadeOut * twinkle;
          const radius = s.baseR * (0.78 + 0.38 * smoothstep(p));
          drawStar(x, y, radius, s.rot, alpha, rgb, s.shaped);
        }

        /* Click starburst radiating 4-point stars (cubic-out deceleration) */
        const burstBase = isDark ? 0.42 : 0.28;
        for (let i = burstStars.length - 1; i >= 0; i--) {
          const b = burstStars[i];
          const elapsed = ts - b.born;
          if (elapsed < 0) continue;
          const p = elapsed / b.duration;
          if (p >= 1) { burstStars.splice(i, 1); continue; }
          const easeOut = 1 - Math.pow(1 - p, 3);
          const dist = 6 + easeOut * b.maxDist;
          const x = b.x + Math.cos(b.angle) * dist;
          const y = b.y + Math.sin(b.angle) * dist;
          const fadeIn = smoothstep(p / 0.08);
          const fadeOut = 1 - smoothstep((p - 0.32) / 0.68);
          const alpha = burstBase * fadeIn * fadeOut;
          const r = b.r * (1.05 - 0.35 * p);
          const rot = b.rot0 + b.rotDelta * easeOut;
          drawStar(x, y, r, rot, alpha, rgb, b.shaped);
        }
      };

      const start = () => {
        if (rafId || reducedMotion.matches) return;
        lastTs = 0;
        rafId = requestAnimationFrame(frame);
      };
      const stop = () => {
        if (!rafId) return;
        cancelAnimationFrame(rafId);
        rafId = 0;
      };

      resize();
      window.addEventListener("resize", resize, { passive: true });
      document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
      reducedMotion.addEventListener("change", e => {
        if (e.matches) { stop(); canvas.classList.remove("ready"); }
        else { start(); canvas.classList.add("ready"); }
      });
      start();
      requestAnimationFrame(() => canvas.classList.add("ready"));
    }
  }
})();
