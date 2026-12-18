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

  /* Interactive 7-Domain Swimlane Knowledge Map (read/atlas.html) */
  const atlasBoard = $("#atlasBoard");
  const dagDataEl = $("#atlas-graph-data");
  if (atlasBoard && dagDataEl) {
    const SVG_NS = "http://www.w3.org/2000/svg";
    const graph = JSON.parse(dagDataEl.textContent);
    const edgesBg = $("#atlasEdgesBg");
    const edgesFg = $("#atlasEdgesFg");
    const bgLayer = edgesBg?.querySelector(".edges-layer");
    const fgLayer = edgesFg?.querySelector(".edges-layer");
    const presetSelect = $("#dagPreset");
    const skeletonCheck = $("#dagSkeleton");
    const resetBtn = $("#dagReset");
    const focusEl = $("#dagFocus");
    const nodeEls = new Map($$(".lane-node", atlasBoard).map(el => [el.dataset.id, el]));
    const laneBtns = new Map($$(".lane-label", atlasBoard).map(el => [el.dataset.laneGroup, el]));
    const defaultHintHtml = '<p class="dag-hint">悬停任意篇目预览上下游先修连线 · 点击固定聚焦局部流图 · 双击直达本篇 · 按 <code>Esc</code> 重置</p>';

    let lockedId = null;
    let hoverId = null;
    let activePreset = "";
    let activeEdges = [];
    let boxes = new Map();
    let boardW = 0;
    let boardH = 0;
    let rafRedraw = 0;

    const measureBoard = () => {
      const rect = atlasBoard.getBoundingClientRect();
      boardW = Math.max(1, Math.round(rect.width));
      boardH = Math.max(1, Math.round(rect.height));
      const vb = `0 0 ${boardW} ${boardH}`;
      if (edgesBg) edgesBg.setAttribute("viewBox", vb);
      if (edgesFg) edgesFg.setAttribute("viewBox", vb);
      boxes = new Map();
      for (const [id, el] of nodeEls) {
        const r = el.getBoundingClientRect();
        boxes.set(id, {
          left: r.left - rect.left,
          right: r.right - rect.left,
          top: r.top - rect.top,
          bottom: r.bottom - rect.top,
          cx: (r.left + r.right) / 2 - rect.left,
          cy: (r.top + r.bottom) / 2 - rect.top,
          w: r.width,
          h: r.height
        });
      }
    };

    const drawEdgeList = (layer, edgeList) => {
      if (!layer) return;
      layer.replaceChildren();
      if (!edgeList.length || !boardW || !boxes.size) return;

      const items = [];
      const outPorts = new Map();
      const inPorts = new Map();
      const pushPort = (map, key, item) => {
        let arr = map.get(key);
        if (!arr) { arr = []; map.set(key, arr); }
        arr.push(item);
      };

      for (const edge of edgeList) {
        const uBox = boxes.get(edge.u);
        const vBox = boxes.get(edge.v);
        if (!uBox || !vBox) continue;
        let dir = "down";
        if (Math.abs(uBox.top - vBox.top) < 12) dir = "same";
        else if (uBox.top >= vBox.bottom - 2) dir = "up";

        const outSide = dir === "down" ? "bottom" : "top";
        const inSide = dir === "up" ? "bottom" : "top";
        const item = { u: edge.u, v: edge.v, kind: edge.kind, dir, uBox, vBox, outSide, inSide };
        items.push(item);
        pushPort(outPorts, `${edge.u}:${outSide}`, item);
        pushPort(inPorts, `${edge.v}:${inSide}`, item);
      }

      const sortOut = arr => {
        arr.sort((a, b) => {
          if (a.dir === "same" && b.dir === "same") {
            const aRight = a.vBox.cx >= a.uBox.cx;
            const bRight = b.vBox.cx >= b.uBox.cx;
            if (aRight !== bRight) return aRight ? 1 : -1;
            return b.vBox.cx - a.vBox.cx;
          }
          return a.vBox.cx - b.vBox.cx;
        });
      };
      const sortIn = arr => {
        arr.sort((a, b) => {
          if (a.dir === "same" && b.dir === "same") {
            const aFromLeft = a.uBox.cx <= a.vBox.cx;
            const bFromLeft = b.uBox.cx <= b.vBox.cx;
            if (aFromLeft !== bFromLeft) return aFromLeft ? -1 : 1;
            return b.uBox.cx - a.uBox.cx;
          }
          return a.uBox.cx - b.uBox.cx;
        });
      };

      for (const arr of outPorts.values()) sortOut(arr);
      for (const arr of inPorts.values()) sortIn(arr);

      const portX = (box, arr, item) => {
        const total = arr.length;
        if (total <= 1) return box.cx;
        const idx = arr.indexOf(item);
        const pad = Math.min(18, box.w * 0.2);
        const span = Math.max(0, box.w - pad * 2);
        return box.left + pad + (span * idx) / (total - 1);
      };

      const frag = document.createDocumentFragment();
      for (const item of items) {
        const uX = portX(item.uBox, outPorts.get(`${item.u}:${item.outSide}`), item);
        const vX = portX(item.vBox, inPorts.get(`${item.v}:${item.inSide}`), item);
        let d = "";
        if (item.dir === "same") {
          const dx = Math.abs(vX - uX);
          const lift = Math.min(18, 9.5 + dx * 0.014);
          const topY = Math.min(item.uBox.top, item.vBox.top);
          const uY = item.uBox.top - 1;
          const vY = item.vBox.top - 2;
          const cY = topY - lift;
          const c1X = uX + (vX - uX) * 0.14;
          const c2X = vX - (vX - uX) * 0.14;
          d = `M${uX.toFixed(1)} ${uY.toFixed(1)} C${c1X.toFixed(1)} ${cY.toFixed(1)}, ${c2X.toFixed(1)} ${cY.toFixed(1)}, ${vX.toFixed(1)} ${vY.toFixed(1)}`;
        } else if (item.dir === "down") {
          const uY = item.uBox.bottom + 1;
          const vY = item.vBox.top - 2;
          const dy = Math.max(8, vY - uY);
          const bend = Math.min(54, Math.max(14, dy * 0.44));
          d = `M${uX.toFixed(1)} ${uY.toFixed(1)} C${uX.toFixed(1)} ${(uY + bend).toFixed(1)}, ${vX.toFixed(1)} ${(vY - bend).toFixed(1)}, ${vX.toFixed(1)} ${vY.toFixed(1)}`;
        } else {
          const uY = item.uBox.top - 1;
          const vY = item.vBox.bottom + 2;
          const dy = Math.max(8, uY - vY);
          const bend = Math.min(54, Math.max(14, dy * 0.44));
          d = `M${uX.toFixed(1)} ${uY.toFixed(1)} C${uX.toFixed(1)} ${(uY - bend).toFixed(1)}, ${vX.toFixed(1)} ${(vY + bend).toFixed(1)}, ${vX.toFixed(1)} ${vY.toFixed(1)}`;
        }

        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        path.setAttribute("class", `dag-edge dag-edge-${item.kind}`);
        const marker = item.kind === "skel"
          ? "url(#dag-arrow-skel)"
          : item.kind === "up"
            ? "url(#dag-arrow-up)"
            : "url(#dag-arrow-down)";
        path.setAttribute("marker-end", marker);
        frag.append(path);
      }
      layer.append(frag);
    };

    const renderSkeleton = () => {
      if (!bgLayer) return;
      if (skeletonCheck?.checked) {
        drawEdgeList(bgLayer, graph.hasseEdges.map(([u, v]) => ({ u, v, kind: "skel" })));
      } else {
        bgLayer.replaceChildren();
      }
    };

    const redrawAllEdges = () => {
      measureBoard();
      renderSkeleton();
      drawEdgeList(fgLayer, activeEdges);
    };

    const scheduleRedraw = () => {
      if (rafRedraw) return;
      rafRedraw = requestAnimationFrame(() => {
        rafRedraw = 0;
        redrawAllEdges();
      });
    };

    const updateAriaPressed = () => {
      for (const [id, el] of nodeEls) {
        el.setAttribute("aria-pressed", id === lockedId ? "true" : "false");
      }
      const activeGroup = activePreset.startsWith("group:") ? activePreset.slice(6) : "";
      for (const [code, btn] of laneBtns) {
        btn.setAttribute("aria-pressed", code === activeGroup ? "true" : "false");
      }
    };

    const clearVisualState = () => {
      activeEdges = [];
      delete atlasBoard.dataset.hasFocus;
      for (const el of nodeEls.values()) el.removeAttribute("data-state");
      if (fgLayer) fgLayer.replaceChildren();
      updateAriaPressed();
    };

    const makeFocusButton = (targetId, extraClass) => {
      const n = graph.nodes[targetId];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = extraClass ? `focus-item ${extraClass}` : "focus-item";
      const idSpan = document.createElement("span");
      idSpan.className = "focus-item-id";
      idSpan.textContent = n.id;
      const tSpan = document.createElement("span");
      tSpan.textContent = n.title;
      btn.append(idSpan, tSpan);
      btn.onclick = () => lockNode(targetId);
      return btn;
    };

    const renderFocusFlow = id => {
      if (!focusEl) return;
      const n = graph.nodes[id];
      const flow = document.createElement("div");
      flow.className = "focus-flow";

      /* Column 1: Upstream prerequisites */
      const colUp = document.createElement("div");
      colUp.className = "focus-col";
      const headUp = document.createElement("div");
      headUp.className = "focus-col-head up-head";
      headUp.textContent = `上游先修（${n.allAncestors.length}）`;
      colUp.append(headUp);

      if (!n.allAncestors.length) {
        const empty = document.createElement("div");
        empty.className = "focus-empty";
        empty.textContent = "无前置 · 起点专题";
        colUp.append(empty);
      } else {
        const directSet = new Set(n.directRequires);
        if (n.directRequires.length) {
          const sub = document.createElement("div");
          sub.className = "focus-subhead";
          sub.textContent = "直接先修";
          const list = document.createElement("div");
          list.className = "focus-list";
          for (const rid of [...n.directRequires].sort()) {
            list.append(makeFocusButton(rid, "is-direct"));
          }
          colUp.append(sub, list);
        }
        const earlier = n.allAncestors
          .filter(aid => !directSet.has(aid))
          .sort((a, b) => (graph.nodes[a].depth - graph.nodes[b].depth) || a.localeCompare(b));
        if (earlier.length) {
          const sub = document.createElement("div");
          sub.className = "focus-subhead";
          sub.textContent = "更早基础";
          const list = document.createElement("div");
          list.className = "focus-list";
          for (const aid of earlier) {
            list.append(makeFocusButton(aid, ""));
          }
          colUp.append(sub, list);
        }
      }

      /* Arrow 1 */
      const arrowUp = document.createElement("div");
      arrowUp.className = "focus-arrow is-up";
      arrowUp.setAttribute("aria-hidden", "true");
      arrowUp.textContent = "→";

      /* Column 2: Focused node detail */
      const colCenter = document.createElement("div");
      colCenter.className = "focus-col focus-col-center";
      const headCenter = document.createElement("div");
      headCenter.className = "focus-col-head";
      headCenter.textContent = `当前聚焦 · ${n.groupTitle}`;
      const title = document.createElement("h3");
      title.className = "focus-title";
      title.textContent = `${n.id} ${n.title}`;
      const summary = document.createElement("p");
      summary.className = "focus-summary";
      summary.textContent = n.summary;
      colCenter.append(headCenter, title, summary);

      if (n.scope && n.scope.length) {
        const scope = document.createElement("p");
        scope.className = "focus-scope";
        scope.textContent = `涵盖议题：${n.scope.join("、")}`;
        colCenter.append(scope);
      }

      const actions = document.createElement("div");
      actions.className = "focus-actions";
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
      colCenter.append(actions);

      /* Arrow 2 */
      const arrowDown = document.createElement("div");
      arrowDown.className = "focus-arrow is-down";
      arrowDown.setAttribute("aria-hidden", "true");
      arrowDown.textContent = "→";

      /* Column 3: Direct downstream dependents */
      const colDown = document.createElement("div");
      colDown.className = "focus-col";
      const headDown = document.createElement("div");
      headDown.className = "focus-col-head down-head";
      headDown.textContent = `后续延伸（${n.directDependents.length}）`;
      colDown.append(headDown);

      if (!n.directDependents.length) {
        const empty = document.createElement("div");
        empty.className = "focus-empty";
        empty.textContent = "终末专题";
        colDown.append(empty);
      } else {
        const list = document.createElement("div");
        list.className = "focus-list";
        for (const did of [...n.directDependents].sort()) {
          list.append(makeFocusButton(did, "is-down"));
        }
        colDown.append(list);
      }

      flow.append(colUp, arrowUp, colCenter, arrowDown, colDown);
      focusEl.replaceChildren(flow);
    };

    const renderPresetStrip = (titleText, descText, ids) => {
      if (!focusEl) return;
      const strip = document.createElement("div");
      strip.className = "preset-strip";

      const head = document.createElement("div");
      head.className = "preset-head";
      const title = document.createElement("span");
      title.className = "preset-title";
      title.textContent = `${titleText}（${ids.length} 篇）`;
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "text-btn";
      clearBtn.textContent = "重置视角";
      clearBtn.onclick = resetAll;
      head.append(title, clearBtn);

      const desc = document.createElement("p");
      desc.className = "preset-desc";
      desc.textContent = descText;

      const links = document.createElement("div");
      links.className = "preset-links";
      for (const cid of ids) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dag-jump";
        btn.textContent = `${cid} ${graph.nodes[cid].title}`;
        btn.onclick = () => lockNode(cid);
        links.append(btn);
      }

      strip.append(head, desc, links);
      focusEl.replaceChildren(strip);
    };

    const highlightNode = (id, showFlow) => {
      const n = graph.nodes[id];
      if (!n) return;
      const upSet = new Set(n.allAncestors);
      const upScope = new Set(upSet);
      upScope.add(id);
      const downSet = new Set(n.directDependents);

      atlasBoard.dataset.hasFocus = "1";
      for (const [nid, el] of nodeEls) {
        if (nid === id) el.dataset.state = "active";
        else if (upSet.has(nid)) el.dataset.state = "up";
        else if (downSet.has(nid)) el.dataset.state = "down";
        else el.dataset.state = "dim";
      }

      const edges = [];
      const coveredDown = new Set();
      for (const [u, v] of graph.hasseEdges) {
        if (upSet.has(u) && upScope.has(v)) {
          edges.push({ u, v, kind: "up" });
        } else if ((u === id || downSet.has(u)) && downSet.has(v)) {
          edges.push({ u, v, kind: "down" });
          coveredDown.add(v);
        }
      }
      for (const v of downSet) {
        if (!coveredDown.has(v)) edges.push({ u: id, v, kind: "down" });
      }

      activeEdges = edges;
      measureBoard();
      drawEdgeList(fgLayer, activeEdges);
      updateAriaPressed();
      if (showFlow) renderFocusFlow(id);
    };

    const applyPreset = val => {
      activePreset = val;
      lockedId = null;
      hoverId = null;
      if (presetSelect && presetSelect.value !== val) presetSelect.value = val;
      if (!val) {
        clearVisualState();
        if (focusEl) focusEl.innerHTML = defaultHintHtml;
        return;
      }
      const [kind, key] = val.split(":");
      const meta = kind === "track" ? graph.tracks[key] : graph.groups[key];
      if (!meta) return;

      const mainSet = new Set(meta.ids);
      const extraUp = new Set();
      for (const cid of meta.ids) {
        for (const anc of graph.nodes[cid].allAncestors) {
          if (!mainSet.has(anc)) extraUp.add(anc);
        }
      }

      atlasBoard.dataset.hasFocus = "1";
      for (const [nid, el] of nodeEls) {
        if (mainSet.has(nid)) el.dataset.state = "preset";
        else if (extraUp.has(nid)) el.dataset.state = "up";
        else el.dataset.state = "dim";
      }

      const edges = [];
      for (const [u, v] of graph.hasseEdges) {
        if (mainSet.has(u) && mainSet.has(v)) {
          edges.push({ u, v, kind: "preset" });
        } else if (extraUp.has(u) && (extraUp.has(v) || mainSet.has(v))) {
          edges.push({ u, v, kind: "up" });
        }
      }

      activeEdges = edges;
      measureBoard();
      drawEdgeList(fgLayer, activeEdges);
      updateAriaPressed();
      renderPresetStrip(meta.title, meta.summary, meta.ids);
    };

    const lockNode = id => {
      if (lockedId === id) {
        resetAll();
        return;
      }
      lockedId = id;
      hoverId = null;
      activePreset = "";
      if (presetSelect) presetSelect.value = "";
      highlightNode(id, true);
    };

    const resetAll = () => {
      lockedId = null;
      hoverId = null;
      activePreset = "";
      if (presetSelect) presetSelect.value = "";
      clearVisualState();
      if (focusEl) focusEl.innerHTML = defaultHintHtml;
    };

    for (const [id, el] of nodeEls) {
      el.addEventListener("mouseenter", () => {
        if (!lockedId && !activePreset) {
          hoverId = id;
          highlightNode(id, false);
        }
      });
      el.addEventListener("mouseleave", () => {
        if (!lockedId && !activePreset && hoverId === id) {
          hoverId = null;
          clearVisualState();
        }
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
    }

    for (const [code, btn] of laneBtns) {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const next = `group:${code}`;
        applyPreset(activePreset === next ? "" : next);
      });
    }

    atlasBoard.addEventListener("click", e => {
      if ((e.target === atlasBoard || e.target.id === "atlasLanes") && (lockedId || activePreset)) {
        resetAll();
      }
    });

    if (presetSelect) presetSelect.onchange = () => applyPreset(presetSelect.value);
    if (skeletonCheck) skeletonCheck.onchange = () => { measureBoard(); renderSkeleton(); };
    if (resetBtn) resetBtn.onclick = resetAll;

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !$("#finder")?.open && !$("#mobile")?.open && (lockedId || activePreset)) {
        resetAll();
      }
    });

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(scheduleRedraw).observe(atlasBoard);
    }
    window.addEventListener("resize", scheduleRedraw, { passive: true });
    document.fonts?.ready?.then(scheduleRedraw);
    measureBoard();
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
        if (e.target instanceof Element && e.target.closest("a,button,input,select,summary,label,dialog,.lane-node,.lane-label,.focus-item")) return;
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
