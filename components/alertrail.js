/* AlertRail — alerts as data, actions as state changes.
   Alerts render from a JSON list. Acknowledge mutes, Escalate raises severity
   one level and re-sorts, Dismiss removes. Counts stay truthful everywhere. */
(function (global) {
  const SEV = ["info", "warning", "critical"];
  const ICON = { critical: "!", warning: "▲", info: "i" };

  function AlertRail(root, alerts, { onAction } = {}) {
    let filter = "all";
    const list = root.querySelector("[data-list]");
    const tabs = root.querySelectorAll(".ar-tab");
    const count = root.querySelector("[data-count]");

    function visible() {
      return alerts
        .filter((a) => !a.dismissed && (filter === "all" || a.severity === filter))
        .sort((a, b) => SEV.indexOf(b.severity) - SEV.indexOf(a.severity));
    }

    function render() {
      const items = visible();
      const open = alerts.filter((a) => !a.dismissed && !a.acked);
      const crit = open.filter((a) => a.severity === "critical").length;
      if (count) count.innerHTML = `<b>${crit} critical</b> · ${open.length} open`;
      tabs.forEach((t) => {
        const f = t.dataset.filter;
        const n = f === "all" ? alerts.filter((a) => !a.dismissed).length
          : alerts.filter((a) => !a.dismissed && a.severity === f).length;
        t.querySelector(".n").textContent = n;
        t.classList.toggle("on", filter === f);
      });
      list.innerHTML = items.length ? "" :
        `<div class="alertrail__empty">No ${filter === "all" ? "" : filter + " "}alerts. The floor is quiet.</div>`;
      items.forEach((a) => {
        const el = document.createElement("div");
        el.className = `ar-alert ${a.severity}${a.acked ? " acked" : ""}`;
        el.innerHTML = `
          <div class="ar-alert__icon">${ICON[a.severity]}</div>
          <div class="ar-alert__body">
            <p class="ar-alert__title">${a.title}</p>
            <p class="ar-alert__text">${a.text}</p>
            <div class="ar-alert__meta"><span class="ar-sev ${a.severity}">${a.severity}</span> · ${a.source} · ${a.time}${a.acked ? " · Acknowledged" : ""}</div>
            <div class="ar-alert__actions">
              ${a.acked ? "" : `<button class="ar-btn" data-act="ack">Acknowledge</button>`}
              ${a.severity !== "critical" ? `<button class="ar-btn escalate" data-act="esc">Escalate</button>` : ""}
              <button class="ar-btn" data-act="dis">Dismiss</button>
            </div>
          </div>`;
        el.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
          const act = b.dataset.act;
          if (act === "ack") a.acked = true;
          if (act === "esc") a.severity = SEV[Math.min(SEV.indexOf(a.severity) + 1, 2)];
          if (act === "dis") a.dismissed = true;
          if (onAction) onAction(act, a);
          render();
        }));
        list.appendChild(el);
      });
    }

    tabs.forEach((t) => t.addEventListener("click", () => { filter = t.dataset.filter; render(); }));
    render();
    return { render };
  }
  global.AlertRail = { AlertRail };
})(window);
