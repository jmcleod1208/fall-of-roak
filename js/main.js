(function () {
  var canvas = document.getElementById("view");
  var panel = document.getElementById("panel");
  var companyUi = document.getElementById("company-ui");
  var itemTip = document.getElementById("item-tip");
  var itemGhost = document.getElementById("item-ghost");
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
  var hadSave = false;
  try { hadSave = !!localStorage.getItem(Roak.SAVE); } catch (err) { hadSave = false; }
  var state = normalize(load());
  state.screen = "title";
  state.titleContinue = hadSave;
  var scale = 1;
  var last = performance.now();
  var clock = 0;
  var uiDirty = true;
  var saveTimer = 0;
  var pulses = {};
  var lastRes = {};
  var lastStoryKey = "";
  var lastEyebrow = "";
  var lastPanelScreen = "";
  var revealBrief = false;

  function normalize(s) {
    var fresh = Roak.createState();
    if (!s) return fresh;
    if (!s.resources) s.resources = fresh.resources;
    if (!s.acc) s.acc = fresh.acc;
    if (!s.plots || s.plots.length !== 4) s.plots = fresh.plots;
    if (!s.formation) s.formation = fresh.formation;
    if (!s.followers) s.followers = [];
    if (!s.gear) s.gear = [];
    if (!s.relics) s.relics = [];
    if (!s.salvage) s.salvage = [];
    if (s.partySalves == null) s.partySalves = 0;
    if (s.farming == null) s.farming = null;
    if (!s.resources.salves) s.resources.salves = 0;
    if (!s.cache.salves) s.cache.salves = 0;
    Roak.heroes.forEach(function (hero) {
      if (!s.formation[hero.id]) s.formation[hero.id] = fresh.formation[hero.id];
    });
    if (!s.nextUid) s.nextUid = 1;
    if (!s.cache) s.cache = fresh.cache;
    if (!s.chronicle || !s.chronicle.length) s.chronicle = fresh.chronicle;
    if (!s.cleared) s.cleared = [];
    if (s.partyBandages == null) s.partyBandages = 0;
    if (s.selectedPlot == null) s.selectedPlot = 0;
    if (Roak.ensureSites) Roak.ensureSites(s);
    if (!s.selectedUnit) s.selectedUnit = "van";
    if (!s.bagSlots) s.bagSlots = [];
    if (Roak.migrateGear) {
      s._gearMigrated = false;
      Roak.migrateGear(s);
    }
    if (Roak.syncBags) Roak.syncBags(s);
    if (s.selectedNode == null) s.selectedNode = "ash";
    if (s.selectedBestiary == null) s.selectedBestiary = "brigand";
    if (!s.lastBestiary) s.lastBestiary = s.selectedBestiary || "brigand";
    if (!s.seen) s.seen = {};
    if (!s.met) s.met = {};
    if (Roak.syncMet) Roak.syncMet(s);
    if (s.pendingFarm == null) s.pendingFarm = false;
    s.battle = null;
    delete s.trialBackup;
    delete s.trialFight;
    if (s.screen === "battle" || s.screen === "result" || s.screen === "prepare") {
      s.screen = s.partyAway ? "road" : "home";
    }
    if (s.screen === "bags") s.screen = "character";
    if (!s.seen.fall && !s.story) s.story = { id: "fall", line: 0 };
    if (s.testing == null) s.testing = false;
    if (!s.onboard) s.onboard = {};
    migrateMarch(s);
    return s;
  }

  function migrateMarch(s) {
    if (!s.cleared) s.cleared = [];
    if (s.cleared.indexOf("approach") !== -1) {
      if (s.cleared.indexOf("fields") === -1) s.cleared.push("fields");
      if (s.cleared.indexOf("hartwick") === -1) s.cleared.push("hartwick");
    }
    if (s.cleared.indexOf("kael") !== -1 && s.cleared.indexOf("greenwatch") === -1) {
      s.cleared.push("greenwatch");
      if (!s.seen) s.seen = {};
      s.seen.greenwatch = true;
      if (Roak.grantGreenwatchGifts) Roak.grantGreenwatchGifts(s);
    }
  }

  function load() {
    try {
      var trial = localStorage.getItem(Roak.SAVE + "-trial");
      var raw = trial || localStorage.getItem(Roak.SAVE);
      if (trial) {
        localStorage.setItem(Roak.SAVE, trial);
        localStorage.removeItem(Roak.SAVE + "-trial");
      }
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
    var copy;
    if (state.trialBackup) {
      copy = JSON.parse(state.trialBackup);
      copy.resources = state.resources;
      copy.acc = state.acc;
      copy.battle = null;
      localStorage.setItem(Roak.SAVE, JSON.stringify(copy));
      return;
    }
    copy = JSON.parse(JSON.stringify(state));
    copy.battle = null;
    delete copy.trialBackup;
    delete copy.trialFight;
    delete copy.titleContinue;
    delete copy._gearMigrated;
    if (copy.screen === "title") copy.screen = copy.partyAway ? "road" : "home";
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
    if (Roak.buildingDef) return Roak.buildingDef(id);
    var i;
    for (i = 0; i < Roak.buildings.length; i++) if (Roak.buildings[i].id === id) return Roak.buildings[i];
    return null;
  }

  function mark() {
    uiDirty = true;
    saveSoon();
  }

  function paintResources() {
    var keys = ["timber", "wheat", "iron", "bandages", "salves"];
    var labels = { timber: "Timber", wheat: "Wheat", iron: "Iron", bandages: "Bandages", salves: "Salves" };
    var icons = { timber: "T", wheat: "W", iron: "I", bandages: "B", salves: "S" };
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
      html += "<li class=\"res-chip" + pulse + "\"><span class=\"res-icon\" aria-hidden=\"true\">" + icons[k] + "</span>" +
        "<span class=\"res-copy\"><span class=\"res-label\">" + labels[k] + "</span><strong>" + n + "</strong></span></li>";
    }
    html += "<li class=\"res-chip road\"><span class=\"res-icon\" aria-hidden=\"true\">+</span><span class=\"res-copy\"><span class=\"res-label\">With company</span><strong>" +
      (state.partyBandages || 0) + "B · " + (state.partySalves || 0) + "S</strong></span></li>";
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
      "<div class=\"nav tabs\">" +
      "<button class=\"tab\" data-action=\"goto\" data-screen=\"home\" aria-pressed=\"" + (state.screen === "home") + "\">Homefront</button>" +
      "<button class=\"tab\" data-action=\"goto\" data-screen=\"road\" " + (state.partyAway ? "" : "disabled") + " aria-pressed=\"" + (state.screen === "road" || state.screen === "prepare") + "\">East road</button>" +
      "<button class=\"tab\" data-action=\"goto\" data-screen=\"character\" aria-pressed=\"" + (state.screen === "character" || state.screen === "bags") + "\">Company</button>" +
      "<button class=\"tab\" data-action=\"goto\" data-screen=\"bestiary\" aria-pressed=\"" + (state.screen === "bestiary") + "\">Bestiary</button>" +
      "</div>" +
      (state.testing
        ? "<div class=\"trial-bar\">" +
          "<span class=\"trial-label\">Testing</span>" +
          "<button class=\"trial\" data-action=\"trial\" data-node=\"hearthhall\" " + (state.battle ? "disabled" : "") + ">Trial · Mother's Hearth</button>" +
          "<button class=\"trial\" data-action=\"trial\" data-node=\"durgan\" " + (state.battle ? "disabled" : "") + ">Trial · Durgan</button>" +
          "</div>"
        : "")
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
        (taken || alive.length >= 4 || !Roak.canAfford(state, cost) || (pool.after && state.cleared.indexOf(pool.after) === -1) ? "disabled" : "") + ">" +
        esc(pool.name) + " · " + esc(pool.role) +
        "<span class=\"meta\">" + esc(pool.kit) + " · " + esc(costText(cost)) +
        (taken ? " · already with the company" : "") +
        (dead && !taken ? " · a previous " + pool.name.toLowerCase() + " was killed; another may be asked" : "") +
        (pool.after && state.cleared.indexOf(pool.after) === -1 ? " · Greenwatch will spare a ranger after the road past the outpost" : "") +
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
    html += "<p class=\"meta\">Gear can be found, made at the smithy, and worn. It cannot be upgraded. Each person wears the Classic slots: head, neck, shoulders, back, chest, shirt, tabard, wrists, hands, waist, legs, feet, two rings, two trinkets, main hand, off hand, and ranged.</p>";
    if (Roak.built(state, "smith") && !assigning) {
      html += "<div class=\"build-list\">";
      Roak.gear.forEach(function (piece) {
        if (!piece.craft) return;
        if (piece.after && state.cleared.indexOf(piece.after) === -1) return;
        html += "<button data-action=\"craft\" data-gear=\"" + piece.id + "\" " + (!Roak.canAfford(state, piece.craft) ? "disabled" : "") + ">Make " + esc(piece.name) + "<span class=\"meta\">" + esc(Roak.slotLabel ? Roak.slotLabel(piece.slot) : piece.slot) + " · " + esc(statLine(piece)) + " · " + esc(costText(piece.craft)) + "</span></button>";
      });
      html += "</div>";
    }
    html += "<p>Open Company to dress the party and see every kept piece, relic, and packed healing.</p>";
    html += "<div class=\"stack\">";
    html += "<button data-action=\"goto\" data-screen=\"character\">Open company</button>";
    html += "</div>";
    return html;
  }

  function statLine(def) {
    var bits = [];
    if (!def) return "";
    if (def.atk) bits.push("+" + def.atk + " attack");
    if (def.def) bits.push("+" + def.def + " defense");
    if (def.str) bits.push("+" + def.str + " Strength");
    if (def.agi) bits.push("+" + def.agi + " Agility");
    if (def.sta) bits.push("+" + def.sta + " Stamina");
    if (def.int) bits.push("+" + def.int + " Intellect");
    if (def.spi) bits.push("+" + def.spi + " Spirit");
    return bits.join(", ");
  }

  function skillText(skill) {
    if (skill === "aim") return "Aimed shots";
    if (skill === "mend") return "Stronger mending";
    if (skill === "faith") return "Stronger blessing";
    if (skill === "edge") return "Heavier strikes";
    return "";
  }

  function itemTitle(entry) {
    var def;
    if (!entry) return "";
    if (entry.kind === "gear") return (Roak.gearDef(entry.id) || { name: entry.id }).name;
    if (entry.kind === "relic") return (Roak.relicDef(entry.id) || { name: entry.id }).name;
    if (entry.kind === "salves") return "Salve";
    if (entry.kind === "bandages") return "Bandage";
    def = { name: entry.id || entry.kind };
    return def.name;
  }

  function itemTipHtml(entry, compareUnit) {
    var def, relic, worn, wornDef, html, sheet;
    if (!entry) return "";
    html = "";
    if (entry.kind === "gear") {
      def = Roak.gearDef(entry.id) || { name: entry.id, slot: "mainhand", atk: 0, def: 0, tier: "early" };
      html += "<p class=\"tip-name tier-" + esc(def.tier || "early") + "\">" + esc(def.name) + "</p>";
      html += "<p class=\"tip-slot\">" + esc(Roak.slotLabel ? Roak.slotLabel(def.slot) : def.slot) + "</p>";
      if (def.atk) html += "<p>+" + def.atk + " Attack</p>";
      if (def.def) html += "<p>+" + def.def + " Defense</p>";
      if (def.str) html += "<p>+" + def.str + " Strength</p>";
      if (def.agi) html += "<p>+" + def.agi + " Agility</p>";
      if (def.sta) html += "<p>+" + def.sta + " Stamina</p>";
      if (def.int) html += "<p>+" + def.int + " Intellect</p>";
      if (def.spi) html += "<p>+" + def.spi + " Spirit</p>";
      if (skillText(def.skill)) html += "<p class=\"tip-skill\">" + esc(skillText(def.skill)) + "</p>";
      html += "<p class=\"tip-note\">Gear can be found or made. It cannot be upgraded.</p>";
      if (compareUnit) {
        sheet = Roak.unitSheet(state, compareUnit);
        worn = sheet && sheet.slots ? sheet.slots[Roak.choosePaperSlot ? Roak.choosePaperSlot(state, compareUnit, entry.id) : def.slot] : null;
        if (!worn && sheet) worn = def.slot === "chest" || def.slot === "back" ? sheet.armor : sheet.weapon;
        if (worn && worn.uid !== entry.uid) {
          wornDef = Roak.gearDef(worn.id) || { name: worn.id, atk: 0, def: 0 };
          html += "<div class=\"tip-compare\"><p class=\"tip-equipped\">Currently equipped</p>";
          html += "<p class=\"tip-name tier-" + esc(wornDef.tier || "early") + "\">" + esc(wornDef.name) + "</p>";
          if (wornDef.atk) html += "<p>+" + wornDef.atk + " Attack</p>";
          if (wornDef.def) html += "<p>+" + wornDef.def + " Defense</p>";
          if (wornDef.str) html += "<p>+" + wornDef.str + " Strength</p>";
          if (wornDef.agi) html += "<p>+" + wornDef.agi + " Agility</p>";
          if (wornDef.sta) html += "<p>+" + wornDef.sta + " Stamina</p>";
          if (wornDef.int) html += "<p>+" + wornDef.int + " Intellect</p>";
          if (wornDef.spi) html += "<p>+" + wornDef.spi + " Spirit</p>";
          if (skillText(wornDef.skill)) html += "<p class=\"tip-skill\">" + esc(skillText(wornDef.skill)) + "</p>";
          html += "</div>";
        }
      }
      html += "<p class=\"tip-hint\">Right-click to equip. Drag onto the matching slot.</p>";
    } else if (entry.kind === "relic") {
      relic = Roak.relicDef(entry.id) || { name: entry.id, note: "" };
      html += "<p class=\"tip-name tier-mid\">" + esc(relic.name) + "</p>";
      html += "<p class=\"tip-slot\">Kept, not worn</p>";
      html += "<p class=\"tip-note\">" + esc(relic.note) + "</p>";
    } else if (entry.kind === "salves") {
      html += "<p class=\"tip-name\">Salve</p>";
      html += "<p class=\"tip-slot\">Consumable · " + (entry.count || 0) + "</p>";
      html += "<p class=\"tip-note\">Use: fires on its own when a standing hero falls below 40% health.</p>";
    } else if (entry.kind === "bandages") {
      html += "<p class=\"tip-name\">Bandage</p>";
      html += "<p class=\"tip-slot\">Consumable · " + (entry.count || 0) + "</p>";
      html += "<p class=\"tip-note\">Use: a packed revive brings a downed hero back to a sliver of health. Leftover bandages bind a hero below 22% health.</p>";
    }
    return html;
  }

  function bagSlotHtml(entry, index) {
    var icon = entry && Roak.itemIcon ? Roak.itemIcon(entry) : "";
    var count = entry && entry.count > 1 ? "<span class=\"slot-count\">" + entry.count + "</span>" : "";
    return "<button type=\"button\" class=\"bag-slot" + (entry ? " filled" : "") + "\" data-bag=\"" + index + "\"" +
      (entry ? " data-kind=\"" + entry.kind + "\"" : "") +
      " aria-label=\"" + esc(entry ? itemTitle(entry) : "Empty bag slot") + "\">" +
      (icon ? "<img src=\"" + icon + "\" alt=\"\">" : "") + count + "</button>";
  }

  function bagsHtml() {
    var html = navHtml();
    var slots, i, used = 0;
    Roak.syncBags(state);
    slots = state.bagSlots;
    html += onboardHtml("bags");
    html += "<h2>Company</h2>";
    html += sheetStatsHtml(Roak.unitSheet(state, state.selectedUnit) || Roak.unitSheet(state, "van"));
    html += "<h3>Bags</h3>";
    html += "<p class=\"lede\">The party's bags. Hover a slot for the item. Drag gear onto a character slot, or right-click to equip the selected person.</p>";
    html += "<div class=\"bag-grid\" id=\"bag-grid\">";
    for (i = 0; i < slots.length; i++) {
      if (slots[i]) used += 1;
      html += bagSlotHtml(slots[i], i);
    }
    html += "</div>";
    html += "<p class=\"bag-foot\"><span>" + used + " / " + slots.length + " slots</span><span>With company: " +
      (state.partyBandages || 0) + " bandages · " + (state.partySalves || 0) + " salves</span></p>";
    html += "<p class=\"meta\">Relics stay in the pack. They are kept, not worn. Healing packed for the road sits in these slots until it is spent.</p>";
    return html;
  }

  function eqSlotHtml(slot, item) {
    var def = item ? Roak.gearDef(item.id) : null;
    var icon = item && Roak.itemIcon ? Roak.itemIcon({ kind: "gear", id: item.id }) : "";
    var empty = Roak.slotIcon ? Roak.slotIcon(slot) : "";
    var label = Roak.slotLabel ? Roak.slotLabel(slot) : slot;
    return "<button type=\"button\" class=\"eq-slot eq-" + slot + (item ? " filled" : "") + "\" data-equip-slot=\"" + slot + "\" aria-label=\"" +
      esc(item ? def.name : "Empty " + label + " slot") + "\">" +
      (icon ? "<img src=\"" + icon + "\" alt=\"\">" : (empty ? "<img class=\"eq-empty-art\" src=\"" + empty + "\" alt=\"\">" : "<span class=\"eq-empty\">" + label + "</span>")) +
      "</button>";
  }

  function companyUiHtml() {
    var sheet = Roak.unitSheet(state, state.selectedUnit) || Roak.unitSheet(state, "van");
    var roster = Roak.partyUnits(state);
    var html = "";
    var i, h;
    if (!sheet) return "";
    html += "<div class=\"party-pick\">";
    for (i = 0; i < roster.length; i++) {
      h = roster[i];
      html += "<button type=\"button\" class=\"party-face" + (state.selectedUnit === h.id ? " on" : "") + "\" data-action=\"unit\" data-unit=\"" + h.id + "\" aria-pressed=\"" + (state.selectedUnit === h.id) + "\">" +
        (h.follower ? "<img src=\"" + (Roak.followerThumb ? Roak.followerThumb() : "") + "\" alt=\"\">" : "<img src=\"art/portraits/" + h.id + ".jpg?v=13\" alt=\"\">") +
        "<span>" + esc(h.name.split(" ")[0]) + "</span></button>";
    }
    html += "</div>";
    (Roak.PAPER_SLOTS || ["chest", "mainhand"]).forEach(function (slot) {
      html += eqSlotHtml(slot, sheet.slots && sheet.slots[slot]);
    });
    html += "<div class=\"doll-stats\">";
    html += "<p><span>Str</span><strong>" + sheet.str + "</strong></p>";
    html += "<p><span>Agi</span><strong>" + sheet.agi + "</strong></p>";
    html += "<p><span>Sta</span><strong>" + sheet.sta + "</strong></p>";
    html += "<p><span>Int</span><strong>" + sheet.int + "</strong></p>";
    html += "<p><span>Spi</span><strong>" + sheet.spi + "</strong></p>";
    html += "</div>";
    return html;
  }

  function sheetStatsHtml(sheet) {
    var html = "";
    if (!sheet) return "";
    html += "<div class=\"sheet-stats\">";
    html += "<p class=\"eyebrow-card\">Character stats</p>";
    html += "<p><span>Strength</span><strong>" + sheet.str + "</strong></p>";
    html += "<p><span>Agility</span><strong>" + sheet.agi + "</strong></p>";
    html += "<p><span>Stamina</span><strong>" + sheet.sta + "</strong></p>";
    html += "<p><span>Intellect</span><strong>" + sheet.int + "</strong></p>";
    html += "<p><span>Spirit</span><strong>" + sheet.spi + "</strong></p>";
    html += "<p><span>Health</span><strong>" + sheet.hp + "</strong></p>";
    html += "<p><span>Attack</span><strong>" + sheet.atk + "</strong></p>";
    html += "<p><span>Defense</span><strong>" + sheet.def + "</strong></p>";
    html += "<p><span>Speed</span><strong>" + sheet.spd + "</strong></p>";
    html += "<p><span>Critical strike</span><strong>" + Math.round(sheet.crit * 100) + "%</strong></p>";
    if (sheet.heal) html += "<p><span>Mending</span><strong>" + sheet.heal + "</strong></p>";
    html += "<p class=\"meta\">Stamina adds health. Strength or Agility adds attack. Agility adds defense and critical strike. Intellect and Spirit strengthen mending.</p>";
    html += "</div>";
    return html;
  }

  function companyScreen() {
    return state.screen === "character" || state.screen === "bags";
  }

  function synergyText() {
    return Roak.synergyLines(state).join(" ");
  }

  function expandHtml() {
    var html = "<div class=\"expand-card\">";
    var i, site, open, standing, status;
    html += "<p class=\"eyebrow-card\">How the Homefront grows</p>";
    html += "<h3>Rebuild sites</h3>";
    html += "<p>The Homefront starts at Fernfield. New sites open as the march reaches them. The village elders coordinate every open rebuild. Caravan stops open behind the company as ground is taken.</p>";
    html += "<div class=\"site-list\">";
    for (i = 0; i < Roak.sites.length; i++) {
      site = Roak.sites[i];
      open = Roak.siteOpen(state, site.id);
      standing = Roak.siteStanding(state, site.id);
      status = open ? standing + " of 4 standing" : "Locked";
      html += "<button data-action=\"site\" data-site=\"" + site.id + "\" aria-pressed=\"" + (state.selectedSite === site.id) + "\">" +
        "<strong>" + esc(site.name) + "</strong>" +
        "<span class=\"meta\">" + esc(status) + " · " + esc(site.how) + "</span>" +
        "<span class=\"meta\">" + esc(site.work) + "</span></button>";
    }
    html += "</div>";
    html += "<p class=\"meta\">Caravan stops opened: " + (state.cleared ? state.cleared.length : 0) + ". Each cleared fight on the road opens another stop behind the company.</p>";
    html += "</div>";
    return html;
  }

  function homeHtml() {
    var site = Roak.siteDef(state.selectedSite || "fernfield");
    var plots = Roak.sitePlots(state, site.id);
    var open = Roak.siteOpen(state, site.id);
    var plot = plots[state.selectedPlot];
    var def = plot && plot.kind ? buildingDef(plot.kind) : null;
    var html = navHtml();
    var p, i, b, afford, taken, phase, timer, hearth, recover, n;
    html += expandHtml();
    html += onboardHtml("home");
    html += "<h2>" + esc(site.name) + "</h2>";
    if (site.id === "fernfield") {
      html += "<p class=\"lede\">Burned Fernfield. The Crystal Waters still run past the black timber. The mill-wheel still turns, the stone bridge still stands, and the well in the market square is still good. The chapel is foundations. The Skye cottage is partly standing, and the herb garden is trampled and alive. Click a plot on the ground, or use the numbered plots below. Each plot is empty, then under repair, then standing.</p>";
    } else {
      html += "<p class=\"lede\">" + esc(site.work) + " Click a plot on the ground, or use the numbered plots below. Each plot is empty, then under repair, then standing.</p>";
    }
    if (!open) html += "<p>" + esc(site.how) + "</p>";
    html += "<p class=\"meta\">Prosperity: " + Math.round(Roak.prosperity(state) * 10) / 10 + " works standing across the Homefront. Smoke and warm windows follow the work.</p>";
    html += "<div class=\"nav\">";
    for (p = 0; p < 4; p++) {
      html += "<button data-action=\"plot\" data-plot=\"" + p + "\" aria-pressed=\"" + (state.selectedPlot === p) + "\">Plot " + (p + 1) + "</button>";
    }
    html += "</div>";
    if (!open) {
      html += "<h3>This site is locked</h3><p>" + esc(site.how) + "</p>";
    } else if (!plot || plot.phase === "empty") {
      html += "<h3>This plot · empty</h3><div class=\"build-list\">";
      for (i = 0; i < site.buildings.length; i++) {
        b = buildingDef(site.buildings[i]);
        if (!b) continue;
        taken = Roak.hasKindOnSite(state, site.id, b.id);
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
      html += "<p>They are on the road. Calypsa makes salves now and then, but never more than three. Bandages come from the Homefront by caravan.</p>";
      n = Math.min(3, state.resources.bandages || 0);
      html += "<button data-action=\"dispatch\" " + (!n || state.caravan ? "disabled" : "") + ">Send bandages by caravan" + (n ? " (" + n + ")" : "") + "</button>";
      if (state.caravan) html += "<p>Caravan on the road. <span data-timer=\"caravan\">" + secsUntil(state.caravan.arrivesAt) + "</span></p>";
      else html += "<p class=\"meta\">Early on, a caravan takes about one minute. The farther east the company marches, the longer the cart takes. Nothing attacks it.</p>";
      html += gearHtml(false);
    }
    html += chronicleHtml();
    html += "<p class=\"note\">The four heroes stay fixed. Followers can be killed. Gear can be looted or made, and it cannot be upgraded. The road runs from Fernfield to the Pit.</p>";
    html += "<button class=\"tiny\" data-action=\"reset\">Abandon this camp</button>";
    return html;
  }

  function selectedNode() {
    var node = Roak.nodeById(state.selectedNode);
    var region = Roak.currentRegionId(state);
    var next = Roak.nextNodeId(state);
    if (!node || (node.region || "greenfields") !== region) {
      node = Roak.nodeById(next) || (Roak.regionNodes(region)[0]) || Roak.nodes[0];
      state.selectedNode = node.id;
    }
    return node;
  }

  function postStatus(post, next) {
    if (state.cleared.indexOf(post.id) !== -1) return "Held";
    if (next === post.id) return post.storyOnly ? "Next stop" : "Next fight";
    return "Ahead";
  }

  function nodeGearNames(node) {
    var ids, i, names = [];
    if (!node || !node.gear) return "";
    ids = Array.isArray(node.gear) ? node.gear : [node.gear];
    for (i = 0; i < ids.length; i++) names.push((Roak.gearDef(ids[i]) || { name: ids[i] }).name);
    return names.join(", ");
  }

  function nodeRelicNames(node) {
    var relics = (node && node.relics) || [];
    var i, names = [];
    for (i = 0; i < relics.length; i++) names.push((Roak.relicDef(relics[i]) || { name: relics[i] }).name);
    return names.join(", ");
  }

  function fightFoesHtml(node) {
    var groups = [];
    var seen = {};
    var i, e, g, html = "";
    if (!node.enemies || !node.enemies.length) return "";
    for (i = 0; i < node.enemies.length; i++) {
      e = node.enemies[i];
      if (!seen[e.name]) {
        seen[e.name] = { enemy: e, n: 0 };
        groups.push(seen[e.name]);
      }
      seen[e.name].n += 1;
    }
    html += "<div class=\"foe-preview fight-foes\">";
    for (i = 0; i < groups.length; i++) {
      g = groups[i];
      e = g.enemy;
      html += "<div class=\"foe-chip\"><img src=\"" + (Roak.foeThumb ? Roak.foeThumb(e) : Roak.cutoutSrc(e.kind, e.name)) + "\" alt=\"\">" +
        "<span class=\"copy\">" + esc(e.name) + (g.n > 1 ? " ×" + g.n : "") + (e.boss ? "<span class=\"chip boss\">Boss</span>" : "") +
        "<span class=\"meta\">" + e.hp + " health</span></span></div>";
    }
    html += "</div>";
    return html;
  }

  function stopKind(node) {
    return node.storyOnly ? "Reception" : node.boss ? "Boss fight" : "Fight";
  }

  function fightCardHtml(node, next, recoverLeft, index, total) {
    var cleared = state.cleared.indexOf(node.id) !== -1;
    var status = postStatus(node, next);
    var kind = stopKind(node);
    var gear = nodeGearNames(node);
    var relics = nodeRelicNames(node);
    var html = "<article class=\"stop-brief" + (node.boss ? " boss" : "") + (node.storyOnly ? " reception" : "") + "\">";
    html += "<div class=\"stop-brief-head\">";
    html += "<div class=\"stop-brief-meta\"><p class=\"stop-kicker\">Stop " + (index + 1) + " of " + total + " · " + kind + "</p>" +
      "<span class=\"status-pill " + status.toLowerCase().replace(" ", "-") + "\">" + status + "</span></div>";
    html += "<h3>" + esc(node.name) + "</h3>";
    html += "</div>";
    html += "<div class=\"stop-brief-body\">";
    html += "<p>" + esc(cleared ? node.win : node.story) + "</p>";
    if (cleared) html += "<p class=\"meta\">" + (node.storyOnly ? "This stop has already been received." : "This ground has already been taken. Farm it, or move to the next post.") + "</p>";
    else if (next !== node.id) html += "<p class=\"meta\">The company has not reached this stretch yet. Take the posts in order, west to east.</p>";
    else if (node.storyOnly) html += "<p class=\"meta\">This is the next stop. Greenwatch receives the company. There is no fight here.</p>";
    else html += "<p class=\"meta\">This is the next fight. Set the company, then the battle runs on its own.</p>";
    html += fightFoesHtml(node);
    if (!node.storyOnly) {
      html += "<p class=\"fight-spoils\"><strong>Spoils.</strong> " + esc(spoilText(node.loot)) +
        (gear ? ". Gear: " + esc(gear) : "") +
        (relics ? ". Relics: " + esc(relics) : "") + ".</p>";
    }
    html += "<div class=\"stack\">";
    if (!cleared && node.storyOnly) {
      html += "<button class=\"primary\" data-action=\"receive\" " + (next !== node.id || recoverLeft > 0 ? "disabled" : "") + ">Receive Greenwatch</button>";
    } else if (!cleared) {
      html += "<button class=\"primary\" data-action=\"prep\" " + (next !== node.id || recoverLeft > 0 ? "disabled" : "") + ">Set the company</button>";
    } else if (!node.storyOnly) {
      html += "<button data-action=\"farmprep\" " + (node.boss || node.storyOnly || Roak.farmSupply(state) < 1 || recoverLeft > 0 || state.farming ? "disabled" : "") + ">Farm this ground</button>";
      if (node.boss) html += "<p class=\"meta\">This ground is a story fight. It is not farmed.</p>";
      if (state.farming) html += "<button data-action=\"stopfarm\">Stop farming</button>";
      html += "<p class=\"meta\">Repeat farming spends a salve, or a bandage if no salve remains. It can run on its own, and it tells no story.</p>";
    }
    html += "</div>";
    if (recoverLeft > 0) html += "<p>They are recovering. <span data-timer=\"recover\">" + secsUntil(state.recoveringUntil) + "</span></p>";
    html += "</div></article>";
    return html;
  }

  function roadHtml() {
    var next = Roak.nextNodeId(state);
    var recoverLeft = state.recoveringUntil - Date.now();
    var regionId = Roak.currentRegionId(state);
    var region = Roak.regionById(regionId);
    var html = navHtml();
    var posts = Roak.regionNodes(regionId);
    var openNode = Roak.nodeById(state.selectedNode);
    var nextPost = next ? Roak.nodeById(next) : null;
    var pi, post, status, selected, heldCount = 0, openIndex = -1;
    var nextHere = nextPost && (nextPost.region || "greenfields") === regionId;
    if (state.selectedNode && (!openNode || (openNode.region || "greenfields") !== regionId)) {
      state.selectedNode = next || (posts[0] && posts[0].id) || "";
      openNode = Roak.nodeById(state.selectedNode);
    }
    for (pi = 0; pi < posts.length; pi++) {
      if (state.cleared.indexOf(posts[pi].id) !== -1) heldCount += 1;
      if (posts[pi].id === state.selectedNode) openIndex = pi;
    }
    html += "<div class=\"road-card\">";
    html += "<p class=\"eyebrow-card\">" + esc(region.season) + " · " + esc(region.name) + "</p>";
    html += "<h2>March east</h2>";
    html += "<p class=\"march-tally\">" + heldCount + " of " + posts.length + " held" +
      (nextHere ? " · Next: " + esc(nextPost.name) : "") + "</p>";
    html += onboardHtml("road");
    html += "<h3 class=\"road-label\">The road</h3>";
    html += "<ol class=\"march-rail\">";
    for (pi = 0; pi < posts.length; pi++) {
      post = posts[pi];
      status = postStatus(post, next);
      selected = state.selectedNode === post.id;
      html += "<li>";
      html += "<button class=\"march-stop" +
        (selected ? " on" : "") +
        (status === "Held" ? " held" : "") +
        (next === post.id ? " next" : "") +
        (post.boss ? " boss" : "") +
        (post.storyOnly ? " reception" : "") +
        "\" data-action=\"node\" data-node=\"" + post.id + "\" aria-pressed=\"" + selected + "\" aria-expanded=\"" + selected + "\">" +
        "<span class=\"stop-mark\">" + (pi + 1) + "</span>" +
        "<span class=\"stop-copy\"><span class=\"stop-name\">" + esc(post.name) + "</span>" +
        (post.storyOnly || post.boss ? "<span class=\"stop-kind\">" + stopKind(post) + "</span>" : "") +
        "</span>" +
        "<span class=\"stop-status " + status.toLowerCase().replace(" ", "-") + "\">" + status + "</span></button>";
      html += "</li>";
    }
    html += "</ol>";
    if (openIndex !== -1) html += fightCardHtml(posts[openIndex], next, recoverLeft, openIndex, posts.length);
    else {
      html += "<div class=\"stop-brief empty\">";
      html += "<div class=\"stop-brief-head\"><div class=\"stop-brief-meta\"><p class=\"stop-kicker\">No stop open</p></div><h3>Choose a stop</h3></div>";
      html += "<div class=\"stop-brief-body\"><p>Open a stop on the road above to read the ground" +
        (nextHere ? ". The next " + (nextPost.storyOnly ? "stop" : "fight") + " is " + esc(nextPost.name) : "") + ".</p></div>";
      html += "</div>";
    }
    html += "<button data-action=\"homeward\" " + (recoverLeft > 0 ? "disabled" : "") + ">Bring the company home</button>";
    html += "<h3>Road cache</h3>";
    if (Roak.cacheEmpty(state.cache)) html += "<p>Empty.</p>";
    else {
      html += "<p>" + esc(costText(state.cache)) + "</p>";
      html += "<button data-action=\"haul\" " + (state.caravan ? "disabled" : "") + ">Haul spoils home</button>";
    }
    if (state.caravan) html += "<p>Caravan on the road. <span data-timer=\"caravan\">" + secsUntil(state.caravan.arrivesAt) + "</span></p>";
    html += "<p class=\"meta\">Salves with them: " + (state.partySalves || 0) + ". Bandages with them: " + state.partyBandages + ".</p>";
    if (!next && state.cleared.indexOf("pit") !== -1) {
      html += "<p>Noctheris is dead. The party has left the mountains. Fernfield is still the work waiting at home.</p>";
    }
    html += "</div>";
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
    html += onboardHtml("prepare");
    html += "<h2>" + (farm ? "Farm · " : "") + esc(node.name) + "</h2>";
    html += "<p>Place the company, then the fight resolves on its own. The four heroes always march. Van draws most blows while he stands in the front two columns. The heroes can fall down. They do not die. Followers can be killed.</p>";
    html += "<p class=\"meta\">" + esc(synergyText()) + "</p>";
    if (Roak.built(state, "hearth")) html += "<p class=\"meta\">Hearth hall: +12 health.</p>";
    if (Roak.built(state, "smith")) html += "<p class=\"meta\">Smithy: +4 attack.</p>";
    if (Roak.built(state, "herb")) html += "<p class=\"meta\">Herb shed: mending is a little surer.</p>";
    html += "<div class=\"roster\">";
    roster = Roak.partyUnits(state);
    for (i = 0; i < roster.length; i++) {
      h = roster[i];
      held = Roak.heldLoadout(state, h.id);
      gearName = ((held.weapon && (Roak.gearDef(held.weapon.id) || {}).name) || "No weapon") + " · " +
        ((held.armor && (Roak.gearDef(held.armor.id) || {}).name) || "No chest");
      html += "<button data-action=\"unit\" data-unit=\"" + h.id + "\" class=\"unit-card" + (state.selectedUnit === h.id ? " on" : "") + "\" aria-pressed=\"" + (state.selectedUnit === h.id) + "\">" +
        (h.follower ? "<img src=\"" + (Roak.followerThumb ? Roak.followerThumb() : "art/cutouts/follower.jpg?v=6") + "\" alt=\"\">" : "<img src=\"art/portraits/" + h.id + ".jpg?v=13\" alt=\"\">") +
        "<span class=\"copy\">" + esc(h.name) + " · " + esc(h.role) + "<span class=\"meta\">" + esc(h.kit) + " · " + esc(gearName) + "</span></span></button>";
    }
    html += "</div>";
    html += "<h3>Gear</h3>";
    html += "<p class=\"meta\">Dress the company on the character sheet. Drag gear from the bags onto the matching slot.</p>";
    html += "<div class=\"stack\"><button data-action=\"goto\" data-screen=\"character\">Open company</button></div>";
    html += "<h3>Formation</h3>" + formationHtml();
    html += "<h3 class=\"section-title\">Across the road</h3><div class=\"foe-preview\">";
    for (i = 0; i < node.enemies.length; i++) {
      e = node.enemies[i];
      html += "<div class=\"foe-chip\"><img src=\"" + (Roak.foeThumb ? Roak.foeThumb(e) : Roak.cutoutSrc(e.kind, e.name)) + "\" alt=\"\">" +
        "<span class=\"copy\">" + esc(e.name) + (e.boss ? "<span class=\"chip boss\">Boss</span>" : "") +
        "<span class=\"meta\">" + e.hp + " health</span></span></div>";
    }
    html += "</div>";
    canRevive = state.partyBandages > (farm ? 1 : 0);
    html += "<h3>Healing with them</h3>";
    html += "<p>Salves: " + (state.partySalves || 0) + ". Bandages: " + state.partyBandages + ".</p>";
    html += "<button data-action=\"revive\" aria-pressed=\"" + state.revivePacked + "\" " + (!canRevive && !state.revivePacked ? "disabled" : "") + ">" +
      (state.revivePacked ? "Revive potion packed" : "Pack a revive potion") + "</button>";
    html += "<p class=\"meta\">A revive potion is packed before the fight from one bandage. If a hero goes down, it is spent on its own and brings them back to a sliver of health.</p>";
    html += "<p class=\"meta\">Salves still with the company fire on their own when a standing hero falls below 40% health. Any bandage left after the revive potion binds a hero below 22% health.</p>";
    html += "<div class=\"stack\">";
    html += "<button class=\"primary\" data-action=\"fight\">Begin the fight</button>";
    html += "<button data-action=\"goto\" data-screen=\"road\">Back to the road</button>";
    html += "</div>";
    html += chronicleHtml();
    return html;
  }

  function battleHtml() {
    var b = state.battle;
    var html = navHtml();
    html += "<div class=\"panel-head\"><h2>" + (b && b.over ? (b.win ? "Victory" : "Retreat") : "Battle") + "</h2>";
    if (state.trialFight) html += "<span class=\"chip trial\">Trial fight</span>";
    html += "</div>";
    var i, u, frac, units, kael, boss;
    if (!b) return html + "<p class=\"empty-card\">The road is empty.</p>";
    boss = b.enemies.filter(function (e) { return e.boss; })[0];
    kael = boss;
    html += "<div class=\"battle-banner\" aria-live=\"polite\">";
    html += "<span class=\"banner-kicker\">Now</span>";
    html += "<strong class=\"banner-text\">" + esc(b.action || b.log[0] || "The company is set.") + "</strong>";
    html += "</div>";
    html += "<div class=\"chip-row\">";
    html += "<span class=\"chip\">Next <strong data-next>—</strong></span>";
    html += "<span class=\"chip\">Salves <strong data-salves>" + (state.partySalves || 0) + "</strong></span>";
    html += "<span class=\"chip\">Bandages <strong data-bandages>" + (state.partyBandages || 0) + "</strong></span>";
    if (boss) {
      html += "<span class=\"chip boss" + (boss.phase >= 2 ? " violet" : "") + "\">" + esc(boss.name.split(" ")[0]) +
        " · P" + (boss.phase || 1) + "</span>";
    }
    html += "</div>";
    html += "<h3 class=\"section-title\">Turn order</h3><ol class=\"turn-order timeline\">";
    units = b.heroes.concat(b.enemies).filter(function (unit) { return !unit.down && unit.hp > 0; }).sort(function (a, c) { return a.timer - c.timer; });
    for (i = 0; i < units.length && i < 6; i++) {
      u = units[i];
      html += "<li class=\"" + (u.id === b.actor ? "acting" : "") + "\">" + esc(u.team === "hero" ? u.name.split(" ")[0] : u.name) + "</li>";
    }
    html += "</ol>";
    html += "<h3 class=\"section-title\">Skills</h3><div class=\"skills cards\">";
    for (i = 0; i < b.heroes.length; i++) {
      u = b.heroes[i];
      if (u.down) continue;
      html += "<div class=\"skill-card\"><span class=\"skill-name\">" + esc(u.name.split(" ")[0]) + "</span>" +
        "<span class=\"skill-kind\">" + esc(Roak.skillName(u)) + "</span><span class=\"skill-cd\" data-cd=\"" + u.id + "\"></span></div>";
    }
    html += "</div>";
    html += "<h3 class=\"section-title\">Vitals</h3><div class=\"bars\">";
    units = b.heroes.concat(b.enemies);
    for (i = 0; i < units.length; i++) {
      u = units[i];
      if (u.team === "enemy" && u.hp <= 0) continue;
      frac = Math.max(0, Math.min(1, u.hp / u.max));
      html += "<div class=\"bar-row " + (u.team === "hero" ? "hero" : "foe") + (u.down ? " down" : "") + "\">" +
        "<span class=\"bar-name\">" + esc(u.team === "hero" ? u.name.split(" ")[0] : u.name) + "</span>" +
        "<span class=\"track " + (u.team === "hero" ? "hero" : "") + (u.down ? " down" : "") + "\"><i style=\"width:" + (frac * 100) + "%\"></i></span>" +
        "<span class=\"hpnum\">" + Math.ceil(u.hp) + "</span></div>";
    }
    html += "</div><h3 class=\"section-title\">Battle log</h3><ul class=\"log feed\">";
    for (i = 0; i < b.log.length; i++) html += "<li>" + esc(b.log[i]) + "</li>";
    html += "</ul>";
    if (b.over) {
      html += "<div class=\"stack\"><button class=\"primary\" data-action=\"after\">" + (b.win ? "Back to the road" : "See to the company") + "</button></div>";
    } else {
      html += "<p class=\"meta\">No orders. Preparation is already spent.</p>";
      if (state.farming) html += "<button data-action=\"stopfarm\">Stop farming after this fight</button>";
    }
    return html;
  }

  function loreHtml(entry) {
    var lore = entry.lore;
    if (!lore) return "<p>" + esc(entry.note) + "</p>";
    return "<p><strong>Appearance.</strong> " + esc(lore.appearance) + "</p>" +
      "<p><strong>Origin.</strong> " + esc(lore.origin) + "</p>" +
      "<p><strong>Behavior.</strong> " + esc(lore.behavior) + "</p>" +
      "<p><strong>Abilities.</strong> " + esc(lore.abilities) + "</p>" +
      "<p><strong>Weaknesses.</strong> " + esc(lore.weaknesses) + "</p>" +
      "<p><strong>Encounter notes.</strong> " + esc(lore.encounter) + "</p>";
  }

  function rangeText(min, max) {
    return min === max ? String(min) : min + "–" + max;
  }

  function spoilText(loot) {
    var parts = [];
    if (!loot) return "none";
    if (loot.timber) parts.push(loot.timber + " timber");
    if (loot.wheat) parts.push(loot.wheat + " wheat");
    if (loot.iron) parts.push(loot.iron + " iron");
    if (loot.bandages) parts.push(loot.bandages + " bandages");
    return parts.length ? parts.join(", ") : "none";
  }

  function recordHtml(entry) {
    var fights = Roak.bestiaryFights ? Roak.bestiaryFights(entry) : [];
    var groups = {};
    var order = [];
    var html = "";
    var i, f, u, name, g, gear, relics, items;
    if (!fights.length) {
      return "<div class=\"beast-record\"><h4>Stats</h4><p>No fight record yet. This creature is not in a current march fight, so it has no combat stats or drops.</p></div>";
    }
    for (i = 0; i < fights.length; i++) {
      for (f = 0; f < fights[i].units.length; f++) {
        u = fights[i].units[f];
        name = u.name;
        if (!groups[name]) {
          groups[name] = { hpMin: u.hp, hpMax: u.hp, atkMin: u.atk, atkMax: u.atk, defMin: u.def, defMax: u.def, spdMin: u.spd, spdMax: u.spd };
          order.push(name);
        } else {
          g = groups[name];
          if (u.hp < g.hpMin) g.hpMin = u.hp;
          if (u.hp > g.hpMax) g.hpMax = u.hp;
          if (u.atk < g.atkMin) g.atkMin = u.atk;
          if (u.atk > g.atkMax) g.atkMax = u.atk;
          if (u.def < g.defMin) g.defMin = u.def;
          if (u.def > g.defMax) g.defMax = u.def;
          if (u.spd < g.spdMin) g.spdMin = u.spd;
          if (u.spd > g.spdMax) g.spdMax = u.spd;
        }
      }
    }
    html += "<div class=\"beast-record\"><h4>Stats</h4>";
    for (i = 0; i < order.length; i++) {
      g = groups[order[i]];
      html += "<div class=\"stat-block\">" + (order.length > 1 ? "<p class=\"stat-name\">" + esc(order[i]) + "</p>" : "") +
        "<div class=\"stat-grid\">" +
        "<span><b>Health</b>" + rangeText(g.hpMin, g.hpMax) + "</span>" +
        "<span><b>Attack</b>" + rangeText(g.atkMin, g.atkMax) + "</span>" +
        "<span><b>Defense</b>" + rangeText(g.defMin, g.defMax) + "</span>" +
        "<span><b>Speed</b>" + rangeText(g.spdMin, g.spdMax) + "</span>" +
        "</div></div>";
    }
    html += "<h4>Possible drops</h4><p class=\"meta\">Gear and relics come on the first clear of a fight. Spoils go to the road cache, and farming pays half.</p>";
    for (i = 0; i < fights.length; i++) {
      f = fights[i].node;
      items = [];
      gear = f.gear ? (Array.isArray(f.gear) ? f.gear : [f.gear]) : [];
      relics = f.relics || [];
      for (g = 0; g < gear.length; g++) items.push((Roak.gearDef(gear[g]) || { name: gear[g] }).name);
      for (g = 0; g < relics.length; g++) items.push((Roak.relicDef(relics[g]) || { name: relics[g] }).name);
      html += "<p><strong>" + esc(f.name) + ".</strong> " +
        (items.length ? esc(items.join(", ")) + ". " : "No gear or relic. ") +
        "Spoils: " + esc(spoilText(f.loot)) + ".</p>";
    }
    html += "</div>";
    return html;
  }

  function bestiaryHtml() {
    var html = navHtml();
    var i, entry, region = "";
    if (Roak.syncMet) Roak.syncMet(state);
    html += "<h2>Bestiary</h2>";
    html += "<p class=\"lede\">Every page is open. Click a creature to read the record, stats, and drops. Click it again to close the page.</p>";
    html += "<h3 class=\"section-title\">Entries</h3><div class=\"bestiary-list\">";
    for (i = 0; i < Roak.bestiary.length; i++) {
      entry = Roak.bestiary[i];
      if (entry.regionName !== region) {
        region = entry.regionName;
        html += "<p class=\"region-tag\">" + esc(region) + "</p>";
      }
      html += "<div class=\"beast-entry" + (state.selectedBestiary === entry.id ? " on" : "") + "\">";
      html += "<button class=\"beast-row" + (state.selectedBestiary === entry.id ? " on" : "") + "\" data-action=\"bestiary\" data-entry=\"" + entry.id + "\" aria-pressed=\"" + (state.selectedBestiary === entry.id) + "\" aria-expanded=\"" + (state.selectedBestiary === entry.id) + "\">" +
        "<img src=\"" + (Roak.beastThumb ? Roak.beastThumb(entry) : Roak.cutoutSrc(entry.kind, entry.name)) + "\" alt=\"\">" +
        "<span class=\"copy\">" + esc(entry.name) + (entry.boss ? "<span class=\"chip boss\">Boss</span>" : "") + "</span></button>";
      if (state.selectedBestiary === entry.id) {
        html += "<div class=\"beast-detail beast-copy\"><span class=\"chip\">" + esc(entry.regionName) + (entry.boss ? "</span><span class=\"chip boss\">Boss" : "") + "</span>" +
          loreHtml(entry) + recordHtml(entry) + "</div>";
      }
      html += "</div>";
    }
    html += "</div>";
    return html;
  }

  function titleHtml() {
    var html = "<div class=\"title-card\">";
    html += "<p class=\"eyebrow-card\">Spring 500 AC · The Greenfields</p>";
    html += "<h2>The Fall of Ro'ak</h2>";
    html += "<p class=\"lede\">Fernfield is ash. Raise a hearth, then send the company east. The march runs from the Greenfields to the Pit.</p>";
    html += "<div class=\"stack\">";
    html += "<button class=\"primary\" data-action=\"newmarch\">New march</button>";
    html += "<button data-action=\"continue\" " + (state.titleContinue ? "" : "disabled") + ">Continue</button>";
    html += "</div>";
    html += "<button class=\"tiny\" data-action=\"testing\">" + (state.testing ? "Hide testing controls" : "Testing controls") + "</button>";
    if (state.testing) {
      html += "<div class=\"trial-bar\"><span class=\"trial-label\">Testing</span>";
      html += "<span class=\"meta\">Combat look trials stay on the Homefront, road, and bestiary tabs.</span>";
      html += "</div>";
    }
    html += "<p class=\"meta\">Continue resumes the last camp. New march starts Fernfield over.</p>";
    html += "</div>";
    return html;
  }

  function onboardHtml(where) {
    var text;
    if (!state.onboard) state.onboard = {};
    if (state.onboard[where]) return "";
    if (where === "home") text = "Homefront first. Click a plot, raise the hearth hall, then send the company east. Hartwick opens once that hearth stands. Caravans bring road spoils home.";
    else if (where === "road") text = "Open a stop on the road. Take them west to east. Most are fights. Greenwatch is a reception. Open the same stop again to close it. Set the company before a fight.";
    else if (where === "bags" || where === "character") text = "Company opens the character sheet and the bags together. The sheet uses the Classic slots. Hover an item for its stats. Drag gear onto the matching slot, or right-click to equip the selected person. Right-click a worn piece to put it back.";
    else text = "Place Van in front, Vallen where the line is thin, and Runlan and Calypsa behind. Pack a revive bandage if you have one. Then the fight resolves without orders.";
    return "<div class=\"onboard\"><p>" + text + "</p><button class=\"tiny\" data-action=\"onboard\" data-where=\"" + where + "\">Understood</button></div>";
  }

  function resultsHtml() {
    var b = state.battle;
    var r = state.lastResult || {};
    var next = r.next ? Roak.nodeById(r.next) : null;
    var html = navHtml();
    var i, name;
    html += "<p class=\"eyebrow-card\">" + (r.farm ? "Farm" : "Battle") + "</p>";
    html += "<h2>" + (r.win ? "The ground is held" : "The company falls back") + "</h2>";
    html += "<p class=\"lede\">" + esc(r.nodeName || (b && b.nodeId) || "The road") + (r.win ? " is finished." : " is not finished. The road is not lost.") + "</p>";
    if (r.win && r.loot) html += "<p>Spoils to the road cache: " + esc(costText(r.loot)) + (r.farm ? " Farm yields half." : "") + "</p>";
    if (r.gear && r.gear.length) {
      html += "<p>Gear kept: " + r.gear.map(function (gid) { return esc((Roak.gearDef(gid) || { name: gid }).name); }).join(", ") + ".</p>";
    }
    if (r.relics && r.relics.length) {
      html += "<p>Relics kept: " + r.relics.map(function (rid) { return esc((Roak.relicDef(rid) || { name: rid }).name); }).join(", ") + ".</p>";
    }
    if (r.dead && r.dead.length) html += "<p>Followers killed: " + esc(r.dead.join(", ")) + ". Their gear comes home ruined.</p>";
    if (r.down && r.down.length) html += "<p>Heroes down at the end: " + esc(r.down.join(", ")) + ". The four cannot die.</p>";
    if (!r.win) html += "<p>They recover, then the same post can be tried again. Preparation is the difference.</p>";
    if (r.win && next) html += "<p>Next: " + esc(next.name) + (next.storyOnly ? " · reception" : " · fight") + ".</p>";
    if (r.win && !next) html += "<p>Noctheris is dead. Fernfield is still the work waiting at home.</p>";
    html += "<div class=\"stack\"><button class=\"primary\" data-action=\"after\">" + (r.win ? "Back to the road" : "See to the company") + "</button></div>";
    if (b && b.log) {
      html += "<h3 class=\"section-title\">Last actions</h3><ul class=\"log feed\">";
      for (i = 0; i < Math.min(4, b.log.length); i++) html += "<li>" + esc(b.log[i]) + "</li>";
      html += "</ul>";
    }
    return html;
  }

  function renderPanel() {
    var html;
    if (state.screen === "title") html = titleHtml();
    else if (state.screen === "home") html = homeHtml();
    else if (state.screen === "prepare") html = prepareHtml();
    else if (state.screen === "result") html = resultsHtml();
    else if (state.screen === "battle") html = battleHtml();
    else if (state.screen === "bestiary") html = bestiaryHtml();
    else if (companyScreen()) html = bagsHtml();
    else html = roadHtml();
    panel.innerHTML = html;
    if (lastPanelScreen !== state.screen) {
      panel.scrollTop = 0;
      lastPanelScreen = state.screen;
    }
    document.querySelector(".layout").classList.toggle("bestiary-view", state.screen === "bestiary");
    document.querySelector(".layout").classList.toggle("company-view", companyScreen());
    canvas.parentElement.classList.toggle("bestiary-stage", state.screen === "bestiary");
    canvas.parentElement.classList.toggle("company-stage", companyScreen());
    if (companyUi) {
      companyUi.classList.toggle("hidden", !companyScreen());
      companyUi.innerHTML = companyScreen() ? companyUiHtml() : "";
    }
    fit();
    var label = "Anime view of " + Roak.siteDef(state.selectedSite || "fernfield").name + ", the Homefront";
    if (state.screen === "title") label = "Anime view of burned Fernfield, the Homefront";
    if (state.screen === "road" || state.screen === "prepare") label = "Anime view of the east road through " + Roak.regionById(Roak.currentRegionId(state)).name + ". The company holds the road, facing east.";
    if (state.screen === "battle" || state.screen === "result") label = "Anime view of the company fighting on the road";
    if (state.screen === "bestiary") label = "Animated bestiary figure";
    if (companyScreen()) label = "Character sheet for the selected company member";
    canvas.setAttribute("aria-label", label);
    if (state.screen === "bestiary") {
      var openEntry = panel.querySelector(".beast-entry.on");
      if (openEntry) openEntry.scrollIntoView({ block: "nearest" });
    }
    if (state.screen === "road" && revealBrief) {
      var brief = panel.querySelector(".stop-brief");
      revealBrief = false;
      if (brief) brief.scrollIntoView({ block: "nearest" });
    }
  }

  function paintStory() {
    var beat, line;
    if (!state.story || !Roak.story[state.story.id]) {
      storyEl.classList.add("hidden");
      lastStoryKey = "";
      return;
    }
    beat = Roak.story[state.story.id];
    line = beat.lines[state.story.line] || beat.lines[0];
    storyEl.classList.remove("hidden");
    if (lastStoryKey !== state.story.id + ":" + state.story.line) {
      lastStoryKey = state.story.id + ":" + state.story.line;
      storyKicker.textContent = beat.kicker;
      storyTitle.textContent = beat.title;
      storyWho.textContent = line.who || "";
      storyText.textContent = line.text;
      storyNext.textContent = state.story.line >= beat.lines.length - 1 ? "Close" : "Continue";
    }
    if (storyArt.width !== Roak.W || storyArt.height !== Roak.H) {
      storyArt.width = Roak.W;
      storyArt.height = Roak.H;
    }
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
        plot = Roak.sitePlots(state, state.selectedSite || "fernfield")[state.selectedPlot];
        if (plot && plot.readyAt) text = secsUntil(plot.readyAt);
      }
      if (el.textContent !== text) el.textContent = text;
    }
    if (state.battle && !state.battle.over) {
      var nextEl = panel.querySelector("[data-next]");
      var cds = panel.querySelectorAll("[data-cd]");
      var salvesEl = panel.querySelector("[data-salves]");
      var bandEl = panel.querySelector("[data-bandages]");
      var order, unit, cdText;
      order = state.battle.heroes.concat(state.battle.enemies).filter(function (entry) {
        return !entry.down && entry.hp > 0;
      }).sort(function (a, c) { return a.timer - c.timer; });
      if (nextEl) {
        text = order[0] ? (order[0].team === "hero" ? order[0].name.split(" ")[0] : order[0].name) : "—";
        if (nextEl.textContent !== text) nextEl.textContent = text;
      }
      for (i = 0; i < cds.length; i++) {
        el = cds[i];
        unit = null;
        for (var h = 0; h < state.battle.heroes.length; h++) {
          if (state.battle.heroes[h].id === el.getAttribute("data-cd")) unit = state.battle.heroes[h];
        }
        if (!unit) continue;
        if (unit.heal || unit.smite) cdText = unit.ability > 0 ? unit.ability.toFixed(1) + "s" : "ready";
        else if (unit.id === "runlan" || unit.aimed) cdText = ((unit.swing || 0) % 3) + "/3";
        else cdText = "ready";
        if (el.textContent !== cdText) el.textContent = cdText;
      }
      if (salvesEl && salvesEl.textContent !== String(state.partySalves || 0)) salvesEl.textContent = String(state.partySalves || 0);
      if (bandEl && bandEl.textContent !== String(state.partyBandages || 0)) bandEl.textContent = String(state.partyBandages || 0);
      var bannerEl = panel.querySelector(".banner-text");
      var act = state.battle.action || state.battle.log[0] || "";
      if (bannerEl && bannerEl.textContent !== act) bannerEl.textContent = act;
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
    Roak.queueStory(state, nodeId);
  }

  function onPanelClick(event) {
    var b = event.target.closest("[data-action]");
    if (!b || b.disabled) return;
    var action = b.getAttribute("data-action");
    if (action === "newmarch") {
      if (state.titleContinue && !window.confirm("Start a new march? The current camp will be abandoned.")) return;
      localStorage.removeItem(Roak.SAVE);
      state = Roak.createState();
      state.screen = "home";
      state.titleContinue = false;
      lastRes = {};
      mark();
    } else if (action === "continue") {
      if (!state.titleContinue) return;
      state = normalize(load());
      state.screen = state.partyAway ? "road" : "home";
      if (!state.seen.fall) state.story = { id: "fall", line: 0 };
      mark();
    } else if (action === "testing") {
      state.testing = !state.testing;
      mark();
    } else if (action === "onboard") {
      if (!state.onboard) state.onboard = {};
      state.onboard[b.getAttribute("data-where")] = true;
      mark();
    } else if (action === "receive") {
      if (Roak.receiveStop(state, state.selectedNode)) mark();
    } else if (action === "plot") {
      state.selectedPlot = Number(b.getAttribute("data-plot"));
      mark();
    } else if (action === "site") {
      state.selectedSite = b.getAttribute("data-site");
      state.selectedPlot = 0;
      state.screen = "home";
      if (state.selectedSite === "hartwick" && Roak.siteOpen(state, "hartwick")) Roak.queueStory(state, "hartwickVisit");
      mark();
    } else if (action === "node") {
      var nodeId = b.getAttribute("data-node");
      state.selectedNode = state.selectedNode === nodeId ? "" : nodeId;
      revealBrief = false;
      mark();
    } else if (action === "goto") {
      var screen = b.getAttribute("data-screen");
      if (state.trialFight) Roak.restoreTrialIfNeeded(state);
      if (screen === "road" && !state.partyAway) return;
      if (screen === "bags") screen = "character";
      state.screen = screen;
      state.pendingFarm = false;
      if (screen === "road") state.selectedNode = Roak.nextNodeId(state) || state.selectedNode;
      mark();
    } else if (action === "bestiary") {
      var entryId = b.getAttribute("data-entry");
      if (state.selectedBestiary === entryId) state.selectedBestiary = "";
      else {
        state.selectedBestiary = entryId;
        state.lastBestiary = entryId;
      }
      state.screen = "bestiary";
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
    } else if (action === "craft") {
      if (Roak.craftGear(state, b.getAttribute("data-gear"))) mark();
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
    } else if (action === "stopfarm") {
      state.farming = null;
      mark();
    } else if (action === "unit") {
      state.selectedUnit = b.getAttribute("data-unit");
      if (!companyScreen() && state.screen !== "prepare") state.screen = "character";
      mark();
    } else if (action === "cell") {
      placeUnit(state.selectedUnit, Number(b.getAttribute("data-c")), Number(b.getAttribute("data-r")));
    } else if (action === "revive") {
      state.revivePacked = !state.revivePacked;
      mark();
    } else if (action === "fight") {
      if (Roak.beginBattle(state, state.selectedNode, state.pendingFarm)) {
        state.farming = state.pendingFarm ? state.selectedNode : null;
        state.pendingFarm = false;
        mark();
      }
    } else if (action === "trial") {
      if (Roak.beginBattleTrial(state, b.getAttribute("data-node"))) mark();
    } else if (action === "after") {
      if (state.trialFight) Roak.restoreTrialIfNeeded(state);
      else {
        state.screen = "road";
        state.battle = null;
        state.farming = null;
      }
      mark();
    } else if (action === "reset") {
      if (window.confirm("Abandon this camp and start the march over?")) {
        localStorage.removeItem(Roak.SAVE);
        state = Roak.createState();
        state.screen = "title";
        state.titleContinue = false;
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
    var p, plot;
    if (state.story) return;
    p = worldPoint(event);
    if (state.screen === "title") return;
    if (state.screen === "home") {
      plot = Roak.hitHome(p.x, p.y);
      if (plot !== -1) {
        state.selectedPlot = plot;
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
    if (state.screen === "title") hot = false;
    else if (state.screen === "home") hot = Roak.hitHome(p.x, p.y) !== -1;
    canvas.style.cursor = hot ? "pointer" : "default";
  }

  function fit() {
    var wrap = canvas.parentElement;
    var maxW = wrap.clientWidth - 24;
    var maxH = wrap.clientHeight - 24;
    scale = Math.min(maxW / Roak.W, maxH / Roak.H);
    if (scale < 0.4) scale = 0.4;
    var w = Math.round(Roak.W * scale);
    var h = Math.round(Roak.H * scale);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    canvas.width = Roak.W;
    canvas.height = Roak.H;
    storyArt.style.width = w + "px";
    storyArt.style.height = h + "px";
    storyEl.style.width = w + "px";
    storyEl.style.height = h + "px";
    if (companyUi) {
      companyUi.style.width = w + "px";
      companyUi.style.height = h + "px";
    }
  }

  function frame(now) {
    var gap = (now - last) / 1000;
    if (gap < 0) gap = 0;
    if (gap > 1) gap = 1;
    last = now;
    clock += Math.min(gap, 0.05);
    if (!state.story && Roak.tickWorld(state, gap, Date.now())) mark();
    if (!state.story && state.farming && state.screen === "result" && state.battle && state.battle.over) {
      if (state.battle.win && Roak.farmSupply(state) > 0) {
        state.battle = null;
        state.screen = "road";
        if (!Roak.beginBattle(state, state.farming, true)) state.farming = null;
        mark();
      } else {
        state.farming = null;
        mark();
      }
    }
    if (!state.story && state.screen === "battle" && state.battle && !state.battle.over) {
      var before = state.battle.log[0];
      var beforeAction = state.battle.action;
      Roak.tickBattle(state, Math.min(gap, 0.1));
      if (state.battle.over || state.battle.log[0] !== before || state.battle.action !== beforeAction) mark();
    }
    Roak.tickVfx(Math.min(gap, 0.05));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = true;
    var eyebrow = document.querySelector(".eyebrow");
    if (eyebrow) {
      var region = Roak.regionById(state.partyAway ? Roak.currentRegionId(state) : "greenfields");
      var eye = region.season + " · " + region.name;
      if (eye !== lastEyebrow) {
        eyebrow.textContent = eye;
        lastEyebrow = eye;
      }
    }
    Roak.draw(ctx, state, clock);
    paintResources();
    paintStory();
    if (uiDirty) {
      if (!itemDrag.active) {
        renderPanel();
        uiDirty = false;
      }
    } else {
      paintTimers();
    }
    if (saveTimer > 0) {
      saveTimer -= gap * 1000;
      if (saveTimer <= 0) saveNow();
    }
    requestAnimationFrame(frame);
  }

  var itemDrag = { active: false, moved: false, from: null, entry: null, x: 0, y: 0 };

  function hideTip() {
    if (!itemTip) return;
    itemTip.classList.add("hidden");
    itemTip.innerHTML = "";
  }

  function showTip(entry, x, y, compare) {
    var pad = 16;
    var left, top;
    if (!itemTip || !entry) return;
    itemTip.innerHTML = itemTipHtml(entry, compare ? state.selectedUnit : null);
    itemTip.classList.remove("hidden");
    left = x + 18;
    top = y + 18;
    if (left + itemTip.offsetWidth > window.innerWidth - pad) left = x - itemTip.offsetWidth - 12;
    if (top + itemTip.offsetHeight > window.innerHeight - pad) top = y - itemTip.offsetHeight - 12;
    itemTip.style.left = Math.max(pad, left) + "px";
    itemTip.style.top = Math.max(pad, top) + "px";
  }

  function bagEntryAt(index) {
    Roak.syncBags(state);
    return state.bagSlots[index] || null;
  }

  function heldEntry() {
    var sheet;
    if (!itemDrag.from) return null;
    if (itemDrag.from.type === "bag") return bagEntryAt(itemDrag.from.index);
    sheet = Roak.unitSheet(state, state.selectedUnit);
    if (!sheet) return null;
    if (sheet.slots && sheet.slots[itemDrag.from.slot]) {
      return { kind: "gear", uid: sheet.slots[itemDrag.from.slot].uid, id: sheet.slots[itemDrag.from.slot].id };
    }
    return null;
  }

  function setGhost(entry, x, y) {
    var icon;
    if (!itemGhost) return;
    if (!entry) {
      itemGhost.classList.add("hidden");
      itemGhost.innerHTML = "";
      return;
    }
    icon = Roak.itemIcon ? Roak.itemIcon(entry) : "";
    itemGhost.innerHTML = icon ? "<img src=\"" + icon + "\" alt=\"\">" : "";
    itemGhost.classList.remove("hidden");
    itemGhost.style.left = x + 8 + "px";
    itemGhost.style.top = y + 8 + "px";
  }

  function clearDrag() {
    itemDrag.active = false;
    itemDrag.moved = false;
    itemDrag.from = null;
    itemDrag.entry = null;
    setGhost(null);
    document.body.classList.remove("dragging-item");
  }

  function dropOnBag(index) {
    var entry = heldEntry();
    if (!itemDrag.from || !entry) return false;
    if (itemDrag.from.type === "bag") return Roak.moveBagSlot(state, itemDrag.from.index, index);
    if (itemDrag.from.type === "equip") return Roak.unequipToBag(state, state.selectedUnit, itemDrag.from.slot, index);
    return false;
  }

  function dropOnEquip(slot) {
    var entry = heldEntry();
    var def;
    if (!itemDrag.from || !entry || entry.kind !== "gear") return false;
    def = Roak.gearDef(entry.id);
    if (!def || !(Roak.slotAccepts ? Roak.slotAccepts(def.slot, slot) : (def.slot || "mainhand") === slot)) return false;
    if (itemDrag.from.type === "bag") return Roak.equipFromBag(state, itemDrag.from.index, state.selectedUnit, slot);
    if (itemDrag.from.type === "equip" && itemDrag.from.slot === slot) return true;
    return false;
  }

  function autoUse(from) {
    var entry, def, sheet;
    if (from.type === "bag") {
      entry = bagEntryAt(from.index);
      if (!entry || entry.kind !== "gear") return false;
      return Roak.equipFromBag(state, from.index, state.selectedUnit);
    }
    if (from.type === "equip") return Roak.unequipToBag(state, state.selectedUnit, from.slot);
    sheet = Roak.unitSheet(state, state.selectedUnit);
    def = sheet;
    return !!def;
  }

  function slotFromEvent(event) {
    var bag = event.target.closest("[data-bag]");
    var eq = event.target.closest("[data-equip-slot]");
    if (bag) return { type: "bag", index: Number(bag.getAttribute("data-bag")) };
    if (eq) return { type: "equip", slot: eq.getAttribute("data-equip-slot") };
    return null;
  }

  function entryFromSlot(slot) {
    var sheet;
    if (!slot) return null;
    if (slot.type === "bag") return bagEntryAt(slot.index);
    sheet = Roak.unitSheet(state, state.selectedUnit);
    if (!sheet) return null;
    if (sheet.slots && sheet.slots[slot.slot]) return { kind: "gear", uid: sheet.slots[slot.slot].uid, id: sheet.slots[slot.slot].id };
    return null;
  }

  function onItemPointerDown(event) {
    var slot, entry;
    if (!companyScreen() || event.button !== 0) return;
    slot = slotFromEvent(event);
    if (!slot) return;
    entry = entryFromSlot(slot);
    if (itemDrag.active && itemDrag.from) {
      event.preventDefault();
      if (slot.type === "bag") dropOnBag(slot.index);
      else dropOnEquip(slot.slot);
      clearDrag();
      mark();
      return;
    }
    if (!entry) return;
    itemDrag.active = true;
    itemDrag.moved = false;
    itemDrag.from = slot;
    itemDrag.entry = entry;
    itemDrag.x = event.clientX;
    itemDrag.y = event.clientY;
    hideTip();
  }

  function onItemPointerMove(event) {
    var slot, entry;
    if (itemDrag.active && itemDrag.from) {
      if (Math.abs(event.clientX - itemDrag.x) + Math.abs(event.clientY - itemDrag.y) > 4) itemDrag.moved = true;
      if (itemDrag.moved) {
        document.body.classList.add("dragging-item");
        setGhost(itemDrag.entry, event.clientX, event.clientY);
      }
      return;
    }
    if (!companyScreen()) {
      hideTip();
      return;
    }
    slot = slotFromEvent(event);
    entry = entryFromSlot(slot);
    if (entry) showTip(entry, event.clientX, event.clientY, entry.kind === "gear");
    else hideTip();
  }

  function slotFromPoint(x, y) {
    var el = document.elementFromPoint(x, y);
    if (!el) return null;
    return slotFromEvent({ target: el });
  }

  function onItemPointerUp(event) {
    var slot;
    if (!itemDrag.active || !itemDrag.from) return;
    slot = slotFromEvent(event) || slotFromPoint(event.clientX, event.clientY);
    if (itemDrag.moved) {
      if (slot && slot.type === "bag") dropOnBag(slot.index);
      else if (slot && slot.type === "equip") dropOnEquip(slot.slot);
      clearDrag();
      mark();
      return;
    }
    setGhost(itemDrag.entry, event.clientX, event.clientY);
    document.body.classList.add("dragging-item");
  }

  function onItemRightClick(event) {
    var slot;
    if (!companyScreen()) return;
    slot = slotFromEvent(event);
    if (!slot) return;
    event.preventDefault();
    clearDrag();
    if (autoUse(slot)) mark();
  }

  storyNext.addEventListener("click", function () {
    if (Roak.advanceStory(state)) mark();
  });
  panel.addEventListener("click", onPanelClick);
  if (companyUi) companyUi.addEventListener("click", onPanelClick);
  canvas.addEventListener("click", onCanvasClick);
  canvas.addEventListener("mousemove", onCanvasMove);
  panel.addEventListener("pointerdown", onItemPointerDown);
  if (companyUi) companyUi.addEventListener("pointerdown", onItemPointerDown);
  window.addEventListener("pointermove", onItemPointerMove);
  window.addEventListener("pointerup", onItemPointerUp);
  panel.addEventListener("contextmenu", onItemRightClick);
  if (companyUi) companyUi.addEventListener("contextmenu", onItemRightClick);
  window.addEventListener("keydown", function (event) {
    if (state.story || state.screen === "title") return;
    if (event.key === "c" || event.key === "C" || event.key === "b" || event.key === "B") {
      state.screen = "character";
      mark();
    } else if (event.key === "Escape") {
      clearDrag();
      hideTip();
    }
  });
  window.addEventListener("resize", function () { fit(); });
  Roak.initVfx();
  fit();
  Roak.loadArt().then(function () {
    requestAnimationFrame(frame);
  });
})();
