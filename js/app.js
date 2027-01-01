(function () {
  "use strict";

  var KEY = "soloSystem.v1";
  var DAY_MS = 864e5;

  var FOOD_XP = 20;
  var FOOD_MAX = 300;
  var FOOD_ACT = [
    [1.2, "Sedentary (little or no exercise)"],
    [1.375, "Light (training 1 to 3 days a week)"],
    [1.55, "Moderate (3 to 5 days a week)"],
    [1.725, "Very active (6 to 7 days a week)"],
    [1.9, "Extra active (hard training twice a day)"]
  ];
  var FOOD_GOALS = [
    ["lose", "Lose fat"],
    ["maintain", "Maintain weight"],
    ["gain", "Build muscle"]
  ];

  var CD_FLOORS = 30;
  var CD_MAX = 30;
  var CD_FLOOR_XP = 10;
  var BOSS_CATS = ["str", "int", "vit", "agi", "sen", "wlt", "all"];
  var BOSS_REWARD_ATTR = 200;
  var BOSS_REWARD_ALL = 500;
  var BOSS_PENALTY = 50;
  var BOSS_PEN_DAYS = 3;
  var BOSS_PACE = 70;

  var BOSS_COLORS = {
    str: "#EF4444",
    int: "#60A5FA",
    vit: "#22C55E",
    agi: "#F59E0B",
    sen: "#A78BFA",
    wlt: "#FACC15",
    all: "#F472B6"
  };

  var BOSS_NAMES = {
    str: ["The Iron Colossus", "The Crimson Berserker", "The Titan of Ruin", "The Stonebreaker", "The Warlord of Embers", "The Unbroken Juggernaut"],
    int: ["The Forgotten Sage", "The Mind Devourer", "The Oracle of Chaos", "The Archivist of Ruin", "The Whispering Scholar", "The Riddle King"],
    vit: ["The Abyssal Warden", "The Endless Pursuer", "The Beast of Endurance", "The Ironlung Hydra", "The Wraith of the Long Road", "The Heartless Stalker"],
    agi: ["The Phantom Striker", "The Crimson Predator", "The Silent Hunter", "The Windcutter", "The Blur of Thorns", "The Razor Dancer"],
    sen: ["The Watcher of Shadows", "The Illusionist", "The Eye of Deception", "The Mirage Weaver", "The Sleepless Seer", "The Veil Keeper"],
    wlt: ["The Golden Tyrant", "The Greedy Monarch", "The Collector of Ruins", "The Vault Dragon", "The Gilded Serpent", "The Coinbound Lich"],
    all: ["The Sovereign of Destruction", "The Eternal Devourer", "The Monarch of the Abyss", "The Throne of Calamity", "The Shadow Sovereign", "The Herald of the End"]
  };
  var MAX_TAGS = 5;

  var REPS = [
    ["once", "Normal"],
    ["daily", "Daily"],
    ["weekly", "Weekly"]
  ];

  var REP_LONG = {
    once: "Normal (once)",
    daily: "Daily (every day)",
    weekly: "Weekly (pick days)"
  };

  var WEEKDAYS = [
    [1, "Mon"],
    [2, "Tue"],
    [3, "Wed"],
    [4, "Thu"],
    [5, "Fri"],
    [6, "Sat"],
    [0, "Sun"]
  ];

  var DAILY_XP = 10;
  var DAILY_PENALTY = 25;
  var QUEST_CAP = 300;
  var DUNGEON_CAP = 300;
  var CD_MIN_FLOORS = 3;
  var WORKOUT_XP = 40;
  var WORKOUT_MIN_SETS = 9;
  var WORKOUT_BACK = 7;
  var CD_COUNT_DAY = 3;
  var HABIT_LIMIT = 20;
  var DAILY_MAX = 6;
  var MAX_PENALTY_DAYS = 7;

  var FREEZE_MAX = 3;
  var SOLDIER_PCT = 0.5;
  var SOLDIER_QUOTA = 5;
  var SOLDIER_MAX = 200;
  var HABIT_QUOTA = 50;
  var HABIT_MAX = 60;
  var HB_DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var HB_ORDER = [1, 2, 3, 4, 5, 6, 0];
  var HSLOTS = [["morning", "Morning"], ["afternoon", "Afternoon"], ["evening", "Evening"]];
  var SOLDIER_PAGE = 60;
  var ELITE_EVERY = 25;
  var ELITE_TRIES = 3;
  var BACKUP_DAYS = 7;
  var BACKUP_SNOOZE_DAYS = 2;

  var TRAIN_RATE = 1;
  var TRAIN_CAP = 60;
  var TRAIN_MIN = 5;
  var TRAIN_MAX = 180;
  var TRAIN_PRESETS = [15, 25, 30, 45, 60];

  var MONEY_OUT = ["School", "Personal", "Gym", "Other"];
  var MONEY_IN = ["Allowance", "Freelance", "Other"];
  var WALLETS = [["phys", "Physical"], ["dig", "Digital"]];

  var ATTRS = [
    ["str", "Strength"],
    ["int", "Intelligence"],
    ["vit", "Vitality"],
    ["agi", "Agility"],
    ["sen", "Sense"],
    ["wlt", "Wealth"]
  ];

  var STARTER = [
    ["str", "Iron Body", "Workout"],
    ["int", "Path of Knowledge", "Read for 10 minutes"],
    ["vit", "Trial of Endurance", "Walk for 30 minutes"],
    ["agi", "Combat Reflexes", "Practice boxing for 15 minutes"],
    ["sen", "Silent Observation", "Stare at a wall for 10 minutes"],
    ["wlt", "Financial Awareness", "Track your money"]
  ];

  var DIFF = { easy: 10, normal: 20, hard: 40, epic: 100 };

  var DORDER = ["E", "D", "C", "B", "A", "S"];

  var RANKS = [
    [1, "E"],
    [10, "D"],
    [20, "C"],
    [35, "B"],
    [50, "A"],
    [75, "S"]
  ];

  var TRIAL_XP = { D: 150, C: 300, B: 600, A: 1200, S: 2500 };
  var TRIAL_KINDS = ["q", "streak", "dailies", "wk", "perfect", "boss", "cd"];
  var STREAK_MILES = [7, 14, 30, 60, 100, 200, 365];

  var TRIALS = {
    D: { q: 10, streak: 5, wk: 3 },
    C: { q: 20, streak: 10, wk: 8, perfect: 3 },
    B: { q: 30, streak: 14, wk: 14, perfect: 5, boss: 1, cd: 2 },
    A: { q: 45, streak: 21, wk: 20, perfect: 7, boss: 2, cd: 4 },
    S: { q: 60, streak: 30, wk: 30, perfect: 14, boss: 3, cd: 6 }
  };

  // Level milestones: a title, plus a rest token for reaching each one.
  var MILESTONES = [
    [10, "Awakened", 3],
    [20, "Gate Breaker", 5],
    [30, "Veteran Hunter", 7],
    [40, "Elite Hunter", 9],
    [50, "National Level", 11],
    [60, "Shadow Vanguard", 13],
    [75, "Monarch's Vessel", 15]
  ];

  var ELITES = [
    { id: "igris", name: "Igris", role: "Knight commander", attr: "str", pct: 5 },
    { id: "iron", name: "Iron", role: "Heavy warrior", attr: "sen", pct: 5 },
    { id: "tank", name: "Tank", role: "Ice bear brute", attr: "vit", pct: 5 },
    { id: "tusk", name: "Tusk", role: "Orc mage", attr: "int", pct: 5 },
    { id: "greed", name: "Greed", role: "Hunter turned general", attr: "wlt", pct: 5 },
    { id: "kaisel", name: "Kaisel", role: "Wyvern of the skies", attr: "agi", pct: 5 },
    { id: "beru", name: "Beru", role: "The Ant King", pct: 5 },
    { id: "bellion", name: "Bellion", role: "Grand Marshal", pct: 10, gift: true }
  ];

  var DLOG_DAYS = 400;
  var REBIRTH_LEVEL = 100;
  var BOSS_LEVEL = 5;
  var REBIRTH_PCT = 10;
  var REBIRTH_MAX = 10;

  var TITLE_ATTR = { str: "Titan", int: "Sage", vit: "Ironlung", agi: "Windrunner", sen: "All-Seeing", wlt: "Golden Hand" };

  var TITLES = [
    { id: "lv10", name: "Awakened", pct: 3, need: 10, unit: "levels", desc: "Reach level 10", val: function () { return S.level; } },
    { id: "lv20", name: "Gate Breaker", pct: 5, need: 20, unit: "levels", desc: "Reach level 20", val: function () { return S.level; } },
    { id: "lv30", name: "Veteran Hunter", pct: 7, need: 30, unit: "levels", desc: "Reach level 30", val: function () { return S.level; } },
    { id: "lv40", name: "Elite Hunter", pct: 9, need: 40, unit: "levels", desc: "Reach level 40", val: function () { return S.level; } },
    { id: "lv50", name: "National Level", pct: 11, need: 50, unit: "levels", desc: "Reach level 50", val: function () { return S.level; } },
    { id: "lv60", name: "Shadow Vanguard", pct: 13, need: 60, unit: "levels", desc: "Reach level 60", val: function () { return S.level; } },
    { id: "lv75", name: "Monarch's Vessel", pct: 15, need: 75, unit: "levels", desc: "Reach level 75", val: function () { return S.level; } },
    { id: "streak7", name: "Week Warrior", pct: 5, need: 7, unit: "days", desc: "Reach a 7-day streak", val: function () { return S.longest; } },
    { id: "streak30", name: "Unbroken", pct: 10, need: 30, unit: "days", desc: "Reach a 30-day streak", val: function () { return S.longest; } },
    { id: "streak100", name: "Eternal Flame", pct: 15, need: 100, unit: "days", desc: "Reach a 100-day streak", val: function () { return S.longest; } },
    { id: "lv10", name: "Awakened", pct: 5, need: 10, desc: "Reach level 10", val: function () { return S.level; } },
    { id: "lv25", name: "Veteran Hunter", pct: 8, need: 25, desc: "Reach level 25", val: function () { return S.level; } },
    { id: "lv50", name: "Elite Hunter", pct: 12, need: 50, desc: "Reach level 50", val: function () { return S.level; } },
    { id: "dy50", name: "Disciplined", pct: 5, need: 50, desc: "Complete 50 dailies", val: function () { return S.doneDy; } },
    { id: "dy250", name: "Routine Master", pct: 8, need: 250, desc: "Complete 250 dailies", val: function () { return S.doneDy; } },
    { id: "flaw7", name: "Flawless", pct: 8, need: 7, unit: "days", desc: "Clear every due daily on 7 different days", val: function () { return perfectDays(); } },
    { id: "flaw30", name: "Immaculate", pct: 12, need: 30, unit: "days", desc: "Clear every due daily on 30 different days", val: function () { return perfectDays(); } },
    { id: "q25", name: "Quest Taker", pct: 5, need: 25, desc: "Complete 25 quests", val: function () { return S.doneQ; } },
    { id: "q100", name: "Quest Master", pct: 8, need: 100, desc: "Complete 100 quests", val: function () { return S.doneQ; } },
    { id: "dg1", name: "Gate Breaker", pct: 5, need: 1, desc: "Clear a rank-up dungeon", val: function () { return S.doneD; } },
    { id: "dg3", name: "Dungeon Crawler", pct: 10, need: 3, desc: "Clear 3 rank-up dungeons", val: function () { return S.doneD; } },
    { id: "cd10", name: "Delver", pct: 5, need: 10, desc: "Clear 10 dungeons or master 10 skills", val: function () { return S.doneD + S.doneCd; } },
    { id: "cd25", name: "Labyrinth Walker", pct: 8, need: 25, desc: "Clear 25 dungeons or master 25 skills", val: function () { return S.doneD + S.doneCd; } },
    { id: "cd50", name: "Dungeon Lord", pct: 12, need: 50, desc: "Clear 50 dungeons or master 50 skills", val: function () { return S.doneD + S.doneCd; } },
    { id: "cd100", name: "Dungeon Sovereign", pct: 15, need: 100, desc: "Clear 100 dungeons or master 100 skills", val: function () { return S.doneD + S.doneCd; } },
    { id: "boss1", name: "Boss Slayer", pct: 5, need: 1, desc: "Defeat a boss", val: function () { return S.boss.hist.length; } },
    { id: "boss5", name: "Monarch Hunter", pct: 10, need: 5, desc: "Defeat 5 bosses", val: function () { return S.boss.hist.length; } },
    { id: "train10", name: "Iron Will", pct: 8, need: 600, unit: "min", desc: "Train for 10 hours (timer or logged time)", val: function () { return Math.floor((S.train.total || 0) / 60); } },
    { id: "bank50", name: "Bookkeeper", pct: 5, attr: "wlt", need: 50, desc: "Log 50 money transactions", val: function () { return S.money.tx.length; } },
    { id: "budget", name: "Penny Pincher", pct: 10, attr: "wlt", need: 1, unit: "month", desc: "Finish a full month within every budget", val: function () { return budgetMonths(); } }
  ];

  ATTRS.forEach(function (a) {
    TITLES.push({
      id: "at_" + a[0],
      name: TITLE_ATTR[a[0]],
      pct: 12,
      attr: a[0],
      need: 10,
      desc: "Reach " + a[1] + " level 10",
      val: function () {
        return S.attrs[a[0]];
      }
    });
  });

  // Sidebar entries: [first page, label, pages that live under it, style]
  var NAV = [
    ["dashboard", "Dashboard", ["dashboard"], ""],
    ["daily", "Daily", ["daily"], ""],
    ["quests", "Quests", ["quests"], ""],
    ["dungeons", "Challenges", ["dungeons", "bosses"], ""],
    ["attributes", "Hunter", ["attributes", "arise", "titles", "rebirth"], ""],
    ["skill", "Skill", ["skill"], ""],
    ["management", "Management", ["management"], ""],
    ["statistics", "Statistics", ["statistics"], "sys sep"],
    ["settings", "Settings", ["settings"], "sys"]
  ];

  var PAGES = [
    ["dashboard", "Dashboard"],
    ["daily", "Daily"],
    ["quests", "Quests"],
    ["dungeons", "Dungeons"],
    ["bosses", "Boss Fights"],
    ["attributes", "Attributes"],
    ["arise", "Arise"],
    ["titles", "Titles"],
    ["rebirth", "Rebirth"],
    ["skill", "Skill"],
    ["management", "Management"],
    ["statistics", "Statistics"],
    ["settings", "Settings"],
    ["hall", "The Hidden Hall"]
  ];

  var S = load();
  var flashId = null;
  var ariseView = "normal";
  var ariseShown = SOLDIER_PAGE;
  var foldOpen = { q: false, d: false };
  var moneyMonth = null;
  var moneyFilter = "all";
  var moneyWallet = "all";
  var GOLD_RATE = 0.1;
  var SK_TREES = 10;
  var SK_NODES = 60;
  var skAdd = 0;
  var skEdit = "";
  var MIS_REWARD = 50;
  var MIS_PEN = 100;
  var MIS_BONUS7 = 150;
  var EM_REWARD = 100;
  var EM_PEN = 50;
  var EM_HOURS = 3;
  var EM_CHANCE = 40;
  var MIS_KINDS = ["q", "dy", "hb", "wk", "xp", "food"];
  var SHOP_MAX = 50;
  var SHOP_LOG_MAX = 100;
  var shopEdit = 0;
  var mgmtTab = "";
  var mgGoto = "";
  var dgMode = "";
  var cdForm = null;
  var hbAdd = null;
  var hbEdit = null;
  var hbSlot = null;
  var hbSel = null;
  var hbMonth = null;
  function hbHome() {
    hbAdd = hbEdit = hbSlot = hbSel = hbMonth = null;
    foodHome();
  }
  window.SystemUI = { toast: function (m) { toast(m); }, sfx: function (n) { sfx(n); } };
  var tagFilter = null;
  var questTab = "all";
  var editDay = null;
  var AC = null;

  var SFX = {
    tick: [[660, 0, 0.06, "square", 0.03]],
    step: [[880, 0, 0.05, "triangle", 0.05]],
    done: [[523, 0, 0.1], [784, 0.09, 0.16]],
    undo: [[440, 0, 0.1], [330, 0.09, 0.14]],
    error: [[180, 0, 0.18, "sawtooth", 0.05]],
    attr: [[659, 0, 0.1], [880, 0.08, 0.1], [1175, 0.16, 0.2]],
    level: [[392, 0, 0.14], [523, 0.12, 0.14], [659, 0.24, 0.14], [784, 0.36, 0.3]],
    clear: [
      [330, 0, 0.15, "square", 0.05],
      [392, 0.14, 0.15, "square", 0.05],
      [523, 0.28, 0.15, "square", 0.05],
      [659, 0.42, 0.15, "square", 0.05],
      [784, 0.56, 0.4, "sine", 0.09]
    ]
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function today() {
    return localDay(0);
  }

  function yesterday() {
    return localDay(-1);
  }

  function keyOf(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function localDay(offset) {
    var d = new Date();
    d.setDate(d.getDate() + (offset || 0));
    return keyOf(d);
  }

  function dueInfo(q) {
    if (!q.due) return null;
    if (q.done) return { cls: "", text: "Due " + q.due };

    var diff = Math.round((new Date(q.due + "T00:00:00") - new Date(localDay(0) + "T00:00:00")) / 864e5);

    if (diff < 0) return { cls: "over", text: "Overdue by " + -diff + (diff === -1 ? " day" : " days") };
    if (diff === 0) return { cls: "soon", text: "Due today" };
    if (diff === 1) return { cls: "soon", text: "Due tomorrow" };
    return { cls: diff <= 3 ? "soon" : "", text: "Due in " + diff + " days" };
  }

  function dueBadge(q) {
    var info = dueInfo(q);
    var out = info ? '<span class="due' + (info.cls ? " " + info.cls : "") + '">' + info.text + "</span>" : "";

    if (q.pen) out += ' <span class="due over">Late penalty -' + q.pen.xp + " EXP</span>";
    return out;
  }

  function repOf(q) {
    return q.rep === "daily" || q.rep === "weekly" ? q.rep : "once";
  }

  function isRecurring(q) {
    return repOf(q) !== "once";
  }

  function todayDow() {
    return new Date().getDay();
  }

  function dayName(n) {
    var found = WEEKDAYS.find(function (d) {
      return d[0] === n;
    });
    return found ? found[1] : "";
  }

  function cleanDays(list) {
    var out = [];
    (Array.isArray(list) ? list : []).forEach(function (n) {
      if (typeof n === "number" && n >= 0 && n <= 6 && n % 1 === 0 && out.indexOf(n) < 0) out.push(n);
    });
    return out;
  }

  function daysLabel(days) {
    return WEEKDAYS.filter(function (d) {
      return days.indexOf(d[0]) >= 0;
    })
      .map(function (d) {
        return d[1];
      })
      .join(", ");
  }

  function availableToday(q) {
    return repOf(q) !== "weekly" || (q.days || []).indexOf(todayDow()) >= 0;
  }

  function nextDayText(q) {
    var dow = todayDow();

    for (var i = 1; i <= 7; i++) {
      var n = (dow + i) % 7;
      if ((q.days || []).indexOf(n) >= 0) {
        return i === 1 ? "tomorrow" : i === 7 ? "next " + dayName(n) : dayName(n);
      }
    }

    return "";
  }

  function repBadge(q) {
    var r = repOf(q);
    if (r === "once") return questTab === "all" ? '<span class="due">Normal</span> ' : "";
    if (r === "daily") return '<span class="due">Repeats daily</span> ';

    var out = '<span class="due">Weekly · ' + daysLabel(q.days || []) + "</span> ";
    if (!q.done && !availableToday(q)) out += '<span class="due soon">Next: ' + nextDayText(q) + "</span> ";
    return out;
  }

  function dayKeyAdd(key, n) {
    var d = new Date(key + "T00:00:00");
    d.setDate(d.getDate() + n);
    return keyOf(d);
  }

  function dowOf(key) {
    return new Date(key + "T00:00:00").getDay();
  }

  function weekStart(key) {
    var d = new Date(key + "T00:00:00");
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return keyOf(d);
  }

  function dailyDue(d, key) {
    return d.rep !== "weekly" || (d.days || []).indexOf(dowOf(key)) >= 0;
  }

  function dailyActive(d) {
    return d.done || availableToday(d);
  }

  function schedOptions(sel) {
    return (
      '<option value="daily"' + (sel !== "weekly" ? " selected" : "") + ">Every day</option>" +
      '<option value="weekly"' + (sel === "weekly" ? " selected" : "") + ">Pick days</option>"
    );
  }

  function isRest(key) {
    return S.rest.indexOf(key) >= 0;
  }

  function bridged(from, to) {
    if (!from) return false;
    if (from >= to) return true;

    var k = dayKeyAdd(from, 1);
    for (var i = 0; i < 400 && k < to; i++) {
      if (!isRest(k)) return false;
      k = dayKeyAdd(k, 1);
    }

    return true;
  }

  function grantFreeze() {
    var wk = weekStart(today());
    var f = S.freeze;
    if (f.wk >= wk) return;

    var weeks = Math.max(1, Math.round((Date.parse(wk) - Date.parse(f.wk)) / (7 * DAY_MS)));
    var before = f.n;

    f.n = Math.min(FREEZE_MAX, f.n + weeks);
    f.wk = wk;
    if (f.n > before) toast("[SYSTEM] New week: rest day token earned (" + f.n + "/" + FREEZE_MAX + ")");
  }

  function toggleRest() {
    var t = today();

    if (isRest(t)) {
      S.rest = S.rest.filter(function (k) {
        return k !== t;
      });
      S.freeze.n = Math.min(FREEZE_MAX, S.freeze.n + 1);
      toast("[SYSTEM] Rest day cancelled · token returned");
      sfx("undo");
    } else {
      if (S.freeze.n < 1) {
        toast("[ERROR] No rest day tokens left");
        return;
      }

      S.freeze.n--;
      S.rest.push(t);
      S.rest = S.rest.slice(-30);
      toast("[REST] Rest day active · today’s dailies can’t cost EXP");
      sfx("done");
    }

    save();
    render();
  }

  function restCard() {
    var on = isRest(today());
    var n = S.freeze.n;

    return (
      '<div class="card">' +
        '<div class="row" style="justify-content: space-between">' +
          '<span class="lbl">Rest day</span>' +
          '<b class="mono" style="color: var(--cy)">' + n + " / " + FREEZE_MAX + " tokens</b>" +
        "</div>" +
        '<p class="mono" style="color: ' + (on ? "var(--ok)" : "var(--tx2)") + '; font-size: 13px; margin: 8px 0">' +
          (on
            ? "[ REST DAY ACTIVE ] Nothing you leave undone today costs EXP, and your streak is safe. Cancel to get the token back."
            : "Sick, travelling, or wiped out? Spend a token to skip today’s penalty and keep your streak. You earn 1 token every Monday (max " + FREEZE_MAX + "). Use it before midnight.") +
        "</p>" +
        '<button class="btn" id="dyrest"' + (!on && !n ? " disabled" : "") + ">" + (on ? "Cancel rest day" : "Use rest day today") + "</button>" +
      "</div>"
    );
  }

  function backupBase() {
    return S.backup.last || Date.parse(S.created) || Date.now();
  }

  function backupDue() {
    var b = S.backup;
    var now = Date.now();
    if (!b.on || (b.snooze && now < b.snooze)) return false;
    return now - backupBase() >= BACKUP_DAYS * DAY_MS;
  }

  function backupText() {
    if (!S.backup.last) return "You haven’t exported a backup yet.";

    var days = Math.floor((Date.now() - S.backup.last) / DAY_MS);
    return "Last backup: " + (days < 1 ? "today" : days === 1 ? "yesterday" : days + " days ago") + ".";
  }

  function backupBanner() {
    if (!backupDue()) return "";

    return (
      '<div class="card" style="border-color: var(--warn)">' +
        '<div class="lbl" style="color: var(--warn)">[ BACKUP ]</div>' +
        '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 8px 0">' +
          backupText() + " Your progress lives only in this browser, so clearing site data would erase it." +
        "</p>" +
        '<div class="row">' +
          '<button class="btn" id="bkn">Export now</button>' +
          '<button class="btn" id="bkl">Remind me later</button>' +
        "</div>" +
      "</div>"
    );
  }

  function exportBackup() {
    S.backup.last = Date.now();
    S.backup.snooze = 0;
    save();

    var blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "solo-system-backup-" + today() + ".json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(link.href);
    }, 1000);

    toast("[SYSTEM] Backup exported");
    render();
  }

  function hasLastYear() {
    try {
      return !!localStorage.getItem("soloSystem.lastYear");
    } catch (e) {
      return false;
    }
  }

  function exportLastYear() {
    var raw = "";
    try {
      raw = localStorage.getItem("soloSystem.lastYear") || "";
    } catch (e) {}
    if (!raw) return toast("[ERROR] No saved copy found.");
    var blob = new Blob([raw], { type: "application/json" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "solo-system-before-regression.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
    toast("[SYSTEM] Saved copy downloaded");
  }

  var BASE_TITLE = document.title;
  var titleAlert = "";
  var installEvt = null;

  function notifySupported() {
    return "Notification" in window;
  }

  function notifyStatus() {
    if (!notifySupported()) return "This browser can’t show notifications.";
    if (Notification.permission === "granted") return "Notifications are allowed.";
    if (Notification.permission === "denied") return "Notifications are blocked. Allow them in your browser’s site settings.";
    return "You’ll be asked for permission the first time you start a timer.";
  }

  function askNotify(cb) {
    if (!S.notify || !notifySupported() || Notification.permission !== "default") return;

    var fired = false;
    var done = function () {
      if (fired) return;
      fired = true;
      if (cb) cb();
    };

    try {
      var r = Notification.requestPermission(done);
      if (r && r.then) r.then(done, done);
    } catch (e) {}
  }

  function alertTimer(title, body) {
    titleAlert = "⏰ " + title + " · " + BASE_TITLE;
    document.title = titleAlert;

    if (!S.notify || !notifySupported() || Notification.permission !== "granted") return;
    if (!document.hidden && document.hasFocus && document.hasFocus()) return;

    var opts = {
      body: body,
      tag: "system-timer",
      renotify: true,
      vibrate: [200, 100, 200],
      icon: "icons/icon-192.png",
      badge: "icons/icon-192.png"
    };

    var plain = function () {
      try {
        new Notification(title, opts);
      } catch (e) {}
    };

    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration().then(function (reg) {
          if (reg && reg.showNotification) reg.showNotification(title, opts);
          else plain();
        }, plain);
        return;
      }
    } catch (e) {}

    plain();
  }

  function clearTitleAlert() {
    if (!titleAlert) return;
    titleAlert = "";
    tickTimer();
  }

  function installCard() {
    var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
    if (standalone) return "";

    return (
      '<div class="card">' +
        '<div class="lbl" style="margin-bottom: 8px">Install app</div>' +
        (installEvt
          ? '<button class="btn" id="pwa">Install The System</button>'
          : '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 0">' +
              "Chrome or Edge: use the install icon in the address bar. iPhone: Share, then Add to Home Screen. " +
              "Installing and offline use need https (or localhost)." +
            "</p>") +
      "</div>"
    );
  }

  function soldierPct() {
    return S.soldiers.length * SOLDIER_PCT;
  }

  function pctText(n) {
    return String(+n.toFixed(1));
  }

  function newSoldiers() {
    return S.soldiers.filter(function (s) {
      return !s.name;
    }).length;
  }

  function findSoldier(id) {
    return S.soldiers.find(function (s) {
      return s.id === id;
    });
  }

  function questProg() {
    return S.qCount % SOLDIER_QUOTA;
  }

  function whenText(ts) {
    var d = new Date(ts);
    var now = new Date();
    var yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    var time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

    if (d.toDateString() === now.toDateString()) return "Today, " + time;
    if (d.toDateString() === yest.toDateString()) return "Yesterday, " + time;
    return d.toLocaleDateString([], { month: "short", day: "numeric" }) + ", " + time;
  }

  function questSlotsHtml() {
    var prog = questProg();
    var shown = prog ? S.qLog.slice(-prog) : [];
    var hidden = prog - shown.length;
    var rows = [];

    for (var i = 0; i < SOLDIER_QUOTA; i++) {
      var text;
      var on = true;

      if (i < hidden) {
        text = "Earlier quest";
      } else if (i - hidden < shown.length) {
        var e = shown[i - hidden];
        text = esc(e.t) + ' <span style="color: var(--mu)">· ' + whenText(e.at) + "</span>";
      } else {
        text = "—";
        on = false;
      }

      rows.push(
        '<div class="mono" style="font-size: 13px; padding: 3px 0; color: ' + (on ? "var(--tx)" : "var(--mu)") + '">' +
          '<span style="color: ' + (on ? "var(--cy)" : "var(--mu)") + '">' + (on ? "✔" : "○") + "</span> " + (i + 1) + ". " + text +
        "</div>"
      );
    }

    return '<div style="margin-top: 10px">' + rows.join("") + "</div>";
  }

  function questsToNext() {
    return SOLDIER_QUOTA - questProg();
  }

  function findHabit(id) {
    return S.habits.find(function (h) {
      return h.id === id;
    });
  }

  function habitEntry(date, id) {
    var list = S.hDone[date] || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return i;
    return -1;
  }

  function habitProg() {
    return S.hCount % HABIT_QUOTA;
  }

  function habitsToNext() {
    return HABIT_QUOTA - habitProg();
  }

  function dowOf(date) {
    var p = date.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).getDay();
  }

  function dayLabel(date, opts) {
    var p = date.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(undefined, opts);
  }

  function sortDays(list) {
    var seen = {};
    return list
      .filter(function (d) {
        if (typeof d !== "number" || d < 0 || d > 6 || d % 1 || seen[d]) return false;
        seen[d] = true;
        return true;
      })
      .sort(function (a, b) {
        return HB_ORDER.indexOf(a) - HB_ORDER.indexOf(b);
      });
  }

  function scheduledOn(h, date) {
    if (habitEntry(date, h.id) >= 0) return true;
    if (h.at && date < h.at) return false;
    return h.freq !== "weekly" || h.days.indexOf(dowOf(date)) >= 0;
  }

  function habitsOn(date, slot) {
    return S.habits.filter(function (h) {
      return (!slot || h.slot === slot) && scheduledOn(h, date);
    });
  }

  function habitsToday() {
    var t = today();
    return habitsOn(t).filter(function (h) {
      return habitEntry(t, h.id) >= 0;
    }).length;
  }

  function habitMeta(h) {
    return h.freq === "weekly" ? "Weekly · " + h.days.map(function (d) { return HB_DOW[d]; }).join(", ") : "";
  }

  function addHabit(slot, text, subsText, freq, days) {
    var t = String(text || "").trim().slice(0, 60);
    if (!t) return false;
    if (S.habits.length >= HABIT_LIMIT) {
      toast("[ERROR] You can keep up to " + HABIT_LIMIT + " habits. Quality over quantity, Hunter.");
      return false;
    }
    var dl = freq === "weekly" ? sortDays(days || []) : [];
    S.habits.push({
      id: S.nextHb++,
      t: t,
      slot: slot,
      freq: dl.length ? "weekly" : "daily",
      days: dl,
      at: today(),
      subs: parseSteps(subsText || "", []),
      subDay: today()
    });
    save();
    return true;
  }

  function editHabit(id, text, subsText, freq, days) {
    var h = findHabit(id);
    var t = String(text || "").trim().slice(0, 60);
    if (!h || !t) return false;
    var dl = freq === "weekly" ? sortDays(days || []) : [];
    h.t = t;
    h.freq = dl.length ? "weekly" : "daily";
    h.days = dl;
    h.subs = parseSteps(subsText || "", h.subs);
    h.subDay = today();
    save();
    return true;
  }

  function resetHabitSubs() {
    var d = today();
    var changed = false;
    S.habits.forEach(function (h) {
      if (!h.subs.length || h.subDay === d) return;
      h.subs.forEach(function (s) {
        s.done = false;
      });
      h.subDay = d;
      changed = true;
    });
    if (changed) save();
  }

  function removeHabit(id) {
    S.habits = S.habits.filter(function (h) {
      return h.id !== id;
    });
    save();
  }

  function toggleHabit(id, date) {
    var h = findHabit(id);
    var d = date || today();
    if (!h || d > today()) return;
    var at = habitEntry(d, id);
    if (at < 0 && clockBlocked()) return;

    if (at < 0) {
      var e = { id: id };
      var raised = false;
      var full = armyFull();
      if (full) {
        e.nc = 1;
      } else {
        S.hCount++;
        if (S.hCount % HABIT_QUOTA === 0) {
          raised = true;
          e.sid = summonSoldier().id;
        }
      }
      if (!S.hDone[d]) S.hDone[d] = [];
      S.hDone[d].push(e);
      toast(
        raised
          ? "[ARISE] A new shadow soldier rises from your habits. Name it in the Arise tab."
          : full
            ? "[HABIT] Done. Your army is full (" + SOLDIER_MAX + " / " + SOLDIER_MAX + "), so this one doesn't count."
            : "[HABIT] Done · " + habitProg() + " / " + HABIT_QUOTA + " · " + habitsToNext() + " more to the next soldier"
      );
      sfx(raised ? "level" : "done");
    } else {
      var old = S.hDone[d][at];
      S.hDone[d].splice(at, 1);
      if (!S.hDone[d].length) delete S.hDone[d];
      if (!old.nc && S.hCount > 0) {
        S.hCount--;
        if (old.sid && findSoldier(old.sid)) removeSoldier(old.sid);
      }
      sfx("tick");
    }

    save();
    render();
  }

  function habitFormHtml(slot, h) {
    var label = HSLOTS.filter(function (z) {
      return z[0] === slot;
    })[0][1].toLowerCase();
    var weekly = !!h && h.freq === "weekly";
    var chips = HB_ORDER.map(function (d) {
      return (
        '<label><input type="checkbox" value="' + d + '"' + (weekly && h.days.indexOf(d) >= 0 ? " checked" : "") + "> " + HB_DOW[d] + "</label>"
      );
    }).join("");

    return (
      '<div class="hb-form">' +
        '<label><span class="lbl">' + (h ? "Edit habit" : "New " + label + " habit") + "</span>" +
        '<input id="hbIn" type="text" maxlength="60" placeholder="Main habit, e.g. Morning routine" value="' + (h ? esc(h.t) : "") + '"></label>' +
        '<div class="hb-fq"><span class="lbl">How often</span>' +
          '<div class="hb-freq">' +
            '<label><input type="radio" name="hbf" value="daily"' + (weekly ? "" : " checked") + "> Daily</label>" +
            '<label><input type="radio" name="hbf" value="weekly"' + (weekly ? " checked" : "") + "> Weekly</label>" +
          "</div>" +
          '<div class="wdays hb-days"' + (weekly ? "" : " hidden") + ">" + chips + "</div>" +
        "</div>" +
        '<label><span class="lbl">Subtasks (optional, one per line)</span>' +
        '<textarea id="hbSubs" rows="3" placeholder="Brush teeth&#10;Drink water">' + (h ? esc(h.subs.map(function (s) { return s.t; }).join("\n")) : "") + "</textarea></label>" +
        '<div class="row">' +
          '<button class="btn" data-hbsave="' + slot + '"' + (h ? ' data-hbid="' + h.id + '"' : "") + ">Save</button>" +
          '<button class="btn" data-hbcancel="1">Cancel</button>' +
        "</div>" +
      "</div>"
    );
  }

  function habitItemHtml(h, date, off, nav) {
    if (hbEdit === h.id) return '<div class="hb-item">' + habitFormHtml(h.slot, h) + "</div>";

    var on = habitEntry(date, h.id) >= 0;
    var live = !off && date <= today();
    var meta = habitMeta(h);
    var html =
      '<div class="hb-item' + (on ? " on" : "") + (off ? " off" : "") + '">' +
        '<div class="hb-row">' +
          '<button class="hb-main" data-hbtoggle="' + h.id + '" data-hbd="' + date + '" aria-pressed="' + on + '"' + (live ? "" : " disabled") + ">" +
            '<span class="hb-ck"></span>' +
            '<span class="hb-tx"><span class="hb-t">' + esc(h.t) + "</span>" + (meta ? '<small class="hb-meta">' + meta + "</small>" : "") + "</span>" +
          "</button>" +
          (nav ? '<span class="hb-mv"><button class="m-x" data-hbmv="' + h.id + ':-1" data-hbd="' + date + '" aria-label="Move ' + esc(h.t) + ' up"' + (nav.up ? "" : " disabled") + '>↑</button><button class="m-x" data-hbmv="' + h.id + ':1" data-hbd="' + date + '" aria-label="Move ' + esc(h.t) + ' down"' + (nav.down ? "" : " disabled") + ">↓</button></span>" : "") +
          '<button class="m-x hb-edit" data-hbedit="' + h.id + '" aria-label="Edit ' + esc(h.t) + '">✎</button>' +
          '<button class="m-x" data-hbdel="' + h.id + '" aria-label="Remove ' + esc(h.t) + '">✕</button>' +
        "</div>";

    if (h.subs.length) {
      var check = date === today() && !off;
      var n = h.subs.filter(function (s) {
        return s.done;
      }).length;
      html += '<div class="hb-subs"><small class="mono">' + (check ? n + " / " : "") + h.subs.length + " subtasks</small>";
      h.subs.forEach(function (s, i) {
        html += check
          ? '<label class="' + (s.done ? "on" : "") + '"><input type="checkbox" data-hbsub="' + h.id + ":" + i + '"' + (s.done ? " checked" : "") + "> " + esc(s.t) + "</label>"
          : '<span class="hb-bul">• ' + esc(s.t) + "</span>";
      });
      html += "</div>";
    }

    return html + "</div>";
  }

  function habitCalHtml(date) {
    var t = new Date();
    var m = hbMonth || { y: t.getFullYear(), m: t.getMonth() };
    var first = new Date(m.y, m.m, 1).getDay();
    var days = new Date(m.y, m.m + 1, 0).getDate();
    var tk = today();
    var cells = HB_DOW.map(function (w) {
      return '<div class="m-wd">' + w + "</div>";
    }).join("");

    for (var i = 0; i < first; i++) cells += '<div class="m-day blank"></div>';

    for (var d = 1; d <= days; d++) {
      var key = m.y + "-" + (m.m < 9 ? "0" : "") + (m.m + 1) + "-" + (d < 10 ? "0" : "") + d;
      var sch = habitsOn(key);
      var done = sch.filter(function (h) {
        return habitEntry(key, h.id) >= 0;
      }).length;
      var cls = "m-day" + (sch.length ? (done === sch.length ? " hb-full" : done ? " hb-part" : " hb-pend") : "") + (key === tk ? " today" : "") + (key === date ? " hb-sel" : "");
      cells +=
        '<button class="' + cls + '" data-hbday="' + key + '" aria-label="' + key + (sch.length ? ", " + done + " of " + sch.length + " habits done" : "") + '">' + d + "</button>";
    }

    return (
      '<div class="card">' +
        '<div class="m-head">' +
          '<button class="btn sm" data-hbmo="-1" aria-label="Previous month">‹</button>' +
          "<h2>" + new Date(m.y, m.m, 1).toLocaleDateString(undefined, { month: "long", year: "numeric" }) + "</h2>" +
          '<button class="btn sm" data-hbmo="0">Today</button>' +
          '<button class="btn sm" data-hbmo="1" aria-label="Next month">›</button>' +
        "</div>" +
        '<div class="m-cal hb-cal">' + cells + "</div>" +
        '<p class="m-muted">Glowing = every habit done that day. Dim = some done. Dotted = scheduled but not done yet. Tap a date, then open a block below.</p>' +
      "</div>"
    );
  }

  function habitSlotHtml(date) {
    var slot = HSLOTS.filter(function (z) {
      return z[0] === hbSlot;
    })[0];
    var due = habitsOn(date, slot[0]);
    var others = S.habits.filter(function (h) {
      return h.slot === slot[0] && due.indexOf(h) < 0;
    });
    var isToday = date === today();
    var html =
      '<div class="m-head">' +
        '<button class="btn sm" data-hbslotback="1">‹ Calendar</button>' +
        "<h2>" + slot[1] + "</h2>" +
        '<button class="btn sm hb-plus" data-hbadd="' + slot[0] + '" aria-label="Add ' + slot[1].toLowerCase() + ' habit">+</button>' +
      "</div>" +
      '<p class="m-muted" style="margin-top: -4px">' + dayLabel(date, { weekday: "long", month: "long", day: "numeric" }) +
        (isToday ? " · Today" : date > today() ? " · Upcoming, view only" : "") + "</p>";

    html += '<div class="card">';
    if (hbAdd === slot[0]) html += habitFormHtml(slot[0], null);
    if (!due.length && hbAdd !== slot[0]) html += '<p class="m-muted" style="margin: 0">Nothing scheduled for this day. Tap + to add a habit.</p>';
    due.forEach(function (h, i) {
      html += habitItemHtml(h, date, false, { up: i > 0, down: i < due.length - 1 });
    });
    html += "</div>";

    if (others.length) {
      html +=
        '<details class="fold" data-fold="hb-others"' + (foldOpen["hb-others"] || others.some(function (h) { return h.id === hbEdit; }) ? " open" : "") + ">" +
          "<summary>Not scheduled this day (" + others.length + ")</summary>" +
          '<div class="card">';
      others.forEach(function (h) {
        html += habitItemHtml(h, date, true);
      });
      html += "</div></details>";
    }

    return html;
  }

  function habitsHtml() {
    var date = hbSel || today();
    if (hbSlot) return habitSlotHtml(date);

    var prog = habitProg();
    var full = armyFull();
    var html =
      '<div class="card">' +
        '<div class="row" style="justify-content: space-between">' +
          '<span class="lbl">Next shadow soldier</span>' +
          '<b class="mono" style="color: var(--cy)">' + (full ? "Army full" : prog + " / " + HABIT_QUOTA + " habits") + "</b>" +
        "</div>" +
        '<span class="gbar"><i style="width: ' + (full ? 100 : Math.round((prog / HABIT_QUOTA) * 100)) + '%"></i></span>' +
        '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 8px 0 0">' +
          "Habits give no EXP. Every " + HABIT_QUOTA + " habits you finish raise one shadow soldier. Today: " + habitsToday() + " / " + habitsOn(today()).length + " done." +
        "</p>" +
      "</div>" +
      habitCalHtml(date) +
      '<div class="lbl" style="margin: 4px 2px 10px">' + dayLabel(date, { weekday: "long", month: "long", day: "numeric" }) + (date === today() ? " · Today" : "") + "</div>" +
      '<div class="hb-slots">';

    HSLOTS.forEach(function (sl) {
      var list = habitsOn(date, sl[0]);
      var n = list.filter(function (h) {
        return habitEntry(date, h.id) >= 0;
      }).length;
      html +=
        '<div class="hb-slotrow">' +
          '<button class="hb-slotbtn" data-hbslot="' + sl[0] + '">' +
            '<span class="mg-t">' + sl[1] + "</span>" +
            '<span class="mono m-muted">' + (list.length ? n + " / " + list.length + " done" : "No habits") + "</span>" +
          "</button>" +
          '<button class="btn hb-plus" data-hbslotadd="' + sl[0] + '" aria-label="Add ' + sl[1].toLowerCase() + ' habit">+</button>' +
        "</div>";
    });

    return html + "</div>";
  }

  var foodView = "log";
  var foodDate = "";
  var foodForm = null;
  var foodSel = {};

  function foodHome() {
    foodView = "log";
    foodDate = "";
    foodForm = null;
    foodSel = {};
  }

  function num1(v) {
    return Math.round(v * 10) / 10;
  }

  function foodLog(date) {
    return S.food.log[date] || [];
  }

  function foodTotals(date) {
    var t = { cal: 0, p: 0, c: 0 };
    foodLog(date).forEach(function (e) {
      t.cal += e.cal * e.q;
      t.p += e.p * e.q;
      t.c += e.c * e.q;
    });
    return { cal: Math.round(t.cal), p: num1(t.p), c: num1(t.c) };
  }

  function foodMet(date) {
    var tg = S.food.target;
    if (!tg) return false;
    var t = foodTotals(date);
    return t.cal >= tg.cal * 0.9 && t.cal <= tg.cal * 1.1 && t.p >= tg.p * 0.9;
  }

  function foodCalc(pf) {
    var bmi = pf.w / Math.pow(pf.h / 100, 2);
    var bmr = 10 * pf.w + 6.25 * pf.h - 5 * pf.age + (pf.sex === "m" ? 5 : -161);
    var tdee = bmr * pf.act;
    var cal = pf.goal === "lose" ? tdee - 500 : pf.goal === "gain" ? tdee + 300 : tdee;
    cal = Math.max(1200, Math.round(cal / 10) * 10);
    var p = Math.round(pf.w * (pf.goal === "lose" ? 2 : 1.8));
    var fat = Math.round((cal * 0.25) / 9);
    var c = Math.max(0, Math.round((cal - p * 4 - fat * 9) / 4));
    return { bmi: num1(bmi), bmr: Math.round(bmr), tdee: Math.round(tdee), cal: cal, p: p, c: c, fat: fat };
  }

  function bmiLabel(b) {
    return b < 18.5 ? "Underweight" : b < 25 ? "Normal weight" : b < 30 ? "Overweight" : "Obese";
  }

  function foodBar(label, val, goal, unit) {
    var pct = goal ? Math.min(100, Math.round((val / goal) * 100)) : 0;
    return (
      '<div class="fd-row"><div class="fd-top"><span>' + label + '</span><b class="mono">' + val + (goal ? " / " + goal : "") + " " + unit + "</b></div>" +
      '<span class="gbar"><i style="width: ' + pct + '%"></i></span></div>'
    );
  }

  function foodFormHtml() {
    var f = foodForm;
    return (
      '<div class="card fd-form">' +
        '<span class="lbl">' + (f.id ? "Edit saved food" : "New food") + "</span>" +
        '<label><span class="lbl">Name</span><input id="fdN" type="text" maxlength="40" placeholder="e.g. Chicken breast 100 g" value="' + esc(f.n) + '"></label>' +
        '<div class="fd-nums">' +
          '<label><span class="lbl">Calories</span><input id="fdCal" type="number" inputmode="decimal" min="0" max="5000" step="1" value="' + esc(f.cal) + '"></label>' +
          '<label><span class="lbl">Protein (g)</span><input id="fdP" type="number" inputmode="decimal" min="0" max="500" step="0.1" value="' + esc(f.p) + '"></label>' +
          '<label><span class="lbl">Carbs (g)</span><input id="fdC" type="number" inputmode="decimal" min="0" max="500" step="0.1" value="' + esc(f.c) + '"></label>' +
        "</div>" +
        '<p class="m-muted" style="margin: 0">Values for one serving. Save it to log it again with one tap, or log it just this once.</p>' +
        '<div class="row">' +
          (f.id
            ? '<button class="btn" data-fsave="edit">Save changes</button>'
            : '<button class="btn" data-fsave="log">Save and log</button><button class="btn" data-fsave="once">Log only (don\u2019t save)</button><button class="btn" data-fsave="only">Save only</button>') +
          '<button class="btn" data-fcancel="1">Cancel</button>' +
        "</div>" +
      "</div>"
    );
  }

  function foodLogHtml() {
    var date = foodDate || today();
    var isToday = date === today();
    var tg = S.food.target;
    var t = foodTotals(date);
    var paid = S.food.paid[date];
    var saved = S.food.foods.slice().sort(function (a, b) {
      return a.n.toLowerCase() < b.n.toLowerCase() ? -1 : 1;
    });

    var html =
      '<div class="fd-date">' +
        '<button class="btn sm" data-fdate="-1" aria-label="Previous day">‹</button>' +
        "<b>" + dayLabel(date, { weekday: "long", month: "long", day: "numeric" }) + (isToday ? " · Today" : "") + "</b>" +
        '<button class="btn sm" data-fdate="1" aria-label="Next day"' + (isToday ? " disabled" : "") + ">›</button>" +
      "</div>";

    html +=
      '<div class="card">' +
        (tg
          ? foodBar("Calories", t.cal, tg.cal, "kcal") + foodBar("Protein", t.p, tg.p, "g") + foodBar("Carbs", t.c, tg.c, "g")
          : foodBar("Calories", t.cal, 0, "kcal") + foodBar("Protein", t.p, 0, "g") + foodBar("Carbs", t.c, 0, "g") +
            '<p class="m-muted" style="margin: 10px 0 0">No daily targets yet. Open Calculator to get yours.</p>') +
      "</div>";

    if (tg) {
      var met = foodMet(date);
      html +=
        '<div class="card fd-claim">' +
          "<div>" +
            '<b>' + (paid ? "Reward claimed · +" + paid + " EXP" : "Daily food reward · +" + scaled(FOOD_XP) + " EXP") + "</b>" +
            '<small class="m-muted">Calories within 10% of your target and at least 90% of your protein.</small>' +
          "</div>" +
          (paid
            ? '<button class="btn sm" data-funclaim="' + date + '">Undo</button>'
            : '<button class="btn sm" data-fclaim="' + date + '"' + (met ? "" : " disabled") + ">Claim</button>") +
        "</div>";
    }

    if (foodForm) html += foodFormHtml();

    html +=
      '<div class="card">' +
        '<div class="row" style="justify-content: space-between; margin-bottom: 8px">' +
          '<span class="lbl">Saved foods · tap to select</span>' +
          '<button class="btn sm hb-plus" data-fnew="1" aria-label="New food">+</button>' +
        "</div>" +
        (saved.length
          ? '<div class="fd-chips">' +
              saved.map(function (f) {
                return '<button class="fd-chip' + (foodSel[f.id] ? " on" : "") + '" data-fpick="' + f.id + '" aria-pressed="' + (foodSel[f.id] ? "true" : "false") + '"><b>' + esc(f.n) + "</b><small>" + f.cal + " kcal · P " + f.p + " · C " + f.c + "</small></button>";
              }).join("") +
            "</div>"
          : '<p class="m-muted" style="margin: 0">No saved foods yet. Tap + to add your first one.</p>') +
        foodSelHtml() +
      "</div>";

    var log = foodLog(date);
    html +=
      '<div class="card">' +
        '<div class="lbl" style="margin-bottom: 6px">Eaten</div>' +
        (log.length
          ? log.map(function (e) {
              return (
                '<div class="fd-entry">' +
                  '<div class="fd-en"><b>' + esc(e.n) + "</b><small>" + Math.round(e.cal * e.q) + " kcal · P " + num1(e.p * e.q) + " · C " + num1(e.c * e.q) + "</small></div>" +
                  '<span class="fd-q"><button class="m-x" data-fq="' + e.id + ':-1" aria-label="Less">−</button><b class="mono">×' + e.q + '</b><button class="m-x" data-fq="' + e.id + ':1" aria-label="More">+</button></span>' +
                  '<button class="m-x" data-fdel="' + e.id + '" aria-label="Remove ' + esc(e.n) + '">✕</button>' +
                "</div>"
              );
            }).join("")
          : '<p class="m-muted" style="margin: 0">Nothing logged yet.</p>') +
      "</div>";

    if (saved.length) {
      html +=
        '<details class="fold" data-fold="fdmg"' + (foodOpenMg() ? " open" : "") + "><summary>Manage saved foods (" + saved.length + ")</summary>" +
          '<div class="card">' +
            saved.map(function (f) {
              return (
                '<div class="fd-entry"><div class="fd-en"><b>' + esc(f.n) + "</b><small>" + f.cal + " kcal · P " + f.p + " · C " + f.c + "</small></div>" +
                '<button class="m-x" data-fedit="' + f.id + '" aria-label="Edit ' + esc(f.n) + '">✎</button>' +
                '<button class="m-x" data-fremove="' + f.id + '" aria-label="Delete ' + esc(f.n) + '">✕</button></div>'
              );
            }).join("") +
          "</div>" +
        "</details>";
    }

    return html;
  }

  function foodSelHtml() {
    var ids = Object.keys(foodSel);
    if (!ids.length) return "";
    var tot = { cal: 0, p: 0, c: 0 };
    var rows = ids
      .map(function (id) {
        var f = S.food.foods.filter(function (x) { return x.id === +id; })[0];
        if (!f) return "";
        var q = foodSel[id];
        tot.cal += f.cal * q;
        tot.p += f.p * q;
        tot.c += f.c * q;
        return (
          '<div class="fd-entry"><div class="fd-en"><b>' + esc(f.n) + "</b><small>" + Math.round(f.cal * q) + " kcal</small></div>" +
          '<span class="fd-q"><button class="m-x" data-fselq="' + id + ':-1" aria-label="Less">−</button><b class="mono">×' + q + '</b><button class="m-x" data-fselq="' + id + ':1" aria-label="More">+</button></span>' +
          '<button class="m-x" data-fselq="' + id + ':0" aria-label="Unselect ' + esc(f.n) + '">✕</button></div>'
        );
      })
      .join("");
    return (
      '<div class="fd-sel">' +
        '<div class="lbl" style="margin-bottom: 4px">Your meal</div>' +
        rows +
        '<div class="fd-selbar"><b class="mono">' + Math.round(tot.cal) + " kcal · P " + num1(tot.p) + " · C " + num1(tot.c) + "</b>" +
        '<span class="row"><button class="btn sm" data-fselclear="1">Clear</button><button class="btn sm" data-fselgo="1">Log meal</button></span></div>' +
      "</div>"
    );
  }

  function foodOpenMg() {
    return !!foldOpen.fdmg;
  }

  function foodCalcHtml() {
    var pf = S.food.profile || { sex: "m", age: "", h: "", w: "", act: 1.55, goal: "maintain" };
    var tg = S.food.target;
    var res = S.food.profile ? foodCalc(S.food.profile) : null;

    return (
      '<div class="card fd-form">' +
        '<span class="lbl">Your body and goal</span>' +
        '<div class="fd-nums">' +
          '<label><span class="lbl">Sex</span><select id="fcS"><option value="m"' + (pf.sex === "m" ? " selected" : "") + '>Male</option><option value="f"' + (pf.sex === "f" ? " selected" : "") + ">Female</option></select></label>" +
          '<label><span class="lbl">Age</span><input id="fcA" type="number" inputmode="numeric" min="14" max="100" value="' + esc(pf.age) + '"></label>' +
          '<label><span class="lbl">Height (cm)</span><input id="fcH" type="number" inputmode="decimal" min="100" max="250" value="' + esc(pf.h) + '"></label>' +
          '<label><span class="lbl">Weight (kg)</span><input id="fcW" type="number" inputmode="decimal" min="25" max="300" step="0.1" value="' + esc(pf.w) + '"></label>' +
        "</div>" +
        '<label><span class="lbl">Activity</span><select id="fcAct">' +
          FOOD_ACT.map(function (a) {
            return '<option value="' + a[0] + '"' + (a[0] === pf.act ? " selected" : "") + ">" + a[1] + "</option>";
          }).join("") +
        "</select></label>" +
        '<label><span class="lbl">Goal</span><select id="fcG">' +
          FOOD_GOALS.map(function (g) {
            return '<option value="' + g[0] + '"' + (g[0] === pf.goal ? " selected" : "") + ">" + g[1] + "</option>";
          }).join("") +
        "</select></label>" +
        '<div class="row"><button class="btn" data-fcalc="1">Calculate and save targets</button></div>' +
      "</div>" +

      (res && tg
        ? '<div class="card">' +
            '<div class="fd-bmi"><div><span class="lbl">BMI</span><div class="big" style="font-size: 36px">' + res.bmi + "</div></div>" +
            "<b>" + bmiLabel(res.bmi) + "</b></div>" +
            '<div class="fd-targets">' +
              '<div class="stat"><span class="lbl">Calories / day</span><b>' + tg.cal + "</b></div>" +
              '<div class="stat"><span class="lbl">Protein / day</span><b>' + tg.p + " g</b></div>" +
              '<div class="stat"><span class="lbl">Carbs / day</span><b>' + tg.c + " g</b></div>" +
            "</div>" +
            '<p class="m-muted" style="margin: 12px 0 0">' +
              "Resting burn about " + res.bmr + " kcal, daily burn about " + res.tdee + " kcal. Fat is about " + tg.fat + " g to fill the rest. " +
              "Protein is " + (S.food.profile.goal === "lose" ? "2.0" : "1.8") + " g per kg of body weight." +
            "</p>" +
            '<p class="m-muted" style="margin: 8px 0 0">These are estimates (Mifflin-St Jeor). BMI uses the standard WHO ranges and does not account for muscle, so it can read high for lifters.</p>' +
          "</div>"
        : "")
    );
  }

  function foodHtml() {
    return (
      '<div class="subtabs" style="margin-top: -4px">' +
        '<button class="fd-tab' + (foodView === "log" ? " on" : "") + '" data-fview="log">Log</button>' +
        '<button class="fd-tab' + (foodView === "calc" ? " on" : "") + '" data-fview="calc">Calculator</button>' +
      "</div>" +
      (foodView === "calc" ? foodCalcHtml() : foodLogHtml())
    );
  }

  function foodSaveForm(mode) {
    var n = $("fdN").value.trim();
    var cal = parseFloat($("fdCal").value);
    var p = parseFloat($("fdP").value);
    var c = parseFloat($("fdC").value);
    if (!n) return toast("[ERROR] Enter the food name.");
    if (isNaN(cal) || cal < 0 || cal > 5000) return toast("[ERROR] Enter calories between 0 and 5000.");
    if (isNaN(p) || p < 0 || p > 500) return toast("[ERROR] Enter protein in grams (0 to 500).");
    if (isNaN(c) || c < 0 || c > 500) return toast("[ERROR] Enter carbs in grams (0 to 500).");
    cal = Math.round(cal);
    p = num1(p);
    c = num1(c);

    var F = S.food;
    var food = null;

    if (mode === "once") {
      foodAddEntry({ id: 0, n: n, cal: cal, p: p, c: c });
      foodForm = null;
      sfx("accept");
      toast("[SYSTEM] Logged " + n + " (not saved)");
      save();
      render();
      return;
    }

    if (foodForm.id) {
      food = F.foods.filter(function (f) { return f.id === foodForm.id; })[0];
    } else {
      food = F.foods.filter(function (f) { return f.n.toLowerCase() === n.toLowerCase(); })[0];
    }
    if (food) {
      food.n = n; food.cal = cal; food.p = p; food.c = c;
    } else {
      if (F.foods.length >= FOOD_MAX) return toast("[ERROR] Saved food limit reached (" + FOOD_MAX + ").");
      food = { id: F.nextF++, n: n, cal: cal, p: p, c: c };
      F.foods.push(food);
    }

    if (mode === "log") foodAddEntry(food);
    foodForm = null;
    sfx("accept");
    toast(mode === "log" ? "[SYSTEM] Saved and logged " + n : "[SYSTEM] Food saved");
    save();
    render();
  }

  function foodAddEntry(food, qty) {
    qty = qty || 1;
    var F = S.food;
    var date = foodDate || today();
    if (!F.log[date]) F.log[date] = [];
    var same = food.id
      ? F.log[date].filter(function (e) {
          return e.fid === food.id;
        })[0]
      : null;
    if (same && same.q < 20) {
      same.q = Math.min(20, Math.round((same.q + qty) * 100) / 100);
      return;
    }
    F.log[date].push({ id: F.nextL++, fid: food.id, n: food.n, cal: food.cal, p: food.p, c: food.c, q: qty });
  }

  // ---- Skill tree (real-life skills, built by the player) ----
  var skClosed = {};
  var skSelTree = 0;
  var skMode = "graph";
  var skSel = "";
  var skNewOpen = false;
  var skRen = 0;
  var skView = {};
  function skCount() {
    var d = 0, n = 0;
    S.trees.forEach(function (t) { t.nodes.forEach(function (x) { n++; if (x.d) d++; }); });
    return n ? d + " / " + n + " mastered" : "";
  }
  function skTree(id) { return S.trees.filter(function (t) { return t.id === +id; })[0]; }
  function skNode(t, id) { return t.nodes.filter(function (n) { return n.id === +id; })[0]; }
  function skOpen(t, n) { return n.p.every(function (pid) { var q = skNode(t, pid); return q && q.d; }); }
  function skDepth(t, n) {
    var m = -1;
    n.p.forEach(function (pid) { var q = skNode(t, pid); if (q) m = Math.max(m, skDepth(t, q)); });
    return m + 1;
  }
  function skDesc(t, id) {
    var out = {};
    (function walk(x) {
      t.nodes.forEach(function (k) {
        if (k.p.indexOf(x) >= 0 && !out[k.id]) { out[k.id] = 1; walk(k.id); }
      });
    })(id);
    return out;
  }
  function skReward(t, n) { return scaled(60 + 20 * Math.min(10, skDepth(t, n))); }
  function skBonus(t) { return Math.min(scaled(400), scaled(20 * t.nodes.length)); }
  function skProg(n) {
    return n.t ? " · " + n.c + " / " + n.t + (n.u ? " " + n.u : "") : "";
  }
  function skDueText(n) {
    if (!n.due || n.d) return "";
    var days = Math.round((new Date(n.due + "T00:00:00") - new Date(today() + "T00:00:00")) / 864e5);
    if (days < 0) return '<span class="sk-late">Overdue by ' + -days + " day" + (days === -1 ? "" : "s") + "</span>";
    return "Target date: " + (days === 0 ? "today" : "in " + days + " day" + (days === 1 ? "" : "s"));
  }
  function skFocus(max) {
    var open = [];
    S.trees.forEach(function (t) {
      t.nodes.forEach(function (n) { if (!n.d && skOpen(t, n)) open.push({ t: t, n: n }); });
    });
    var pinned = open.filter(function (x) { return x.n.f; });
    var rest = open.filter(function (x) { return !x.n.f; });
    return pinned.concat(rest).slice(0, max);
  }

  function skParentsHtml(t, n) {
    var bad = skDesc(t, n.id);
    var list = t.nodes.filter(function (x) { return x.id !== n.id && !bad[x.id]; });
    if (!list.length) return "";
    var h = '<div class="lbl" style="margin-top: 6px">Unlocks after (pick none to make it a starting skill)</div><div class="sk-pars">';
    list.forEach(function (x) {
      h += '<label class="chip"><input type="checkbox" class="skpar-e" value="' + x.id + '"' + (n.p.indexOf(x.id) >= 0 ? " checked" : "") + "> " + esc(x.n) + "</label>";
    });
    return h + "</div>";
  }

  function skNodeHtml(t, n) {
    var open = skOpen(t, n);
    var st = n.d ? "done" : open ? "open" : "lock";
    var ref = t.id + ":" + n.id;
    var h = '<li class="sk-li"><div class="sk-n ' + st + '">';
    if (skEdit === ref) {
      h += '<div class="sk-edit"><input id="skEN" type="text" maxlength="40" value="' + esc(n.n) + '">' +
        '<input id="skEG" type="text" maxlength="80" value="' + esc(n.g) + '" placeholder="What counts as mastered">' +
        '<div class="sk-3"><input id="skET" type="number" min="0" max="100000" step="1" inputmode="numeric" value="' + (n.t || "") + '" placeholder="Target">' +
        '<input id="skEU" type="text" maxlength="12" value="' + esc(n.u) + '" placeholder="Unit (reps, s)">' +
        '<input id="skED" type="date" value="' + esc(n.due) + '"></div>' +
        skParentsHtml(t, n) +
        '<div class="row"><button class="btn sm" data-sksave="' + ref + '">Save</button><button class="btn sm" data-skcancel="1">Cancel</button></div></div>';
    } else {
      h += '<div class="sk-main"><b>' + (n.d ? "✔ " : st === "lock" ? "🔒 " : "") + esc(n.n) + "</b>" +
        (n.g ? '<div class="m-muted">' + esc(n.g) + "</div>" : "");
      if (n.t && !n.d && open) {
        h += '<div class="sk-pr"><input type="number" class="sk-c" min="0" max="100000" step="1" inputmode="numeric" data-skc="' + ref + '" value="' + n.c + '"> / ' +
          n.t + (n.u ? " " + esc(n.u) : "") + (n.c >= n.t ? ' <b class="sk-rdy">Ready to master</b>' : "") + "</div>";
      } else if (n.t) {
        h += '<div class="m-muted mono">' + (n.d ? n.t : n.c) + " / " + n.t + (n.u ? " " + esc(n.u) : "") + "</div>";
      }
      var dt = skDueText(n);
      if (dt) h += '<div class="m-muted">' + dt + "</div>";
      if (st === "lock") {
        var need = n.p.map(function (pid) { return skNode(t, pid); }).filter(function (q) { return q && !q.d; }).map(function (q) { return esc(q.n); });
        h += '<div class="m-muted">Needs: ' + need.join(", ") + "</div>";
      } else if (n.p.length > 1) {
        h += '<div class="m-muted">Required: ' + n.p.map(function (pid) { return esc(skNode(t, pid).n); }).join(", ") + "</div>";
      }
      h += "</div>" + '<div class="sk-btns">';
      if (!n.d && open) {
        h += '<button class="btn sm' + (n.f ? " on" : "") + '" data-skpin="' + ref + '" aria-label="Focus" title="Show on the dashboard">' + (n.f ? "★" : "☆") + "</button>";
        h += '<button class="btn sm" data-skm="' + ref + '">Master +' + skReward(t, n) + "</button>";
      }
      if (n.d) h += '<button class="btn sm" data-sku="' + ref + '">Undo</button>';
      h += '<button class="btn sm" data-skedit="' + ref + '">Edit</button>' +
        '<button class="m-x" data-skdel="' + ref + '" aria-label="Remove">✕</button></div>';
    }
    h += "</div>";
    var kids = t.nodes.filter(function (k) { return k.p.length && k.p[0] === n.id; });
    if (kids.length) h += '<ul class="sk-ul">' + kids.map(function (k) { return skNodeHtml(t, k); }).join("") + "</ul>";
    return h + "</li>";
  }

  function skLayout(t) {
    var kids = {};
    var roots = [];
    t.nodes.forEach(function (n) { kids[n.id] = []; });
    t.nodes.forEach(function (n) { if (n.p.length) kids[n.p[0]].push(n); else roots.push(n); });
    var leaves = {};
    function lv(n) {
      var k = kids[n.id];
      leaves[n.id] = k.length ? k.reduce(function (a, c) { return a + lv(c); }, 0) : 1;
      return leaves[n.id];
    }
    var total = roots.reduce(function (a, r) { return a + lv(r); }, 0) || 1;
    var span = Math.min(170, Math.max(36, total * 34));
    var base = roots.length === 1 ? 0 : 80;
    var pos = {};
    var x0 = 0, x1 = 0, y0 = 0, y1 = 0;
    function put(n, a0, a1) {
      var ang = ((a0 + a1) / 2) * Math.PI / 180;
      var r = base + skDepth(t, n) * 125;
      var x = r * Math.sin(ang);
      var y = -r * Math.cos(ang);
      pos[n.id] = { x: x, y: y };
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      var k = kids[n.id];
      var tot = k.reduce(function (a, c) { return a + leaves[c.id]; }, 0);
      var cur = a0;
      k.forEach(function (c) {
        var w = ((a1 - a0) * leaves[c.id]) / tot;
        put(c, cur, cur + w);
        cur += w;
      });
    }
    var cur0 = -span / 2;
    roots.forEach(function (r) {
      var w = (span * leaves[r.id]) / total;
      put(r, cur0, cur0 + w);
      cur0 += w;
    });
    return { pos: pos, x0: x0, x1: x1, y0: y0, y1: y1 };
  }

  function skLabel(n) {
    return n.n.length > 15 ? n.n.slice(0, 14) + "…" : n.n;
  }

  function skGraphHtml(t) {
    var L = skLayout(t);
    var pad = 75;
    var fit = { x: L.x0 - pad, y: L.y0 - pad, w: L.x1 - L.x0 + 2 * pad, h: L.y1 - L.y0 + 2 * pad };
    if (fit.w < 340) { fit.x -= (340 - fit.w) / 2; fit.w = 340; }
    if (fit.h < 300) { fit.y -= (300 - fit.h) / 2; fit.h = 300; }
    var vw = skView[t.id] || fit;
    var h = '<div class="sk-graph"><svg id="skSvg" data-t="' + t.id + '" data-fit="' + esc(JSON.stringify(fit)) + '" viewBox="' + vw.x + " " + vw.y + " " + vw.w + " " + vw.h + '" preserveAspectRatio="xMidYMid meet">' +
      '<defs><filter id="skGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
    t.nodes.forEach(function (n) {
      n.p.forEach(function (pid, i) {
        var a = L.pos[pid], b = L.pos[n.id], q = skNode(t, pid);
        if (!a || !b || !q) return;
        var cls = q.d && n.d ? "lit" : q.d ? "open" : "";
        h += '<line class="sk-e ' + cls + (i ? " alt" : "") + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>';
      });
    });
    t.nodes.forEach(function (n) {
      var q = L.pos[n.id];
      var st = n.d ? "done" : skOpen(t, n) ? "open" : "lock";
      h += '<g class="sk-dn ' + st + (skSel === t.id + ":" + n.id ? " sel" : "") + '" data-skn="' + t.id + ":" + n.id + '" transform="translate(' + q.x + " " + q.y + ')">' +
        '<circle r="26" fill="transparent"/>' +
        '<polygon class="sk-dp" points="0,-17 17,0 0,17 -17,0"' + (st === "lock" ? "" : ' filter="url(#skGlow)"') + "/>" +
        (n.f && !n.d ? '<text class="sk-star" y="4" text-anchor="middle">★</text>' : "") +
        '<text class="sk-lb" y="36" text-anchor="middle">' + esc(skLabel(n)) + "</text></g>";
    });
    h += "</svg>";
    h += '<div class="sk-zoom"><button class="btn sm" data-skzoom="0.8" aria-label="Zoom in">+</button><button class="btn sm" data-skzoom="1.25" aria-label="Zoom out">−</button><button class="btn sm" data-skfit="' + t.id + '" aria-label="Reset view">⟲</button></div>';
    var sn = skSel.split(":");
    var n = +sn[0] === t.id ? skNode(t, sn[1]) : null;
    if (n) h += skPopHtml(t, n, L.pos[n.id].y > (L.y0 + L.y1) / 2);
    return h + "</div>";
  }

  function skPopHtml(t, n, top) {
    var open = skOpen(t, n);
    var ref = t.id + ":" + n.id;
    var h = '<div class="sk-pop' + (top ? " top" : "") + '"><div class="sk-pop-h"><b>' + (n.d ? '<span class="sk-ck">✔</span> ' : "") + esc(n.n) + '</b><button class="m-x" data-skclose="1" aria-label="Close">✕</button></div>';
    if (n.g) h += '<div class="m-muted">' + esc(n.g) + "</div>";
    if (n.t && !n.d && open) {
      h += '<div class="sk-pr"><input type="number" class="sk-c" min="0" max="100000" step="1" inputmode="numeric" data-skc="' + ref + '" value="' + n.c + '"> / ' + n.t +
        (n.u ? " " + esc(n.u) : "") + (n.c >= n.t ? ' <b class="sk-rdy">Ready</b>' : "") + "</div>";
    } else if (n.t) {
      h += '<div class="m-muted mono">' + (n.d ? n.t : n.c) + " / " + n.t + (n.u ? " " + esc(n.u) : "") + "</div>";
    }
    var dt = skDueText(n);
    if (dt) h += '<div class="m-muted">' + dt + "</div>";
    if (!n.d && !open) {
      var need = n.p.map(function (pid) { return skNode(t, pid); }).filter(function (q) { return q && !q.d; }).map(function (q) { return esc(q.n); });
      h += '<div class="m-muted">🔒 Needs: ' + need.join(", ") + "</div>";
    }
    h += '<div class="sk-btns" style="margin-top: 8px">';
    if (!n.d && open) {
      h += '<button class="btn sm' + (n.f ? " on" : "") + '" data-skpin="' + ref + '" aria-label="Focus">' + (n.f ? "★" : "☆") + "</button>";
      h += '<button class="btn sm" data-skm="' + ref + '">Master +' + skReward(t, n) + "</button>";
    }
    if (n.d) h += '<button class="btn sm" data-sku="' + ref + '">Undo</button>';
    h += '<button class="btn sm" data-skedit="' + ref + '">Edit</button><button class="m-x" data-skdel="' + ref + '" aria-label="Remove">✕</button></div></div>';
    return h;
  }

  function skAddFormHtml(t) {
    var html = "";
    if (skAdd === t.id) {
      html += '<div class="sk-form"><div class="lbl">Add a skill</div>' +
        '<input id="skN" type="text" maxlength="40" placeholder="Skill, e.g. Diamond push-up">' +
        '<input id="skG" type="text" maxlength="80" placeholder="What counts as mastered, e.g. clean reps, full range">' +
        '<div class="sk-3"><input id="skT" type="number" min="0" max="100000" step="1" inputmode="numeric" placeholder="Target (optional)">' +
        '<input id="skU" type="text" maxlength="12" placeholder="Unit (reps, s)">' +
        '<input id="skD" type="date" min="' + today() + '"></div>';
      if (t.nodes.length) {
        html += '<div class="lbl" style="margin-top: 8px">Unlocks after (pick none to start a new root)</div><div class="sk-pars">';
        t.nodes.forEach(function (n) { html += '<label class="chip"><input type="checkbox" class="skpar" value="' + n.id + '"> ' + esc(n.n) + "</label>"; });
        html += "</div>";
      }
      html += '<label class="chip" style="margin-top: 8px"><input type="checkbox" id="skAlr"> I already have this skill (no reward)</label>' +
        '<div class="row"><button class="btn" data-skgo="' + t.id + '">Add skill</button><button class="btn" data-skcancel="1">Close</button></div></div>';
    } else {
      html += '<div class="row" style="margin-top: 10px">' +
        (t.nodes.length < SK_NODES ? '<button class="btn sm" data-skopen="' + t.id + '">+ Add skill</button>' : "") +
        '<button class="btn sm" data-skren="' + t.id + '">Rename tree</button>' +
        '<button class="btn sm" data-skdelt="' + t.id + '">Delete tree</button></div>';
    }
    return html;
  }

  function skillsHtml() {
    var newForm =
      '<div class="card fd-form">' +
        '<div class="lbl">New skill tree</div>' +
        '<input id="skTN" type="text" maxlength="40" placeholder="e.g. Planche, Pull-ups, Guitar">' +
        '<button class="btn" id="skTAdd">Create tree</button>' +
      "</div>";
    if (!S.trees.length) {
      return newForm + '<div class="card m-empty">No skill trees yet. Create one, then add skills with what each one requires. A skill stays locked until the skills before it are mastered.</div>';
    }
    var t = skTree(skSelTree) || S.trees[0];
    skSelTree = t.id;
    var html = '<div class="sk-tabs">';
    S.trees.forEach(function (x) {
      html += '<button class="btn sm' + (x.id === t.id ? " on" : "") + '" data-sktree="' + x.id + '">' + esc(x.n) + "</button>";
    });
    if (S.trees.length < SK_TREES) html += '<button class="btn sm" data-sknew="1">+ New</button>';
    html += "</div>";
    if (skNewOpen) html += newForm;
    var done = t.nodes.filter(function (n) { return n.d; }).length;
    if (skRen === t.id) {
      html += '<div class="card"><div class="lbl">Rename tree</div><input id="skRN" type="text" maxlength="40" value="' + esc(t.n) + '">' +
        '<div class="row" style="margin-top: 8px"><button class="btn sm" data-skrsave="' + t.id + '">Save</button><button class="btn sm" data-skcancel="1">Cancel</button></div></div>';
    }
    html += '<div class="card"><div class="td-h"><b>' + esc(t.n) + '</b><span class="mono m-muted">' + done + " / " + t.nodes.length + " mastered</span></div>";
    if (t.nodes.length) html += '<div class="bar"><i style="width: ' + Math.round((done / t.nodes.length) * 100) + '%"></i></div>';
    html += '<div class="sk-tabs" style="margin: 10px 0"><button class="btn sm' + (skMode === "graph" ? " on" : "") + '" data-skmode="graph">Graph</button><button class="btn sm' + (skMode === "list" ? " on" : "") + '" data-skmode="list">List</button></div>';
    if (!t.nodes.length) {
      html += '<p class="m-muted">Empty. Add the first skill.</p>';
    } else if (skMode === "graph") {
      html += skGraphHtml(t);
    } else {
      var roots = t.nodes.filter(function (n) { return !n.p.length; });
      html += '<ul class="sk-ul sk-root">' + roots.map(function (n) { return skNodeHtml(t, n); }).join("") + "</ul>";
    }
    if (t.nodes.length >= 3) html += '<p class="m-muted">Master every skill for a tree bonus of +' + skBonus(t) + " EXP.</p>";
    html += skAddFormHtml(t) + "</div>";
    return html;
  }

  function skBind(v) {
    var svg = v.querySelector("#skSvg");
    if (!svg) return;
    var tid = +svg.dataset.t;
    var fit = JSON.parse(svg.dataset.fit);
    var vw = skView[tid] || (skView[tid] = { x: fit.x, y: fit.y, w: fit.w, h: fit.h });
    function apply() { svg.setAttribute("viewBox", vw.x + " " + vw.y + " " + vw.w + " " + vw.h); }
    function sc() {
      var r = svg.getBoundingClientRect();
      return Math.max(vw.w / r.width, vw.h / r.height) || 1;
    }
    function zoom(f) {
      var nw = Math.max(fit.w * 0.3, Math.min(fit.w * 3, vw.w * f));
      f = nw / vw.w;
      vw.x += (vw.w - vw.w * f) / 2;
      vw.y += (vw.h - vw.h * f) / 2;
      vw.w *= f;
      vw.h *= f;
      apply();
    }
    apply();
    var ptrs = {};
    var moved = false;
    var sx = 0, sy = 0, pinch = 0;
    svg.addEventListener("pointerdown", function (e) {
      if (!Object.keys(ptrs).length) { moved = false; sx = e.clientX; sy = e.clientY; }
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    });
    svg.addEventListener("pointermove", function (e) {
      var o = ptrs[e.pointerId];
      if (!o) return;
      var ids = Object.keys(ptrs);
      var dx = e.clientX - o.x, dy = e.clientY - o.y;
      o.x = e.clientX; o.y = e.clientY;
      if (ids.length === 1) {
        if (!moved && Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 8) moved = true;
        if (moved) {
          var k = sc();
          vw.x -= dx * k;
          vw.y -= dy * k;
          apply();
        }
      } else if (ids.length === 2) {
        moved = true;
        var a = ptrs[ids[0]], b = ptrs[ids[1]];
        var d = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
        if (pinch > 0 && d > 0) zoom(pinch / d);
        pinch = d;
      }
    });
    function up(e) { delete ptrs[e.pointerId]; pinch = 0; }
    svg.addEventListener("pointerup", up);
    svg.addEventListener("pointercancel", up);
    svg.addEventListener("pointerleave", up);
    svg.addEventListener("wheel", function (e) { e.preventDefault(); zoom(e.deltaY > 0 ? 1.12 : 0.89); }, { passive: false });
    svg.querySelectorAll("[data-skn]").forEach(function (g) {
      g.onclick = function () {
        if (moved) return;
        skSel = g.dataset.skn;
        render();
      };
    });
    svg.addEventListener("click", function (e) {
      if (moved || !skSel) return;
      if (e.target.closest && e.target.closest("[data-skn]")) return;
      skSel = "";
      render();
    });
    v.querySelectorAll("[data-skzoom]").forEach(function (b) { b.onclick = function () { zoom(+b.dataset.skzoom); }; });
    v.querySelectorAll("[data-skfit]").forEach(function (b) { b.onclick = function () { delete skView[tid]; render(); }; });
  }

  function skRenameTree(id) {
    var t = skTree(id);
    if (!t) return;
    var nn = $("skRN").value.trim().slice(0, 40);
    if (!nn) return toast("[ERROR] Name the tree.");
    if (nn !== t.n) {
      var mv = function (a, b) {
        if (S.skpaid[a]) { delete S.skpaid[a]; S.skpaid[b] = 1; }
      };
      t.nodes.forEach(function (n) { mv((t.n + "|" + n.n).toLowerCase(), (nn + "|" + n.n).toLowerCase()); });
      mv("T|" + t.n.toLowerCase(), "T|" + nn.toLowerCase());
      t.n = nn;
    }
    skRen = 0;
    save();
    render();
  }

  function skAddTree() {
    var n = $("skTN").value.trim();
    if (!n) return toast("[ERROR] Name the tree.");
    if (S.trees.length >= SK_TREES) return toast("[ERROR] You can have up to " + SK_TREES + " trees.");
    var t = { id: S.nextTree++, n: n.slice(0, 40), nx: 1, b: 0, nodes: [] };
    S.trees.push(t);
    skAdd = t.id;
    skSelTree = t.id;
    skNewOpen = false;
    skSel = "";
    save();
    render();
  }

  function skAddNode(tid) {
    var t = skTree(tid);
    if (!t) return;
    var n = $("skN").value.trim();
    if (!n) return toast("[ERROR] Name the skill.");
    if (t.nodes.length >= SK_NODES) return toast("[ERROR] This tree is full.");
    var ps = [];
    document.querySelectorAll(".skpar").forEach(function (c) { if (c.checked) ps.push(+c.value); });
    var already = $("skAlr").checked;
    var node = {
      id: t.nx, n: n.slice(0, 40), g: $("skG").value.trim().slice(0, 80), p: ps, d: 0, r: 0,
      t: Math.max(0, Math.min(100000, Math.floor(parseFloat($("skT").value)) || 0)), c: 0, u: $("skU").value.trim().slice(0, 12),
      due: $("skD").value || "", f: 0, o: "", cn: 0
    };
    if (already) {
      var blocked = ps.some(function (pid) { var q = skNode(t, pid); return q && !q.d; });
      if (blocked) return toast("[ERROR] Master the skills before it first, or untick 'already have'.");
      node.d = Date.now();
      node.c = node.t;
      S.skpaid[(t.n + "|" + node.n).toLowerCase()] = 1;
    }
    t.nx++;
    t.nodes.push(node);
    save();
    sfx("accept");
    render();
  }

  function skMaster(ref) {
    if (clockBlocked()) return;
    var a = ref.split(":");
    var t = skTree(a[0]);
    var n = t && skNode(t, a[1]);
    if (!n || n.d || !skOpen(t, n)) return;
    n.d = Date.now();
    n.f = 0;
    n.o = today();
    if (n.t) n.c = Math.max(n.c, n.t);
    var key = (t.n + "|" + n.n).toLowerCase();
    var r = 0;
    var cap = capState();
    if (!S.skpaid[key]) {
      var want = skReward(t, n);
      r = Math.min(want, Math.max(0, dungeonCap() - cap.dg));
      if (r > 0) {
        S.skpaid[key] = 1;
        n.r = r;
        cap.dg += r;
        gain(r);
        if (cap.dc < CD_COUNT_DAY) {
          n.cn = 1;
          S.doneCd++;
          cap.dc++;
        }
      }
      if (r < want) toast("[LIMIT] Daily skill EXP cap reached (" + dungeonCap() + ").");
    }
    var bonus = 0;
    var tk = "T|" + t.n.toLowerCase();
    if (r > 0 && t.nodes.length >= 3 && !S.skpaid[tk] && t.nodes.every(function (x) { return x.d; }) &&
        t.nodes.filter(function (x) { return x.r > 0; }).length >= 3) {
      bonus = skBonus(t);
      S.skpaid[tk] = 1;
      t.b = bonus;
      gain(bonus);
    }
    save();
    sfx(bonus ? "clear" : "accept");
    toast("[SKILL MASTERED] " + n.n + (r ? " · +" + r + " EXP" : ""));
    if (bonus) toast("[TREE COMPLETE] " + t.n + " · +" + bonus + " EXP");
    render();
  }

  function skUnmaster(ref) {
    var a = ref.split(":");
    var t = skTree(a[0]);
    var n = t && skNode(t, a[1]);
    if (!n || !n.d) return;
    if (t.nodes.some(function (k) { return k.d && k.p.indexOf(n.id) >= 0; })) return toast("[ERROR] Undo the skills that depend on this one first.");
    var back = 0;
    if (t.b) {
      back += t.b;
      delete S.skpaid["T|" + t.n.toLowerCase()];
      t.b = 0;
    }
    if (n.r) {
      back += n.r;
      delete S.skpaid[(t.n + "|" + n.n).toLowerCase()];
      if (S.cap && n.o === S.cap.d) S.cap.dg = Math.max(0, S.cap.dg - n.r);
      if (n.cn) {
        S.doneCd = Math.max(0, S.doneCd - 1);
        if (S.cap && n.o === S.cap.d) S.cap.dc = Math.max(0, S.cap.dc - 1);
      }
      n.r = 0;
      n.cn = 0;
    }
    if (back) lose(back);
    n.d = 0;
    n.o = "";
    save();
    toast("[SYSTEM] Skill restored" + (back ? " · -" + back + " EXP" : ""));
    render();
  }

  function skSaveEdit(ref) {
    var a = ref.split(":");
    var t = skTree(a[0]);
    var n = t && skNode(t, a[1]);
    if (!n) return;
    var nm = $("skEN").value.trim();
    if (!nm) return toast("[ERROR] Name the skill.");
    if (nm.slice(0, 40) !== n.n && n.r) {
      var ok = S.skpaid[(t.n + "|" + n.n).toLowerCase()];
      delete S.skpaid[(t.n + "|" + n.n).toLowerCase()];
      if (ok) S.skpaid[(t.n + "|" + nm.slice(0, 40)).toLowerCase()] = 1;
    }
    n.n = nm.slice(0, 40);
    n.g = $("skEG").value.trim().slice(0, 80);
    n.t = Math.max(0, Math.min(100000, Math.floor(parseFloat($("skET").value)) || 0));
    n.u = $("skEU").value.trim().slice(0, 12);
    n.due = $("skED").value || "";
    if (document.querySelector(".skpar-e") || !t.nodes.some(function (x) { return x.id !== n.id; })) {
      var chosen = [];
      document.querySelectorAll(".skpar-e").forEach(function (c) { if (c.checked) chosen.push(+c.value); });
      var keep = n.p.filter(function (x) { return chosen.indexOf(x) >= 0; });
      chosen.forEach(function (x) { if (keep.indexOf(x) < 0) keep.push(x); });
      if (n.d && keep.some(function (x) { var q = skNode(t, x); return q && !q.d; })) {
        return toast("[ERROR] This skill is already mastered. Pick only mastered skills, or undo it first.");
      }
      n.p = keep;
    }
    skEdit = "";
    save();
    render();
  }

  function skSetCur(ref, val) {
    var a = ref.split(":");
    var t = skTree(a[0]);
    var n = t && skNode(t, a[1]);
    if (!n) return;
    n.c = Math.max(0, Math.min(100000, Math.floor(parseFloat(val)) || 0));
    save();
    render();
  }

  function skDelNode(ref) {
    var a = ref.split(":");
    var t = skTree(a[0]);
    var n = t && skNode(t, a[1]);
    if (!n || !confirm("Remove " + n.n + "? Skills after it move up to its parents.")) return;
    t.nodes = t.nodes.filter(function (x) { return x !== n; });
    t.nodes.forEach(function (k) {
      var i = k.p.indexOf(n.id);
      if (i < 0) return;
      k.p.splice(i, 1);
      n.p.forEach(function (pid) { if (k.p.indexOf(pid) < 0) k.p.push(pid); });
    });
    save();
    render();
  }

  function shopHtml() {
    var g = S.gold || 0;
    var html =
      '<div class="card shp-bal">' +
        "<div>" +
          '<span class="lbl">Gold</span>' +
          '<div class="big shp-gold">' + g + "</div>" +
        "</div>" +
        '<p class="m-muted" style="margin: 0">You earn gold from the EXP you earn (10 EXP = 1 gold, adjusted for your level) and lose it if you undo a completed task. Penalties never take gold. Spend it on rewards you set yourself.</p>' +
      "</div>" +
      '<div class="card fd-form">' +
        '<div class="lbl">Add an item</div>' +
        '<div class="fd-nums">' +
          '<input id="shpN" type="text" maxlength="40" placeholder="e.g. Favorite snack">' +
          '<input id="shpP" type="number" min="1" max="1000000" step="1" inputmode="numeric" placeholder="Price in gold">' +
        "</div>" +
        '<button class="btn" id="shpAdd">Add to shop</button>' +
      "</div>";

    if (!S.shop.length) {
      html += '<div class="card m-empty">The shop is empty. Add the rewards you want to buy in real life, and set their price.</div>';
    } else {
      html += '<div class="card"><div class="lbl" style="margin-bottom: 8px">Items</div>';
      S.shop.forEach(function (it) {
        if (shopEdit === it.id) {
          html +=
            '<div class="shp-row">' +
              '<input id="shpEN" type="text" maxlength="40" value="' + esc(it.n) + '">' +
              '<input id="shpEP" type="number" min="1" max="1000000" step="1" inputmode="numeric" value="' + it.p + '">' +
              '<button class="btn sm" data-shpsave="' + it.id + '">Save</button>' +
              '<button class="btn sm" data-shpcancel="1">Cancel</button>' +
            "</div>";
          return;
        }
        var can = g >= it.p;
        html +=
          '<div class="shp-row">' +
            '<span class="shp-n">' + esc(it.n) + "</span>" +
            '<b class="mono shp-p">' + it.p + " gold</b>" +
            '<button class="btn sm"' + (can ? "" : " disabled") + ' data-shpbuy="' + it.id + '">' + (can ? "Buy" : "Need " + (it.p - g)) + "</button>" +
            '<button class="btn sm" data-shpedit="' + it.id + '" aria-label="Edit">Edit</button>' +
            '<button class="m-x" data-shpdel="' + it.id + '" aria-label="Remove">✕</button>' +
          "</div>";
      });
      html += "</div>";
    }

    var log = S.shopLog.slice(-20).reverse();
    if (log.length) {
      html += '<div class="card"><div class="lbl" style="margin-bottom: 8px">Recent purchases</div>';
      log.forEach(function (e) {
        html +=
          '<div class="shp-row">' +
            '<span class="shp-n">' + esc(e.n) + ' <small class="m-muted">' + esc(e.on) + "</small></span>" +
            '<b class="mono shp-p">-' + e.p + "</b>" +
            (e.on === today() ? '<button class="btn sm" data-shpref="' + e.id + '">Refund</button>' : "") +
          "</div>";
      });
      html += "</div>";
    }
    return html;
  }

  function shopFind(id) {
    return S.shop.filter(function (x) { return x.id === +id; })[0];
  }

  function shopBuy(id) {
    var it = shopFind(id);
    if (!it) return;
    if ((S.gold || 0) < it.p) return toast("[ERROR] Not enough gold.");
    var d = openDialog(
      '<p class="mono">[ SHOP ] Spend <b>' + it.p + " gold</b> on <b>" + esc(it.n) + "</b>?</p>" +
      '<p class="mono" style="font-size: 13px; color: var(--tx2)">Gold left after buying: ' + (S.gold - it.p) + "</p>" +
      '<div class="row"><button class="btn" id="shy">Buy</button><button class="btn" id="shn">Cancel</button></div>',
      false
    );
    $("shn").onclick = function () { d.close(); };
    $("shy").onclick = function () {
      d.close();
      if ((S.gold || 0) < it.p) return toast("[ERROR] Not enough gold.");
      S.gold -= it.p;
      S.shopLog.push({ id: S.nextShopL++, n: it.n, p: it.p, on: today(), ts: Date.now() });
      if (S.shopLog.length > SHOP_LOG_MAX) S.shopLog = S.shopLog.slice(-SHOP_LOG_MAX);
      save();
      sfx("accept");
      toast("[SHOP] Bought " + it.n + " · -" + it.p + " gold");
      render();
    };
  }

  function shopAdd() {
    var n = $("shpN").value.trim();
    var p = Math.floor(parseFloat($("shpP").value));
    if (!n) return toast("[ERROR] Enter the item name.");
    if (!(p >= 1 && p <= 1000000)) return toast("[ERROR] Enter a price of at least 1 gold.");
    if (S.shop.length >= SHOP_MAX) return toast("[ERROR] The shop is full (" + SHOP_MAX + " items).");
    S.shop.push({ id: S.nextShop++, n: n.slice(0, 40), p: p });
    save();
    sfx("accept");
    render();
  }

  function shopSaveEdit(id) {
    var it = shopFind(id);
    if (!it) return;
    var n = $("shpEN").value.trim();
    var p = Math.floor(parseFloat($("shpEP").value));
    if (!n) return toast("[ERROR] Enter the item name.");
    if (!(p >= 1 && p <= 1000000)) return toast("[ERROR] Enter a price of at least 1 gold.");
    it.n = n.slice(0, 40);
    it.p = p;
    shopEdit = 0;
    save();
    render();
  }

  function shopRefund(id) {
    var e = S.shopLog.filter(function (x) { return x.id === +id; })[0];
    if (!e || e.on !== today()) return;
    S.shopLog = S.shopLog.filter(function (x) { return x !== e; });
    S.gold += e.p;
    save();
    toast("[SHOP] Refunded " + e.n + " · +" + e.p + " gold");
    render();
  }

  function mgmtMenuHtml() {
    var total = habitsOn(today()).length;
    var blocks = [
      ["workout", "Workout", "Calendar, split plan and sets", ""],
      ["muscles", "Muscles", "Rank and level for each muscle", ""],
      ["money", "Money", "Wallets, budget and spending", ""],
      ["habits", "Habits", "Calendar, morning, afternoon and evening", total ? habitsToday() + " / " + total + " today" : ""],
      ["food", "Food", "Log meals, BMI and daily calorie, protein and carb targets", S.food.target ? foodTotals(today()).cal + " / " + S.food.target.cal + " kcal today" : ""],
      ["skills", "Skill tree", "Build your own real-life skill paths and master them step by step", skCount()],
      ["shop", "Shop", "Spend your gold on rewards you set yourself", S.gold + " gold"]
    ];
    return (
      '<div class="mg-grid">' +
        blocks.map(function (b) {
          return (
            '<button class="mg-block" data-mgopen="' + b[0] + '">' +
              '<span class="mg-t">' + b[1] + "</span>" +
              '<span class="mg-d">' + b[2] + "</span>" +
              (b[3] ? '<span class="mg-b mono">' + b[3] + "</span>" : "") +
            "</button>"
          );
        }).join("") +
      "</div>"
    );
  }

  function armyFull() {
    return S.soldiers.length >= SOLDIER_MAX;
  }

  function summonSoldier() {
    var s = { id: S.nextSd++, name: "", qt: "", qd: "", qa: [], at: today(), ts: Date.now() };
    S.soldiers.push(s);
    return s;
  }

  function removeSoldier(id) {
    S.soldiers = S.soldiers.filter(function (s) {
      return s.id !== id;
    });
  }

  function nameSoldier(id, name) {
    var s = findSoldier(id);
    if (!s) return false;
    s.name = String(name || "").trim().slice(0, 24);
    return true;
  }

  function soldierChip() {
    var n = S.soldiers.length;
    return n ? ' <span class="due">Shadow Army · ' + n + " · +" + pctText(soldierPct()) + "% EXP</span>" : "";
  }

  function soldierRow(s) {
    return (
      '<div class="q' + (s.name ? "" : " worn") + '">' +
        '<div class="qt">' + (s.name ? esc(s.name) : "Unnamed shadow") +
          (s.name ? "" : ' <span class="pill" style="color: var(--cy)">NEW</span>') +
          '<span class="mono desc">Raised on ' + esc(s.at) + "</span>" +
        "</div>" +
        '<span class="pill mono">+' + pctText(SOLDIER_PCT) + "% EXP</span>" +
        '<button class="btn sm" data-sdname="' + s.id + '">' + (s.name ? "Details" : "Name it") + "</button>" +
      "</div>"
    );
  }

  function openSoldier(id) {
    var s = findSoldier(id);
    if (!s) return;

    var d = openDialog(
      '<form id="sdf" class="stack">' +
        '<div class="lbl">Shadow soldier</div>' +
        '<input id="sdn" maxlength="24" placeholder="Name your soldier" value="' + esc(s.name) + '">' +
        '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 0">Raised on ' + esc(s.at) + "</p>" +
        '<p class="mono" style="color: var(--ok); font-size: 13px; margin: 0">+' + pctText(SOLDIER_PCT) + "% EXP on dailies, quests and training</p>" +
        '<div class="row">' +
          '<button class="btn">Save name</button>' +
          '<button type="button" class="btn red" id="sdx">Close</button>' +
        "</div>" +
      "</form>",
      false
    );

    $("sdx").onclick = function () {
      d.close();
    };

    $("sdf").onsubmit = function (e) {
      e.preventDefault();
      nameSoldier(id, $("sdn").value);
      save();
      d.close();
      toast(s.name ? "[ARISE] Named “" + s.name + "”" : "[ARISE] Soldier left unnamed");
      render();
    };
  }

  function eliteOf(id) {
    return ELITES.find(function (e) {
      return e.id === id;
    });
  }

  function eliteLabel(e) {
    return "+" + e.pct + "% EXP · " + (e.attr ? attrName(e.attr) : "everything");
  }

  function ownedElites() {
    return ELITES.filter(function (e) {
      return S.elites[e.id] && S.elites[e.id].state === "owned";
    }).length;
  }

  function readyElites() {
    return ELITES.filter(function (e) {
      return S.elites[e.id] && S.elites[e.id].state === "ready";
    }).length;
  }

  function ariseBadge() {
    return newSoldiers() + readyElites();
  }

  function updateElites() {
    S.soldierPeak = Math.max(S.soldierPeak, S.soldiers.length);

    var n = Math.min(ELITES.length, Math.floor(S.soldierPeak / ELITE_EVERY));
    var fresh = 0;

    for (var i = 0; i < n; i++) {
      if (S.elites[ELITES[i].id]) continue;
      S.elites[ELITES[i].id] = { state: "ready", tries: 0, at: "" };
      fresh++;
    }

    if (!fresh) return;

    save();
    toast(
      fresh === 1
        ? "[ARISE] An elite shadow is ready for extraction! Open the Arise tab."
        : "[ARISE] " + fresh + " elite shadows are ready for extraction! Open the Arise tab."
    );
    sfx("attr");
  }

  function extractAttempt(id) {
    var def = eliteOf(id);
    var e = S.elites[id];
    if (!def || !e || e.state !== "ready") return null;

    e.tries = def.gift ? ELITE_TRIES : e.tries + 1;

    if (e.tries >= ELITE_TRIES) {
      e.state = "owned";
      e.at = today();
      return { ok: true, tries: e.tries };
    }

    return { ok: false, tries: e.tries };
  }

  function eliteCard(def, idx) {
    var e = S.elites[def.id];
    var need = (idx + 1) * ELITE_EVERY;

    if (e && e.state === "owned") {
      return (
        '<div class="q">' +
          '<div class="qt">' + esc(def.name) + ' <span class="pill" style="color: var(--ok)">Elite</span>' +
            "<small>" + esc(def.role) + "</small>" +
            '<span class="mono desc">Extracted ' + e.at + " · rose at " + need + " soldiers</span>" +
          "</div>" +
          '<span class="pill mono">' + esc(eliteLabel(def)) + "</span>" +
        "</div>"
      );
    }

    if (e) {
      return (
        '<div class="q worn">' +
          '<div class="qt">' + esc(def.name) + ' <span class="pill" style="color: var(--cy)">READY</span>' +
            "<small>" + esc(def.role) + "</small>" +
            '<span class="mono desc">' + (def.gift ? "A gift from the old Shadow Monarch’s army" : "Attempt " + (e.tries + 1) + " of " + ELITE_TRIES) + "</span>" +
          "</div>" +
          '<button class="btn" data-xtr="' + def.id + '">' + (def.gift ? "Accept" : "Extract") + "</button>" +
        "</div>"
      );
    }

    var have = Math.min(S.soldierPeak, need);

    return (
      '<div class="q locked">' +
        '<div class="qt">???' +
          "<small>Unlocks at " + need + " soldiers</small>" +
          '<span class="mono desc">' + have + " / " + need + "</span>" +
          '<span class="gbar"><i style="width: ' + Math.round((have / need) * 100) + '%"></i></span>' +
        "</div>" +
        '<span class="pill">Locked</span>' +
      "</div>"
    );
  }

  function openExtract(id) {
    var def = eliteOf(id);
    var e = S.elites[id];
    if (!def || !e || e.state !== "ready") return;

    var timers = [];
    var busy = false;
    var won = false;

    var d = openDialog(
      '<div class="stack">' +
        '<div class="lbl">[ SHADOW EXTRACTION ]</div>' +
        '<div class="xname">' + esc(def.name) + "</div>" +
        '<div class="xdots" id="xdots"></div>' +
        '<p class="mono xmsg" id="xmsg"></p>' +
        '<div class="row">' +
          '<button class="btn" id="xgo"></button>' +
          '<button type="button" class="btn red" id="xcl">Close</button>' +
        "</div>" +
      "</div>",
      false
    );

    function paint(msg, cls, btn) {
      var dots = [];
      if (!def.gift) {
        for (var i = 0; i < ELITE_TRIES; i++) dots.push(i < e.tries ? (won && i === e.tries - 1 ? "✓" : "✕") : "○");
      }

      $("xdots").textContent = dots.join(" ");
      $("xmsg").textContent = msg;
      $("xmsg").className = "mono xmsg " + (cls || "");
      $("xgo").textContent = btn;
      $("xgo").disabled = cls === "busy";
      $("xcl").disabled = cls === "busy";
    }

    function idle() {
      paint(
        def.gift
          ? "The old Shadow Monarch’s marshal waits for your answer."
          : "A shadow waits in the dark. Attempt " + (e.tries + 1) + " of " + ELITE_TRIES + ".",
        "",
        def.gift ? "Accept" : e.tries ? "Try again" : "Extract"
      );
    }

    idle();

    $("xcl").onclick = function () {
      d.close();
    };

    $("xgo").onclick = function () {
      if (busy) return;

      if (won) {
        d.close();
        return;
      }

      busy = true;
      sfx("tick");
      paint(def.gift ? "Bellion kneels…" : "Extracting…", "busy", "…");

      timers.push(
        setTimeout(function () {
          busy = false;
          var r = extractAttempt(id);
          save();

          if (!r) {
            d.close();
            return;
          }

          if (r.ok) {
            won = true;
            sfx("clear");
            toast("[ARISE] " + def.name + " joined your army · " + eliteLabel(def));
            paint(
              def.gift ? "Bellion kneels and acknowledges you as the Shadow Monarch." : def.name + " rises. ARISE.",
              "win",
              "Done"
            );
          } else {
            sfx("error");
            paint(
              r.tries === 1 ? "FAILED. The shadow resists." : "FAILED. It is wavering… one attempt left.",
              "fail",
              "Try again"
            );
          }
        }, 1700)
      );
    };

    d.addEventListener(
      "close",
      function () {
        timers.forEach(clearTimeout);
        render();
      },
      { once: true }
    );
  }

  function titleOf(id) {
    return TITLES.find(function (t) {
      return t.id === id;
    });
  }

  function wornTitle() {
    return S.title && S.titles[S.title] ? titleOf(S.title) : null;
  }

  function boostFor(keys) {
    var t = wornTitle();
    var pct = soldierPct() + rebirthPct();
    if (t && (!t.attr || keys.indexOf(t.attr) >= 0)) pct += t.pct;

    var best = 0;
    ELITES.forEach(function (e) {
      if (!S.elites[e.id] || S.elites[e.id].state !== "owned") return;
      if (!e.attr) pct += e.pct;
      else if (keys.indexOf(e.attr) >= 0 && e.pct > best) best = e.pct;
    });

    return pct + best;
  }

  function boostXp(xp, keys) {
    var pct = boostFor(keys);
    return pct ? Math.round((xp * pct) / 100) : 0;
  }

  function boostLabel(t) {
    return "+" + t.pct + "% EXP" + (t.attr ? " · " + attrName(t.attr) : "");
  }

  function titleChip() {
    var t = wornTitle();
    return t ? ' <span class="due" title="' + esc(boostLabel(t)) + '">' + esc(t.name) + " · " + esc(boostLabel(t)) + "</span>" : "";
  }

  function perfectDays() {
    var n = 0;

    Object.keys(S.dlog).forEach(function (k) {
      var e = S.dlog[k];
      if (e[1] > 0 && e[0] >= e[1]) n++;
    });

    var live = S.dailies.filter(dailyActive);
    if (!S.dlog[today()] && live.length && live.every(function (d) { return d.done; })) n++;
    return n;
  }

  function workoutSets(date) {
    return (S.workouts[date] || []).reduce(function (n, e) {
      return n + e.sets.length;
    }, 0);
  }

  // Every logged workout day with enough sets pays EXP (and Strength) once.
  function updateWorkoutXp() {
    var changed = false;
    var t = today();
    var from = S.wfrom > localDay(-WORKOUT_BACK) ? S.wfrom : localDay(-WORKOUT_BACK);
    var seen = {};
    Object.keys(S.workouts).concat(Object.keys(S.wxp)).forEach(function (d) {
      seen[d] = true;
    });

    Object.keys(seen).forEach(function (d) {
      if (d < S.wfrom || d > t) return;
      var sets = workoutSets(d);
      var paid = S.wxp[d];

      if (sets >= WORKOUT_MIN_SETS && !paid) {
        if (d < from || clockBad) return;
        var xp = scaled(WORKOUT_XP);
        S.wxp[d] = xp;
        S.wdays++;
        logAct(d, 1);
        if (d === t) bumpStreak();
        var ups = gain(xp);
        var aups = gainAttr("str", xp);
        toast("[WORKOUT] " + sets + " sets logged · +" + xp + " EXP · Strength +" + xp);
        sfx(ups ? "level" : aups ? "attr" : "done");
        changed = true;
      } else if (sets < WORKOUT_MIN_SETS && paid) {
        delete S.wxp[d];
        S.wdays = Math.max(0, S.wdays - 1);
        logAct(d, -1);
        lose(paid);
        loseAttr("str", paid);
        toast("[SYSTEM] Workout below " + WORKOUT_MIN_SETS + " sets · -" + paid + " EXP");
        changed = true;
      }
    });

    if (changed) save();
    return changed;
  }

  function workoutSaved() {
    if (updateWorkoutXp()) {
      $("tLv").textContent = S.level;
      $("tExp").textContent = S.exp + "/" + need(S.level);
    } else {
      save();
    }
  }

  function updateMilestones() {
    MILESTONES.forEach(function (m) {
      if (S.level < m[0] || m[0] <= S.mile) return;
      S.mile = m[0];
      if (S.freeze.n < FREEZE_MAX) S.freeze.n++;
      toast("[MILESTONE] Level " + m[0] + " reached · title unlocked: " + m[1] + " · +1 rest token");
      sfx("clear");
      save();
    });
  }

  function nextMilestone() {
    var n = MILESTONES.filter(function (m) {
      return m[0] > S.level;
    })[0];
    return n ? "Lv " + n[0] + " · " + n[1] : "All reached";
  }

  function updateStreakMilestones() {
    if (clockBad) return;
    S.smc = S.smc.filter(function (m) {
      return m <= S.streak;
    });

    STREAK_MILES.forEach(function (m) {
      if (S.streak < m || S.smc.indexOf(m) >= 0) return;
      var xp = scaled(m * 5);
      S.smc.push(m);
      gain(xp);
      toast("[STREAK] " + m + " days in a row · +" + xp + " EXP");
      sfx("clear");
      save();
    });
  }

  function updateTitles() {
    var fresh = [];

    TITLES.forEach(function (t) {
      if (S.titles[t.id]) return;
      if (t.val() >= t.need) {
        S.titles[t.id] = today();
        fresh.push(t);
      }
    });

    if (!fresh.length) return;

    save();
    toast(
      fresh.length === 1
        ? "[TITLE] Unlocked: " + fresh[0].name + " · " + boostLabel(fresh[0]) + " when worn"
        : "[TITLE] " + fresh.length + " titles unlocked. Wear one on the Titles page."
    );
    sfx("attr");
  }

  function wearTitle(id) {
    if (id && !S.titles[id]) return;

    S.title = id || null;
    var t = id ? titleOf(id) : null;

    toast(t ? "[TITLE] Now wearing " + t.name + " · " + boostLabel(t) : "[SYSTEM] Title removed");
    sfx(t ? "attr" : "tick");
    save();
    render();
  }

  function titleRow(r, worn) {
    var t = r.t;
    var on = !!worn && worn.id === t.id;
    var unit = t.unit ? " " + t.unit : "";

    var prog = r.got
      ? '<span class="mono desc">Unlocked ' + r.got + "</span>"
      : '<span class="mono desc">' + Math.min(r.v, t.need) + " / " + t.need + unit + "</span>" +
        '<span class="gbar"><i style="width: ' + Math.round(r.ratio * 100) + '%"></i></span>';

    var action = !r.got
      ? '<span class="pill">Locked</span>'
      : on
        ? '<span class="pill" style="color: var(--ok)">Worn</span><button class="btn sm" data-twear="">Remove</button>'
        : '<button class="btn sm" data-twear="' + t.id + '">Wear</button>';

    return (
      '<div class="q' + (r.got ? "" : " locked") + (on ? " worn" : "") + '">' +
        '<div class="qt">' + esc(t.name) +
          "<small>" + esc(t.desc) + "</small>" +
          prog +
        "</div>" +
        '<span class="pill mono">' + esc(boostLabel(t)) + "</span>" +
        action +
      "</div>"
    );
  }

  function budgetList() {
    var b = S.money.budgets;

    return Object.keys(b)
      .map(function (k) {
        return { key: k, name: b[k].name, c: b[k].c, since: b[k].since };
      })
      .sort(function (x, y) {
        if (x.key === "*") return -1;
        if (y.key === "*") return 1;
        return x.name.toLowerCase() < y.name.toLowerCase() ? -1 : 1;
      });
  }

  function monthOut(ym) {
    return S.money.tx.filter(function (t) {
      return t.type === "out" && t.date.slice(0, 7) === ym;
    });
  }

  function budgetSpent(key, list) {
    return list.reduce(function (n, t) {
      return t.type === "out" && (key === "*" || t.cat.toLowerCase() === key) ? n + t.c : n;
    }, 0);
  }

  function budgetMonthKept(ym) {
    var list = budgetList().filter(function (b) {
      return b.since < ym;
    });
    if (!list.length) return false;

    var out = monthOut(ym);
    if (out.length < 5) return false;

    return list.every(function (b) {
      return budgetSpent(b.key, out) <= b.c;
    });
  }

  function budgetMonths() {
    if (!Object.keys(S.money.budgets).length) return 0;

    var ym = today().slice(0, 7);
    var n = 0;

    for (var i = 0; i < 12; i++) {
      ym = shiftMonth(ym, -1);
      if (budgetMonthKept(ym)) n++;
    }

    return n;
  }

  function budgetWarn(tx) {
    if (tx.type !== "out") return;

    var list = monthOut(tx.date.slice(0, 7));

    [tx.cat.toLowerCase(), "*"].forEach(function (key) {
      var b = S.money.budgets[key];
      if (!b) return;

      var after = budgetSpent(key, list);
      var before = after - tx.c;

      if (after >= b.c && before < b.c) {
        toast("[BUDGET] Over budget: " + b.name + " · " + fmt(after - b.c) + " over");
      } else if (after >= b.c * 0.8 && before < b.c * 0.8) {
        toast("[BUDGET] " + b.name + " is at " + Math.round((after / b.c) * 100) + "% of " + fmt(b.c));
      }
    });
  }

  function budgetAlert() {
    var out = monthOut(today().slice(0, 7));

    var hot = budgetList()
      .map(function (b) {
        var spent = budgetSpent(b.key, out);
        return { b: b, spent: spent, pct: Math.round((spent / b.c) * 100) };
      })
      .filter(function (x) {
        return x.pct >= 80;
      });

    if (!hot.length) return "";

    var over = hot.some(function (x) {
      return x.pct >= 100;
    });
    var color = over ? "var(--bad)" : "var(--warn)";

    return (
      '<div class="card" style="border-color: ' + color + '">' +
        '<div class="lbl" style="color: ' + color + '">[ BUDGET ]</div>' +
        hot.map(function (x) {
          return (
            '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 6px 0 0">' +
              esc(x.b.name) + ": " + fmt(x.spent) + " of " + fmt(x.b.c) + " (" + x.pct + "%)" +
              (x.pct >= 100 ? " · over by " + fmt(x.spent - x.b.c) : "") +
            "</p>"
          );
        }).join("") +
      "</div>"
    );
  }

  function budgetCard(ym) {
    var out = monthOut(ym);

    var rows = budgetList()
      .map(function (b) {
        var spent = budgetSpent(b.key, out);
        var pct = Math.round((spent / b.c) * 100);
        var cls = pct >= 100 ? " over" : pct >= 80 ? " warn" : "";
        var left = b.c - spent;

        return (
          '<div class="cat">' +
            '<span class="n">' + esc(b.name) + "</span>" +
            '<div class="bar' + cls + '"><i style="width: ' + Math.min(100, pct) + '%"></i></div>' +
            '<span class="mono amt">' + fmt(spent) + " / " + fmt(b.c) + "<br>" +
              (left >= 0 ? fmt(left) + " left" : fmt(-left) + " over") + "</span>" +
            '<button class="btn sm red" data-bdel="' + esc(b.key) + '" aria-label="Remove budget">✕</button>' +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="card">' +
        '<div class="lbl" style="margin-bottom: 6px">Monthly budgets, ' + monthLabel(ym) + "</div>" +
        (rows || '<div class="empty">No budgets yet. Set a limit below.</div>') +
        '<form id="bf" class="row" style="margin-top: 12px">' +
          '<input id="bc" list="ml_out" maxlength="20" placeholder="Category (blank = all spending)" style="flex: 1; min-width: 150px">' +
          '<input type="number" id="ba" min="0.01" step="0.01" required placeholder="Monthly limit" style="width: 140px">' +
          '<button class="btn">Set budget</button>' +
        "</form>" +
        '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 8px 0 0">' +
          "Repeats every month and counts spending from all wallets. You get a warning at 80% and again at 100%." +
        "</p>" +
      "</div>"
    );
  }

  function dailyHeatmap() {
    var weeks = 26;
    var now = new Date();
    var start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((weeks - 1) * 7 + now.getDay()));
    var todayKey = today();
    var live = S.dailies.filter(dailyActive);
    var liveDone = live.filter(function (d) {
      return d.done;
    }).length;

    var cells = "";
    var perfect = 0;
    var rests = 0;
    var cleared = 0;
    var dueTotal = 0;

    for (var i = 0; i < weeks * 7; i++) {
      var day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      var key = keyOf(day);

      if (key > todayKey) {
        cells += '<span class="hm none"></span>';
        continue;
      }

      var isToday = key === todayKey;
      var e = isToday ? [liveDone, live.length, isRest(key) ? 1 : 0] : S.dlog[key];

      if (!e) {
        cells += '<span class="hm" data-hmday="' + key + '" style="cursor: pointer" title="' + key + ': no data"></span>';
        continue;
      }

      var done = e[0];
      var due = e[1];
      var rest = !!e[2];
      var cls = "";

      if (due > 0 && done >= due) {
        cls = " l4";
      } else if (done === 0) {
        cls = rest ? " rest" : isToday ? "" : " miss";
      } else {
        var r = done / due;
        cls = r >= 0.67 ? " l3" : r >= 0.34 ? " l2" : " l1";
      }

      if (!isToday) {
        dueTotal += due;
        cleared += done;
        if (due > 0 && done >= due) perfect++;
        if (rest) rests++;
      }

      cells +=
        '<span class="hm' + cls + '" data-hmday="' + key + '" style="cursor: pointer" title="' + key + ": " + done + " / " + due + " dailies" + (rest ? " · rest day" : "") + (isToday ? " (today)" : "") + '"></span>';
    }

    return (
      '<div class="card heat-card">' +
        '<div class="row" style="justify-content: space-between">' +
          '<span class="lbl">Dailies, last ' + weeks + " weeks</span>" +
          '<span class="mono" style="color: var(--tx2); font-size: 13px">' +
            perfect + (perfect === 1 ? " perfect day" : " perfect days") +
            (dueTotal ? " · " + cleared + " of " + dueTotal + " cleared" : "") +
            (rests ? " · " + rests + (rests === 1 ? " rest day" : " rest days") : "") +
          "</span>" +
        "</div>" +
        '<div class="heat" role="img" aria-label="Dailies heatmap: ' + perfect + " perfect days in the last " + weeks + ' weeks">' + cells + "</div>" +
        '<div class="heat-legend mono">Missed ' +
          '<span class="hm miss"></span><span class="hm l1"></span><span class="hm l2"></span><span class="hm l3"></span><span class="hm l4"></span>' +
          ' Perfect <span class="hm rest" style="margin-left: 10px"></span> Rest day</div>' +
        '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 8px 0 0">' +
          "Shaded by dailies cleared out of the ones due that day. Days with nothing due stay blank, and days before this view existed have no data." +
        "</p>" +
      "</div>"
    );
  }

  function tabQuests() {
    return S.quests.filter(function (q) {
      return questTab === "all" || repOf(q) === questTab;
    });
  }

  function repOptions(sel) {
    return REPS.map(function (r) {
      return '<option value="' + r[0] + '"' + (r[0] === sel ? " selected" : "") + ">" + REP_LONG[r[0]] + "</option>";
    }).join("");
  }

  function dayChecks(id, sel) {
    return (
      '<div class="wdays" id="' + id + '" role="group" aria-label="Days of the week">' +
        WEEKDAYS.map(function (d) {
          return (
            "<label>" +
              '<input type="checkbox" value="' + d[0] + '"' + (sel.indexOf(d[0]) >= 0 ? " checked" : "") + "> " +
              d[1] +
            "</label>"
          );
        }).join("") +
      "</div>"
    );
  }

  function chosenDays(root) {
    return cleanDays(
      Array.prototype.map.call(root.querySelectorAll("input:checked"), function (c) {
        return +c.value;
      })
    );
  }

  function wireRep(repId, daysId, dueId) {
    var sel = $(repId);
    var days = $(daysId);
    var due = $(dueId);
    if (!sel || !days) return;

    function sync() {
      days.style.display = sel.value === "weekly" ? "" : "none";
      if (due) due.style.display = sel.value === "once" ? "" : "none";
    }

    sel.onchange = sync;
    sync();
  }

  function isAttr(k) {
    return ATTRS.some(function (a) {
      return a[0] === k;
    });
  }

  function attrList(q) {
    return Array.isArray(q.a) ? q.a : [q.a];
  }

  function attrName(key) {
    var found = ATTRS.find(function (x) {
      return x[0] === key;
    });
    return found ? found[1] : key;
  }

  function parseTags(str) {
    var out = [];
    String(str || "")
      .split(",")
      .forEach(function (raw) {
        var t = raw.trim().replace(/^#+/, "").trim().toLowerCase().slice(0, 20);
        if (t && out.indexOf(t) < 0 && out.length < MAX_TAGS) out.push(t);
      });
    return out;
  }

  function cleanTags(list) {
    return parseTags(Array.isArray(list) ? list.join(",") : "");
  }

  function allTags() {
    var seen = [];
    S.quests.forEach(function (q) {
      q.tags.forEach(function (t) {
        if (seen.indexOf(t) < 0) seen.push(t);
      });
    });
    return seen.sort();
  }

  function matchTag(q) {
    return !tagFilter || q.tags.indexOf(tagFilter) >= 0;
  }

  function parseSteps(text, existing) {
    var pool = existing.slice();

    return String(text)
      .split("\n")
      .map(function (line) {
        return line.trim().slice(0, 80);
      })
      .filter(Boolean)
      .slice(0, 20)
      .map(function (line) {
        var i = pool.findIndex(function (s) {
          return s.t === line;
        });
        var done = false;
        if (i >= 0) {
          done = pool[i].done;
          pool.splice(i, 1);
        }
        return { t: line, done: done };
      });
  }

  function tone(freq, start, dur, type, vol) {
    var osc = AC.createOscillator();
    var gain = AC.createGain();
    var t = AC.currentTime + start;

    osc.type = type || "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(AC.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function sfx(name) {
    if (!S.sound) return;
    try {
      if (!AC) {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        AC = new Ctx();
      }
      if (AC.state === "suspended") AC.resume();
      SFX[name].forEach(function (n) {
        tone(n[0], n[1], n[2], n[3], n[4]);
      });
    } catch (e) {}
  }

  function cleanDoneOn(item) {
    if (!item.done || !/^\d{4}-\d{2}-\d{2}$/.test(item.doneOn || "")) delete item.doneOn;
  }

  function fixPaid(item, xp) {
    if (!item.done) {
      delete item.paid;
      return;
    }

    var p = item.paid;
    if (p && typeof p.xp === "number" && Array.isArray(p.a)) {
      p.a = p.a.filter(isAttr);
    } else {
      item.paid = { xp: xp, a: attrList(item).slice() };
    }
  }

  function normalize(s) {
    var maxQ = 0;
    var maxD = 0;

    if (typeof s.id !== "string") s.id = "P-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    if (typeof s.name !== "string") s.name = "Player";
    if (typeof s.created !== "string") s.created = new Date().toISOString();
    if (typeof s.lastDay !== "string") s.lastDay = null;
    if (typeof s.day !== "string") s.day = today();

    ["total", "streak", "longest", "doneQ", "doneD"].forEach(function (k) {
      if (typeof s[k] !== "number" || s[k] < 0) s[k] = 0;
    });

    if (!s.aexp || typeof s.aexp !== "object") s.aexp = {};

    ATTRS.forEach(function (a) {
      if (typeof s.attrs[a[0]] !== "number") s.attrs[a[0]] = 1;
      if (typeof s.aexp[a[0]] !== "number") s.aexp[a[0]] = 0;
    });

    if (typeof s.sound !== "boolean") s.sound = true;
    s.emOff = !!s.emOff;
    var hl = [];
    (Array.isArray(s.hall) ? s.hall : []).slice(0, 100).forEach(function (c) {
      if (!c || typeof c !== "object") return;
      var hid = Math.floor(+c.id);
      if (!(hid >= 1) || hl.some(function (x) { return x.id === hid; })) return;
      var o = {
        id: hid, type: c.type === "rebirth" ? "rebirth" : c.type === "year" ? "year" : "regression", year: Math.floor(+c.year) || 0,
        at: typeof c.at === "string" ? c.at.slice(0, 10) : "", rank: typeof c.rank === "string" ? c.rank.slice(0, 2) : "E",
        title: typeof c.title === "string" ? c.title.slice(0, 30) : ""
      };
      ["level", "exp", "gold", "quests", "dailies", "dungeons", "bosses", "soldiers", "streak", "titles", "skills", "workouts", "habits", "rebirths", "missions"].forEach(function (k) {
        o[k] = Math.max(0, Math.floor(+c[k]) || 0);
      });
      o.attrs = {};
      ATTRS.forEach(function (a) { o.attrs[a[0]] = Math.max(0, Math.floor(+(c.attrs && c.attrs[a[0]])) || 0); });
      o.goals = (Array.isArray(c.goals) ? c.goals : []).slice(0, 3).filter(function (g) { return g && typeof g.t === "string" && g.t.trim(); }).map(function (g) {
        return { t: g.t.trim().slice(0, 60), d: g.d ? 1 : 0 };
      });
      hl.push(o);
    });
    hl.sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : b.id - a.id; });
    s.hall = hl;
    var gl = s.goals && typeof s.goals === "object" ? s.goals : {};
    var gitems = [];
    var gmax = 0;
    (Array.isArray(gl.items) ? gl.items : []).slice(0, 3).forEach(function (g) {
      var gid = Math.floor(+g.id);
      if (!g || typeof g.t !== "string" || !g.t.trim() || !(gid >= 1)) return;
      gitems.push({ id: gid, t: g.t.trim().slice(0, 60), d: g.d ? 1 : 0 });
      if (gid > gmax) gmax = gid;
    });
    var sp0 = s.sp && typeof s.sp === "object" ? s.sp : {};
    s.sp = {
      t: typeof sp0.t === "string" ? sp0.t.trim().slice(0, 80) : "",
      last: /^\d{4}-\d{2}-\d{2}$/.test(String(sp0.last)) ? sp0.last : "",
      st: Math.max(0, Math.min(100, Math.floor(+sp0.st) || 0)),
      best: Math.max(0, Math.min(100, Math.floor(+sp0.best) || 0)),
      tries: Math.max(0, Math.floor(+sp0.tries) || 0),
      got: sp0.got ? 1 : 0,
      gotAt: /^\d{4}-\d{2}-\d{2}$/.test(String(sp0.gotAt)) ? sp0.gotAt : "",
      until: Math.max(0, Math.floor(+sp0.until) || 0),
      used: /^\d{4}-\d{2}-\d{2}$/.test(String(sp0.used)) ? sp0.used : "",
      start: /^\d{4}-\d{2}-\d{2}$/.test(String(sp0.start)) ? sp0.start : ""
    };
    if (s.sp.st > s.sp.best) s.sp.best = s.sp.st;
    s.goals = { year: /^\d{4}$/.test(String(gl.year)) ? String(gl.year) : "", items: gitems, next: Math.max(gmax + 1, Math.floor(+gl.next) || 1) };
    var mh = [];
    (Array.isArray(s.mhist) ? s.mhist : []).forEach(function (m) {
      if (m && typeof m.d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(m.d) && !mh.some(function (x) { return x.d === m.d; })) mh.push({ d: m.d, ok: m.ok ? 1 : 0 });
    });
    mh.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    s.mhist = mh.slice(-60);
    s.year = /^\d{4}$/.test(String(s.year)) ? String(s.year) : String(typeof s.day === "string" && s.day.length >= 4 ? s.day.slice(0, 4) : today().slice(0, 4));

    if (DORDER.indexOf(s.rank) < 0) {
      var r0 = "E";
      RANKS.forEach(function (x) {
        if (s.level >= x[0]) r0 = x[1];
      });
      s.rank = r0;
    }

    if (!s.log || typeof s.log !== "object" || Array.isArray(s.log)) s.log = {};

    var cleanLog = {};
    var cutoff = localDay(-400);
    Object.keys(s.log).forEach(function (k) {
      var n = s.log[k];
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && k >= cutoff && typeof n === "number" && n > 0) cleanLog[k] = Math.floor(n);
    });
    s.log = cleanLog;

    if (!s.money || typeof s.money !== "object" || Array.isArray(s.money)) s.money = {};
    if (!s.workouts || typeof s.workouts !== "object" || Array.isArray(s.workouts)) s.workouts = {};
    if (!s.customEx || typeof s.customEx !== "object" || Array.isArray(s.customEx)) s.customEx = {};

    var m = s.money;
    var maxM = 0;

    m.cur = typeof m.cur === "string" && m.cur.trim() ? m.cur.trim().slice(0, 4) : "₱";
    delete m.budget;

    if (!m.open || typeof m.open !== "object" || Array.isArray(m.open)) m.open = {};
    WALLETS.forEach(function (w) {
      m.open[w[0]] = typeof m.open[w[0]] === "number" && isFinite(m.open[w[0]]) ? Math.round(m.open[w[0]]) : 0;
    });

    m.tx = (Array.isArray(m.tx) ? m.tx : []).filter(function (t) {
      return (
        t &&
        (t.type === "in" || t.type === "out" || t.type === "move") &&
        typeof t.c === "number" &&
        t.c > 0 &&
        /^\d{4}-\d{2}-\d{2}$/.test(t.date || "")
      );
    });

    m.tx.forEach(function (t) {
      t.c = Math.round(t.c);
      t.w = t.w === "dig" ? "dig" : "phys";
      t.cat = t.type === "move" ? "Transfer" : String(t.cat || "").trim().slice(0, 20) || "Other";
      t.note = String(t.note || "").slice(0, 80);
      if (typeof t.id === "number" && t.id > maxM) maxM = t.id;
    });

    if (typeof m.next !== "number" || m.next <= maxM) m.next = maxM + 1;

    var curMonth = today().slice(0, 7);
    var bud = {};
    if (m.budgets && typeof m.budgets === "object" && !Array.isArray(m.budgets)) {
      Object.keys(m.budgets).forEach(function (k) {
        var b = m.budgets[k];
        var key = String(k).trim().toLowerCase().slice(0, 20);
        if (!key || !b || typeof b.c !== "number" || !isFinite(b.c) || !(b.c > 0)) return;

        bud[key] = {
          name: key === "*" ? "All spending" : String(b.name || k).trim().slice(0, 20) || key,
          c: Math.round(b.c),
          since: /^\d{4}-\d{2}$/.test(b.since || "") ? b.since : curMonth
        };
      });
    }
    m.budgets = bud;

    if (!s.boss || typeof s.boss !== "object" || Array.isArray(s.boss)) s.boss = {};

    var bs = s.boss;
    var maxB = 0;

    bs.hist = (Array.isArray(bs.hist) ? bs.hist : []).filter(function (h) {
      return (
        h &&
        typeof h.name === "string" &&
        bossCat(h.cat) &&
        typeof h.req === "number" &&
        typeof h.at === "number" &&
        typeof h.due === "number" &&
        typeof h.done === "number" &&
        (h.result === "victory" || h.result === "cleared")
      );
    });

    bs.hist.forEach(function (h) {
      h.start = typeof h.start === "number" ? h.start : 1;
      h.reward = typeof h.reward === "number" && h.reward > 0 ? h.reward : 0;
      h.penTotal = typeof h.penTotal === "number" && h.penTotal > 0 ? h.penTotal : 0;
      h.pens = typeof h.pens === "number" && h.pens > 0 ? h.pens : 0;
      if (typeof h.id === "number" && h.id > maxB) maxB = h.id;
    });

    var cb = bs.cur;

    if (
      cb &&
      typeof cb === "object" &&
      typeof cb.name === "string" &&
      bossCat(cb.cat) &&
      typeof cb.req === "number" &&
      typeof cb.at === "number" &&
      typeof cb.due === "number" &&
      (cb.state === "active" || cb.state === "defeat")
    ) {
      cb.start = typeof cb.start === "number" ? cb.start : 1;
      cb.prep = typeof cb.prep === "number" ? cb.prep : Math.round((cb.due - cb.at) / DAY_MS);
      cb.reward = cb.cat === "all" ? BOSS_REWARD_ALL : BOSS_REWARD_ATTR;
      cb.pen = BOSS_PENALTY;
      cb.pens = typeof cb.pens === "number" && cb.pens > 0 ? Math.floor(cb.pens) : 0;
      cb.penTotal = typeof cb.penTotal === "number" && cb.penTotal > 0 ? cb.penTotal : 0;
      cb.lastPen = typeof cb.lastPen === "string" ? cb.lastPen : null;
      cb.warned = !!cb.warned;
      cb.claimed = !!cb.claimed;
      cb.done = null;
      if (typeof cb.id === "number" && cb.id > maxB) maxB = cb.id;
    } else {
      bs.cur = null;
    }

    if (typeof bs.next !== "number" || bs.next <= maxB) bs.next = maxB + 1;

    if (typeof bs.auto !== "string") bs.auto = "";

    bs.names = (Array.isArray(bs.names) ? bs.names : [])
      .filter(function (n) {
        return typeof n === "string";
      })
      .slice(-4);

    s.quests.forEach(function (q) {
      q.a = attrList(q).filter(isAttr);
      if (!q.a.length) q.a = [ATTRS[0][0]];
      q.t = String(q.t || "Quest");
      q.desc = typeof q.desc === "string" ? q.desc : "";
      q.tags = cleanTags(q.tags);
      q.due = /^\d{4}-\d{2}-\d{2}$/.test(q.due || "") ? q.due : "";
      q.rep = repOf(q);
      if (q.rep === "weekly") {
        q.days = cleanDays(q.days);
        if (!q.days.length) q.days = [todayDow()];
      } else {
        delete q.days;
      }
      if (q.rep !== "once") q.due = "";
      if (typeof q.subDay !== "string") delete q.subDay;
      q.done = !!q.done;
      cleanDoneOn(q);
      if (!q.done || typeof q.sid !== "number") delete q.sid;
      if (!q.done || !q.noCount) delete q.noCount;
      if (q.pen && typeof q.pen.xp === "number" && Array.isArray(q.pen.a)) {
        q.pen.a = q.pen.a.filter(isAttr);
      } else {
        delete q.pen;
      }
      q.subs = Array.isArray(q.subs)
        ? q.subs
            .slice(0, 20)
            .map(function (st) {
              return { t: String((st && st.t) || "").slice(0, 80), done: !!(st && st.done) };
            })
            .filter(function (st) {
              return st.t;
            })
        : [];
      delete q.daily;
      fixPaid(q, DIFF[q.d]);
      if (typeof q.id === "number" && q.id > maxQ) maxQ = q.id;
    });

    if (typeof s.next !== "number" || s.next <= maxQ) s.next = maxQ + 1;

    if (!Array.isArray(s.dailies)) s.dailies = [];

    var usedCats = [];
    s.dailies = s.dailies.filter(function (d) {
      if (!d || !isAttr(d.c) || usedCats.indexOf(d.c) >= 0 || usedCats.length >= DAILY_MAX) return false;
      usedCats.push(d.c);
      return true;
    });

    s.dailies.forEach(function (d, i) {
      d.id = i + 1;
      d.t = String(d.t || "Daily task").slice(0, 80);
      d.o = typeof d.o === "string" ? d.o.slice(0, 120) : "";
      d.goal = typeof d.goal === "number" && d.goal >= 1 && d.c !== "wlt" ? Math.min(600, Math.round(d.goal)) : 0;
      if (!d.goal) delete d.goal;
      d.mode = d.c === "wlt" || d.mode === "check" ? "check" : "timer";
      if (d.mode === "check") delete d.goal;
      d.days = cleanDays(d.days);
      if (d.rep !== "weekly" || !d.days.length || d.days.length >= 7) {
        d.rep = "daily";
        delete d.days;
      }
      d.done = !!d.done;
      if (!d.done || !d.auto) delete d.auto;
      cleanDoneOn(d);

      if (d.done) {
        var p = d.paid;
        if (p && typeof p.xp === "number" && Array.isArray(p.a)) {
          p.a = p.a.filter(isAttr);
        } else {
          d.paid = { xp: dailyXp(), a: [d.c] };
        }
      } else {
        delete d.paid;
      }
    });

    s.nextDy = s.dailies.length + 1;

    if (!s.freeze || typeof s.freeze !== "object") s.freeze = { n: 1, wk: weekStart(today()) };
    s.freeze.n = typeof s.freeze.n === "number" ? Math.max(0, Math.min(FREEZE_MAX, Math.floor(s.freeze.n))) : 1;
    s.freeze.wk = /^\d{4}-\d{2}-\d{2}$/.test(s.freeze.wk || "") ? s.freeze.wk : weekStart(today());

    s.rest = (Array.isArray(s.rest) ? s.rest : [])
      .filter(function (k) {
        return typeof k === "string" && /^\d{4}-\d{2}-\d{2}$/.test(k);
      })
      .slice(-30);

    s.notify = s.notify !== false;

    if (!s.backup || typeof s.backup !== "object" || Array.isArray(s.backup)) s.backup = {};
    s.backup.last = typeof s.backup.last === "number" && s.backup.last > 0 ? s.backup.last : 0;
    s.backup.snooze = typeof s.backup.snooze === "number" && s.backup.snooze > 0 ? s.backup.snooze : 0;
    s.backup.on = s.backup.on !== false;

    s.doneDy = typeof s.doneDy === "number" && s.doneDy > 0 ? Math.floor(s.doneDy) : 0;

    var maxSd = 0;
    s.soldiers = (Array.isArray(s.soldiers) ? s.soldiers : [])
      .filter(function (x) {
        return x && typeof x.id === "number" && typeof x.qt === "string";
      })
      .slice(0, SOLDIER_MAX);

    s.soldiers.forEach(function (x) {
      x.name = typeof x.name === "string" ? x.name.trim().slice(0, 24) : "";
      x.qt = x.qt.slice(0, 80);
      x.qd = typeof x.qd === "string" && DIFF[x.qd] ? x.qd : "";
      x.qa = (Array.isArray(x.qa) ? x.qa : []).filter(isAttr);
      x.at = /^\d{4}-\d{2}-\d{2}$/.test(x.at || "") ? x.at : today();
      x.ts = typeof x.ts === "number" ? x.ts : 0;
      if (x.id > maxSd) maxSd = x.id;
    });
    s.nextSd = typeof s.nextSd === "number" && s.nextSd > maxSd ? Math.floor(s.nextSd) : maxSd + 1;

    s.qCount = typeof s.qCount === "number" && s.qCount >= 0 ? Math.floor(s.qCount) : s.soldiers.length * SOLDIER_QUOTA;

    s.qLog = (Array.isArray(s.qLog) ? s.qLog : [])
      .filter(function (x) {
        return x && typeof x.t === "string" && typeof x.at === "number";
      })
      .map(function (x) {
        return { id: typeof x.id === "number" ? x.id : 0, t: x.t.slice(0, 120), at: x.at };
      })
      .slice(-30);

    s.hCount = typeof s.hCount === "number" && s.hCount >= 0 ? Math.floor(s.hCount) : 0;

    var maxHb = 0;
    s.habits = (Array.isArray(s.habits) ? s.habits : [])
      .filter(function (x) {
        return x && typeof x.id === "number" && typeof x.t === "string" && x.t.trim();
      })
      .slice(0, HABIT_MAX)
      .map(function (x) {
        if (x.id > maxHb) maxHb = x.id;
        var hb = {
          id: x.id,
          t: x.t.trim().slice(0, 60),
          slot: HSLOTS.some(function (z) { return z[0] === x.slot; }) ? x.slot : "morning",
          subs: (Array.isArray(x.subs) ? x.subs : [])
            .slice(0, 20)
            .map(function (st) {
              return { t: String((st && st.t) || "").slice(0, 80), done: !!(st && st.done) };
            })
            .filter(function (st) {
              return st.t;
            })
        };
        if (/^\d{4}-\d{2}-\d{2}$/.test(x.subDay || "")) hb.subDay = x.subDay;
        var wk = sortDays(Array.isArray(x.days) ? x.days : []);
        hb.freq = x.freq === "weekly" && wk.length ? "weekly" : "daily";
        hb.days = hb.freq === "weekly" ? wk : [];
        hb.at = /^\d{4}-\d{2}-\d{2}$/.test(x.at || "") ? x.at : today();
        return hb;
      });
    s.nextHb = typeof s.nextHb === "number" && s.nextHb > maxHb ? Math.floor(s.nextHb) : maxHb + 1;

    var cut = new Date(Date.now() - 400 * 86400000);
    var cutKey = cut.getFullYear() + "-" + (cut.getMonth() < 9 ? "0" : "") + (cut.getMonth() + 1) + "-" + (cut.getDate() < 10 ? "0" : "") + cut.getDate();
    var hd = {};
    if (s.hDone && typeof s.hDone === "object" && !Array.isArray(s.hDone)) {
      Object.keys(s.hDone).forEach(function (k) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || k < cutKey || !Array.isArray(s.hDone[k])) return;
        var seen = {};
        var list = [];
        s.hDone[k].forEach(function (e) {
          if (!e || typeof e.id !== "number" || seen[e.id]) return;
          seen[e.id] = true;
          var o = { id: e.id };
          if (e.nc) o.nc = 1;
          if (typeof e.sid === "number") o.sid = e.sid;
          list.push(o);
        });
        if (list.length) hd[k] = list;
      });
    }
    s.hDone = hd;

    s.soldierPeak = Math.max(typeof s.soldierPeak === "number" ? Math.floor(s.soldierPeak) : 0, s.soldiers.length);

    var el = {};
    if (s.elites && typeof s.elites === "object" && !Array.isArray(s.elites)) {
      ELITES.forEach(function (e) {
        var x = s.elites[e.id];
        if (!x || (x.state !== "ready" && x.state !== "owned")) return;
        el[e.id] = {
          state: x.state,
          tries: Math.max(0, Math.min(ELITE_TRIES - 1, Math.floor(x.tries) || 0)),
          at: /^\d{4}-\d{2}-\d{2}$/.test(x.at || "") ? x.at : ""
        };
      });
    }
    s.elites = el;

    var tt = {};
    if (s.titles && typeof s.titles === "object" && !Array.isArray(s.titles)) {
      Object.keys(s.titles).forEach(function (id) {
        var known = TITLES.some(function (t) {
          return t.id === id;
        });
        if (known && /^\d{4}-\d{2}-\d{2}$/.test(s.titles[id] || "")) tt[id] = s.titles[id];
      });
    }
    s.titles = tt;
    s.title = typeof s.title === "string" && s.titles[s.title] ? s.title : null;

    s.rebirthOpen = s.rebirthOpen === true || s.level >= REBIRTH_LEVEL;
    s.bossOpen = s.bossOpen === true || s.level >= BOSS_LEVEL || !!s.boss.cur || s.boss.hist.length > 0;
    s.updatedAt = typeof s.updatedAt === "number" && s.updatedAt > 0 ? s.updatedAt : 0;
    s.rebirths = typeof s.rebirths === "number" && s.rebirths > 0 ? Math.floor(s.rebirths) : 0;
    s.rebirthAt = /^\d{4}-\d{2}-\d{2}$/.test(s.rebirthAt || "") ? s.rebirthAt : "";

    var dl = {};
    var dcut = localDay(-DLOG_DAYS);
    if (s.dlog && typeof s.dlog === "object" && !Array.isArray(s.dlog)) {
      Object.keys(s.dlog).forEach(function (k) {
        var e = s.dlog[k];
        if (
          /^\d{4}-\d{2}-\d{2}$/.test(k) &&
          k >= dcut &&
          Array.isArray(e) &&
          typeof e[0] === "number" &&
          typeof e[1] === "number" &&
          e[0] >= 0 &&
          e[1] >= 0
        ) {
          dl[k] = [Math.floor(e[0]), Math.floor(e[1]), e[2] ? 1 : 0];
        }
      });
    }
    s.dlog = dl;

    var dd = {};
    if (s.dday && typeof s.dday === "object" && !Array.isArray(s.dday)) {
      Object.keys(s.dday).forEach(function (k) {
        var src = s.dday[k];
        if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || k < dcut || !src || typeof src !== "object") return;

        var rec = {};
        Object.keys(src).forEach(function (c) {
          var e = src[c];
          if (!isAttr(c) || !e || typeof e !== "object") return;

          var n = function (v) {
            return typeof v === "number" && v > 0 && isFinite(v) ? Math.floor(v) : 0;
          };
          rec[c] = { d: e.d ? 1 : 0, x: n(e.x), p: n(e.p), r: n(e.r) };
        });

        if (Object.keys(rec).length) dd[k] = rec;
      });
    }
    s.dday = dd;

    if (!s.penalty || typeof s.penalty.xp !== "number" || typeof s.penalty.n !== "number") {
      s.penalty = null;
    } else {
      var by = s.penalty.by;

      if (by && typeof by === "object") {
        var clean = {};
        ATTRS.forEach(function (a) {
          if (typeof by[a[0]] === "number" && by[a[0]] > 0) clean[a[0]] = by[a[0]];
        });
        s.penalty.by = clean;
      } else {
        s.penalty.by = null;
      }

      if (typeof s.penalty.date !== "string") s.penalty.date = today();
    }

    if (!s.train || typeof s.train !== "object" || Array.isArray(s.train)) s.train = {};

    var tr = s.train;
    var maxT = 0;

    tr.log = (Array.isArray(tr.log) ? tr.log : [])
      .filter(function (t) {
        return (
          t &&
          isAttr(t.c) &&
          t.c !== "wlt" &&
          typeof t.secs === "number" &&
          t.secs > 0 &&
          typeof t.xp === "number" &&
          t.xp >= 0 &&
          /^\d{4}-\d{2}-\d{2}$/.test(t.date || "")
        );
      })
      .slice(-300);

    tr.log.forEach(function (t) {
      if (typeof t.id === "number" && t.id > maxT) maxT = t.id;
    });

    tr.log.forEach(function (t) {
      t.secs = Math.floor(t.secs);
      t.xp = Math.floor(t.xp);
      t.bonus = typeof t.bonus === "number" && t.bonus > 0 ? Math.floor(t.bonus) : 0;
      t.at = typeof t.at === "number" ? t.at : Date.parse(t.date + "T12:00:00");
      t.manual = !!t.manual;
      if (typeof t.id !== "number") t.id = ++maxT;
    });

    if (typeof tr.next !== "number" || tr.next <= maxT) tr.next = maxT + 1;

    if (typeof tr.total !== "number" || !(tr.total >= 0)) {
      tr.total = tr.log.reduce(function (n, t) {
        return n + t.secs;
      }, 0);
    }
    tr.last = typeof tr.last === "number" && tr.last >= TRAIN_MIN && tr.last <= TRAIN_MAX ? Math.round(tr.last) : 25;

    var tm = tr.timer;
    if (tm && typeof tm === "object" && isAttr(tm.c) && tm.c !== "wlt" && typeof tm.acc === "number" && tm.acc >= 0) {
      tm.startedAt = typeof tm.startedAt === "number" ? tm.startedAt : null;
      tm.target = typeof tm.target === "number" && tm.target > 0 ? Math.min(TRAIN_MAX, Math.round(tm.target)) : 0;
    } else {
      tr.timer = null;
    }

    if (!Array.isArray(s.dungeons)) s.dungeons = [];

    s.dungeons = s.dungeons.filter(function (g) {
      return g && DORDER.indexOf(g.trial) > 0 && typeof g.t === "string" && Array.isArray(g.steps);
    });

    s.dungeons.forEach(function (g) {
      g.a = [];
      g.r = g.trial;
      g.desc = typeof g.desc === "string" ? g.desc : "";

      g.steps = g.steps
        .filter(function (st) {
          return st && TRIAL_KINDS.indexOf(st.k) >= 0;
        })
        .map(function (st) {
          return {
            t: String(st.t || "").slice(0, 80),
            done: !!st.done,
            k: st.k,
            n: typeof st.n === "number" && st.n >= 0 ? st.n : 0
          };
        });

      if (!g.steps.length) g.steps = trialSteps(g.trial);

      g.xp = typeof g.xp === "number" && g.xp >= 0 ? g.xp : TRIAL_XP[g.trial];
      g.baseQ = typeof g.baseQ === "number" ? g.baseQ : s.doneQ;
      var gb = g.base && typeof g.base === "object" ? g.base : {};
      g.base = {
        b: typeof gb.b === "number" ? gb.b : 0,
        cd: typeof gb.cd === "number" ? gb.cd : 0,
        wk: typeof gb.wk === "number" ? gb.wk : 0,
        p: typeof gb.p === "number" ? gb.p : 0
      };
      delete g.baseD;

      g.done = !!g.done;
      cleanDoneOn(g);
      fixPaid(g, g.xp);
      if (typeof g.id === "number" && g.id > maxD) maxD = g.id;
    });

    if (typeof s.nextD !== "number" || s.nextD <= maxD) s.nextD = maxD + 1;

    if (!Array.isArray(s.cdg)) s.cdg = [];
    var maxCd = 0;
    s.cdg = s.cdg
      .filter(function (c) {
        return c && typeof c.t === "string" && Array.isArray(c.floors);
      })
      .map(function (c) {
        c.t = c.t.slice(0, 60);
        c.floors = c.floors
          .filter(function (f) {
            return f && typeof f.t === "string" && f.t.trim();
          })
          .slice(0, CD_FLOORS)
          .map(function (f) {
            var o = { t: f.t.trim().slice(0, 80), done: !!f.done };
            if (o.done && typeof f.xp === "number" && f.xp > 0) o.xp = Math.floor(f.xp);
            if (o.done && typeof f.on === "string") o.on = f.on;
            return o;
          });
        // a floor can only be cleared after the one below it
        var seen = false;
        c.floors.forEach(function (f) {
          if (seen) f.done = false;
          if (!f.done) seen = true;
        });
        c.bonus = typeof c.bonus === "number" && c.bonus > 0 ? Math.floor(c.bonus) : 0;
        c.due = typeof c.due === "string" && /^\d{4}-\d{2}-\d{2}$/.test(c.due) ? c.due : "";
        c.pen = typeof c.pen === "number" && c.pen > 0 ? Math.floor(c.pen) : 0;
        c.counted = !!c.counted;
        c.seen = !!c.seen || c.counted;
        // dungeons cleared before this rule: count the ones with enough floors, once
        if (!c.seen && c.floors.length && c.floors.every(function (f) { return f.done; })) {
          c.seen = true;
          if (c.floors.length >= CD_MIN_FLOORS) {
            c.counted = true;
            s.doneCd = (typeof s.doneCd === "number" ? s.doneCd : 0) + 1;
          }
        }
        if (typeof c.id === "number" && c.id > maxCd) maxCd = c.id;
        return c;
      })
      .filter(function (c) {
        return c.floors.length;
      });
    if (typeof s.nextCd !== "number" || s.nextCd <= maxCd) s.nextCd = maxCd + 1;
    s.doneCd = typeof s.doneCd === "number" && s.doneCd > 0 ? Math.floor(s.doneCd) : 0;

    var fd = s.food && typeof s.food === "object" && !Array.isArray(s.food) ? s.food : {};
    var fnum = function (v, lo, hi, dp) {
      v = typeof v === "number" && isFinite(v) ? v : 0;
      v = Math.min(hi, Math.max(lo, v));
      return dp ? Math.round(v * 10) / 10 : Math.round(v);
    };
    var maxF = 0;
    fd.foods = (Array.isArray(fd.foods) ? fd.foods : [])
      .filter(function (f) {
        return f && typeof f.id === "number" && typeof f.n === "string" && f.n.trim();
      })
      .slice(0, FOOD_MAX)
      .map(function (f) {
        if (f.id > maxF) maxF = f.id;
        return { id: f.id, n: f.n.trim().slice(0, 40), cal: fnum(f.cal, 0, 5000), p: fnum(f.p, 0, 500, 1), c: fnum(f.c, 0, 500, 1) };
      });
    if (typeof fd.nextF !== "number" || fd.nextF <= maxF) fd.nextF = maxF + 1;
    var maxL = 0;
    var flog = fd.log && typeof fd.log === "object" && !Array.isArray(fd.log) ? fd.log : {};
    fd.log = {};
    Object.keys(flog).forEach(function (d) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !Array.isArray(flog[d])) return;
      var list = flog[d]
        .filter(function (e) {
          return e && typeof e.id === "number" && typeof e.n === "string";
        })
        .map(function (e) {
          if (e.id > maxL) maxL = e.id;
          var q = typeof e.q === "number" && e.q > 0 ? Math.min(20, Math.round(e.q * 100) / 100) : 1;
          return { id: e.id, fid: typeof e.fid === "number" ? e.fid : 0, n: e.n.slice(0, 40), cal: fnum(e.cal, 0, 5000), p: fnum(e.p, 0, 500, 1), c: fnum(e.c, 0, 500, 1), q: q };
        });
      if (list.length) fd.log[d] = list;
    });
    if (typeof fd.nextL !== "number" || fd.nextL <= maxL) fd.nextL = maxL + 1;
    var fpaid = fd.paid && typeof fd.paid === "object" && !Array.isArray(fd.paid) ? fd.paid : {};
    fd.paid = {};
    Object.keys(fpaid).forEach(function (d) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(d) && typeof fpaid[d] === "number" && fpaid[d] > 0) fd.paid[d] = Math.floor(fpaid[d]);
    });
    var pf = fd.profile;
    if (pf && typeof pf === "object" && typeof pf.age === "number" && typeof pf.h === "number" && typeof pf.w === "number") {
      pf.sex = pf.sex === "f" ? "f" : "m";
      pf.act = FOOD_ACT.some(function (a) { return a[0] === pf.act; }) ? pf.act : 1.55;
      pf.goal = ["lose", "maintain", "gain"].indexOf(pf.goal) >= 0 ? pf.goal : "maintain";
      fd.profile = { sex: pf.sex, age: pf.age, h: pf.h, w: pf.w, act: pf.act, goal: pf.goal };
    } else {
      fd.profile = null;
    }
    var tg = fd.target;
    fd.target =
      tg && typeof tg.cal === "number" && typeof tg.p === "number" && typeof tg.c === "number"
        ? { cal: fnum(tg.cal, 0, 10000), p: fnum(tg.p, 0, 1000), c: fnum(tg.c, 0, 2000), fat: fnum(tg.fat, 0, 1000) }
        : null;
    s.food = fd;

    s.gold = typeof s.gold === "number" && isFinite(s.gold) ? Math.max(0, Math.min(1e9, Math.floor(s.gold))) : 0;
    s.gf = typeof s.gf === "number" && s.gf >= 0 && s.gf < 1 ? s.gf : 0;
    var shp = Array.isArray(s.shop) ? s.shop : [];
    var shpOut = [];
    var shpMax = 0;
    shp.forEach(function (it) {
      if (!it || typeof it !== "object" || shpOut.length >= 50) return;
      var nm = typeof it.n === "string" ? it.n.trim().slice(0, 40) : "";
      var pr = Math.floor(+it.p);
      var id = Math.floor(+it.id);
      if (!nm || !(pr >= 1 && pr <= 1000000) || !(id >= 1)) return;
      shpOut.push({ id: id, n: nm, p: pr });
      if (id > shpMax) shpMax = id;
    });
    s.shop = shpOut;
    s.nextShop = Math.max(shpMax + 1, Math.floor(+s.nextShop) || 1);
    var sl = Array.isArray(s.shopLog) ? s.shopLog : [];
    var slOut = [];
    var slMax = 0;
    sl.forEach(function (it) {
      if (!it || typeof it !== "object") return;
      var id = Math.floor(+it.id);
      var pr = Math.floor(+it.p);
      if (!(id >= 1) || !(pr >= 1)) return;
      slOut.push({ id: id, n: typeof it.n === "string" ? it.n.slice(0, 40) : "", p: pr, on: typeof it.on === "string" ? it.on.slice(0, 10) : "", ts: +it.ts || 0 });
      if (id > slMax) slMax = id;
    });
    s.shopLog = slOut.slice(-100);
    s.nextShopL = Math.max(slMax + 1, Math.floor(+s.nextShopL) || 1);

    if (!Array.isArray(s.trees)) s.trees = [];
    var oldCd = s.cdg;
    s.cdg = [];
    if (oldCd.length) {
      var tmax = 0;
      s.trees.forEach(function (t) { if (t && +t.id > tmax) tmax = +t.id; });
      if (!s.skpaid || typeof s.skpaid !== "object") s.skpaid = {};
      oldCd.forEach(function (c) {
        if (s.trees.length >= 10) return;
        var nm = c.t.slice(0, 40);
        var nodes = c.floors.slice(0, 60).map(function (f, i) {
          if (f.done) s.skpaid[(nm + "|" + f.t.slice(0, 40)).toLowerCase()] = 1;
          return { id: i + 1, n: f.t.slice(0, 40), g: f.t.length > 40 ? f.t.slice(0, 80) : "", p: i ? [i] : [], d: f.done ? 1 : 0, r: 0 };
        });
        tmax++;
        s.trees.push({ id: tmax, n: nm, nx: nodes.length + 1, nodes: nodes });
      });
    }
    var trOut = [];
    var trMax = 0;
    (Array.isArray(s.trees) ? s.trees : []).slice(0, 10).forEach(function (t) {
      if (!t || typeof t !== "object") return;
      var tid = Math.floor(+t.id);
      var tn = typeof t.n === "string" ? t.n.trim().slice(0, 40) : "";
      if (!(tid >= 1) || !tn) return;
      var nodes = [];
      var seen = {};
      var nmx = 0;
      (Array.isArray(t.nodes) ? t.nodes : []).slice(0, 60).forEach(function (n) {
        if (!n || typeof n !== "object") return;
        var nid = Math.floor(+n.id);
        var nn = typeof n.n === "string" ? n.n.trim().slice(0, 40) : "";
        if (!(nid >= 1) || !nn || seen[nid]) return;
        nodes.push({
          id: nid, n: nn, g: typeof n.g === "string" ? n.g.trim().slice(0, 80) : "", p: Array.isArray(n.p) ? n.p : [], d: +n.d || 0, r: Math.max(0, Math.floor(+n.r) || 0),
          t: Math.max(0, Math.min(100000, Math.floor(+n.t) || 0)), c: Math.max(0, Math.min(100000, Math.floor(+n.c) || 0)),
          u: typeof n.u === "string" ? n.u.trim().slice(0, 12) : "",
          due: typeof n.due === "string" && /^\d{4}-\d{2}-\d{2}$/.test(n.due) ? n.due : "",
          f: n.f ? 1 : 0, o: typeof n.o === "string" ? n.o.slice(0, 10) : "", cn: n.cn ? 1 : 0
        });
        seen[nid] = 1;
        if (nid > nmx) nmx = nid;
      });
      var acc = {};
      function isAnc(a, b2, vis) {
        if (vis[b2]) return false;
        vis[b2] = 1;
        return (acc[b2] || []).some(function (q) { return q === a || isAnc(a, q, vis); });
      }
      nodes.forEach(function (n) {
        var ps = [];
        n.p.forEach(function (x) {
          x = Math.floor(+x);
          if (!seen[x] || x === n.id || ps.indexOf(x) >= 0) return;
          acc[n.id] = ps;
          if (isAnc(n.id, x, {})) return;
          ps.push(x);
        });
        acc[n.id] = ps;
        n.p = ps;
      });
      trOut.push({ id: tid, n: tn, nx: Math.max(nmx + 1, Math.floor(+t.nx) || 1), b: Math.max(0, Math.floor(+t.b) || 0), nodes: nodes });
      if (tid > trMax) trMax = tid;
    });
    s.trees = trOut;
    s.nextTree = Math.max(trMax + 1, Math.floor(+s.nextTree) || 1);
    var skp = {};
    if (s.skpaid && typeof s.skpaid === "object" && !Array.isArray(s.skpaid)) {
      Object.keys(s.skpaid).slice(0, 500).forEach(function (k) { if (s.skpaid[k]) skp[k.slice(0, 90)] = 1; });
    }
    s.skpaid = skp;

    var ms = s.mis && typeof s.mis === "object" && !Array.isArray(s.mis) ? s.mis : null;
    if (ms && /^\d{4}-\d{2}-\d{2}$/.test(ms.d) && ["q", "dy", "hb", "wk", "xp", "food"].indexOf(ms.k) >= 0) {
      var em0 = ms.em && typeof ms.em === "object" && ["q", "dy", "hb", "xp"].indexOf(ms.em.k) >= 0 ? ms.em : null;
      s.mis = {
        d: ms.d, k: ms.k, n: Math.max(1, Math.floor(+ms.n) || 1), b: +ms.b || 0, ok: ms.ok ? 1 : 0,
        st: Math.max(0, Math.floor(+ms.st) || 0), lf: Math.max(0, Math.floor(+ms.lf) || 0), seen: typeof ms.seen === "string" ? ms.seen : "",
        em: em0 ? {
          k: em0.k, n: Math.max(1, Math.floor(+em0.n) || 1), b: +em0.b || 0, at: Math.max(0, Math.min(23, Math.floor(+em0.at) || 0)),
          on: +em0.on || 0, due: +em0.due || 0, ok: em0.ok ? 1 : 0, fail: em0.fail ? 1 : 0, dead: em0.dead ? 1 : 0, shown: em0.shown ? 1 : 0
        } : null
      };
    } else {
      s.mis = null;
    }

    s.wfrom = typeof s.wfrom === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.wfrom) ? s.wfrom : localDay(0);
    var wx = s.wxp && typeof s.wxp === "object" && !Array.isArray(s.wxp) ? s.wxp : {};
    s.wxp = {};
    Object.keys(wx).forEach(function (d) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(d) && typeof wx[d] === "number" && wx[d] > 0) s.wxp[d] = Math.floor(wx[d]);
    });
    var xl = s.xlog && typeof s.xlog === "object" && !Array.isArray(s.xlog) ? s.xlog : {};
    var xcut = localDay(-60);
    s.xlog = {};
    Object.keys(xl).forEach(function (d) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d >= xcut && xl[d] && typeof xl[d].g === "number" && typeof xl[d].l === "number") {
        s.xlog[d] = { g: Math.max(0, Math.floor(xl[d].g)), l: Math.max(0, Math.floor(xl[d].l)) };
      }
    });

    s.mile = typeof s.mile === "number" && s.mile > 0 ? Math.floor(s.mile) : 0;
    s.wdays = typeof s.wdays === "number" && s.wdays > 0 ? Math.floor(s.wdays) : 0;
    s.smc = (Array.isArray(s.smc) ? s.smc : []).filter(function (m) {
      return STREAK_MILES.indexOf(m) >= 0;
    });

    var cp = s.cap && typeof s.cap === "object" ? s.cap : {};
    s.cap = {
      d: typeof cp.d === "string" ? cp.d : "",
      q: typeof cp.q === "number" && cp.q > 0 ? Math.floor(cp.q) : 0,
      dg: typeof cp.dg === "number" && cp.dg > 0 ? Math.floor(cp.dg) : 0,
      dc: typeof cp.dc === "number" && cp.dc > 0 ? Math.floor(cp.dc) : 0
    };

    delete s.points;
    return s;
  }

  function fresh() {
    return normalize(rawFresh());
  }

  function rawFresh() {
    var attrs = {};
    var aexp = {};
    ATTRS.forEach(function (a) {
      attrs[a[0]] = 1;
      aexp[a[0]] = 0;
    });

    return {
      id: "P-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      name: "Player",
      level: 1,
      exp: 0,
      total: 0,
      created: new Date().toISOString(),
      streak: 0,
      longest: 0,
      lastDay: null,
      doneQ: 0,
      doneD: 0,
      sound: true,
      attrs: attrs,
      aexp: aexp,
      dailies: [],
      nextDy: 1,
      penalty: null,
      quests: [
        { id: 1, t: "Learn something new", desc: "Any topic counts.", d: "normal", a: ["int"], tags: ["study"], done: false },
        { id: 2, t: "Tidy your workspace", desc: "", d: "easy", a: ["sen"], tags: ["home"], done: false },
        { id: 3, t: "Review this week’s spending", desc: "", d: "easy", a: ["wlt"], tags: ["money"], done: false }
      ],
      next: 4,
      dungeons: [],
      nextD: 1,
      cdg: [],
      nextCd: 1,
      doneCd: 0,
      day: today()
    };
  }

  function load() {
    var s = null;
    try {
      s = JSON.parse(localStorage.getItem(KEY));
    } catch (e) {}

    if (!s || !s.attrs || !Array.isArray(s.quests)) return fresh();
    return normalize(s);
  }

  function persistRaw() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  }

  function save() {
    S.updatedAt = Date.now();
    persistRaw();
    if (syncOn) syncSoon();
  }

  // Rewards and penalties grow with your level so late levels keep moving.
  function rmult() {
    var lv = (typeof S === "object" && S && S.level) || 1;
    return Math.min(4, Math.round((1 + (lv - 1) * 0.03) * 100) / 100);
  }

  function scaled(n) {
    return Math.max(1, Math.round(n * rmult()));
  }

  function dailyXp() {
    return scaled(DAILY_XP);
  }

  function dailyPen() {
    return scaled(DAILY_PENALTY);
  }

  function diffXp(k) {
    return scaled(DIFF[k]);
  }

  function questCap() {
    return scaled(QUEST_CAP);
  }

  function dungeonCap() {
    return scaled(DUNGEON_CAP);
  }

  function trainCap() {
    return scaled(TRAIN_CAP);
  }

  function capState() {
    var t = today();
    if (!S.cap || S.cap.d !== t) S.cap = { d: t, q: 0, dg: 0, dc: 0 };
    return S.cap;
  }

  function need(level) {
    return 100 * level;
  }

  function attrNeed(level) {
    return need(level);
  }

  function poolXp(level, exp) {
    return 50 * level * (level - 1) + exp;
  }

  function rank() {
    return S.rank;
  }

  function dgXp(g) {
    return typeof g.xp === "number" ? g.xp : TRIAL_XP[g.trial];
  }

  function nextRank() {
    var i = DORDER.indexOf(S.rank);
    return i >= 0 && i < DORDER.length - 1 ? DORDER[i + 1] : null;
  }

  function rankMin(letter) {
    var r = RANKS.find(function (x) {
      return x[1] === letter;
    });
    return r ? r[0] : Infinity;
  }

  function activeTrial() {
    return (
      S.dungeons.find(function (g) {
        return g.trial && !g.done;
      }) || null
    );
  }

  function rankNote() {
    var nx = nextRank();

    if (!nx) return "Maximum rank reached.";
    if (activeTrial()) return "Rank-up trial active. Meet every requirement, then clear it to reach Rank " + nx + ".";
    return "Reach Level " + rankMin(nx) + " to unlock the trial for Rank " + nx + " (you are Level " + S.level + ").";
  }

  function rankStat() {
    var nx = nextRank();

    if (!nx) return "Max";
    if (activeTrial()) return "Trial active";
    return nx + " at Lv " + rankMin(nx);
  }

  function bossWins() {
    return S.boss.hist.filter(function (h) {
      return h.result === "victory";
    }).length;
  }

  function trialBase() {
    return { b: bossWins(), cd: S.doneCd, wk: S.wdays, p: perfectDays() };
  }

  function trialSteps(letter) {
    var t = TRIALS[letter];
    var steps = [{ t: "Complete " + t.q + " quests", done: false, k: "q", n: t.q }];
    if (t.wk) steps.push({ t: "Finish " + t.wk + " workout days", done: false, k: "wk", n: t.wk });
    if (t.cd) steps.push({ t: "Master " + t.cd + " skills in your skill tree", done: false, k: "cd", n: t.cd });
    if (t.boss) steps.push({ t: "Defeat " + t.boss + " boss" + (t.boss > 1 ? "es" : ""), done: false, k: "boss", n: t.boss });
    steps.push({ t: "Reach a " + t.streak + "-day streak", done: false, k: "streak", n: t.streak });
    if (t.perfect) steps.push({ t: "Clear every daily on " + t.perfect + " different days", done: false, k: "perfect", n: t.perfect });
    steps.push({ t: "Clear every daily task in one day", done: false, k: "dailies", n: 0 });
    return steps;
  }

  function ensureTrial() {
    var nx = nextRank();
    var changed = false;

    S.dungeons = S.dungeons.filter(function (g) {
      var stale = g.trial && !g.done && g.trial !== nx;
      if (stale) changed = true;
      return !stale;
    });

    if (nx && S.level >= rankMin(nx) && !activeTrial()) {
      S.dungeons.unshift({
        id: S.nextD++,
        t: "Rank-up Trial: " + S.rank + " → " + nx,
        desc: "Prove yourself, Player. Meet every requirement, then clear the trial to earn Rank " + nx + ".",
        r: nx,
        a: [],
        steps: trialSteps(nx),
        done: false,
        trial: nx,
        xp: scaled(TRIAL_XP[nx]),
        baseQ: S.doneQ,
        base: trialBase()
      });

      toast("[SYSTEM] Rank-up trial unlocked: " + S.rank + " → " + nx);
      changed = true;
    }

    if (changed) save();
  }

  function updateTrials() {
    var changed = false;
    var ready = false;

    S.dungeons.forEach(function (g) {
      if (!g.trial || g.done) return;

      var all = true;

      g.steps.forEach(function (s) {
        if (s.k && !s.done) {
          var met = false;

          var b0 = g.base || { b: 0, cd: 0, wk: 0, p: 0 };
          if (s.k === "q") met = S.doneQ - g.baseQ >= s.n;
          else if (s.k === "streak") met = S.streak >= s.n;
          else if (s.k === "wk") met = S.wdays - b0.wk >= s.n;
          else if (s.k === "cd") met = S.doneCd - b0.cd >= s.n;
          else if (s.k === "boss") met = bossWins() - b0.b >= s.n;
          else if (s.k === "perfect") met = perfectDays() - b0.p >= s.n;
          else if (s.k === "dailies") {
            met = S.dailies.every(function (d) {
              return d.done || !availableToday(d);
            });
          }

          if (met) {
            s.done = true;
            changed = true;
            toast("[TRIAL] Requirement met: " + s.t);
          }
        }

        if (!s.done) all = false;
      });

      if (all && changed) ready = true;
    });

    if (ready) toast("[TRIAL] Every requirement met. Clear the trial to rank up.");
    if (changed) save();
  }

  var bossBusy = false;

  function bossCat(c) {
    return c === "all" || isAttr(c);
  }

  function bossLabel(cat) {
    return cat === "all" ? "Overall" : attrName(cat);
  }

  function bossLevelOf(cat) {
    return cat === "all" ? S.level : S.attrs[cat];
  }

  function bossExpOf(cat) {
    return cat === "all" ? S.exp : S.aexp[cat];
  }

  function bossNeedOf(cat) {
    return need(bossLevelOf(cat));
  }

  function bossPoolXp(cat) {
    return poolXp(bossLevelOf(cat), bossExpOf(cat));
  }

  // One level above where you are, with a deadline sized to the EXP it takes
  // (about BOSS_PACE EXP a day, scaled by your level).
  function bossPlan(cat) {
    var lv = bossLevelOf(cat);
    var left = Math.max(1, bossNeedOf(cat) - bossExpOf(cat));
    var days = Math.min(14, Math.max(3, Math.ceil(left / scaled(BOSS_PACE))));
    return { req: lv + 1, days: days, left: left };
  }

  function bossReward(cat) {
    return scaled(cat === "all" ? BOSS_REWARD_ALL : BOSS_REWARD_ATTR);
  }

  function generateBossName(cat) {
    var list = BOSS_NAMES[cat];
    var recent = S.boss.names;
    var pool = list.filter(function (n) {
      return recent.indexOf(n) < 0;
    });

    if (!pool.length) pool = list;

    var name = pool[Math.floor(Math.random() * pool.length)];
    S.boss.names = recent.concat(name).slice(-4);
    return name;
  }

  function summonBoss(cat) {
    if (!S.bossOpen || S.boss.cur || !bossCat(cat)) return false;

    var now = Date.now();
    var plan = bossPlan(cat);
    var req = plan.req;

    S.boss.cur = {
      id: S.boss.next++,
      name: generateBossName(cat),
      cat: cat,
      req: req,
      start: bossLevelOf(cat),
      at: now,
      due: now + plan.days * DAY_MS,
      prep: plan.days,
      state: "active",
      reward: bossReward(cat),
      pen: scaled(BOSS_PENALTY),
      lastPen: null,
      pens: 0,
      penTotal: 0,
      claimed: false,
      warned: false,
      done: null
    };

    save();
    toast("WARNING: A powerful enemy has appeared. Prepare yourself, Hunter.");
    sfx("error");
    return true;
  }

  function checkBossVictory(b) {
    return bossLevelOf(b.cat) >= b.req;
  }

  function checkBossDefeat(b, now) {
    return now >= b.due;
  }

  function bossRecord(b, result, now, reward) {
    return {
      id: b.id,
      name: b.name,
      cat: b.cat,
      req: b.req,
      start: b.start,
      at: b.at,
      due: b.due,
      done: now,
      result: result,
      reward: reward,
      penTotal: b.penTotal,
      pens: b.pens
    };
  }

  function claimBossReward(b) {
    if (b.claimed) return 0;

    b.claimed = true;
    gain(b.reward);
    if (b.cat !== "all") gainAttr(b.cat, b.reward);
    return b.reward;
  }

  function winBoss(b, now) {
    S.boss.cur = null;

    var reward = claimBossReward(b);
    S.boss.hist.unshift(bossRecord(b, "victory", now, reward));

    toast("CONGRATULATIONS, HUNTER. YOU HAVE DEFEATED THE BOSS.");
    overlay("VICTORY", "BOSS DEFEATED", b.name + " · +" + reward + " EXP");
    sfx("clear");
  }

  function clearBoss(b, now) {
    S.boss.cur = null;
    S.boss.hist.unshift(bossRecord(b, "cleared", now, 0));

    toast("THE BOSS HAS BEEN DEFEATED. YOUR PENALTY HAS ENDED.");
    sfx("clear");
  }

  function penaltyTick(b) {
    var before = bossPoolXp(b.cat);

    if (b.cat !== "all") loseAttr(b.cat, b.pen);
    lose(b.pen, true);

    b.pens++;
    b.lastPen = new Date(b.due + (b.pens - 1) * DAY_MS).toISOString();

    var lost = before - bossPoolXp(b.cat);
    b.penTotal += lost;
    return lost;
  }

  function applyBossPenalty(b, now) {
    var dueTicks = Math.floor((now - b.due) / DAY_MS) + 1;
    var days = 0;
    var hit = 0;
    var guard = 0;

    var tickMax = Math.min(dueTicks, BOSS_PEN_DAYS);

    while (b.pens < tickMax && guard < 5000) {
      guard++;

      if (checkBossVictory(b)) {
        clearBoss(b, now);
        return true;
      }

      hit += penaltyTick(b);
      days++;
    }

    if (!days && checkBossVictory(b)) {
      clearBoss(b, now);
      return true;
    }

    if (days) {
      toast("PENALTY APPLIED: -" + hit + " EXP." + (days > 1 ? " (" + days + " days)" : ""));
      sfx("error");
    }

    if (b.pens >= BOSS_PEN_DAYS && S.boss.cur === b) {
      S.boss.cur = null;
      S.boss.hist.unshift(bossRecord(b, "defeat", now, 0));
      toast("[SYSTEM] The boss withdrew. Your penalty has ended. Train harder before the next one.");
      return true;
    }

    return days > 0;
  }

  function evaluateBoss() {
    var b = S.boss.cur;
    if (!b || bossBusy) return false;

    var changed = false;
    bossBusy = true;

    try {
      var now = Date.now();

      if (b.state === "active") {
        if (checkBossVictory(b)) {
          winBoss(b, now);
          changed = true;
        } else if (checkBossDefeat(b, now)) {
          b.state = "defeat";
          toast("MISSION FAILED. THE BOSS HAS DEFEATED YOU.");
          sfx("error");
          changed = true;
        } else if (!b.warned && b.due - now <= DAY_MS) {
          b.warned = true;
          toast("WARNING: Your boss encounter is approaching. Time is running out.");
          changed = true;
        }
      }

      if (S.boss.cur === b && b.state === "defeat" && applyBossPenalty(b, now)) changed = true;

      if (changed) save();
    } finally {
      bossBusy = false;
    }

    return changed;
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function fmtDur(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));

    return (
      Math.floor(s / 86400) + "d " +
      pad2(Math.floor((s % 86400) / 3600)) + "h " +
      pad2(Math.floor((s % 3600) / 60)) + "m " +
      pad2(s % 60) + "s"
    );
  }

  function updateBossCountdown() {
    var b = S.boss.cur;
    var el = $("bcd");
    if (!b || !el) return;

    var target = b.state === "active" ? b.due : b.due + b.pens * DAY_MS;
    el.textContent = fmtDur(target - Date.now());
  }

  function reportDay(d) {
    var x = S.xlog[d] || { g: 0, l: 0 };
    var lg = S.dlog[d];
    var hb = habitsOn(d);
    var hd = hb.filter(function (h) {
      return habitEntry(d, h.id) >= 0;
    }).length;
    return { g: x.g, l: x.l, dd: lg ? lg[0] : 0, dn: lg ? lg[1] : 0, hd: hd, hn: hb.length, w: !!S.wxp[d] };
  }

  function reportHtml() {
    var y = reportDay(yesterday());
    var wk = { g: 0, l: 0, w: 0, f: 0 };
    for (var i = 1; i <= 7; i++) {
      var k = localDay(-i);
      var r = reportDay(k);
      wk.g += r.g;
      wk.l += r.l;
      if (r.w) wk.w++;
      if (r.dn && r.dd >= r.dn) wk.f++;
    }
    if (!y.g && !y.l && !wk.g && !wk.l) return "";

    var pen = S.penalty && S.penalty.date >= localDay(-1)
      ? '<div class="td-line" style="color: var(--bad)">While you were away: -' + S.penalty.xp + " EXP for " + S.penalty.n + " missed task" + (S.penalty.n === 1 ? "" : "s") + ".</div>"
      : "";

    return (
      '<div class="card td"><div class="lbl" style="margin-bottom: 10px">Report</div>' +
        pen +
        '<div class="td-sec"><div class="td-h"><span>Yesterday</span><b class="mono">+' + y.g + (y.l ? " / -" + y.l : "") + " EXP</b></div>" +
        '<div class="td-line mono" style="font-size: 13px">' +
          (y.dn ? "Dailies " + y.dd + "/" + y.dn + " · " : "") +
          (y.hn ? "Habits " + y.hd + "/" + y.hn + " · " : "") +
          "Workout " + (y.w ? "done" : "none") +
        "</div></div>" +
        '<div class="td-sec"><div class="td-h"><span>Last 7 days</span><b class="mono">+' + wk.g + (wk.l ? " / -" + wk.l : "") + " EXP</b></div>" +
        '<div class="td-line mono" style="font-size: 13px">' +
          wk.w + " workout day" + (wk.w === 1 ? "" : "s") + " · " + wk.f + " perfect daily day" + (wk.f === 1 ? "" : "s") + " · streak " + S.streak +
        "</div></div>" +
      "</div>"
    );
  }

  function todayCardHtml() {
    var t = today();
    var dow = new Date().getDay();
    var rows = "";

    var due = habitsOn(t);
    if (due.length) {
      var left = due.filter(function (h) {
        return habitEntry(t, h.id) < 0;
      });
      rows +=
        '<div class="td-sec"><div class="td-h"><span>Habits</span><b class="mono">' + (due.length - left.length) + " / " + due.length + "</b></div>" +
        (left.length
          ? left.slice(0, 5).map(function (h) {
              return '<button class="td-ck" data-hbtoggle="' + h.id + '" data-hbd="' + t + '"><span class="hb-ck"></span><span>' + esc(h.t) + "</span></button>";
            }).join("") +
            (left.length > 5 ? '<button class="td-more mono" data-tdgo="habits">+' + (left.length - 5) + " more</button>" : "")
          : '<div class="td-ok mono">All habits done today</div>') +
        "</div>";
    }

    var parts = S.split && Array.isArray(S.split.parts) ? S.split.parts : [];
    if (parts.length) {
      var todays = parts.filter(function (p) {
        return p.day === dow;
      });
      rows +=
        '<div class="td-sec"><div class="td-h"><span>Workout</span>' +
        '<button class="btn sm" data-tdgo="workout">Open</button></div>' +
        (todays.length
          ? '<div class="td-line">' + todays.map(function (p) {
              return esc(p.name) + " · " + (p.items || []).length + " exercises";
            }).join(", ") + "</div>"
          : '<div class="td-line mono" style="color: var(--mu)">Rest day</div>') +
        "</div>";
    }

    var sks = skFocus(2);
    if (sks.length) {
      rows += '<div class="td-sec"><div class="td-h"><span>Skill tree</span></div>';
      sks.forEach(function (x) {
        rows += '<div class="td-line"><span><b>' + esc(x.n.n) + '</b> <small class="mono" style="color: var(--mu)">' + esc(x.t.n) + skProg(x.n) + '</small></span>' +
          '<button class="btn sm" data-skm="' + x.t.id + ":" + x.n.id + '">Master</button></div>';
      });
      rows += "</div>";
    } else if (activeTrial()) {
      var tr = activeTrial();
      var dn = tr.steps.filter(function (x) {
        return x.done;
      }).length;
      rows +=
        '<div class="td-sec"><div class="td-h"><span>Rank-up trial</span><b class="mono">' + dn + " / " + tr.steps.length + '</b></div>' +
        '<a class="btn sm" href="#dungeons" style="text-decoration: none">View</a></div>';
    }

    if (S.food.target) {
      var ft = foodTotals(t);
      rows +=
        '<div class="td-sec"><div class="td-h"><span>Food</span><button class="btn sm" data-tdgo="food">Open</button></div>' +
        '<div class="td-line">' + ft.cal + " / " + S.food.target.cal + " kcal · protein " + ft.p + " / " + S.food.target.p + " g</div></div>";
    }

    if (!rows) return "";
    return '<div class="card td"><div class="lbl" style="margin-bottom: 10px">Today</div>' + rows + "</div>";
  }

  function bossStat() {
    var b = S.boss.cur;
    if (!b) return "None";
    if (b.state === "defeat") return "Penalty -" + b.pen + "/day (" + Math.max(0, BOSS_PEN_DAYS - b.pens) + " left)";

    var left = Math.max(0, b.due - Date.now());
    return bossLabel(b.cat) + " · " + Math.floor(left / DAY_MS) + "d " + Math.floor((left % DAY_MS) / 36e5) + "h";
  }

  function logAct(day, delta) {
    var n = Math.max(0, (S.log[day] || 0) + delta);

    if (n) S.log[day] = n;
    else delete S.log[day];
  }

  function resetRecurring() {
    var t = today();
    var changed = false;

    S.quests.forEach(function (q) {
      if (!isRecurring(q)) return;

      var stale = q.done && !(q.doneOn && q.doneOn >= t);

      if (stale) {
        q.done = false;
        delete q.paid;
        delete q.sid;
        delete q.noCount;
        delete q.doneOn;
        changed = true;
      }

      var staleSubs = stale || q.subDay !== t;
      if (
        staleSubs &&
        q.subs.some(function (s) {
          return s.done;
        })
      ) {
        q.subs.forEach(function (s) {
          s.done = false;
        });
        changed = true;
      }

      if (q.subDay && q.subDay !== t) {
        delete q.subDay;
        changed = true;
      }
    });

    if (changed) save();
  }

  function checkOverdue() {
    var t = today();
    var changed = false;

    S.quests.forEach(function (q) {
      if (q.done || q.pen || isRecurring(q) || !q.due || q.due >= t) return;

      var keys = attrList(q);
      var pen = Math.max(5, Math.round(diffXp(q.d) / 2));

      lose(pen, true);
      keys.forEach(function (key) {
        loseAttr(key, pen);
      });

      q.pen = { xp: pen, a: keys.slice(), date: t };
      toast("[PENALTY] Overdue: " + q.t + " · -" + pen + " EXP");
      changed = true;
    });

    if (changed) save();
  }

  function refundOverdue(q) {
    if (!q.pen) return;

    restore(q.pen.xp);
    q.pen.a.forEach(function (key) {
      gainAttr(key, q.pen.xp, true);
    });

    toast("[SYSTEM] Late penalty refunded · +" + q.pen.xp + " EXP");
    delete q.pen;
  }

  // ---- Regression: every new year the game resets, and the old self is kept in the Hidden Hall ----
  var HALL_RESET = ["level", "exp", "total", "streak", "longest", "lastDay", "doneQ", "doneD", "attrs", "aexp", "penalty", "dungeons", "nextD", "cdg", "nextCd", "doneCd",
    "rank", "log", "boss", "freeze", "rest", "doneDy", "soldiers", "nextSd", "qCount", "qLog", "hCount", "hDone", "soldierPeak", "elites", "titles", "title",
    "rebirthOpen", "bossOpen", "rebirths", "rebirthAt", "dlog", "dday", "gold", "gf", "shopLog", "nextShopL", "mis", "wxp", "xlog", "mile", "wdays", "smc", "cap"];
  var hallIntro = null;

  function hallCard(type) {
    var wins = S.boss.hist.filter(function (h) { return h.result === "victory"; }).length;
    var owned = Object.keys(S.elites).filter(function (k) { return S.elites[k] && S.elites[k].state === "owned"; }).length;
    var wt = wornTitle();
    return {
      id: 0, type: type, year: +S.year, at: today(), level: S.level, rank: S.rank, title: wt ? wt.name.slice(0, 30) : "",
      exp: S.total, gold: Math.max(0, S.gold), quests: S.doneQ, dailies: S.doneDy, dungeons: S.doneD, bosses: wins,
      soldiers: S.soldiers.length + owned, streak: S.longest, titles: Object.keys(S.titles).length, skills: S.doneCd,
      workouts: S.wdays, habits: S.hCount, rebirths: S.rebirths, missions: S.mis ? S.mis.st : 0,
      attrs: JSON.parse(JSON.stringify(S.attrs)),
      goals: S.goals.items.map(function (g) { return { t: g.t, d: g.d }; })
    };
  }

  function hallPush(card) {
    if (S.hall.some(function (c) { return c.id === card.id; })) return;
    S.hall.unshift(card);
    if (S.hall.length > 100) S.hall = S.hall.slice(0, 100);
  }

  function checkNewYear() {
    if (clockBad) return;
    var cur = today().slice(0, 4);
    if (+S.year >= +cur) return;
    var ended = S.year;
    try {
      localStorage.setItem("soloSystem.lastYear", JSON.stringify(S));
    } catch (e) {}
    if (S.rebirthAt && S.rebirthAt.slice(0, 4) === ended) {
      var yc = hallCard("year");
      yc.id = +ended;
      hallPush(yc);
      S.year = cur;
      S.goals = { year: cur, items: [], next: 1 };
      save();
      toast("[SYSTEM] A new year begins. Your rebirth carried you through.");
      return;
    }
    var card = hallCard("regression");
    card.id = +ended;
    hallPush(card);
    var n = JSON.parse(JSON.stringify(S));
    HALL_RESET.forEach(function (k) { delete n[k]; });
    var f = rawFresh();
    n.level = 1;
    n.exp = 0;
    n.total = 0;
    n.rank = "E";
    n.streak = 0;
    n.longest = 0;
    n.lastDay = null;
    n.doneQ = 0;
    n.doneD = 0;
    n.doneCd = 0;
    n.penalty = null;
    n.dungeons = [];
    n.nextD = 1;
    n.cdg = [];
    n.nextCd = 1;
    n.attrs = f.attrs;
    n.aexp = f.aexp;
    n.day = today();
    n.wfrom = today();
    n.year = cur;
    n.goals = { year: cur, items: [], next: 1 };
    n.quests = (n.quests || []).filter(function (q) { return !q.done; });
    (n.dailies || []).forEach(function (d) { d.done = false; });
    if (n.food) n.food.paid = {};
    S = normalize(n);
    persistRaw();
    if (syncOn) syncSoon();
    hallIntro = card;
    setTimeout(hallAnnounce, 300);
  }

  function hallAnnounce() {
    var c = hallIntro;
    if (!c) return;
    if ($("dlg").open || document.getElementById("boot") || $("lv").classList.contains("on")) {
      setTimeout(hallAnnounce, 700);
      return;
    }
    hallIntro = null;
    var d = openDialog(
      '<p class="mono" style="color: #F87171; font-size: 18px; margin: 0 0 8px">[ REGRESSION ]</p>' +
      '<p class="mono" style="margin: 0 0 8px">' + c.year + " has ended. You were Level " + c.level + ", Rank " + c.rank + ".</p>" +
      '<p class="mono" style="font-size: 13px; color: var(--tx2); margin: 0 0 8px">Your level, EXP, gold and progress return to zero. Your skills, workouts, money records and setups stay. A record of this self now rests in a hall that is on no map. A safety copy of your old save is kept in Settings.</p>' +
      '<p class="mono" style="font-size: 12px; color: var(--mu); margin: 0 0 14px">To find it again, tap the hunter\'s avatar 7 times.</p>' +
      '<div class="row"><button class="btn" id="hlgo">Enter the hall</button><button class="btn" id="hlok">Begin again</button></div>',
      false
    );
    $("hlok").onclick = function () { d.close(); };
    $("hlgo").onclick = function () { d.close(); location.hash = "#hall"; };
  }

  var REG_DAYS = 7;
  var regFired = false;

  function regLeft() {
    var n = new Date();
    return new Date(n.getFullYear() + 1, 0, 1).getTime() - Date.now();
  }

  function regShow() {
    return !clockBad && regLeft() <= REG_DAYS * 864e5 && +S.year >= new Date().getFullYear();
  }

  function regFmt(ms, full) {
    var t = Math.max(0, Math.floor(ms / 1000));
    var d = Math.floor(t / 86400);
    var h = Math.floor((t % 86400) / 3600);
    var m = Math.floor((t % 3600) / 60);
    var sc = t % 60;
    if (!full && d > 0) return d + "d " + h + "h";
    return (d > 0 ? d + "d " : "") + pad2(h) + ":" + pad2(m) + ":" + pad2(sc);
  }

  function regCardHtml() {
    if (!regShow()) return "";
    var left = regLeft();
    var protectedBy = S.rebirthAt && S.rebirthAt.slice(0, 4) === String(new Date().getFullYear());
    var hot = left <= 864e5;
    return '<div class="card reg-card' + (hot ? " hot" : "") + '">' +
      '<div class="lbl" style="color: #F87171">[ REGRESSION ]</div>' +
      '<div class="reg-t mono" id="regT">' + regFmt(left, true) + "</div>" +
      '<div class="m-muted">' +
        (protectedBy
          ? "Your rebirth this year will carry you through. Your progress is safe."
          : "At 12:00 midnight, January 1, your level, EXP and gold return to zero. Everything you are now will rest in the Hidden Hall. " +
            (S.level >= REBIRTH_LEVEL ? "You can still be reborn before then to keep your progress." : "Rebirth needs Level " + REBIRTH_LEVEL + " (you are Level " + S.level + ").")) +
      '</div><div class="row" style="margin-top: 10px"><button class="btn sm" data-regbk="1">Download a backup now</button></div></div>';
  }

  function regTick() {
    var chip = document.getElementById("tReg");
    if (!regShow()) {
      if (chip) chip.style.display = "none";
      return;
    }
    var left = regLeft();
    if (left <= 0) {
      if (!regFired) {
        regFired = true;
        render();
      }
      return;
    }
    regFired = false;
    if (!chip) {
      var host = $("tExp").parentNode;
      chip = document.createElement("span");
      chip.id = "tReg";
      chip.className = "chip mono";
      chip.style.color = "#F87171";
      chip.title = "Regression countdown";
      host.parentNode.insertBefore(chip, host.nextSibling);
    }
    chip.style.display = "";
    chip.textContent = "⏳ " + regFmt(left, false);
    var el = document.getElementById("regT");
    if (el) el.textContent = regFmt(left, true);
  }

  setInterval(regTick, 1000);

  // ---- Yearly goals ----
  function goalsHtml() {
    var yr = String(new Date().getFullYear());
    var G = S.goals;
    var h = '<div class="card td"><div class="lbl" style="margin-bottom: 8px">Goals of ' + yr + "</div>";
    G.items.forEach(function (g) {
      h += '<div class="td-line"><label class="chip" style="flex: 1"><input type="checkbox" data-goal="' + g.id + '"' + (g.d ? " checked" : "") + "> " + esc(g.t) + "</label>" +
        '<button class="m-x" data-goaldel="' + g.id + '" aria-label="Remove">✕</button></div>';
    });
    if (G.items.length < 3) {
      h += '<div class="row" style="margin-top: 6px"><input id="goalT" type="text" maxlength="60" placeholder="' + (G.items.length ? "Another goal" : "Set your goals for the year (up to 3)") + '" style="flex: 1; min-width: 0">' +
        '<button class="btn sm" id="goalAdd">Add</button></div>';
    }
    return h + '<p class="m-muted" style="margin: 8px 0 0">They are saved in the Hidden Hall when the year ends.</p></div>';
  }

  function goalAdd() {
    var el = $("goalT");
    var t = el ? el.value.trim() : "";
    if (!t) return toast("[ERROR] Write the goal first.");
    if (S.goals.items.length >= 3) return toast("[ERROR] Three goals per year.");
    S.goals.items.push({ id: S.goals.next++, t: t.slice(0, 60), d: 0 });
    if (!S.goals.year) S.goals.year = String(new Date().getFullYear());
    save();
    sfx("accept");
    render();
  }

  // ---- Skill page ----
  function spRoll() {
    var P = S.sp;
    if (clockBad || !P.t || P.got) return;
    if (P.st > 0 && P.last && P.last < yesterday()) {
      P.st = 0;
      P.tries++;
      P.start = "";
      save();
    }
  }

  function spAnswer(yes) {
    var P = S.sp;
    if (!P.t || P.got || clockBad || P.last === today()) return;
    P.last = today();
    if (yes) {
      if (!P.st) P.start = today();
      P.st++;
      if (P.st > P.best) P.best = P.st;
      if (P.st >= 100) {
        P.got = 1;
        P.gotAt = today();
        save();
        sfx("accept");
        render();
        overlay("✦", "SKILL ACQUIRED", "Monarch's Domain");
        return;
      }
      sfx("accept");
      toast("[SKILL] Day " + P.st + " of 100. The seal weakens.");
    } else {
      P.st = 0;
      P.tries++;
      P.start = "";
      sfx("error");
      toast("[SKILL] The streak is broken. Begin again tomorrow.");
    }
    save();
    render();
  }

  function spBegin() {
    var el = $("spT");
    var t = el ? el.value.trim() : "";
    if (!t) return toast("[ERROR] Write what you will do for 100 days.");
    S.sp.t = t.slice(0, 80);
    S.sp.st = 0;
    S.sp.last = "";
    S.sp.start = "";
    save();
    sfx("accept");
    render();
  }

  function spChange() {
    if (!confirm("Change the commitment? Your streak goes back to 0.")) return;
    S.sp.t = "";
    S.sp.st = 0;
    S.sp.last = "";
    S.sp.start = "";
    save();
    render();
  }

  function spUse() {
    var P = S.sp;
    if (!P.got || P.used === today() || domainOn()) return;
    P.used = today();
    P.until = Date.now() + 3600000;
    save();
    sfx("accept");
    toast("[SKILL] Domain Expansion. EXP x2.25 for one hour.");
    render();
  }

  function hhmm(ms) {
    var d = new Date(ms);
    return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
  }

  function spAskHtml() {
    var P = S.sp;
    if (P.last === today()) {
      return '<div class="sp-done">' + (P.st ? "Logged for today. Day " + P.st + " of 100." : "Logged for today. Start again tomorrow.") + "</div>";
    }
    return '<div class="sp-q">Did you do it today?</div><div class="row">' +
      '<button class="btn" data-sp="yes">Yes</button><button class="btn sm sp-no" data-sp="no">No</button></div>';
  }

  function skillNudgeHtml() {
    var P = S.sp;
    if (!P.t || P.got || P.last === today()) return "";
    return '<div class="card sp-nudge"><div class="lbl" style="margin-bottom: 6px">Skill · Day ' + (P.st + 1) + " of 100</div>" +
      '<div class="sp-what">' + esc(P.t) + "</div>" + spAskHtml() + "</div>";
  }

  function skillHtml() {
    var P = S.sp;
    var h = '<div class="sp">';
    if (P.got) {
      var on = domainOn();
      var can = P.used !== today();
      h += '<div class="card sp-skill"><div class="sp-glyph">✦</div>' +
        '<div class="sp-sn">Monarch\'s Domain</div><div class="sp-rk">Unique skill · Acquired ' + esc(P.gotAt) + "</div>" +
        '<div class="sp-eff"><b>Passive · Sovereign\'s Will</b><br>+25% EXP from everything you earn, permanently.</div>' +
        '<div class="sp-eff"><b>Active · Domain Expansion</b><br>For one hour, every EXP you earn is multiplied by 2.25. Usable once a day.</div>' +
        (on ? '<div class="sp-on">DOMAIN ACTIVE until ' + hhmm(P.until) + "</div>" :
          '<button class="btn" data-sp="use"' + (can ? "" : " disabled") + ">" + (can ? "Expand the Domain" : "Recharging, ready tomorrow") + "</button>") +
        '</div><div class="card"><div class="lbl">The 100 days</div><p class="m-muted" style="margin: 6px 0 0">Done: "' + esc(P.t) + '". Attempts: ' + (P.tries + 1) + ".</p></div>";
    } else if (!P.t) {
      h += '<div class="card"><div class="lbl" style="margin-bottom: 8px">Forge a skill</div>' +
        '<p class="m-muted" style="margin: 0 0 10px">Pick one thing and do it every day for 100 days in a row. Each day you answer Yes or No. A No, or a missed day, sends the streak back to 0. Reach 100 and a powerful skill is yours.</p>' +
        '<div class="row"><input id="spT" type="text" maxlength="80" placeholder="e.g. 50 push-ups, read 10 pages, wake at 5am" style="flex: 1; min-width: 0">' +
        '<button class="btn sm" id="spGo">Begin</button></div></div>' + spSealHtml();
    } else {
      h += '<div class="card"><div class="lbl" style="margin-bottom: 4px">Day ' + P.st + ' of 100</div>' +
        '<div class="sp-what">' + esc(P.t) + "</div>" +
        '<div class="sp-bar"><i style="width:' + P.st + '%"></i></div>' +
        '<div class="sp-grid">';
      for (var i = 1; i <= 100; i++) h += '<span class="' + (i <= P.st ? "on" : "") + '"></span>';
      h += "</div>" + spAskHtml() +
        '<p class="m-muted" style="margin: 10px 0 0">Best run: ' + P.best + " · Restarts: " + P.tries + ' · <a href="#skill" id="spChg">Change commitment</a></p></div>' + spSealHtml();
    }
    return h + "</div>";
  }

  function spSealHtml() {
    return '<div class="card sp-seal"><div class="sp-glyph dim">?</div><div class="sp-sn dim">??????? ????</div>' +
      '<div class="sp-rk">Sealed unique skill</div><p class="m-muted" style="margin: 6px 0 0">Its power is hidden until you finish the 100 days.</p></div>';
  }

  // ---- Weekly review (Sunday and Monday) ----
  function weeklyHtml() {
    var dow = new Date().getDay();
    if (dow !== 0 && dow !== 1) return "";
    var g = 0, l = 0, act = 0, wk = 0, perfect = 0;
    var from = localDay(-7);
    for (var i = 1; i <= 7; i++) {
      var r = reportDay(localDay(-i));
      g += r.g;
      l += r.l;
      if (r.g > 0) act++;
      if (r.w) wk++;
      if (r.dn && r.dd >= r.dn) perfect++;
    }
    var mis = S.mhist.filter(function (m) { return m.d >= from && m.d < today() && m.ok; }).length;
    var skills = 0;
    S.trees.forEach(function (t) { t.nodes.forEach(function (n) { if (n.d && n.o && n.o >= from) skills++; }); });
    var spent = S.shopLog.filter(function (e) { return e.on >= from; }).reduce(function (a, e) { return a + e.p; }, 0);
    if (!g && !l && !mis && !skills) return "";
    var pts = (act >= 5 ? 1 : 0) + (mis >= 5 ? 1 : 0) + (wk >= 3 ? 1 : 0);
    var verdict = pts >= 3 ? "A strong week. Raise the bar." : pts === 2 ? "A solid week." : pts === 1 ? "An uneven week." : "A slow week. Start small tomorrow.";
    var weak = act < 5 ? "Show up on more days." : mis < 5 ? "Clear the daily mission every day." : wk < 3 ? "Fit in a third workout." : "";
    return '<div class="card td"><div class="lbl" style="margin-bottom: 8px">Weekly review</div>' +
      '<div class="td-line mono" style="font-size: 13px">+' + g + (l ? " / -" + l : "") + " EXP · " + act + "/7 active days · " + wk + " workout day" + (wk === 1 ? "" : "s") + "</div>" +
      '<div class="td-line mono" style="font-size: 13px">Missions ' + mis + "/7 · " + perfect + " perfect daily day" + (perfect === 1 ? "" : "s") + " · " + skills + " skill" + (skills === 1 ? "" : "s") + " mastered · " + spent + " gold spent</div>" +
      '<div class="td-line"><b>' + verdict + "</b>" + (weak ? ' <span class="m-muted">' + weak + "</span>" : "") + "</div></div>";
  }

  function hallStat(label, val) {
    return '<div class="hl-s"><span class="lbl">' + label + '</span><b class="mono">' + val + "</b></div>";
  }

  function hallHtml() {
    var h = '<div class="hl-intro"><div class="hl-t">THE HIDDEN HALL</div><p>Beneath the castle, the hunters you used to be are remembered.</p></div>';
    if (!S.hall.length) return h + '<div class="card m-empty">The hall is silent. Nothing has fallen here yet.</div>';
    h += '<div class="hl-list">';
    S.hall.forEach(function (c) {
      h += '<div class="hl-card ' + c.type + '"><div class="hl-top"><span class="hl-year">' + (c.year || "") + '</span><span class="hl-type">' + (c.type === "rebirth" ? "REBIRTH" : c.type === "year" ? "YEAR'S END" : "REGRESSION") + "</span></div>" +
        '<div class="hl-lv">Lv ' + c.level + ' <small>Rank ' + esc(c.rank) + (c.title ? " · " + esc(c.title) : "") + "</small></div>" +
        '<div class="hl-grid">' +
          hallStat("EXP earned", c.exp) + hallStat("Gold", c.gold) + hallStat("Quests", c.quests) + hallStat("Dailies", c.dailies) +
          hallStat("Dungeons", c.dungeons) + hallStat("Bosses", c.bosses) + hallStat("Shadows", c.soldiers) + hallStat("Best streak", c.streak) +
          hallStat("Titles", c.titles) + hallStat("Skills", c.skills) + hallStat("Workout days", c.workouts) + hallStat("Habits", c.habits) +
          (c.rebirths ? hallStat("Rebirths", c.rebirths) : "") +
        "</div>" +
        (c.attrs && ATTRS.some(function (a) { return c.attrs[a[0]]; })
          ? '<div class="hl-at2">' + ATTRS.map(function (a) { return a[1].slice(0, 3).toUpperCase() + " <b>" + c.attrs[a[0]] + "</b>"; }).join(" · ") + "</div>"
          : "") +
        (c.goals && c.goals.length
          ? '<div class="hl-goals"><div class="lbl">Goals of ' + c.year + "</div>" + c.goals.map(function (g) { return '<div class="' + (g.d ? "met" : "miss") + '">' + (g.d ? "✔ " : "✘ ") + esc(g.t) + "</div>"; }).join("") + "</div>"
          : "") +
        '<div class="hl-at mono">Sealed ' + esc(c.at) + "</div></div>";
    });
    return h + "</div>";
  }

  function rollDay() {
    var t = today();
    if (S.day === t) return;

    grantFreeze();

    var diff = Math.round((Date.parse(t) - Date.parse(S.day)) / 864e5);
    var gap = diff >= 1 ? diff : 1;
    var days = Math.min(gap, MAX_PENALTY_DAYS);
    var hit = 0;
    var tasks = 0;
    var by = {};
    var saved = false;

    var span = Math.min(gap, DLOG_DAYS);
    for (var j = 0; j < span; j++) {
      var dk = dayKeyAdd(S.day, j);
      var dueN = 0;
      var doneN = 0;

      for (var q = 0; q < S.dailies.length; q++) {
        if (!dailyDue(S.dailies[q], dk)) continue;
        dueN++;
        if (j === 0 && S.dailies[q].done) doneN++;
      }

      if (dueN || isRest(dk)) S.dlog[dk] = [doneN, dueN, isRest(dk) ? 1 : 0];
    }

    S.dailies.forEach(function (d) {
      for (var rk = 0; rk < span; rk++) {
        var rkey = dayKeyAdd(S.day, rk);
        if (!dailyDue(d, rkey)) continue;

        var rr = S.dday[rkey] || (S.dday[rkey] = {});
        if (rk === 0 && d.done) {
          rr[d.c] = { d: 1, x: d.paid ? d.paid.xp : dailyXp(), p: 0, r: 0 };
        } else {
          rr[d.c] = { d: 0, x: 0, p: rk < days && !isRest(rkey) ? dailyPen() : 0, r: 0 };
        }
      }

      var misses = 0;

      for (var k = 0; k < days; k++) {
        var key = dayKeyAdd(S.day, k);
        if ((k === 0 && d.done) || !dailyDue(d, key)) continue;

        if (isRest(key)) saved = true;
        else misses++;
      }

      if (misses > 0) {
        var xp = misses * dailyPen();
        lose(xp, true);
        loseAttr(d.c, xp);
        by[d.c] = (by[d.c] || 0) + xp;
        hit += xp;
        tasks++;
      }

      d.done = false;
      delete d.paid;
      delete d.doneOn;
      delete d.auto;
    });

    if (S.streak && !bridged(S.lastDay, t)) {
      S.streak = 0;
    }

    if (hit) {
      S.penalty = { date: t, xp: hit, n: tasks, by: by };
      toast("[PENALTY] Missed daily tasks: -" + hit + " EXP");
    } else if (saved) {
      toast("[REST] Your rest day kept your dailies safe");
    }

    S.day = t;
    save();
  }

  function bumpStreak() {
    if (S.lastDay === today()) return;
    S.streak = bridged(S.lastDay, today()) ? S.streak + 1 : 1;
    S.lastDay = today();
    if (S.streak > S.longest) S.longest = S.streak;
  }

  function overlay(big, label, sub) {
    var kids = $("lv").querySelector(".box").children;
    $("lvN").textContent = big;
    $("lvN").style.fontSize = String(big).length > 3 ? "56px" : "";
    kids[2].textContent = label;
    $("lvT").textContent = sub;
    $("lv").classList.add("on");
  }

  function xlogDay() {
    var t = today();
    if (!S.xlog[t]) S.xlog[t] = { g: 0, l: 0 };
    return S.xlog[t];
  }

  // ---- The 100-day skill: Monarch's Domain ----
  function domainOn() {
    return !!(S.sp && S.sp.got && Date.now() < S.sp.until);
  }

  function skillBonus(n) {
    if (!S.sp || !S.sp.got || !(n > 0)) return 0;
    return Math.floor(n * (0.25 + (domainOn() ? 1 : 0)));
  }

  function gain(n) {
    var ups = 0;
    var gv = (n / rmult()) * GOLD_RATE + (S.gf || 0);
    n += skillBonus(n);
    var gi = Math.floor(gv);
    S.gf = gv - gi;
    S.gold = (S.gold || 0) + gi;
    xlogDay().g += n;
    S.total += n;
    S.exp += n;

    while (S.exp >= need(S.level)) {
      S.exp -= need(S.level);
      S.level++;
      ups++;
    }

    if (ups) overlay(S.level, "LEVEL UP", "Rank " + rank());
    return ups;
  }

  function restore(n) {
    S.exp += n;

    while (S.exp >= need(S.level)) {
      S.exp -= need(S.level);
      S.level++;
    }
  }

  function lose(n, keepTotal) {
    var n0 = n;
    if (!keepTotal) n += skillBonus(n);
    xlogDay().l += n;
    if (!keepTotal) {
      var gv = (S.gf || 0) - (n0 / rmult()) * GOLD_RATE;
      var gi = Math.floor(gv);
      S.gf = gv - gi;
      S.gold = Math.max(0, (S.gold || 0) + gi);
    }
    S.exp -= n;

    while (S.exp < 0 && S.level > 1) {
      S.level--;
      S.exp += need(S.level);
    }

    if (S.exp < 0) S.exp = 0;
    if (!keepTotal) S.total = Math.max(0, S.total - n);
  }

  function gainAttr(key, n, quiet) {
    var ups = 0;
    S.aexp[key] += n;

    while (S.aexp[key] >= attrNeed(S.attrs[key])) {
      S.aexp[key] -= attrNeed(S.attrs[key]);
      S.attrs[key]++;
      ups++;
      if (!quiet) toast("[LEVEL UP] " + attrName(key) + " is now Lv " + S.attrs[key]);
    }

    return ups;
  }

  function loseAttr(key, n) {
    S.aexp[key] -= n;

    while (S.aexp[key] < 0 && S.attrs[key] > 1) {
      S.attrs[key]--;
      S.aexp[key] += attrNeed(S.attrs[key]);
    }

    if (S.aexp[key] < 0) S.aexp[key] = 0;
  }

  function refundPenalty() {
    var p = S.penalty;
    if (!p || !p.by) return;

    restore(p.xp);

    Object.keys(p.by).forEach(function (key) {
      if (isAttr(key)) gainAttr(key, p.by[key], true);
    });

    toast("[SYSTEM] Penalty refunded · +" + p.xp + " EXP");
    S.penalty = null;
    sfx("undo");
    save();
    render();
  }

  function findQuest(id) {
    return S.quests.find(function (q) {
      return q.id === id;
    });
  }

  function findDungeon(id) {
    return S.dungeons.find(function (g) {
      return g.id === id;
    });
  }

  function findDaily(id) {
    return S.dailies.find(function (d) {
      return d.id === id;
    });
  }

  function freeCats(except) {
    var used = S.dailies
      .map(function (d) {
        return d.c;
      })
      .filter(function (c) {
        return c !== except;
      });

    return ATTRS.filter(function (a) {
      return used.indexOf(a[0]) < 0;
    });
  }

  function catOptions(sel) {
    return freeCats(sel)
      .map(function (a) {
        return '<option value="' + a[0] + '"' + (a[0] === sel ? " selected" : "") + ">" + a[1] + "</option>";
      })
      .join("");
  }

  function modeOptions(sel) {
    return (
      '<option value="check"' + (sel !== "timer" ? " selected" : "") + ">Yes / No (just tick it off)</option>" +
      '<option value="timer"' + (sel === "timer" ? " selected" : "") + ">Timer (track minutes)</option>"
    );
  }

  function completeDaily(id) {
    var d = findDaily(id);
    if (!d || d.done) return;
    if (clockBlocked()) return;

    var bonus = boostXp(dailyXp(), [d.c]);
    var dxp = dailyXp() + bonus;

    d.done = true;
    d.paid = { xp: dxp, a: [d.c] };
    d.doneOn = today();
    logAct(d.doneOn, 1);
    S.doneDy++;

    bumpStreak();
    var ups = gain(dxp);
    var attrUps = gainAttr(d.c, dxp);

    toast("[DAILY COMPLETE] +" + dxp + " EXP" + (bonus ? " (+" + bonus + " boost)" : "") + " · " + attrName(d.c) + " +" + dxp);
    sfx(ups ? "level" : attrUps ? "attr" : "done");

    flashId = "d" + id;
    save();
    render();
  }

  function undoDaily(id) {
    var d = findDaily(id);
    if (!d || !d.done) return;

    var p = d.paid || { xp: dailyXp(), a: [d.c] };

    d.done = false;
    S.doneDy = Math.max(0, S.doneDy - 1);
    delete d.paid;
    delete d.auto;

    if (d.doneOn) {
      logAct(d.doneOn, -1);
      delete d.doneOn;
    }

    lose(p.xp);
    p.a.forEach(function (key) {
      loseAttr(key, p.xp);
    });

    toast("[SYSTEM] Daily undone · -" + p.xp + " EXP");
    sfx("undo");
    save();
    render();
  }

  function loadStarter() {
    STARTER.forEach(function (s) {
      if (S.dailies.length >= DAILY_MAX) return;
      if (
        S.dailies.some(function (d) {
          return d.c === s[0];
        })
      ) {
        return;
      }

      S.dailies.push({ id: S.nextDy++, c: s[0], t: s[1], o: s[2], mode: s[0] === "wlt" ? "check" : "timer", done: false });
    });

    sfx("tick");
    save();
    render();
  }

  function complete(id) {
    var q = findQuest(id);
    if (!q || q.done) return;
    if (clockBlocked()) return;

    if (!availableToday(q)) {
      toast("[ERROR] This quest is scheduled for " + daysLabel(q.days || []));
      return;
    }

    var keys = attrList(q);
    var base = diffXp(q.d);
    var bonus = boostXp(base, keys);
    var want = base + bonus;
    var cap = capState();
    var room = Math.max(0, questCap() - cap.q);
    var xp = Math.min(want, room);
    if (xp < want) bonus = Math.max(0, xp - base);
    cap.q += xp;
    var attrUps = 0;

    q.done = true;
    q.paid = { xp: xp, a: keys.slice() };
    q.doneOn = today();
    logAct(q.doneOn, 1);
    S.doneQ++;
    var raised = false;
    var full = armyFull();
    if (full || xp <= 0) {
      q.noCount = true;
    } else {
      S.qCount++;
      S.qLog.push({ id: q.id, t: q.t, at: Date.now() });
      if (S.qLog.length > 30) S.qLog.shift();
      if (S.qCount % SOLDIER_QUOTA === 0) {
        raised = true;
        q.sid = summonSoldier().id;
      }
    }

    bumpStreak();
    var ups = xp ? gain(xp) : 0;

    if (xp) {
      keys.forEach(function (key) {
        attrUps += gainAttr(key, xp);
      });
    }

    if (xp < want) {
      toast("[LIMIT] Daily quest EXP cap reached (" + questCap() + "). " + (xp ? "This quest gave " + xp + " EXP." : "No EXP and no soldier progress from this one."));
    } else {
      toast("[QUEST COMPLETE] +" + xp + " EXP" + (bonus ? " (+" + bonus + " boost)" : "") + " · " + keys.map(attrName).join(", ") + " +" + xp);
    }
    toast(
      raised
        ? "[ARISE] A new shadow soldier rises. Name it in the Arise tab."
        : full
          ? "[ARISE] Your army is full (" + SOLDIER_MAX + " / " + SOLDIER_MAX + "). No new soldier this time."
          : "[ARISE] Soldier progress " + questProg() + " / " + SOLDIER_QUOTA + " · " + questsToNext() + " more quest" + (questsToNext() === 1 ? "" : "s") + " to the next soldier"
    );
    sfx(ups ? "level" : attrUps ? "attr" : "done");

    flashId = id;
    save();
    render();
  }

  function undo(id) {
    var q = findQuest(id);
    if (!q || !q.done) return;

    var p = q.paid || { xp: diffXp(q.d), a: attrList(q) };

    if (S.cap && q.doneOn && S.cap.d === q.doneOn) S.cap.q = Math.max(0, S.cap.q - p.xp);

    q.done = false;
    delete q.paid;
    if (!q.noCount && S.qCount > 0) {
      var lost = S.qCount % SOLDIER_QUOTA === 0;
      S.qCount--;

      for (var li = S.qLog.length - 1; li >= 0; li--) {
        if (S.qLog[li].id === q.id) {
          S.qLog.splice(li, 1);
          break;
        }
      }

      if (lost && S.soldiers.length) {
        var gone = q.sid && findSoldier(q.sid);
        if (!gone) {
          var byNew = S.soldiers.slice().sort(function (a, b) {
            return b.id - a.id;
          });
          gone =
            byNew.find(function (x) {
              return !x.name;
            }) || byNew[0];
        }
        removeSoldier(gone.id);
      }
    }
    delete q.sid;
    delete q.noCount;
    S.doneQ = Math.max(0, S.doneQ - 1);

    if (q.doneOn) {
      logAct(q.doneOn, -1);
      delete q.doneOn;
    }

    lose(p.xp);
    p.a.forEach(function (key) {
      loseAttr(key, p.xp);
    });

    toast("[SYSTEM] Quest restored · -" + p.xp + " EXP");
    sfx("undo");
    save();
    render();
  }

  function clearDungeon(id) {
    var g = findDungeon(id);
    if (!g || g.done) return;
    if (
      !g.steps.every(function (s) {
        return s.done;
      })
    ) {
      return;
    }

    var xp = dgXp(g);

    g.done = true;
    g.paid = { xp: xp, a: [] };
    g.doneOn = today();
    logAct(g.doneOn, 1);
    S.doneD++;

    bumpStreak();
    gain(xp);

    S.rank = g.trial;
    toast("[RANK UP] You are now Rank " + g.trial + " · +" + xp + " EXP");
    overlay(g.trial, "RANK UP", "Rank " + g.trial + " Hunter");
    sfx("clear");

    save();
    render();
  }

  function undoDungeon(id) {
    var g = findDungeon(id);
    if (!g || !g.done) return;

    var p = g.paid || { xp: dgXp(g), a: attrList(g) };

    g.done = false;
    delete g.paid;
    S.doneD = Math.max(0, S.doneD - 1);

    if (g.doneOn) {
      logAct(g.doneOn, -1);
      delete g.doneOn;
    }

    if (g.trial && S.rank === g.trial) S.rank = DORDER[DORDER.indexOf(g.trial) - 1];

    lose(p.xp);
    p.a.forEach(function (key) {
      loseAttr(key, p.xp);
    });

    toast("[SYSTEM] Dungeon restored · -" + p.xp + " EXP");
    sfx("undo");
    save();
    render();
  }

  function swap(list, item, dir, group) {
    var i = group.indexOf(item);
    var other = group[i + dir];
    if (i < 0 || !other) return false;

    var a = list.indexOf(item);
    var b = list.indexOf(other);
    list[a] = other;
    list[b] = item;
    return true;
  }

  function moveQuest(id, dir) {
    var q = findQuest(id);
    if (!q) return;

    var group = S.quests.filter(function (x) {
      return matchTag(x) && !x.done && repOf(x) === repOf(q) && availableToday(x);
    });

    if (swap(S.quests, q, dir, group)) {
      sfx("tick");
      save();
      render();
    }
  }

  function toast(msg) {
    var el = document.createElement("div");
    el.className = "toast mono";
    el.textContent = msg;
    $("toasts").appendChild(el);
    if (msg.indexOf("[ERROR]") === 0) sfx("error");
    setTimeout(function () {
      el.remove();
    }, 3500);
  }

  function openDialog(html, wide) {
    var d = $("dlg");
    d.className = wide ? "wide" : "";
    d.innerHTML = html;
    d.showModal();
    return d;
  }

  function diffOptions(sel) {
    return Object.keys(DIFF)
      .map(function (k) {
        return '<option value="' + k + '"' + (k === sel ? " selected" : "") + ">" + k + " (+" + diffXp(k) + ")</option>";
      })
      .join("");
  }

  function attrChecks(sel) {
    return ATTRS.map(function (a, i) {
      var on = sel ? sel.indexOf(a[0]) >= 0 : i === 0;
      return (
        "<label>" +
          '<input type="checkbox" value="' + a[0] + '"' + (on ? " checked" : "") + "> " +
          a[1] +
        "</label>"
      );
    }).join("");
  }

  function tagField(list, inputId) {
    var all = allTags();

    return (
      '<div class="tagfield">' +
        '<input class="tag-input" id="' + inputId + '" maxlength="120" placeholder="Tags, separated by commas (optional)" value="' + esc(list.join(", ")) + '">' +
        (all.length
          ? '<div class="tagpick">' +
              all.map(function (t) {
                return '<button type="button" class="tag" data-addtag="' + esc(t) + '">+ ' + esc(t) + "</button>";
              }).join("") +
            "</div>"
          : "") +
      "</div>"
    );
  }

  function wireTags(root) {
    var input = root.querySelector(".tag-input");
    if (!input) return;

    root.querySelectorAll("[data-addtag]").forEach(function (b) {
      b.onclick = function () {
        var list = parseTags(input.value);
        var t = b.dataset.addtag;
        var i = list.indexOf(t);

        if (i >= 0) list.splice(i, 1);
        else if (list.length < MAX_TAGS) list.push(t);

        input.value = list.join(", ");
      };
    });
  }

  function chosenAttrs(form) {
    return Array.prototype.map.call(form.querySelectorAll(".attrs input:checked"), function (c) {
      return c.value;
    });
  }

  function editQuest(id) {
    var q = findQuest(id);
    if (!q) return;

    var d = openDialog(
      '<form id="eqf" class="stack">' +
        '<div class="lbl">Edit quest</div>' +
        '<input id="eqt" required maxlength="80" value="' + esc(q.t) + '">' +
        '<textarea id="eqdesc" rows="3" maxlength="300" placeholder="Description (optional)">' + esc(q.desc) + "</textarea>" +
        '<textarea id="eqsubs" rows="3" placeholder="Subtasks, one per line">' +
          esc(q.subs.map(function (s) { return s.t; }).join("\n")) +
        "</textarea>" +
        '<select id="eqd">' + diffOptions(q.d) + "</select>" +
        (repOf(q) === "once"
          ? '<input type="hidden" id="eqrep" value="once">'
          : '<select id="eqrep">' + repOptions(repOf(q)) + "</select>") +
        dayChecks("eqdays", q.days && q.days.length ? q.days : [todayDow()]) +
        '<div class="attrs">' + attrChecks(attrList(q)) + "</div>" +
        '<label class="chip" id="eqduew">Deadline <input type="date" id="eqdue" value="' + esc(q.due) + '"></label>' +
        tagField(q.tags, "eqg") +
        '<div class="row">' +
          '<button class="btn">Save changes</button>' +
          '<button type="button" class="btn red" id="eqc">Cancel</button>' +
        "</div>" +
      "</form>",
      true
    );

    var form = $("eqf");
    wireTags(form);
    wireRep("eqrep", "eqdays", "eqduew");

    $("eqc").onclick = function () {
      d.close();
    };

    form.onsubmit = function (e) {
      e.preventDefault();

      var chosen = chosenAttrs(form);
      if (!chosen.length) {
        toast("[ERROR] Choose at least one attribute");
        return;
      }

      var title = $("eqt").value.trim();
      if (!title) {
        toast("[ERROR] Quest needs a name");
        return;
      }

      var repKind = $("eqrep").value;
      var repDays = repKind === "weekly" ? chosenDays($("eqdays")) : [];
      if (repKind === "weekly" && !repDays.length) {
        toast("[ERROR] Pick at least one day of the week");
        return;
      }

      q.t = title;
      q.desc = $("eqdesc").value.trim();
      q.d = $("eqd").value;
      q.a = chosen;
      q.tags = parseTags($("eqg").value);
      q.rep = repKind;
      if (repKind === "weekly") q.days = repDays;
      else delete q.days;
      q.due = repKind === "once" ? $("eqdue").value : "";
      if (q.pen && (!q.due || q.due >= today())) refundOverdue(q);
      q.subs = parseSteps($("eqsubs").value, q.subs);

      save();
      d.close();
      toast("[SYSTEM] Quest updated");
      render();
    };
  }

  function editDaily(id) {
    var t = findDaily(id);
    if (!t) return;

    var d = openDialog(
      '<form id="dyef" class="stack">' +
        '<div class="lbl">Edit daily</div>' +
        '<select id="dyec">' + catOptions(t.c) + "</select>" +
        '<input id="dyet" required maxlength="80" value="' + esc(t.t) + '">' +
        '<input id="dyeo" maxlength="120" placeholder="Objective" value="' + esc(t.o) + '">' +
        '<label class="chip">Completion <select id="dyem">' + modeOptions(t.mode) + "</select></label>" +
        '<label class="chip">Schedule <select id="dyer">' + schedOptions(t.rep) + "</select></label>" +
        dayChecks("dyed", t.days || []) +
        '<label class="chip" id="dyegw">Daily time target (min, 0 = none) <input type="number" id="dyeg" min="0" max="600" step="5" value="' + (t.goal || 0) + '" style="width: 90px"></label>' +
        '<div class="row">' +
          '<button class="btn">Save changes</button>' +
          '<button type="button" class="btn red" id="dyecx">Cancel</button>' +
        "</div>" +
      "</form>",
      false
    );

    var syncEg = function () {
      var wealth = $("dyec").value === "wlt";
      if (wealth) $("dyem").value = "check";
      $("dyem").disabled = wealth;

      var timer = $("dyem").value === "timer";
      $("dyeg").disabled = !timer;
      $("dyegw").style.display = timer ? "" : "none";
    };
    $("dyec").onchange = syncEg;
    $("dyem").onchange = syncEg;
    syncEg();
    wireRep("dyer", "dyed", null);

    $("dyecx").onclick = function () {
      d.close();
    };

    $("dyef").onsubmit = function (e) {
      e.preventDefault();

      var title = $("dyet").value.trim();
      if (!title) {
        toast("[ERROR] Daily needs a name");
        return;
      }

      var weekly = $("dyer").value === "weekly";
      var picked = weekly ? chosenDays($("dyed")) : [];
      if (weekly && !picked.length) {
        toast("[ERROR] Pick at least one day");
        return;
      }

      t.c = $("dyec").value;
      t.t = title;

      if (weekly && picked.length < 7) {
        t.rep = "weekly";
        t.days = picked;
      } else {
        t.rep = "daily";
        delete t.days;
      }
      t.o = $("dyeo").value.trim();

      var timerMode = t.c !== "wlt" && $("dyem").value === "timer";
      t.mode = timerMode ? "timer" : "check";

      var eg = timerMode ? Math.max(0, Math.min(600, parseInt($("dyeg").value, 10) || 0)) : 0;
      if (eg) t.goal = eg;
      else delete t.goal;

      save();
      d.close();
      toast("[SYSTEM] Daily updated");
      if (!checkGoal(t.c)) render();
    };
  }

  function subList(q) {
    if (!q.subs.length) return "";

    var n = q.subs.filter(function (s) {
      return s.done;
    }).length;

    var rows = q.subs
      .map(function (s, i) {
        return (
          '<label class="' + (s.done ? "on" : "") + '">' +
            '<input type="checkbox" data-sub="' + q.id + ":" + i + '"' +
            (s.done ? " checked" : "") + ((q.done || !availableToday(q)) ? " disabled" : "") + "> " +
            esc(s.t) +
          "</label>"
        );
      })
      .join("");

    return (
      '<span class="subs">' +
        '<small class="mono">' + n + " / " + q.subs.length + " subtasks</small>" +
        rows +
      "</span>"
    );
  }

  function moveButtons(prefix, id, pos) {
    return (
      '<button class="btn sm" data-' + prefix + "up=\"" + id + '"' + (pos.up ? "" : " disabled") + ' aria-label="Move up">▲</button>' +
      '<button class="btn sm" data-' + prefix + "down=\"" + id + '"' + (pos.down ? "" : " disabled") + ' aria-label="Move down">▼</button>'
    );
  }

  function qRow(q, pos) {
    var names = attrList(q).map(attrName).join(", ");

    var tags = q.tags
      .map(function (t) {
        return '<button class="tag" data-filter="' + esc(t) + '">#' + esc(t) + "</button>";
      })
      .join("");

    return (
      '<div class="q' + (q.done ? " done" : "") + (q.id === flashId ? " flash" : "") + '">' +
        '<div class="qt">' + esc(q.t) +
          "<small>" + names + "</small>" + repBadge(q) + dueBadge(q) +
          (q.desc ? '<span class="desc">' + esc(q.desc) + "</span>" : "") +
          (tags ? '<span class="tags">' + tags + "</span>" : "") +
          subList(q) +
        "</div>" +
        '<span class="pill mono">+' + diffXp(q.d) + " EXP</span>" +
        (q.done
          ? '<span class="pill" style="color: var(--ok)">Cleared</span>' +
            '<button class="btn sm" data-undo="' + q.id + '">Restore</button>'
          : availableToday(q)
            ? '<button class="btn sm" data-done="' + q.id + '">Complete</button>'
            : '<button class="btn sm" disabled>Not today</button>') +
        (pos ? moveButtons("q", q.id, pos) : "") +
        '<button class="btn sm" data-qedit="' + q.id + '">Edit</button>' +
        '<button class="btn sm red" data-del="' + q.id + '" aria-label="Delete">✕</button>' +
      "</div>"
    );
  }

  function trainable(c) {
    return isAttr(c) && c !== "wlt";
  }

  function dailyFor(c) {
    return S.dailies.find(function (d) {
      return d.c === c;
    });
  }

  function trainedSecs(c) {
    var day = today();
    return S.train.log.reduce(function (n, t) {
      return t.c === c && t.date === day ? n + t.secs : n;
    }, 0);
  }

  function trainedXp(c) {
    var day = today();
    return S.train.log.reduce(function (n, t) {
      return t.c === c && t.date === day ? n + t.xp : n;
    }, 0);
  }

  function trainRoom(c) {
    return Math.max(0, trainCap() - trainedXp(c));
  }

  function clock(ms, up) {
    var s = Math.max(0, up ? Math.floor(ms / 1000) : Math.ceil(ms / 1000));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    return (h ? h + ":" + pad2(m) : pad2(m)) + ":" + pad2(s % 60);
  }

  function minText(secs) {
    return Math.floor(secs / 60) + " min";
  }

  function timerElapsed(t, now) {
    return t.acc + (t.startedAt ? now - t.startedAt : 0);
  }

  function timerCapMs(t) {
    return (t.target || TRAIN_MAX) * 60000;
  }

  function recordSession(c, secs, manual) {
    if (clockBlocked()) return false;
    secs = Math.min(Math.floor(secs), TRAIN_MAX * 60);

    if (secs < TRAIN_MIN * 60) {
      toast("[ERROR] Sessions under " + TRAIN_MIN + " minutes don’t count");
      return false;
    }

    var raw = Math.floor(secs / 60) * scaled(TRAIN_RATE);
    var xp = Math.min(raw, trainRoom(c));
    var bonus = xp ? boostXp(xp, [c]) : 0;
    var day = today();
    var ups = 0;
    var attrUps = 0;

    S.train.log.push({ id: S.train.next++, c: c, secs: secs, xp: xp, bonus: bonus, date: day, at: Date.now(), manual: !!manual });
    S.train.total += secs;
    S.train.log = S.train.log.slice(-300);
    logAct(day, 1);
    bumpStreak();

    if (xp) {
      ups = gain(xp + bonus);
      attrUps = gainAttr(c, xp + bonus);
    }

    toast("[TRAINING] " + attrName(c) + " · " + minText(secs) + " · +" + (xp + bonus) + " EXP" + (xp < raw ? " (daily cap reached)" : ""));
    sfx(ups ? "level" : attrUps ? "attr" : "done");
    return true;
  }

  function checkGoal(c) {
    var d = dailyFor(c);
    if (!d || !d.goal || d.done || trainedSecs(c) < d.goal * 60) return false;

    d.auto = true;
    completeDaily(d.id);
    return true;
  }

  function afterTraining(c) {
    if (!checkGoal(c)) {
      save();
      render();
    }
  }

  function undoSession(id) {
    var i = S.train.log.findIndex(function (t) {
      return t.id === id;
    });
    if (i < 0) return;

    var t = S.train.log[i];
    S.train.log.splice(i, 1);
    logAct(t.date, -1);

    S.train.total = Math.max(0, S.train.total - t.secs);

    var paidXp = t.xp + (t.bonus || 0);
    if (paidXp) {
      lose(paidXp);
      loseAttr(t.c, paidXp);
    }

    var d = dailyFor(t.c);
    if (d && d.done && d.auto && d.goal && trainedSecs(t.c) < d.goal * 60) undoDaily(d.id);

    toast("[SYSTEM] Session removed · -" + paidXp + " EXP");
    sfx("undo");
    save();
    render();
  }

  function startTimer(c, target) {
    if (S.train.timer || !trainable(c)) return;

    S.train.timer = { c: c, startedAt: Date.now(), acc: 0, target: target || 0 };
    askNotify();
    sfx("tick");
    save();
    toast("[TRAINING] Timer started · " + attrName(c) + (target ? " · " + target + " min" : ""));
    render();
  }

  function pauseTimer() {
    var t = S.train.timer;
    if (!t || !t.startedAt) return;

    t.acc = timerElapsed(t, Date.now());
    t.startedAt = null;
    sfx("tick");
    save();
    render();
  }

  function resumeTimer() {
    var t = S.train.timer;
    if (!t || t.startedAt) return;

    t.startedAt = Date.now();
    sfx("tick");
    save();
    render();
  }

  function finishTimer() {
    var t = S.train.timer;
    if (!t) return;

    var ms = Math.min(timerElapsed(t, Date.now()), timerCapMs(t));
    S.train.timer = null;

    if (recordSession(t.c, ms / 1000, false)) {
      afterTraining(t.c);
    } else {
      save();
      render();
    }
  }

  function dropTimer() {
    S.train.timer = null;
    sfx("undo");
    save();
    render();
  }

  function stopTimer() {
    var t = S.train.timer;
    if (!t) return;

    var el = Math.min(timerElapsed(t, Date.now()), timerCapMs(t));
    if (el >= TRAIN_MIN * 60000) {
      finishTimer();
      return;
    }

    var d = openDialog(
      '<p class="mono">[ NOTICE ] Sessions under ' + TRAIN_MIN + " minutes don’t count. Stopping now discards this one.</p>" +
      '<div class="row">' +
        '<button class="btn red" id="tsy">Discard session</button>' +
        '<button class="btn" id="tsn">Keep going</button>' +
      "</div>",
      false
    );

    $("tsn").onclick = function () {
      d.close();
    };

    $("tsy").onclick = function () {
      d.close();
      dropTimer();
    };
  }

  function discardTimer() {
    if (!S.train.timer) return;

    var d = openDialog(
      '<p class="mono">[ WARNING ] Discard this session? Nothing will be recorded.</p>' +
      '<div class="row">' +
        '<button class="btn red" id="tdy">Discard</button>' +
        '<button class="btn" id="tdn">Keep going</button>' +
      "</div>",
      false
    );

    $("tdn").onclick = function () {
      d.close();
    };

    $("tdy").onclick = function () {
      d.close();
      dropTimer();
    };
  }

  function openTimer(c) {
    if (S.train.timer || !trainable(c)) return;

    var d = dailyFor(c);
    var leftMin = d && d.goal ? Math.ceil(Math.max(0, d.goal * 60 - trainedSecs(c)) / 60) : 0;
    var room = trainRoom(c);

    var chips = TRAIN_PRESETS.map(function (m) {
      return '<button type="button" class="tag" data-preset="' + m + '">' + m + " min</button>";
    });

    if (leftMin >= TRAIN_MIN) {
      var fin = Math.min(TRAIN_MAX, leftMin);
      chips.unshift('<button type="button" class="tag" data-preset="' + fin + '">Finish target (' + fin + " min)</button>");
    }

    var dlg = openDialog(
      '<form id="tf" class="stack">' +
        '<div class="lbl">Start timer · ' + attrName(c) + "</div>" +
        '<select id="tmode">' +
          '<option value="down">Countdown: I set the minutes</option>' +
          '<option value="up">Open-ended: count up</option>' +
        "</select>" +
        '<div id="tdown" class="stack">' +
          '<div class="tagbar" style="margin: 0">' + chips.join("") + "</div>" +
          '<label class="chip">Minutes <input type="number" id="tmin" min="' + TRAIN_MIN + '" max="' + TRAIN_MAX + '" step="1" value="' + S.train.last + '" style="width: 90px"></label>' +
        "</div>" +
        '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 0">' +
          "Each full minute gives " + scaled(TRAIN_RATE) + " EXP to " + attrName(c) + " and your main level. " +
          (room
            ? room + " EXP left today for this attribute."
            : "Daily cap reached: more time still counts toward your target, but gives no EXP.") +
          " Sessions run " + TRAIN_MIN + " to " + TRAIN_MAX + " minutes." +
        "</p>" +
        '<div class="row">' +
          '<button class="btn">Start</button>' +
          '<button type="button" class="btn red" id="tcx">Cancel</button>' +
        "</div>" +
      "</form>",
      true
    );

    var mode = $("tmode");

    mode.onchange = function () {
      $("tdown").style.display = mode.value === "down" ? "" : "none";
    };

    dlg.querySelectorAll("[data-preset]").forEach(function (b) {
      b.onclick = function () {
        $("tmin").value = b.dataset.preset;
      };
    });

    $("tcx").onclick = function () {
      dlg.close();
    };

    $("tf").onsubmit = function (e) {
      e.preventDefault();

      var target = 0;

      if (mode.value === "down") {
        target = parseInt($("tmin").value, 10);

        if (!(target >= TRAIN_MIN && target <= TRAIN_MAX)) {
          toast("[ERROR] Minutes must be " + TRAIN_MIN + " to " + TRAIN_MAX);
          return;
        }

        S.train.last = target;
      }

      dlg.close();
      startTimer(c, target);
    };
  }

  function openLog(c) {
    if (!trainable(c)) return;

    var dlg = openDialog(
      '<form id="lf" class="stack">' +
        '<div class="lbl">Log time · ' + attrName(c) + "</div>" +
        '<input type="number" id="lmin" required min="' + TRAIN_MIN + '" max="' + TRAIN_MAX + '" step="1" placeholder="Minutes you trained today">' +
        '<p class="mono" style="color: var(--warn); font-size: 13px; margin: 0">' +
          "Use this if you trained without the timer. It counts exactly the same, so be honest, Player. " +
          TRAIN_MIN + " to " + TRAIN_MAX + " minutes per entry." +
        "</p>" +
        '<div class="row">' +
          '<button class="btn">Log time</button>' +
          '<button type="button" class="btn red" id="lcx">Cancel</button>' +
        "</div>" +
      "</form>",
      false
    );

    $("lcx").onclick = function () {
      dlg.close();
    };

    $("lf").onsubmit = function (e) {
      e.preventDefault();

      var mins = parseInt($("lmin").value, 10);

      if (!(mins >= TRAIN_MIN && mins <= TRAIN_MAX)) {
        toast("[ERROR] Minutes must be " + TRAIN_MIN + " to " + TRAIN_MAX);
        return;
      }

      dlg.close();
      if (recordSession(c, mins * 60, true)) afterTraining(c);
    };
  }

  function tickTimer() {
    var t = S.train.timer;
    var chip = $("tTimer");

    if (!t) {
      if (chip) chip.style.display = "none";
      document.title = titleAlert || BASE_TITLE;
      return;
    }

    var now = Date.now();
    var el = timerElapsed(t, now);
    var cap = timerCapMs(t);

    if (t.startedAt && el >= cap) {
      toast(t.target ? "[TIMER] Time’s up! Session complete." : "[TIMER] Maximum session length reached.");
      sfx("clear");
      alertTimer(
        t.target ? "Time’s up!" : "Max session reached",
        attrName(t.c) + " · " + Math.floor(cap / 60000) + " min logged. Your EXP is ready."
      );
      finishTimer();
      return;
    }

    var shown = clock(t.target ? cap - el : el, !t.target);
    document.title = (t.startedAt ? "⏱ " : "⏸ ") + shown + " · " + BASE_TITLE;
    var d = dailyFor(t.c);
    var live = trainedSecs(t.c) + Math.floor(el / 1000);
    var ratio = t.target ? el / cap : d && d.goal ? live / (d.goal * 60) : 0;

    if (chip) {
      chip.style.display = "";
      chip.textContent = "⏱ " + shown + " · " + attrName(t.c) + (t.startedAt ? "" : " (paused)");
    }

    var big = $("tmr");
    if (big) big.textContent = shown;

    var sub = $("tmrsub");
    if (sub) {
      sub.textContent =
        (t.target ? t.target + " min countdown" : "Count up") +
        (d && d.goal ? " · Today " + Math.floor(live / 60) + " / " + d.goal + " min" : "");
    }

    var bar = $("tmrbar");
    if (bar) bar.style.width = Math.max(0, Math.min(100, Math.round(ratio * 100))) + "%";
  }

  function initTimerChip() {
    var exp = $("tExp");
    var host = exp && exp.parentNode;
    if (!host || !host.parentNode || $("tTimer")) return;

    var chip = document.createElement("span");
    chip.className = "chip mono live";
    chip.id = "tTimer";
    chip.style.display = "none";
    chip.title = "Training timer. Click to open.";
    chip.onclick = function () {
      location.hash = "#daily";
    };
    host.parentNode.insertBefore(chip, host.nextSibling);
  }

  function timerCard() {
    var t = S.train.timer;
    if (!t) return "";

    var paused = !t.startedAt;

    return (
      '<div class="card timer' + (paused ? " paused" : "") + '">' +
        '<div class="row" style="justify-content: space-between">' +
          '<span class="lbl">Training · ' + attrName(t.c) + (paused ? " · Paused" : "") + "</span>" +
          '<span class="mono" style="color: var(--tx2); font-size: 13px" id="tmrsub"></span>' +
        "</div>" +
        '<div class="tclock mono" id="tmr">--:--</div>' +
        '<div class="bar"><i id="tmrbar" style="width: 0%"></i></div>' +
        '<div class="row" style="margin-top: 12px">' +
          (paused
            ? '<button class="btn" data-tresume="1">Resume</button>'
            : '<button class="btn" data-tpause="1">Pause</button>') +
          '<button class="btn" data-tstop="1">Stop and save</button>' +
          '<button class="btn red" data-tcancel="1">Discard</button>' +
        "</div>" +
      "</div>"
    );
  }

  function trainNote() {
    return (
      '<p class="mono" style="color: var(--cy); font-size: 13px; margin: 8px 0 0">' +
        "[ TRAINING ] Set a daily to Timer mode (any except Wealth) to run a timer: " + scaled(TRAIN_RATE) + " EXP per minute, up to " + trainCap() +
        " EXP per attribute each day. Give it a time target and it completes itself when you reach it. Yes / No dailies are just ticked off." +
      "</p>"
    );
  }

  function sessionRow(t) {
    var when =
      t.date === today()
        ? new Date(t.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
        : t.date;

    return (
      '<div class="q">' +
        '<div class="qt">' + attrName(t.c) +
          "<small>" + minText(t.secs) + " · " + (t.manual ? "Logged" : "Timer") + " · " + when + "</small>" +
        "</div>" +
        '<span class="pill mono">+' + (t.xp + (t.bonus || 0)) + " EXP</span>" +
        '<button class="btn sm red" data-sundo="' + t.id + '" aria-label="Remove session">✕</button>' +
      "</div>"
    );
  }

  function trainingLog() {
    var rows = S.train.log.slice(-8).reverse();

    var caps = ATTRS.filter(function (a) {
      return trainable(a[0]) && trainedXp(a[0]) > 0;
    }).map(function (a) {
      var x = trainedXp(a[0]);
      return a[1] + " " + x + "/" + trainCap() + (x >= trainCap() ? " (cap)" : "");
    });

    return (
      '<div class="card">' +
        '<div class="lbl" style="margin-bottom: 6px">Training log</div>' +
        (caps.length
          ? '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 0 0 8px">Today’s training EXP: ' + caps.join(" · ") + "</p>"
          : "") +
        (rows.length
          ? rows.map(sessionRow).join("")
          : '<div class="empty">No sessions yet. Start a timer on one of your dailies.</div>') +
      "</div>"
    );
  }

  function dyRow(d) {
    var t = S.train.timer;
    var timing = !!t && t.c === d.c;
    var off = !d.done && !availableToday(d);
    var can = trainable(d.c) && d.mode === "timer" && !off;
    var secs = trainedSecs(d.c);
    var prog = "";

    if (d.goal) {
      var pct = Math.min(100, Math.round((secs / (d.goal * 60)) * 100));
      prog =
        '<span class="mono desc">' + Math.floor(secs / 60) + " / " + d.goal + " min today" +
          (secs >= d.goal * 60 ? " · target reached" : "") + "</span>" +
        '<span class="gbar"><i style="width: ' + pct + '%"></i></span>';
    } else if (can && secs) {
      prog = '<span class="mono desc">Trained ' + Math.floor(secs / 60) + " min today</span>";
    }

    var status = d.done
      ? '<span class="pill" style="color: var(--ok)">Done</span>' +
        '<button class="btn sm" data-dyundo="' + d.id + '">Undo</button>'
      : off
        ? '<span class="pill">Off today · next ' + nextDayText(d) + "</span>"
      : d.goal
        ? '<span class="pill">Time target</span>'
        : '<button class="btn sm" data-dydone="' + d.id + '">Complete</button>';

    var train = "";
    if (timing) {
      train = '<span class="pill mono" style="color: var(--cy)">Timing…</span>';
    } else if (can) {
      train = '<button class="btn sm" data-tstart="' + d.c + '"' + (t ? ' disabled title="Another timer is running"' : "") + ">Start timer</button>";
    }
    if (can) train += '<button class="btn sm" data-tlog="' + d.c + '">Log time</button>';

    return (
      '<div class="q' + (d.done ? " done" : "") + (off ? " off" : "") + (flashId === "d" + d.id ? " flash" : "") + '">' +
        '<div class="qt">' + esc(d.t) +
          "<small>" + attrName(d.c) + " · " + (d.mode === "timer" ? "Timer" : "Yes / No") + (d.rep === "weekly" ? " · " + daysLabel(d.days) : "") + "</small>" +
          (d.o ? '<span class="desc">' + esc(d.o) + "</span>" : "") +
          prog +
        "</div>" +
        '<span class="pill mono">+' + dailyXp() + " EXP</span>" +
        status +
        train +
        '<button class="btn sm" data-dyedit="' + d.id + '">Edit</button>' +
        '<button class="btn sm red" data-dydel="' + d.id + '" aria-label="Delete">✕</button>' +
      "</div>"
    );
  }

  function stepProgress(g, s) {
    if (s.k === "dailies") return "";

    var b0 = g.base || { b: 0, cd: 0, wk: 0, p: 0 };
    var v =
      s.k === "q" ? S.doneQ - g.baseQ :
      s.k === "wk" ? S.wdays - b0.wk :
      s.k === "cd" ? S.doneCd - b0.cd :
      s.k === "boss" ? bossWins() - b0.b :
      s.k === "perfect" ? perfectDays() - b0.p :
      S.streak;

    v = s.done ? s.n : Math.max(0, Math.min(s.n, v));
    return " (" + v + "/" + s.n + ")";
  }

  function dgCard(g) {
    var total = g.steps.length;
    var count = g.steps.filter(function (s) {
      return s.done;
    }).length;
    var pct = Math.round((count / total) * 100);
    var ready = count === total;

    var steps = g.steps
      .map(function (s) {
        return (
          '<label class="' + (s.done ? "on" : "") + '">' +
            '<input type="checkbox" disabled' + (s.done ? " checked" : "") + "> " +
            esc(s.t) + stepProgress(g, s) +
          "</label>"
        );
      })
      .join("");

    return (
      '<div class="card dg trial' + (g.done ? " cleared" : "") + '">' +
        '<div class="dg-head">' +
          '<span class="rk rk-' + g.r + '">' + g.r + "</span>" +
          '<div class="dg-title">' + esc(g.t) +
            "<small>Rank-up trial · " + count + " / " + total + " requirements</small>" +
            (g.desc ? '<span class="desc">' + esc(g.desc) + "</span>" : "") +
          "</div>" +
          '<span class="pill mono">+' + dgXp(g) + " EXP</span>" +
          (g.done
            ? '<span class="pill" style="color: var(--ok)">Cleared</span>' +
              '<button class="btn sm" data-dundo="' + g.id + '">Restore</button>'
            : '<button class="btn sm" data-dclear="' + g.id + '"' + (ready ? "" : " disabled") + ">Rank up</button>") +
        "</div>" +
        '<div class="bar"><i style="width: ' + pct + '%"></i></div>' +
        '<div class="dg-steps">' + steps + "</div>" +
      "</div>"
    );
  }

  function tagBar() {
    var all = allTags();
    if (!all.length) return "";

    return (
      '<div class="tagbar">' +
        '<button class="tag' + (tagFilter ? "" : " on") + '" data-filter="">All (' + tabQuests().length + ")</button>" +
        all
          .map(function (t) {
            var n = tabQuests().filter(function (q) {
              return q.tags.indexOf(t) >= 0;
            }).length;
            return (
              '<button class="tag' + (tagFilter === t ? " on" : "") + '" data-filter="' + esc(t) + '">#' +
              esc(t) + " (" + n + ")</button>"
            );
          })
          .join("") +
      "</div>"
    );
  }

  function radar() {
    var cx = 190;
    var cy = 160;
    var R = 110;

    var vals = ATTRS.map(function (a) {
      return S.attrs[a[0]] + S.aexp[a[0]] / attrNeed(S.attrs[a[0]]);
    });

    var max = Math.max(5, Math.ceil(Math.max.apply(null, vals) / 5) * 5);

    function pt(i, f) {
      var ang = -Math.PI / 2 + (i * 2 * Math.PI) / ATTRS.length;
      return [
        Math.round((cx + Math.cos(ang) * R * f) * 10) / 10,
        Math.round((cy + Math.sin(ang) * R * f) * 10) / 10
      ];
    }

    var rings = [0.25, 0.5, 0.75, 1]
      .map(function (f) {
        var points = ATTRS.map(function (a, i) {
          return pt(i, f).join(",");
        }).join(" ");
        return '<polygon points="' + points + '" style="fill: none; stroke: var(--bd)"/>';
      })
      .join("");

    var axes = ATTRS.map(function (a, i) {
      var p = pt(i, 1);
      return '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0] + '" y2="' + p[1] + '" style="stroke: var(--bd)"/>';
    }).join("");

    var shape = ATTRS.map(function (a, i) {
      return pt(i, vals[i] / max).join(",");
    }).join(" ");

    var dots = ATTRS.map(function (a, i) {
      var p = pt(i, vals[i] / max);
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" style="fill: var(--cy)"/>';
    }).join("");

    var labels = ATTRS.map(function (a, i) {
      var p = pt(i, 1.2);
      var anchor = p[0] < cx - 5 ? "end" : p[0] > cx + 5 ? "start" : "middle";
      return (
        '<text x="' + p[0] + '" y="' + p[1] + '" text-anchor="' + anchor + '" style="fill: var(--tx2); font-size: 12px">' + a[1] + "</text>" +
        '<text x="' + p[0] + '" y="' + (p[1] + 15) + '" text-anchor="' + anchor + '" style="fill: var(--eb); font-size: 13px; font-weight: 700">Lv ' + S.attrs[a[0]] + "</text>"
      );
    }).join("");

    return (
      '<div class="card">' +
        '<div class="lbl" style="margin-bottom: 6px">Attribute radar</div>' +
        '<svg class="radar" viewBox="0 0 380 330" role="img" aria-label="Radar chart of attribute levels">' +
          rings + axes +
          '<polygon points="' + shape + '" style="fill: rgba(56, 189, 248, 0.22); stroke: var(--cy); stroke-width: 2"/>' +
          dots + labels +
        "</svg>" +
        '<p class="mono" style="color: var(--mu); font-size: 12px; text-align: center; margin-bottom: 0">Scale: 0 to ' + max + "</p>" +
      "</div>"
    );
  }

  function doneFold(key, label, count, body) {
    if (!count) return "";

    return (
      '<details class="fold" data-fold="' + key + '"' + (foldOpen[key] ? " open" : "") + ">" +
        "<summary>" + label + " (" + count + ")</summary>" +
        body +
      "</details>"
    );
  }

  function fmt(c) {
    var abs = Math.abs(c) / 100;
    return (c < 0 ? "-" : "") + S.money.cur + abs.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function monthLabel(ym) {
    var p = ym.split("-");
    return new Date(+p[0], +p[1] - 1, 1).toLocaleString("en-US", { month: "long", year: "numeric" });
  }

  function shiftMonth(ym, delta) {
    var p = ym.split("-");
    var d = new Date(+p[0], +p[1] - 1 + delta, 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }

  function sumTx(list, type) {
    return list.reduce(function (total, t) {
      return t.type === type ? total + t.c : total;
    }, 0);
  }

  function moneyCats(type) {
    var out = (type === "in" ? MONEY_IN : MONEY_OUT).slice();

    S.money.tx.forEach(function (t) {
      if (t.type !== type) return;

      var low = t.cat.toLowerCase();
      var known = out.some(function (c) {
        return c.toLowerCase() === low;
      });

      if (!known) out.push(t.cat);
    });

    return out;
  }

  function catLists(prefix) {
    return ["out", "in"]
      .map(function (k) {
        return (
          '<datalist id="' + prefix + k + '">' +
            moneyCats(k).map(function (c) {
              return '<option value="' + esc(c) + '"></option>';
            }).join("") +
          "</datalist>"
        );
      })
      .join("");
  }

  function walletName(k) {
    return k === "dig" ? "Digital" : "Physical";
  }

  function otherWallet(k) {
    return k === "dig" ? "phys" : "dig";
  }

  function walletFlow(w) {
    return S.money.tx.reduce(function (total, t) {
      if (t.type === "in") return t.w === w ? total + t.c : total;
      if (t.type === "out") return t.w === w ? total - t.c : total;
      return t.w === w ? total - t.c : total + t.c;
    }, 0);
  }

  function walletBalance(w) {
    return S.money.open[w] + walletFlow(w);
  }

  function typeOptions(sel) {
    return [["out", "Expense"], ["in", "Income"], ["move", "Transfer"]]
      .map(function (o) {
        return '<option value="' + o[0] + '"' + (o[0] === sel ? " selected" : "") + ">" + o[1] + "</option>";
      })
      .join("");
  }

  function walletOptions(sel) {
    return WALLETS.map(function (w) {
      return '<option value="' + w[0] + '"' + (w[0] === sel ? " selected" : "") + ">" + w[1] + "</option>";
    }).join("");
  }

  function typeName(type) {
    return type === "in" ? "Income" : type === "move" ? "Transfer" : "Expense";
  }

  function wireMoneyType(typeId, catId, prefix, lblId) {
    var sel = $(typeId);
    var cat = $(catId);
    if (!sel || !cat) return;

    function sync() {
      var move = sel.value === "move";
      var lbl = $(lblId);

      cat.style.display = move ? "none" : "";
      if (!move) cat.setAttribute("list", prefix + (sel.value === "in" ? "in" : "out"));
      if (lbl) lbl.textContent = move ? "From" : "Wallet";
    }

    sel.onchange = sync;
    sync();
  }

  function readMoney(p) {
    var amt = parseFloat($(p + "a").value);
    var c = Math.round(amt * 100);
    var date = $(p + "d").value;
    var type = $(p + "t").value;

    if (!(c > 0) || c > 1e11) {
      toast("[ERROR] Enter an amount greater than 0");
      return null;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      toast("[ERROR] Pick a date");
      return null;
    }

    if (type !== "in" && type !== "move") type = "out";

    return {
      type: type,
      w: $(p + "w").value === "dig" ? "dig" : "phys",
      c: c,
      cat: type === "move" ? "Transfer" : $(p + "c").value.trim().slice(0, 20) || "Other",
      note: $(p + "n").value.trim().slice(0, 80),
      date: date
    };
  }

  function findTx(id) {
    return S.money.tx.find(function (t) {
      return t.id === id;
    });
  }

  function txAmt(t) {
    return (t.type === "in" ? "+" : t.type === "out" ? "-" : "⇄ ") + fmt(t.c);
  }

  function txRow(t) {
    var color = t.type === "in" ? "--ok" : t.type === "out" ? "--bad" : "--eb";

    var small =
      t.type === "move"
        ? walletName(t.w) + " → " + walletName(otherWallet(t.w))
        : (t.note ? esc(t.cat) + " · " : "") + walletName(t.w);

    return (
      '<div class="q">' +
        '<div class="qt">' + esc(t.note || (t.type === "move" ? "Transfer" : t.cat)) +
          "<small>" + small + " · " + t.date + "</small>" +
        "</div>" +
        '<span class="pill mono" style="color: var(' + color + ')">' + txAmt(t) + "</span>" +
        '<button class="btn sm" data-medit="' + t.id + '">Edit</button>' +
        '<button class="btn sm red" data-mdel="' + t.id + '" aria-label="Delete">✕</button>' +
      "</div>"
    );
  }

  function editMoney(id) {
    var t = findTx(id);
    if (!t) return;

    var d = openDialog(
      '<form id="mef" class="stack">' +
        '<div class="lbl">Edit transaction</div>' +
        '<select id="met">' + typeOptions(t.type) + "</select>" +
        '<label class="chip"><span id="mewl">Wallet</span> <select id="mew">' + walletOptions(t.w) + "</select></label>" +
        '<input type="number" id="mea" min="0.01" step="0.01" required value="' + (t.c / 100).toFixed(2) + '">' +
        '<input id="mec" list="mle_' + (t.type === "in" ? "in" : "out") + '" maxlength="20" placeholder="Category" value="' + esc(t.type === "move" ? "" : t.cat) + '">' +
        '<input id="men" maxlength="80" placeholder="Note (optional)" value="' + esc(t.note) + '">' +
        '<input type="date" id="med" value="' + t.date + '">' +
        '<div class="row">' +
          '<button class="btn">Save changes</button>' +
          '<button type="button" class="btn red" id="mecx">Cancel</button>' +
        "</div>" +
        catLists("mle_") +
      "</form>",
      true
    );

    wireMoneyType("met", "mec", "mle_", "mewl");

    $("mecx").onclick = function () {
      d.close();
    };

    $("mef").onsubmit = function (e) {
      e.preventDefault();

      var v = readMoney("me");
      if (!v) return;

      t.type = v.type;
      t.w = v.w;
      t.c = v.c;
      t.cat = v.cat;
      t.note = v.note;
      t.date = v.date;

      save();
      d.close();
      toast("[SYSTEM] Transaction updated");
      render();
    };
  }

  function confirmDeleteMoney(id) {
    var t = findTx(id);
    if (!t) return;

    var d = openDialog(
      '<p class="mono">[ WARNING ] Delete ' + esc(t.note || t.cat) + " (" + txAmt(t) + ")?</p>" +
      '<div class="row">' +
        '<button class="btn red" id="mdy">Delete</button>' +
        '<button class="btn" id="mdn">Cancel</button>' +
      "</div>",
      false
    );

    $("mdn").onclick = function () {
      d.close();
    };

    $("mdy").onclick = function () {
      S.money.tx = S.money.tx.filter(function (x) {
        return x.id !== id;
      });
      save();
      d.close();
      toast("[SYSTEM] Transaction deleted");
      render();
    };
  }

  function fmtStamp(ts) {
    return new Date(ts).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
  }

  function fmtDay(ts) {
    return new Date(ts).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function bossSigil(cat) {
    var tag = cat === "all" ? "ALL" : cat.toUpperCase();

    return (
      '<svg class="sigil" viewBox="0 0 120 120" role="img" aria-label="' + esc(bossLabel(cat)) + ' boss emblem" style="color: ' + BOSS_COLORS[cat] + '">' +
        '<polygon points="60,6 108,33 108,87 60,114 12,87 12,33" fill="none" stroke="currentColor" stroke-width="2.5"/>' +
        '<polygon points="60,22 94,41 94,79 60,98 26,79 26,41" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.5"/>' +
        '<path d="M38 52 L52 58 L38 62 Z" fill="currentColor"/>' +
        '<path d="M82 52 L68 58 L82 62 Z" fill="currentColor"/>' +
        '<path d="M46 80 L60 86 L74 80" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>' +
        '<text x="60" y="40" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="2" fill="currentColor">' + tag + "</text>" +
      "</svg>"
    );
  }

  function bossCard(b) {
    var hot = b.state === "defeat";
    var lvl = bossLevelOf(b.cat);
    var frac = lvl + bossExpOf(b.cat) / bossNeedOf(b.cat);
    var pct = Math.max(0, Math.min(100, Math.round(((frac - b.start) / Math.max(1, b.req - b.start)) * 100)));
    var label = bossLabel(b.cat);

    function cell(name, value) {
      return '<div><span class="lbl">' + name + "</span><b>" + value + "</b></div>";
    }

    var reward = hot
      ? "Forfeited"
      : "+" + b.reward + " EXP" + (b.cat === "all" ? " (Overall)" : " (" + label + " + Overall)");

    var penalty = "-" + b.pen + " EXP daily" + (b.cat === "all" ? " (Overall)" : " (" + label + " + Overall)");

    return (
      '<div class="card boss' + (hot ? " hot" : "") + '">' +
        bossSigil(b.cat) +
        "<div>" +
          '<div class="lbl boss-tag">' + (hot ? "Mission failed · penalty active" : "Boss incoming") + "</div>" +
          '<div class="boss-name">' + esc(b.name) + "</div>" +
          '<div class="mono" style="color: var(--tx2); font-size: 13px; margin-top: 2px">Category: ' + esc(label.toUpperCase()) + " BOSS</div>" +
          '<div class="bgrid">' +
            cell("Required level", b.req) +
            cell("Current level", lvl) +
            cell("Deadline", fmtStamp(b.due)) +
            cell(hot ? "Next penalty in" : "Time remaining", '<span class="mono" id="bcd">' + fmtDur((hot ? b.due + b.pens * DAY_MS : b.due) - Date.now()) + "</span>") +
            cell("Victory reward", reward) +
            cell("Defeat penalty", penalty) +
          "</div>" +
          '<div class="bar"><i style="width: ' + pct + '%"></i></div>' +
          '<div class="mono" style="color: var(--tx2); font-size: 13px">' +
            "Level " + lvl + " of " + b.req + " · " + pct + "% of the way from Level " + b.start +
          "</div>" +
          '<p class="mono" style="margin: 10px 0 0; color: ' + (hot ? "var(--bad)" : "var(--cy)") + '">Mission objective: ' +
            (hot
              ? "Reach " + esc(label) + " Level " + b.req + " to end the penalty."
              : "Reach " + esc(label) + " Level " + b.req + " before the deadline.") +
          "</p>" +
          (hot
            ? '<p class="mono" style="margin: 6px 0 0; color: var(--tx2); font-size: 13px">Penalties applied: ' + b.pens +
                " · Total lost: -" + b.penTotal + " EXP" + (b.lastPen ? " · Last: " + fmtDay(Date.parse(b.lastPen)) : "") + "</p>"
            : "") +
        "</div>" +
      "</div>"
    );
  }

  function historyRow(h) {
    var win = h.result === "victory";
    var label = bossLabel(h.cat);

    return (
      '<div class="q bh' + (win ? "" : " lose") + '">' +
        '<div class="qt">' + esc(h.name) +
          "<small>" + esc(label.toUpperCase()) + " BOSS · Required level " + h.req + "</small>" +
          "<small>Summoned " + fmtDay(h.at) + " · Deadline " + fmtDay(h.due) + " · Completed " + fmtDay(h.done) + "</small>" +
        "</div>" +
        (win
          ? '<span class="pill mono" style="color: var(--ok)">VICTORY · +' + h.reward + " EXP</span>"
          : '<span class="pill mono" style="color: var(--warn)">CLEARED AFTER DEFEAT · -' + h.penTotal + " EXP</span>") +
      "</div>"
    );
  }

  function openSummon() {
    if (S.boss.cur) return;

    var picked = null;

    var tiles = BOSS_CATS.map(function (c) {
      return (
        '<label class="pick" style="--bc: ' + BOSS_COLORS[c] + '">' +
          '<input type="radio" name="bcat" data-bpick="' + c + '">' +
          "<b>" + esc(bossLabel(c).toUpperCase()) + "</b>" +
          "<small>Level " + bossLevelOf(c) + "</small>" +
        "</label>"
      );
    }).join("");

    var d = openDialog(
      '<div class="stack">' +
        '<div class="lbl">Summon a boss</div>' +
        '<div class="picks">' + tiles + "</div>" +
        '<p class="mono" id="bpv" style="color: var(--tx2); font-size: 13px; margin: 0">Choose a category. The System sets the boss level, deadline, reward and penalty.</p>' +
        '<p class="mono" style="color: var(--warn); font-size: 13px; margin: 0">Once summoned, the boss cannot be canceled or modified.</p>' +
        '<div class="row">' +
          '<button class="btn red" id="bgo" disabled>Confirm summon</button>' +
          '<button class="btn" id="bno">Cancel</button>' +
        "</div>" +
      "</div>",
      true
    );

    d.querySelectorAll("[data-bpick]").forEach(function (el) {
      el.onchange = function () {
        picked = el.dataset.bpick;

        var plan = bossPlan(picked);
        var req = plan.req;
        var days = plan.days;
        var reward = bossReward(picked);

        $("bpv").textContent =
          bossLabel(picked) + ": Level " + bossLevelOf(picked) + " → Boss Level " + req +
          " · " + days + " days to prepare · Reward +" + reward + " EXP · Penalty -" + scaled(BOSS_PENALTY) +
          " EXP per day for up to " + BOSS_PEN_DAYS + " days if you fail.";
        $("bgo").disabled = false;
      };
    });

    $("bno").onclick = function () {
      d.close();
    };

    $("bgo").onclick = function () {
      if (!picked || !summonBoss(picked)) return;
      d.close();
      render();
    };
  }

  function bossPct(b) {
    var frac = bossLevelOf(b.cat) + bossExpOf(b.cat) / bossNeedOf(b.cat);
    return Math.max(0, Math.min(100, Math.round(((frac - b.start) / Math.max(1, b.req - b.start)) * 100)));
  }

  function bossAlert() {
    var b = S.boss.cur;
    if (!b) return "";

    var failed = b.state === "defeat";
    var urgent = failed || b.warned || b.due - Date.now() <= DAY_MS;
    var label = bossLabel(b.cat);
    var left = (failed ? b.due + b.pens * DAY_MS : b.due) - Date.now();

    var tag = failed
      ? "[ MISSION FAILED ] Penalty active"
      : urgent
        ? "[ WARNING ] Boss encounter approaching"
        : "[ WARNING ] Boss encounter active";

    var line = failed
      ? "-" + b.pen + " EXP every day until you reach " + label + " Level " + b.req + "."
      : "Reach " + label + " Level " + b.req + " before the deadline, or lose " + b.pen + " EXP per day.";

    return (
      '<div class="card boss-alert' + (urgent ? " urgent" : "") + (failed ? " failed" : "") + '" role="alert">' +
        '<div class="ba-icon" aria-hidden="true">⚠</div>' +
        '<div class="ba-body">' +
          '<div class="lbl ba-tag">' + tag + "</div>" +
          '<div class="ba-name">' + esc(b.name) + ' <small class="mono">' + esc(label.toUpperCase()) + " BOSS</small></div>" +
          '<div class="mono ba-line">' + line + "</div>" +
          '<div class="bar"><i style="width: ' + bossPct(b) + '%"></i></div>' +
          '<div class="ba-foot mono">' +
            "<span>" + esc(label) + " Lv " + bossLevelOf(b.cat) + " / " + b.req + "</span>" +
            "<span>" + (failed ? "Next penalty in " : "Time left ") + '<b id="bcd">' + fmtDur(left) + "</b></span>" +
          "</div>" +
        "</div>" +
        '<button class="btn red" data-goboss="1">View boss</button>' +
      "</div>"
    );
  }

  function heatmap() {
    var weeks = 26;
    var now = new Date();
    var start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((weeks - 1) * 7 + now.getDay()));
    var todayKey = today();
    var cells = "";
    var total = 0;
    var best = 0;
    var bestDay = "";

    for (var i = 0; i < weeks * 7; i++) {
      var day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      var key = keyOf(day);

      if (key > todayKey) {
        cells += '<span class="hm none"></span>';
        continue;
      }

      var n = S.log[key] || 0;
      var lv = n === 0 ? 0 : n <= 2 ? 1 : n <= 4 ? 2 : n <= 6 ? 3 : 4;

      total += n;
      if (n > best) {
        best = n;
        bestDay = key;
      }

      cells += '<span class="hm l' + lv + '" title="' + key + ": " + n + (n === 1 ? " completion" : " completions") + '"></span>';
    }

    return (
      '<div class="card heat-card">' +
        '<div class="row" style="justify-content: space-between">' +
          '<span class="lbl">Activity, last ' + weeks + " weeks</span>" +
          '<span class="mono" style="color: var(--tx2); font-size: 13px">' +
            total + (total === 1 ? " completion" : " completions") +
            (best ? " · best day " + best + " (" + bestDay + ")" : "") +
          "</span>" +
        "</div>" +
        '<div class="heat" role="img" aria-label="Activity heatmap: ' + total + " completions in the last " + weeks + ' weeks">' + cells + "</div>" +
        '<div class="heat-legend mono">Less ' +
          '<span class="hm l0"></span><span class="hm l1"></span><span class="hm l2"></span><span class="hm l3"></span><span class="hm l4"></span>' +
          " More</div>" +
        '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 8px 0 0">' +
          "Counts completed quests, dailies and rank-up dungeons. History starts from the day this feature was added." +
        "</p>" +
      "</div>"
    );
  }

  function editMin() {
    var m = S.created.slice(0, 10);
    var cut = localDay(-DLOG_DAYS);
    if (m < cut) m = cut;
    return m > today() ? today() : m;
  }

  function dayModel(key) {
    var rec = S.dday[key];
    var lg = S.dlog[key];
    var hasRec = !!rec && Object.keys(rec).length > 0;
    var rest = isRest(key) || !!(lg && lg[2]);
    var dues = S.dailies.filter(function (d) {
      return dailyDue(d, key);
    });
    var pending = 0;

    if (!hasRec && lg && lg[0] > 0 && lg[0] < lg[1]) pending = Math.min(lg[0], dues.length);

    var rows = dues.map(function (d) {
      var e = rec && rec[d.c];

      if (!e) {
        if (!hasRec && lg && lg[1] > 0 && lg[0] >= lg[1]) e = { d: 1, x: dailyXp(), p: 0, r: 0 };
        else if (!hasRec && lg && lg[1] > 0 && lg[0] === 0) e = { d: 0, x: 0, p: rest ? 0 : dailyPen(), r: 0 };
        else e = { d: 0, x: 0, p: 0, r: 0 };
      }

      return { d: d, e: e };
    });

    return { rows: rows, pending: pending, rest: rest };
  }

  function materialize(key, model) {
    var rec = S.dday[key] || (S.dday[key] = {});

    model.rows.forEach(function (r) {
      if (!rec[r.d.c]) rec[r.d.c] = r.e;
    });

    return rec;
  }

  function pastDaily(key, cat, on) {
    if (!key || key >= today()) return;

    var model = dayModel(key);
    if (model.pending) return;

    var row = model.rows.find(function (r) {
      return r.d.c === cat;
    });
    if (!row) return;

    var rec = materialize(key, model);
    var e = rec[cat];
    if ((e.d === 1) === on) return;

    if (on) {
      var bonus = boostXp(dailyXp(), [cat]);
      var xp = dailyXp() + bonus;
      var back = e.p || 0;

      if (back) {
        restore(back);
        gainAttr(cat, back, true);
      }

      e.r = back;
      e.p = 0;
      e.d = 1;
      e.x = xp;
      S.doneDy++;
      logAct(key, 1);

      var ups = gain(xp);
      var attrUps = gainAttr(cat, xp);

      toast(
        "[DAILY COMPLETE] " + key + " · +" + xp + " EXP" +
          (back ? " · penalty refunded +" + back : "") + " · " + attrName(cat)
      );
      sfx(ups ? "level" : attrUps ? "attr" : "done");
    } else {
      var lost = e.x || 0;
      var again = e.r || 0;

      if (lost) {
        lose(lost);
        loseAttr(cat, lost);
      }

      if (again) {
        lose(again, true);
        loseAttr(cat, again);
      }

      e.d = 0;
      e.x = 0;
      e.p = again;
      e.r = 0;
      S.doneDy = Math.max(0, S.doneDy - 1);
      logAct(key, -1);

      toast("[SYSTEM] " + key + " daily undone · -" + (lost + again) + " EXP");
      sfx("undo");
    }

    var done = model.rows.filter(function (r) {
      return rec[r.d.c].d;
    }).length;

    S.dlog[key] = [done, model.rows.length, model.rest ? 1 : 0];
    save();
    render();
  }

  function resolveDay(key, cats) {
    var model = dayModel(key);
    var rec = {};

    model.rows.forEach(function (r) {
      rec[r.d.c] =
        cats.indexOf(r.d.c) >= 0
          ? { d: 1, x: dailyXp(), p: 0, r: 0 }
          : { d: 0, x: 0, p: model.rest ? 0 : dailyPen(), r: 0 };
    });

    S.dday[key] = rec;
    save();
    toast("[SYSTEM] Record saved for " + key);
    render();
  }

  function dayEditor() {
    var t = today();
    var min = editMin();

    if (!editDay || editDay > t || editDay < min) {
      var y = yesterday();
      editDay = y >= min ? y : t;
    }

    var key = editDay;
    var label = new Date(key + "T00:00:00").toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });

    var head =
      '<div class="row">' +
        '<button class="btn sm" data-edstep="-1"' + (key <= min ? " disabled" : "") + ' aria-label="Previous day">◀</button>' +
        '<input type="date" id="edd" value="' + key + '" min="' + min + '" max="' + t + '">' +
        '<button class="btn sm" data-edstep="1"' + (key >= t ? " disabled" : "") + ' aria-label="Next day">▶</button>' +
        (key !== t ? '<button class="btn sm" data-edgo="' + t + '">Today</button>' : "") +
      "</div>" +
      '<div class="mono" style="color: var(--tx2); font-size: 13px; margin-top: 8px">' + label + "</div>";

    var body;

    if (key === t) {
      body =
        '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 12px 0 0">' +
          "Today’s dailies are handled on the Daily page. Pick an earlier date to fix one you forgot to tick." +
        "</p>" +
        '<a class="btn" href="#daily" style="display: inline-block; margin-top: 10px; text-decoration: none">Open Daily page</a>';
    } else {
      var model = dayModel(key);

      if (!model.rows.length) {
        body = '<div class="empty">No dailies were due on this day.</div>';
      } else if (model.pending) {
        body =
          '<p class="mono" style="color: var(--warn); font-size: 13px; margin: 12px 0 8px">' +
            "This day was saved before task-level records existed. " + model.pending + " of " + model.rows.length +
            " dailies were counted as done. Tick the " + model.pending + " you actually finished, then save." +
          "</p>" +
          '<div class="wdays" id="edres">' +
            model.rows.map(function (r) {
              return '<label><input type="checkbox" value="' + r.d.c + '"> ' + esc(r.d.t) + "</label>";
            }).join("") +
          "</div>" +
          '<button class="btn" id="edresb" data-need="' + model.pending + '" style="margin-top: 10px">Save record</button>';
      } else {
        var doneN = model.rows.filter(function (r) {
          return r.e.d;
        }).length;

        body =
          '<div class="row" style="justify-content: space-between; margin-top: 12px">' +
            '<span class="lbl">Dailies that day</span>' +
            '<b class="mono" style="color: var(--cy)">' + doneN + " / " + model.rows.length + (model.rest ? " · rest day" : "") + "</b>" +
          "</div>" +
          model.rows.map(function (r) {
            var d = r.d;
            var e = r.e;
            var info = e.d
              ? e.r ? "Penalty of -" + e.r + " EXP was refunded" : "Completed"
              : e.p ? "Missed · -" + e.p + " EXP penalty applied" : model.rest ? "Rest day" : "Not completed";

            return (
              '<div class="q' + (e.d ? " done" : "") + '">' +
                '<div class="qt">' + esc(d.t) +
                  "<small>" + attrName(d.c) + " · " + info + "</small>" +
                "</div>" +
                '<span class="pill mono">+' + dailyXp() + " EXP</span>" +
                (e.d
                  ? '<span class="pill" style="color: var(--ok)">Done</span>' +
                    '<button class="btn sm" data-pundo="' + d.c + '">Undo</button>'
                  : '<button class="btn sm" data-pdone="' + d.c + '">Mark done</button>') +
              "</div>"
            );
          }).join("");
      }
    }

    return (
      '<div class="card" id="dayEd">' +
        '<div class="lbl" style="margin-bottom: 8px">Edit a past day</div>' +
        '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 0 0 12px">' +
          "Forgot to tick a daily? Pick the date and mark it done. You get its EXP, and a missed-day penalty is refunded. Undo reverses both. Your streak is not changed. You can also click a square in the heatmap above." +
        "</p>" +
        head +
        body +
      "</div>"
    );
  }

  var pages = {
    hall: hallHtml,
    skill: skillHtml,
    management: function () {
      var names = { workout: "Workout", muscles: "Muscles", money: "Money", habits: "Habits", food: "Food", shop: "Shop", skills: "Skill tree" };
      if (!names[mgmtTab]) return mgmtMenuHtml();
      var body =
        mgmtTab === "money" ? pages.money() :
        mgmtTab === "muscles" ? '<div id="mu"></div>' :
        mgmtTab === "habits" ? habitsHtml() :
        mgmtTab === "food" ? foodHtml() :
        mgmtTab === "shop" ? shopHtml() :
        mgmtTab === "skills" ? skillsHtml() :
        '<div id="wk"></div>';
      if (mgmtTab === "habits" && hbSlot) return body;
      return (
        '<div class="m-head">' +
          '<button class="btn sm" data-mgback="1">‹ Menu</button>' +
          "<h2>" + names[mgmtTab] + "</h2>" +
        "</div>" +
        body
      );
    },

    dashboard: function () {
      var n = need(S.level);
      var pct = Math.round((S.exp / n) * 100);
      var open = S.quests.filter(function (q) {
        return !q.done && availableToday(q);
      });
      var dyActive = S.dailies.filter(dailyActive);
      var dyDone = dyActive.filter(function (d) {
        return d.done;
      }).length;

      return (
        clockBanner() +
        bossAlert() +
        backupBanner() +
        budgetAlert() +
        '<div class="card hero">' +
          "<div>" +
            '<div class="lbl">Overall level</div>' +
            '<div class="big">' + S.level + "</div>" +
          "</div>" +
          "<div>" +
            '<div style="font-size: 20px; font-weight: 600">' + esc(S.name) +
              '<span class="rank">RANK ' + rank() + "</span>" +
              titleChip() +
              soldierChip() +
              rebirthChip() +
            "</div>" +
            '<div class="bar"><i style="width: ' + pct + '%"></i></div>' +
            '<div class="mono" style="color: var(--tx2); font-size: 13px">' +
              S.exp + " / " + n + " EXP" +
              ' · <span style="color: #FACC15">' + S.gold + " gold</span>" +
            "</div>" +
          "</div>" +
        "</div>" +

        regCardHtml() +
        skillNudgeHtml() +
        goalsHtml() +
        weeklyHtml() +
        todayCardHtml() +
        reportHtml() +

        '<div class="grid" style="margin-bottom: 16px">' +
          '<div class="stat"><span class="lbl">Dailies today</span><b>' + dyDone + " / " + dyActive.length + "</b></div>" +
          '<div class="stat"><span class="lbl">Streak</span><b>' + S.streak + "</b></div>" +
          '<div class="stat"><span class="lbl">Next rank</span><b style="font-size: 20px">' + esc(rankStat()) + "</b></div>" +
          '<div class="stat' + (S.boss.cur ? " danger" : "") + '"><span class="lbl">Boss</span><b style="font-size: 18px' + (S.boss.cur ? "; color: var(--bad)" : "") + '">' + esc(bossStat()) + "</b></div>" +
          '<details class="fold" data-fold="dstats"' + (foldOpen.dstats ? " open" : "") + "><summary>More stats</summary>" +
          '<div class="grid" style="margin: 8px 0 0">' +
            '<div class="stat"><span class="lbl">Quests done</span><b>' + S.doneQ + "</b></div>" +
            '<div class="stat"><span class="lbl">Dungeons + skills</span><b>' + (S.doneD + S.doneCd) + "</b></div>" +
            '<div class="stat"><span class="lbl">Total EXP</span><b>' + S.total + "</b></div>" +
            '<div class="stat"><span class="lbl">Next milestone</span><b style="font-size: 16px">' + esc(nextMilestone()) + "</b></div>" +
            '<div class="stat"><span class="lbl">Next soldier</span><b style="font-size: 20px">' + (armyFull() ? "Full" : questProg() + " / " + SOLDIER_QUOTA) + "</b></div>" +
            (S.rebirths ? '<div class="stat"><span class="lbl">Rebirths</span><b style="color: #FACC15">' + S.rebirths + "</b></div>" : "") +
          "</div>" +
          "</details>" +
        "</div>" +

        '<div class="card">' +
          '<div class="lbl" style="margin-bottom: 6px">Active quests</div>' +
          (open.length
            ? open
                .slice(0, 5)
                .map(function (q) {
                  return qRow(q, null);
                })
                .join("")
            : '<div class="empty">All quests cleared. Add another in Quests.</div>') +
        "</div>" +

        heatmap()
      );
    },

    daily: function () {
      var list = S.dailies;
      var due = list.filter(dailyActive);
      var done = due.filter(function (d) {
        return d.done;
      }).length;
      var pct = due.length ? Math.round((done / due.length) * 100) : 0;

      var penalty = S.penalty
        ? '<p class="mono" style="color: var(--bad); font-size: 12px; margin: 8px 0 0">' +
            "Last penalty (" + S.penalty.date + "): -" + S.penalty.xp + " EXP for " +
            S.penalty.n + " missed task" + (S.penalty.n === 1 ? "" : "s") + "." +
          "</p>"
        : "";

      var formCard =
        list.length < DAILY_MAX
          ? '<div class="card">' +
              '<form id="dyf" class="row">' +
                '<select id="dyc">' + catOptions(null) + "</select>" +
                '<input id="dyt" placeholder="Quest name" required maxlength="80" style="flex: 1; min-width: 160px">' +
                '<input id="dyo" placeholder="Objective" maxlength="120" style="flex: 1; min-width: 160px">' +
                '<select id="dym" aria-label="Completion style">' + modeOptions("check") + "</select>" +
                '<select id="dyr" aria-label="Schedule">' + schedOptions("daily") + "</select>" +
                '<input type="number" id="dyg" min="0" max="600" step="5" placeholder="Target min (optional)" style="width: 170px">' +
                dayChecks("dyd", []) +
                '<button class="btn">Add daily</button>' +
              "</form>" +
              '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 8px 0 0">' +
                (DAILY_MAX - list.length) + " of " + DAILY_MAX + " slots left. One task per category." +
              "</p>" +
            "</div>"
          : '<div class="card"><p class="mono" style="color: var(--mu); font-size: 13px; margin: 0">' +
              "All " + DAILY_MAX + " daily slots are in use. Edit a task to change it." +
            "</p></div>";

      return (
        timerCard() +
        '<div class="card">' +
          '<div class="row" style="justify-content: space-between">' +
            '<span class="lbl">Today’s dailies</span>' +
            '<b class="mono" style="color: var(--cy); font-size: 22px">' + done + " / " + due.length + "</b>" +
          "</div>" +
          '<div class="bar"><i style="width: ' + pct + '%"></i></div>' +
          '<p class="mono" style="color: var(--warn); font-size: 13px; margin: 8px 0 0">' +
            "[ NON-NEGOTIABLE ] Each daily gives +" + dailyXp() + " EXP. Every task due today and left undone at midnight costs -" + dailyPen() + " EXP." +
          "</p>" +
          penalty +
          trainNote() +
        "</div>" +

        restCard() +
        formCard +

        '<div class="card">' +
          (list.length
            ? list.map(dyRow).join("")
            : '<div class="empty">No daily tasks yet. Add your own above, or start with the preset list.<br>' +
                '<button class="btn" id="dyst" style="margin-top: 12px">Load starter set</button>' +
              "</div>") +
        "</div>" +

        trainingLog()
      );
    },

    quests: function () {
      if (tagFilter && allTags().indexOf(tagFilter) < 0) tagFilter = null;

      var recurring = questTab === "daily" || questTab === "weekly";
      var showAll = questTab === "all";
      var visible = tabQuests().filter(matchTag);
      var active = visible.filter(function (q) {
        return !q.done && availableToday(q);
      });
      var later = visible.filter(function (q) {
        return !q.done && !availableToday(q);
      });
      var finished = visible.filter(function (q) {
        return q.done;
      });

      var hasRec = S.quests.some(function (q) {
        return repOf(q) !== "once";
      });
      if (!hasRec && questTab !== "all") questTab = "all";

      var tabs = !hasRec ? "" :
        '<div class="tagbar" role="tablist">' +
          '<button class="tag' + (showAll ? " on" : "") + '" role="tab" data-qtab="all">All (' + S.quests.length + ")</button>" +
          REPS.map(function (r) {
            var n = S.quests.filter(function (q) {
              return repOf(q) === r[0];
            }).length;
            return (
              '<button class="tag' + (questTab === r[0] ? " on" : "") + '" role="tab" data-qtab="' + r[0] + '">' +
                r[1] + " (" + n + ")" +
              "</button>"
            );
          }).join("") +
        "</div>";

      var hints = {
        all: hasRec ? "Every quest in one list. Reordering is only available inside each type." : "One-time tasks. Clear a quest once and it moves to Done.",
        once: "Normal quests are one-time tasks. Clear them once and they move to Done quests.",
        daily: "Daily quests come back every day. Complete them for EXP, and they reset at midnight.",
        weekly: "Weekly quests only appear on the days you pick, then reset. Pick one day or several."
      };

      var emptyText = active.length
        ? ""
        : finished.length && !later.length
          ? recurring || showAll ? "All done for today." : "All quests done. Add a new one above."
          : later.length
            ? "Nothing scheduled for today."
            : showAll
              ? "No quests yet. Add your first above."
              : "No " + REPS.find(function (r) { return r[0] === questTab; })[1].toLowerCase() + " quests yet. Add your first above.";

      return (
        tabs +
        '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 0 0 12px">' + hints[questTab] + "</p>" +

        '<div class="card">' +
          '<form id="qf" class="row">' +
            '<input id="qt" placeholder="New quest" required maxlength="80" style="flex: 1; min-width: 180px">' +
            '<select id="qd">' + diffOptions("easy") + "</select>" +
            '<input type="hidden" id="qrep" value="once">' +
            '<label class="chip" id="qduew">Deadline <input type="date" id="qdue" min="' + localDay(0) + '"></label>' +
            '<button class="btn">Add quest</button>' +
            dayChecks("qdays", [todayDow()]) +
            '<textarea id="qdesc" rows="2" maxlength="300" placeholder="Description (optional)" style="flex-basis: 100%"></textarea>' +
            '<textarea id="qsubs" rows="3" placeholder="Subtasks, one per line (optional)" style="flex-basis: 100%"></textarea>' +
            tagField([], "qg") +
            '<div class="attrs">' + attrChecks() + "</div>" +
          "</form>" +
        "</div>" +

        tagBar() +

        '<div class="card">' +
          (active.length
            ? active
                .map(function (q, i) {
                  return qRow(q, showAll ? null : { up: i > 0, down: i < active.length - 1 });
                })
                .join("")
            : '<div class="empty">' + emptyText + "</div>") +
        "</div>" +

        (later.length
          ? '<div class="card">' +
              '<div class="lbl" style="margin-bottom: 6px">Scheduled for later</div>' +
              later
                .map(function (q) {
                  return qRow(q, null);
                })
                .join("") +
            "</div>"
          : "") +

        doneFold(
          "q",
          recurring ? "Done today" : showAll ? "Done" : "Done quests",
          finished.length,
          '<div class="card">' +
            finished
              .map(function (q) {
                return qRow(q, null);
              })
              .join("") +
          "</div>"
        )
      );
    },

    dungeons: function () {
      return pages.rankDungeons();
    },

    rankDungeons: function () {
      var active = S.dungeons.filter(function (g) {
        return !g.done;
      });
      var cleared = S.dungeons.filter(function (g) {
        return g.done;
      });

      function cards(list) {
        return list
          .map(function (g) {
            return dgCard(g);
          })
          .join("");
      }

      return (
        '<div class="card">' +
          '<div class="row" style="justify-content: space-between">' +
            '<span class="lbl">Hunter rank</span>' +
            '<span class="rank" style="margin: 0">RANK ' + S.rank + "</span>" +
          "</div>" +
          '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 8px 0 0">' + rankNote() + "</p>" +
        "</div>" +

        (active.length
          ? cards(active)
          : '<div class="card"><div class="empty">No dungeon is open right now.</div></div>') +

        doneFold("d", "Cleared dungeons", cleared.length, cards(cleared))
      );
    },

    bosses: function () {
      if (!S.bossOpen) {
        var have = Math.min(S.level, BOSS_LEVEL);

        return (
          '<div class="card rb-locked">' +
            '<div class="rb-q">???</div>' +
            '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 8px 0 0">' +
              "Something stirs in the dark. Keep climbing, Player." +
            "</p>" +
            '<div class="mono desc" style="margin-top: 14px">Level ' + have + " / " + BOSS_LEVEL + "</div>" +
            '<span class="gbar"><i style="width: ' + Math.round((have / BOSS_LEVEL) * 100) + '%"></i></span>' +
          "</div>"
        );
      }

      var b = S.boss.cur;
      var hist = S.boss.hist;

      var lost =
        hist.filter(function (h) {
          return h.result === "cleared";
        }).length + (b && b.state === "defeat" ? 1 : 0);

      return (
        '<div class="card">' +
          '<div class="row" style="justify-content: space-between">' +
            "<div>" +
              '<b style="font-size: 22px; letter-spacing: 0.06em">BOSS FIGHTS</b>' +
              '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 6px 0 0">Face your limits. A random boss appears automatically every Sunday.</p>' +
            "</div>" +
            '<div class="row">' +
              '<div class="stat" style="min-width: 130px"><span class="lbl">Bosses defeated</span><b style="color: var(--ok)">' + hist.length + "</b></div>" +
              '<div class="stat" style="min-width: 130px"><span class="lbl" title="Deadlines missed">Bosses lost</span><b style="color: var(--bad)">' + lost + "</b></div>" +
            "</div>" +
          "</div>" +
        "</div>" +

        (b
          ? bossCard(b) +
            '<div class="row" style="margin-bottom: 16px">' +
              '<button class="btn" disabled>SUMMON A BOSS</button>' +
              '<span class="mono" style="color: var(--mu); font-size: 13px">A boss is already active. Defeat it to summon another.</span>' +
            "</div>"
          : '<div class="card"><div class="empty" style="padding: 28px 0">' +
              '<b style="font-size: 20px; color: var(--tx)">NO ACTIVE BOSS</b><br>' +
              "Your next challenge awaits.<br>" +
              '<button class="btn" id="bsum" style="margin-top: 16px">SUMMON A BOSS</button>' +
            "</div></div>") +

        '<div class="card">' +
          '<div class="lbl" style="margin-bottom: 6px">Boss history</div>' +
          (hist.length ? hist.map(historyRow).join("") : '<div class="empty">No encounters yet.</div>') +
        "</div>"
      );
    },

    money: function () {
      var m = S.money;
      var cur = today().slice(0, 7);
      var ym = moneyMonth || cur;

      var phys = walletBalance("phys");
      var dig = walletBalance("dig");
      var now = phys + dig;

      var inMonth = m.tx.filter(function (t) {
        return t.date.slice(0, 7) === ym && (moneyWallet === "all" || t.type === "move" || t.w === moneyWallet);
      });

      var income = sumTx(inMonth, "in");
      var spent = sumTx(inMonth, "out");
      var net = income - spent;

      var groups = {};
      inMonth.forEach(function (t) {
        if (t.type !== "out") return;

        var k = t.cat.toLowerCase();
        if (!groups[k]) groups[k] = { name: t.cat, c: 0 };
        groups[k].c += t.c;
      });

      var cats = Object.keys(groups)
        .map(function (k) {
          return groups[k];
        })
        .sort(function (a, b) {
          return b.c - a.c;
        });

      var breakdown = cats.length
        ? cats
            .map(function (g) {
              var pct = spent ? Math.round((g.c / spent) * 100) : 0;
              return (
                '<div class="cat">' +
                  '<span class="n">' + esc(g.name) + "</span>" +
                  '<div class="bar"><i style="width: ' + pct + '%"></i></div>' +
                  '<span class="mono amt">' + fmt(g.c) + " · " + pct + "%</span>" +
                "</div>"
              );
            })
            .join("")
        : '<div class="empty">No spending logged this month.</div>';

      var rows = inMonth
        .filter(function (t) {
          return moneyFilter === "all" || t.type === moneyFilter;
        })
        .sort(function (a, b) {
          return a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id;
        });

      function count(type) {
        return inMonth.filter(function (t) {
          return t.type === type;
        }).length;
      }

      function typeChip(key, label, n) {
        return '<button class="tag' + (moneyFilter === key ? " on" : "") + '" data-mfilter="' + key + '">' + label + " (" + n + ")</button>";
      }

      function walletChip(key, label) {
        return '<button class="tag' + (moneyWallet === key ? " on" : "") + '" data-mwallet="' + key + '">' + label + "</button>";
      }

      function balanceCard(label, c, big) {
        return (
          '<div class="stat"><span class="lbl">' + label + "</span>" +
            '<b style="font-size: 26px; color: ' + (c < 0 ? "var(--bad)" : big ? "var(--cy)" : "var(--tx)") + '">' + fmt(c) + "</b>" +
          "</div>"
        );
      }

      var balanceInputs = WALLETS.map(function (w) {
        return (
          '<label class="chip">' + w[1] +
            ' <input type="number" step="0.01" id="mb_' + w[0] + '" value="' + (walletBalance(w[0]) / 100).toFixed(2) + '" style="width: 130px">' +
          "</label>"
        );
      }).join("");

      return (
        '<div class="grid" style="margin-bottom: 16px">' +
          balanceCard("Physical", phys, false) +
          balanceCard("Digital", dig, false) +
          balanceCard("Total right now", now, true) +
        "</div>" +

        '<div class="card">' +
          '<div class="row">' +
            '<button class="btn sm" data-mmove="-1" aria-label="Previous month">◀</button>' +
            '<b style="font-size: 18px; min-width: 150px; text-align: center">' + monthLabel(ym) + "</b>" +
            '<button class="btn sm" data-mmove="1" aria-label="Next month">▶</button>' +
            (ym !== cur ? '<button class="btn sm" data-mnow="1">This month</button>' : "") +
          "</div>" +
        "</div>" +

        '<div class="tagbar">' +
          walletChip("all", "All wallets") +
          walletChip("phys", "Physical") +
          walletChip("dig", "Digital") +
        "</div>" +

        '<div class="grid" style="margin-bottom: 16px">' +
          '<div class="stat"><span class="lbl">Income</span><b style="font-size: 22px; color: var(--ok)">' + fmt(income) + "</b></div>" +
          '<div class="stat"><span class="lbl">Spent</span><b style="font-size: 22px; color: var(--bad)">' + fmt(spent) + "</b></div>" +
          '<div class="stat"><span class="lbl">Net this month</span><b style="font-size: 22px">' + (net >= 0 ? "+" : "-") + fmt(Math.abs(net)) + "</b></div>" +
        "</div>" +

        '<div class="mny-cols">' +
          "<div>" +
            '<div class="card">' +
              '<div class="lbl" style="margin-bottom: 8px">Log a transaction</div>' +
              '<form id="mf" class="row">' +
                '<select id="mt">' + typeOptions("out") + "</select>" +
                '<label class="chip"><span id="mwl">Wallet</span> <select id="mw">' + walletOptions(moneyWallet === "dig" ? "dig" : "phys") + "</select></label>" +
                '<input type="number" id="ma" min="0.01" step="0.01" required placeholder="Amount" style="width: 130px">' +
                '<input id="mc" list="ml_out" maxlength="20" placeholder="Category" style="flex: 1; min-width: 130px">' +
                '<input id="mn" maxlength="80" placeholder="Note (optional)" style="flex-basis: 100%">' +
                '<input type="date" id="md" value="' + today() + '">' +
                '<button class="btn">Add</button>' +
                catLists("ml_") +
              "</form>" +
              '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 8px 0 0">' +
                "A transfer moves money between your wallets and isn’t counted as income or spending." +
              "</p>" +
            "</div>" +
          "</div>" +
          "<div>" +
            '<div class="card">' +
              '<div class="lbl" style="margin-bottom: 6px">Set money right now</div>' +
              '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 0 0 12px">' +
                "Type what you actually have in each wallet. Logged income, expenses and transfers adjust it from there." +
              "</p>" +
              '<form id="mbal" class="row">' +
                balanceInputs +
                '<label class="chip">Currency <input id="mcur" maxlength="4" value="' + esc(m.cur) + '" style="width: 70px"></label>' +
                '<button class="btn">Save</button>' +
              "</form>" +
            "</div>" +
            '<div class="card">' +
              '<div class="lbl" style="margin-bottom: 6px">Where it went, ' + monthLabel(ym) + "</div>" +
              breakdown +
            "</div>" +
            budgetCard(ym) +
          "</div>" +
        "</div>" +

        '<div class="tagbar">' +
          typeChip("all", "All", inMonth.length) +
          typeChip("in", "Income", count("in")) +
          typeChip("out", "Expenses", count("out")) +
          typeChip("move", "Transfers", count("move")) +
        "</div>" +

        '<div class="card">' +
          (rows.length
            ? rows.map(txRow).join("")
            : '<div class="empty">' + (inMonth.length ? "Nothing matches this filter." : "No transactions in " + monthLabel(ym) + ".") + "</div>") +
        "</div>"
      );
    },

    attributes: function () {
      var rows = ATTRS.map(function (a) {
        var xp = S.aexp[a[0]];
        var nd = attrNeed(S.attrs[a[0]]);
        var pct = Math.round((xp / nd) * 100);
        return (
          '<div class="attr">' +
            '<span class="n">' + a[1] + "</span>" +
            '<div class="bar"><i style="width: ' + pct + '%"></i></div>' +
            '<span class="mono" style="width: 130px; color: var(--tx2); font-size: 13px; text-align: right">' +
              xp + " / " + nd + " XP" +
            "</span>" +
            '<span class="v">' + S.attrs[a[0]] + "</span>" +
          "</div>"
        );
      }).join("");

      return (
        '<div class="card">' +
          '<div class="lbl" style="margin-bottom: 6px">Attribute levels</div>' +
          rows +
          '<p class="mono" style="color: var(--mu); font-size: 12px">' +
            "Each level needs 100 × its current level in EXP (Level 3 needs 300). Complete dailies and quests tagged with an attribute to grow it." +
          "</p>" +
        "</div>" +
        radar()
      );
    },

    statistics: function () {
      var days = Math.max(1, Math.ceil((Date.now() - new Date(S.created)) / 864e5));

      var items = [
        ["Player ID", S.id],
        ["Created", S.created.slice(0, 10)],
        ["Days active", days],
        ["Current streak", S.streak],
        ["Longest streak", S.longest],
        ["Total EXP", S.total],
        ["Quests done", S.doneQ],
        ["Dungeons + skills", S.doneD + S.doneCd],
        ["Rebirths", S.rebirths],
        ["Rank", rank()]
      ];

      return (
        '<div class="grid" style="margin-bottom: 16px">' +
          items.map(function (x) {
            return (
              '<div class="stat">' +
                '<span class="lbl">' + x[0] + "</span>" +
                '<b style="font-size: 20px">' + esc(x[1]) + "</b>" +
              "</div>"
            );
          }).join("") +
        "</div>" +
        heatmap() +
        dailyHeatmap() +
        dayEditor()
      );
    },

    arise: function () {
      var n = S.soldiers.length;
      var list = S.soldiers.slice().sort(function (a, b) {
        return b.id - a.id;
      });
      var shown = list.slice(0, ariseShown);
      var fresh = newSoldiers();

      var body;
      if (ariseView === "main") {
        body =
          '<div class="card">' +
            ELITES.map(eliteCard).join("") +
            '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 10px 0 0">' +
              "Every " + ELITE_EVERY + " soldiers, the next elite shadow becomes ready to extract. Each extraction takes up to " + ELITE_TRIES +
              " attempts, and Bellion is a gift who joins without them. Each main soldier boosts EXP on dailies, quests and training once extracted: +5% on one attribute, Beru +5% on everything, Bellion +10% on everything. Several attribute tags on one quest don’t stack." +
            "</p>" +
          "</div>";
      } else if (!n) {
        body = '<div class="card"><div class="empty">No soldiers yet. Complete a quest and a shadow will rise from it.</div></div>';
      } else {
        body =
          '<div class="card">' +
            shown.map(soldierRow).join("") +
            (list.length > shown.length
              ? '<button class="btn" data-sdmore="1" style="margin-top: 10px">Show more (' + (list.length - shown.length) + ")</button>"
              : "") +
          "</div>";
      }

      return (
        '<div class="card">' +
          '<div class="row" style="justify-content: space-between">' +
            '<span class="lbl">Shadow Army</span>' +
            '<span class="mono" style="color: var(--tx2); font-size: 13px">' + n + " / " + SOLDIER_MAX + " soldiers · +" + pctText(soldierPct()) + "% EXP</span>" +
          "</div>" +
          '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 8px 0 0">' +
            "Every " + SOLDIER_QUOTA + " quests you complete, or " + HABIT_QUOTA + " habits you finish in Management, raise one shadow soldier. Each normal soldier gives +" + pctText(SOLDIER_PCT) +
            "% EXP on dailies, quests and training. The army holds up to " + SOLDIER_MAX + " soldiers (max +" + pctText(SOLDIER_MAX * SOLDIER_PCT) + "% EXP), so once it's full, new quests stop counting. Restoring a quest takes its progress back, and a soldier too if it had just been raised." +
            (fresh ? " " + fresh + " waiting to be named." : "") +
          "</p>" +
        "</div>" +

        '<div class="card">' +
          '<div class="row" style="justify-content: space-between">' +
            '<span class="lbl">Next soldier</span>' +
            '<b class="mono" style="color: var(--cy)">' + (armyFull() ? "Army full" : questProg() + " / " + SOLDIER_QUOTA + " quests") + "</b>" +
          "</div>" +
          '<span class="gbar"><i style="width: ' + (armyFull() ? 100 : Math.round((questProg() / SOLDIER_QUOTA) * 100)) + '%"></i></span>' +
          '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 8px 0 0">' +
            (armyFull()
              ? "Your army can’t grow any further."
              : questsToNext() + " more quest" + (questsToNext() === 1 ? "" : "s") + " until the next soldier. Daily, weekly and normal quests all count.") +
          "</p>" +
          (armyFull() ? "" : questSlotsHtml()) +
        "</div>" +

        '<div class="tagbar">' +
          '<button class="tag' + (ariseView === "normal" ? " on" : "") + '" data-arise="normal">Normal (' + n + ")</button>" +
          '<button class="tag' + (ariseView === "main" ? " on" : "") + '" data-arise="main">Main (' + ownedElites() + " / " + ELITES.length + ")</button>" +
        "</div>" +

        body
      );
    },

    titles: function () {
      var worn = wornTitle();

      var rows = TITLES.map(function (t) {
        var v = t.val();
        return { t: t, v: v, got: S.titles[t.id] || "", ratio: Math.min(1, v / t.need) };
      }).sort(function (a, b) {
        if (!!a.got !== !!b.got) return a.got ? -1 : 1;
        if (a.got) return a.got < b.got ? 1 : a.got > b.got ? -1 : 0;
        return b.ratio - a.ratio;
      });

      var owned = rows.filter(function (r) {
        return r.got;
      }).length;

      return (
        '<div class="card">' +
          '<div class="row" style="justify-content: space-between">' +
            '<span class="lbl">Worn title</span>' +
            '<span class="mono" style="color: var(--tx2); font-size: 13px">' + owned + " / " + TITLES.length + " unlocked</span>" +
          "</div>" +
          (worn
            ? '<div style="font-size: 22px; font-weight: 600; margin-top: 8px">' + esc(worn.name) + "</div>" +
              '<p class="mono" style="color: var(--ok); font-size: 13px; margin: 4px 0 10px">' +
                "+" + worn.pct + "% EXP on " + (worn.attr ? attrName(worn.attr) + " tasks" : "everything") +
              "</p>" +
              '<button class="btn sm" data-twear="">Remove title</button>'
            : '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 8px 0 0">' +
                "No title worn. Unlock one below, then wear it for an EXP boost." +
              "</p>") +
          '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 10px 0 0">' +
            "You can wear one title at a time and switch whenever you like. The boost applies to EXP from dailies, quests and training (not dungeons or bosses) and rounds to a whole number. Soldiers and main soldiers from the Arise tab stack on top." +
          "</p>" +
        "</div>" +

        '<div class="card">' +
          rows.map(function (r) {
            return titleRow(r, worn);
          }).join("") +
        "</div>"
      );
    },

    rebirth: function () {
      if (!S.rebirthOpen) {
        var have = Math.min(S.level, REBIRTH_LEVEL);

        return (
          '<div class="card rb-locked">' +
            '<div class="rb-q">???</div>' +
            '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 8px 0 0">' +
              "Something is sealed here. Keep climbing, Player." +
            "</p>" +
            '<div class="mono desc" style="margin-top: 14px">' + have + " / " + REBIRTH_LEVEL + "</div>" +
            '<span class="gbar"><i style="width: ' + Math.round((have / REBIRTH_LEVEL) * 100) + '%"></i></span>' +
          "</div>"
        );
      }

      var block = rebirthBlock();

      return (
        '<div class="card rb-open">' +
          '<div class="lbl rb-tag">[ SYSTEM ]</div>' +
          '<div class="rb-title">REBIRTH</div>' +
          '<div class="rb-count mono">Times reborn: <b>' + S.rebirths + "</b></div>" +
          '<div class="mono" style="color: #FACC15; font-size: 13px; margin-top: 4px">Rebirth bonus: +' + rebirthPct() + "% EXP" +
            (S.rebirths >= REBIRTH_MAX ? " (max)" : "") + "</div>" +
          (S.rebirthAt ? '<div class="mono" style="color: var(--mu); font-size: 12px">Last rebirth: ' + S.rebirthAt + "</div>" : "") +
          '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 14px 0 0">' +
            (block || "You reached Level " + REBIRTH_LEVEL + ". You may be reborn.") +
          "</p>" +
          '<div class="mono" style="margin: 14px 0; font-size: 13px; text-align: left; display: inline-block">' +
            '<div style="color: var(--bad)">Resets: level, EXP, attributes, rank, dungeons, normal soldiers</div>' +
            '<div style="color: var(--ok)">Keeps: titles, elite shadows, streak, quests, dailies, money, stats</div>' +
            '<div style="color: #FACC15">Gain: +' + REBIRTH_PCT + "% EXP on dailies, quests and training per rebirth (up to " + REBIRTH_MAX + " rebirths)</div>" +
          "</div>" +
          "<div>" +
            '<button class="btn gold" id="rbgo"' + (block ? " disabled" : "") + ">Be reborn</button>" +
          "</div>" +
        "</div>"
      );
    },

    settings: function () {
      var numStyle = 'style="width: 90px"';
      var statStyle = 'style="width: 110px"';

      var attrEdit = ATTRS.map(function (a) {
        return (
          '<div class="row" style="margin-bottom: 8px">' +
            '<span style="width: 120px">' + a[1] + "</span>" +
            '<input type="number" min="1" step="1" id="el_' + a[0] + '" value="' + S.attrs[a[0]] + '" ' + numStyle + ">" +
            '<input type="number" min="0" max="' + (attrNeed(S.attrs[a[0]]) - 1) + '" step="1" id="ex_' + a[0] + '" value="' + S.aexp[a[0]] + '" ' + numStyle + ">" +
          "</div>"
        );
      }).join("");

      var pen = S.penalty;
      var penaltyBody = pen
        ? '<p class="mono" style="color: var(--bad); font-size: 13px; margin-top: 0">' +
            "Last penalty (" + pen.date + "): -" + pen.xp + " EXP for " + pen.n +
            " missed task" + (pen.n === 1 ? "" : "s") + "." +
          "</p>" +
          '<div class="row">' +
            (pen.by ? '<button class="btn" id="pnr">Refund last penalty</button>' : "") +
            '<button class="btn" id="pnc">Clear notice</button>' +
          "</div>" +
          (pen.by
            ? ""
            : '<p class="mono" style="color: var(--mu); font-size: 12px; margin-bottom: 0">' +
                "This penalty was recorded before refunds existed, so it can only be cleared." +
              "</p>")
        : '<p class="mono" style="color: var(--mu); font-size: 13px; margin: 0">No penalty on record.</p>';

      return (
        '<div class="card">' +
          '<label class="lbl">Player name</label>' +
          '<div class="row" style="margin-top: 8px">' +
            '<input id="pn" value="' + esc(S.name) + '" maxlength="20">' +
            '<button class="btn" id="pns">Save name</button>' +
          "</div>" +
        "</div>" +

        '<div class="card">' +
          '<label class="lbl">Avatar letters or emoji</label>' +
          '<div class="row" style="margin-top: 8px">' +
            '<input id="pa" value="' + esc(S.av || "") + '" maxlength="2">' +
            '<button class="btn" id="pas">Save avatar</button>' +
          "</div>" +
        "</div>" +

        '<div class="card">' +
          '<div class="lbl" style="margin-bottom: 8px">Sound</div>' +
          '<label class="chip"><input type="checkbox" id="snd"' + (S.sound ? " checked" : "") + "> Sound effects</label>" +
        "</div>" +

        '<div class="card">' +
          '<div class="lbl" style="margin-bottom: 8px">Alerts and backup</div>' +
          '<div class="row">' +
            '<label class="chip"><input type="checkbox" id="ntf"' + (S.notify ? " checked" : "") + "> Timer alerts (notify when time is up)</label>" +
            '<label class="chip"><input type="checkbox" id="bkr"' + (S.backup.on ? " checked" : "") + "> Remind me to back up every " + BACKUP_DAYS + " days</label>" +
          "</div>" +
          '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 8px 0 0">' +
            notifyStatus() + " " + backupText() +
          "</p>" +
          (hasLastYear() ? '<div class="row" style="margin-top: 8px"><button class="btn sm" id="lyd">Download last year\'s save</button></div>' : "") +
        "</div>" +

        installCard() +

        syncCardHtml() +

        '<div class="card">' +
          '<div class="lbl" style="margin-bottom: 8px">Backup</div>' +
          '<div class="row">' +
            '<button class="btn" id="ex">Export backup</button>' +
            '<button class="btn" id="im">Import backup</button>' +
            '<input type="file" id="imf" accept=".json,application/json" hidden>' +
          "</div>" +
        "</div>" +

        '<details class="fold" data-fold="adv"' + (foldOpen.adv ? " open" : "") + "><summary>Danger zone</summary>" +

        '<div class="card">' +
          '<p class="mono" style="color: var(--mu); font-size: 12px; margin-top: 0">' +
            "The System has no cheat codes. Progress is earned." +
          "</p>" +
          '<button class="btn red" id="rs">Reset all progress</button>' +
        "</div>" +
        "</details>"
      );
    }
  };

  var SYNC_KEY = "soloSystem.sync";
  var SYNC_BACKUP_KEY = "soloSystem.syncBackup";
  var SYNC_FILE = "the-system-save.json";
  var SYNC_PREV = "the-system-save.prev.json";
  var DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.appdata";
  var syncState = "off";
  var syncBusy = false;
  var syncQueued = false;
  var syncTimer = null;
  var gisPromise = null;

  function syncCfg() {
    try {
      var c = JSON.parse(localStorage.getItem(SYNC_KEY));
      if (c && typeof c === "object") return c;
    } catch (e) {}
    return {};
  }

  function syncSet(patch) {
    var c = syncCfg();
    Object.keys(patch).forEach(function (k) {
      c[k] = patch[k];
    });
    try {
      localStorage.setItem(SYNC_KEY, JSON.stringify(c));
    } catch (e) {}
    return c;
  }

  var syncOn = syncCfg().enabled === true;

  // Devices synced before the merge feature existed have no snapshot yet. If nothing
  // changed since their last sync, this state is exactly the shared starting point.
  try {
    if (syncOn && !snapLoad() && syncCfg().base && syncCfg().base === S.updatedAt) snapSave(S);
  } catch (e) {}

  function syncText() {
    return { ok: "Synced", busy: "Syncing…", need: "Tap to sync", err: "Sync error" }[syncState] || "";
  }

  function paintSync() {
    var el = $("syncChip");

    if (!syncOn) {
      if (el) el.remove();
      return;
    }

    if (!el) {
      el = document.createElement("span");
      el.id = "syncChip";
      el.className = "chip mono";
      el.style.cursor = "pointer";
      el.onclick = function () {
        syncRun(true, true);
      };
      var top = document.querySelector(".top");
      if (top) top.appendChild(el);
    }

    el.textContent = "☁ " + syncText();
    el.title = "Google Drive sync";

    var g = $("gstat");
    if (g) g.textContent = syncText();

    var l = $("glast");
    if (l) l.textContent = syncCfg().last ? new Date(syncCfg().last).toLocaleString() : "never";
  }

  function setSync(state) {
    syncState = syncOn ? state : "off";
    paintSync();
  }

  function loadGis() {
    if (window.google && google.accounts && google.accounts.oauth2) return Promise.resolve();
    if (gisPromise) return gisPromise;

    gisPromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.onload = resolve;
      s.onerror = function () {
        gisPromise = null;
        reject(new Error("offline"));
      };
      document.head.appendChild(s);
    });

    return gisPromise;
  }

  function getToken(interactive) {
    var c = syncCfg();
    if (c.token && c.tokenExp > Date.now()) return Promise.resolve(c.token);
    if (!interactive || !c.cid) return Promise.reject(new Error("need"));

    return loadGis().then(function () {
      return new Promise(function (resolve, reject) {
        var client = google.accounts.oauth2.initTokenClient({
          client_id: c.cid,
          scope: DRIVE_SCOPE,
          callback: function (r) {
            if (r.error || !r.access_token) {
              reject(new Error(r.error || "denied"));
              return;
            }
            syncSet({ token: r.access_token, tokenExp: Date.now() + (Number(r.expires_in || 3600) - 60) * 1000 });
            resolve(r.access_token);
          },
          error_callback: function (e) {
            reject(new Error((e && e.type) || "popup"));
          }
        });
        client.requestAccessToken({ prompt: "" });
      });
    });
  }

  function gfetch(url, opts, interactive) {
    return getToken(interactive)
      .then(function (t) {
        opts = opts || {};
        opts.headers = Object.assign({}, opts.headers, { Authorization: "Bearer " + t });
        return fetch(url, opts);
      })
      .then(function (r) {
        if (r.status === 401) {
          syncSet({ token: "", tokenExp: 0 });
          throw new Error("need");
        }
        if (!r.ok) throw new Error("http " + r.status);
        return r;
      });
  }

  function driveFind(interactive, name) {
    var url =
      "https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&fields=files(id)&q=" +
      encodeURIComponent("name='" + (name || SYNC_FILE) + "' and trashed=false");

    return gfetch(url, {}, interactive)
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        return j.files && j.files.length ? j.files[0].id : "";
      });
  }

  function driveRead(id, interactive) {
    return gfetch("https://www.googleapis.com/drive/v3/files/" + id + "?alt=media", {}, interactive).then(function (r) {
      return r.json();
    });
  }

  function driveWrite(id, obj, interactive, name) {
    var body = JSON.stringify(obj);

    if (id) {
      return gfetch(
        "https://www.googleapis.com/upload/drive/v3/files/" + id + "?uploadType=media",
        { method: "PATCH", headers: { "Content-Type": "application/json" }, body: body },
        interactive
      ).then(function () {
        return id;
      });
    }

    var b = "solosystemboundary";
    var multi =
      "--" + b + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" +
      JSON.stringify({ name: name || SYNC_FILE, parents: ["appDataFolder"] }) +
      "\r\n--" + b + "\r\nContent-Type: application/json\r\n\r\n" + body + "\r\n--" + b + "--";

    return gfetch(
      "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id",
      { method: "POST", headers: { "Content-Type": "multipart/related; boundary=" + b }, body: multi },
      interactive
    )
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        return j.id;
      });
  }

  var SYNC_SNAP_KEY = "soloSystem.syncSnap";

  function snapSave(o) {
    try {
      localStorage.setItem(SYNC_SNAP_KEY, JSON.stringify(o));
    } catch (e) {}
  }

  function snapLoad() {
    try {
      var o = JSON.parse(localStorage.getItem(SYNC_SNAP_KEY));
      return o && typeof o === "object" && !Array.isArray(o) ? o : null;
    } catch (e) {
      return null;
    }
  }

  function mgClone(v) {
    return v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  }

  function mgCanon(v) {
    if (v === undefined) return "undefined";
    if (Array.isArray(v)) return "[" + v.map(mgCanon).join(",") + "]";
    if (v && typeof v === "object") {
      return "{" + Object.keys(v).sort().map(function (k) {
        return JSON.stringify(k) + ":" + mgCanon(v[k]);
      }).join(",") + "}";
    }
    return JSON.stringify(v);
  }

  function mgObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }

  function mgHasId(x) {
    return mgObj(x) && (typeof x.id === "number" || typeof x.id === "string");
  }

  // Merges two lists of items that have no id. Each distinct item is counted;
  // result = local + remote - base, so adds from both sides are kept and
  // deletions on either side are honoured. Plain strings and numbers stay unique.
  function mgMulti(b, l, r) {
    var cb = {}, cl = {}, cr = {};
    function count(a, c) {
      (a || []).forEach(function (x) {
        var k = mgCanon(x);
        c[k] = (c[k] || 0) + 1;
      });
    }
    count(b, cb);
    count(l, cl);
    count(r, cr);
    var want = {};
    Object.keys(cl).concat(Object.keys(cr)).forEach(function (k) {
      var L = cl[k] || 0, R = cr[k] || 0, B = cb[k] || 0;
      want[k] = b ? Math.max(0, L + R - B) : Math.max(L, R);
    });
    var used = {}, out = [];
    [l, r].forEach(function (arr) {
      (arr || []).forEach(function (x) {
        var k = mgCanon(x);
        var cap = x !== null && typeof x === "object" ? want[k] : Math.min(1, want[k]);
        used[k] = used[k] || 0;
        if (used[k] < cap) {
          used[k]++;
          out.push(mgClone(x));
        }
      });
    });
    return out;
  }

  function mgIds(b, l, r, nl, im) {
    im = im || mgVal;
    var bm = {}, lm = {}, rm = {}, seen = {}, out = [], maxId = 0;
    (b || []).forEach(function (x) { if (mgHasId(x)) bm[x.id] = x; });
    l.forEach(function (x) { lm[x.id] = x; });
    r.forEach(function (x) { rm[x.id] = x; });
    l.concat(r).forEach(function (x) { if (typeof x.id === "number" && x.id > maxId) maxId = x.id; });
    l.concat(r).forEach(function (x) {
      var id = x.id;
      if (seen[id]) return;
      seen[id] = true;
      var li = lm[id], ri = rm[id], bi = bm[id];
      if (li && ri) {
        if (!bi && mgCanon(li) !== mgCanon(ri)) {
          // two different items were created with the same id on each device: keep both
          out.push(mgClone(li));
          var copy = mgClone(ri);
          copy.id = typeof id === "number" ? ++maxId : String(id) + "-r";
          out.push(copy);
        } else {
          out.push(im(bi, li, ri, nl));
        }
      } else if (li) {
        if (!(bi && mgCanon(bi) === mgCanon(li))) out.push(mgClone(li));
      } else if (!(bi && mgCanon(bi) === mgCanon(ri))) {
        out.push(mgClone(ri));
      }
    });
    return out;
  }

  // Three-way merge of any JSON value: b = last synced, l = this device, r = Google Drive.
  function mgVal(b, l, r, nl) {
    if (mgCanon(l) === mgCanon(r)) return mgClone(l);
    if (b !== undefined && mgCanon(b) === mgCanon(l)) return mgClone(r);
    if (b !== undefined && mgCanon(b) === mgCanon(r)) return mgClone(l);
    if (l === undefined) return mgClone(r);
    if (r === undefined) return mgClone(l);
    if (mgObj(l) && mgObj(r)) {
      var bb = mgObj(b) ? b : {};
      var out = {}, seen = {};
      Object.keys(l).concat(Object.keys(r)).forEach(function (k) {
        if (seen[k]) return;
        seen[k] = true;
        var v = mgVal(bb[k], l[k], r[k], nl);
        if (v !== undefined) out[k] = v;
      });
      return out;
    }
    if (Array.isArray(l) && Array.isArray(r)) {
      var ba = Array.isArray(b) ? b : undefined;
      var all = l.concat(r);
      if (all.length && all.every(mgHasId)) return mgIds(ba, l, r, nl);
      return mgMulti(ba, l, r);
    }
    return mgClone(nl ? l : r);
  }

  function mgWorkouts(b, l, r) {
    b = mgObj(b) ? b : undefined;
    l = mgObj(l) ? l : {};
    r = mgObj(r) ? r : {};
    var out = {}, seen = {};
    function key(e) { return e.muscle + "\u0000" + e.exercise; }
    function index(day) {
      var m = {};
      (Array.isArray(day) ? day : []).forEach(function (e) { if (e && Array.isArray(e.sets)) m[key(e)] = e; });
      return m;
    }
    Object.keys(l).concat(Object.keys(r)).forEach(function (date) {
      if (seen[date]) return;
      seen[date] = true;
      var bi = index(b && b[date]), li = index(l[date]), ri = index(r[date]);
      var ks = {}, day = [];
      (Array.isArray(l[date]) ? l[date] : []).concat(Array.isArray(r[date]) ? r[date] : []).forEach(function (e) {
        if (!e || !Array.isArray(e.sets)) return;
        var k = key(e);
        if (ks[k]) return;
        ks[k] = true;
        var sets = mgMulti(b ? (bi[k] ? bi[k].sets : []) : undefined, li[k] ? li[k].sets : [], ri[k] ? ri[k].sets : []);
        if (sets.length) day.push({ muscle: e.muscle, exercise: e.exercise, sets: sets });
      });
      if (day.length) out[date] = day;
    });
    return out;
  }

  function mgAtomic(b, l, r, nl) {
    if (mgCanon(l) === mgCanon(r)) return mgClone(l);
    if (b !== undefined && mgCanon(b) === mgCanon(l)) return mgClone(r);
    if (b !== undefined && mgCanon(b) === mgCanon(r)) return mgClone(l);
    return mgClone(nl ? l : r);
  }

  // Counters that only go up from actions on each device: both changes are kept.
  // If both devices moved by exactly the same amount it was most likely the same action.
  function mgDelta(b, l, r) {
    var dl = l - b, dr = r - b;
    return b + (dl === dr ? dl : dl + dr);
  }

  function mgBothChanged(b, l, r) {
    return typeof b === "number" && typeof l === "number" && typeof r === "number" && l !== b && r !== b;
  }

  function mgSplitPool(p, needFn) {
    var lv = 1, ex = Math.max(0, p);
    while (ex >= needFn(lv)) {
      ex -= needFn(lv);
      lv++;
    }
    return [lv, ex];
  }

  function mergeStates(base, local, remote) {
    var nl = (local.updatedAt || 0) >= (remote.updatedAt || 0);
    var L = mgClone(local), R = mgClone(remote), B = base ? mgClone(base) : null;
    var out = {}, seen = {};
    var yl = +L.year || 0, yr = +R.year || 0;
    var yearSplit = yl !== yr;
    var winner = yl > yr ? L : R;
    var SHARED = { workouts: 1, trees: 1, shop: 1, hall: 1, skpaid: 1 };

    Object.keys(L).concat(Object.keys(R)).forEach(function (k) {
      if (seen[k] || k === "updatedAt") return;
      seen[k] = true;
      var b = B ? B[k] : undefined;
      var v;
      if (yearSplit && !SHARED[k]) v = winner[k];
      else if (k === "workouts") v = mgWorkouts(b, L[k], R[k]);
      else if (k === "split" || k === "mis" || k === "skpaid" || k === "goals" || k === "sp") v = mgAtomic(b, L[k], R[k], nl);
      else if ((k === "cdg" || k === "shop" || k === "shopLog" || k === "trees" || k === "hall") && Array.isArray(L[k]) && Array.isArray(R[k]) && L[k].concat(R[k]).every(mgHasId)) v = mgIds(Array.isArray(b) ? b : undefined, L[k], R[k], nl, mgAtomic);
      else v = mgVal(b, L[k], R[k], nl);
      if (v !== undefined) out[k] = v;
    });

    if (!yearSplit && B && L.rebirths === R.rebirths && L.rebirths === B.rebirths) {
      var pB = poolXp(B.level, B.exp), pL = poolXp(L.level, L.exp), pR = poolXp(R.level, R.exp);
      if (pL !== pB && pR !== pB) {
        var lx = mgSplitPool(mgDelta(pB, pL, pR), need);
        out.level = lx[0];
        out.exp = lx[1];
      }
      ["total", "doneQ", "doneD", "doneDy", "doneCd", "hCount", "wdays"].forEach(function (k) {
        if (mgBothChanged(B[k], L[k], R[k])) out[k] = Math.max(0, mgDelta(B[k], L[k], R[k]));
      });
      if (mgObj(B.attrs) && mgObj(B.aexp) && mgObj(L.attrs) && mgObj(R.attrs) && mgObj(L.aexp) && mgObj(R.aexp)) {
        Object.keys(L.attrs).forEach(function (a) {
          if (!(a in B.attrs) || !(a in R.attrs)) return;
          var aB = poolXp(B.attrs[a], B.aexp[a] || 0), aL = poolXp(L.attrs[a], L.aexp[a] || 0), aR = poolXp(R.attrs[a], R.aexp[a] || 0);
          if (aL !== aB && aR !== aB) {
            var ax = mgSplitPool(mgDelta(aB, aL, aR), attrNeed);
            out.attrs[a] = ax[0];
            out.aexp[a] = ax[1];
          }
        });
      }
      if (mgObj(B.log) && mgObj(L.log) && mgObj(R.log)) {
        Object.keys(L.log).forEach(function (d) {
          if (mgBothChanged(B.log[d], L.log[d], R.log[d])) out.log[d] = Math.max(0, mgDelta(B.log[d], L.log[d], R.log[d]));
        });
      }
    }

    if (!yearSplit && B && typeof B.gold === "number" && mgBothChanged(B.gold, L.gold, R.gold)) out.gold = Math.max(0, B.gold + (L.gold - B.gold) + (R.gold - B.gold));

    out.updatedAt = Math.max(Date.now(), (L.updatedAt || 0) + 1, (R.updatedAt || 0) + 1);
    return out;
  }


  function pushLocal(id, interactive, prev, force) {
    if (!S.updatedAt) {
      S.updatedAt = Date.now();
      persistRaw();
    }

    var snap = JSON.parse(JSON.stringify(S));
    var pre = Promise.resolve();

    if (
      id &&
      prev &&
      valid(prev) &&
      (force || new Date(prev.updatedAt).toDateString() !== new Date().toDateString() || S.level < prev.level)
    ) {
      pre = driveFind(interactive, SYNC_PREV).then(function (pid) {
        return driveWrite(pid, prev, interactive, SYNC_PREV);
      });
    }

    return pre
      .then(function () {
        return driveWrite(id, snap, interactive);
      })
      .then(function (nid) {
        syncSet({ base: snap.updatedAt, fileId: nid || id });
        snapSave(snap);
      });
  }

  function pullRemote(remote) {
    try {
      localStorage.setItem(SYNC_BACKUP_KEY, JSON.stringify(S));
    } catch (e) {}

    S = remote;
    persistRaw();
    syncSet({ base: remote.updatedAt });
    snapSave(remote);
    toast("[SYSTEM] Loaded your latest progress from Google Drive");
    render();
  }

  function pristine() {
    return S.level === 1 && S.exp === 0 && S.total === 0 && S.doneQ === 0 && !S.rebirths;
  }

  function askConflict(id, remote, interactive) {
    return new Promise(function (resolve) {
      var d = openDialog(
        '<p class="mono">[ SYNC ] This device and Google Drive both changed since the last sync. Combine keeps everything from both (quests, habits, workouts, dungeons); EXP and level come from the newer copy.</p>' +
        '<p class="mono" style="font-size: 13px; color: var(--tx2)">' +
          "This device: Level " + S.level + " · " + new Date(S.updatedAt).toLocaleString() + "<br>" +
          "Google Drive: Level " + remote.level + " · " + new Date(remote.updatedAt).toLocaleString() +
        "</p>" +
        '<div class="row">' +
          '<button class="btn" id="cmrg">Combine both</button>' +
          '<button class="btn" id="cdev">Keep this device</button>' +
          '<button class="btn" id="cdrv">Keep Google Drive</button>' +
          '<button class="btn" id="clat">Decide later</button>' +
        "</div>",
        false
      );

      $("cmrg").onclick = function () {
        d.close();
        resolve(mergeBoth(id, remote, null, interactive));
      };
      $("cdev").onclick = function () {
        d.close();
        resolve(pushLocal(id, interactive, remote, true));
      };
      $("cdrv").onclick = function () {
        d.close();
        pullRemote(remote);
        resolve();
      };
      $("clat").onclick = function () {
        d.close();
        resolve("later");
      };
    });
  }

  // Both devices changed since the last sync: combine the two instead of picking one.
  function mergeBoth(id, remote, base, interactive) {
    var merged = null;
    try {
      merged = normalize(mergeStates(base, S, remote));
      if (!valid(merged)) merged = null;
    } catch (e) {
      merged = null;
    }
    if (!merged) {
      if (base) return askConflict(id, remote, interactive);
      toast("[ERROR] Couldn’t combine the two copies. Nothing was changed.");
      return Promise.resolve("later");
    }

    try {
      localStorage.setItem(SYNC_BACKUP_KEY, JSON.stringify(S));
    } catch (e) {}

    S = merged;
    persistRaw();
    toast("[SYSTEM] Combined the changes from both devices");
    render();
    return pushLocal(id, interactive, remote, true);
  }

  function reconcile(id, remote, interactive) {
    if (!valid(remote)) throw new Error("bad");

    remote = normalize(remote);

    var base = syncCfg().base || 0;
    var r = remote.updatedAt;
    var l = S.updatedAt || 0;

    if (r === l) {
      syncSet({ base: l, fileId: id });
      snapSave(S);
      return Promise.resolve();
    }

    var remoteChanged = r > base;
    var localChanged = l > base && !(base === 0 && pristine());

    if (remoteChanged && localChanged) {
      var sn = snapLoad();
      if (sn && sn.updatedAt === base) return mergeBoth(id, remote, sn, interactive);
      return askConflict(id, remote, interactive);
    }
    if (remoteChanged) {
      pullRemote(remote);
      return Promise.resolve();
    }
    if (localChanged) return pushLocal(id, interactive, remote);
    return Promise.resolve();
  }

  function syncRun(interactive, manual) {
    if (!syncOn) return Promise.resolve();

    if (syncBusy) {
      syncQueued = true;
      return Promise.resolve();
    }

    syncBusy = true;
    setSync("busy");

    return driveFind(interactive)
      .then(function (id) {
        if (!id) return pushLocal("", interactive);
        return driveRead(id, interactive).then(function (remote) {
          return reconcile(id, remote, interactive);
        });
      })
      .then(function (res) {
        if (res === "later") {
          setSync("need");
          return;
        }
        syncSet({ last: Date.now() });
        setSync("ok");
        if (manual) toast("[SYSTEM] Synced with Google Drive");
      })
      .catch(function (e) {
        var msg = e && e.message;
        setSync(msg === "need" ? "need" : "err");
        if (manual) {
          toast(
            msg === "need" || msg === "popup_closed" || msg === "popup_failed_to_open" || msg === "access_denied"
              ? "[ERROR] Google sign-in was cancelled or blocked"
              : msg === "offline"
                ? "[ERROR] No connection to Google"
                : "[ERROR] Sync failed (" + msg + ")"
          );
        }
      })
      .then(function () {
        syncBusy = false;
        if (syncQueued) {
          syncQueued = false;
          syncSoon();
        }
      });
  }

  function syncSoon() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      syncRun(false, false);
    }, 4000);
  }

  function syncCardHtml() {
    var c = syncCfg();
    var hasBackup = false;
    try {
      hasBackup = !!localStorage.getItem(SYNC_BACKUP_KEY);
    } catch (e) {}

    if (!syncOn) {
      return (
        '<div class="card">' +
          '<div class="lbl" style="margin-bottom: 8px">Google Drive sync</div>' +
          '<p class="mono" style="color: var(--tx2); font-size: 13px; margin-top: 0">' +
            "Keeps your progress the same on every device. Paste your Google OAuth Client ID, then connect. Do this once on each device." +
          "</p>" +
          '<div class="row">' +
            '<input id="gcid" type="text" placeholder="xxxx.apps.googleusercontent.com" value="' + String(c.cid || "").replace(/"/g, "") + '" style="flex: 1; min-width: 200px">' +
            '<button class="btn" id="gcon">Connect Google Drive</button>' +
          "</div>" +
        "</div>"
      );
    }

    return (
      '<div class="card">' +
        '<div class="lbl" style="margin-bottom: 8px">Google Drive sync</div>' +
        '<p class="mono" style="font-size: 13px; margin: 0 0 4px">Status: <b id="gstat">' + syncText() + "</b></p>" +
        '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 0 0 10px">Last sync: <span id="glast">' +
          (c.last ? new Date(c.last).toLocaleString() : "never") + "</span></p>" +
        '<p class="mono" style="color: var(--mu); font-size: 12px; margin: 0 0 10px">' +
          "Every change uploads to a hidden app folder in your Drive. Resetting or importing a backup also replaces the Drive copy." +
        "</p>" +
        '<div class="row">' +
          '<button class="btn" id="gnow">Sync now</button>' +
          '<button class="btn" id="gdis">Disconnect</button>' +
          '<button class="btn" id="gdrvundo">Restore Drive safety copy</button>' +
          (hasBackup ? '<button class="btn" id="gundo">Restore previous local copy</button>' : "") +
        "</div>" +
      "</div>"
    );
  }

  function bindSync() {
    var con = $("gcon");
    if (con) {
      con.onclick = function () {
        var cid = ($("gcid").value || "").trim();
        if (!/^[\w-]+\.apps\.googleusercontent\.com$/.test(cid)) {
          toast("[ERROR] That doesn’t look like a Google Client ID");
          return;
        }

        syncSet({ cid: cid, token: "", tokenExp: 0 });
        getToken(true)
          .then(function () {
            syncSet({ enabled: true, base: 0, fileId: "" });
            syncOn = true;
            setSync("busy");
            render();
            return syncRun(true, true);
          })
          .catch(function (e) {
            toast("[ERROR] Google sign-in failed (" + ((e && e.message) || "unknown") + ")");
          });
      };
    }

    var now = $("gnow");
    if (now) {
      now.onclick = function () {
        syncRun(true, true);
      };
    }

    var dis = $("gdis");
    if (dis) {
      dis.onclick = function () {
        syncSet({ enabled: false, token: "", tokenExp: 0, base: 0, fileId: "", last: 0 });
        syncOn = false;
        setSync("off");
        toast("[SYSTEM] Google Drive sync disconnected. Your Drive copy is kept.");
        render();
      };
    }

    var drv = $("gdrvundo");
    if (drv) {
      drv.onclick = function () {
        driveFind(true, SYNC_PREV)
          .then(function (pid) {
            if (!pid) {
              toast("[SYSTEM] No safety copy on Drive yet");
              return;
            }
            return driveRead(pid, true).then(function (data) {
              if (!valid(data)) {
                toast("[ERROR] The safety copy is not usable");
                return;
              }

              data = normalize(data);

              var d = openDialog(
                '<p class="mono">[ WARNING ] Replace your progress on every device with the Drive safety copy (Level ' +
                  data.level + ", saved " + new Date(data.updatedAt).toLocaleString() + ")?</p>" +
                '<div class="row">' +
                  '<button class="btn red" id="dy">Restore</button>' +
                  '<button class="btn" id="dn">Cancel</button>' +
                "</div>",
                false
              );

              $("dn").onclick = function () {
                d.close();
              };
              $("dy").onclick = function () {
                S = data;
                save();
                d.close();
                toast("[SYSTEM] Drive safety copy restored");
                render();
              };
            });
          })
          .catch(function () {
            toast("[ERROR] Couldn’t reach Google Drive. Tap Sync now first.");
          });
      };
    }

    var undo = $("gundo");
    if (undo) {
      undo.onclick = function () {
        var data = null;
        try {
          data = JSON.parse(localStorage.getItem(SYNC_BACKUP_KEY));
        } catch (e) {}

        if (!valid(data)) {
          toast("[ERROR] No usable local copy found");
          return;
        }

        data = normalize(data);

        var d = openDialog(
          '<p class="mono">[ WARNING ] Replace your current progress with the copy saved just before the last Drive download (Level ' + data.level + ")?</p>" +
          '<div class="row">' +
            '<button class="btn red" id="uy">Restore</button>' +
            '<button class="btn" id="un">Cancel</button>' +
          "</div>",
          false
        );

        $("un").onclick = function () {
          d.close();
        };
        $("uy").onclick = function () {
          S = data;
          save();
          d.close();
          toast("[SYSTEM] Previous local copy restored");
          render();
        };
      };
    }
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && syncOn) syncRun(false, false);
  });

  window.addEventListener("online", function () {
    if (syncOn) syncRun(false, false);
  });

  setInterval(function () {
    if (syncOn && !document.hidden) syncRun(false, false);
  }, 180000);

  function pageLabel(key, name) {
    if (key === "rebirth" && !S.rebirthOpen) return "???";
    if (key === "bosses" && !S.bossOpen) return "???";
    return name;
  }

  function updateRebirth() {
    if (S.rebirthOpen || S.level < REBIRTH_LEVEL) return;

    S.rebirthOpen = true;
    save();
    toast("[SYSTEM] Level " + REBIRTH_LEVEL + " reached. A new path has opened: Rebirth.");
    sfx("clear");
  }

  // A boss comes every Sunday. If the app wasn't opened on Sunday, it arrives the next time you open it.
  function autoBoss() {
    if (!S.bossOpen) return;
    var d = new Date();
    d.setDate(d.getDate() - d.getDay());
    var sunday = keyOf(d);

    if (!S.boss.auto) {
      S.boss.auto = sunday === today() ? "" : sunday;
      if (S.boss.auto) save();
      if (!(sunday === today())) return;
    }
    if (S.boss.cur || S.boss.auto >= sunday) return;

    S.boss.auto = sunday;
    summonBoss(BOSS_CATS[Math.floor(Math.random() * BOSS_CATS.length)]);
    save();
  }

  function updateBossUnlock() {
    if (S.bossOpen || S.level < BOSS_LEVEL) return;

    S.bossOpen = true;
    save();
    toast("[SYSTEM] Level " + BOSS_LEVEL + " reached. Boss Fights unlocked.");
    sfx("attr");
  }

  function rebirthPct() {
    return Math.min(S.rebirths, REBIRTH_MAX) * REBIRTH_PCT;
  }

  function rebirthChip() {
    return S.rebirths ? ' <span class="due" style="color: #FACC15">Reborn ×' + S.rebirths + " · +" + rebirthPct() + "% EXP</span>" : "";
  }

  function rebirthBlock() {
    if (S.level < REBIRTH_LEVEL) return "You need Level " + REBIRTH_LEVEL + " to be reborn (you are Level " + S.level + ").";
    if (S.boss.cur) return "Finish or clear your active boss before you are reborn.";
    return "";
  }

  function rebirthNow() {
    if (rebirthBlock()) return;

    var hc = hallCard("rebirth");
    hc.id = 100000 + (+S.year) * 100 + S.rebirths + 1;
    hallPush(hc);

    S.rebirths++;
    S.rebirthAt = today();

    S.level = 1;
    S.exp = 0;
    S.rank = "E";
    S.dungeons = [];
    S.soldiers = [];
    S.qCount = 0;
    S.qLog = [];
    S.hCount = 0;
    Object.keys(S.hDone).forEach(function (k) {
      S.hDone[k].forEach(function (e) {
        e.nc = 1;
        delete e.sid;
      });
    });
    S.quests.forEach(function (q) {
      if (q.done) q.noCount = true;
      delete q.sid;
    });
    ATTRS.forEach(function (a) {
      S.attrs[a[0]] = 1;
      S.aexp[a[0]] = 0;
    });

    toast("[REBIRTH] You have been reborn · Rebirth #" + S.rebirths);
    overlay("REBORN", "REBIRTH", "Rebirth #" + S.rebirths + " · +" + rebirthPct() + "% EXP");
    sfx("clear");
    save();
    render();
  }

  function confirmRebirth() {
    var block = rebirthBlock();
    if (block) {
      toast("[ERROR] " + block);
      return;
    }

    var d = openDialog(
      '<div class="stack">' +
        '<div class="lbl" style="color: #FACC15">[ REBIRTH ]</div>' +
        '<p class="mono" style="color: var(--tx2); font-size: 13px; margin: 0">' +
          "You will return to Level 1. This cannot be undone." +
        "</p>" +
        '<p class="mono" style="color: var(--bad); font-size: 13px; margin: 0">' +
          "Resets: main level and EXP, all attribute levels, rank (back to E), rank-up dungeons, normal shadow soldiers." +
        "</p>" +
        '<p class="mono" style="color: var(--ok); font-size: 13px; margin: 0">' +
          "Keeps: titles, elite shadows, streak, quests, dailies, money, stats and boss history." +
        "</p>" +
        '<p class="mono" style="color: #FACC15; font-size: 13px; margin: 0">' +
          "Gain: +" + REBIRTH_PCT + "% EXP permanently (you will have +" + (Math.min(S.rebirths + 1, REBIRTH_MAX) * REBIRTH_PCT) + "% from rebirths)." +
        "</p>" +
        '<div class="row">' +
          '<button class="btn red" id="rby">Be reborn</button>' +
          '<button class="btn" id="rbn">Cancel</button>' +
        "</div>" +
      "</div>",
      false
    );

    $("rbn").onclick = function () {
      d.close();
    };

    $("rby").onclick = function () {
      d.close();
      rebirthNow();
    };
  }

  function pageName(key) {
    return PAGES.filter(function (p) {
      return p[0] === key;
    })[0][1];
  }

  function subTabsHtml(h) {
    var grp = NAV.filter(function (n) {
      return n[2].length > 1 && n[2].indexOf(h) >= 0;
    })[0];
    if (!grp) return "";

    var tabs = grp[2].filter(function (k) {
      if (k === h) return true;
      if (k === "bosses") return S.bossOpen;
      if (k === "rebirth") return S.rebirthOpen;
      return true;
    });

    return (
      '<div class="subtabs">' +
        tabs.map(function (k) {
          return '<a href="#' + k + '" class="' + (k === h ? "on" : "") + (k === "rebirth" ? " gold" : "") + '">' + (k === "dungeons" ? "Dungeons" : pageName(k)) + "</a>";
        }).join("") +
      "</div>"
    );
  }

  function currentPage() {
    var h = (location.hash || "#dashboard").slice(1);
    if (h === "money") {
      mgmtTab = "money";
      h = "management";
    }
    return pages[h] ? h : "dashboard";
  }

  var clockBad = false;
  var SEEN_KEY = "soloSystem.seen";

  function clockBlocked() {
    if (!clockBad) return false;
    toast("[ERROR] Your device clock looks wrong. Fix the date and time to keep earning EXP.");
    sfx("error");
    return true;
  }

  function clockBanner() {
    return clockBad
      ? '<div class="card" style="border-color: var(--bad)"><div class="lbl" style="color: var(--bad)">[ CLOCK ]</div>' +
        '<p style="margin: 6px 0 0">Your device date or time does not match real time. EXP, penalties and day changes are paused until it is fixed.</p></div>'
      : "";
  }

  function clockCheck(serverMs) {
    var now = Date.now();
    var seen = 0;
    try {
      seen = +localStorage.getItem(SEEN_KEY) || 0;
    } catch (e) {}

    var bad = seen > 0 && now < seen - 5 * 60000;
    if (serverMs && Math.abs(serverMs - now) > 10 * 60000) bad = true;

    if (!bad) {
      try {
        localStorage.setItem(SEEN_KEY, String(Math.max(seen, now)));
      } catch (e) {}
    }

    if (bad !== clockBad) {
      clockBad = bad;
      if (S) render();
    }
  }

  function clockProbe() {
    clockCheck(0);
    try {
      fetch(location.pathname, { method: "HEAD", cache: "no-store" })
        .then(function (r) {
          var d = r.headers.get("Date");
          if (d && Date.parse(d)) clockCheck(Date.parse(d));
        })
        .catch(function () {});
    } catch (e) {}
  }

  // ---- System mission (assigned, not chosen) ----
  function misHash(str) {
    var h = 7;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return h;
  }

  function misOk(k) {
    if (k === "dy") return S.dailies.length > 0;
    if (k === "hb") return habitsOn(today()).length > 0;
    if (k === "food") return !!S.food.target;
    return true;
  }

  function misAmount(k, em) {
    if (k === "q") return em ? 2 : Math.min(5, 2 + Math.floor(S.level / 20));
    if (k === "dy") return Math.min(em ? 2 : 3, S.dailies.length) || 1;
    if (k === "hb") return Math.min(em ? 2 : 4, habitsOn(today()).length) || 1;
    if (k === "xp") return scaled(em ? 40 : 60);
    return 1;
  }

  function misMetric(k) {
    if (k === "q") return S.doneQ;
    if (k === "dy") return S.doneDy;
    if (k === "hb") return S.hCount;
    if (k === "wk") return S.wdays;
    if (k === "xp") return xlogDay().g;
    return S.food.paid[today()] ? 1 : 0;
  }

  function misText(k, n) {
    if (k === "q") return "Complete " + n + " quests";
    if (k === "dy") return "Complete " + n + " dailies";
    if (k === "hb") return "Complete " + n + " habits";
    if (k === "wk") return "Train: log a workout with 9 or more sets";
    if (k === "xp") return "Earn " + n + " EXP";
    return "Log your meals and claim the food reward";
  }

  function misPick(seed, avoid, pool0) {
    var pool = pool0.filter(function (k) { return k !== avoid && misOk(k); });
    if (!pool.length) pool = ["xp"];
    return pool[misHash(seed) % pool.length];
  }

  function misDelta(k, b) {
    var v = misMetric(k) - b;
    return v < 0 ? 0 : v;
  }

  function endOfDayMs() {
    var d = new Date();
    d.setHours(23, 59, 59, 0);
    return d.getTime();
  }

  // Only tasks the player can do right now, anywhere: never workouts or anything tied to a place or time.
  function emOptions() {
    var t = today();
    var out = [];
    var q = S.quests.filter(function (x) { return !x.done && availableToday(x); }).length;
    var dy = S.dailies.filter(function (d) { return !d.done && availableToday(d); }).length;
    var hb = habitsOn(t).filter(function (h) { return habitEntry(t, h.id) < 0; }).length;
    if (q >= 1) out.push({ k: "q", n: Math.min(2, q) });
    if (dy >= 1) out.push({ k: "dy", n: Math.min(2, dy) });
    if (hb >= 1) out.push({ k: "hb", n: Math.min(2, hb) });
    return out;
  }

  function emActive() {
    var E = S.mis && S.mis.em;
    return !!(E && E.on && !E.ok && !E.fail);
  }

  function emExpired() {
    return emActive() && Date.now() > S.mis.em.due;
  }

  function updateMission() {
    if (S.mis) S.mis = null;
    return;
  }

  function updateMissionOld() {
    if (clockBad) return;
    var t = today();
    var M = S.mis;
    var changed = false;

    // expire an emergency quest even if the day is rolling over
    if (M && emExpired()) {
      var pe = scaled(EM_PEN);
      M.em.fail = 1;
      lose(pe, true);
      toast("[EMERGENCY FAILED] -" + pe + " EXP");
      changed = true;
    }

    if (!M || M.d !== t) {
      var lf = 0;
      var st = M ? M.st : 0;
      if (M && M.d !== t && !S.mhist.some(function (x) { return x.d === M.d; })) {
        S.mhist.push({ d: M.d, ok: M.ok ? 1 : 0 });
        if (S.mhist.length > 60) S.mhist = S.mhist.slice(-60);
      }
      if (M && !M.ok) {
        if (!isRest(M.d)) {
          lf = scaled(MIS_PEN);
          lose(lf, true);
          st = 0;
          toast("[MISSION FAILED] -" + lf + " EXP");
        }
      }
      var avoid = M ? M.k : "";
      var k = misPick(t + "|m|" + S.rebirths, avoid, MIS_KINDS);
      M = S.mis = { d: t, k: k, n: misAmount(k, false), b: misMetric(k), ok: 0, st: st, lf: lf, seen: "", em: null };
      if (!S.emOff && misHash(t + "|e|" + S.rebirths) % 100 < EM_CHANCE) {
        var ek = misPick(t + "|ek|" + S.rebirths, "", ["q", "dy", "hb", "xp"]);
        M.em = { k: ek, n: misAmount(ek, true), b: 0, at: 8 + (misHash(t + "|h|" + S.rebirths) % 12), on: 0, due: 0, ok: 0, fail: 0, dead: 0, shown: 0 };
      }
      changed = true;
    }

    var E = M.em;
    if (E && S.emOff && !E.on) {
      M.em = E = null;
      changed = true;
    }
    if (E && !E.on && !E.ok && !E.fail && !E.dead) {
      var hr = new Date().getHours();
      if (hr >= E.at) {
        var opt = hr <= 20 ? emOptions() : [];
        if (opt.length) {
          var pk = opt[misHash(t + "|ep|" + S.rebirths) % opt.length];
          E.k = pk.k;
          E.n = pk.n;
          E.on = Date.now();
          E.due = Math.min(E.on + EM_HOURS * 36e5, endOfDayMs());
          E.b = misMetric(E.k);
        } else {
          E.dead = 1;
        }
        changed = true;
      }
    }

    if (!M.ok && misDelta(M.k, M.b) >= M.n) {
      M.ok = 1;
      M.st++;
      var r = scaled(MIS_REWARD);
      gain(r);
      toast("[MISSION CLEAR] +" + r + " EXP · streak " + M.st);
      if (M.st % 7 === 0) {
        var bb = scaled(MIS_BONUS7);
        gain(bb);
        toast("[MISSION STREAK] " + M.st + " days · +" + bb + " EXP");
      }
      changed = true;
    }

    if (E && E.on && !E.ok && !E.fail && misDelta(E.k, E.b) >= E.n) {
      E.ok = 1;
      var er = scaled(EM_REWARD);
      gain(er);
      toast("[EMERGENCY CLEAR] +" + er + " EXP");
      changed = true;
    }

    if (changed) save();
    if (M.seen !== M.d || (E && E.on && !E.ok && !E.fail && !E.shown)) setTimeout(missionAnnounce, 80);
  }

  function missionAnnounce() {
    var M = S.mis;
    var dlg = $("dlg");
    if (!M || clockBad) return;
    if (dlg.open || hallIntro || document.getElementById("boot") || $("lv").classList.contains("on")) {
      setTimeout(missionAnnounce, 700);
      return;
    }
    var E = M.em;
    if (E && E.on && !E.ok && !E.fail && !E.shown) {
      E.shown = 1;
      save();
      var dt = new Date(E.due);
      var dd = openDialog(
        '<p class="mono" style="color: #F87171; font-size: 18px; margin: 0 0 8px">[ EMERGENCY QUEST ]</p>' +
        '<p class="mono" style="margin: 0 0 8px"><b>' + misText(E.k, E.n) + "</b></p>" +
        '<p class="mono" style="font-size: 13px; color: var(--tx2); margin: 0 0 14px">Time limit: until ' + pad2(dt.getHours()) + ":" + pad2(dt.getMinutes()) +
        ". Reward +" + scaled(EM_REWARD) + " EXP. Failure: -" + scaled(EM_PEN) + " EXP.</p>" +
        '<div class="row"><button class="btn" id="msok">Accept</button></div>',
        false
      );
      $("msok").onclick = function () { dd.close(); };
      return;
    }
    if (M.seen !== M.d) {
      M.seen = M.d;
      save();
      var d2 = openDialog(
        '<p class="mono" style="color: #F87171; font-size: 18px; margin: 0 0 8px">[ DAILY MISSION ]</p>' +
        (M.lf ? '<p class="mono" style="font-size: 13px; color: #F87171; margin: 0 0 8px">Yesterday\'s mission was not completed: -' + M.lf + " EXP.</p>" : "") +
        '<p class="mono" style="margin: 0 0 8px"><b>' + misText(M.k, M.n) + "</b></p>" +
        '<p class="mono" style="font-size: 13px; color: var(--tx2); margin: 0 0 14px">Assigned by the System. Complete it before midnight. Reward +' + scaled(MIS_REWARD) +
        " EXP. Failure: -" + scaled(MIS_PEN) + " EXP. There is no way to skip it.</p>" +
        '<div class="row"><button class="btn" id="msok">Accept</button></div>',
        false
      );
      $("msok").onclick = function () { d2.close(); };
    }
  }

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function missionCardHtml() {
    return "";
  }

  function missionCardHtmlOld() {
    var M = S.mis;
    if (!M || M.d !== today()) return "";
    var dl = misDelta(M.k, M.b);
    var pct = Math.min(100, Math.round((Math.min(dl, M.n) / M.n) * 100));
    var left = Math.max(0, endOfDayMs() - Date.now());
    var lh = Math.floor(left / 36e5);
    var lm = Math.floor((left % 36e5) / 6e4);
    var h =
      '<div class="card mis-card' + (M.ok ? " ok" : "") + '">' +
        '<div class="td-h"><span class="lbl">System mission</span>' +
        (M.st ? '<b class="mono">Streak ' + M.st + "</b>" : "") + "</div>" +
        (M.lf ? '<div class="mis-lf mono">Yesterday\'s mission failed: -' + M.lf + " EXP</div>" : "") +
        '<div class="mis-t">' + misText(M.k, M.n) + "</div>" +
        '<div class="bar"><i style="width: ' + (M.ok ? 100 : pct) + '%"></i></div>' +
        '<div class="mono mis-s">' +
          (M.ok
            ? "CLEARED · +" + scaled(MIS_REWARD) + " EXP"
            : Math.min(dl, M.n) + " / " + M.n + " · " + lh + "h " + lm + "m left · fail: -" + scaled(MIS_PEN) + " EXP") +
        "</div>";
    var E = M.em;
    if (E && E.on) {
      var ed = misDelta(E.k, E.b);
      var dt = new Date(E.due);
      h += '<div class="mis-em">';
      if (E.ok) h += '<span class="mono">EMERGENCY CLEARED · +' + scaled(EM_REWARD) + " EXP</span>";
      else if (E.fail) h += '<span class="mono" style="color: #F87171">EMERGENCY FAILED · -' + scaled(EM_PEN) + " EXP</span>";
      else {
        h += '<b class="mono" style="color: #F87171">EMERGENCY</b> ' + misText(E.k, E.n) + ' <span class="mono">' + Math.min(ed, E.n) + " / " + E.n +
          " · before " + pad2(dt.getHours()) + ":" + pad2(dt.getMinutes()) + " · +" + scaled(EM_REWARD) + " / -" + scaled(EM_PEN) + " EXP</span>";
      }
      h += "</div>";
    }
    return h + "</div>";
  }

  function render() {
    checkNewYear();
    if (!clockBad) rollDay();
    resetRecurring();
    resetHabitSubs();
    checkOverdue();
    updateWorkoutXp();
    updateMission();
    spRoll();
    evaluateBoss();
    ensureTrial();
    updateTrials();
    updateTitles();
    updateMilestones();
    updateStreakMilestones();
    updateElites();
    updateRebirth();
    updateBossUnlock();
    autoBoss();

    var h = currentPage();

    $("nav").innerHTML = NAV.map(function (n) {
      var on = n[2].indexOf(h) >= 0;
      var badge = n[0] === "attributes" && ariseBadge() ? ' <span class="nb">' + ariseBadge() + "</span>" : "";
      return '<a href="#' + n[0] + '" class="' + (on ? "on" : "") + (n[3] ? " " + n[3] : "") + '">' + n[1] + badge + "</a>";
    }).join("");

    $("title").textContent = pageLabel(h, PAGES.find(function (p) {
      return p[0] === h;
    })[1]);

    $("view").innerHTML = subTabsHtml(h) + pages[h]();
    $("view").className = "p-" + h;

    $("sName").textContent = S.name;
    $("sRank").textContent = "Rank " + rank() + (wornTitle() ? " · " + wornTitle().name : "");
    $("sAv").textContent = S.av || S.name.charAt(0).toUpperCase();
    $("tLv").textContent = S.level;
    $("tExp").textContent = S.exp + "/" + need(S.level);
    $("side").classList.remove("open");

    wire();
    var wkHost = $("wk");
    if (wkHost && window.WorkoutUI) window.WorkoutUI.mount(wkHost, S, workoutSaved);
    var muHost = $("mu");
    if (muHost && window.MuscleUI) window.MuscleUI.mount(muHost, S);
    updateBossCountdown();
    tickTimer();
    flashId = null;
  }

  function valid(d) {
    return !!(
      d &&
      typeof d === "object" &&
      typeof d.level === "number" &&
      d.level >= 1 &&
      typeof d.exp === "number" &&
      d.attrs &&
      typeof d.attrs === "object" &&
      Array.isArray(d.quests) &&
      d.quests.every(function (q) {
        if (!q || !DIFF[q.d]) return false;
        var list = attrList(q);
        return list.length > 0 && list.every(isAttr);
      })
    );
  }

  function onEach(root, selector, fn) {
    root.querySelectorAll(selector).forEach(function (el) {
      el.onclick = function () {
        fn(el);
      };
    });
  }

  function wire() {
    var v = $("view");

    onEach(v, "[data-fview]", function (b) {
      foodView = b.dataset.fview;
      foodForm = null;
      sfx("tick");
      render();
    });

    onEach(v, "[data-fdate]", function (b) {
      var d = foodDate || today();
      var p = d.split("-");
      var nd = new Date(+p[0], +p[1] - 1, +p[2] + +b.dataset.fdate);
      var key = keyOf(nd);
      if (key > today()) return;
      foodDate = key === today() ? "" : key;
      sfx("tick");
      render();
    });

    onEach(v, "[data-fnew]", function () {
      foodForm = foodForm && !foodForm.id ? null : { id: 0, n: "", cal: "", p: "", c: "" };
      sfx("tick");
      render();
    });

    onEach(v, "[data-fedit]", function (b) {
      var f = S.food.foods.filter(function (x) { return x.id === +b.dataset.fedit; })[0];
      if (!f) return;
      foodForm = { id: f.id, n: f.n, cal: f.cal, p: f.p, c: f.c };
      sfx("tick");
      render();
    });

    onEach(v, "[data-fcancel]", function () {
      foodForm = null;
      render();
    });

    onEach(v, "[data-fsave]", function (b) {
      foodSaveForm(b.dataset.fsave);
    });

    onEach(v, "[data-fpick]", function (b) {
      var id = +b.dataset.fpick;
      if (foodSel[id]) delete foodSel[id];
      else foodSel[id] = 1;
      sfx("tick");
      render();
    });

    onEach(v, "[data-fselq]", function (b) {
      var p = b.dataset.fselq.split(":");
      var id = +p[0];
      var d = +p[1];
      if (!foodSel[id]) return;
      if (d === 0) delete foodSel[id];
      else foodSel[id] = Math.min(20, Math.max(0.5, foodSel[id] + (d > 0 ? 0.5 : -0.5)));
      sfx("tick");
      render();
    });

    onEach(v, "[data-fselclear]", function () {
      foodSel = {};
      sfx("undo");
      render();
    });

    onEach(v, "[data-fselgo]", function () {
      var n = 0;
      Object.keys(foodSel).forEach(function (id) {
        var f = S.food.foods.filter(function (x) { return x.id === +id; })[0];
        if (f) {
          foodAddEntry(f, foodSel[id]);
          n++;
        }
      });
      foodSel = {};
      if (!n) return render();
      toast("[SYSTEM] Meal logged · " + n + (n === 1 ? " food" : " foods"));
      sfx("accept");
      save();
      render();
    });

    onEach(v, "[data-fq]", function (b) {
      var p = b.dataset.fq.split(":");
      var date = foodDate || today();
      var e = foodLog(date).filter(function (x) { return x.id === +p[0]; })[0];
      if (!e) return;
      e.q = Math.round((e.q + (+p[1] > 0 ? 0.5 : -0.5)) * 100) / 100;
      if (e.q < 0.5) e.q = 0.5;
      if (e.q > 20) e.q = 20;
      sfx("tick");
      save();
      render();
    });

    onEach(v, "[data-fdel]", function (b) {
      var date = foodDate || today();
      S.food.log[date] = foodLog(date).filter(function (x) { return x.id !== +b.dataset.fdel; });
      if (!S.food.log[date].length) delete S.food.log[date];
      sfx("undo");
      save();
      render();
    });

    onEach(v, "[data-fremove]", function (b) {
      var f = S.food.foods.filter(function (x) { return x.id === +b.dataset.fremove; })[0];
      if (f && confirm("Delete \u201c" + f.n + "\u201d from your saved foods? Meals already logged are kept.")) {
        S.food.foods = S.food.foods.filter(function (x) { return x !== f; });
        delete foodSel[f.id];
        save();
        render();
      }
    });

    onEach(v, "[data-fclaim]", function (b) {
      var d = b.dataset.fclaim;
      if (S.food.paid[d] || !foodMet(d)) return;
      if (clockBlocked()) return;
      var fxp = scaled(FOOD_XP);
      S.food.paid[d] = fxp;
      var ups = gain(fxp);
      toast("[SYSTEM] Food goals met · +" + fxp + " EXP");
      sfx(ups ? "clear" : "accept");
      save();
      render();
    });

    onEach(v, "[data-funclaim]", function (b) {
      var d = b.dataset.funclaim;
      var xp = S.food.paid[d];
      if (!xp) return;
      delete S.food.paid[d];
      lose(xp);
      toast("[SYSTEM] Food reward undone · -" + xp + " EXP");
      sfx("undo");
      save();
      render();
    });

    onEach(v, "[data-fcalc]", function () {
      var pf = {
        sex: $("fcS").value === "f" ? "f" : "m",
        age: parseFloat($("fcA").value),
        h: parseFloat($("fcH").value),
        w: parseFloat($("fcW").value),
        act: parseFloat($("fcAct").value),
        goal: $("fcG").value
      };
      if (!(pf.age >= 14 && pf.age <= 100)) return toast("[ERROR] Enter an age between 14 and 100.");
      if (!(pf.h >= 100 && pf.h <= 250)) return toast("[ERROR] Enter your height in cm (100 to 250).");
      if (!(pf.w >= 25 && pf.w <= 300)) return toast("[ERROR] Enter your weight in kg (25 to 300).");
      S.food.profile = pf;
      var r = foodCalc(pf);
      S.food.target = { cal: r.cal, p: r.p, c: r.c, fat: r.fat };
      toast("[SYSTEM] Targets saved: " + r.cal + " kcal · " + r.p + " g protein · " + r.c + " g carbs");
      sfx("accept");
      save();
      render();
    });

    onEach(v, "[data-tdgo]", function (b) {
      mgGoto = b.dataset.tdgo;
      sfx("tick");
      location.hash = "#management";
    });

    onEach(v, "[data-mgopen]", function (b) {
      mgmtTab = b.dataset.mgopen;
      hbHome();
      sfx("tick");
      render();
    });

    onEach(v, "#goalAdd", function () { goalAdd(); });
    onEach(v, "#spGo", function () { spBegin(); });
    onEach(v, "#spChg", function () { spChange(); });
    onEach(v, "[data-sp]", function (b) {
      var a = b.dataset.sp;
      if (a === "use") spUse();
      else spAnswer(a === "yes");
    });
    onEach(v, "[data-regbk]", function () { exportBackup(); });
    onEach(v, "#lyd", function () { exportLastYear(); });
    v.querySelectorAll("[data-goal]").forEach(function (c) {
      c.onchange = function () {
        var g = S.goals.items.filter(function (x) { return x.id === +c.dataset.goal; })[0];
        if (!g) return;
        g.d = c.checked ? 1 : 0;
        save();
        render();
      };
    });
    onEach(v, "[data-goaldel]", function (b) {
      S.goals.items = S.goals.items.filter(function (x) { return x.id !== +b.dataset.goaldel; });
      save();
      render();
    });
    onEach(v, "#skTAdd", function () { skAddTree(); });
    onEach(v, "[data-skfold]", function (b) { skClosed[b.dataset.skfold] = !skClosed[b.dataset.skfold]; render(); });
    onEach(v, "[data-skpin]", function (b) {
      var a = b.dataset.skpin.split(":");
      var t = skTree(a[0]);
      var n = t && skNode(t, a[1]);
      if (!n) return;
      n.f = n.f ? 0 : 1;
      save();
      render();
    });
    v.querySelectorAll(".sk-c").forEach(function (i) { i.onchange = function () { skSetCur(i.dataset.skc, i.value); }; });
    onEach(v, "[data-sktree]", function (b) { skSelTree = +b.dataset.sktree; skSel = ""; skAdd = 0; skEdit = ""; render(); });
    onEach(v, "[data-sknew]", function () { skNewOpen = !skNewOpen; render(); });
    onEach(v, "[data-skmode]", function (b) { skMode = b.dataset.skmode; render(); });
    onEach(v, "[data-skclose]", function () { skSel = ""; render(); });
    skBind(v);
    onEach(v, "[data-skopen]", function (b) { skAdd = +b.dataset.skopen; render(); });
    onEach(v, "[data-skcancel]", function () { skAdd = 0; skEdit = ""; skRen = 0; render(); });
    onEach(v, "[data-skren]", function (b) { skRen = +b.dataset.skren; skAdd = 0; render(); });
    onEach(v, "[data-skrsave]", function (b) { skRenameTree(b.dataset.skrsave); });
    onEach(v, "[data-skgo]", function (b) { skAddNode(b.dataset.skgo); });
    onEach(v, "[data-skm]", function (b) { skMaster(b.dataset.skm); });
    onEach(v, "[data-sku]", function (b) { skUnmaster(b.dataset.sku); });
    onEach(v, "[data-skedit]", function (b) { skEdit = b.dataset.skedit; skMode = "list"; render(); });
    onEach(v, "[data-sksave]", function (b) { skSaveEdit(b.dataset.sksave); });
    onEach(v, "[data-skdel]", function (b) { skDelNode(b.dataset.skdel); });
    onEach(v, "[data-skdelt]", function (b) {
      var t = skTree(b.dataset.skdelt);
      if (!t || !confirm("Delete the whole " + t.n + " tree?")) return;
      S.trees = S.trees.filter(function (x) { return x !== t; });
      skAdd = 0;
      skSel = "";
      skSelTree = 0;
      save();
      render();
    });
    onEach(v, "#shpAdd", function () { shopAdd(); });
    onEach(v, "[data-shpbuy]", function (b) { shopBuy(b.dataset.shpbuy); });
    onEach(v, "[data-shpedit]", function (b) { shopEdit = +b.dataset.shpedit; render(); });
    onEach(v, "[data-shpcancel]", function () { shopEdit = 0; render(); });
    onEach(v, "[data-shpsave]", function (b) { shopSaveEdit(b.dataset.shpsave); });
    onEach(v, "[data-shpref]", function (b) { shopRefund(b.dataset.shpref); });
    onEach(v, "[data-shpdel]", function (b) {
      var it = shopFind(b.dataset.shpdel);
      if (!it || !confirm("Remove " + it.n + " from the shop?")) return;
      S.shop = S.shop.filter(function (x) { return x !== it; });
      save();
      render();
    });

    onEach(v, "[data-mgback]", function () {
      mgmtTab = "";
      hbHome();
      sfx("tick");
      if (location.hash === "#money") location.hash = "#management";
      else render();
    });

    onEach(v, "[data-hbtoggle]", function (b) {
      toggleHabit(+b.dataset.hbtoggle, b.dataset.hbd);
    });

    onEach(v, "[data-hbdel]", function (b) {
      var h = findHabit(+b.dataset.hbdel);
      if (h && confirm("Remove the habit \u201c" + h.t + "\u201d? Habits you already finished still count toward your next soldier.")) {
        removeHabit(h.id);
        render();
      }
    });

    onEach(v, "[data-hbday]", function (b) {
      hbSel = b.dataset.hbday === today() ? null : b.dataset.hbday;
      sfx("tick");
      render();
    });

    onEach(v, "[data-hbmo]", function (b) {
      var t = new Date();
      var m = hbMonth || { y: t.getFullYear(), m: t.getMonth() };
      var step = +b.dataset.hbmo;
      if (!step) {
        hbMonth = null;
        hbSel = null;
      } else {
        var n = new Date(m.y, m.m + step, 1);
        hbMonth = { y: n.getFullYear(), m: n.getMonth() };
      }
      sfx("tick");
      render();
    });

    onEach(v, "[data-hbslot]", function (b) {
      hbSlot = b.dataset.hbslot;
      hbAdd = hbEdit = null;
      sfx("tick");
      render();
    });

    onEach(v, "[data-hbslotadd]", function (b) {
      hbSlot = b.dataset.hbslotadd;
      hbAdd = hbSlot;
      hbEdit = null;
      sfx("tick");
      render();
    });

    onEach(v, "[data-hbslotback]", function () {
      hbSlot = null;
      hbAdd = hbEdit = null;
      sfx("tick");
      render();
    });

    onEach(v, "[data-hbadd]", function (b) {
      hbAdd = hbAdd === b.dataset.hbadd ? null : b.dataset.hbadd;
      hbEdit = null;
      sfx("tick");
      render();
    });

    onEach(v, "[data-hbmv]", function (b) {
      var parts = b.dataset.hbmv.split(":");
      var id = +parts[0], dir = +parts[1];
      var h = S.habits.filter(function (x) { return x.id === id; })[0];
      if (!h) return;
      var list = habitsOn(b.dataset.hbd, h.slot);
      var j = list.indexOf(h) + dir;
      if (j < 0 || j >= list.length) return;
      var a = S.habits.indexOf(h), c = S.habits.indexOf(list[j]);
      S.habits[a] = list[j];
      S.habits[c] = h;
      save();
      sfx("tick");
      render();
    });

    onEach(v, "[data-hbedit]", function (b) {
      hbAdd = null;
      hbEdit = +b.dataset.hbedit;
      sfx("tick");
      render();
    });

    onEach(v, "[data-hbcancel]", function () {
      hbAdd = hbEdit = null;
      render();
    });

    onEach(v, "[data-hbsave]", function (b) {
      var inp = $("hbIn");
      if (!inp) return;
      if (!inp.value.trim()) {
        inp.focus();
        return;
      }
      var f = v.querySelector('input[name="hbf"]:checked');
      var freq = f ? f.value : "daily";
      var days = Array.prototype.map.call(v.querySelectorAll(".hb-days input:checked"), function (i) {
        return +i.value;
      });
      if (freq === "weekly" && !days.length) {
        toast("[ERROR] Pick at least one day for a weekly habit");
        return;
      }
      var id = b.dataset.hbid ? +b.dataset.hbid : 0;
      var ok = id ? editHabit(id, inp.value, $("hbSubs").value, freq, days) : addHabit(b.dataset.hbsave, inp.value, $("hbSubs").value, freq, days);
      if (ok) {
        hbAdd = hbEdit = null;
        sfx("tick");
        render();
      }
    });

    v.querySelectorAll('input[name="hbf"]').forEach(function (r) {
      r.onchange = function () {
        var on = v.querySelector('input[name="hbf"]:checked');
        var box = v.querySelector(".hb-days");
        if (box) box.hidden = !on || on.value !== "weekly";
      };
    });

    v.querySelectorAll("[data-hbsub]").forEach(function (c) {
      c.onchange = function () {
        var p = c.dataset.hbsub.split(":");
        var h = findHabit(+p[0]);
        if (!h || !h.subs[+p[1]]) return;
        h.subs[+p[1]].done = c.checked;
        h.subDay = today();
        sfx("step");
        if (c.checked && h.subs.every(function (s) { return s.done; }) && habitEntry(today(), h.id) < 0) {
          toggleHabit(h.id, today());
          return;
        }
        save();
        render();
      };
    });

    var hbIn = $("hbIn");
    if (hbIn) {
      hbIn.focus();
      hbIn.onkeydown = function (ev) {
        if (ev.key === "Enter") {
          ev.preventDefault();
          var sv = v.querySelector("[data-hbsave]");
          if (sv) sv.click();
        } else if (ev.key === "Escape") {
          hbAdd = hbEdit = null;
          render();
        }
      };
    }

    onEach(v, "[data-dydone]", function (b) {
      completeDaily(+b.dataset.dydone);
    });

    onEach(v, "[data-dyundo]", function (b) {
      undoDaily(+b.dataset.dyundo);
    });

    onEach(v, "[data-arise]", function (b) {
      ariseView = b.dataset.arise === "main" ? "main" : "normal";
      sfx("tick");
      render();
    });

    onEach(v, "[data-xtr]", function (b) {
      openExtract(b.dataset.xtr);
    });

    onEach(v, "[data-sdname]", function (b) {
      openSoldier(+b.dataset.sdname);
    });

    onEach(v, "[data-sdmore]", function () {
      ariseShown += SOLDIER_PAGE;
      render();
    });

    onEach(v, "[data-twear]", function (b) {
      wearTitle(b.dataset.twear);
    });

    var edd = $("edd");
    if (edd) {
      edd.onchange = function () {
        if (!edd.value) return;
        editDay = edd.value;
        render();
      };
    }

    onEach(v, "[data-edstep]", function (b) {
      editDay = dayKeyAdd(editDay, +b.dataset.edstep);
      sfx("tick");
      render();
    });

    onEach(v, "[data-edgo]", function (b) {
      editDay = b.dataset.edgo;
      sfx("tick");
      render();
    });

    onEach(v, "[data-hmday]", function (b) {
      editDay = b.dataset.hmday;
      sfx("tick");
      render();

      var ed = $("dayEd");
      if (ed && ed.scrollIntoView) ed.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });

    onEach(v, "[data-pdone]", function (b) {
      pastDaily(editDay, b.dataset.pdone, true);
    });

    onEach(v, "[data-pundo]", function (b) {
      pastDaily(editDay, b.dataset.pundo, false);
    });

    var resBtn = $("edresb");
    if (resBtn) {
      resBtn.onclick = function () {
        var cats = Array.prototype.map.call($("edres").querySelectorAll("input:checked"), function (c) {
          return c.value;
        });
        var needN = +resBtn.dataset.need;

        if (cats.length !== needN) {
          toast("[ERROR] Tick exactly " + needN + " daily" + (needN === 1 ? "" : "s"));
          return;
        }

        resolveDay(editDay, cats);
      };
    }

    var restBtn = $("dyrest");
    if (restBtn) restBtn.onclick = toggleRest;

    var bkNow = $("bkn");
    if (bkNow) bkNow.onclick = exportBackup;

    var bkLater = $("bkl");
    if (bkLater) {
      bkLater.onclick = function () {
        S.backup.snooze = Date.now() + BACKUP_SNOOZE_DAYS * DAY_MS;
        save();
        render();
      };
    }

    onEach(v, "[data-dyedit]", function (b) {
      editDaily(+b.dataset.dyedit);
    });

    onEach(v, "[data-dydel]", function (b) {
      S.dailies = S.dailies.filter(function (d) {
        return d.id !== +b.dataset.dydel;
      });
      save();
      render();
    });

    onEach(v, "[data-done]", function (b) {
      complete(+b.dataset.done);
    });

    onEach(v, "[data-undo]", function (b) {
      undo(+b.dataset.undo);
    });

    onEach(v, "[data-del]", function (b) {
      S.quests = S.quests.filter(function (q) {
        return q.id !== +b.dataset.del;
      });
      save();
      render();
    });

    onEach(v, "[data-qedit]", function (b) {
      editQuest(+b.dataset.qedit);
    });

    onEach(v, "[data-qup]", function (b) {
      moveQuest(+b.dataset.qup, -1);
    });

    onEach(v, "[data-qdown]", function (b) {
      moveQuest(+b.dataset.qdown, 1);
    });

    onEach(v, "[data-filter]", function (b) {
      tagFilter = b.dataset.filter || null;
      sfx("tick");
      if (currentPage() === "quests") render();
      else location.hash = "#quests";
    });

    onEach(v, "[data-tstart]", function (b) {
      openTimer(b.dataset.tstart);
    });

    onEach(v, "[data-tlog]", function (b) {
      openLog(b.dataset.tlog);
    });

    onEach(v, "[data-tpause]", pauseTimer);
    onEach(v, "[data-tresume]", resumeTimer);
    onEach(v, "[data-tstop]", stopTimer);
    onEach(v, "[data-tcancel]", discardTimer);

    onEach(v, "[data-sundo]", function (b) {
      undoSession(+b.dataset.sundo);
    });

    onEach(v, "[data-goboss]", function () {
      sfx("tick");
      location.hash = "#bosses";
    });

    onEach(v, "[data-qtab]", function (b) {
      questTab = b.dataset.qtab;
      sfx("tick");
      render();
    });

    onEach(v, "[data-dclear]", function (b) {
      clearDungeon(+b.dataset.dclear);
    });

    onEach(v, "[data-dundo]", function (b) {
      undoDungeon(+b.dataset.dundo);
    });

    v.querySelectorAll("[data-sub]").forEach(function (c) {
      c.onchange = function () {
        var p = c.dataset.sub.split(":");
        var q = findQuest(+p[0]);
        if (!q || !q.subs[+p[1]]) return;
        q.subs[+p[1]].done = c.checked;
        if (isRecurring(q)) q.subDay = today();
        sfx("step");
        save();
        render();
      };
    });

    v.querySelectorAll("details[data-fold]").forEach(function (el) {
      el.ontoggle = function () {
        foldOpen[el.dataset.fold] = el.open;
      };
    });

    onEach(v, "[data-mmove]", function (b) {
      moneyMonth = shiftMonth(moneyMonth || today().slice(0, 7), +b.dataset.mmove);
      sfx("tick");
      render();
    });

    onEach(v, "[data-mnow]", function () {
      moneyMonth = null;
      sfx("tick");
      render();
    });

    onEach(v, "[data-mfilter]", function (b) {
      moneyFilter = b.dataset.mfilter;
      sfx("tick");
      render();
    });

    onEach(v, "[data-medit]", function (b) {
      editMoney(+b.dataset.medit);
    });

    onEach(v, "[data-mdel]", function (b) {
      confirmDeleteMoney(+b.dataset.mdel);
    });

    onEach(v, "[data-mwallet]", function (b) {
      moneyWallet = b.dataset.mwallet;
      sfx("tick");
      render();
    });

    wireMoneyType("mt", "mc", "ml_", "mwl");

    var moneyForm = $("mf");
    if (moneyForm) {
      moneyForm.onsubmit = function (e) {
        e.preventDefault();

        var tx = readMoney("m");
        if (!tx) return;

        S.money.tx.push({ id: S.money.next++, type: tx.type, w: tx.w, c: tx.c, cat: tx.cat, note: tx.note, date: tx.date });

        var ymNew = tx.date.slice(0, 7);
        moneyMonth = ymNew === today().slice(0, 7) ? null : ymNew;

        sfx("tick");
        save();
        toast("[SYSTEM] " + typeName(tx.type) + " logged · " + fmt(tx.c));
        budgetWarn(tx);
        render();
      };
    }

    var budgetForm = $("bf");
    if (budgetForm) {
      budgetForm.onsubmit = function (e) {
        e.preventDefault();

        var name = $("bc").value.trim().slice(0, 20);
        var key = name ? name.toLowerCase() : "*";
        var c = Math.round(parseFloat($("ba").value) * 100);

        if (!(c > 0) || c > 1e11) {
          toast("[ERROR] Enter a limit greater than 0");
          return;
        }

        var cur = S.money.budgets[key];
        S.money.budgets[key] = {
          name: key === "*" ? "All spending" : cur ? cur.name : name,
          c: c,
          since: cur && cur.c === c ? cur.since : today().slice(0, 7)
        };

        sfx("tick");
        save();
        toast("[SYSTEM] Budget set · " + S.money.budgets[key].name + " · " + fmt(c) + " / month");
        render();
      };
    }

    onEach(v, "[data-bdel]", function (b) {
      delete S.money.budgets[b.dataset.bdel];
      sfx("undo");
      save();
      render();
    });

    var balForm = $("mbal");
    if (balForm) {
      balForm.onsubmit = function (e) {
        e.preventDefault();

        var next = {};

        for (var i = 0; i < WALLETS.length; i++) {
          var key = WALLETS[i][0];
          var raw = $("mb_" + key).value.trim();
          if (raw === "") continue;

          var c = Math.round(parseFloat(raw) * 100);
          if (!isFinite(c) || Math.abs(c) > 1e11) {
            toast("[ERROR] " + WALLETS[i][1] + ": enter a valid amount");
            return;
          }

          next[key] = c;
        }

        Object.keys(next).forEach(function (key) {
          S.money.open[key] = next[key] - walletFlow(key);
        });

        var sym = $("mcur").value.trim().slice(0, 4);
        if (sym) S.money.cur = sym;

        save();
        toast("[SYSTEM] Money updated");
        render();
      };
    }

    var rebirthBtn = $("rbgo");
    if (rebirthBtn) rebirthBtn.onclick = confirmRebirth;

    var summon = $("bsum");
    if (summon) {
      summon.onclick = openSummon;
    }

    var starter = $("dyst");
    if (starter) {
      starter.onclick = loadStarter;
    }

    var dyForm = $("dyf");
    if (dyForm) {
      var dyCat = $("dyc");
      var dyGoal = $("dyg");
      var dyMode = $("dym");
      var syncGoal = function () {
        var wealth = dyCat.value === "wlt";
        if (wealth) dyMode.value = "check";
        dyMode.disabled = wealth;

        var timer = dyMode.value === "timer";
        dyGoal.disabled = !timer;
        dyGoal.style.display = timer ? "" : "none";
        if (!timer) dyGoal.value = "";
      };
      dyCat.onchange = syncGoal;
      dyMode.onchange = syncGoal;
      syncGoal();
      wireRep("dyr", "dyd", null);

      dyForm.onsubmit = function (e) {
        e.preventDefault();

        var cat = $("dyc").value;
        var title = $("dyt").value.trim();

        if (S.dailies.length >= DAILY_MAX) {
          toast("[ERROR] All " + DAILY_MAX + " daily slots are in use");
          return;
        }

        if (
          S.dailies.some(function (d) {
            return d.c === cat;
          })
        ) {
          toast("[ERROR] " + attrName(cat) + " already has a daily task");
          return;
        }

        if (!title) {
          toast("[ERROR] Daily needs a name");
          return;
        }

        var timerMode = cat !== "wlt" && $("dym").value === "timer";
        var goal = timerMode ? Math.max(0, Math.min(600, parseInt($("dyg").value, 10) || 0)) : 0;
        var nd = { id: S.nextDy++, c: cat, t: title, o: $("dyo").value.trim(), mode: timerMode ? "timer" : "check", done: false };
        if (goal) nd.goal = goal;

        nd.rep = "daily";
        if ($("dyr").value === "weekly") {
          var picked = chosenDays($("dyd"));
          if (!picked.length) {
            toast("[ERROR] Pick at least one day");
            return;
          }
          if (picked.length < 7) {
            nd.rep = "weekly";
            nd.days = picked;
          }
        }

        S.dailies.push(nd);
        sfx("tick");
        save();
        render();
      };
    }

    var form = $("qf");
    if (form) {
      wireTags(form);
      wireRep("qrep", "qdays", "qduew");

      form.onsubmit = function (e) {
        e.preventDefault();

        var chosen = chosenAttrs(form);
        if (!chosen.length) {
          toast("[ERROR] Choose at least one attribute");
          return;
        }

        var title = $("qt").value.trim();
        if (!title) {
          toast("[ERROR] Quest needs a name");
          return;
        }

        var kind = $("qrep").value;
        var days = kind === "weekly" ? chosenDays($("qdays")) : [];
        if (kind === "weekly" && !days.length) {
          toast("[ERROR] Pick at least one day of the week");
          return;
        }

        var nq = {
          id: S.next++,
          t: title,
          desc: $("qdesc").value.trim(),
          d: $("qd").value,
          a: chosen,
          tags: parseTags($("qg").value),
          rep: kind,
          due: kind === "once" ? $("qdue").value : "",
          subs: parseSteps($("qsubs").value, []),
          done: false
        };
        if (kind === "weekly") nq.days = days;

        S.quests.push(nq);
        if (questTab !== "all") questTab = kind;
        sfx("tick");
        save();
        render();
      };
    }

    var saveName = $("pns");
    if (saveName) {
      saveName.onclick = function () {
        S.name = $("pn").value.trim() || "Player";
        save();
        toast("[SYSTEM] Name updated");
        render();
      };
    }

    var saveAvatar = $("pas");
    if (saveAvatar) {
      saveAvatar.onclick = function () {
        S.av = $("pa").value.trim();
        save();
        render();
      };
    }

    var ntfBox = $("ntf");
    if (ntfBox) {
      ntfBox.onchange = function () {
        S.notify = ntfBox.checked;
        save();
        askNotify(function () {
          if (currentPage() === "settings") render();
        });
        render();
      };
    }

    var bkrBox = $("bkr");
    if (bkrBox) {
      bkrBox.onchange = function () {
        S.backup.on = bkrBox.checked;
        save();
      };
    }

    var pwaBtn = $("pwa");
    if (pwaBtn) {
      pwaBtn.onclick = function () {
        if (!installEvt) return;
        installEvt.prompt();
        installEvt.userChoice.then(function () {
          installEvt = null;
          render();
        });
      };
    }

    var emBox = null;
    if (emBox) {
      emBox.onchange = function () {
        S.emOff = !emBox.checked;
        save();
        render();
      };
    }

    var soundBox = $("snd");
    if (soundBox) {
      soundBox.onchange = function () {
        S.sound = soundBox.checked;
        save();
        sfx("tick");
      };
    }

    var streakForm = $("sf");
    if (streakForm) {
      streakForm.onsubmit = function (e) {
        e.preventDefault();

        var cur = parseInt($("sk_cur").value, 10);
        var best = parseInt($("sk_best").value, 10);

        if (!(cur >= 0) || !(best >= 0)) {
          toast("[ERROR] Streak values must be 0 or more");
          return;
        }

        if (best < cur) {
          toast("[ERROR] Longest streak can’t be lower than your current streak");
          return;
        }

        S.streak = cur;
        S.longest = best;

        if (cur === 0) S.lastDay = null;
        else if (S.lastDay !== today()) S.lastDay = yesterday();

        save();
        toast("[SYSTEM] Streak updated");
        render();
      };
    }

    var editForm = $("ef");
    if (editForm) {
      editForm.onsubmit = function (e) {
        e.preventDefault();

        var lv = parseInt($("el_main").value, 10);
        var xp = parseInt($("ex_main").value, 10);

        if (!(lv >= 1) || !(xp >= 0) || xp >= need(lv)) {
          toast("[ERROR] Main EXP must be 0 to " + (need(lv >= 1 ? lv : 1) - 1));
          return;
        }

        var next = {};
        var nextExp = {};

        for (var i = 0; i < ATTRS.length; i++) {
          var key = ATTRS[i][0];
          var al = parseInt($("el_" + key).value, 10);
          var ax = parseInt($("ex_" + key).value, 10);

          if (!(al >= 1) || !(ax >= 0) || ax >= attrNeed(al)) {
            toast("[ERROR] " + ATTRS[i][1] + ": level 1+, EXP 0 to " + (attrNeed(al >= 1 ? al : 1) - 1));
            return;
          }

          next[key] = al;
          nextExp[key] = ax;
        }

        S.level = lv;
        S.exp = xp;
        if (!S.rebirths) S.rebirthOpen = lv >= REBIRTH_LEVEL;
        if (!S.boss.cur && !S.boss.hist.length) S.bossOpen = lv >= BOSS_LEVEL;
        ATTRS.forEach(function (a) {
          S.attrs[a[0]] = next[a[0]];
          S.aexp[a[0]] = nextExp[a[0]];
        });

        save();
        toast("[SYSTEM] EXP updated");
        render();
      };
    }

    var statsForm = $("stf");
    if (statsForm) {
      statsForm.onsubmit = function (e) {
        e.preventDefault();

        var total = parseInt($("st_total").value, 10);
        var qs = parseInt($("st_q").value, 10);
        var ds = parseInt($("st_d").value, 10);
        var created = $("st_c").value;

        if (!(total >= 0) || !(qs >= 0) || !(ds >= 0)) {
          toast("[ERROR] Stats must be whole numbers, 0 or more");
          return;
        }

        if (!created || created > today()) {
          toast("[ERROR] Created date can’t be empty or in the future");
          return;
        }

        S.total = total;
        S.doneQ = qs;
        S.doneD = ds;
        if (DORDER.indexOf($("st_r").value) >= 0) S.rank = $("st_r").value;
        S.created = created + "T00:00:00.000Z";

        save();
        toast("[SYSTEM] Stats updated");
        render();
      };
    }

    var refund = $("pnr");
    if (refund) {
      refund.onclick = refundPenalty;
    }

    var clearPen = $("pnc");
    if (clearPen) {
      clearPen.onclick = function () {
        S.penalty = null;
        save();
        toast("[SYSTEM] Penalty notice cleared");
        render();
      };
    }

    var exportBtn = $("ex");
    if (exportBtn) {
      exportBtn.onclick = exportBackup;
    }

    bindSync();

    var importBtn = $("im");
    var fileInput = $("imf");
    if (importBtn && fileInput) {
      importBtn.onclick = function () {
        fileInput.click();
      };

      fileInput.onchange = function () {
        var file = fileInput.files[0];
        if (!file) return;

        var reader = new FileReader();
        reader.onload = function () {
          var data = null;
          try {
            data = JSON.parse(reader.result);
          } catch (e) {}

          if (!valid(data)) {
            toast("[ERROR] Invalid backup file");
            fileInput.value = "";
            return;
          }

          data = normalize(data);

          var d = openDialog(
            '<p class="mono">[ WARNING ] This replaces your current progress with the backup (Level ' +
              data.level + ").</p>" +
            '<div class="row">' +
              '<button class="btn red" id="iy">Replace</button>' +
              '<button class="btn" id="in">Cancel</button>' +
            "</div>",
            false
          );

          $("in").onclick = function () {
            fileInput.value = "";
            d.close();
          };

          $("iy").onclick = function () {
            S = data;
            save();
            d.close();
            toast("[SYSTEM] Backup imported");
            render();
          };
        };
        reader.readAsText(file);
      };
    }

    var reset = $("rs");
    if (reset) {
      reset.onclick = function () {
        var d = openDialog(
          '<p class="mono">[ WARNING ] All progress will be erased.</p>' +
          '<div class="row">' +
            '<button class="btn red" id="y">Erase</button>' +
            '<button class="btn" id="n">Cancel</button>' +
          "</div>",
          false
        );

        $("n").onclick = function () {
          d.close();
        };

        $("y").onclick = function () {
          S = fresh();
          save();
          d.close();
          render();
        };
      };
    }
  }

  function boot() {
    var seen = false;
    try {
      seen = sessionStorage.getItem("soloBoot") === "1";
    } catch (e) {}

    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || calm) return;

    try {
      sessionStorage.setItem("soloBoot", "1");
    } catch (e) {}

    var open = S.quests.filter(function (q) {
      return !q.done && availableToday(q);
    }).length;

    var pending = S.dailies.filter(function (d) {
      return !d.done && availableToday(d);
    }).length;

    var full = [
      "[ SYSTEM ] Player detected: " + S.name,
      "[ SYSTEM ] Level " + S.level + " · Rank " + rank(),
      "[ SYSTEM ] " + pending + " daily task" + (pending === 1 ? "" : "s") + " pending.",
      "[ SYSTEM ] " + open + " active quest" + (open === 1 ? "" : "s") + " awaiting."
    ].join("\n");

    var el = document.createElement("div");
    el.id = "boot";
    el.innerHTML =
      '<div class="boot-text mono"><div id="bt"></div>' +
      '<div class="lbl" style="margin-top: 16px">Click to skip</div></div>';
    document.body.appendChild(el);

    var out = $("bt");
    var i = 0;
    var timer = setInterval(function () {
      i++;
      out.textContent = full.slice(0, i);
      if (i >= full.length) {
        clearInterval(timer);
        setTimeout(function () {
          el.remove();
        }, 700);
      }
    }, 28);

    el.onclick = function () {
      clearInterval(timer);
      el.remove();
    };
  }

  $("menu").onclick = function () {
    $("side").classList.toggle("open");
  };

  $("nav").addEventListener("click", function () {
    sfx("tick");
  });

  $("lv").onclick = function () {
    $("lv").classList.remove("on");
    render();
  };

  $("nav").addEventListener("click", function (ev) {
    var a = ev.target.closest ? ev.target.closest("a") : null;
    if (a && a.getAttribute("href") === "#dungeons") {
      dgMode = "";
      cdForm = null;
      if (location.hash === "#dungeons") render();
      return;
    }
    if (!a || a.getAttribute("href") !== "#management") return;
    mgmtTab = "";
    hbHome();
    if (location.hash === "#management") render();
  });

  (function () {
    var taps = 0;
    var timer = 0;
    $("sAv").addEventListener("click", function () {
      taps++;
      clearTimeout(timer);
      timer = setTimeout(function () { taps = 0; }, 3000);
      if (taps >= 7) {
        taps = 0;
        location.hash = "#hall";
      }
    });
  })();

  var lastPageHash = (location.hash || "#dashboard").slice(1);

  window.addEventListener("hashchange", function () {
    var nowHash = (location.hash || "#dashboard").slice(1);
    if (nowHash === "management" && lastPageHash !== "management" && lastPageHash !== "money") {
      mgmtTab = mgGoto || "";
      mgGoto = "";
      hbHome();
    }
    if (nowHash === "dungeons" && lastPageHash !== "dungeons") {
      dgMode = "";
      cdForm = null;
    }
    lastPageHash = nowHash;
    render();
    var view = $("view");
    view.classList.remove("view-in");
    void view.offsetWidth;
    view.classList.add("view-in");
  });

  function checkDay() {
    tickTimer();
    if (S.day !== today()) render();
    else if (emExpired() || (S.boss.cur && evaluateBoss())) render();
  }

  setInterval(checkDay, 30000);

  setInterval(function () {
    if (S.boss.cur && evaluateBoss()) render();
    else updateBossCountdown();
    tickTimer();
  }, 1000);

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      clockProbe();
      checkDay();
    }
  });

  window.addEventListener("focus", checkDay);
  window.addEventListener("focus", clearTitleAlert);

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) clearTitleAlert();
  });

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installEvt = e;
    if (currentPage() === "settings") render();
  });

  window.addEventListener("appinstalled", function () {
    installEvt = null;
    if (currentPage() === "settings") render();
  });

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    var hadController = !!navigator.serviceWorker.controller;

    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadController) {
        hadController = true;
        return;
      }
      location.reload();
    });

    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  initTimerChip();
  paintSync();
  setSync(syncOn ? (syncCfg().token && syncCfg().tokenExp > Date.now() ? "ok" : "need") : "off");

  (function () {
    var started = false;

    function go() {
      if (started) return;
      started = true;
      clockCheck(0);
      render();
      boot();
      clockProbe();
    }

    if (syncOn && navigator.onLine) {
      setTimeout(go, 3500);
      syncRun(false, false).then(go, go);
    } else {
      go();
    }
  })();
})();
