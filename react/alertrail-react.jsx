/* AlertRail — React sketch: alerts as state, actions as transitions,
   severity order and counts derived — never stored separately. Pair with
   components/alertrail.css. */
import React, { useMemo, useState } from "react";

const SEV = ["info", "warning", "critical"];
const ICON = { critical: "!", warning: "▲", info: "i" };

export function AlertRail({ initialAlerts }) {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState("all");

  const visible = useMemo(() =>
    alerts.filter((a) => !a.dismissed && (filter === "all" || a.severity === filter))
      .sort((a, b) => SEV.indexOf(b.severity) - SEV.indexOf(a.severity)), [alerts, filter]);
  const open = alerts.filter((a) => !a.dismissed && !a.acked);
  const crit = open.filter((a) => a.severity === "critical").length;

  const act = (id, action) => setAlerts((prev) => prev.map((a) => {
    if (a.id !== id) return a;
    if (action === "ack") return { ...a, acked: true };
    if (action === "esc") return { ...a, severity: SEV[Math.min(SEV.indexOf(a.severity) + 1, 2)] };
    if (action === "dis") return { ...a, dismissed: true };
    return a;
  }));

  return (
    <div className="alertrail">
      <div className="alertrail__head"><h3>Alerts</h3>
        <span className="alertrail__count"><b>{crit} critical</b> · {open.length} open</span></div>
      <div className="alertrail__tabs">
        {["all", ...SEV.slice().reverse()].map((f) => (
          <button key={f} className={`ar-tab${filter === f ? " on" : ""}`} onClick={() => setFilter(f)}>
            {f[0].toUpperCase() + f.slice(1)} <span className="n">
              {f === "all" ? alerts.filter((a) => !a.dismissed).length
                : alerts.filter((a) => !a.dismissed && a.severity === f).length}</span>
          </button>
        ))}
      </div>
      <div className="alertrail__list">
        {visible.map((a) => (
          <div className={`ar-alert ${a.severity}${a.acked ? " acked" : ""}`} key={a.id}>
            <div className="ar-alert__icon">{ICON[a.severity]}</div>
            <div className="ar-alert__body">
              <p className="ar-alert__title">{a.title}</p>
              <p className="ar-alert__text">{a.text}</p>
              <div className="ar-alert__meta"><span className={`ar-sev ${a.severity}`}>{a.severity}</span> · {a.source} · {a.time}{a.acked ? " · Acknowledged" : ""}</div>
              <div className="ar-alert__actions">
                {!a.acked && <button className="ar-btn" onClick={() => act(a.id, "ack")}>Acknowledge</button>}
                {a.severity !== "critical" && <button className="ar-btn escalate" onClick={() => act(a.id, "esc")}>Escalate</button>}
                <button className="ar-btn" onClick={() => act(a.id, "dis")}>Dismiss</button>
              </div>
            </div>
          </div>
        ))}
        {!visible.length && <div className="alertrail__empty">No alerts. The floor is quiet.</div>}
      </div>
    </div>
  );
}
