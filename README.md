# AlertRail — Severity-Based Alerts Panel

Alerts that escalate before the problem does.

The same alert language ran in two very different products I designed: the **supervisor dashboard** of the All American Diner app (an employee is late, a station is uncovered) and the **DCT merchandising platform** at Lowe's (a division budget crosses its threshold). The domains differ; the pattern is one — because in both places the reader is mid-task, busy, and harmed more by a missed alert than by an extra one. AlertRail extracts that pattern. All demo data is **sample data**.

**Live demo:** https://alex2830.github.io/alertrail/examples/

## The pattern

| Rule | Why |
|---|---|
| **Severity is a system, not a color** | Critical interrupts (red, top, counted separately), warning queues, info informs. Three levels, always in that order — a fourth level is where alert systems go to be ignored. |
| **Every alert carries its action** | Acknowledge, Escalate, Dismiss — on the alert itself. An alert you cannot act on where you read it is just anxiety with a timestamp. |
| **Acknowledge is public ownership** | The alert mutes but stays visible, marked acknowledged. The team sees someone owns it; nothing silently disappears. |
| **Escalation is a state change** | Escalate raises severity one level and the alert re-sorts to its new place. It is not an email to a manager — it happens in the record. |
| **Counts never lie** | Header and tab counts derive from the same list that renders. Dismiss an alert and every number moves. |

Vanilla JS in `components/alertrail.js` (+ `alertrail.css`); a React implementation of the same contract in `react/alertrail-react.jsx`.

## Use it

```html
<link rel="stylesheet" href="components/alertrail.css">
<div class="alertrail" id="rail">…head, tabs, <div data-list>…</div>
<script src="components/alertrail.js"></script>
<script>AlertRail.AlertRail(document.getElementById('rail'), [
  {severity:'critical', title:'…', text:'…', source:'…', time:'…'}
]);</script>
```

© 2026 Alex Camarena Burdier. All rights reserved — see LICENSE.
