import { el, hover } from "./dom.js";
import { createPopupMenu } from "./popup-menu.js";

// ═══ Generic filter & sort popover ═══
const MENU_ID = "osu-fav-filter-menu";
const DEFAULT_CAP_UNFILTERED = 60;
const DEFAULT_CAP_FILTERED = 150;

export function showFilterMenu(anchorEl, config, currentState, onApply) {
  const popup = createPopupMenu(anchorEl, MENU_ID, "min-width:190px;max-width:240px;max-height:360px;overflow-y:auto;");
  if (!popup) return;
  const { menu, cleanup, show } = popup;

  const state = { ...currentState };
  const sections = config.collect() || [];

  menu.appendChild(el("div", {
    css: "font-size:9px;color:var(--osu-fav-muted);padding:2px 6px 6px;line-height:1.4",
    text: config.hint || "Tap: include (green) → exclude (red) → off",
  }));

  if (config.sortOptions?.length && config.onSortSelect) {
    menu.appendChild(el("div", {
      css: "font-size:9px;font-weight:700;color:var(--osu-fav-muted);text-transform:uppercase;letter-spacing:.03em;padding:0 6px 3px",
      text: "Sort",
    }));
    const sortRow = el("div", { css: "display:flex;gap:4px;padding:0 2px 6px" });
    const sortBtnEls = [];
    const paintSort = () => sortBtnEls.forEach((b) => {
      const on = config.isSortActive && config.sortAsc === b._asc;
      b.style.borderColor = on ? "var(--osu-fav-accent)" : "var(--osu-fav-border-strong)";
      b.style.background = on ? "var(--osu-fav-accent)" : "var(--osu-fav-button-bg)";
      b.style.color = on ? "var(--osu-fav-accent-contrast, #fff)" : "var(--osu-fav-surface-contrast, var(--osu-fav-text))";
    });
    config.sortOptions.forEach((opt) => {
      const sBtn = el("button", {
        type: "button",
        text: opt.label,
        cls: "olf-btn",
        css: "flex:1;min-width:0;font-size:10px;font-weight:600;padding:4px;border-radius:3px;background:var(--osu-fav-button-bg);border:1px solid var(--osu-fav-border-strong);color:var(--osu-fav-surface-contrast, var(--osu-fav-text));appearance:none;font-family:inherit",
        on: {
          click: () => {
            if (config.isSortActive && config.sortAsc === opt.asc) return;
            config.isSortActive = true;
            config.sortAsc = opt.asc;
            paintSort();
            config.onSortSelect(opt.asc);
          },
        },
      });
      sBtn._asc = opt.asc;
      sortBtnEls.push(sBtn);
      sortRow.appendChild(sBtn);
    });
    paintSort();
    menu.append(sortRow, el("div", { css: "height:1px;background:var(--osu-fav-border);margin:0 2px 6px" }));
  }

  let searchBox = null;
  if (config.searchable) {
    searchBox = el("input", {
      type: "text",
      cls: "olf-menu-inp",
      placeholder: config.placeholder || "Filter list...",
      css: "width:100%;margin-bottom:4px",
      on: { click: (e) => e.stopPropagation(), keydown: (e) => e.stopPropagation() },
    });
    menu.appendChild(searchBox);
  }

  const rowsWrap = el("div");
  menu.appendChild(rowsWrap);

  const styleForState = (s) =>
    s === "include"
      ? { bg: "#215a2b", border: "#3fa54a", color: "#fff" }
      : s === "exclude"
        ? { bg: "#5a2121", border: "#c0392b", color: "#fff" }
        : { bg: "var(--osu-fav-button-bg)", border: "var(--osu-fav-border-strong)", color: "var(--osu-fav-text-soft)" };

  function makeRow(term) {
    const sty = styleForState(state[term.key]);
    const row = el(
      "button",
      {
        type: "button",
        cls: "olf-filter-option",
        css: `display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;text-align:left;margin:2px 0;padding:5px 8px;font-size:11px;border:1px solid ${sty.border};border-radius:3px;background:${sty.bg};color:${sty.color};cursor:pointer;box-sizing:border-box;transition:background .12s,border-color .12s`,
        on: {
          click: () => {
            const cur = state[term.key];
            const next = cur === undefined ? "include" : cur === "include" ? "exclude" : undefined;
            if (next === undefined) delete state[term.key];
            else state[term.key] = next;
            const s2 = styleForState(state[term.key]);
            row.style.borderColor = s2.border;
            row.style.background = s2.bg;
            row.style.color = s2.color;
            onApply({ ...state });
          },
        },
      },
      el("span", { css: "overflow:hidden;text-overflow:ellipsis;white-space:nowrap", text: term.display }),
      el("span", { css: "flex-shrink:0;opacity:0.65;font-size:10px", text: String(term.count) }),
    );
    return row;
  }

  function renderRows(query) {
    const q = (query || "").toLowerCase();
    const frag = document.createDocumentFragment();
    let shownAny = false;
    let hiddenTotal = 0;

    sections.forEach((section) => {
      const all = q ? section.terms.filter((t) => t.display.toLowerCase().includes(q)) : section.terms;
      const cap = section.cap === false ? Infinity : q ? (section.capFiltered || DEFAULT_CAP_FILTERED) : (section.capUnfiltered || DEFAULT_CAP_UNFILTERED);
      const shown = all.length > cap ? all.slice(0, cap) : all;
      hiddenTotal += all.length - shown.length;
      if (!shown.length) return;
      shownAny = true;
      if (section.label) {
        frag.appendChild(el("div", {
          css: "font-size:9px;font-weight:700;color:var(--osu-fav-muted);text-transform:uppercase;letter-spacing:.03em;padding:5px 8px 2px",
          text: section.label,
        }));
      }
      shown.forEach((t) => frag.appendChild(makeRow(t)));
    });

    if (!shownAny) {
      frag.appendChild(el("div", { css: "font-size:11px;color:var(--osu-fav-muted);padding:8px 10px", text: q ? "No matches." : config.emptyText || "Nothing to filter yet." }));
    } else if (hiddenTotal > 0) {
      frag.appendChild(el("div", { css: "font-size:9px;color:var(--osu-fav-muted-strong);padding:5px 8px;line-height:1.4", text: `+${hiddenTotal} more - type to narrow` }));
    }
    rowsWrap.innerHTML = "";
    rowsWrap.appendChild(frag);
  }

  renderRows("");
  if (searchBox) searchBox.addEventListener("input", () => renderRows(searchBox.value.trim()));

  if (sections.some((s) => s.terms?.length)) {
    menu.appendChild(el("div", { css: "height:1px;background:var(--osu-fav-border);margin:4px 2px" }));
    menu.appendChild(hover.props(
      el("button", {
        type: "button",
        text: config.clearLabel || "Clear this filter",
        cls: "olf-btn olf-btn-full",
        css: "display:block;width:100%;box-sizing:border-box;text-align:center;padding:5px 8px;font-size:10px;border:1px solid var(--osu-fav-border-strong);border-radius:3px;background:var(--osu-fav-button-bg);color:var(--osu-fav-muted-soft)",
        on: { click: () => { Object.keys(state).forEach((k) => delete state[k]); onApply({}); cleanup(); } },
      }),
      { color: "var(--osu-fav-accent)" },
      { color: "var(--osu-fav-muted-soft)" },
    ));
  }

  show({ alignLeft: true });
}

export function closeFilterMenu() {
  const existing = document.getElementById(MENU_ID);
  if (existing?._cleanup) existing._cleanup();
}
