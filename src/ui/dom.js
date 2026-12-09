// ═══ Shared UI DOM & CSS helpers ═══
const FONT_STACK = '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';

export function el(tag, opts, ...children) {
  const node = document.createElement(tag);
  if (opts) {
    if (opts.id) node.id = opts.id;
    if (opts.cls) node.className = opts.cls;
    if (opts.css) node.style.cssText = opts.css;
    if (opts.text !== undefined) node.textContent = opts.text;
    if (opts.html !== undefined) node.innerHTML = opts.html;
    if (opts.title) node.title = opts.title;
    if (opts.type) node.type = opts.type;
    if (opts.href) node.href = opts.href;
    if (opts.target) node.target = opts.target;
    if (opts.rel) node.rel = opts.rel;
    if (opts.placeholder) node.placeholder = opts.placeholder;
    if (opts.value !== undefined) node.value = opts.value;
    if (opts.attrs) for (const [k, v] of Object.entries(opts.attrs)) node.setAttribute(k, v);
    if (opts.on) for (const [ev, fn] of Object.entries(opts.on)) node.addEventListener(ev, fn);
  }
  for (const ch of children) if (ch != null && ch !== false) node.append(ch);
  return node;
}

export function hover(target, over, out) {
  target.addEventListener("mouseenter", () => over(target));
  target.addEventListener("mouseleave", () => out(target));
  return target;
}

hover.props = function props(target, over, out) {
  return hover(
    target,
    () => { for (const k in over) target.style[k] = over[k]; },
    () => { for (const k in over) target.style[k] = out && k in out ? out[k] : ""; },
  );
};

hover.accent = function accent(target, guard) {
  return hover(
    target,
    () => { if (!guard || guard()) { target.style.borderColor = "var(--osu-fav-accent)"; target.style.color = "var(--osu-fav-accent)"; } },
    () => { if (!guard || guard()) { target.style.borderColor = "var(--osu-fav-border)"; target.style.color = "var(--osu-fav-secondary)"; } },
  );
};

export function styledInput(opts) {
  return el("input", {
    ...opts,
    cls: ("olf-inp " + (opts && opts.cls ? opts.cls : "")).trim(),
    on: {
      focus: (e) => (e.target.style.borderColor = "var(--osu-fav-accent)"),
      blur: (e) => (e.target.style.borderColor = "var(--osu-fav-border)"),
      ...(opts && opts.on ? opts.on : {}),
    },
  });
}

export function pinToVisualViewport(target, viewport = window.visualViewport) {
  if (!target || !viewport || typeof viewport.addEventListener !== "function") return () => {};

  const update = () => {
    const width = Math.max(0, Number(viewport.width) || window.innerWidth || 0);
    const height = Math.max(0, Number(viewport.height) || window.innerHeight || 0);
    const left = Math.max(0, Number(viewport.offsetLeft) || 0);
    const top = Math.max(0, Number(viewport.offsetTop) || 0);
    const panelWidth = Math.min(360, width);

    target.style.left = `${left + width - panelWidth}px`;
    target.style.right = "auto";
    target.style.top = `${top}px`;
    target.style.width = `${panelWidth}px`;
    if (height > 0) {
      target.style.height = `${height}px`;
      target.style.maxHeight = `${height}px`;
    }
  };

  viewport.addEventListener("scroll", update, { passive: true });
  viewport.addEventListener("resize", update, { passive: true });
  update();
  return () => {
    viewport.removeEventListener("scroll", update);
    viewport.removeEventListener("resize", update);
  };
}

