(function () {
  "use strict";
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  var S = null;
  var persist = null;
  var host = null;
  var now = new Date();
  var ui = { y: now.getFullYear(), m: now.getMonth(), sel: null, view: "cal" };
  var dl = { step: "muscle", muscle: null, ex: null, w: "", r: "" };
  var dlg = null;

  function save() { if (persist) persist(); }

  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function dkey(y, m, d) { return y + "-" + pad(m + 1) + "-" + pad(d); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function btn(text, cls, fn) {
    var b = el("button", cls, text);
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  }
  function sortNames(list) {
    return list.slice().sort(function (a, b) {
      return a.localeCompare(b, undefined, { sensitivity: "base", numeric: true });
    });
  }
  function muscles() {
    return sortNames(Object.keys(S.customEx));
  }
  function exercises(muscle) {
    return sortNames(S.customEx[muscle] || []);
  }
  function findName(list, name) {
    var n = name.toLowerCase();
    for (var i = 0; i < list.length; i++) if (list[i].toLowerCase() === n) return list[i];
    return null;
  }
  function pickRow(text, onPick, onRemove) {
    var r = el("div", "m-row");
    r.appendChild(btn(text, "item", onPick));
    var x = btn("✕", "m-x", onRemove);
    x.setAttribute("aria-label", "Remove " + text);
    r.appendChild(x);
    return r;
  }
  function addForm(label, placeholder, onAdd) {
    var f = el("div", "m-form");
    f.style.marginTop = "16px";
    var lab = el("label");
    lab.appendChild(el("span", "lbl", label));
    var inp = el("input");
    inp.type = "text";
    inp.placeholder = placeholder;
    inp.maxLength = 40;
    lab.appendChild(inp);
    f.appendChild(lab);
    var go = btn("Add", "btn", function () {
      var n = inp.value.trim();
      if (n) onAdd(n); else inp.focus();
    });
    f.appendChild(go);
    inp.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") { ev.preventDefault(); go.click(); }
    });
    return f;
  }
  function num(v) { var n = parseFloat(v); return isNaN(n) ? null : n; }
  function fmt(n) { return (Math.round(n * 100) / 100).toString(); }

  function findEntry(date, muscle, ex, create) {
    var day = S.workouts[date];
    if (!day) { if (!create) return null; day = S.workouts[date] = []; }
    for (var i = 0; i < day.length; i++) if (day[i].muscle === muscle && day[i].exercise === ex) return day[i];
    if (!create) return null;
    var e = { muscle: muscle, exercise: ex, sets: [] };
    day.push(e);
    return e;
  }
  function cleanup(date) {
    var day = S.workouts[date];
    if (!day) return;
    S.workouts[date] = day = day.filter(function (e) { return e.sets.length; });
    if (!day.length) delete S.workouts[date];
  }
  function addSet(w, r) {
    var before = muscleStat(dl.muscle);
    findEntry(ui.sel, dl.muscle, dl.ex, true).sets.push({ w: w, r: r });
    save();
    announce(before, muscleStat(dl.muscle), dl.muscle);
  }
  function delSet(date, muscle, ex, idx) {
    var e = findEntry(date, muscle, ex, false);
    if (!e) return;
    e.sets.splice(idx, 1);
    cleanup(date);
    save();
  }
  function delExercise(date, muscle, ex) {
    var e = findEntry(date, muscle, ex, false);
    if (e) e.sets = [];
    cleanup(date);
    save();
  }

  function history(muscle, ex) {
    var out = [];
    Object.keys(S.workouts).sort().forEach(function (d) {
      var e = findEntry(d, muscle, ex, false);
      if (e && e.sets.length) out.push({ date: d, sets: e.sets });
    });
    return out;
  }
  function prFlags(muscle, ex) {
    var res = {};
    var maxW = null;
    var reps = {};
    history(muscle, ex).forEach(function (h) {
      res[h.date] = h.sets.map(function (s) {
        var flag = null;
        if (maxW !== null) {
          if (s.w > maxW) flag = "Weight PR";
          else if (reps[s.w] !== undefined && s.r > reps[s.w]) flag = "Rep PR";
        }
        if (maxW === null || s.w > maxW) maxW = s.w;
        if (reps[s.w] === undefined || s.r > reps[s.w]) reps[s.w] = s.r;
        return flag;
      });
    });
    return res;
  }
  function lastBefore(muscle, ex, date) {
    var hs = history(muscle, ex).filter(function (h) { return h.date < date; });
    return hs.length ? hs[hs.length - 1] : null;
  }
  function groupSets(sets) {
    var parts = [];
    var cur = null;
    sets.forEach(function (s) {
      if (cur && cur.w === s.w) cur.r.push(s.r);
      else { cur = { w: s.w, r: [s.r] }; parts.push(cur); }
    });
    return parts.map(function (p) { return fmt(p.w) + " kg × " + p.r.join(", "); }).join("  ·  ");
  }
  function shortDate(k) {
    var p = k.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var o = { month: "short", day: "numeric" };
    if (d.getFullYear() !== new Date().getFullYear()) o.year = "numeric";
    return d.toLocaleDateString(undefined, o);
  }
  function badge(label) {
    var b = el("span", "m-pr", "PR");
    b.title = label;
    return b;
  }
  function svg(tag, attrs, text) {
    var n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  function chartView(muscle, ex) {
    var wrap = el("div");
    var hs = history(muscle, ex);
    if (!hs.length) {
      wrap.appendChild(el("p", "m-muted", "No sets logged for this exercise yet."));
      return wrap;
    }
    var flags = prFlags(muscle, ex);
    var tops = hs.map(function (h) {
      return Math.max.apply(null, h.sets.map(function (s) { return s.w; }));
    });
    var best = Math.max.apply(null, tops);
    var bestReps = 0;
    hs.forEach(function (h) {
      h.sets.forEach(function (s) { if (s.w === best && s.r > bestReps) bestReps = s.r; });
    });

    var stats = el("div", "m-stats");
    [["Sessions", String(hs.length)], ["Heaviest", fmt(best) + " kg × " + bestReps], ["Last", shortDate(hs[hs.length - 1].date)]].forEach(function (x) {
      var c = el("div", "stat");
      c.appendChild(el("span", "lbl", x[0]));
      c.appendChild(el("b", "mono", x[1]));
      stats.appendChild(c);
    });
    wrap.appendChild(stats);

    if (hs.length < 2) {
      wrap.appendChild(el("p", "m-muted", "Log this exercise on at least 2 days to see a chart."));
      return wrap;
    }

    var W = 400, H = 190, L = 40, R = 12, T = 12, B = 26;
    var lo = Math.min.apply(null, tops);
    var hi = Math.max.apply(null, tops);
    var pad = (hi - lo) * 0.15 || 1;
    lo -= pad;
    hi += pad;
    function X(i) { return L + i * (W - L - R) / (hs.length - 1); }
    function Y(v) { return T + (1 - (v - lo) / (hi - lo)) * (H - T - B); }

    var c = svg("svg", { viewBox: "0 0 " + W + " " + H, class: "m-chart", role: "img", "aria-label": "Top weight per session" });
    [0, 0.5, 1].forEach(function (f) {
      var v = lo + (hi - lo) * f;
      c.appendChild(svg("line", { x1: L, x2: W - R, y1: Y(v), y2: Y(v), class: "m-grid" }));
      c.appendChild(svg("text", { x: L - 6, y: Y(v) + 3, "text-anchor": "end", class: "m-axis" }, String(Math.round(v * 10) / 10)));
    });
    c.appendChild(svg("text", { x: L, y: H - 8, "text-anchor": "start", class: "m-axis" }, shortDate(hs[0].date)));
    c.appendChild(svg("text", { x: W - R, y: H - 8, "text-anchor": "end", class: "m-axis" }, shortDate(hs[hs.length - 1].date)));
    c.appendChild(svg("polyline", { points: tops.map(function (v, i) { return X(i) + "," + Y(v); }).join(" "), class: "m-line" }));
    tops.forEach(function (v, i) {
      var isPr = (flags[hs[i].date] || []).indexOf("Weight PR") >= 0;
      var dot = svg("circle", { cx: X(i), cy: Y(v), r: 4, class: "m-dot" + (isPr ? " pr" : "") });
      dot.appendChild(svg("title", {}, shortDate(hs[i].date) + " · " + fmt(v) + " kg" + (isPr ? " · PR" : "")));
      c.appendChild(dot);
    });
    wrap.appendChild(c);
    wrap.appendChild(el("p", "m-muted", "Top weight per session. Gold dots are new weight PRs."));
    return wrap;
  }

  var MU_SET_EXP = 10;
  var MU_PR_EXP = 25;
  var MU_DAY_CAP = 10;
  var MU_LV_BASE = 50;
  var MU_RANKS = [[1, "E"], [5, "D"], [10, "C"], [20, "B"], [30, "A"], [50, "S"]];
  var muHost = null;

  function muNeed(lv) { return MU_LV_BASE * lv; }
  function muRank(lv) {
    var r = "E";
    MU_RANKS.forEach(function (x) { if (lv >= x[0]) r = x[1]; });
    return r;
  }
  function muNextRank(lv) {
    for (var i = 0; i < MU_RANKS.length; i++) if (MU_RANKS[i][0] > lv) return MU_RANKS[i];
    return null;
  }
  function muscleStat(muscle) {
    var flagsByEx = {};
    var total = 0;
    var sets = 0;
    Object.keys(S.workouts).sort().forEach(function (d) {
      var counted = 0;
      (S.workouts[d] || []).forEach(function (e) {
        if (e.muscle !== muscle) return;
        if (!flagsByEx[e.exercise]) flagsByEx[e.exercise] = prFlags(muscle, e.exercise);
        var fl = flagsByEx[e.exercise][d] || [];
        e.sets.forEach(function (s, i) {
          sets++;
          if (counted < MU_DAY_CAP) { total += MU_SET_EXP; counted++; }
          if (fl[i]) total += MU_PR_EXP;
        });
      });
    });
    var lv = 1;
    var rem = total;
    while (rem >= muNeed(lv)) { rem -= muNeed(lv); lv++; }
    return { muscle: muscle, total: total, sets: sets, level: lv, exp: rem, need: muNeed(lv), rank: muRank(lv) };
  }
  function allMuscles() {
    var seen = {};
    var out = [];
    muscles().forEach(function (m) { seen[m] = 1; out.push(m); });
    Object.keys(S.workouts).forEach(function (d) {
      (S.workouts[d] || []).forEach(function (e) {
        if (!seen[e.muscle]) { seen[e.muscle] = 1; out.push(e.muscle); }
      });
    });
    return out;
  }
  function muscleRankView() {
    var wrap = el("div");
    var stats = allMuscles().map(muscleStat).sort(function (a, b) { return b.total - a.total; });
    var intro = el("div", "card");
    intro.appendChild(el("div", "lbl", "Muscle ranking"));
    intro.appendChild(el("p", "m-muted", MU_SET_EXP + " EXP per set (up to " + MU_DAY_CAP + " sets per muscle per day) and +" + MU_PR_EXP + " EXP for every PR. Muscle ranks are separate from your main EXP."));
    wrap.appendChild(intro);

    if (!stats.length) {
      wrap.appendChild(el("div", "card m-empty", "No muscles yet. Log a workout and it will appear here."));
      return wrap;
    }

    var lag = null;
    if (stats.length > 1 && stats[stats.length - 1].total < stats[0].total) lag = stats[stats.length - 1].muscle;

    var card = el("div", "card");
    stats.forEach(function (st) {
      var row = el("div", "m-mu");
      row.appendChild(el("span", "rk rk-" + st.rank, st.rank));
      var mid = el("div", "m-mu-body");
      var top = el("div", "m-mu-top");
      top.appendChild(el("b", "", st.muscle));
      if (st.muscle === lag) top.appendChild(el("span", "m-lag", "Lagging"));
      top.appendChild(el("span", "mono m-muted", "Lv " + st.level));
      mid.appendChild(top);
      var bar = el("div", "bar");
      var fill = el("i");
      fill.style.width = Math.round(st.exp / st.need * 100) + "%";
      bar.appendChild(fill);
      mid.appendChild(bar);
      var nx = muNextRank(st.level);
      mid.appendChild(el("div", "mono m-muted", st.exp + " / " + st.need + " EXP · " + st.sets + (st.sets === 1 ? " set" : " sets") + (nx ? " · Rank " + nx[1] + " at Lv " + nx[0] : " · Max rank")));
      row.appendChild(mid);
      card.appendChild(row);
    });
    wrap.appendChild(card);
    return wrap;
  }
  function renderMuscles() {
    if (!muHost || !muHost.isConnected) return;
    muHost.innerHTML = "";
    muHost.appendChild(muscleRankView());
  }
  function announce(before, after, muscle) {
    var ui2 = window.SystemUI;
    if (!ui2 || after.level <= before.level) return;
    if (after.rank !== before.rank) {
      ui2.toast("[RANK UP] " + muscle + " is now Rank " + after.rank + " · Lv " + after.level);
      ui2.sfx("clear");
    } else {
      ui2.toast("[LEVEL UP] " + muscle + " is now Lv " + after.level);
      ui2.sfx("attr");
    }
  }

  var SETS_DEFAULT = 3;
  var REPS_DEFAULT = "8-12";
  var WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
  var SPLIT_DEFAULT = [["Upper", 1], ["Lower", 2], ["Push", 4], ["Pull", 5], ["Legs", 6]];

  function todayKey() {
    var t = new Date();
    return dkey(t.getFullYear(), t.getMonth(), t.getDate());
  }
  function weekdayOf(k) {
    var p = k.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).getDay();
  }
  // Fixes a list of planned exercises in place so open editors keep pointing at live data.
  function cleanItems(arr) {
    if (!Array.isArray(arr)) return [];
    for (var i = arr.length - 1; i >= 0; i--) {
      var it = arr[i];
      if (!it || typeof it.muscle !== "string" || typeof it.exercise !== "string") arr.splice(i, 1);
    }
    arr.forEach(function (it) {
      var n = parseInt(it.sets, 10);
      var reps = typeof it.reps === "string" ? it.reps.trim().slice(0, 8) : typeof it.reps === "number" ? String(it.reps) : "";
      it.sets = n >= 1 && n <= 20 ? n : SETS_DEFAULT;
      it.reps = reps || REPS_DEFAULT;
    });
    return arr;
  }
  function ensureSplit() {
    var sp = S.split;
    if (!sp || typeof sp !== "object" || Array.isArray(sp)) sp = S.split = {};
    if (!Array.isArray(sp.parts)) {
      var parts = [];
      if (Array.isArray(sp.days) && typeof sp.anchor === "string" && /^\d{4}-\d{2}-\d{2}$/.test(sp.anchor)) {
        // migrate the earlier rolling 7-day cycle to fixed weekdays
        var a = sp.anchor.split("-");
        var base = Date.UTC(+a[0], +a[1] - 1, +a[2]);
        var idx = typeof sp.idx === "number" ? sp.idx : 0;
        sp.days.forEach(function (d, i) {
          if (!d || d.rest) return;
          var wd = new Date(base + (i - idx) * 86400000).getUTCDay();
          parts.push({ name: String(d.name || "Day " + (i + 1)).slice(0, 20), day: wd, items: cleanItems(d.items) });
        });
      } else {
        SPLIT_DEFAULT.forEach(function (d) { parts.push({ name: d[0], day: d[1], items: [] }); });
      }
      sp.parts = parts;
    }
    delete sp.days; delete sp.anchor; delete sp.idx;
    for (var pi = sp.parts.length - 1; pi >= 0; pi--) {
      if (!sp.parts[pi] || typeof sp.parts[pi] !== "object") sp.parts.splice(pi, 1);
    }
    sp.parts.forEach(function (p) {
      p.day = typeof p.day === "number" && p.day >= -1 && p.day <= 6 && p.day % 1 === 0 ? p.day : -1;
      p.name = typeof p.name === "string" && p.name.trim() ? p.name.trim().slice(0, 20) : "Workout";
      p.items = cleanItems(p.items);
    });
    return sp;
  }
  function partsFor(date) {
    var wd = weekdayOf(date);
    return ensureSplit().parts.filter(function (p) { return p.day === wd; });
  }

  function seedInputs() {
    var today = findEntry(ui.sel, dl.muscle, dl.ex, false);
    var last = lastBefore(dl.muscle, dl.ex, ui.sel);
    var seed = today && today.sets.length ? today.sets[today.sets.length - 1] : last ? last.sets[0] : null;
    dl.w = seed ? String(seed.w) : "";
    dl.r = seed ? String(seed.r) : "";
  }
  function openSets(muscle, ex) {
    dl = { step: "sets", muscle: muscle, ex: ex, w: "", r: "" };
    seedInputs();
    showDlg();
  }
  function openSplit() {
    ensureSplit();
    dl = { step: "split", muscle: null, ex: null, w: "", r: "", pd: 0 };
    showDlg();
  }

  function loggedSets(date, it) {
    var e = findEntry(date, it.muscle, it.exercise, false);
    return e ? e.sets.length : 0;
  }
  function planItemRow(date, it, withBtn) {
    var r = el("div", "m-plan-row");
    var n = loggedSets(date, it);
    var ck = el("span", "m-plan-ck" + (n ? " on" : ""));
    ck.setAttribute("aria-label", n ? "Logged" : "Not logged");
    r.appendChild(ck);
    var mid = el("div", "m-plan-mid");
    mid.appendChild(el("b", "", it.exercise));
    var sub = it.muscle + " · " + it.sets + " × " + it.reps;
    if (n) sub += " · " + n + (n === 1 ? " set" : " sets") + " logged";
    mid.appendChild(el("div", "m-muted", sub));
    r.appendChild(mid);
    if (withBtn) r.appendChild(btn(n ? "Add sets" : "Log", "btn sm", function () { ui.sel = date; render(); openSets(it.muscle, it.exercise); }));
    return r;
  }
  function planCard(date, isToday) {
    var parts = partsFor(date);
    var items = [];
    parts.forEach(function (p) {
      p.items.forEach(function (it) {
        if (!items.some(function (x) { return x.muscle === it.muscle && x.exercise === it.exercise; })) items.push(it);
      });
    });
    var c = el("div", "card m-plan");
    var h = el("div", "m-plan-h");
    var t = el("div");
    t.appendChild(el("div", "lbl", isToday ? "Today's plan" : "Planned for this day"));
    t.appendChild(el("div", "m-plan-name", parts.length ? parts.map(function (p) { return p.name; }).join(" + ") : "Rest day"));
    h.appendChild(t);
    var bt = el("div", "m-plan-btns");
    if (isToday) bt.appendChild(btn("Open", "btn sm", function () { ui.sel = date; render(); }));
    bt.appendChild(btn("Edit split", "btn sm", openSplit));
    h.appendChild(bt);
    c.appendChild(h);
    if (!parts.length) {
      c.appendChild(el("p", "m-muted", "Nothing scheduled. You can still log sets if you train anyway."));
    } else if (!items.length) {
      c.appendChild(el("p", "m-muted", "No exercises added yet. Tap Edit split to add some."));
    } else {
      items.forEach(function (it) { c.appendChild(planItemRow(date, it, true)); });
    }
    return c;
  }
  function splitDlgBody(b) {
    var sp = ensureSplit();
    if (dl.step === "split") {
      var wk = el("div", "m-week");
      var fillWeek = function () {
        wk.innerHTML = "";
        var todayWd = new Date().getDay();
        WEEK_ORDER.forEach(function (wd) {
          var here = sp.parts.filter(function (p) { return p.day === wd; });
          var cell = el("div", "m-wk" + (wd === todayWd ? " today" : "") + (here.length ? "" : " rest"));
          cell.appendChild(el("small", "", WD[wd]));
          cell.appendChild(el("span", "", here.length ? here.map(function (p) { return p.name; }).join("+") : "Rest"));
          wk.appendChild(cell);
        });
      };
      fillWeek();
      b.appendChild(wk);
      sp.parts.forEach(function (p, i) {
        var box = el("div", "m-part");
        var row = el("div", "m-part-h");
        var inp = el("input");
        inp.type = "text";
        inp.maxLength = 20;
        inp.value = p.name;
        inp.setAttribute("aria-label", "Part name");
        inp.addEventListener("input", function () {
          p.name = inp.value.trim().slice(0, 20) || "Workout";
          save();
          fillWeek();
        });
        inp.addEventListener("change", function () { render(); });
        row.appendChild(inp);
        var sel = el("select");
        sel.setAttribute("aria-label", "Day of the week");
        var none = el("option", "", "No day");
        none.value = "-1";
        sel.appendChild(none);
        WEEK_ORDER.forEach(function (wd) {
          var o = el("option", "", WD[wd]);
          o.value = String(wd);
          sel.appendChild(o);
        });
        sel.value = String(p.day);
        sel.addEventListener("change", function () { p.day = +sel.value; save(); renderDlg(); render(); });
        row.appendChild(sel);
        var rm = btn("✕", "m-x", function () {
          if (confirm("Remove " + p.name + " from your split?")) { sp.parts.splice(i, 1); save(); renderDlg(); render(); }
        });
        rm.setAttribute("aria-label", "Remove " + p.name);
        row.appendChild(rm);
        box.appendChild(row);
        p.items.forEach(function (it, k) {
          var ir = el("div", "m-sline");
          var top = el("div", "m-row");
          var ar = el("div", "m-arrows");
          var up = btn("↑", "btn sm m-ar", function () {
            var t = p.items[k]; p.items[k] = p.items[k - 1]; p.items[k - 1] = t;
            save(); renderDlg(); render();
          });
          up.disabled = k === 0;
          up.setAttribute("aria-label", "Move " + it.exercise + " up");
          var dn = btn("↓", "btn sm m-ar", function () {
            var t = p.items[k]; p.items[k] = p.items[k + 1]; p.items[k + 1] = t;
            save(); renderDlg(); render();
          });
          dn.disabled = k === p.items.length - 1;
          dn.setAttribute("aria-label", "Move " + it.exercise + " down");
          ar.appendChild(up);
          ar.appendChild(dn);
          top.appendChild(ar);
          var nm = el("span", "m-sitem", it.exercise);
          nm.appendChild(el("small", "", it.muscle));
          top.appendChild(nm);
          var x = btn("✕", "m-x", function () { p.items.splice(k, 1); save(); renderDlg(); render(); });
          x.setAttribute("aria-label", "Remove " + it.exercise);
          top.appendChild(x);
          ir.appendChild(top);

          var cfg = el("div", "m-cfg");
          var ls = el("label");
          ls.appendChild(el("span", "lbl", "Sets"));
          var si = el("input");
          si.type = "number"; si.min = "1"; si.max = "20"; si.step = "1"; si.inputMode = "numeric";
          si.value = String(it.sets);
          si.addEventListener("input", function () {
            var v = parseInt(si.value, 10);
            if (v >= 1) { it.sets = Math.min(20, v); save(); }
          });
          si.addEventListener("change", function () { si.value = String(it.sets); render(); });
          ls.appendChild(si);
          cfg.appendChild(ls);
          var lr = el("label");
          lr.appendChild(el("span", "lbl", "Reps"));
          var ri = el("input");
          ri.type = "text"; ri.maxLength = 8; ri.placeholder = REPS_DEFAULT;
          ri.value = it.reps;
          ri.addEventListener("input", function () {
            var v = ri.value.trim().slice(0, 8);
            if (v) { it.reps = v; save(); }
          });
          ri.addEventListener("change", function () { ri.value = it.reps; render(); });
          lr.appendChild(ri);
          cfg.appendChild(lr);
          ir.appendChild(cfg);
          box.appendChild(ir);
        });
        box.appendChild(btn("+ Exercise", "btn sm", function () { dl.pd = i; dl.step = "pmuscle"; renderDlg(); }));
        b.appendChild(box);
      });
      var addPart = btn("+ Add part", "btn m-add-part", function () {
        sp.parts.push({ name: "New part", day: -1, items: [] });
        save();
        renderDlg();
      });
      b.appendChild(addPart);
      b.appendChild(el("p", "m-muted", "Pick a weekday for each part. Days with no part are rest days."));
    } else if (dl.step === "pmuscle") {
      var ms = muscles();
      if (!ms.length) b.appendChild(el("p", "m-muted", "No muscles yet. Add one below."));
      var ml = el("div", "m-list");
      ms.forEach(function (m) {
        var r = el("div", "m-row");
        r.appendChild(btn(m, "item", function () { dl.muscle = m; dl.step = "pex"; renderDlg(); }));
        ml.appendChild(r);
      });
      b.appendChild(ml);
      b.appendChild(addForm("New muscle", "e.g. Triceps", function (n) {
        var name = findName(ms, n) || n;
        if (!S.customEx[name]) { S.customEx[name] = []; save(); }
        dl.muscle = name;
        dl.step = "pex";
        renderDlg();
      }));
    } else {
      var exs = exercises(dl.muscle);
      if (!exs.length) b.appendChild(el("p", "m-muted", "No exercises yet. Add one below."));
      var xl = el("div", "m-list");
      var addToPlan = function (name) {
        var part = sp.parts[dl.pd];
        if (part) {
          var dup = part.items.some(function (it) { return it.muscle === dl.muscle && it.exercise === name; });
          if (!dup) { part.items.push({ muscle: dl.muscle, exercise: name, sets: SETS_DEFAULT, reps: REPS_DEFAULT }); save(); }
        }
        dl.step = "split";
        renderDlg();
        render();
      };
      exs.forEach(function (x) {
        var r = el("div", "m-row");
        r.appendChild(btn(x, "item", function () { addToPlan(x); }));
        xl.appendChild(r);
      });
      b.appendChild(xl);
      b.appendChild(addForm("New exercise", "e.g. Dips", function (n) {
        var name = findName(exs, n) || n;
        if (!S.customEx[dl.muscle]) S.customEx[dl.muscle] = [];
        if (!findName(S.customEx[dl.muscle], name)) { S.customEx[dl.muscle].push(name); save(); }
        addToPlan(name);
      }));
    }
  }

  function calendarView() {
    var wrap = el("div", "card");
    var head = el("div", "m-head");
    head.appendChild(btn("‹", "btn sm", function () { ui.m--; if (ui.m < 0) { ui.m = 11; ui.y--; } render(); }));
    head.appendChild(el("h2", "", MONTHS[ui.m] + " " + ui.y));
    head.appendChild(btn("Today", "btn sm", function () { var n = new Date(); ui.y = n.getFullYear(); ui.m = n.getMonth(); render(); }));
    head.appendChild(btn("›", "btn sm", function () { ui.m++; if (ui.m > 11) { ui.m = 0; ui.y++; } render(); }));
    wrap.appendChild(head);

    var grid = el("div", "m-cal");
    WD.forEach(function (w) { grid.appendChild(el("div", "m-wd", w)); });
    var first = new Date(ui.y, ui.m, 1).getDay();
    var days = new Date(ui.y, ui.m + 1, 0).getDate();
    var t = new Date();
    var todayKey = dkey(t.getFullYear(), t.getMonth(), t.getDate());
    for (var i = 0; i < first; i++) grid.appendChild(el("div", "m-day blank"));
    for (var d = 1; d <= days; d++) {
      (function (d) {
        var k = dkey(ui.y, ui.m, d);
        var has = S.workouts[k] && S.workouts[k].length;
        var b = btn(String(d), "m-day" + (has ? " has" : "") + (k === todayKey ? " today" : ""), function () { ui.sel = k; render(); });
        b.setAttribute("aria-label", k + (has ? ", workout logged" : ""));
        grid.appendChild(b);
      })(d);
    }
    wrap.appendChild(grid);
    wrap.appendChild(el("p", "m-muted", "Glowing dates = you worked out. Tap a date to view or log exercises."));
    return wrap;
  }

  function dayView() {
    var wrap = el("div");
    var p = ui.sel.split("-");
    var date = new Date(+p[0], +p[1] - 1, +p[2]);
    var head = el("div", "m-head");
    head.appendChild(btn("‹ Back", "btn sm", function () { ui.sel = null; render(); }));
    head.appendChild(el("h2", "", date.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" })));
    head.appendChild(btn("+ Add", "btn", function () { openDlg(); }));
    wrap.appendChild(head);
    wrap.appendChild(planCard(ui.sel, false));

    var list = S.workouts[ui.sel] || [];
    if (!list.length) {
      wrap.appendChild(el("div", "card m-empty", "No exercises logged. Tap + Add to log one."));
      return wrap;
    }
    list.forEach(function (e) {
      var c = el("div", "card m-ex");
      var h = el("h3");
      h.appendChild(el("span", "", e.exercise));
      h.appendChild(el("span", "lbl", e.muscle));
      h.appendChild(btn("Progress", "btn sm", function () { openChart(e.muscle, e.exercise); }));
      h.appendChild(btn("Delete", "btn sm red", function () {
        if (confirm("Delete " + e.exercise + " from this day?")) { delExercise(ui.sel, e.muscle, e.exercise); render(); }
      }));
      c.appendChild(h);
      var fl = prFlags(e.muscle, e.exercise)[ui.sel] || [];
      e.sets.forEach(function (s, i) {
        var r = el("div", "m-set");
        r.appendChild(el("span", "n mono", "Set " + (i + 1)));
        r.appendChild(el("span", "v mono", fmt(s.w) + " kg × " + s.r + " reps"));
        if (fl[i]) r.appendChild(badge(fl[i]));
        var x = btn("✕", "m-x", function () { delSet(ui.sel, e.muscle, e.exercise, i); render(); });
        x.setAttribute("aria-label", "Delete set " + (i + 1));
        r.appendChild(x);
        c.appendChild(r);
      });
      wrap.appendChild(c);
    });
    return wrap;
  }

  function showDlg() {
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "m-dlg";
      dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });
      document.body.appendChild(dlg);
    }
    renderDlg();
    if (!dlg.open) dlg.showModal();
  }
  function openDlg() {
    dl = { step: "muscle", muscle: null, ex: null, w: "", r: "" };
    showDlg();
  }
  function openChart(muscle, ex) {
    dl = { step: "chart", muscle: muscle, ex: ex, w: "", r: "" };
    showDlg();
  }
  function chooseEx(name) {
    dl.ex = name;
    dl.step = "sets";
    seedInputs();
    renderDlg();
  }

  function renderDlg() {
    dlg.innerHTML = "";
    var h = el("div", "m-dh");
    var isPlan = dl.step === "split" || dl.step === "pmuscle" || dl.step === "pex";
    if (isPlan) {
      if (dl.step !== "split") {
        h.appendChild(btn("‹ Back", "btn sm", function () {
          if (dl.step === "pex") dl.step = "pmuscle"; else dl.step = "split";
          renderDlg();
        }));
      }
      h.appendChild(el("h3", "", dl.step === "split" ? "Weekly split" : dl.step === "pmuscle" ? "Add exercise: select muscle" : dl.muscle + ": select exercise"));
      h.appendChild(btn("✕", "m-x", function () { dlg.close(); }));
      dlg.appendChild(h);
      var pb = el("div", "m-db");
      splitDlgBody(pb);
      dlg.appendChild(pb);
      return;
    }
    if (dl.step !== "muscle" && dl.step !== "chart") {
      h.appendChild(btn("‹ Back", "btn sm", function () {
        if (dl.step === "sets") { dl.step = "exercise"; dl.ex = null; } else { dl.step = "muscle"; dl.muscle = null; }
        renderDlg();
      }));
    }
    h.appendChild(el("h3", "", dl.step === "muscle" ? "Select muscle" : dl.step === "exercise" ? dl.muscle + ": select exercise" : dl.step === "chart" ? dl.ex + " · Progress" : dl.ex));
    h.appendChild(btn("✕", "m-x", function () { dlg.close(); }));
    dlg.appendChild(h);

    var b = el("div", "m-db");
    if (dl.step === "muscle") {
      var ms = muscles();
      if (!ms.length) b.appendChild(el("p", "m-muted", "No muscles yet. Add one below."));
      var ml = el("div", "m-list");
      ms.forEach(function (m) {
        ml.appendChild(pickRow(m, function () { dl.muscle = m; dl.step = "exercise"; renderDlg(); }, function () {
          if (confirm("Remove " + m + " and its exercise list? Logged workouts are kept.")) {
            delete S.customEx[m];
            save();
            renderDlg();
          }
        }));
      });
      b.appendChild(ml);
      b.appendChild(addForm("New muscle", "e.g. Triceps", function (n) {
        var name = findName(ms, n) || n;
        if (!S.customEx[name]) { S.customEx[name] = []; save(); }
        dl.muscle = name;
        dl.step = "exercise";
        renderDlg();
      }));
    } else if (dl.step === "exercise") {
      var exs = exercises(dl.muscle);
      if (!exs.length) b.appendChild(el("p", "m-muted", "No exercises yet. Add one below."));
      var el2 = el("div", "m-list");
      exs.forEach(function (x, i) {
        el2.appendChild(pickRow(x, function () { chooseEx(x); }, function () {
          if (confirm("Remove " + x + " from the list? Logged workouts are kept.")) {
            var at = S.customEx[dl.muscle].indexOf(x);
            if (at >= 0) S.customEx[dl.muscle].splice(at, 1);
            save();
            renderDlg();
          }
        }));
      });
      b.appendChild(el2);
      b.appendChild(addForm("New exercise", "e.g. Dips", function (n) {
        var name = findName(exs, n) || n;
        if (!S.customEx[dl.muscle]) S.customEx[dl.muscle] = [];
        if (!findName(S.customEx[dl.muscle], name)) { S.customEx[dl.muscle].push(name); save(); }
        chooseEx(name);
      }));
    } else if (dl.step === "chart") {
      b.appendChild(chartView(dl.muscle, dl.ex));
    } else {
      var last = lastBefore(dl.muscle, dl.ex, ui.sel);
      var lastBox = el("div", "m-last");
      if (last) {
        lastBox.appendChild(el("div", "lbl", "Last session · " + shortDate(last.date)));
        lastBox.appendChild(el("div", "mono", groupSets(last.sets)));
      } else {
        lastBox.appendChild(el("div", "lbl", "First time logging this exercise"));
      }
      b.appendChild(lastBox);
      var f2 = el("div", "m-form");
      var lw = el("label"); lw.appendChild(el("span", "lbl", "Weight (kg)"));
      var iw = el("input"); iw.type = "number"; iw.step = "0.5"; iw.min = "0"; iw.inputMode = "decimal"; iw.value = dl.w;
      lw.appendChild(iw);
      var lr = el("label"); lr.appendChild(el("span", "lbl", "Reps"));
      var ir = el("input"); ir.type = "number"; ir.step = "1"; ir.min = "1"; ir.inputMode = "numeric"; ir.value = dl.r;
      lr.appendChild(ir);
      f2.appendChild(lw); f2.appendChild(lr);
      var add = btn("Add", "btn", function () {
        var w = num(iw.value), r = num(ir.value);
        if (w === null || w < 0 || r === null || r < 1) { (w === null || w < 0 ? iw : ir).focus(); return; }
        addSet(w, Math.round(r));
        seedInputs();
        renderDlg();
        render();
      });
      f2.appendChild(add);
      b.appendChild(f2);
      [iw, ir].forEach(function (i) {
        i.addEventListener("keydown", function (ev) { if (ev.key === "Enter") add.click(); });
      });

      var e = findEntry(ui.sel, dl.muscle, dl.ex, false);
      if (e && e.sets.length) {
        b.appendChild(el("div", "lbl", "Logged today"));
        var dfl = prFlags(dl.muscle, dl.ex)[ui.sel] || [];
        e.sets.forEach(function (s, i) {
          var r = el("div", "m-set");
          r.appendChild(el("span", "n mono", "Set " + (i + 1)));
          r.appendChild(el("span", "v mono", fmt(s.w) + " kg × " + s.r + " reps"));
          if (dfl[i]) r.appendChild(badge(dfl[i]));
          var x = btn("✕", "m-x", function () { delSet(ui.sel, dl.muscle, dl.ex, i); renderDlg(); render(); });
          x.setAttribute("aria-label", "Delete set " + (i + 1));
          r.appendChild(x);
          b.appendChild(r);
        });
      } else {
        b.appendChild(el("p", "m-muted", "Enter weight and reps, then Add. Repeat for each set."));
      }
    }
    dlg.appendChild(b);
  }

  // ---- Monthly progress per exercise ----
  function e1rm(w, r) { return w * (1 + r / 30); }
  function monthStats(muscle, ex, y, m) {
    var pre = y + "-" + pad(m + 1) + "-";
    var hs = history(muscle, ex).filter(function (h) { return h.date.indexOf(pre) === 0; });
    if (!hs.length) return null;
    var hi = null, lo = null, rmin = null, rmax = null, best = 0, sets = 0;
    hs.forEach(function (h) {
      h.sets.forEach(function (s) {
        sets++;
        if (!hi || s.w > hi.w || (s.w === hi.w && s.r > hi.r)) hi = { w: s.w, r: s.r, date: h.date };
        if (!lo || s.w < lo.w || (s.w === lo.w && s.r < lo.r)) lo = { w: s.w, r: s.r, date: h.date };
        if (rmin === null || s.r < rmin) rmin = s.r;
        if (rmax === null || s.r > rmax) rmax = s.r;
        var e = e1rm(s.w, s.r);
        if (e > best) best = e;
      });
    });
    return { days: hs.length, sets: sets, hi: hi, lo: lo, rmin: rmin, rmax: rmax, e1: best };
  }
  function prevMonth(y, m) { return m === 0 ? [y - 1, 11] : [y, m - 1]; }
  function monthExercises(y, m) {
    var pre = y + "-" + pad(m + 1) + "-";
    var seen = {}, out = [];
    Object.keys(S.workouts).sort().forEach(function (d) {
      if (d.indexOf(pre) !== 0) return;
      (S.workouts[d] || []).forEach(function (e) {
        if (!e.sets.length) return;
        var k = e.muscle + "\u0001" + e.exercise;
        if (!seen[k]) { seen[k] = 1; out.push({ muscle: e.muscle, exercise: e.exercise }); }
      });
    });
    return out.sort(function (a, b) {
      return a.muscle.localeCompare(b.muscle) || a.exercise.localeCompare(b.exercise);
    });
  }
  function verdict(cur, prev) {
    if (!prev) return { t: "First month logged", c: "" };
    var d = (cur.e1 - prev.e1) / prev.e1 * 100;
    if (d >= 2) return { t: "Stronger ▲ +" + (Math.round(d * 10) / 10) + "%", c: "up" };
    if (d <= -2) return { t: "Weaker ▼ " + (Math.round(d * 10) / 10) + "%", c: "down" };
    return { t: "About the same", c: "" };
  }
  function progressView() {
    var wrap = el("div", "card");
    var head = el("div", "m-head");
    head.appendChild(btn("‹", "btn sm", function () { ui.m--; if (ui.m < 0) { ui.m = 11; ui.y--; } render(); }));
    head.appendChild(el("h2", "", MONTHS[ui.m] + " " + ui.y));
    head.appendChild(btn("Today", "btn sm", function () { var n = new Date(); ui.y = n.getFullYear(); ui.m = n.getMonth(); render(); }));
    head.appendChild(btn("›", "btn sm", function () { ui.m++; if (ui.m > 11) { ui.m = 0; ui.y++; } render(); }));
    wrap.appendChild(head);
    var list = monthExercises(ui.y, ui.m);
    if (!list.length) {
      wrap.appendChild(el("p", "m-muted", "No sets logged this month."));
      return wrap;
    }
    var pm = prevMonth(ui.y, ui.m);
    var lastMuscle = null;
    list.forEach(function (it) {
      if (it.muscle !== lastMuscle) { lastMuscle = it.muscle; wrap.appendChild(el("div", "lbl m-pg", it.muscle)); }
      var st = monthStats(it.muscle, it.exercise, ui.y, ui.m);
      var pv = monthStats(it.muscle, it.exercise, pm[0], pm[1]);
      var v = verdict(st, pv);
      var c = el("div", "m-pcard");
      var h = el("div", "m-ph");
      h.appendChild(el("b", "", it.exercise));
      h.appendChild(el("span", "m-verdict " + v.c, v.t));
      c.appendChild(h);
      var g = el("div", "m-pgrid");
      [["Highest", fmt(st.hi.w) + " kg × " + st.hi.r], ["Lowest", fmt(st.lo.w) + " kg × " + st.lo.r],
       ["Reps range", st.rmin === st.rmax ? String(st.rmin) : st.rmin + " – " + st.rmax],
       ["Days · sets", st.days + " · " + st.sets]].forEach(function (x) {
        var d = el("div", "stat");
        d.appendChild(el("span", "lbl", x[0]));
        d.appendChild(el("b", "mono", x[1]));
        g.appendChild(d);
      });
      c.appendChild(g);
      if (pv) {
        var dw = st.hi.w - pv.hi.w;
        c.appendChild(el("div", "m-muted m-pnote", "vs " + MONTHS[pm[1]] + ": top weight " + fmt(pv.hi.w) + " kg × " + pv.hi.r +
          (dw ? " (" + (dw > 0 ? "+" : "") + fmt(dw) + " kg now)" : " (same now)")));
      }
      c.appendChild(btn("Full chart", "btn sm", function () { openChart(it.muscle, it.exercise); }));
      wrap.appendChild(c);
    });
    wrap.appendChild(el("p", "m-muted", "Stronger / weaker compares your best estimated max (weight and reps together) with last month. Within 2% counts as the same."));
    return wrap;
  }

  function render() {
    if (!host || !host.isConnected) return;
    host.innerHTML = "";
    if (!ui.sel) {
      var tabs = el("div", "subtabs");
      [["cal", "Calendar"], ["prog", "Monthly progress"]].forEach(function (t) {
        var a = el("a", ui.view === t[0] ? "on" : "", t[1]);
        a.href = "javascript:void(0)";
        a.addEventListener("click", function () { ui.view = t[0]; render(); });
        tabs.appendChild(a);
      });
      host.appendChild(tabs);
      if (ui.view === "prog") { host.appendChild(progressView()); return; }
      host.appendChild(planCard(todayKey(), true));
    }
    host.appendChild(ui.sel ? dayView() : calendarView());
  }

  window.MuscleUI = {
    mount: function (h, state) {
      muHost = h; S = state;
      renderMuscles();
    }
  };

  window.WorkoutUI = {
    mount: function (h, state, saveFn) {
      host = h; S = state; persist = saveFn;
      render();
    }
  };

  window.dispatchEvent(new Event("hashchange"));
})();