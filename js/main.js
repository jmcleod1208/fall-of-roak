(function () {
  var canvas = document.getElementById("view");
  var panel = document.getElementById("panel");
  var resourcesEl = document.getElementById("resources");
  var storyEl = document.getElementById("story");
  var storyArt = document.getElementById("story-art");
  var storyKicker = document.getElementById("story-kicker");
  var storyTitle = document.getElementById("story-title");
  var storyWho = document.getElementById("story-who");
  var storyText = document.getElementById("story-text");
  var storyNext = document.getElementById("story-next");
  var ctx = canvas.getContext("2d");
  var storyCtx = storyArt.getContext("2d");
  var state = normalize(load());
  var scale = 1;
  var last = performance.now();
  var clock = 0;
  var uiDirty = true;
  var saveTimer = 0;
  var pulses = {};
  var lastRes = {};

  function normalize(s) {
    var fresh = Roak.createState();
    if (!s) return fresh;
    if (!s.resources) s.resources = fresh.resources;
    if (!s.acc) s.acc = fresh.acc;
    if (!s.plots || s.plots.length !== 4) s.plots = fresh.plots;
    if (!s.formation) s.formation = fresh.formation;
    if (!s.followers) s.followers = [];
    if (!s.gear) s.gear = [];
    if (!s.salvage) s.salvage = [];
    if (!s.nextUid) s.nextUid = 1;
    if (!s.cache) s.cache = fresh.cache;
    if (!s.chronicle || !s.chronicle.length) s.chronicle = fresh.chronicle;
    if (!s.cleared) s.cleared = [];
    if (s.partyBandages == null) s.partyBandages = 0;
    if (s.selectedPlot == null) s.selectedPlot = 0;
    if (!s.selectedUnit) s.selectedUnit = "vallen";
    if (!s.selectedNode) s.selectedNode = "ash";
    if (!s.seen) s.seen = {};
    if (s.pendingFarm == null) s.pendingFarm = false;
    s.battle = null;
    if (s.screen === "battle" || s.screen === "result" || s.screen === "prepare") {
      s.screen = s.partyAway ? "road" : "home";
    }
    if (!s.seen.fall && !s.story) s.story = { id: "fall", line: 0 };
    return s;
  }

  function load() {
    try {
      var raw = localStorage.getItem(Roak.SAVE);
      if (!raw) return Roak.createState();
      return JSON.parse(raw);
    } catch (err) {
      return Roak.createState();
    }
  }

  function saveSoon() {
    saveTimer = 200;
  }

  function saveNow() {
    var copy = JSON.parse(JSON.stringify(state));
    copy.battle = null;
    if (copy.screen === "battle" || copy.screen === "result") copy.screen = "road";
    localStorage.setItem(Roak.SAVE, JSON.stringify(copy));
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function costText(cost) {
    var parts = [];
    var k;
    for (k in cost) parts.push(cost[k] + " " + k);
    return parts.join(", ");
  }

  function secsUntil(stamp) {
    return Math.max(0, Math.ceil((stamp - Date.now()) / 1000)) + "s";
  }

  function buildingDef(id) {
    var i;
    for (i = 0; i < Roak.buildings.length; i++) if (Roak.buildings[i].id === id) return Roak.buildings[i];
    return null;
  }

  function mark() {
    uiDirty = true;
    saveSoon();
  }

  function paintResources() {
    var keys = ["timber", "wheat", "iron", "bandages"];
    var labels = { timber: "Timber", wheat: "Wheat", iron: "Iron", bandages: "Bandages" };
    var html = "";
    var i, k, n, pulse;
    for (i = 0; i < keys.length; i++) {
      k = keys[i];
      n = state.resources[k] || 0;
      pulse = "";
      if (lastRes[k] != null && n > lastRes[k]) {
        pulses[k] = performance.now() + 450;
      }
      lastRes[k] = n;
      if (pulses[k] && performance.now() < pulses[k]) pulse = " pulse";
      html += "<li class=\"" + pulse.trim() + "\"><span>" + labels[k] + "</span><strong>" + n + "</strong></li>";
    }
    html += "<li><span>With the four</span><strong>" + (state.partyBandages || 0) + "</strong></li>";
    if (resourcesEl.innerHTML !== html) resourcesEl.innerHTML = html;
  }

  function chronicleHtml() {
    var html = "<h3>Camp record</h3><ul class=\"log record\">";
    var i;
    for (i = 0; i < state.chronicle.length; i++) html += "<li>" + esc(state.chronicle[i].text) + "</li>";
    html += "</ul>";
    return html;
  }

  function navHtml() {
    return (
      "<div class=\"nav\">" +
      "<button data-action=\"goto\" data-screen=\"home\" aria-pressed=\"" + (state.screen === "home") + "\">Homefront</button>" +
      "<button data-action=\"goto\" data-screen=\"road\" " + (state.partyAway ? "" : "disabled") + " aria-pressed=\"" + (state.screen === "road" || state.screen === "prepare") + "\">East road</button>" +
      "</div>"
    );
  }

  function recruitHtml() {
    var html = "<h3>Followers</h3>";
    var hearth = Roak.built(state, "hearth");
    var cost = Roak.recruitCostNow(state);
    var alive = (state.followers || []).filter(function (f) { return f.alive; });
    var i, pool, taken, dead;
    html += "<p class=\"meta\">Recruit at the Homefront after the hearth hall stands. One of each calling, up to four. Followers can be killed. Provisional kits.</p>";
    if (!hearth) {
      html += "<p>The hearth hall has to stand before anyone will walk with the four.</p>";
      return html;
    }
    if (alive.length) {
      html += "<p>With the company: " + alive.map(function (f) { return f.name; }).join(", ") + ".</p>";
    }
    html += "<div class=\"recruit-list\">";
    for (i = 0; i < Roak.followerPool.length; i++) {
      pool = Roak.followerPool[i];
      taken = alive.some(function (f) { return f.pool === pool.pool; });
      dead = (state.followers || []).some(function (f) { return !f.alive && f.pool === pool.pool; });
      html += "<button data-action=\"recruit\" data-pool=\"" + pool.pool + "\" " +
        (taken || alive.length >= 4 || !Roak.canAfford(state, cost) ? "disabled" : "") + ">" +
        esc(pool.name) + " · " + esc(pool.role) +
        "<span class=\"meta\">" + esc(pool.kit) + " · " + esc(costText(cost)) +
        (taken ? " · already with the company" : "") +
        (dead && !taken ? " · a previous " + pool.name.toLowerCase() + " was killed; another may be asked" : "") +
        "</span></button>";
    }
    html += "</div>";
    if (state.salvage && state.salvage.length) {
      html += "<p>Ruined gear waiting: " + state.salvage.length + ".</p>";
      html += "<button data-action=\"salvage\" " + (!Roak.built(state, "smith") ? "disabled" : "") + ">Break ruined gear down at the smithy</button>";
      if (!Roak.built(state, "smith")) html += "<p class=\"meta\">The smithy has to stand before ruined gear can be salvaged.</p>";
    }
    return html;
  }

  function gearHtml(assigning) {
    var html = "<h3>Gear</h3>";
    var i, item, def, holder, unit;
    html += "<p class=\"meta\">Gear can be found and worn. It cannot be upgraded. One piece to a person, for this slice.</p>";
    if (!state.gear.length) {
      html += "<p>No gear yet. The road will yield some.</p>";
      return html;
    }
    html += "<div class=\"gear-list\">";
    for (i = 0; i < state.gear.length; i++) {
      item = state.gear[i];
      def = Roak.gearDef(item.id) || { name: item.id, atk: 0, def: 0 };
      holder = item.holder ? Roak.unitDef(state, item.holder) : null;
      html += "<div class=\"enemy-line\"><span>" + esc(def.name) + "<span class=\"meta\">+" + def.atk + " attack, +" + def.def + " defense · " +
        (holder ? esc(holder.name) : "unassigned") + "</span></span>";
      if (assigning) {
        unit = state.selectedUnit;
        html += "<button data-action=\"equip\" data-uid=\"" + item.uid + "\" " + (!unit ? "disabled" : "") + ">Give to selected</button>";
      }
      html += "</div>";
    }
    html += "</div>";
    if (assigning && state.selectedUnit) {
      html += "<button data-action=\"unequip\">Take gear from selected</button>";
    }
    return html;
  }

  function synergyText() {
    return Roak.synergyLines(state).join(" ");
  }

  function homeHtml() {
    var plot = state.plots[state.selectedPlot];
    var def = plot && plot.kind ? buildingDef(plot.kind) : null;
    var html = navHtml();
    var p, i, b, afford, taken, phase, timer, hearth, recover, n;
    html += "<h2>The camp</h2>";
    html += "<p class=\"lede\">Click a blackened foundation. Each plot is ruined, then under repair, then rebuilt. The hearth hall has to stand before the four leave. Rebuilding feeds the march.</p>";
    html += "<p class=\"meta\">Prosperity: " + Math.round(Roak.prosperity(state) * 10) / 10 + " of 4 buildings standing. Smoke and warm windows follow the work.</p>";
    html += "<div class=\"nav\">";
    for (p = 0; p < 4; p++) {
      html += "<button data-action=\"plot\" data-plot=\"" + p + "\" aria-pressed=\"" + (state.selectedPlot === p) + "\">Plot " + (p + 1) + "</button>";
    }
    html += "</div>";
    if (!plot || plot.phase === "empty") {
      html += "<h3>This foundation · ruined</h3><div class=\"build-list\">";
      for (i = 0; i < Roak.buildings.length; i++) {
        b = Roak.buildings[i];
        taken = Roak.hasKind(state, b.id);
        afford = Roak.canAfford(state, b.cost);
        html += "<button data-action=\"build\" data-kind=\"" + b.id + "\" " + (taken || !afford ? "disabled" : "") + ">" +
          esc(b.name) + "<span class=\"meta\">" + esc(costText(b.cost)) + (taken ? " · already raised" : "") + "</span></button>";
      }
      html += "</div>";
    } else if (def) {
      phase = plot.phase === "raising" ? "Under repair. Scaffolding is up. " : "Rebuilt. It stands. ";
      timer = plot.phase === "raising" ? "<span data-timer=\"raise\">" + secsUntil(plot.readyAt) + "</span> left on the scaffold." : "";
      html += "<h3>" + esc(def.name) + "</h3><p>" + phase + esc(def.blurb) + "</p><p>" + esc(def.bonus) + " " + timer + "</p>";
    }
    hearth = Roak.built(state, "hearth");
    recover = state.recoveringUntil > Date.now();
    html += "<h3>The company</h3>";
    if (!state.partyAway) {
      html += "<button class=\"primary\" data-action=\"send\" " + (!hearth || recover ? "disabled" : "") + ">Send the company east</button>";
      if (!hearth) html += "<p class=\"meta\">The hearth hall is still unbuilt.</p>";
      html += recruitHtml();
      html += gearHtml(false);
    } else {
      html += "<p>They are on the road. Calypsa winds a bandage now and then, but never more than three. The rest must come by caravan.</p>";
      n = Math.min(3, state.resources.bandages || 0);
      html += "<button data-action=\"dispatch\" " + (!n || state.caravan ? "disabled" : "") + ">Send bandages by caravan" + (n ? " (" + n + ")" : "") + "</button>";
      if (state.caravan) html += "<p>Caravan on the road. <span data-timer=\"caravan\">" + secsUntil(state.caravan.arrivesAt) + "</span></p>";
      else html += "<p class=\"meta\">Early on, a caravan takes about twenty seconds. Nothing attacks it.</p>";
    }
    html += chronicleHtml();
    html += "<p class=\"note\">Alpha slice of the Greenfields. Hero kits, follower kits, buildings, gear, synergies, and caravan time are provisional, not locked design. Caravan time is shortened so the loop can be felt.</p>";
    html += "<button class=\"tiny\" data-action=\"reset\">Abandon this camp</button>";
    return html;
  }

  function selectedNode() {
    return Roak.nodeById(state.selectedNode) || Roak.nodes[0];
  }

  function roadHtml() {
    var node = selectedNode();
    var next = Roak.nextNodeId(state);
    var cleared = state.cleared.indexOf(node.id) !== -1;
    var recoverLeft = state.recoveringUntil - Date.now();
    var html = navHtml();
    html += "<h2>" + esc(node.name) + "</h2>";
    html += "<p class=\"lede\">" + esc(cleared ? node.win : node.story) + "</p>";
    if (cleared) html += "<p>This ground has already been taken.</p>";
    else if (next !== node.id) html += "<p>The company has not reached this stretch yet.</p>";
    html += "<div class=\"stack\">";
    if (!cleared) {
      html += "<button class=\"primary\" data-action=\"prep\" " + (next !== node.id || recoverLeft > 0 ? "disabled" : "") + ">Set the company</button>";
    } else {
      html += "<button data-action=\"farmprep\" " + (state.partyBandages < 1 || recoverLeft > 0 ? "disabled" : "") + ">Farm this ground</button>";
      html += "<p class=\"meta\">Repeat farming spends one bandage carried by the company, and it tells no story.</p>";
    }
    html += "</div>";
    if (recoverLeft > 0) html += "<p>They are recovering. <span data-timer=\"recover\">" + secsUntil(state.recoveringUntil) + "</span></p>";
    html += "<button data-action=\"homeward\" " + (recoverLeft > 0 ? "disabled" : "") + ">Bring the company home</button>";
    html += "<h3>Road cache</h3>";
    if (Roak.cacheEmpty(state.cache)) html += "<p>Empty.</p>";
    else {
      html += "<p>" + esc(costText(state.cache)) + "</p>";
      html += "<button data-action=\"haul\" " + (state.caravan ? "disabled" : "") + ">Haul spoils home</button>";
    }
    if (state.caravan) html += "<p>Caravan on the road. <span data-timer=\"caravan\">" + secsUntil(state.caravan.arrivesAt) + "</span></p>";
    html += "<p class=\"meta\">Bandages with the four: " + state.partyBandages + ".</p>";
    if (!next && state.cleared.indexOf("kael") !== -1) {
      html += "<p>Ser Kael Sunstrike is dead on the road past Greenwatch. This slice ends here. The Old Forest is not open yet.</p>";
    }
    html += chronicleHtml();
    html += "<button class=\"tiny\" data-action=\"reset\">Abandon this camp</button>";
    return html;
  }

  function formationHtml() {
    var labels = ["Front", "", "", "Back"];
    var html = "<div class=\"form-labels\">";
    var c, r, id, hero, pos, here;
    for (c = 0; c < 4; c++) html += "<span>" + labels[c] + "</span>";
    html += "</div><div class=\"form-grid\">";
    for (r = 0; r < 4; r++) {
      for (c = 0; c < 4; c++) {
        here = null;
        for (id in state.formation) {
          pos = state.formation[id];
          if (pos.c === c && pos.r === r) here = id;
        }
        hero = here ? Roak.unitDef(state, here) : null;
        html += "<button class=\"cell" + (hero ? " filled" : "") + (here === state.selectedUnit ? " on" : "") + "\" data-action=\"cell\" data-c=\"" + c + "\" data-r=\"" + r + "\">";
        if (hero) html += esc(hero.name.split(" ")[0]) + "<small>" + esc(hero.role) + "</small>";
        else html += "<small>Empty</small>";
        html += "</button>";
      }
    }
    html += "</div>";
    return html;
  }

  function prepareHtml() {
    var node = selectedNode();
    var farm = state.pendingFarm;
    var html = navHtml();
    var i, roster, h, held, gearName, e, canRevive;
    html += "<h2>" + (farm ? "Farm · " : "") + esc(node.name) + "</h2>";
    html += "<p>Place the company, then the fight resolves on its own. Vallen draws most blows while he stands in the front two columns. The heroes can fall down. They do not die. Followers can be killed.</p>";
    html += "<p class=\"meta\">" + esc(synergyText()) + "</p>";
    if (Roak.built(state, "hearth")) html += "<p class=\"meta\">Hearth hall: +12 health.</p>";
    if (Roak.built(state, "smith")) html += "<p class=\"meta\">Smithy: +4 attack.</p>";
    if (Roak.built(state, "herb")) html += "<p class=\"meta\">Herb shed: mending is a little surer.</p>";
    html += "<div class=\"roster\">";
    roster = Roak.partyUnits(state);
    for (i = 0; i < roster.length; i++) {
      h = roster[i];
      held = Roak.heldGear(state, h.id);
      gearName = held ? (Roak.gearDef(held.id) || {}).name : "No gear";
      html += "<button data-action=\"unit\" data-unit=\"" + h.id + "\" class=\"" + (state.selectedUnit === h.id ? "on" : "") + "\" aria-pressed=\"" + (state.selectedUnit === h.id) + "\">" +
        esc(h.name) + " · " + esc(h.role) + "<span class=\"meta\">" + esc(h.kit) + " · " + esc(gearName) + "</span></button>";
    }
    html += "</div>";
    html += gearHtml(true);
    html += "<h3>Formation</h3>" + formationHtml();
    html += "<h3>Across the road</h3>";
    for (i = 0; i < node.enemies.length; i++) {
      e = node.enemies[i];
      html += "<div class=\"enemy-line\"><span>" + esc(e.name) + "</span><span class=\"meta\">" + e.hp + " health</span></div>";
    }
    canRevive = state.partyBandages > (farm ? 1 : 0);
    html += "<h3>Bandages with them: " + state.partyBandages + "</h3>";
    html += "<button data-action=\"revive\" aria-pressed=\"" + state.revivePacked + "\" " + (!canRevive && !state.revivePacked ? "disabled" : "") + ">" +
      (state.revivePacked ? "Revive bandage packed" : "Pack a revive bandage") + "</button>";
    html += "<p class=\"meta\">Packed before the fight. If someone goes down, it is spent on its own and brings them to a sliver of health.</p>";
    html += "<div class=\"stack\">";
    html += "<button class=\"primary\" data-action=\"fight\">Begin the fight</button>";
    html += "<button data-action=\"goto\" data-screen=\"road\">Back to the road</button>";
    html += "</div>";
    html += chronicleHtml();
    return html;
  }

  function battleHtml() {
    var b = state.battle;
    var html = "<h2>" + (b && b.over ? (b.win ? "Held" : "Down") : "The fight") + "</h2>";
    var i, u, frac, units, kael;
    if (!b) return html + "<p>The road is empty.</p>";
    kael = b.enemies.filter(function (e) { return e.kind === "kael"; })[0];
    if (kael) {
      html += "<p class=\"phase-tag" + (kael.phase === 2 ? " violet" : "") + "\">" +
        (kael.phase === 2 ? "Phase two · violet light in the armor" : "Phase one · swordcraft") + "</p>";
    }
    html += "<p class=\"meta\">" + esc(b.log[0] || "") + "</p>";
    html += "<div class=\"bars\">";
    units = b.heroes.concat(b.enemies);
    for (i = 0; i < units.length; i++) {
      u = units[i];
      if (u.team === "enemy" && u.hp <= 0) continue;
      frac = Math.max(0, Math.min(1, u.hp / u.max));
      html += "<div class=\"bar-row\"><span>" + esc(u.team === "hero" ? u.name.split(" ")[0] : u.name) + "</span><span class=\"track " + (u.team === "hero" ? "hero" : "") + (u.down ? " down" : "") + "\"><i style=\"width:" + (frac * 100) + "%\"></i></span><span class=\"hpnum\">" + Math.ceil(u.hp) + "</span></div>";
    }
    html += "</div><h3>What happened</h3><ul class=\"log\">";
    for (i = 0; i < b.log.length; i++) html += "<li>" + esc(b.log[i]) + "</li>";
    html += "</ul>";
    if (b.over) {
      html += "<div class=\"stack\"><button class=\"primary\" data-action=\"after\">" + (b.win ? "Back to the road" : "See to the company") + "</button></div>";
    } else {
      html += "<p class=\"meta\">No orders. Preparation is already spent.</p>";
    }
    return html;
  }

  function renderPanel() {
    var html;
    if (state.screen === "home") html = homeHtml();
    else if (state.screen === "prepare") html = prepareHtml();
    else if (state.screen === "battle" || state.screen === "result") html = battleHtml();
    else html = roadHtml();
    panel.innerHTML = html;
    var label = "Painterly view of the Homefront camp";
    if (state.screen === "road" || state.screen === "prepare") label = "Painterly view of the east road across the Greenfields";
    if (state.screen === "battle" || state.screen === "result") label = "Painterly view of the company fighting on the road";
    canvas.setAttribute("aria-label", label);
  }

  function paintStory() {
    var beat, line;
    if (!state.story || !Roak.story[state.story.id]) {
      storyEl.classList.add("hidden");
      return;
    }
    beat = Roak.story[state.story.id];
    line = beat.lines[state.story.line] || beat.lines[0];
    storyEl.classList.remove("hidden");
    storyKicker.textContent = beat.kicker;
    storyTitle.textContent = beat.title;
    storyWho.textContent = line.who || "";
    storyText.textContent = line.text;
    storyNext.textContent = state.story.line >= beat.lines.length - 1 ? "Close" : "Continue";
    storyArt.width = Roak.W;
    storyArt.height = Roak.H;
    Roak.drawStory(storyCtx, state, clock);
  }

  function paintTimers() {
    var nodes = panel.querySelectorAll("[data-timer]");
    var i, el, id, text, plot;
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i];
      id = el.getAttribute("data-timer");
      text = "";
      if (id === "caravan" && state.caravan) text = secsUntil(state.caravan.arrivesAt);
      if (id === "recover") text = secsUntil(state.recoveringUntil);
      if (id === "raise") {
        plot = state.plots[state.selectedPlot];
        if (plot && plot.readyAt) text = secsUntil(plot.readyAt);
      }
      if (el.textContent !== text) el.textContent = text;
    }
  }

  function placeUnit(id, c, r) {
    var other = null;
    var key, pos, prev;
    if (!Roak.unitDef(state, id)) return;
    for (key in state.formation) {
      pos = state.formation[key];
      if (pos.c === c && pos.r === r) other = key;
    }
    if (other && other !== id) {
      prev = state.formation[id];
      if (prev) state.formation[other] = { c: prev.c, r: prev.r };
    }
    state.formation[id] = { c: c, r: r };
    state.selectedUnit = id;
    mark();
  }

  function maybeNodeStory(nodeId) {
    if (state.pendingFarm) return;
    if (state.cleared.indexOf(nodeId) !== -1) return;
    Roak.queueStory(state, nodeId === "watch" ? "watch" : nodeId);
  }

  function onPanelClick(event) {
    var b = event.target.closest("[data-action]");
    if (!b || b.disabled) return;
    var action = b.getAttribute("data-action");
    if (action === "plot") {
      state.selectedPlot = Number(b.getAttribute("data-plot"));
      mark();
    } else if (action === "goto") {
      var screen = b.getAttribute("data-screen");
      if (screen === "road" && !state.partyAway) return;
      state.screen = screen;
      state.pendingFarm = false;
      mark();
    } else if (action === "build") {
      if (Roak.startBuild(state, state.selectedPlot, b.getAttribute("data-kind"))) mark();
    } else if (action === "send") {
      if (Roak.sendParty(state)) mark();
    } else if (action === "dispatch") {
      if (Roak.sendBandages(state)) mark();
    } else if (action === "haul") {
      if (Roak.haulCache(state)) mark();
    } else if (action === "homeward") {
      if (Roak.returnHome(state)) mark();
    } else if (action === "recruit") {
      if (Roak.recruit(state, b.getAttribute("data-pool"))) mark();
    } else if (action === "salvage") {
      if (Roak.salvageGear(state)) mark();
    } else if (action === "equip") {
      if (Roak.equipGear(state, Number(b.getAttribute("data-uid")), state.selectedUnit)) mark();
    } else if (action === "unequip") {
      if (Roak.unequipGear(state, state.selectedUnit)) mark();
    } else if (action === "prep") {
      state.pendingFarm = false;
      maybeNodeStory(state.selectedNode);
      state.screen = "prepare";
      mark();
    } else if (action === "farmprep") {
      state.pendingFarm = true;
      state.screen = "prepare";
      mark();
    } else if (action === "unit") {
      state.selectedUnit = b.getAttribute("data-unit");
      mark();
    } else if (action === "cell") {
      placeUnit(state.selectedUnit, Number(b.getAttribute("data-c")), Number(b.getAttribute("data-r")));
    } else if (action === "revive") {
      state.revivePacked = !state.revivePacked;
      mark();
    } else if (action === "fight") {
      if (Roak.beginBattle(state, state.selectedNode, state.pendingFarm)) {
        state.pendingFarm = false;
        mark();
      }
    } else if (action === "after") {
      state.screen = "road";
      state.battle = null;
      mark();
    } else if (action === "reset") {
      if (window.confirm("Abandon this camp and start the Greenfields slice over?")) {
        localStorage.removeItem(Roak.SAVE);
        state = Roak.createState();
        lastRes = {};
        mark();
      }
    }
  }

  function worldPoint(event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (Roak.W / rect.width),
      y: (event.clientY - rect.top) * (Roak.H / rect.height)
    };
  }

  function onCanvasClick(event) {
    var p, plot, id;
    if (state.story) return;
    p = worldPoint(event);
    if (state.screen === "home") {
      plot = Roak.hitHome(p.x, p.y);
      if (plot !== -1) {
        state.selectedPlot = plot;
        mark();
      }
    } else if (state.screen === "road") {
      id = Roak.hitNode(p.x, p.y);
      if (id) {
        state.selectedNode = id;
        mark();
      }
    }
  }

  function onCanvasMove(event) {
    var p = worldPoint(event);
    var hot = false;
    if (state.story) {
      canvas.style.cursor = "default";
      return;
    }
    if (state.screen === "home") hot = Roak.hitHome(p.x, p.y) !== -1;
    else if (state.screen === "road") hot = !!Roak.hitNode(p.x, p.y);
    canvas.style.cursor = hot ? "pointer" : "crosshair";
  }

  function fit() {
    var wrap = canvas.parentElement;
    var maxW = wrap.clientWidth - 24;
    var maxH = wrap.clientHeight - 24;
    scale = Math.min(maxW / Roak.W, maxH / Roak.H);
    if (scale < 0.4) scale = 0.4;
    canvas.style.width = Math.round(Roak.W * scale) + "px";
    canvas.style.height = Math.round(Roak.H * scale) + "px";
    canvas.width = Roak.W;
    canvas.height = Roak.H;
  }

  function frame(now) {
    var gap = (now - last) / 1000;
    if (gap < 0) gap = 0;
    if (gap > 90) gap = 90;
    last = now;
    clock += Math.min(gap, 0.05);
    if (!state.story && Roak.tickWorld(state, gap, Date.now())) mark();
    if (!state.story && state.screen === "battle" && state.battle && !state.battle.over) {
      var before = state.battle.log[0];
      Roak.tickBattle(state, Math.min(gap, 0.1));
      if (state.battle.over || state.battle.log[0] !== before) mark();
    }
    Roak.tickVfx(Math.min(gap, 0.05));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = true;
    Roak.draw(ctx, state, clock);
    paintResources();
    paintStory();
    if (uiDirty) {
      renderPanel();
      uiDirty = false;
    } else {
      paintTimers();
    }
    if (saveTimer > 0) {
      saveTimer -= gap * 1000;
      if (saveTimer <= 0) saveNow();
    }
    requestAnimationFrame(frame);
  }

  storyNext.addEventListener("click", function () {
    if (Roak.advanceStory(state)) mark();
  });
  panel.addEventListener("click", onPanelClick);
  canvas.addEventListener("click", onCanvasClick);
  canvas.addEventListener("mousemove", onCanvasMove);
  window.addEventListener("resize", function () { fit(); });
  Roak.initVfx();
  fit();
  requestAnimationFrame(frame);
})();
