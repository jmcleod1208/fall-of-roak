(function () {
  function built(state, kind) {
    return state.plots.some(function (p) { return p.kind === kind && p.phase === "built"; });
  }

  Roak.built = built;

  Roak.hasKind = function (state, kind) {
    return state.plots.some(function (p) { return p.kind === kind; });
  };

  Roak.prosperity = function (state) {
    var n = 0;
    var i;
    for (i = 0; i < state.plots.length; i++) {
      if (state.plots[i].phase === "built") n += 1;
      else if (state.plots[i].phase === "raising") n += 0.35;
    }
    return n;
  };

  Roak.gearDef = function (id) {
    var i;
    for (i = 0; i < Roak.gear.length; i++) if (Roak.gear[i].id === id) return Roak.gear[i];
    return null;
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

  Roak.heldGear = function (state, unitId) {
    var i;
    for (i = 0; i < (state.gear || []).length; i++) {
      if (state.gear[i].holder === unitId) return state.gear[i];
    }
    return null;
  };

  Roak.recruitCostNow = function (state) {
    var cost = { timber: Roak.recruitCost.timber, wheat: Roak.recruitCost.wheat };
    if (built(state, "granary") && cost.wheat > 1) cost.wheat -= 1;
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

  Roak.equipGear = function (state, uid, unitId) {
    var i, item = null, prev;
    if (!Roak.unitDef(state, unitId)) return false;
    for (i = 0; i < state.gear.length; i++) if (state.gear[i].uid === uid) item = state.gear[i];
    if (!item) return false;
    prev = Roak.heldGear(state, unitId);
    if (prev) prev.holder = item.holder;
    item.holder = unitId;
    return true;
  };

  Roak.unequipGear = function (state, unitId) {
    var item = Roak.heldGear(state, unitId);
    if (!item) return false;
    item.holder = null;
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
    state.partyBandages = 0;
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
    var plot = state.plots[plotIndex];
    var def = null;
    var i;
    for (i = 0; i < Roak.buildings.length; i++) if (Roak.buildings[i].id === kind) def = Roak.buildings[i];
    if (!def || !plot || plot.phase !== "empty") return false;
    if (Roak.hasKind(state, kind)) return false;
    if (!pay(state, def.cost)) return false;
    plot.kind = kind;
    plot.phase = "raising";
    plot.readyAt = Date.now() + Roak.BUILD_MS;
    say(state, def.name + " is going up. Pale wood against the char.");
    return true;
  };

  function finishBuilds(state, now) {
    var i, plot, def, stoodHearth = false;
    for (i = 0; i < state.plots.length; i++) {
      plot = state.plots[i];
      if (plot.phase === "raising" && plot.readyAt && now >= plot.readyAt) {
        plot.phase = "built";
        def = null;
        for (var b = 0; b < Roak.buildings.length; b++) if (Roak.buildings[b].id === plot.kind) def = Roak.buildings[b];
        say(state, (def ? def.name : "A building") + " stands.");
        if (plot.kind === "hearth") stoodHearth = true;
      }
    }
    if (stoodHearth) Roak.queueStory(state, "hearth");
  }

  Roak.productionRates = function (state) {
    var p = Roak.prosperity(state);
    return {
      timber: built(state, "hearth") ? 0.1 + p * 0.012 : 0,
      wheat: built(state, "granary") ? 0.1 + p * 0.01 : 0,
      iron: built(state, "smith") ? 0.07 + p * 0.008 : 0,
      bandages: built(state, "herb") ? 0.04 + p * 0.006 : 0
    };
  };

  function calypsaMends(state, dt) {
    if (!state.partyAway || state.screen === "battle" || state.partyBandages >= 3) {
      state.calypsaAcc = 0;
      return false;
    }
    state.calypsaAcc = (state.calypsaAcc || 0) + dt / Roak.CALYPSA_S;
    if (state.calypsaAcc < 1) return false;
    state.calypsaAcc = 0;
    state.partyBandages += 1;
    say(state, "Calypsa has wound a fresh bandage by the road fire.");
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
      arrivesAt: Date.now() + Roak.CARAVAN_MS
    };
    say(state, "A caravan leaves with " + n + " bandage" + (n === 1 ? "" : "s") + ". The road is short this close to home, and nothing on it is armed for them.");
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
    goods = { timber: 0, wheat: 0, iron: 0, bandages: 0 };
    for (k in goods) {
      goods[k] = state.cache[k] || 0;
      if (goods[k] > 0) any = true;
      state.cache[k] = 0;
    }
    if (!any) return false;
    state.caravan = { dir: "home", goods: goods, arrivesAt: Date.now() + Roak.CARAVAN_MS };
    say(state, "The caravan takes the road cache home.");
    return true;
  };

  Roak.queueStory = function (state, id) {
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
    state.story = null;
    if (state.storyQueue && state.storyQueue.length) {
      next = state.storyQueue.shift();
      if (!state.seen[next]) state.story = { id: next, line: 0 };
    }
    return true;
  };

  Roak.sendParty = function (state) {
    if (state.partyAway) return false;
    if (!built(state, "hearth")) return false;
    if (state.recoveringUntil > Date.now()) return false;
    state.partyAway = true;
    state.screen = "road";
    state.selectedNode = Roak.nextNodeId(state) || "ash";
    say(state, "The company takes the east road. The camp keeps the fire.");
    Roak.queueStory(state, "march");
    return true;
  };

  function interval(spd) {
    return Math.max(1.15, 2.85 - spd * 0.07);
  }

  function strike(atk, def) {
    return Math.max(1, Math.round(atk * 100 / (100 + def)));
  }

  function living(list) {
    return list.filter(function (u) { return !u.down && u.hp > 0; });
  }

  function pickTarget(attacker, foes) {
    var up = living(foes);
    var taunter, weights, sum, roll, i;
    if (!up.length) return null;
    if (attacker.team === "enemy") {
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

  function floatAt(battle, unit, text, color) {
    var pos = Roak.battleAnchor(unit);
    battle.floats.push({
      x: pos.x,
      y: pos.y - 78,
      text: text,
      ttl: 0.9,
      max: 0.9,
      color: color
    });
  }

  function blog(battle, text) {
    battle.log.unshift(text);
    if (battle.log.length > 8) battle.log.length = 8;
  }

  function hurt(battle, unit, dmg) {
    var next;
    unit.flash = 0.16;
    unit.hurt = 0.18;
    if (unit.team === "enemy") {
      unit.hp -= dmg;
      floatAt(battle, unit, String(dmg), "#7E3B2C");
      if (unit.hp <= 0) {
        unit.hp = 0;
        unit.down = true;
        blog(battle, unit.name + " falls.");
      }
      return;
    }
    if (unit.follower) {
      unit.hp -= dmg;
      floatAt(battle, unit, String(dmg), "#7E3B2C");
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
        blog(battle, "A packed bandage pulls " + unit.name + " back up.");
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
    floatAt(battle, unit, String(dmg), "#7E3B2C");
  }

  function checkEnd(state, battle) {
    var enemiesUp = living(battle.enemies).length > 0;
    var heroesUp = living(battle.heroes).length > 0;
    if (!enemiesUp) finishBattle(state, battle, true);
    else if (!heroesUp) finishBattle(state, battle, false);
  }

  function settleFollowers(state, battle) {
    var i, u, f, g;
    for (i = 0; i < battle.heroes.length; i++) {
      u = battle.heroes[i];
      if (!u.follower || !u.dead) continue;
      for (f = 0; f < state.followers.length; f++) {
        if (state.followers[f].id !== u.id) continue;
        state.followers[f].alive = false;
        g = Roak.heldGear(state, u.id);
        if (g) {
          g.holder = null;
          state.salvage.push(g.id);
          state.gear = state.gear.filter(function (item) { return item.uid !== g.uid; });
        }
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
          state.gear.push({ uid: state.nextUid, id: node.gear, holder: null });
          state.nextUid += 1;
          say(state, (Roak.gearDef(node.gear) || {}).name + " is kept with the company. Gear is not hauled by the caravan, and it cannot be upgraded.");
        }
        if (node.id === "kael") Roak.queueStory(state, "after");
      }
      say(state, battle.farm ? "They pick the ground over. No story rides home with the spoils." : node.win);
      blog(battle, battle.farm ? "The farm is done." : "The ground is theirs.");
    } else {
      if (state.partyBandages > 0) {
        state.partyBandages -= 1;
        state.recoveringUntil = Date.now() + Roak.RECOVER_FAST;
        say(state, "They are all down. A bandage and a stretch of time put them back on their feet. The road is not lost.");
      } else {
        state.recoveringUntil = Date.now() + Roak.RECOVER_SLOW;
        say(state, "They are all down. No bandage is with them, so the recovery is slow, and the road is not lost.");
      }
      blog(battle, "The company retreats.");
    }
    state.screen = "result";
  }

  function kaelPhase(battle, unit) {
    if (unit.kind !== "kael" || unit.phase === 2) return;
    if (unit.hp > unit.max * 0.5) return;
    unit.phase = 2;
    unit.atk = Math.round(unit.atk * 1.38);
    unit.spd += 3;
    blog(battle, "Violet light bleeds from the joints of Kael's armor. The man is gone quiet.");
  }

  function act(state, battle, unit) {
    var ally, foe, dmg, amount, faith;
    if (unit.down || unit.hp <= 0) return;
    if (unit.heal) {
      ally = worstAlly(battle.heroes);
      if (ally) {
        amount = Math.round(unit.heal * battle.healMod);
        ally.hp = Math.min(ally.max, ally.hp + amount);
        floatAt(battle, ally, "+" + amount, "#8AA0A2");
        blog(battle, unit.name + " mends " + ally.name + ".");
        unit.lunge = 0.16;
        return;
      }
    }
    if (unit.smite && unit.ability <= 0) {
      foe = pickTarget(unit, battle.enemies);
      if (foe) {
        faith = unit.smite;
        if (foe.kind === "kael" && foe.phase === 2) faith = Math.round(faith * 1.35);
        dmg = strike(faith, foe.def);
        hurt(battle, foe, dmg);
        blog(battle, unit.name + " strikes " + foe.name + " with a blessing.");
        kaelPhase(battle, foe);
      }
      ally = worstAlly(battle.heroes);
      if (ally) {
        amount = Math.round(unit.mend * battle.healMod);
        ally.hp = Math.min(ally.max, ally.hp + amount);
        floatAt(battle, ally, "+" + amount, "#F2B435");
      }
      unit.ability = battle.supportHaste ? 2.8 : 3.3;
      unit.lunge = 0.18;
      checkEnd(state, battle);
      return;
    }
    foe = pickTarget(unit, unit.team === "hero" ? battle.enemies : battle.heroes);
    if (!foe) {
      checkEnd(state, battle);
      return;
    }
    dmg = unit.atk;
    if (unit.id === "runlan" || unit.aimed) {
      unit.swing += 1;
      if (unit.swing % 3 === 0) dmg = Math.round(dmg * 1.7);
    }
    if (unit.kind === "kael" && unit.phase === 2) dmg = Math.round(dmg * 1.12);
    dmg = strike(dmg, foe.def);
    hurt(battle, foe, dmg);
    unit.lunge = 0.16;
    if (unit.kind === "kael") {
      blog(battle, unit.phase === 2 ? "Kael's blade burns with a bruised light for " + dmg + "." : "Ser Kael Sunstrike hits " + foe.name + " for " + dmg + ".");
      kaelPhase(battle, unit);
    } else {
      blog(battle, unit.name + " hits " + foe.name + " for " + dmg + ".");
    }
    checkEnd(state, battle);
  }

  Roak.beginBattle = function (state, nodeId, farm) {
    var node = Roak.nodeById(nodeId);
    var next = Roak.nextNodeId(state);
    var bonusHp = built(state, "hearth") ? 12 : 0;
    var bonusAtk = built(state, "smith") ? 4 : 0;
    var herbHeal = built(state, "herb") ? 1.08 : 1;
    var spentBandage = false;
    var heroes, enemies, i, h, e, pos;
    if (!node || !state.partyAway) return false;
    if (state.recoveringUntil > Date.now()) return false;
    if (state.screen === "battle") return false;
    if (farm) {
      if (state.cleared.indexOf(nodeId) === -1) return false;
      if (state.partyBandages < 1) return false;
      state.partyBandages -= 1;
      spentBandage = true;
    } else if (next !== nodeId) return false;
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
      var piece = Roak.heldGear(state, src.id);
      var gear = piece ? Roak.gearDef(piece.id) : null;
      var max = Math.round((src.hp + (src.follower ? 0 : bonusHp)) * hpScale);
      var atk = src.atk + (src.follower ? 0 : bonusAtk) + (gear ? gear.atk : 0) + (roles.Damage >= 2 ? 2 : 0);
      var def = src.def + (gear ? gear.def : 0) + (roles.Tank >= 2 ? 2 : 0);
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
        heal: src.heal || 0,
        smite: src.smite || 0,
        mend: src.mend || 0,
        aimed: !!src.aimed,
        col: pos.c,
        row: pos.r,
        timer: interval(src.spd) * (0.35 + Math.random() * 0.4),
        ability: 1.1,
        down: false,
        dead: false,
        taunt: src.id === "vallen",
        swing: 0,
        flash: 0,
        lunge: 0,
        hurt: 0
      };
    });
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
        boss: !!src.boss,
        phase: src.kind === "kael" ? 1 : 0
      };
    });
    var revives = 0;
    if (state.revivePacked && state.partyBandages > 0) {
      state.partyBandages -= 1;
      revives = 1;
    } else if (state.revivePacked) {
      say(state, "There was no bandage left to pack for a revive.");
    }
    state.battle = {
      nodeId: nodeId,
      farm: !!farm,
      heroes: heroes,
      enemies: enemies,
      floats: [],
      log: [farm ? "They take the ground again. Nobody tells it as a story." : node.name + ". The company is set."],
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
    b.t += dt;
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
      if (u.ability != null) u.ability -= dt;
      if (u.down || u.hp <= 0) continue;
      u.timer -= dt;
      if (u.timer <= 0) {
        u.timer += interval(u.spd);
        act(state, b, u);
        if (b.over) return;
      }
    }
  };

  Roak.simulateFight = function (opts) {
    var state = Roak.createState();
    var i, wins = 0, trials = opts.trials || 40;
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
    state.selectedNode = nodeId;
    if (opts.revive) {
      state.partyBandages = 1;
      state.revivePacked = true;
    }
    for (i = 0; i < trials; i++) {
      state.recoveringUntil = 0;
      state.screen = "road";
      state.battle = null;
      state.cleared = opts.cleared ? opts.cleared.slice() : [];
      state.partyBandages = opts.revive ? 1 : 0;
      state.revivePacked = !!opts.revive;
      state.followers.forEach(function (f) { f.alive = true; });
      if (!Roak.beginBattle(state, nodeId, false)) continue;
      while (state.battle && !state.battle.over) Roak.tickBattle(state, 0.1);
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