const PANEL_CSS = [
  "#osu-fav-list::-webkit-scrollbar,#osu-fav-settings::-webkit-scrollbar{width:4px}",
  "#osu-fav-list::-webkit-scrollbar-thumb,#osu-fav-settings::-webkit-scrollbar-thumb{background:var(--osu-fav-border);border-radius:2px}",
  "#osu-fav-list::-webkit-scrollbar-thumb:hover,#osu-fav-settings::-webkit-scrollbar-thumb:hover{background:var(--osu-fav-accent)}",
  "@keyframes osuFavSlideDown{from{max-height:0;opacity:0;overflow:hidden}to{max-height:50px;opacity:1}}",
  "@keyframes osuFavSlideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}",
  "html.osu-fav-panel-open,html.osu-fav-panel-open body{overscroll-behavior-x:none}",
  `#osu-local-fav-panel{position:fixed;top:0;right:0;z-index:100000;width:min(360px,100vw);height:100vh;max-height:100dvh;background:var(--osu-fav-panel-bg);color:var(--osu-fav-text);font-family:${FONT_STACK};font-size:13px;border-left:1px solid var(--osu-fav-border);display:flex;flex-direction:column;overflow:hidden;overscroll-behavior-x:contain;box-shadow:-2px 0 16px rgba(0,0,0,.5)}`,
  "#osu-local-fav-panel .olf-hdr{padding:10px 14px 8px;background:var(--osu-fav-surface);border-bottom:2px solid var(--osu-fav-accent);flex:0 0 auto;min-height:0;max-height:110px;box-sizing:border-box;overflow:hidden;transition:height 160ms ease,padding 160ms ease}",
  "#osu-local-fav-panel .olf-hdr-top{display:flex;align-items:center;gap:8px;margin-bottom:8px;height:34px;min-height:34px;box-sizing:border-box}",
  "#osu-local-fav-panel .olf-icon-btn{background:none;border:1px solid var(--osu-fav-border);color:var(--osu-fav-secondary);cursor:pointer;width:34px;height:34px;min-width:34px;min-height:34px;max-width:34px;max-height:34px;padding:0;border-radius:3px;font-size:13px;flex:0 0 34px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;line-height:1}",
  "#osu-local-fav-panel .olf-search{width:100%;height:40px;min-height:40px;max-height:40px;box-sizing:border-box;padding:6px 10px;background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);border-radius:3px;color:var(--osu-fav-text);font-size:12px;outline:none;display:block}",
  "#osu-local-fav-panel .olf-search:focus,#osu-local-fav-panel .olf-inp:focus{border-color:var(--osu-fav-accent)}",
  "#osu-local-fav-panel .olf-toolbar{display:flex;flex-direction:column;gap:5px;padding:6px 14px;background:var(--osu-fav-surface);border-bottom:1px solid var(--osu-fav-border);flex-shrink:0}",
  "#osu-local-fav-panel .olf-chip-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;align-items:stretch}",
  "#osu-local-fav-panel .olf-chip{font-size:10px;font-weight:500;padding:4px 6px;border:1px solid var(--osu-fav-border);border-radius:3px;background:transparent;cursor:pointer;user-select:none;color:var(--osu-fav-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;box-sizing:border-box;min-width:0;width:100%}",
  "#osu-local-fav-panel .olf-btn{font-size:10px;padding:3px 7px;border:1px solid var(--osu-fav-border);border-radius:3px;background:transparent;color:var(--osu-fav-secondary);cursor:pointer;box-sizing:border-box}",
  "#osu-local-fav-panel .olf-btn:hover{border-color:var(--osu-fav-accent);color:var(--osu-fav-accent)}",
  "#osu-local-fav-panel .olf-btn-full{width:100%;text-align:center;padding:6px}",
  "#osu-local-fav-panel .olf-content{flex:1 1 0%;min-height:0;display:flex;flex-direction:column;overflow:hidden;position:relative}",
  "#osu-fav-list{flex:1 1 0%;min-height:0;overflow-y:auto;padding:4px 0 58px;box-sizing:border-box}",
  "#osu-fav-settings{flex:1 1 0%;min-height:0;overflow-y:auto;display:none;padding-bottom:42px;box-sizing:border-box}",
  "#osu-local-fav-panel .olf-card{display:flex;gap:8px;padding:8px 14px;border-bottom:1px solid #1e1e1e;align-items:center}",
  "#osu-local-fav-panel .olf-card:hover{background:var(--osu-fav-surface)}",
  "#osu-local-fav-panel .olf-cover{position:relative;width:56px;height:42px;border-radius:2px;overflow:hidden;flex-shrink:0;background:var(--osu-fav-surface);display:flex;align-items:center;justify-content:center;cursor:pointer}",
  "#osu-local-fav-panel .olf-cover img{width:100%;height:100%;object-fit:cover;display:block}",
  "#osu-local-fav-panel .osu-fav-dim-overlay{position:absolute;inset:0;background:rgba(51,51,51,var(--osu-fav-idle-dim,0));transition:background 0.15s;pointer-events:none}",
  "#osu-local-fav-panel .osu-fav-preview-btn{position:absolute;inset:0;margin:auto;width:fit-content;height:fit-content;font-size:11px;padding:2px 6px;border:1px solid var(--osu-fav-border);border-radius:2px;background:none;color:var(--osu-fav-secondary);cursor:pointer;text-align:center;line-height:1;opacity:var(--osu-fav-idle-opacity,0.15);transition:opacity 0.15s}",
  "#osu-local-fav-panel .olf-info{flex:1;min-width:0}",
  "#osu-local-fav-panel .osu-fav-title{font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3}",
  "#osu-local-fav-panel .olf-explicit{font-size:7px;color:#f6c243;border:1px solid #f6c243;border-radius:2px;padding:0 3px;margin-left:4px;vertical-align:middle;font-weight:600}",
  "#osu-local-fav-panel .olf-artist-row{font-size:10px;color:var(--osu-fav-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px;display:flex;align-items:center;gap:4px}",
  "#osu-local-fav-panel .osu-fav-fa-badge{font-size:7px;color:#66ccff;border:1px solid #66ccff;border-radius:2px;padding:0 3px;vertical-align:middle;font-weight:600;flex-shrink:0}",
  "#osu-local-fav-panel .olf-meta{display:flex;gap:5px;align-items:center;margin-top:2px}",
  "#osu-local-fav-panel .olf-creator{font-size:10px;color:var(--osu-fav-accent);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:90px}",
  "#osu-local-fav-panel .olf-date-row{display:flex;align-items:center;gap:5px;margin-top:1px}",
  "#osu-local-fav-panel .olf-date{font-size:9px;color:var(--osu-fav-muted-strong);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  "#osu-local-fav-panel .olf-coll-btn{font-size:8px;font-weight:600;padding:1px 5px;border-radius:2px;flex-shrink:0;cursor:pointer;background:transparent;border:1px solid var(--osu-fav-border);color:var(--osu-fav-muted)}",
  "#osu-local-fav-panel .osu-fav-progress-wrap{height:2px;background:var(--osu-fav-border);border-radius:1px;margin-top:3px;overflow:hidden;display:none}",
  "#osu-local-fav-panel .osu-fav-progress-bar{height:100%;width:0%;background:var(--osu-fav-accent);border-radius:1px}",
  "#osu-local-fav-panel .olf-actions{display:flex;flex-direction:column;gap:4px;flex-shrink:0;justify-content:center}",
  "#osu-local-fav-panel .olf-act{font-size:10px;padding:4px 8px;border:1px solid var(--osu-fav-border);border-radius:2px;background:none;color:var(--osu-fav-secondary);cursor:pointer;text-align:center;text-decoration:none;display:block;white-space:nowrap;width:100%;box-sizing:border-box}",
  "#osu-local-fav-panel .olf-act:hover{border-color:var(--osu-fav-accent);color:var(--osu-fav-accent)}",
  "#osu-local-fav-panel .olf-act-del:hover{border-color:#e55;color:#e55}",
  "#osu-fav-nowplaying{display:none;position:relative;align-items:center;border-top:1px solid var(--osu-fav-border);border-bottom:1px solid var(--osu-fav-divider);background:var(--osu-fav-surface);box-shadow:0 -3px 12px rgba(0,0,0,.35);margin-top:0;overflow:hidden;box-sizing:border-box;height:74px!important;min-height:74px!important;max-height:74px!important;flex:0 0 74px!important;padding:8px 12px!important;gap:10px!important}",
  "#osu-fav-nowplaying .osu-fav-np-thumb{position:relative;z-index:2;border-radius:3px;object-fit:cover;background:var(--osu-fav-panel-bg);display:block;flex-shrink:0;border:1px solid rgba(255,255,255,.08);width:54px!important;height:54px!important}",
  "#osu-fav-nowplaying .osu-fav-np-title{color:var(--osu-fav-text-bright);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px!important;line-height:1.3!important}",
  "#osu-fav-nowplaying .osu-fav-np-artist{color:var(--osu-fav-secondary-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11px!important;line-height:1.25!important;margin-top:3px!important}",
  "#osu-fav-nowplaying .osu-fav-np-controls{position:relative;z-index:2;display:flex;align-items:center;flex-shrink:0;gap:5px!important}",
  "#osu-fav-nowplaying .osu-fav-np-btn{background:rgba(17,17,17,.46);border:1px solid var(--osu-fav-border);border-radius:3px;color:var(--osu-fav-secondary);cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:38px!important;height:38px!important;padding:7px!important}",
  "#osu-fav-footer-status{width:100%;box-sizing:border-box;border-top:1px solid var(--osu-fav-border);background:var(--osu-fav-surface);font-size:10px;color:var(--osu-fav-muted-strong);text-align:center;cursor:pointer;user-select:none;overflow:hidden;height:29px!important;min-height:29px!important;max-height:29px!important;padding:6px 14px!important;line-height:15px!important}",
  "#osu-fav-footer-status:hover{color:var(--osu-fav-accent)}",
  "#osu-fav-bottom-bar{position:absolute;left:0;right:0;bottom:0;z-index:20;overflow:hidden;background:var(--osu-fav-surface);box-shadow:0 -3px 12px rgba(0,0,0,.35);box-sizing:border-box;height:auto!important;min-height:0!important;max-height:none!important;padding-bottom:0!important}",
  "#osu-local-fav-panel .olf-sec{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--osu-fav-accent);padding:14px 0 8px}",
  "#osu-local-fav-panel .olf-div{height:1px;background:var(--osu-fav-divider);margin:4px 0}",
  "#osu-local-fav-panel .olf-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0}",
  "#osu-local-fav-panel .olf-row-lbl{font-size:11px;color:var(--osu-fav-text);font-weight:500}",
  "#osu-local-fav-panel .olf-row-sub{font-size:10px;color:var(--osu-fav-muted);margin-top:2px;line-height:1.4}",
  "#osu-local-fav-panel .olf-hint{font-size:10px;color:var(--osu-fav-muted);line-height:1.5;margin-bottom:8px}",
  "#osu-local-fav-panel .olf-inp{width:100%;box-sizing:border-box;padding:6px 10px;background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);border-radius:3px;color:var(--osu-fav-text);font-size:12px;outline:none}",
  "#osu-local-fav-panel .olf-select{background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);border-radius:3px;color:var(--osu-fav-text);font-size:10px;font-family:inherit;padding:4px 6px;cursor:pointer;flex-shrink:0;max-width:150px}",
  "#osu-local-fav-panel .olf-status-row{display:flex;align-items:center;gap:6px;margin-bottom:10px}",
  "#osu-local-fav-panel .olf-dot{width:6px;height:6px;border-radius:50%;background:#4caf50;flex-shrink:0}",
  `#osu-local-fav-panel .olf-popup,.olf-popup{position:fixed;z-index:100002;background:var(--osu-fav-surface);border:1px solid var(--osu-fav-border);border-radius:4px;box-shadow:0 4px 16px rgba(0,0,0,.5);padding:4px;font-family:${FONT_STACK}}`,
  ".olf-menu-row{display:flex;align-items:center;gap:6px;width:100%;text-align:left;padding:6px 10px;font-size:11px;color:var(--osu-fav-text);background:transparent;border:none;border-radius:3px;cursor:pointer;white-space:nowrap;box-sizing:border-box;text-decoration:none}",
  ".olf-menu-row:hover{background:var(--osu-fav-surface-alt)}",
  ".olf-menu-inp{flex:1;min-width:0;background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);border-radius:3px;color:var(--osu-fav-text);font-size:10px;padding:4px 6px;outline:none;box-sizing:border-box}",
  `.olf-toast{position:fixed;bottom:20px;z-index:100001;background:var(--osu-fav-divider);border:1px solid var(--osu-fav-border-strong);border-radius:4px;padding:7px 14px;font-size:12px;color:var(--osu-fav-text);box-shadow:0 2px 8px rgba(0,0,0,.5);pointer-events:none;transition:opacity 0.2s ease;font-family:${FONT_STACK}}`,
  ".olf-toast--err{z-index:100002;max-width:320px;background:#2a1414;border-color:#6b2222;padding:8px 14px;line-height:1.4;color:#f5b8b8}",
  "@media(max-width:600px){#osu-local-fav-panel>div:first-child{min-height:0!important;max-height:100px!important;box-sizing:border-box!important;overflow:hidden!important}#osu-local-fav-panel button[title=Settings],#osu-local-fav-panel button[title=Close]{width:34px!important;height:34px!important;min-width:34px!important;min-height:34px!important;max-width:34px!important;max-height:34px!important;padding:0!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important}#osu-local-fav-panel input[type=text]{height:40px!important;min-height:40px!important;max-height:40px!important;box-sizing:border-box!important}#osu-fav-nowplaying{height:76px!important;min-height:76px!important;max-height:76px!important;flex:0 0 76px!important;padding:8px 10px!important;gap:8px!important;padding-bottom:8px!important}#osu-fav-nowplaying .osu-fav-np-thumb{width:50px!important;height:50px!important}#osu-fav-nowplaying .osu-fav-np-controls{gap:3px!important}#osu-fav-nowplaying .osu-fav-np-btn{width:34px!important;height:34px!important;padding:6px!important}#osu-fav-nowplaying .osu-fav-np-title{font-size:12px!important}#osu-fav-nowplaying .osu-fav-np-artist{font-size:10px!important}#osu-fav-nowplaying .osu-fav-np-info{min-width:72px!important}#osu-fav-footer-status{height:28px!important;min-height:28px!important;max-height:28px!important;padding:6px 10px!important;line-height:14px!important}}",
].join("");

export function ensurePanelStyles() {
  if (document.getElementById("osu-fav-panel-style")) return;
  document.head.appendChild(el("style", { id: "osu-fav-panel-style", text: PANEL_CSS }));
}
