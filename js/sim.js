(function () {
  function emptyPlots() {
    return [
      { kind: null, phase: "empty" },
      { kind: null, phase: "empty" },
      { kind: null, phase: "empty" },
      { kind: null, phase: "empty" }
    ];
  }

  Roak.siteDef = function (id) {
    var i;
    for (i = 0; i < Roak.sites.length; i++) if (Roak.sites[i].id === id) return Roak.sites[i];
    return Roak.sites[0];
  };

  Roak.buildingDef = function (id) {
    var i;
    for (i = 0; i < Roak.buildings.length; i++) if (Roak.buildings[i].id === id) return Roak.buildings[i];
    for (i = 0; i < Roak.siteBuildings.length; i++) if (Roak.siteBuildings[i].id === id) return Roak.siteBuildings[i];
    return null;
  };

  Roak.ensureSites = function (state) {
    if (!state.selectedSite) state.selectedSite = "fernfield";
    if (!state.sitePlots) state.sitePlots = {};
    if (!state.sitePlots.hartwick || state.sitePlots.hartwick.length !== 4) state.sitePlots.hartwick = emptyPlots();
    if (!state.sitePlots.crownhaven || state.sitePlots.crownhaven.length !== 4) state.sitePlots.crownhaven = emptyPlots();
    return state;
  };

  Roak.sitePlots = function (state, siteId) {
    Roak.ensureSites(state);
    if (!siteId || siteId === "fernfield") return state.plots;
    return state.sitePlots[siteId];
  };

  Roak.siteOpen = function (state, siteId) {
    var next, node;
    if (!siteId || siteId === "fernfield") return true;
    if (siteId === "hartwick") return built(state, "hearth");
    if (siteId === "crownhaven") {
      if (state.cleared && state.cleared.indexOf("haven") !== -1) return true;
      next = Roak.nextNodeId(state);
      if (next === "haven") return true;
      node = next ? Roak.nodeById(next) : null;
      return !!(node && (node.region === "demesne" || node.region === "spires" || node.region === "pit"));
    }
    return false;
  };

  function allPlots(state) {
    Roak.ensureSites(state);
    return state.plots.concat(state.sitePlots.hartwick, state.sitePlots.crownhaven);
  }

  function built(state, kind) {
    return allPlots(state).some(function (p) { return p.kind === kind && p.phase === "built"; });
  }

  Roak.built = built;

  Roak.hasKind = function (state, kind) {
    return allPlots(state).some(function (p) { return p.kind === kind; });
  };

  Roak.hasKindOnSite = function (state, siteId, kind) {
    return Roak.sitePlots(state, siteId).some(function (p) { return p.kind === kind; });
  };

  Roak.prosperity = function (state) {
    var n = 0;
    var plots = allPlots(state);
    var i;
    for (i = 0; i < plots.length; i++) {
      if (plots[i].phase === "built") n += 1;
      else if (plots[i].phase === "raising") n += 0.35;
    }
    return n;
  };

  Roak.siteStanding = function (state, siteId) {
    var plots = Roak.sitePlots(state, siteId);
    var n = 0;
    var i;
    for (i = 0; i < plots.length; i++) if (plots[i].phase === "built") n += 1;
    return n;
  };

  Roak.gearDef = function (id) {
    var i;
    for (i = 0; i < Roak.gear.length; i++) if (Roak.gear[i].id === id) return Roak.gear[i];
    return null;
  };

  Roak.relicDef = function (id) {
    var i;
    for (i = 0; i < Roak.relics.length; i++) if (Roak.relics[i].id === id) return Roak.relics[i];
    return null;
  };

  Roak.heroesReady = function (state) {
    var i;
    for (i = 0; i < Roak.heroes.length; i++) {
      if (!state.formation[Roak.heroes[i].id]) return false;
    }
    return true;
  };

  Roak.farmSupply = function (state) {
    return (state.partySalves || 0) + (state.partyBandages || 0);
  };

  Roak.unitDef = function (state, id) {
    var i;
    for (i = 0; i < Roak.heroes.length; i++) if (Roak.heroes[i].id === id) return Roak.heroes[i];
    for (i = 0; i < (state.followers || []).length; i++) {
      if (state.followers[i].id === id && state.followers[i].alive) return state.followers[i];
    }
    return null;
  };

  Roak.partyUnits = function (state) {
    var list = Roak.heroes.slice();
    var i;
    for (i = 0; i < (state.followers || []).length; i++) {
      if (state.followers[i].alive) list.push(state.followers[i]);
    }
    return list;
  };

  Roak.heldGear = function (state, unitId, slot) {
    var i, item, itemSlot;
    if (Roak.migrateGear) Roak.migrateGear(state);
    if (Roak.heldPaper && slot && Roak.PAPER_SLOTS && Roak.PAPER_SLOTS.indexOf(slot) !== -1) {
      return Roak.heldPaper(state, unitId, slot);
    }
    if (slot === "weapon") return Roak.heldGear(state, unitId, "mainhand") || Roak.heldGear(state, unitId, "ranged");
    if (slot === "armor") return Roak.heldGear(state, unitId, "chest") || Roak.heldGear(state, unitId, "back");
    for (i = 0; i < (state.gear || []).length; i++) {
      item = state.gear[i];
      if (item.holder !== unitId) continue;
      itemSlot = item.worn || (Roak.gearSlot ? Roak.gearSlot(item.id) : "mainhand");
      if (!slot || itemSlot === slot) return item;
    }
    return null;
  };

  Roak.heldLoadout = function (state, unitId) {
    var slots = {};
    var i, paper;
    if (Roak.PAPER_SLOTS) {
      for (i = 0; i < Roak.PAPER_SLOTS.length; i++) {
        paper = Roak.PAPER_SLOTS[i];
        slots[paper] = Roak.heldGear(state, unitId, paper);
      }
    }
    slots.weapon = slots.mainhand || slots.ranged || Roak.heldGear(state, unitId, "weapon");
    slots.armor = slots.chest || slots.back || Roak.heldGear(state, unitId, "armor");
    return slots;
  };

  Roak.recruitCostNow = function (state) {
    var cost = { timber: Roak.recruitCost.timber, wheat: Roak.recruitCost.wheat };
    if (built(state, "granary") && cost.wheat > 1) cost.wheat -= 1;
    if (built(state, "hiring") && cost.timber > 1) cost.timber -= 1;
    return cost;
  };

  Roak.roleCounts = function (state) {
    var roles = {};
    var roster = Roak.partyUnits(state).filter(function (src) { return state.formation[src.id]; });
    roster.forEach(function (src) { roles[src.role] = (roles[src.role] || 0) + 1; });
    return roles;
  };

  Roak.synergyLines = function (state) {
    var roles = Roak.roleCounts(state);
    var kinds = 0;
    var name;
    var lines = [];
    for (name in roles) kinds += 1;
    if ((roles.Tank || 0) >= 2) lines.push("Two tanks: +2 defense.");
    if ((roles.Healer || 0) >= 2) lines.push("Two healers: mending is stronger.");
    if ((roles.Damage || 0) >= 2) lines.push("Two damage dealers: +2 attack.");
    if ((roles.Support || 0) >= 2) lines.push("Two supports: faith-strikes recover a little faster.");
    if (kinds >= 4) lines.push("All four roles present: +8% health, and mending is steadier.");
    if (!lines.length) lines.push("No role synergy yet. Followers can fill a missing role.");
    return lines;
  };

  function emptyCell(state) {
    var used = {};
    var id, c, r;
    for (id in state.formation) used[state.formation[id].c + "," + state.formation[id].r] = true;
    for (r = 0; r < 4; r++) {
      for (c = 0; c < 4; c++) {
        if (!used[c + "," + r]) return { c: c, r: r };
      }
    }
    return null;
  }

  Roak.recruit = function (state, poolId) {
    var pool = null;
    var alive = 0;
    var i, cell, follower;
    if (state.partyAway || !built(state, "hearth")) return false;
    for (i = 0; i < Roak.followerPool.length; i++) if (Roak.followerPool[i].pool === poolId) pool = Roak.followerPool[i];
    if (!pool) return false;
    if (pool.after && state.cleared.indexOf(pool.after) === -1) return false;
    for (i = 0; i < state.followers.length; i++) {
      if (state.followers[i].alive) alive += 1;
      if (state.followers[i].alive && state.followers[i].pool === poolId) return false;
    }
    if (alive >= 4) return false;
    if (!pay(state, Roak.recruitCostNow(state))) return false;
    cell = emptyCell(state);
    if (!cell) return false;
    follower = {
      id: "f" + state.nextUid,
      pool: pool.pool,
      name: pool.name,
      role: pool.role,
      kit: pool.kit,
      hp: pool.hp,
      atk: pool.atk,
      def: pool.def,
      spd: pool.spd,
      heal: pool.heal || 0,
      smite: pool.smite || 0,
      mend: pool.mend || 0,
      str: pool.str || 0,
      agi: pool.agi || 0,
      sta: pool.sta || 0,
      int: pool.int || 0,
      spi: pool.spi || 0,
      aimed: !!pool.aimed,
      alive: true,
      follower: true
    };
    state.nextUid += 1;
    state.followers.push(follower);
    state.formation[follower.id] = cell;
    say(state, follower.name + " joins the company. A follower can be killed. The four cannot.");
    return true;
  };

  Roak.equipGear = function (state, uid, unitId, paperSlot) {
    var i, item = null, prev, slot;
    if (!Roak.unitDef(state, unitId)) return false;
    if (Roak.migrateGear) Roak.migrateGear(state);
    for (i = 0; i < state.gear.length; i++) if (state.gear[i].uid === uid) item = state.gear[i];
    if (!item) return false;
    slot = Roak.choosePaperSlot ? Roak.choosePaperSlot(state, unitId, item.id, paperSlot) : (Roak.gearSlot ? Roak.gearSlot(item.id) : "mainhand");
    prev = Roak.heldGear(state, unitId, slot);
    if (prev && prev.uid !== item.uid) {
      prev.holder = item.holder;
      prev.worn = item.holder ? prev.worn : null;
      if (!item.holder) prev.worn = null;
    }
    item.holder = unitId;
    item.worn = slot;
    if (Roak.syncBags) Roak.syncBags(state);
    return true;
  };

  Roak.unequipGear = function (state, unitId) {
    var worn, i, any = false;
    worn = Roak.wornGear ? Roak.wornGear(state, unitId) : [];
    for (i = 0; i < worn.length; i++) {
      worn[i].holder = null;
      worn[i].worn = null;
      any = true;
    }
    if (!any) return false;
    if (Roak.syncBags) Roak.syncBags(state);
    return true;
  };

  Roak.BAG_SLOTS = 40;

  function bagEntryKey(entry) {
    if (!entry) return "";
    if (entry.kind === "gear") return "g:" + entry.uid;
    if (entry.kind === "relic") return "r:" + entry.id;
    return "s:" + entry.kind;
  }

  function gearByUid(state, uid) {
    var i;
    for (i = 0; i < (state.gear || []).length; i++) if (state.gear[i].uid === uid) return state.gear[i];
    return null;
  }

  Roak.bagContents = function (state) {
    var list = [];
    var i, item;
    for (i = 0; i < (state.gear || []).length; i++) {
      item = state.gear[i];
      if (!item.holder) list.push({ kind: "gear", uid: item.uid, id: item.id });
    }
    for (i = 0; i < (state.relics || []).length; i++) {
      list.push({ kind: "relic", id: state.relics[i] });
    }
    if ((state.partySalves || 0) > 0) list.push({ kind: "salves", count: state.partySalves });
    if ((state.partyBandages || 0) > 0) list.push({ kind: "bandages", count: state.partyBandages });
    return list;
  };

  Roak.syncBags = function (state) {
    var want = {};
    var contents = Roak.bagContents(state);
    var slots, i, key, empty;
    if (!state.bagSlots) state.bagSlots = [];
    slots = state.bagSlots;
    while (slots.length < Roak.BAG_SLOTS) slots.push(null);
    for (i = 0; i < contents.length; i++) want[bagEntryKey(contents[i])] = contents[i];
    for (i = 0; i < slots.length; i++) {
      key = bagEntryKey(slots[i]);
      if (!key) continue;
      if (!want[key]) slots[i] = null;
      else {
        slots[i] = want[key];
        delete want[key];
      }
    }
    for (key in want) {
      empty = -1;
      for (i = 0; i < slots.length; i++) if (!slots[i]) { empty = i; break; }
      if (empty === -1) slots.push(want[key]);
      else slots[empty] = want[key];
    }
    return slots;
  };

  Roak.moveBagSlot = function (state, from, to) {
    var slots, swap;
    Roak.syncBags(state);
    slots = state.bagSlots;
    if (from === to || from < 0 || to < 0 || from >= slots.length || to >= slots.length) return false;
    swap = slots[to];
    slots[to] = slots[from];
    slots[from] = swap;
    return true;
  };

  Roak.firstEmptyBag = function (state) {
    var i;
    Roak.syncBags(state);
    for (i = 0; i < state.bagSlots.length; i++) if (!state.bagSlots[i]) return i;
    state.bagSlots.push(null);
    return state.bagSlots.length - 1;
  };

  Roak.equipFromBag = function (state, bagIndex, unitId, paperSlot) {
    var slots, entry, item, slot, prev;
    if (!Roak.unitDef(state, unitId)) return false;
    Roak.syncBags(state);
    slots = state.bagSlots;
    entry = slots[bagIndex];
    if (!entry || entry.kind !== "gear") return false;
    item = gearByUid(state, entry.uid);
    if (!item || item.holder) return false;
    slot = Roak.choosePaperSlot ? Roak.choosePaperSlot(state, unitId, item.id, paperSlot) : Roak.gearSlot(item.id);
    if (paperSlot && Roak.slotAccepts && !Roak.slotAccepts(Roak.itemSlot(item.id), paperSlot)) return false;
    prev = Roak.heldGear(state, unitId, slot);
    if (prev) {
      prev.holder = null;
      prev.worn = null;
    }
    item.holder = unitId;
    item.worn = slot;
    slots[bagIndex] = prev ? { kind: "gear", uid: prev.uid, id: prev.id } : null;
    Roak.syncBags(state);
    return true;
  };

  Roak.unequipToBag = function (state, unitId, slot, bagIndex) {
    var held, slots, dest;
    held = Roak.heldGear(state, unitId, slot);
    if (!held) return false;
    Roak.syncBags(state);
    slots = state.bagSlots;
    dest = bagIndex;
    if (dest == null || dest < 0 || dest >= slots.length || slots[dest]) dest = Roak.firstEmptyBag(state);
    held.holder = null;
    held.worn = null;
    slots[dest] = { kind: "gear", uid: held.uid, id: held.id };
    Roak.syncBags(state);
    return true;
  };

  Roak.unitSheet = function (state, unitId) {
    var src = Roak.unitDef(state, unitId);
    var load, weapon, armor, hp, atk, def, crit, bonus, prim, heal, healPower;
    if (!src) return null;
    load = Roak.heldLoadout(state, unitId);
    weapon = load.weapon ? Roak.gearDef(load.weapon.id) : null;
    armor = load.armor ? Roak.gearDef(load.armor.id) : null;
    bonus = Roak.gearBonus ? Roak.gearBonus(state, unitId) : { atk: (weapon ? weapon.atk : 0) + (armor ? armor.atk : 0), def: (weapon ? weapon.def : 0) + (armor ? armor.def : 0), hp: 0, str: 0, agi: 0, sta: 0, int: 0, spi: 0, heal: 0, healPower: 0, crit: 0 };
    prim = Roak.primaryOf ? Roak.primaryOf(src) : { str: 0, agi: 0, sta: 0, int: 0, spi: 0 };
    hp = src.hp + (src.follower ? 0 : (built(state, "hearth") ? 12 : 0)) + (bonus.hp || 0);
    atk = src.atk + (src.follower ? 0 : (built(state, "smith") ? 4 : 0)) + (bonus.atk || 0);
    def = src.def + (bonus.def || 0);
    heal = (src.heal || 0) + (bonus.heal || 0);
    healPower = (src.healPower || 0) + (bonus.healPower || 0);
    crit = 0.1 + (src.spd || 0) * 0.004 + (bonus.crit || 0);
    if (src.id === "vallen") crit += 0.05;
    if (crit > 0.4) crit = 0.4;
    return {
      unit: src,
      slots: load,
      weapon: load.weapon,
      armor: load.armor,
      weaponDef: weapon,
      armorDef: armor,
      hp: hp,
      atk: atk,
      def: def,
      spd: src.spd,
      crit: crit,
      heal: heal,
      healPower: healPower,
      str: prim.str + (bonus.str || 0),
      agi: prim.agi + (bonus.agi || 0),
      sta: prim.sta + (bonus.sta || 0),
      int: prim.int + (bonus.int || 0),
      spi: prim.spi + (bonus.spi || 0),
      baseStr: prim.str,
      baseAgi: prim.agi,
      baseSta: prim.sta,
      baseInt: prim.int,
      baseSpi: prim.spi
    };
  };

  Roak.craftGear = function (state, gearId) {
    var def = Roak.gearDef(gearId);
    if (!built(state, "smith") || !def || !def.craft) return false;
    if (def.after && state.cleared.indexOf(def.after) === -1) return false;
    if (!pay(state, def.craft)) return false;
    state.gear.push({ uid: state.nextUid, id: def.id, holder: null });
    state.nextUid += 1;
    if (Roak.syncBags) Roak.syncBags(state);
    say(state, def.name + " is made at the smithy. It cannot be improved after this.");
    return true;
  };

  Roak.salvageGear = function (state) {
    var n;
    if (!built(state, "smith") || !state.salvage.length) return false;
    n = state.salvage.length;
    state.salvage = [];
    state.resources.iron = Math.min(Roak.STORE_CAP, (state.resources.iron || 0) + n);
    say(state, "The smith breaks " + n + " ruined piece" + (n === 1 ? "" : "s") + " down into iron.");
    return true;
  };

  Roak.returnHome = function (state) {
    if (!state.partyAway) return false;
    if (state.recoveringUntil > Date.now()) return false;
    if (state.screen === "battle") return false;
    state.partyAway = false;
    state.screen = "home";
    state.resources.bandages = Math.min(Roak.STORE_CAP, (state.resources.bandages || 0) + (state.partyBandages || 0));
    state.resources.salves = Math.min(Roak.STORE_CAP, (state.resources.salves || 0) + (state.partySalves || 0));
    state.partyBandages = 0;
    state.partySalves = 0;
    state.farming = null;
    say(state, "The company comes back to the camp. The road will still be there.");
    return true;
  };

  Roak.nextNodeId = function (state) {
    var i;
    for (i = 0; i < Roak.nodes.length; i++) {
      if (state.cleared.indexOf(Roak.nodes[i].id) === -1) return Roak.nodes[i].id;
    }
    return null;
  };

  Roak.nodeById = function (id) {
    var i;
    for (i = 0; i < Roak.nodes.length; i++) if (Roak.nodes[i].id === id) return Roak.nodes[i];
    return null;
  };

  function say(state, text) {
    state.chronicle.unshift({ text: text });
    if (state.chronicle.length > 12) state.chronicle.length = 12;
  }

  Roak.say = say;

  function pay(state, cost) {
    var k;
    for (k in cost) if ((state.resources[k] || 0) < cost[k]) return false;
    for (k in cost) state.resources[k] -= cost[k];
    return true;
  }

  Roak.canAfford = function (state, cost) {
    var k;
    for (k in cost) if ((state.resources[k] || 0) < cost[k]) return false;
    return true;
  };

  Roak.startBuild = function (state, plotIndex, kind) {
    var siteId = state.selectedSite || "fernfield";
    var plots = Roak.sitePlots(state, siteId);
    var plot = plots[plotIndex];
    var def = Roak.buildingDef(kind);
    var site = Roak.siteDef(siteId);
    if (!Roak.siteOpen(state, siteId)) return false;
    if (!def || !plot || plot.phase !== "empty") return false;
    if (site.buildings.indexOf(kind) === -1) return false;
    if (Roak.hasKindOnSite(state, siteId, kind)) return false;
    if (!pay(state, def.cost)) return false;
    plot.kind = kind;
    plot.phase = "raising";
    plot.readyAt = Date.now() + Roak.BUILD_MS;
    say(state, def.name + " is going up at " + site.name + ".");
    return true;
  };

  function finishSiteBuilds(state, now, plots, stood) {
    var i, plot, def;
    for (i = 0; i < plots.length; i++) {
      plot = plots[i];
      if (plot.phase === "raising" && plot.readyAt && now >= plot.readyAt) {
        plot.phase = "built";
        def = Roak.buildingDef(plot.kind);
        say(state, (def ? def.name : "A building") + " stands.");
        if (plot.kind === "hearth") stood.hearth = true;
        if (plot.kind === "hearth") say(state, "Hartwick can now be reinforced. The Homefront is no longer only Fernfield.");
      }
    }
  }

  function finishBuilds(state, now) {
    var stood = { hearth: false };
    Roak.ensureSites(state);
    finishSiteBuilds(state, now, state.plots, stood);
    finishSiteBuilds(state, now, state.sitePlots.hartwick, stood);
    finishSiteBuilds(state, now, state.sitePlots.crownhaven, stood);
    if (stood.hearth) {
      Roak.queueStory(state, "hearth");
      Roak.queueStory(state, "hartwickVisit");
    }
  }

  Roak.productionRates = function (state) {
    var p = Roak.prosperity(state);
    return {
      timber: (built(state, "hearth") ? 0.1 + p * 0.012 : 0) + (built(state, "market") ? 0.04 : 0) + (built(state, "streets") ? 0.05 : 0),
      wheat: (built(state, "granary") ? 0.1 + p * 0.01 : 0) + (built(state, "market") ? 0.04 : 0),
      iron: (built(state, "smith") ? 0.07 + p * 0.008 : 0) + (built(state, "havenstores") ? 0.04 : 0),
      bandages: (built(state, "herb") ? 0.04 + p * 0.006 : 0) + (built(state, "chapel") ? 0.02 : 0) + (built(state, "stores") ? 0.02 : 0)
    };
  };

  function calypsaMends(state, dt) {
    if (!state.partyAway || state.screen === "battle" || (state.partySalves || 0) >= 3) {
      state.calypsaAcc = 0;
      return false;
    }
    state.calypsaAcc = (state.calypsaAcc || 0) + dt / Roak.CALYPSA_S;
    if (state.calypsaAcc < 1) return false;
    state.calypsaAcc = 0;
    state.partySalves = (state.partySalves || 0) + 1;
    say(state, "Calypsa has made a fresh salve by the road fire. Small healing is her work.");
    return true;
  }

  function produce(state, dt) {
    var rates = Roak.productionRates(state);
    var k, gained = false;
    for (k in rates) {
      if (!rates[k]) continue;
      if ((state.resources[k] || 0) >= Roak.STORE_CAP) {
        state.acc[k] = 0;
        continue;
      }
      state.acc[k] = (state.acc[k] || 0) + rates[k] * dt;
      while (state.acc[k] >= 1 && (state.resources[k] || 0) < Roak.STORE_CAP) {
        state.acc[k] -= 1;
        state.resources[k] = (state.resources[k] || 0) + 1;
        gained = true;
      }
    }
    return gained;
  }

  function deliverCaravan(state, now) {
    var c, k;
    if (!state.caravan || now < state.caravan.arrivesAt) return false;
    c = state.caravan;
    if (c.dir === "party") {
      state.partyBandages += c.goods.bandages || 0;
      say(state, "The caravan reaches the company with bandages.");
    } else {
      for (k in c.goods) state.resources[k] = (state.resources[k] || 0) + (c.goods[k] || 0);
      say(state, "The caravan returns. Spoils are back at the Homefront.");
    }
    state.caravan = null;
    return true;
  }

  Roak.sendBandages = function (state) {
    var n;
    if (!state.partyAway || state.caravan) return false;
    n = Math.min(3, state.resources.bandages);
    if (n < 1) return false;
    state.resources.bandages -= n;
    state.caravan = {
      dir: "party",
      goods: { bandages: n },
      arrivesAt: Date.now() + Roak.caravanMs(state)
    };
    say(state, "A caravan leaves with " + n + " bandage" + (n === 1 ? "" : "s") + ". Early on, the road takes about a minute. The farther east the company marches, the longer the cart takes. Nothing on it is armed for them.");
    return true;
  };

  function cacheEmpty(cache) {
    var k;
    for (k in cache) if (cache[k] > 0) return false;
    return true;
  }

  Roak.cacheEmpty = cacheEmpty;

  Roak.haulCache = function (state) {
    var goods, k, any = false;
    if (state.caravan || cacheEmpty(state.cache)) return false;
    goods = { timber: 0, wheat: 0, iron: 0, bandages: 0, salves: 0 };
    for (k in goods) {
      goods[k] = state.cache[k] || 0;
      if (goods[k] > 0) any = true;
      state.cache[k] = 0;
    }
    if (!any) return false;
    state.caravan = { dir: "home", goods: goods, arrivesAt: Date.now() + Roak.caravanMs(state) };
    say(state, "The caravan takes the road cache home.");
    return true;
  };

  Roak.queueStory = function (state, id) {
    var node = Roak.nodeById ? Roak.nodeById(id) : null;
    if (node) Roak.markMetEnemies(state, node.enemies);
    if (!Roak.story[id]) return false;
    if (state.seen[id]) return false;
    if (state.story && state.story.id === id) return false;
    if (state.story) {
      state.storyQueue = state.storyQueue || [];
      if (state.storyQueue.indexOf(id) === -1) state.storyQueue.push(id);
      return true;
    }
    state.story = { id: id, line: 0 };
    return true;
  };

  Roak.advanceStory = function (state) {
    var beat, next;
    if (!state.story) return false;
    beat = Roak.story[state.story.id];
    if (!beat) {
      state.story = null;
      return true;
    }
    if (state.story.line < beat.lines.length - 1) {
      state.story.line += 1;
      return true;
    }
    state.seen[beat.id] = true;
    if (beat.id === "fall") {
      state.story = { id: "camp", line: 0 };
      return true;
    }
    if (beat.id === "greenwatch") {
      Roak.grantGreenwatchGifts(state);
    }
    state.story = null;
    if (state.storyQueue && state.storyQueue.length) {
      next = state.storyQueue.shift();
      if (!state.seen[next]) state.story = { id: next, line: 0 };
    }
    return true;
  };

  Roak.caravanMs = function (state) {
    return Roak.CARAVAN_MS + ((state.cleared || []).length * 8000);
  };

  Roak.sendParty = function (state) {
    var pack;
    if (state.partyAway) return false;
    if (!built(state, "hearth")) return false;
    if (state.recoveringUntil > Date.now()) return false;
    pack = Math.min(3 - (state.partySalves || 0), state.resources.salves || 0);
    if (pack > 0) {
      state.resources.salves -= pack;
      state.partySalves = (state.partySalves || 0) + pack;
    }
    state.partyAway = true;
    state.screen = "road";
    state.selectedNode = Roak.nextNodeId(state) || "ash";
    say(state, "The company takes the east road. The camp keeps the fire.");
    Roak.queueStory(state, "march");
    return true;
  };

  function interval(spd) {
    return Math.max(1.8, 3.6 - spd * 0.08);
  }

  function strike(atk, def) {
    return Math.max(1, Math.round(atk * 100 / (100 + def)));
  }

  function living(list) {
    return list.filter(function (u) { return !u.down && u.hp > 0; });
  }

  Roak.weaponSkill = function (state, unitId) {
    var held = Roak.heldGear(state, unitId, "mainhand") || Roak.heldGear(state, unitId, "ranged") || Roak.heldGear(state, unitId, "weapon");
    var def = held ? Roak.gearDef(held.id) : null;
    var bonus = Roak.gearBonus ? Roak.gearBonus(state, unitId) : null;
    return (def && def.skill) || (bonus && bonus.skill) || "";
  };

  Roak.skillName = function (unit) {
    if (!unit) return "";
    if (unit.heal) return "Herb-craft";
    if (unit.smite) return "Creator's blessing";
    if (unit.id === "runlan" || unit.aimed) return "Clean shot";
    if (unit.id === "vallen") return "Thin line";
    if (unit.boss) return unit.name;
    return "Strike";
  };

  function livingKind(list, kind) {
    return living(list).filter(function (u) { return u.kind === kind; });
  }

  function foeDown(battle, unit) {
    var i, other;
    if (!unit) return;
    if (unit.kind === "strawman" && !unit.core) {
      unit.core = true;
      unit.down = false;
      unit.hp = Math.max(40, Math.round(unit.max * 0.42));
      unit.def = Math.max(2, unit.def - 4);
      blog(battle, "The straw body tears. The jawbone core still has to be destroyed.");
      return;
    }
    if (unit.kind === "sludge" && !unit.split) {
      unit.split = true;
      unit.hp = Math.max(1, Math.round(unit.max * 0.5));
      unit.down = false;
      battle.enemies.push({
        id: "sludge" + battle.enemies.length,
        name: "Sour-Well Sludge",
        team: "enemy",
        kind: "sludge",
        hp: Math.round(unit.max * 0.42),
        max: Math.round(unit.max * 0.42),
        atk: Math.max(12, unit.atk - 6),
        def: Math.max(4, unit.def - 3),
        spd: unit.spd + 1,
        col: Math.min(1, (unit.col || 0) + 1),
        row: unit.row === 3 ? 0 : (unit.row || 0) + 1,
        timer: interval(unit.spd + 1),
        ability: 99,
        down: false,
        taunt: false,
        swing: 0,
        flash: 0,
        lunge: 0,
        hurt: 0,
        ready: 0,
        ox: 0,
        oy: 0,
        boss: false,
        phase: 0,
        split: true,
        poison: 0,
        bleed: 0,
        rot: 0
      });
      blog(battle, "The Sour-Well Sludge splits. Two smaller masses climb the well wall.");
      return;
    }
    unit.hp = 0;
    unit.down = true;
    blog(battle, unit.name + " falls.");
    if (unit.kind === "crow") {
      if (livingKind(battle.enemies, "crow").length <= Math.floor((battle.crowCount || 1) / 2)) {
        for (i = 0; i < battle.enemies.length; i++) {
          other = battle.enemies[i];
          if (other.kind === "crow" && !other.down && other.hp > 0) {
            other.hp = 0;
            other.down = true;
            blog(battle, "The remaining plague crows scatter.");
          }
        }
      }
    }
    if (unit.leader) {
      for (i = 0; i < battle.enemies.length; i++) {
        other = battle.enemies[i];
        if (other.kind === "hound" && !other.down && other.hp > 0) {
          other.hp = 0;
          other.down = true;
        }
      }
      blog(battle, "The pack leader is down. The Hartwick strays scatter.");
    }
    if (unit.captain) {
      for (i = 0; i < battle.enemies.length; i++) {
        other = battle.enemies[i];
        if (other.kind === "outrider" && other.name === "Crown Road brigand" && !other.down) {
          other.atk = Math.max(10, Math.round(other.atk * 0.7));
        }
      }
      blog(battle, "The brigand with the real sword is down. The rest of the band loses heart.");
    }
    if (unit.kind === "reeve") {
      for (i = 0; i < battle.enemies.length; i++) {
        other = battle.enemies[i];
        if (other.name === "Company spearman" && !other.down) other.atk = Math.max(12, other.atk - 5);
      }
      blog(battle, "The fallen reeve is down. The company formation collapses.");
    }
  }

  function applyFoeHit(battle, unit, foe) {
    if (!unit || !foe || foe.down) return;
    if (unit.kind === "hollow") {
      foe.bleed = Math.max(foe.bleed || 0, 8);
      blog(battle, unit.name + "'s tool leaves a wound that resists mending.");
    }
    if (unit.kind === "crow") {
      foe.rot = Math.min(3, (foe.rot || 0) + 1);
      blog(battle, "Carrion-rot takes hold of " + foe.name + ".");
    }
    if (unit.kind === "spider") {
      foe.poison = Math.max(foe.poison || 0, 7);
      blog(battle, unit.name + " leaves venom in " + foe.name + ".");
    }
    if (unit.kind === "boar") {
      foe.bleed = Math.max(foe.bleed || 0, 6);
    }
    if (unit.kind === "sludge") {
      foe.def = Math.max(0, foe.def - 1);
      blog(battle, "Acid from the well eats at " + foe.name + "'s guard.");
    }
  }

  function pickTarget(attacker, foes) {
    var up = living(foes);
    var taunter, weights, sum, roll, i, best;
    if (!up.length) return null;
    if (attacker.id === "vallen") {
      best = up[0];
      for (i = 1; i < up.length; i++) if (up[i].hp < best.hp) best = up[i];
      return best;
    }
    if (attacker.team === "enemy") {
      if (attacker.kind === "spider" && attacker.max >= 180) {
        best = up[0];
        for (i = 1; i < up.length; i++) if (up[i].col > best.col) best = up[i];
        if (Math.random() < 0.62) return best;
      }
      if (attacker.kind === "kael" && attacker.phase === 1) {
        for (i = 0; i < up.length; i++) if (up[i].id === "vallen") return up[i];
      }
      taunter = null;
      for (i = 0; i < up.length; i++) if (up[i].taunt) taunter = up[i];
      if (taunter && Math.random() < (taunter.col <= 1 ? 0.68 : 0.18)) return taunter;
    }
    weights = up.map(function (u) { return [6, 3, 1.5, 1][u.col] || 1; });
    sum = 0;
    for (i = 0; i < weights.length; i++) sum += weights[i];
    roll = Math.random() * sum;
    for (i = 0; i < up.length; i++) {
      roll -= weights[i];
      if (roll <= 0) return up[i];
    }
    return up[up.length - 1];
  }

  function worstAlly(allies) {
    var up = living(allies);
    var i, best = null;
    for (i = 0; i < up.length; i++) {
      if (up[i].hp >= up[i].max) continue;
      if (!best || up[i].hp / up[i].max < best.hp / best.max) best = up[i];
    }
    return best;
  }

  function livePos(unit) {
    var pos = Roak.battleAnchor(unit);
    return { x: pos.x + (unit.ox || 0), y: pos.y + (unit.oy || 0) };
  }

  function floatAt(battle, unit, text, color, crit) {
    var pos = livePos(unit);
    battle.floats.push({
      x: pos.x,
      y: pos.y - 78,
      text: text,
      ttl: crit ? 1.9 : 1.6,
      max: crit ? 1.9 : 1.6,
      color: color,
      crit: !!crit
    });
  }

  function critChance(unit, foe, aimedShot) {
    var chance = (unit && unit.crit != null) ? unit.crit : (0.1 + ((unit && unit.spd) || 0) * 0.004);
    if (!(unit && unit.crit != null) && unit && unit.id === "vallen") chance += 0.05;
    if (aimedShot) chance += 0.12;
    if (foe && (foe.kind === "husk" || foe.kind === "thrall" || foe.kind === "golem" || foe.kind === "strawman" || foe.name === "Black-steel warden")) chance *= 0.45;
    if (chance > 0.4) chance = 0.4;
    return chance;
  }

  function rollCrit(unit, foe, dmg, aimedShot) {
    if (Math.random() < critChance(unit, foe, aimedShot)) return { dmg: Math.max(1, Math.round(dmg * 1.75)), crit: true };
    return { dmg: dmg, crit: false };
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function attackKind(unit, pending) {
    if (!pending) return "melee";
    if (pending.type === "heal") return "heal";
    if (pending.type === "smite") return "faith";
    if (unit.id === "runlan" || unit.aimed) return "arrow";
    if (unit.kind === "aetherion") return "greenfire";
    if (unit.kind === "thorn") return "greenfire";
    if (unit.kind === "noctheris") return "magic";
    if (unit.kind === "roak" && unit.phase >= 2) return "magic";
    return "melee";
  }

  function travelTime(kind, unit) {
    if (reducedMotion()) return 0.02;
    if (kind === "melee") return unit.id === "vallen" || unit.kind === "hound" || unit.kind === "stalker" ? 0.26 : 0.34;
    if (kind === "arrow") return 0.28;
    return 0.32;
  }

  function destOffset(unit, target, kind) {
    var a, t, dx, dy, dist, stop;
    if (!target) return { x: 0, y: 0 };
    a = Roak.battleAnchor(unit);
    t = Roak.battleAnchor(target);
    dx = t.x - a.x;
    dy = t.y - a.y;
    dist = Math.sqrt(dx * dx + dy * dy) || 1;
    if (kind !== "melee") return { x: dx * 0.1, y: dy * 0.06 };
    stop = Math.max(0, dist - 78);
    return { x: dx / dist * stop, y: dy / dist * stop * 0.42 };
  }

  function startTravel(battle, unit, pending) {
    var targetId = pending.foe || pending.ally;
    var target = targetId ? unitById(battle, targetId) : null;
    var kind = attackKind(unit, pending);
    var dest = destOffset(unit, target, kind);
    var dur = travelTime(kind, unit);
    unit.act = kind;
    unit.actTo = target ? target.id : null;
    unit.travel = 0;
    unit.travelDur = dur;
    unit.destX = dest.x;
    unit.destY = dest.y;
    unit.ox = unit.ox || 0;
    unit.oy = unit.oy || 0;
    battle.shot = null;
    if (kind !== "melee" && target) {
      battle.shot = { from: unit.id, to: target.id, kind: kind, t: 0, dur: dur };
    }
    battle.impact = { pending: pending, t: dur, landed: false };
  }

  function easeOut(p) {
    if (p < 0) p = 0;
    if (p > 1) p = 1;
    return 1 - Math.pow(1 - p, 3);
  }

  function updateMotion(battle, dt) {
    var units = battle.heroes.concat(battle.enemies);
    var actor = battle.actor ? unitById(battle, battle.actor) : null;
    var i, u, p, hold;
    if (battle.shot) battle.shot.t += dt;
    for (i = 0; i < units.length; i++) {
      u = units[i];
      if (u.ox == null) u.ox = 0;
      if (u.oy == null) u.oy = 0;
      hold = actor && u.id === actor.id;
      if (hold && battle.phase === "strike" && battle.impact && !battle.impact.landed) {
        u.travel = Math.min(u.travelDur || 0.3, (u.travel || 0) + dt);
        p = u.travelDur ? easeOut(u.travel / u.travelDur) : 1;
        u.ox = (u.destX || 0) * p;
        u.oy = (u.destY || 0) * p;
      } else if (hold && battle.impact && battle.impact.landed && battle.phase === "strike") {
        u.ox = u.destX || 0;
        u.oy = u.destY || 0;
      } else {
        p = Math.min(1, dt * (hold ? 4.4 : 7));
        u.ox += (0 - u.ox) * p;
        u.oy += (0 - u.oy) * p;
        if (Math.abs(u.ox) < 0.4) u.ox = 0;
        if (Math.abs(u.oy) < 0.4) u.oy = 0;
      }
    }
  }

  function blog(battle, text) {
    battle.log.unshift(text);
    if (battle.log.length > 8) battle.log.length = 8;
  }

  function markAction(battle, unit, text, focus, skill) {
    battle.actor = unit.id;
    battle.focus = focus ? focus.id : null;
    battle.action = text;
    battle.skill = !!skill;
    battle.actionTtl = skill ? 2.48 : 2.18;
    battle.phase = "windup";
    battle.phaseT = skill ? 0.7 : 0.56;
    battle.pending = true;
    battle.impact = null;
    battle.shot = null;
    unit.ready = battle.phaseT;
  }

  function setCine(battle, unit, text) {
    battle.cine = 1.25;
    battle.actor = unit.id;
    battle.focus = null;
    battle.action = text;
    battle.actionTtl = 1.25;
    battle.skill = true;
    battle.phase = "recover";
  }

  function tryAutoItems(state, battle) {
    var heroes = living(battle.heroes);
    var i, worst = null, amount;
    if (!heroes.length || battle.over) return;
    for (i = 0; i < heroes.length; i++) {
      if (!worst || heroes[i].hp / heroes[i].max < worst.hp / worst.max) worst = heroes[i];
    }
    if (!worst) return;
    if (worst.hp / worst.max < 0.4 && (state.partySalves || 0) > 0) {
      state.partySalves -= 1;
      amount = Math.round(worst.max * 0.18) + (Roak.built(state, "herb") ? 4 : 0);
      worst.hp = Math.min(worst.max, worst.hp + amount);
      floatAt(battle, worst, "+" + amount, "#8AA0A2");
      blog(battle, "A packed salve steadies " + worst.name + ".");
      return;
    }
    if (worst.hp / worst.max < 0.22 && (state.partyBandages || 0) > 0) {
      state.partyBandages -= 1;
      amount = Math.round(worst.max * 0.34);
      worst.hp = Math.min(worst.max, worst.hp + amount);
      floatAt(battle, worst, "+" + amount, "#D8CFBA");
      blog(battle, "A packed bandage binds " + worst.name + ".");
    }
  }

  function unitById(battle, id) {
    var units = battle.heroes.concat(battle.enemies);
    var i;
    for (i = 0; i < units.length; i++) if (units[i].id === id) return units[i];
    return null;
  }

  function hurt(battle, unit, dmg, crit) {
    var next;
    unit.flash = crit ? 0.48 : 0.35;
    unit.hurt = crit ? 0.52 : 0.4;
    battle.shake = crit ? 0.46 : 0.34;
    battle.hitstop = crit ? 0.2 : 0.14;
    battle.crit = !!crit;
    if (unit.team === "enemy") {
      unit.hp -= dmg;
      floatAt(battle, unit, crit ? "CRIT " + dmg : String(dmg), crit ? "#F2B435" : "#7E3B2C", crit);
      if (unit.hp <= 0) foeDown(battle, unit);
      else if (unit.kind === "whisper" && unit.hp / unit.max <= 0.4) {
        unit.hp = 0;
        unit.down = true;
        blog(battle, "The Whisper-Touched breaks and runs.");
      } else if (unit.kind === "sludge" && !unit.split && unit.hp / unit.max <= 0.5) {
        foeDown(battle, unit);
      }
      return;
    }
    if (unit.follower) {
      unit.hp -= dmg;
      floatAt(battle, unit, crit ? "CRIT " + dmg : String(dmg), crit ? "#F2B435" : "#7E3B2C", crit);
      if (unit.hp <= 0) {
        unit.hp = 0;
        unit.down = true;
        unit.dead = true;
        blog(battle, unit.name + " is killed.");
      }
      return;
    }
    next = unit.hp - dmg;
    if (next <= 1) {
      if (battle.revives > 0) {
        battle.revives -= 1;
        unit.hp = Math.max(1, Math.round(unit.max * 0.05));
        unit.down = false;
        blog(battle, "A packed revive potion pulls " + unit.name + " back up.");
        floatAt(battle, unit, "+5%", "#D8CFBA");
        return;
      }
      unit.hp = 1;
      unit.down = true;
      blog(battle, unit.name + " is down.");
      floatAt(battle, unit, "1", "#8A8578");
      return;
    }
    unit.hp = next;
    floatAt(battle, unit, crit ? "CRIT " + dmg : String(dmg), crit ? "#F2B435" : "#7E3B2C", crit);
  }

  function checkEnd(state, battle) {
    var enemiesUp = living(battle.enemies).length > 0;
    var heroesUp = living(battle.heroes).length > 0;
    if (!enemiesUp) finishBattle(state, battle, true);
    else if (!heroesUp) finishBattle(state, battle, false);
  }

  function settleFollowers(state, battle) {
    var i, u, f, load, piece;
    for (i = 0; i < battle.heroes.length; i++) {
      u = battle.heroes[i];
      if (!u.follower || !u.dead) continue;
      for (f = 0; f < state.followers.length; f++) {
        if (state.followers[f].id !== u.id) continue;
        state.followers[f].alive = false;
        load = Roak.wornGear ? Roak.wornGear(state, u.id) : [];
        if (!load.length) {
          load = [];
          piece = Roak.heldLoadout(state, u.id);
          if (piece.weapon) load.push(piece.weapon);
          if (piece.armor) load.push(piece.armor);
        }
        load.forEach(function (piece) {
          if (!piece) return;
          piece.holder = null;
          piece.worn = null;
          state.salvage.push(piece.id);
          state.gear = state.gear.filter(function (item) { return item.uid !== piece.uid; });
        });
        delete state.formation[u.id];
        say(state, u.name + " is killed. Their gear comes home ruined, and the smith can break it down.");
      }
    }
  }

  function finishBattle(state, battle, win) {
    var node, loot, k, n, half;
    if (battle.over) return;
    battle.over = true;
    battle.win = win;
    if (state.trialFight) {
      blog(battle, win ? "Trial complete. Leave the fight to restore your camp." : "Trial ended. Leave the fight to restore your camp.");
      state.lastResult = {
        win: win,
        farm: false,
        trial: true,
        nodeId: battle.nodeId,
        nodeName: "Trial",
        loot: null,
        gear: [],
        relics: [],
        dead: [],
        down: [],
        next: null
      };
      state.screen = "result";
      return;
    }
    node = Roak.nodeById(battle.nodeId);
    settleFollowers(state, battle);
    if (win) {
      loot = node.loot;
      half = battle.farm;
      for (k in loot) {
        n = loot[k] || 0;
        if (half) n = Math.floor(n / 2);
        if (n > 0) state.cache[k] = (state.cache[k] || 0) + n;
      }
      if (!battle.farm && state.cleared.indexOf(node.id) === -1) {
        state.cleared.push(node.id);
        state.selectedNode = Roak.nextNodeId(state) || node.id;
        if (node.gear) {
          (Array.isArray(node.gear) ? node.gear : [node.gear]).forEach(function (gid) {
            state.gear.push({ uid: state.nextUid, id: gid, holder: null });
            state.nextUid += 1;
            say(state, (Roak.gearDef(gid) || {}).name + " is kept with the company. Gear is not hauled by the caravan, and it cannot be upgraded.");
          });
        }
        if (node.relics) {
          node.relics.forEach(function (rid) {
            if (state.relics.indexOf(rid) === -1) state.relics.push(rid);
          });
          say(state, node.relics.map(function (rid) {
            return (Roak.relicDef(rid) || { name: rid }).name;
          }).join(", ") + " kept with the company. Relics are not worn as gear.");
        }
        if (node.id === "kael") Roak.queueStory(state, "after");
        if (node.id === "cradle") Roak.queueStory(state, "aerinith");
        if (node.id === "vorthak") Roak.queueStory(state, "aftervorthak");
        if (node.id === "durgan") Roak.queueStory(state, "afterdurgan");
        if (node.id === "hearthhall") Roak.queueStory(state, "descent");
        if (node.id === "pit") Roak.queueStory(state, "ending");
      }
      say(state, battle.farm ? "They pick the ground over. No story rides home with the spoils." : node.win);
      blog(battle, battle.farm ? "The farm is done." : "The ground is theirs.");
    } else {
      if (state.partyBandages > 0) {
        state.partyBandages -= 1;
        state.recoveringUntil = Date.now() + Roak.RECOVER_FAST;
        say(state, "They are all down. A bandage and a stretch of time put them back on their feet. The road is not lost.");
      } else if (state.partySalves > 0) {
        state.partySalves -= 1;
        state.recoveringUntil = Date.now() + Roak.RECOVER_FAST;
        say(state, "They are all down. One of Calypsa's salves and a stretch of time put them back on their feet. The road is not lost.");
      } else {
        state.recoveringUntil = Date.now() + Roak.RECOVER_SLOW;
        say(state, "They are all down. No healing item is with them, so the recovery is slow, and the road is not lost.");
      }
      state.farming = null;
      blog(battle, "The company retreats.");
    }
    state.lastResult = {
      win: win,
      farm: !!battle.farm,
      nodeId: node ? node.id : battle.nodeId,
      nodeName: node ? node.name : "Trial",
      loot: win && node ? node.loot : null,
      gear: win && !battle.farm && node && node.gear ? (Array.isArray(node.gear) ? node.gear : [node.gear]) : [],
      relics: win && !battle.farm && node && node.relics ? node.relics.slice() : [],
      dead: (battle.heroes || []).filter(function (u) { return u.follower && u.dead; }).map(function (u) { return u.name; }),
      down: (battle.heroes || []).filter(function (u) { return !u.follower && u.down; }).map(function (u) { return u.name.split(" ")[0]; }),
      next: Roak.nextNodeId(state)
    };
    state.screen = "result";
  }

  function bossPhase(battle, unit) {
    var pct, tier;
    if (!unit || !unit.boss || unit.hp <= 0) return;
    pct = unit.hp / unit.max;
    if (unit.kind === "kael") {
      if (unit.phase === 2 || pct > 0.5) return;
      unit.phase = 2;
      unit.atk = Math.round(unit.atk * 1.38);
      unit.spd += 3;
      blog(battle, "Violet light bleeds from the joints of Kael's armor. The man is gone quiet.");
      setCine(battle, unit, "Kael · bruised light");
      return;
    }
    if (unit.kind === "briar") {
      if (unit.phase < 2 && pct <= 0.5) {
        unit.phase = 2;
        unit.atk = Math.round(unit.atk * 1.16);
        unit.spd += 3;
        blog(battle, "The Briarchild laughs. The thorns move faster.");
        setCine(battle, unit, "Briarchild · faster thorns");
      }
      return;
    }
    if (unit.kind === "aetherion") {
      tier = pct > 0.66 ? 1 : pct > 0.33 ? 2 : 3;
      if (tier <= unit.phase) return;
      unit.phase = tier;
      unit.atk = Math.round(unit.atk * 1.12);
      unit.spd += 2;
      blog(battle, "Aetherion screams. The rage gets faster as he dies.");
      setCine(battle, unit, "Aetherion · greenfire");
      return;
    }
    if (unit.kind === "seraphiel") {
      if (unit.phase < 2 && pct <= 0.66) {
        unit.phase = 2;
        unit.atk = Math.round(unit.atk * 1.16);
        unit.spd += 2;
        blog(battle, "Seraphiel steps forward. The paired blades are silent.");
        setCine(battle, unit, "Seraphiel · paired blades");
      }
      if (unit.phase < 3 && pct <= 0.33) {
        unit.phase = 3;
        unit.atk = Math.round(unit.atk * 1.18);
        unit.spd += 2;
        blog(battle, "She steps back into the Heart Tree. The bark closes and opens crowned.");
        setCine(battle, unit, "Seraphiel · coronation");
      }
      return;
    }
    if (unit.kind === "reaver") {
      if (unit.phase < 2 && pct <= 0.5) {
        unit.phase = 2;
        unit.def += 4;
        unit.atk = Math.round(unit.atk * 1.12);
        blog(battle, "The reaver-knight's armor remembers the old forms. The guard tightens.");
        setCine(battle, unit, "Reaver-knight · old forms");
      }
      if (unit.phase < 3 && pct <= 0.25) {
        unit.phase = 3;
        unit.spd += 2;
        blog(battle, "The raised knight stops holding back.");
        setCine(battle, unit, "Reaver-knight · last forms");
      }
      return;
    }
    if (unit.kind === "vorthak") {
      if (unit.phase < 2 && pct <= 0.5) {
        unit.phase = 2;
        unit.atk = Math.round(unit.atk * 1.14);
        blog(battle, "Vorthak comes down. The grounded fight is worse.");
        setCine(battle, unit, "Vorthak · grounded");
      }
      if (unit.phase < 3 && pct <= 0.25) {
        unit.phase = 3;
        unit.atk = Math.round(unit.atk * 1.2);
        unit.spd += 3;
        blog(battle, "Noctheris reaches through him. He is faster, and less careful.");
        setCine(battle, unit, "Vorthak · shadow fire");
      }
      return;
    }
    if (unit.kind === "durgan") {
      if (unit.phase < 2 && pct <= 0.35) {
        unit.phase = 2;
        unit.hp = Math.min(unit.max, unit.hp + Math.round(unit.max * 0.12));
        unit.atk = Math.round(unit.atk * 1.18);
        blog(battle, "Durgan breaks for the inner forge. He comes back with a heated hammer.");
        setCine(battle, unit, "Durgan · white heat");
      }
      return;
    }
    if (unit.kind === "roak") {
      if (unit.phase < 2 && pct <= 0.5) {
        unit.phase = 2;
        unit.atk = Math.round(unit.atk * 1.22);
        unit.spd += 2;
        blog(battle, "The staff lifts from Ro'ak's grip. Noctheris is in him now.");
        setCine(battle, unit, "Ro'ak · the staff overhead");
      }
      return;
    }
    if (unit.kind === "noctheris") {
      tier = pct > 0.8 ? 1 : pct > 0.6 ? 2 : pct > 0.4 ? 3 : pct > 0.2 ? 4 : 5;
      if (tier <= unit.phase) return;
      unit.phase = tier;
      unit.atk += 3;
      unit.spd += 1;
      blog(battle, "The Pit answers her. Tier " + tier + ".");
      setCine(battle, unit, "Noctheris · tier " + tier);
    }
  }

  function act(state, battle, unit) {
    var ally, foe;
    if (unit.down || unit.hp <= 0) return;
    if (unit.heal && unit.ability <= 0) {
      ally = worstAlly(battle.heroes);
      if (ally) {
        battle.pendingAct = { type: "heal", unit: unit.id, ally: ally.id };
        markAction(battle, unit, unit.name.split(" ")[0] + " · herb-craft", ally, true);
        return;
      }
    }
    if (unit.smite && unit.ability <= 0) {
      foe = pickTarget(unit, battle.enemies);
      ally = worstAlly(battle.heroes);
      battle.pendingAct = { type: "smite", unit: unit.id, foe: foe ? foe.id : null, ally: ally ? ally.id : null };
      markAction(battle, unit, unit.name.split(" ")[0] + " · Creator's blessing", foe || ally, true);
      return;
    }
    foe = pickTarget(unit, unit.team === "hero" ? battle.enemies : battle.heroes);
    if (!foe) {
      checkEnd(state, battle);
      return;
    }
    battle.pendingAct = { type: "strike", unit: unit.id, foe: foe.id };
    markAction(battle, unit, strikeLabel(unit, foe), foe, unit.id === "runlan" || unit.id === "vallen" || unit.aimed || unit.boss);
  }

  function strikeLabel(unit, foe) {
    if (unit.kind === "kael") return unit.phase === 2 ? "Kael · bruised light" : "Ser Kael Sunstrike";
    if (unit.kind === "hollow") return "Hollow Farmer · sickle";
    if (unit.kind === "crow") return "Plague Crow · dive";
    if (unit.kind === "boar") return (unit.swing || 0) % 3 === 2 ? "Bog-Boar · charge" : "Bog-Boar";
    if (unit.kind === "hearthwraith") return "Wraith of the Hearth · cold-touch";
    if (unit.kind === "whisper") return "Whisper-Touched";
    if (unit.kind === "spider") return "Cottage Spider · venom";
    if (unit.kind === "strawman") return unit.core ? "Strawman · jawbone core" : "Strawman · scythe";
    if (unit.kind === "sludge") return "Sour-Well Sludge · acid-touch";
    if (unit.kind === "husk") return "Pilgrim-husk · tendril";
    if (unit.kind === "reeve") return "Fallen reeve";
    if (unit.kind === "briar") return unit.phase >= 2 ? "Briarchild · faster thorns" : "The Briarchild";
    if (unit.kind === "reaver") return unit.phase >= 2 ? "Reaver-knight · old forms" : "Reaver-knight";
    if (unit.kind === "aetherion") return "Aetherion · greenfire";
    if (unit.kind === "seraphiel") return unit.phase >= 3 ? "Seraphiel · coronation" : "Seraphiel Moonwhisper";
    if (unit.kind === "vorthak") return unit.phase >= 3 ? "Vorthak · shadow fire" : "Vorthak";
    if (unit.kind === "durgan") return unit.phase >= 2 ? "Durgan · white heat" : "Durgan Cinderforge";
    if (unit.kind === "roak") return unit.phase >= 2 ? "Ro'ak · the staff overhead" : "Ro'ak";
    if (unit.kind === "noctheris") return "Noctheris · tier " + (unit.phase || 1);
    if (unit.id === "runlan" || unit.aimed) {
      return unit.name.split(" ")[0] + ((unit.swing + 1) % 3 === 0 ? " · clean shot" : " strikes " + foe.name);
    }
    if (unit.id === "vallen") return "Vallen · thin line";
    return unit.name + " strikes " + foe.name;
  }

  function resolveAct(state, battle) {
    var pending = battle.pendingAct;
    var unit;
    if (!pending) return;
    unit = unitById(battle, pending.unit);
    battle.pendingAct = null;
    battle.phase = "strike";
    battle.phaseT = 0.86;
    if (!unit || unit.down || unit.hp <= 0) {
      battle.pending = false;
      battle.impact = null;
      return;
    }
    unit.lunge = 0.7;
    startTravel(battle, unit, pending);
  }

  function landImpact(state, battle) {
    var pending = battle.impact && battle.impact.pending;
    var unit, ally, foe, dmg, amount, faith, skill, mark, rolled, aimedShot;
    if (!pending || !battle.impact || battle.impact.landed) return;
    battle.impact.landed = true;
    battle.pending = false;
    battle.shot = null;
    unit = unitById(battle, pending.unit);
    if (!unit || unit.down || unit.hp <= 0) {
      checkEnd(state, battle);
      return;
    }
    skill = Roak.weaponSkill(state, unit.id);
    foe = pending.foe ? unitById(battle, pending.foe) : null;
    ally = pending.ally ? unitById(battle, pending.ally) : null;
    mark = foe || ally;
    if (mark) {
      battle.slash = {
        x: livePos(mark).x + 18,
        y: livePos(mark).y - 42,
        ttl: 0.3,
        max: 0.3,
        kind: unit.act || "melee"
      };
    }
    if (pending.type === "heal") {
      ally = unitById(battle, pending.ally);
      if (ally) {
        amount = Math.round((unit.heal + (unit.healPower || 0)) * battle.healMod);
        if (ally.bleed > 0) amount = Math.round(amount * 0.62);
        if (skill === "mend") amount = Math.round(amount * 1.16);
        ally.hp = Math.min(ally.max, ally.hp + amount);
        floatAt(battle, ally, "+" + amount, "#8AA0A2");
        blog(battle, unit.name + " mends " + ally.name + ".");
      }
      unit.ability = Math.max(2.2, 3.4 - unit.spd * 0.04);
      tryAutoItems(state, battle);
      return;
    }
    if (pending.type === "smite") {
      if (foe && !foe.down && foe.hp > 0) {
        faith = unit.smite;
        if (skill === "faith") faith = Math.round(faith * 1.14);
        if (foe.kind === "kael" && foe.phase === 2) faith = Math.round(faith * 1.35);
        if (foe.kind === "aetherion" || foe.kind === "husk" || foe.kind === "thrall") faith = Math.round(faith * 1.25);
        if (foe.kind === "hollow" || foe.kind === "crow" || foe.kind === "hearthwraith" || foe.kind === "strawman" || foe.kind === "sludge" || foe.kind === "whisper") faith = Math.round(faith * 1.3);
        if (foe.kind === "boar") faith = Math.round(faith * 1.2);
        if (foe.kind === "seraphiel" && foe.phase >= 3) faith = Math.round(faith * 1.2);
        if (foe.kind === "noctheris") faith = Math.round(faith * 1.15);
        dmg = strike(faith, foe.def);
        rolled = rollCrit(unit, foe, dmg, false);
        dmg = rolled.dmg;
        hurt(battle, foe, dmg, rolled.crit);
        blog(battle, unit.name + (rolled.crit ? " lands a critical blessing on " : " strikes ") + foe.name + (rolled.crit ? " for " + dmg + "." : " with a blessing."));
        bossPhase(battle, foe);
      }
      if (ally) {
        amount = Math.round((unit.mend + (unit.healPower || 0) * 0.25) * battle.healMod);
        ally.hp = Math.min(ally.max, ally.hp + amount);
        floatAt(battle, ally, "+" + amount, "#F2B435");
      }
      unit.ability = Math.max(2.2, (battle.supportHaste ? 2.8 : 3.3) - unit.spd * 0.04);
      checkEnd(state, battle);
      tryAutoItems(state, battle);
      return;
    }
    if (!foe || foe.down || foe.hp <= 0) {
      checkEnd(state, battle);
      return;
    }
    dmg = unit.atk;
    if (skill === "edge") dmg = Math.round(dmg * 1.06);
    aimedShot = false;
    if (unit.id === "runlan" || unit.aimed) {
      unit.swing += 1;
      if (unit.swing % 3 === 0) {
        aimedShot = true;
        dmg = Math.round(dmg * (skill === "aim" ? 1.9 : 1.7));
      }
    }
    if (unit.boss && unit.phase >= 2) dmg = Math.round(dmg * 1.1);
    if (unit.kind === "boar") {
      unit.swing = (unit.swing || 0) + 1;
      if (unit.swing % 3 === 0) {
        dmg = Math.round(dmg * 1.55);
        blog(battle, "The Bog-Boar charges " + foe.name + ".");
      }
    }
    if (unit.kind === "kael" && unit.phase >= 2) dmg = Math.round(dmg * 1.12);
    if (foe.kind === "crow" && unit.team === "hero" && !(unit.id === "runlan" || unit.aimed)) {
      if (Math.random() < 0.38) {
        blog(battle, foe.name + " slips the melee swing.");
        checkEnd(state, battle);
        return;
      }
    }
    if (foe.kind === "boar" && (unit.id === "runlan" || unit.aimed)) dmg = Math.round(dmg * 0.5);
    if (foe.kind === "hearthwraith" && !(unit.smite || unit.id === "van")) dmg = Math.round(dmg * 0.55);
    if (unit.kind === "hearthwraith") dmg = Math.max(1, Math.round(unit.atk * 0.95));
    else dmg = strike(dmg, foe.def);
    rolled = rollCrit(unit, foe, dmg, aimedShot);
    dmg = rolled.dmg;
    if (foe.kind === "kael" && foe.phase === 1 && unit.team === "hero" && !(unit.id === "runlan" || unit.aimed) && Math.random() < 0.22) {
      blog(battle, "Kael reads the swing and ripostes.");
      hurt(battle, unit, strike(Math.round(foe.atk * 0.85), unit.def), false);
      checkEnd(state, battle);
      tryAutoItems(state, battle);
      return;
    }
    hurt(battle, foe, dmg, rolled.crit);
    if (unit.team === "enemy") applyFoeHit(battle, unit, foe);
    if (rolled.crit) blog(battle, unit.name + " lands a critical hit on " + foe.name + " for " + dmg + ".");
    else if (unit.id === "runlan" && unit.swing % 3 === 0) blog(battle, unit.name + " takes a clean shot at " + foe.name + " for " + dmg + ".");
    else if (unit.id === "vallen") blog(battle, unit.name + " strikes the thin line at " + foe.name + " for " + dmg + ".");
    else blog(battle, unit.name + " hits " + foe.name + " for " + dmg + ".");
    if (unit.kind === "kael" && unit.phase >= 2) {
      living(battle.heroes).forEach(function (hero) {
        if (hero.id === foe.id) return;
        if (Math.random() < 0.45) {
          hurt(battle, hero, strike(Math.round(unit.atk * 0.45), hero.def), false);
          blog(battle, "Kael's sun-cut leaves black flame across " + hero.name + ".");
        }
      });
    }
    if (unit.boss) bossPhase(battle, unit);
    checkEnd(state, battle);
    tryAutoItems(state, battle);
  }

  function snapshotTrial(state) {
    var copy = JSON.parse(JSON.stringify(state));
    copy.battle = null;
    copy.trialBackup = null;
    copy.trialFight = null;
    if (copy.screen === "battle" || copy.screen === "result" || copy.screen === "prepare") {
      copy.screen = copy.partyAway ? "road" : "home";
    }
    return JSON.stringify(copy);
  }

  function restoreTrial(state) {
    var raw = state.trialBackup;
    var snap;
    var key;
    if (!raw) return;
    snap = JSON.parse(raw);
    for (key in snap) {
      if (Object.prototype.hasOwnProperty.call(snap, key)) state[key] = snap[key];
    }
    state.trialBackup = null;
    state.trialFight = null;
    state.battle = null;
    state.farming = null;
    state.pendingFarm = false;
    try { localStorage.removeItem(Roak.SAVE + "-trial"); } catch (err) {}
  }

  function applyTrialLoadout(state) {
    var i, node;
    state.plots = [
      { kind: "hearth", phase: "built" },
      { kind: "smith", phase: "built" },
      { kind: "herb", phase: "built" },
      { kind: "granary", phase: "built" }
    ];
    state.gear = [];
    state.nextUid = 1;
    [
      { id: "moonwhisper", holder: "runlan" },
      { id: "kingsrobe", holder: "runlan" },
      { id: "moonblade", holder: "vallen" },
      { id: "heartwood", holder: "vallen" },
      { id: "durganhammer", holder: "van" },
      { id: "cinderapron", holder: "van" },
      { id: "moonbow", holder: "calypsa" },
      { id: "barkcloak", holder: "calypsa" }
    ].forEach(function (piece) {
      state.gear.push({ uid: state.nextUid++, id: piece.id, holder: piece.holder });
    });
    state.partySalves = 3;
    state.partyBandages = 3;
    state.revivePacked = true;
    state.recoveringUntil = 0;
    state.story = null;
    state.partyAway = true;
  }

  Roak.beginBattleTrial = function (state, nodeId) {
    var i;
    if (!nodeId || state.battle || state.trialBackup) return false;
    if (!Roak.heroesReady(state)) return false;
    state.trialBackup = snapshotTrial(state);
    try { localStorage.setItem(Roak.SAVE + "-trial", state.trialBackup); } catch (err) {}
    applyTrialLoadout(state);
    state.cleared = [];
    for (i = 0; i < Roak.nodes.length; i++) {
      if (Roak.nodes[i].id === nodeId) break;
      state.cleared.push(Roak.nodes[i].id);
    }
    state.selectedNode = nodeId;
    state.trialFight = nodeId;
    state.screen = "road";
    return Roak.beginBattle(state, nodeId, false, true);
  };

  Roak.restoreTrialIfNeeded = function (state) {
    if (!state.trialBackup) return false;
    restoreTrial(state);
    return true;
  };

  Roak.grantGreenwatchGifts = function (state) {
    var haveBow = false;
    var haveCloak = false;
    var i;
    if (!state.gear) state.gear = [];
    if (!state.relics) state.relics = [];
    for (i = 0; i < state.gear.length; i++) {
      if (state.gear[i].id === "moonbow") haveBow = true;
      if (state.gear[i].id === "barkcloak") haveCloak = true;
    }
    if (!haveBow) {
      state.gear.push({ uid: state.nextUid, id: "moonbow", holder: null });
      state.nextUid += 1;
    }
    if (!haveCloak) {
      state.gear.push({ uid: state.nextUid, id: "barkcloak", holder: null });
      state.nextUid += 1;
    }
    if (state.relics.indexOf("grovetoken") === -1) state.relics.push("grovetoken");
    say(state, "Greenwatch leaves a yew bow, a woven-bark cloak, and a grove-token with the company.");
  };

  Roak.receiveStop = function (state, nodeId) {
    var node = Roak.nodeById(nodeId);
    if (!node || !node.storyOnly || !state.partyAway) return false;
    if (state.recoveringUntil > Date.now()) return false;
    if (Roak.nextNodeId(state) !== nodeId && state.cleared.indexOf(nodeId) === -1) return false;
    if (state.cleared.indexOf(nodeId) === -1) {
      state.cleared.push(nodeId);
      state.selectedNode = Roak.nextNodeId(state) || nodeId;
      say(state, node.win);
    }
    Roak.queueStory(state, nodeId);
    if (nodeId === "greenwatch" && state.seen.greenwatch) Roak.grantGreenwatchGifts(state);
    return true;
  };

  Roak.beginBattle = function (state, nodeId, farm, trial) {
    var node = Roak.nodeById(nodeId);
    var next = Roak.nextNodeId(state);
    var bonusHp = (built(state, "hearth") ? 12 : 0) + (built(state, "cathedral") ? 8 : 0);
    var bonusAtk = (built(state, "smith") ? 4 : 0) + (built(state, "hall") ? 3 : 0);
    var herbHeal = built(state, "herb") || built(state, "chapel") ? 1.08 : 1;
    var spentBandage = false;
    var heroes, enemies, i, h, e, pos, battleCrows;
    if (!node || !state.partyAway) return false;
    if (node.storyOnly) return false;
    if (state.recoveringUntil > Date.now()) return false;
    if (state.screen === "battle") return false;
    if (!Roak.heroesReady(state)) return false;
    if (farm) {
      if (node.boss || node.storyOnly) return false;
      if (state.cleared.indexOf(nodeId) === -1) return false;
      if ((state.partySalves || 0) > 0) {
        state.partySalves -= 1;
        spentBandage = true;
      } else if ((state.partyBandages || 0) > 0) {
        state.partyBandages -= 1;
        spentBandage = true;
      } else return false;
    } else if (!trial && next !== nodeId) return false;
    var roster = Roak.partyUnits(state).filter(function (src) { return state.formation[src.id]; });
    var roles = {};
    roster.forEach(function (src) { roles[src.role] = (roles[src.role] || 0) + 1; });
    var roleCount = 0;
    var roleName;
    for (roleName in roles) roleCount += 1;
    var hpScale = roleCount >= 4 ? 1.08 : 1;
    var healMod = (roleCount >= 4 ? 1.1 : 1) * herbHeal;
    if (roles.Healer >= 2) healMod += 0.12;
    heroes = roster.map(function (src) {
      pos = state.formation[src.id];
      var load = Roak.heldLoadout(state, src.id);
      var bonus = Roak.gearBonus ? Roak.gearBonus(state, src.id) : { hp: 0, atk: 0, def: 0, heal: 0, healPower: 0, crit: 0 };
      var max = Math.round((src.hp + (src.follower ? 0 : bonusHp) + (bonus.hp || 0)) * hpScale);
      var atk = src.atk + (src.follower ? 0 : bonusAtk) + (bonus.atk || 0) + (roles.Damage >= 2 ? 2 : 0);
      var def = src.def + (bonus.def || 0) + (roles.Tank >= 2 ? 2 : 0);
      var crit = 0.1 + (src.spd || 0) * 0.004 + (bonus.crit || 0);
      if (src.id === "vallen") crit += 0.05;
      if (crit > 0.4) crit = 0.4;
      return {
        id: src.id,
        name: src.name,
        team: "hero",
        kind: src.follower ? src.pool : src.id,
        follower: !!src.follower,
        hp: max,
        max: max,
        atk: atk,
        def: def,
        spd: src.spd,
        crit: crit,
        heal: (src.heal || 0) + (bonus.heal || 0),
        healPower: (src.healPower || 0) + (bonus.healPower || 0),
        smite: src.smite || 0,
        mend: src.mend || 0,
        aimed: !!src.aimed,
        weaponId: load.weapon ? load.weapon.id : null,
        armorId: load.armor ? load.armor.id : null,
        col: pos.c,
        row: pos.r,
        timer: interval(src.spd) * (0.35 + Math.random() * 0.4),
        ability: 1.1,
        down: false,
        dead: false,
        taunt: src.id === "van",
        swing: 0,
        flash: 0,
        lunge: 0,
        hurt: 0,
        ready: 0,
        ox: 0,
        oy: 0,
        poison: 0,
        bleed: 0,
        rot: 0
      };
    });
    Roak.markMetEnemies(state, node.enemies);
    enemies = node.enemies.map(function (src, index) {
      return {
        id: src.kind + index,
        name: src.name,
        team: "enemy",
        kind: src.kind,
        hp: src.hp,
        max: src.hp,
        atk: src.atk,
        def: src.def,
        spd: src.spd,
        col: src.col,
        row: src.row,
        timer: interval(src.spd) * (0.45 + Math.random() * 0.5),
        ability: 99,
        down: false,
        taunt: false,
        swing: 0,
        flash: 0,
        lunge: 0,
        hurt: 0,
        ready: 0,
        ox: 0,
        oy: 0,
        boss: !!src.boss,
        phase: src.boss ? 1 : 0,
        captain: !!src.captain,
        leader: !!src.leader,
        core: false,
        split: false,
        poison: 0,
        bleed: 0,
        rot: 0
      };
    });
    var revives = 0;
    if (state.revivePacked && state.partyBandages > 0) {
      state.partyBandages -= 1;
      revives = 1;
    } else if (state.revivePacked) {
      say(state, "There was no bandage left to pack as a revive potion.");
    }
    battleCrows = 0;
    enemies.forEach(function (foe) {
      if (foe.kind === "crow") battleCrows += 1;
      if (foe.name === "Company spearman" && enemies.some(function (u) { return u.kind === "reeve"; })) foe.atk += 5;
    });
    state.battle = {
      crowCount: battleCrows,
      nodeId: nodeId,
      farm: !!farm,
      heroes: heroes,
      enemies: enemies,
      floats: [],
      log: [farm ? "They take the ground again. Nobody tells it as a story." : node.name + ". The company is set."],
      actor: null,
      focus: null,
      action: "",
      actionTtl: 0,
      phase: "idle",
      phaseT: 0,
      pending: false,
      pendingAct: null,
      impact: null,
      shot: null,
      slash: null,
      shake: 0,
      hitstop: 0,
      cine: 0,
      skill: false,
      beat: 1.55,
      over: false,
      win: false,
      revives: revives,
      healMod: healMod,
      supportHaste: (roles.Support || 0) >= 2,
      spentBandage: spentBandage,
      t: 0
    };
    state.screen = "battle";
    return true;
  };

  Roak.tickBattle = function (state, dt) {
    var b = state.battle;
    var units, i, u;
    if (!b || b.over) return;
    if (b.hitstop > 0) {
      b.hitstop -= dt;
      return;
    }
    b.t += dt;
    if (b.actionTtl > 0) b.actionTtl -= dt;
    if (b.shake > 0) b.shake -= dt;
    if (b.phaseT > 0) b.phaseT -= dt;
    if (b.cine > 0) b.cine -= dt;
    if (b.pending && b.phase === "windup" && b.phaseT <= 0) resolveAct(state, b);
    updateMotion(b, dt);
    if (b.impact && !b.impact.landed) {
      b.impact.t -= dt;
      if (b.impact.t <= 0) landImpact(state, b);
    }
    if (b.slash) {
      b.slash.ttl -= dt;
      if (b.slash.ttl <= 0) b.slash = null;
    }
    if (b.pending && b.phase !== "windup" && b.phaseT <= 0 && b.actionTtl <= 0 && (!b.impact || b.impact.landed)) {
      b.pending = false;
      b.pendingAct = null;
    }
    if (b.phase === "strike" && b.phaseT <= 0 && (!b.impact || b.impact.landed)) b.phase = "recover";
    if (b.actionTtl <= 0 && (!b.impact || b.impact.landed)) b.phase = "idle";
    if (b.t > 480 && !b.over) {
      checkEnd(state, b);
      if (!b.over) finishBattle(state, b, false);
    }
    for (i = b.floats.length - 1; i >= 0; i--) {
      b.floats[i].ttl -= dt;
      if (b.floats[i].ttl <= 0) b.floats.splice(i, 1);
    }
    units = b.heroes.concat(b.enemies);
    for (i = 0; i < units.length; i++) {
      u = units[i];
      if (u.flash > 0) u.flash -= dt;
      if (u.lunge > 0) u.lunge -= dt;
      if (u.hurt > 0) u.hurt -= dt;
      if (u.ready > 0) u.ready -= dt;
      if (u.ability != null) u.ability -= dt;
      if (u.down || u.hp <= 0) continue;
      if (u.team === "hero") {
        if (u.poison > 0) {
          u.poison -= dt;
          u.dot = (u.dot || 0) + dt;
          if (u.dot >= 1.4) {
            u.dot = 0;
            hurt(b, u, 4, false);
          }
        }
        if (u.rot > 0) {
          u.rotT = (u.rotT || 0) + dt;
          if (u.rotT >= 1.6) {
            u.rotT = 0;
            hurt(b, u, 3 * u.rot, false);
          }
        }
        if (u.bleed > 0) u.bleed -= dt;
      }
      if (u.down || u.hp <= 0) continue;
      u.timer -= dt;
    }
    if (b.over) return;
    if (b.cine > 0) return;
    if (b.beat > 0) {
      b.beat -= dt;
      return;
    }
    if (b.pending) return;
    tryAutoItems(state, b);
    var next = null;
    for (i = 0; i < units.length; i++) {
      u = units[i];
      if (u.down || u.hp <= 0 || u.timer > 0) continue;
      if (!next || u.timer < next.timer) next = u;
    }
    if (!next) return;
    next.timer += interval(next.spd);
    act(state, b, next);
    b.beat = 2.7;
  };

  Roak.simulateFight = function (opts) {
    var state = Roak.createState();
    var i, wins = 0, trials = Math.max(1, Math.min(8, opts.trials || 4));
    var nodeId = opts.nodeId || "ash";
    state.partyAway = true;
    state.screen = "road";
    state.seen = { fall: true, camp: true, hearth: true, march: true };
    state.story = null;
    if (opts.hearth !== false) {
      state.plots[0] = { kind: "hearth", phase: "built" };
    }
    if (opts.smith) state.plots[1] = { kind: "smith", phase: "built" };
    if (opts.herb) state.plots[2] = { kind: "herb", phase: "built" };
    if (opts.granary) state.plots[3] = { kind: "granary", phase: "built" };
    if (opts.gear) {
      opts.gear.forEach(function (pair) {
        state.gear.push({ uid: state.nextUid++, id: pair.id, holder: pair.holder });
      });
    }
    if (opts.followers) {
      opts.followers.forEach(function (poolId) {
        var pool = Roak.followerPool.filter(function (p) { return p.pool === poolId; })[0];
        var follower, cell;
        if (!pool) return;
        follower = {
          id: "f" + state.nextUid++,
          pool: pool.pool,
          name: pool.name,
          role: pool.role,
          kit: pool.kit,
          hp: pool.hp,
          atk: pool.atk,
          def: pool.def,
          spd: pool.spd,
          heal: pool.heal || 0,
          smite: pool.smite || 0,
          mend: pool.mend || 0,
          str: pool.str || 0,
          agi: pool.agi || 0,
          sta: pool.sta || 0,
          int: pool.int || 0,
          spi: pool.spi || 0,
          aimed: !!pool.aimed,
          alive: true,
          follower: true
        };
        state.followers.push(follower);
        cell = emptyCell(state);
        if (cell) state.formation[follower.id] = cell;
      });
    }
    if (opts.formation) state.formation = opts.formation;
    if (opts.cleared) state.cleared = opts.cleared.slice();
    else {
      state.cleared = [];
      for (i = 0; i < Roak.nodes.length; i++) {
        if (Roak.nodes[i].id === nodeId) break;
        state.cleared.push(Roak.nodes[i].id);
      }
    }
    opts.cleared = state.cleared.slice();
    state.selectedNode = nodeId;
    if (opts.revive) {
      state.partyBandages = 1;
      state.revivePacked = true;
    }
    state.partySalves = 0;
    state.relics = [];
    state.farming = null;
    for (i = 0; i < trials; i++) {
      state.recoveringUntil = 0;
      state.screen = "road";
      state.battle = null;
      state.cleared = opts.cleared ? opts.cleared.slice() : [];
      state.partyBandages = opts.revive ? 1 : 0;
      state.partySalves = 0;
      state.revivePacked = !!opts.revive;
      state.followers.forEach(function (f) { f.alive = true; });
      if (!Roak.beginBattle(state, nodeId, false)) continue;
      var steps = 0;
      while (state.battle && !state.battle.over && steps < 4000) {
        Roak.tickBattle(state, 0.2);
        steps += 1;
      }
      if (state.battle && !state.battle.over) {
        state.battle.over = true;
        state.battle.win = false;
      }
      if (state.battle && state.battle.win) wins += 1;
    }
    return { nodeId: nodeId, trials: trials, wins: wins, rate: wins / trials };
  };

  Roak.tickWorld = function (state, dt, now) {
    var changed = false;
    if (state.story) return false;
    if (produce(state, dt)) changed = true;
    if (calypsaMends(state, dt)) changed = true;
    var before = state.chronicle.length && state.chronicle[0].text;
    finishBuilds(state, now);
    if (state.chronicle[0] && state.chronicle[0].text !== before) changed = true;
    if (deliverCaravan(state, now)) changed = true;
    return changed;
  };

  Roak.initVfx = function () {
    var i;
    Roak.motes = [];
    for (i = 0; i < 36; i++) {
      Roak.motes.push({
        x: Math.random() * Roak.W,
        y: Math.random() * 380,
        v: 8 + Math.random() * 14,
        s: Math.random(),
        r: 1.2 + Math.random() * 2.2
      });
    }
  };

  Roak.tickVfx = function (dt) {
    var i, m;
    if (!Roak.motes) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (i = 0; i < Roak.motes.length; i++) {
      m = Roak.motes[i];
      m.y -= m.v * dt;
      m.x += Math.sin(m.y * 0.04) * 8 * dt;
      if (m.y < -6) {
        m.y = 400 + Math.random() * 40;
        m.x = Math.random() * Roak.W;
      }
    }
  };
})();
