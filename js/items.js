(function () {
  Roak.PAPER_SLOTS = [
    "head", "neck", "shoulder", "back", "chest", "shirt", "tabard", "wrist",
    "hands", "waist", "legs", "feet", "finger1", "finger2", "trinket1", "trinket2",
    "mainhand", "offhand", "ranged"
  ];

  Roak.SLOT_LABELS = {
    head: "Head",
    neck: "Neck",
    shoulder: "Shoulder",
    back: "Back",
    chest: "Chest",
    shirt: "Shirt",
    tabard: "Tabard",
    wrist: "Wrist",
    hands: "Hands",
    waist: "Waist",
    legs: "Legs",
    feet: "Feet",
    finger: "Finger",
    finger1: "Finger",
    finger2: "Finger",
    trinket: "Trinket",
    trinket1: "Trinket",
    trinket2: "Trinket",
    mainhand: "Main hand",
    offhand: "Off hand",
    ranged: "Ranged",
    weapon: "Weapon",
    armor: "Armor"
  };

  Roak.gear = [
    { id: "blade", name: "Dented Valerian blade", slot: "mainhand", tier: "early", atk: 3, def: 0, str: 1, skill: "edge", craft: { iron: 2 } },
    { id: "mace", name: "Creator's mace", slot: "mainhand", tier: "early", atk: 3, def: 1, str: 2, spi: 1, skill: "faith", craft: { iron: 2, timber: 1 } },
    { id: "mail", name: "Leather armor", slot: "chest", tier: "early", atk: 0, def: 3, sta: 2, agi: 1, craft: { timber: 2, iron: 1 } },
    { id: "bow", name: "Hunter's bow", slot: "ranged", tier: "early", atk: 4, def: 0, agi: 1, skill: "aim", craft: { timber: 2 } },
    { id: "shield", name: "Company shield", slot: "offhand", tier: "early", atk: 0, def: 4, sta: 1 },
    { id: "staff", name: "Pilgrim's staff", slot: "mainhand", tier: "early", atk: 2, def: 1, int: 2, spi: 1, skill: "mend" },
    { id: "sun", name: "Sunstrike Longsword", slot: "mainhand", tier: "early", atk: 6, def: 1, str: 2, skill: "faith" },
    { id: "companyblade", name: "Company steel", slot: "mainhand", tier: "early", atk: 5, def: 0, str: 2, skill: "edge", craft: { iron: 3 } },
    { id: "companymail", name: "Company mail", slot: "chest", tier: "early", atk: 0, def: 5, sta: 2, str: 1, craft: { timber: 2, iron: 2 } },
    { id: "moonbow", name: "Greenwatch yew bow", slot: "ranged", tier: "mid", atk: 7, def: 0, agi: 2, skill: "aim", craft: { timber: 4, iron: 2 }, after: "greenwatch" },
    { id: "barkcloak", name: "Woven-bark cloak", slot: "back", tier: "mid", atk: 0, def: 4, sta: 2, spi: 2, craft: { timber: 3, wheat: 2 }, after: "greenwatch" },
    { id: "moonblade", name: "Tarnished moon-silver blade", slot: "mainhand", tier: "mid", atk: 8, def: 0, str: 2, agi: 1, skill: "edge" },
    { id: "heartwood", name: "Heartwood jerkin", slot: "chest", tier: "mid", atk: 0, def: 8, sta: 3, agi: 1, craft: { timber: 4, iron: 3 } },
    { id: "aetherfang", name: "Aetherion's tooth-blade", slot: "mainhand", tier: "mid", atk: 10, def: 1, str: 3, skill: "edge" },
    { id: "wyrmhide", name: "Wyrm-scale hide", slot: "chest", tier: "mid", atk: 0, def: 9, sta: 3, agi: 2 },
    { id: "moonwhisper", name: "Moonwhisper, the Long Blade", slot: "mainhand", tier: "mid", atk: 10, def: 1, agi: 3, skill: "edge" },
    { id: "reaverblade", name: "Reaver-Knight blade", slot: "mainhand", tier: "late", atk: 11, def: 1, str: 3, skill: "edge" },
    { id: "valplate", name: "Fallen Valerian plate", slot: "chest", tier: "late", atk: 0, def: 11, sta: 4, str: 2, craft: { timber: 3, iron: 5 } },
    { id: "hookmail", name: "Hookback hide", slot: "chest", tier: "late", atk: 0, def: 12, sta: 4, agi: 2 },
    { id: "vorthakfang", name: "Vorthak-fang", slot: "mainhand", tier: "late", atk: 13, def: 1, str: 4, skill: "edge" },
    { id: "crimsonscale", name: "Crimson dragon-scale", slot: "chest", tier: "late", atk: 0, def: 12, sta: 4, str: 2 },
    { id: "blacksteel", name: "Black-steel warden blade", slot: "mainhand", tier: "late", atk: 14, def: 1, str: 4, skill: "edge" },
    { id: "wardenplate", name: "Black-steel plate", slot: "chest", tier: "late", atk: 0, def: 14, sta: 5, str: 2 },
    { id: "durganhammer", name: "Durgan's hammer", slot: "mainhand", tier: "late", atk: 15, def: 2, str: 4, spi: 2, skill: "faith" },
    { id: "cinderapron", name: "Cinderforge apron-plate", slot: "chest", tier: "late", atk: 0, def: 15, sta: 5, str: 2 },
    { id: "roakaxe", name: "Ro'ak's axe", slot: "mainhand", tier: "late", atk: 16, def: 2, str: 5, skill: "edge" },
    { id: "kingsrobe", name: "The King's robe", slot: "chest", tier: "late", atk: 1, def: 12, int: 4, spi: 4, sta: 3 },
    { id: "leathercap", name: "Fernfield leather cap", slot: "head", tier: "early", atk: 0, def: 1, sta: 1, agi: 1, craft: { timber: 1, iron: 1 } },
    { id: "stonecord", name: "River-stone cord", slot: "neck", tier: "early", atk: 0, def: 0, sta: 1, spi: 1, craft: { timber: 1 } },
    { id: "hidemantle", name: "Patched hide mantles", slot: "shoulder", tier: "early", atk: 0, def: 1, sta: 1, str: 1, craft: { timber: 1, iron: 1 } },
    { id: "travelcloak", name: "Ash-wool travel cloak", slot: "back", tier: "early", atk: 0, def: 1, sta: 1, spi: 1, craft: { wheat: 2 } },
    { id: "homespun", name: "Homespun shirt", slot: "shirt", tier: "early", atk: 0, def: 0, sta: 1, spi: 1, craft: { wheat: 1 } },
    { id: "ferntabard", name: "Fernfield tabard", slot: "tabard", tier: "early", atk: 0, def: 0, sta: 1, str: 1, craft: { wheat: 1, timber: 1 } },
    { id: "bracers", name: "Leather bracers", slot: "wrist", tier: "early", atk: 0, def: 1, agi: 1, craft: { timber: 1 } },
    { id: "gloves", name: "Work gloves", slot: "hands", tier: "early", atk: 0, def: 1, str: 1, craft: { timber: 1 } },
    { id: "ropebelt", name: "Rope belt", slot: "waist", tier: "early", atk: 0, def: 1, sta: 1, craft: { wheat: 1 } },
    { id: "trousers", name: "Wool trousers", slot: "legs", tier: "early", atk: 0, def: 1, sta: 1, agi: 1, craft: { wheat: 2 } },
    { id: "roadboots", name: "Road boots", slot: "feet", tier: "early", atk: 0, def: 1, sta: 1, agi: 1, craft: { timber: 1, wheat: 1 } },
    { id: "copperband", name: "Copper band", slot: "finger", tier: "early", atk: 0, def: 0, str: 1, sta: 1, craft: { iron: 1 } },
    { id: "herbcharm", name: "Herb charm", slot: "trinket", tier: "early", atk: 0, def: 0, int: 1, spi: 1, skill: "mend", craft: { wheat: 1 } },
    { id: "oakbuckler", name: "Oak buckler", slot: "offhand", tier: "early", atk: 0, def: 3, sta: 1, craft: { timber: 2 } },
    { id: "yewbow", name: "Yew shortbow", slot: "ranged", tier: "early", atk: 3, def: 0, agi: 1, skill: "aim", craft: { timber: 2 } },
    { id: "leafcirclet", name: "Greenwatch leaf circlet", slot: "head", tier: "mid", atk: 0, def: 2, agi: 2, spi: 1 },
    { id: "grovecord", name: "Grove-token cord", slot: "neck", tier: "mid", atk: 0, def: 0, int: 2, spi: 2, craft: { timber: 2, wheat: 1 }, after: "greenwatch" },
    { id: "heartcloak", name: "Heartwood-bark cloak", slot: "back", tier: "mid", atk: 0, def: 3, sta: 2, spi: 2 },
    { id: "linenshirt", name: "Ash-wool shirt", slot: "shirt", tier: "mid", atk: 0, def: 1, sta: 1, spi: 1, craft: { wheat: 2 } },
    { id: "grovetabard", name: "Greenwatch tabard", slot: "tabard", tier: "mid", atk: 0, def: 1, sta: 1, agi: 1, craft: { wheat: 2, timber: 1 }, after: "greenwatch" },
    { id: "ironbracers", name: "Iron-studded bracers", slot: "wrist", tier: "mid", atk: 0, def: 2, str: 1, sta: 1, craft: { iron: 2 } },
    { id: "wyrmgloves", name: "Wyrmhide gloves", slot: "hands", tier: "mid", atk: 1, def: 2, agi: 2 },
    { id: "hidebelt", name: "Hide belt", slot: "waist", tier: "mid", atk: 0, def: 2, sta: 2, str: 1 },
    { id: "ironboots", name: "Iron-shod boots", slot: "feet", tier: "mid", atk: 0, def: 2, sta: 2, str: 1, craft: { iron: 2, timber: 1 } },
    { id: "signetring", name: "Silver signet", slot: "finger", tier: "mid", atk: 0, def: 0, str: 2, sta: 1 },
    { id: "vialcharm", name: "Sealed vial charm", slot: "trinket", tier: "mid", atk: 0, def: 0, int: 2, spi: 1, skill: "mend", craft: { wheat: 2, iron: 1 } },
    { id: "moonpendant", name: "Moonstone pendant", slot: "neck", tier: "mid", atk: 0, def: 0, int: 2, spi: 2, agi: 1 },
    { id: "moonring", name: "Moon-silver ring", slot: "finger", tier: "mid", atk: 0, def: 0, agi: 2, int: 1 },
    { id: "heartcharm", name: "Heartwood charm", slot: "trinket", tier: "mid", atk: 0, def: 1, sta: 2, spi: 2 },
    { id: "valhelm", name: "Valerian helm", slot: "head", tier: "late", atk: 0, def: 3, sta: 3, str: 1 },
    { id: "valshoulders", name: "Valerian pauldrons", slot: "shoulder", tier: "late", atk: 0, def: 3, sta: 2, str: 2, craft: { iron: 4, timber: 1 } },
    { id: "vallegs", name: "Valerian chausses", slot: "legs", tier: "late", atk: 0, def: 3, sta: 3, str: 1, craft: { iron: 3, timber: 1 } },
    { id: "valgauntlets", name: "Valerian gauntlets", slot: "hands", tier: "late", atk: 1, def: 2, str: 2, craft: { iron: 3 } },
    { id: "ironhelm", name: "Black-iron helm", slot: "head", tier: "late", atk: 0, def: 3, sta: 3, str: 2 },
    { id: "ironshoulders", name: "Black-iron pauldrons", slot: "shoulder", tier: "late", atk: 0, def: 3, sta: 2, str: 2 },
    { id: "scalegreaves", name: "Crimson scale greaves", slot: "legs", tier: "late", atk: 0, def: 3, sta: 3, agi: 2 },
    { id: "bonependant", name: "Bone-and-iron pendant", slot: "neck", tier: "late", atk: 0, def: 0, sta: 2, spi: 2, int: 1 },
    { id: "pithelm", name: "Pit-iron helm", slot: "head", tier: "late", atk: 0, def: 4, sta: 4, str: 2 },
    { id: "kingcirclet", name: "King's circlet", slot: "head", tier: "late", atk: 0, def: 2, int: 3, spi: 3, sta: 2 },
    { id: "kingcloak", name: "King's cloak", slot: "back", tier: "late", atk: 0, def: 4, sta: 3, spi: 3, int: 2 },
    { id: "kingtabard", name: "King's tabard", slot: "tabard", tier: "late", atk: 0, def: 1, sta: 2, str: 2, spi: 1 },
    { id: "blackring", name: "Black-steel ring", slot: "finger", tier: "late", atk: 1, def: 0, str: 2, sta: 2 },
    { id: "cindercharm", name: "Cinder-iron charm", slot: "trinket", tier: "late", atk: 1, def: 1, str: 2, spi: 2, skill: "faith" }
  ];

  Roak.itemSlot = function (id) {
    var def = Roak.gearDef ? Roak.gearDef(id) : null;
    var i;
    if (!def) {
      for (i = 0; i < Roak.gear.length; i++) if (Roak.gear[i].id === id) def = Roak.gear[i];
    }
    if (!def) return "mainhand";
    if (def.slot === "weapon") return def.id === "bow" || def.id === "moonbow" || def.id === "yewbow" ? "ranged" : "mainhand";
    if (def.slot === "armor") {
      if (def.id === "shield") return "offhand";
      if (def.id === "barkcloak" || def.id === "travelcloak" || def.id === "heartcloak" || def.id === "kingcloak") return "back";
      return "chest";
    }
    return def.slot || "mainhand";
  };

  Roak.slotLabel = function (slot) {
    return Roak.SLOT_LABELS[slot] || slot;
  };

  Roak.slotAccepts = function (itemSlot, paperSlot) {
    if (!itemSlot || !paperSlot) return false;
    if (itemSlot === paperSlot) return true;
    if (itemSlot === "finger" && (paperSlot === "finger1" || paperSlot === "finger2")) return true;
    if (itemSlot === "trinket" && (paperSlot === "trinket1" || paperSlot === "trinket2")) return true;
    if (itemSlot === "weapon" && (paperSlot === "mainhand" || paperSlot === "ranged")) return true;
    if (itemSlot === "armor" && (paperSlot === "chest" || paperSlot === "back" || paperSlot === "offhand")) return true;
    return false;
  };

  Roak.primaryOf = function (src) {
    return {
      str: (src && src.str) || 0,
      agi: (src && src.agi) || 0,
      sta: (src && src.sta) || 0,
      int: (src && src.int) || 0,
      spi: (src && src.spi) || 0
    };
  };

  function addStat(into, def, key) {
    if (def && def[key]) into[key] += def[key];
  }

  Roak.wornGear = function (state, unitId) {
    var list = [];
    var i, item;
    Roak.migrateGear(state);
    for (i = 0; i < (state.gear || []).length; i++) {
      item = state.gear[i];
      if (item.holder === unitId) list.push(item);
    }
    return list;
  };

  Roak.heldPaper = function (state, unitId, paperSlot) {
    var i, item;
    Roak.migrateGear(state);
    for (i = 0; i < (state.gear || []).length; i++) {
      item = state.gear[i];
      if (item.holder === unitId && item.worn === paperSlot) return item;
    }
    return null;
  };

  Roak.choosePaperSlot = function (state, unitId, itemId, prefer) {
    var slot = Roak.itemSlot(itemId);
    if (prefer && Roak.slotAccepts(slot, prefer) && !Roak.heldPaper(state, unitId, prefer)) return prefer;
    if (prefer && Roak.slotAccepts(slot, prefer)) return prefer;
    if (slot === "finger") {
      if (!Roak.heldPaper(state, unitId, "finger1")) return "finger1";
      if (!Roak.heldPaper(state, unitId, "finger2")) return "finger2";
      return prefer === "finger2" ? "finger2" : "finger1";
    }
    if (slot === "trinket") {
      if (!Roak.heldPaper(state, unitId, "trinket1")) return "trinket1";
      if (!Roak.heldPaper(state, unitId, "trinket2")) return "trinket2";
      return prefer === "trinket2" ? "trinket2" : "trinket1";
    }
    return slot;
  };

  Roak.gearBonus = function (state, unitId) {
    var bonus = { atk: 0, def: 0, hp: 0, str: 0, agi: 0, sta: 0, int: 0, spi: 0, heal: 0, healPower: 0, crit: 0, skill: "" };
    var src = Roak.unitDef ? Roak.unitDef(state, unitId) : null;
    var worn = Roak.wornGear(state, unitId);
    var i, def, ranged;
    ranged = !!(src && (src.aimed || src.id === "runlan"));
    for (i = 0; i < worn.length; i++) {
      def = Roak.gearDef(worn[i].id);
      if (!def) continue;
      bonus.atk += def.atk || 0;
      bonus.def += def.def || 0;
      addStat(bonus, def, "str");
      addStat(bonus, def, "agi");
      addStat(bonus, def, "sta");
      addStat(bonus, def, "int");
      addStat(bonus, def, "spi");
      if (def.skill && !bonus.skill) bonus.skill = def.skill;
    }
    bonus.hp += bonus.sta * 4;
    bonus.atk += ranged ? bonus.agi : bonus.str;
    bonus.def += Math.floor(bonus.agi / 2);
    bonus.crit += bonus.agi * 0.003;
    bonus.healPower += bonus.int;
    if (src && src.heal) bonus.heal += Math.round(bonus.spi * 0.4);
    return bonus;
  };

  Roak.migrateGear = function (state) {
    var i, item, slot, paper, taken;
    if (!state || !state.gear) return;
    taken = {};
    for (i = 0; i < state.gear.length; i++) {
      item = state.gear[i];
      if (!item.holder) {
        item.worn = null;
        continue;
      }
      if (item.worn && Roak.PAPER_SLOTS.indexOf(item.worn) !== -1) {
        taken[item.holder + ":" + item.worn] = true;
      }
    }
    for (i = 0; i < state.gear.length; i++) {
      item = state.gear[i];
      if (!item.holder) continue;
      if (item.worn && Roak.PAPER_SLOTS.indexOf(item.worn) !== -1) continue;
      slot = Roak.itemSlot(item.id);
      paper = slot;
      if (slot === "finger") paper = taken[item.holder + ":finger1"] ? "finger2" : "finger1";
      if (slot === "trinket") paper = taken[item.holder + ":trinket1"] ? "trinket2" : "trinket1";
      if (taken[item.holder + ":" + paper]) {
        item.holder = null;
        item.worn = null;
        continue;
      }
      item.worn = paper;
      taken[item.holder + ":" + paper] = true;
    }
  };
})();
