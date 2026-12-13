/* 90-Day Developer Growth Tracker — simple version. */
(() => {
  'use strict';
  const { ROADMAP, SKILLS } = window.TRACKER_DATA;
  const KEY = 'dgt.v1';
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const toISO = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => toISO(new Date());
  const addDays = (iso, n) => { const d = parse(iso); d.setDate(d.getDate() + n); return toISO(d); };
  const fmt = iso => parse(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { state = {}; }
  state.settings ||= {};
  state.settings.startDate ||= today();
  state.settings.theme ||= 'light';
  state.done ||= {};    // "day-taskIndex" -> date checked
  state.skills ||= {};  // skill name -> true when learned
  const icons = () => window.lucide && lucide.createIcons({ attrs: { width: 18, height: 18 } });
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));
  save();

  const dayDate = n => addDays(state.settings.startDate, n - 1);
  const doneCount = n => ROADMAP[n - 1].tasks.filter((_, i) => state.done[`${n}-${i}`]).length;
  const status = n => {
    const d = doneCount(n), t = ROADMAP[n - 1].tasks.length;
    if (d === t) return 'completed';
    if (d) return 'in-progress';
    return dayDate(n) < today() ? 'overdue' : 'not-started';
  };
  const LABEL = { completed: 'Done', 'in-progress': 'In progress', 'not-started': 'Not started', overdue: 'Missed' };
  const badge = s => `<span class="badge ${s}">${LABEL[s]}</span>`;
  const bar = (p, c = '') => `<div class="progress ${c}"><span style="width:${p}%"></span></div>`;
  const currentDay = () => Math.min(90, Math.max(1, Math.round((parse(today()) - parse(state.settings.startDate)) / 864e5) + 1));

  const taskList = n => `<ul class="tasks">${ROADMAP[n - 1].tasks.map((t, i) => {
    const on = state.done[`${n}-${i}`];
    return `<li class="${on ? 'done' : ''}"><label><input type="checkbox" data-task="${n}-${i}" ${on ? 'checked' : ''}><span>${esc(t)}</span></label></li>`;
  }).join('')}</ul>`;

  const views = {
    tasks() {
      const n = Number(location.hash.split('/')[2]) || currentDay();
      const r = ROADMAP[n - 1];
      return `<div class="row" style="margin-bottom:14px">
          <a class="btn sm" href="#/tasks/${Math.max(1, n - 1)}"><i data-lucide="chevron-left"></i> Prev</a>
          <a class="btn sm" href="#/tasks/${Math.min(90, n + 1)}">Next <i data-lucide="chevron-right"></i></a>
          <a class="btn sm" href="#/tasks/${currentDay()}"><i data-lucide="calendar-check"></i> Today</a></div>
        <section class="card">
          <div class="row between"><span class="day-num">Day ${n} · ${fmt(dayDate(n))} · ${esc(r.category)}</span>${badge(status(n))}</div>
          <h2 style="margin:6px 0 14px">${esc(r.title)}</h2>
          ${taskList(n)}
          <p class="small muted" style="margin-top:10px">${doneCount(n)}/${r.tasks.length} tasks done · tick them yourself as you finish.</p>
        </section>`;
    },
    roadmap() {
      return [1, 2, 3].map(m => {
        const days = ROADMAP.filter(d => d.month === m);
        const p = pct(days.filter(d => status(d.day) === 'completed').length, days.length);
        return `<section class="month-block"><h2>Month ${m} <span class="badge primary">${p}%</span></h2>
          <div class="day-grid">${days.map(d => `<a class="card day-card" href="#/tasks/${d.day}">
            <div class="row between"><span class="day-num">Day ${d.day} · ${fmt(dayDate(d.day))}</span>${badge(status(d.day))}</div>
            <span class="title">${esc(d.title)}</span>${bar(pct(doneCount(d.day), d.tasks.length), 'green')}</a>`).join('')}</div></section>`;
      }).join('');
    },
    calendar() {
      const ym = (views.calMonth ||= today().slice(0, 7));
      const [y, m] = ym.split('-').map(Number);
      const first = new Date(y, m - 1, 1), len = new Date(y, m, 0).getDate();
      const lead = (first.getDay() + 6) % 7;
      let cells = '<div class="cal-cell out"></div>'.repeat(lead);
      for (let d = 1; d <= len; d++) {
        const iso = toISO(new Date(y, m - 1, d));
        const n = Math.round((parse(iso) - parse(state.settings.startDate)) / 864e5) + 1;
        const cls = `cal-cell ${iso === today() ? 'today' : ''}`;
        cells += n >= 1 && n <= 90
          ? `<a class="${cls} has-day ${status(n)}" href="#/tasks/${n}" style="text-decoration:none"><span class="cal-date">${d}<span class="dot ${status(n)}"></span></span><span class="day-num">Day ${n}</span><span class="cal-title">${esc(ROADMAP[n - 1].title)}</span></a>`
          : `<div class="${cls}"><span class="cal-date">${d}</span></div>`;
      }
      return `<section class="card"><div class="card-head"><div class="row">
          <button class="icon-btn" data-cal="-1" aria-label="Previous month"><i data-lucide="chevron-left"></i></button>
          <h2 style="min-width:160px;text-align:center">${first.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2>
          <button class="icon-btn" data-cal="1" aria-label="Next month"><i data-lucide="chevron-right"></i></button></div>
          <div class="legend"><span><i class="dot completed"></i>Done</span><span><i class="dot in-progress"></i>In progress</span><span><i class="dot not-started"></i>Not started</span><span><i class="dot overdue"></i>Missed</span></div></div>
        <div class="cal-head">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(x => `<span>${x}</span>`).join('')}</div>
        <div class="cal-grid">${cells}</div>
        <label class="field" style="margin-top:16px;max-width:240px"><span>Roadmap start date</span><input type="date" id="startDate" value="${state.settings.startDate}"></label></section>`;
    },
    report() {
      const total = ROADMAP.reduce((a, d) => a + d.tasks.length, 0);
      const done = Object.keys(state.done).length;
      const daysDone = ROADMAP.filter(d => status(d.day) === 'completed').length;
      const missed = ROADMAP.filter(d => status(d.day) === 'overdue').length;
      const skills = Object.values(state.skills).filter(Boolean).length;
      // streak: consecutive dates with at least one ticked task
      const dates = new Set(Object.values(state.done));
      let streak = 0, c = dates.has(today()) ? today() : addDays(today(), -1);
      while (dates.has(c)) { streak++; c = addDays(c, -1); }
      const weeks = [...new Set(ROADMAP.map(d => d.week))].map(w => {
        const ds = ROADMAP.filter(d => d.week === w);
        return pct(ds.reduce((a, d) => a + doneCount(d.day), 0), ds.reduce((a, d) => a + d.tasks.length, 0));
      });
      const W = 600, H = 200, bw = 30, gap = (W - 30) / weeks.length;
      const chart = `<svg class="chart" viewBox="0 0 ${W} ${H + 20}" role="img" aria-label="Weekly completion chart">
        ${[0, 50, 100].map(v => `<line class="gridline" x1="30" x2="${W}" y1="${H - v * 1.8}" y2="${H - v * 1.8}"/><text x="24" y="${H - v * 1.8 + 4}" text-anchor="end">${v}%</text>`).join('')}
        ${weeks.map((v, i) => `<rect class="bar alt" x="${30 + i * gap + (gap - bw) / 2}" y="${H - v * 1.8}" width="${bw}" height="${v * 1.8}" rx="4"><title>Week ${i + 1}: ${v}%</title></rect><text x="${30 + i * gap + gap / 2}" y="${H + 16}" text-anchor="middle">W${i + 1}</text>`).join('')}</svg>`;
      const stat = (v, l) => `<div class="card"><div class="stat-value">${v}</div><div class="stat-label">${l}</div></div>`;
      return `<div class="grid stats">${stat(`${pct(done, total)}%`, 'Overall progress')}${stat(`${daysDone}/90`, 'Days done')}${stat(`${done}/${total}`, 'Tasks done')}
          ${stat(streak, 'Current streak (days)')}${stat(missed, 'Missed days')}${stat(`${skills}/${SKILLS.length}`, 'Skills learned')}</div>
        <section class="card section"><div class="card-head"><h2>Overall</h2></div>${bar(pct(done, total), 'lg')}
          ${[1, 2, 3].map(m => { const ds = ROADMAP.filter(d => d.month === m); const p = pct(ds.reduce((a, d) => a + doneCount(d.day), 0), ds.reduce((a, d) => a + d.tasks.length, 0)); return `<div class="progress-row" style="margin-top:12px"><div class="row"><span>Month ${m}</span><span>${p}%</span></div>${bar(p, 'green')}</div>`; }).join('')}</section>
        <section class="card section"><div class="card-head"><h2>Weekly task completion</h2></div>${chart}</section>`;
    },
    skills() {
      const groups = [...new Set(SKILLS.map(s => s.group))];
      return groups.map(g => `<section class="card section"><div class="card-head"><h2>${g}</h2></div>
        <ul class="tasks">${SKILLS.filter(s => s.group === g).map(s => {
          const on = state.skills[s.name];
          return `<li class="${on ? 'done' : ''}"><label><input type="checkbox" data-skill="${esc(s.name)}" ${on ? 'checked' : ''}><span>${esc(s.name)}</span></label></li>`;
        }).join('')}</ul></section>`).join('');
    }
  };
  const NAV = [['tasks', 'Today\'s Tasks', 'list-checks'], ['roadmap', '90-Day Roadmap', 'map'], ['calendar', 'Calendar', 'calendar-days'], ['report', 'Report', 'bar-chart-3'], ['skills', 'Skills Learned', 'zap']];

  function render() {
    const id = location.hash.split('/')[1];
    const route = views[id] ? id : 'tasks';
    $('#main').innerHTML = views[route]();
    icons();
    $('#pageTitle').textContent = NAV.find(n => n[0] === route)[1];
    document.querySelectorAll('#nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.nav === route));
  }

  $('#nav').innerHTML = NAV.map(([id, l, i]) => `<li><a href="#/${id}" data-nav="${id}"><i data-lucide="${i}"></i>${l}</a></li>`).join('');
  $('#menuBtn').innerHTML = '<i data-lucide="menu"></i>';
  const setMenu = o => { $('#sidebar').classList.toggle('open', o); $('#backdrop').hidden = !o; };
  $('#menuBtn').onclick = () => setMenu(true);
  $('#backdrop').onclick = () => setMenu(false);
  $('#nav').onclick = () => setMenu(false);

  const applyTheme = () => {
    const t = state.settings.theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = t;
    $('#themeBtn').innerHTML = `<i data-lucide="${t === 'dark' ? 'sun' : 'moon'}"></i>`;
    icons();
  };
  $('#themeBtn').onclick = () => { state.settings.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); };

  document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.task) { if (el.checked) state.done[el.dataset.task] = today(); else delete state.done[el.dataset.task]; }
    else if (el.dataset.skill) state.skills[el.dataset.skill] = el.checked;
    else if (el.id === 'startDate' && el.value) state.settings.startDate = el.value;
    else return;
    save(); render();
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cal]');
    if (!b) return;
    const [y, m] = views.calMonth.split('-').map(Number);
    views.calMonth = toISO(new Date(y, m - 1 + Number(b.dataset.cal), 1)).slice(0, 7);
    render();
  });
  window.addEventListener('hashchange', render);
  applyTheme();
  render();
})();
