import { createCollection, deleteCollection, getCollections, toggleMapInCollection } from "../data/collections.js";
import { el, hover } from "./dom.js";
import { createPopupMenu } from "./popup-menu.js";

// ═══ Collection popovers ═══
function appendNewCollectionFooter(menu, btnLabel, onCreate) {
  menu.appendChild(el("div", { css: "height:1px;background:var(--osu-fav-border);margin:4px 2px" }));
  const input = el("input", {
    type: "text",
    cls: "olf-menu-inp",
    placeholder: "New collection...",
    on: {
      click: (e) => e.stopPropagation(),
      keydown: (e) => { if (e.key === "Enter") btn.click(); },
    },
  });
  const btn = el("button", {
    type: "button",
    text: btnLabel,
    css: "font-size:10px;padding:4px 8px;border:1px solid var(--osu-fav-accent);border-radius:3px;background:var(--osu-fav-accent);color:#fff;cursor:pointer;flex-shrink:0",
    on: {
      click: () => {
        const name = input.value.trim();
        if (!name) return;
        input.value = "";
        onCreate(name);
      },
    },
  });
  menu.appendChild(el("div", { css: "display:flex;gap:4px;padding:4px" }, input, btn));
}

const sortedCollections = () => Object.entries(getCollections()).sort((a, b) => a[1].name.localeCompare(b[1].name));
const emptyMsg = () => el("div", { css: "font-size:11px;color:var(--osu-fav-muted);padding:8px 10px;line-height:1.4", text: "No collections yet - create one below." });

export function showCollectionsMenu(anchorEl, activeId, onSelect) {
  const popup = createPopupMenu(anchorEl, "osu-fav-cols-menu", "min-width:190px;max-width:240px;max-height:320px;overflow-y:auto;");
  if (!popup) return;
  const { menu, cleanup, show } = popup;

  function renderRows() {
    menu.innerHTML = "";
    const allBtn = el("button", {
      type: "button",
      cls: "olf-menu-row",
      text: "All favorites",
      css: `display:block;margin-bottom:2px;background:${!activeId ? "var(--osu-fav-accent)" : "transparent"};color:${!activeId ? "#fff" : "var(--osu-fav-text)"}`,
      on: { click: () => { onSelect(""); cleanup(); } },
    });
    if (activeId) hover(allBtn, () => (allBtn.style.background = "var(--osu-fav-surface-alt)"), () => (allBtn.style.background = "transparent"));
    menu.appendChild(allBtn);

    const entries = sortedCollections();
    if (!entries.length) menu.appendChild(emptyMsg());

    entries.forEach(([id, col]) => {
      const isActive = activeId === id;
      const selectBtn = el("button", {
        type: "button",
        cls: "olf-menu-row",
        text: `${col.name} (${(col.ids || []).length})`,
        css: `flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;background:${isActive ? "var(--osu-fav-accent)" : "transparent"};color:${isActive ? "#fff" : "var(--osu-fav-text)"}`,
        on: { click: () => { onSelect(isActive ? "" : id); cleanup(); } },
      });
      if (!isActive) hover(selectBtn, () => (selectBtn.style.background = "var(--osu-fav-surface-alt)"), () => (selectBtn.style.background = "transparent"));

      let confirming = false;
      const delBtn = el("button", {
        type: "button",
        text: "✕",
        title: "Delete collection",
        css: "flex-shrink:0;font-size:9px;padding:3px 5px;border:1px solid var(--osu-fav-border);border-radius:3px;background:transparent;color:var(--osu-fav-muted);cursor:pointer",
        on: {
          click: (e) => {
            e.stopPropagation();
            if (!confirming) {
              confirming = true;
              delBtn.textContent = "Sure?";
              delBtn.style.borderColor = delBtn.style.color = "#e55";
              setTimeout(() => {
                if (!confirming) return;
                confirming = false;
                delBtn.textContent = "✕";
                delBtn.style.borderColor = "var(--osu-fav-border)";
                delBtn.style.color = "var(--osu-fav-muted)";
              }, 3000);
            } else {
              deleteCollection(id);
              if (activeId === id) onSelect("");
              renderRows();
            }
          },
        },
      });
      menu.appendChild(el("div", { css: "display:flex;align-items:center;gap:4px" }, selectBtn, delBtn));
    });

    appendNewCollectionFooter(menu, "Create", (name) => { createCollection(name); renderRows(); });
  }

  renderRows();
  show();
}

export function showAddToCollectionMenu(anchorEl, mapId, onChange) {
  const popup = createPopupMenu(anchorEl, "osu-fav-col-menu", "min-width:180px;max-width:240px;max-height:320px;overflow-y:auto;");
  if (!popup) return;
  const { menu, show } = popup;

  function renderRows() {
    menu.innerHTML = "";
    const entries = sortedCollections();
    if (!entries.length) {
      menu.appendChild(emptyMsg());
    } else {
      entries.forEach(([id, col]) => {
        const inCol = (col.ids || []).includes(mapId);
        menu.appendChild(el(
          "button",
          {
            type: "button",
            cls: "olf-menu-row",
            on: { click: () => { toggleMapInCollection(id, mapId); renderRows(); if (onChange) onChange(); } },
          },
          el("span", { css: "width:12px;flex-shrink:0;color:var(--osu-fav-accent);font-weight:700", text: inCol ? "✓" : "" }),
          el("span", { css: "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1", text: `${col.name} (${(col.ids || []).length})` }),
        ));
      });
    }
    appendNewCollectionFooter(menu, "Add", (name) => {
      toggleMapInCollection(createCollection(name), mapId);
      renderRows();
      if (onChange) onChange();
    });
  }

  renderRows();
  show();
}
