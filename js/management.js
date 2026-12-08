(function () {
  "use strict";
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  var S = null;
  var persist = null;
  var host = null;
  var now = new Date();
  var ui = { y: now.getFullYear(), m: now.getMonth(), sel: null };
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
  function muscles() {
    return Object.keys(S.customEx);
  }
  function exercises(muscle) {
    return S.customEx[muscle] || [];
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
    findEntry(ui.sel, dl.muscle, dl.ex, true).sets.push({ w: w, r: r });
    save();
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
      h.appendChild(btn("Delete", "btn sm red", function () {
        if (confirm("Delete " + e.exercise + " from this day?")) { delExercise(ui.sel, e.muscle, e.exercise); render(); }
      }));
      c.appendChild(h);
      e.sets.forEach(function (s, i) {
        var r = el("div", "m-set");
        r.appendChild(el("span", "n mono", "Set " + (i + 1)));
        r.appendChild(el("span", "v mono", fmt(s.w) + " kg × " + s.r + " reps"));
        var x = btn("✕", "m-x", function () { delSet(ui.sel, e.muscle, e.exercise, i); render(); });
        x.setAttribute("aria-label", "Delete set " + (i + 1));
        r.appendChild(x);
        c.appendChild(r);
      });
      wrap.appendChild(c);
    });
    return wrap;
  }

  function openDlg() {
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "m-dlg";
      dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });
      document.body.appendChild(dlg);
    }
    dl = { step: "muscle", muscle: null, ex: null, w: "", r: "" };
    renderDlg();
    if (!dlg.open) dlg.showModal();
  }

  function renderDlg() {
    dlg.innerHTML = "";
    var h = el("div", "m-dh");
    if (dl.step !== "muscle") {
      h.appendChild(btn("‹ Back", "btn sm", function () {
        if (dl.step === "sets") { dl.step = "exercise"; dl.ex = null; } else { dl.step = "muscle"; dl.muscle = null; }
        renderDlg();
      }));
    }
    h.appendChild(el("h3", "", dl.step === "muscle" ? "Select muscle" : dl.step === "exercise" ? dl.muscle + ": select exercise" : dl.ex));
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
        el2.appendChild(pickRow(x, function () { dl.ex = x; dl.step = "sets"; renderDlg(); }, function () {
          if (confirm("Remove " + x + " from the list? Logged workouts are kept.")) {
            S.customEx[dl.muscle].splice(i, 1);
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
        dl.ex = name;
        dl.step = "sets";
        renderDlg();
      }));
    } else {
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
        dl.w = iw.value; dl.r = String(Math.round(r));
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
        e.sets.forEach(function (s, i) {
          var r = el("div", "m-set");
          r.appendChild(el("span", "n mono", "Set " + (i + 1)));
          r.appendChild(el("span", "v mono", fmt(s.w) + " kg × " + s.r + " reps"));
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

  function render() {
    if (!host || !host.isConnected) return;
    host.innerHTML = "";
    host.appendChild(ui.sel ? dayView() : calendarView());
  }

  window.WorkoutUI = {
    mount: function (h, state, saveFn) {
      host = h; S = state; persist = saveFn;
      render();
    }
  };

  window.dispatchEvent(new Event("hashchange"));
})();