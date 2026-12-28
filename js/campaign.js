(function () {
  Roak.SAVE = "roak-campaign-1";
  Roak.STORE_CAP = 48;

  Roak.regions = [
    { id: "greenfields", name: "The Greenfields", season: "Spring 500 AC", scene: "roadEast" },
    { id: "forest", name: "The Old Forest", season: "Summer 500 AC", scene: "forest" },
    { id: "demesne", name: "The Demesne", season: "Autumn 500 AC", scene: "moors" },
    { id: "spires", name: "The Black Spires", season: "Winter 500 AC", scene: "spires" },
    { id: "pit", name: "The Pit of Noctheris", season: "Winter 500 AC", scene: "pit" }
  ];

  Roak.followerPool.push({
    pool: "ranger",
    name: "Greenwatch ranger",
    role: "Damage",
    kit: "A yew longbow from the forest's edge. Every third shot is aimed. Will not enter Elenathir, and the company never asks.",
    hp: 92,
    atk: 22,
    def: 5,
    spd: 14,
    str: 11,
    agi: 18,
    sta: 11,
    int: 8,
    spi: 10,
    aimed: true,
    healPower: 0,
    after: "greenwatch"
  });

  Roak.gear.push(
    { id: "companyblade", name: "Company steel", slot: "weapon", tier: "early", atk: 5, def: 0, skill: "edge", craft: { iron: 3 } },
    { id: "companymail", name: "Company mail", slot: "armor", tier: "early", atk: 0, def: 5, craft: { timber: 2, iron: 2 } },
    { id: "moonbow", name: "Greenwatch yew bow", slot: "weapon", tier: "mid", atk: 7, def: 0, skill: "aim", craft: { timber: 4, iron: 2 }, after: "greenwatch" },
    { id: "barkcloak", name: "Woven-bark cloak", slot: "armor", tier: "mid", atk: 0, def: 7, craft: { timber: 3, wheat: 2 }, after: "greenwatch" },
    { id: "moonblade", name: "Tarnished moon-silver blade", slot: "weapon", tier: "mid", atk: 8, def: 0, skill: "edge" },
    { id: "heartwood", name: "Heartwood jerkin", slot: "armor", tier: "mid", atk: 0, def: 8, craft: { timber: 4, iron: 3 } },
    { id: "aetherfang", name: "Aetherion's tooth-blade", slot: "weapon", tier: "mid", atk: 10, def: 1, skill: "edge" },
    { id: "wyrmhide", name: "Wyrm-scale hide", slot: "armor", tier: "mid", atk: 0, def: 9 },
    { id: "moonwhisper", name: "Moonwhisper, the Long Blade", slot: "weapon", tier: "mid", atk: 10, def: 1, skill: "edge" },
    { id: "reaverblade", name: "Reaver-Knight blade", slot: "weapon", tier: "late", atk: 11, def: 1, skill: "edge" },
    { id: "valplate", name: "Fallen Valerian plate", slot: "armor", tier: "late", atk: 0, def: 11, craft: { timber: 3, iron: 5 } },
    { id: "hookmail", name: "Hookback hide", slot: "armor", tier: "late", atk: 0, def: 12 },
    { id: "vorthakfang", name: "Vorthak-fang", slot: "weapon", tier: "late", atk: 13, def: 1, skill: "edge" },
    { id: "crimsonscale", name: "Crimson dragon-scale", slot: "armor", tier: "late", atk: 0, def: 12 },
    { id: "blacksteel", name: "Black-steel warden blade", slot: "weapon", tier: "late", atk: 14, def: 1, skill: "edge" },
    { id: "wardenplate", name: "Black-steel plate", slot: "armor", tier: "late", atk: 0, def: 14 },
    { id: "durganhammer", name: "Durgan's hammer", slot: "weapon", tier: "late", atk: 15, def: 2, skill: "faith" },
    { id: "cinderapron", name: "Cinderforge apron-plate", slot: "armor", tier: "late", atk: 0, def: 15 },
    { id: "roakaxe", name: "Ro'ak's axe", slot: "weapon", tier: "late", atk: 16, def: 2, skill: "edge" },
    { id: "kingsrobe", name: "The King's robe", slot: "armor", tier: "late", atk: 1, def: 16 }
  );

  Roak.relics.push(
    { id: "grovetoken", name: "Greenwatch grove-token", note: "Captain Aerinith's careful work. It maps the Cradle approaches. Kept, not worn." },
    { id: "throatscale", name: "Uncorrupted throat-scale", note: "Aetherion's clean scale. Greenwatch will take it for the burial of the Wyrm's name." },
    { id: "heartscale", name: "Aetherion's heart-scale", note: "Faith-fire burned the corruption from it. Kept as a reagent, not worn." },
    { id: "circlet", name: "Seraphiel's circlet", note: "The silver coronation circlet. Captain Aerinith will receive it." },
    { id: "letter", name: "Letter to Aerinith", note: "Sealed with the Council's old wax. It is short. It says she is sorry." },
    { id: "shortblade", name: "The Short Blade", note: "Seraphiel forged it after she fell. It cannot be fully cleansed. Kept, not worn." },
    { id: "sigilring", name: "Crownhaven sigil-ring", note: "Ser Eadric will know the knight from the ring." },
    { id: "runlanletter", name: "Sealed letter for Runlan", note: "A Crown Road Wraith carried it. It is addressed to Runlan Skye, by name." },
    { id: "vorthakscale", name: "Vorthak-scale", note: "A large crimson scale. Ser Eadric will take it for the chapel's keeping." },
    { id: "mothersiron", name: "Mother's Iron", note: "A black-iron ingot with a fingerprint pressed from the inside. It glows faintly toward the Pit." },
    { id: "ragorpendant", name: "Ra'gor's bone-pendant", note: "The only thing on Ro'ak that came out of his childhood. Worn smooth from being touched." },
    { id: "obsidian", name: "Obsidian shard", note: "Broken from the throne when Ro'ak fell. A key for a door the party does not open in this march." },
    { id: "brokenchain", name: "Broken binding-chain", note: "A length of the iron Noctheris chained herself with. She broke it. The party ended what the chain could not." }
  );

  function node(def) {
    Roak.nodes.push(def);
  }

  node({
    id: "fringe",
    name: "The Closed Path",
    region: "forest",
    x: 188,
    y: 372,
    story: "Past Greenwatch the Closed Path is no longer held by living sentinels. Fallen elf wardens walk it now, too smooth, eyes with no white left.",
    win: "The Closed Path is open. Deeper in, the songbirds have already gone.",
    loot: { timber: 5, wheat: 3, iron: 3, bandages: 2 },
    gear: ["moonblade", "leafcirclet"],
    relics: ["grovetoken"],
    enemies: [
      { kind: "warden", name: "Fallen elf warden", col: 0, row: 0, hp: 240, atk: 26, def: 7, spd: 13 },
      { kind: "warden", name: "Fallen elf warden", col: 0, row: 2, hp: 240, atk: 26, def: 7, spd: 12 },
      { kind: "bladesinger", name: "Fallen elf bladesinger", col: 1, row: 1, hp: 320, atk: 30, def: 9, spd: 15 },
      { kind: "husk", name: "Verdant husk", col: 1, row: 3, hp: 220, atk: 24, def: 6, spd: 8 }
    ]
  });

  node({
    id: "briar",
    name: "The Briar Hollow",
    region: "forest",
    boss: true,
    x: 388,
    y: 372,
    story: "A small figure of woven thorn and pale leaf stands in the hollow. It laughs, almost like a child. Calypsa already knows what it is.",
    win: "The Briarchild is gone. The hollow is quiet. A few ordinary wildflower seeds lie in the moss.",
    loot: { timber: 6, wheat: 4, iron: 3, bandages: 2 },
    gear: ["heartwood", "heartcloak", "heartcharm"],
    enemies: [
      { kind: "briar", name: "The Briarchild", col: 1, row: 1, hp: 860, atk: 34, def: 11, spd: 16, boss: true },
      { kind: "husk", name: "Verdant husk", col: 0, row: 0, hp: 230, atk: 24, def: 7, spd: 8 },
      { kind: "hound", name: "Corrupted wolf", col: 0, row: 3, hp: 190, atk: 24, def: 4, spd: 15 }
    ]
  });

  node({
    id: "aetherion",
    name: "The Dying Glade",
    region: "forest",
    x: 588,
    y: 372,
    boss: true,
    story: "Aetherion the Green is awake in the glade beside the Cradle. He was not turned. He was wounded in his sleep, and he woke screaming.",
    win: "Aetherion is dead. The mercy was the killing blow. Greenwatch will want the clean throat-scale.",
    loot: { timber: 6, wheat: 4, iron: 4, bandages: 2 },
    gear: ["aetherfang", "wyrmhide", "wyrmgloves"],
    relics: ["throatscale", "heartscale"],
    enemies: [
      { kind: "aetherion", name: "Aetherion the Green", col: 1, row: 1, hp: 2220, atk: 59, def: 21, spd: 12, boss: true }
    ]
  });

  node({
    id: "cradle",
    name: "Seraphiel's Cradle",
    region: "forest",
    x: 808,
    y: 372,
    boss: true,
    story: "The Heart Tree stands split at the center of the Cradle. Seraphiel Moonwhisper waits at its roots, hands folded, as if she dressed for this.",
    win: "Seraphiel Moonwhisper is dead at the Cradle. The second of Ro'ak's lieutenants has fallen.",
    loot: { timber: 7, wheat: 5, iron: 4, bandages: 3 },
    gear: ["moonwhisper", "moonpendant", "moonring"],
    relics: ["circlet", "letter", "shortblade"],
    enemies: [
      { kind: "seraphiel", name: "Seraphiel Moonwhisper", col: 1, row: 1, hp: 1160, atk: 38, def: 12, spd: 15, boss: true },
      { kind: "warden", name: "Fallen elf warden", col: 0, row: 0, hp: 220, atk: 24, def: 7, spd: 12 },
      { kind: "bladesinger", name: "Fallen elf bladesinger", col: 0, row: 3, hp: 260, atk: 26, def: 8, spd: 15 },
      { kind: "thorn", name: "Fallen elf thornsinger", col: 2, row: 1, hp: 190, atk: 22, def: 5, spd: 10 }
    ]
  });

  node({
    id: "haven",
    name: "Fallen Crownhaven",
    region: "demesne",
    x: 168,
    y: 372,
    story: "Crownhaven is still burning. The Cathedral of the Sun rings its bells with no one at the ropes. Carrion-things and scavengers hold the broken streets.",
    win: "The company crosses Crownhaven. Van prayed at the altar. The high priest's hand was empty.",
    loot: { timber: 6, wheat: 4, iron: 4, bandages: 2 },
    gear: ["valplate", "valhelm"],
    enemies: [
      { kind: "husk", name: "Bog-drowned", col: 0, row: 1, hp: 300, atk: 28, def: 10, spd: 7 },
      { kind: "hound", name: "Carrion mawhound", col: 0, row: 3, hp: 220, atk: 26, def: 5, spd: 15 },
      { kind: "hound", name: "Carrion mawhound", col: 1, row: 0, hp: 220, atk: 26, def: 5, spd: 14 },
      { kind: "outrider", name: "Cultist scavenger", col: 1, row: 2, hp: 260, atk: 28, def: 7, spd: 11 }
    ]
  });

  node({
    id: "chapel",
    name: "The Roadside Chapel",
    region: "demesne",
    boss: true,
    x: 328,
    y: 372,
    story: "Two days east of Crownhaven, a half-collapsed chapel still holds a few survivors. A reaver-knight stands in the ruin beside it, sword already drawn.",
    win: "The reaver-knight is at rest, if rest is the word. Ser Eadric takes the sigil-ring and does not ask the company to stay.",
    loot: { timber: 6, wheat: 5, iron: 4, bandages: 3 },
    gear: ["reaverblade", "signetring"],
    relics: ["sigilring"],
    enemies: [
      { kind: "reaver", name: "Reaver-knight", col: 1, row: 1, hp: 1180, atk: 50, def: 18, spd: 9, boss: true },
      { kind: "husk", name: "Bog-drowned", col: 0, row: 0, hp: 300, atk: 28, def: 10, spd: 7 },
      { kind: "hound", name: "Carrion mawhound", col: 0, row: 3, hp: 230, atk: 27, def: 5, spd: 15 }
    ]
  });

  node({
    id: "moor",
    name: "The Mist Road",
    region: "demesne",
    x: 488,
    y: 372,
    story: "The mist has returned to the Demesne. Mist-stalkers hunt the low places. Hookback elk charge anything that moves. Overhead, once, a crimson shape crosses and does not come down.",
    win: "The mist road is held. Vorthak has measured the company. He will come down for the kill farther east.",
    loot: { timber: 7, wheat: 5, iron: 4, bandages: 2 },
    gear: ["hookmail", "hidebelt"],
    enemies: [
      { kind: "stalker", name: "Mist-stalker", col: 0, row: 0, hp: 240, atk: 27, def: 5, spd: 16 },
      { kind: "brute", name: "Hookback roamer", col: 0, row: 2, hp: 340, atk: 29, def: 11, spd: 8 },
      { kind: "hound", name: "Carrion mawhound", col: 1, row: 1, hp: 230, atk: 27, def: 5, spd: 15 },
      { kind: "hound", name: "Carrion mawhound", col: 1, row: 3, hp: 230, atk: 27, def: 5, spd: 14 }
    ]
  });

  node({
    id: "wraith",
    name: "The Refugee Column",
    region: "demesne",
    x: 648,
    y: 372,
    story: "The dead of the refugee columns walk west along the Crown Road. One of them carries a sealed letter addressed to Runlan Skye, by name.",
    win: "The column is laid down. Runlan keeps the letter. He does not read it aloud.",
    loot: { timber: 6, wheat: 5, iron: 4, bandages: 3 },
    gear: "bonependant",
    relics: ["runlanletter"],
    enemies: [
      { kind: "husk", name: "Crown Road wraith", col: 0, row: 0, hp: 280, atk: 28, def: 7, spd: 8 },
      { kind: "husk", name: "Crown Road wraith", col: 0, row: 1, hp: 280, atk: 28, def: 7, spd: 8 },
      { kind: "husk", name: "Crown Road wraith", col: 0, row: 2, hp: 280, atk: 28, def: 7, spd: 7 },
      { kind: "husk", name: "Crown Road wraith", col: 1, row: 1, hp: 300, atk: 30, def: 7, spd: 8 }
    ]
  });

  node({
    id: "vorthak",
    name: "The Open Moor",
    region: "demesne",
    x: 828,
    y: 372,
    boss: true,
    story: "At the end of the day the mist thins. Vorthak the Crimson Destroyer comes down. He was made by Noctheris. He is grateful for the work.",
    win: "Vorthak is dead on the open moor. The third of Ro'ak's lieutenants has fallen.",
    loot: { timber: 8, wheat: 5, iron: 5, bandages: 3 },
    gear: ["vorthakfang", "crimsonscale", "scalegreaves"],
    relics: ["vorthakscale"],
    enemies: [
      { kind: "vorthak", name: "Vorthak the Crimson Destroyer", col: 1, row: 1, hp: 2380, atk: 62, def: 21, spd: 12, boss: true }
    ]
  });

  node({
    id: "fjord",
    name: "Mother's Fjord",
    region: "spires",
    x: 168,
    y: 372,
    story: "Winter has come to Dreadvik. Frostbitten thralls walk the shore of the Mother's Fjord. They were villagers. They were someone's.",
    win: "The fjord shore is quiet. The Black Spires stand above the cliff, and the Cinderforge gate glows at the base.",
    loot: { timber: 7, wheat: 4, iron: 5, bandages: 3 },
    gear: ["ironboots", "ironbracers"],
    enemies: [
      { kind: "thrall", name: "Frostbitten thrall", col: 0, row: 0, hp: 340, atk: 30, def: 11, spd: 6 },
      { kind: "thrall", name: "Frostbitten thrall", col: 0, row: 2, hp: 340, atk: 30, def: 11, spd: 6 },
      { kind: "brute", name: "Black patrol", col: 1, row: 1, hp: 400, atk: 34, def: 14, spd: 9 },
      { kind: "hound", name: "Bellows-hound", col: 1, row: 3, hp: 260, atk: 30, def: 6, spd: 15 }
    ]
  });

  node({
    id: "gate",
    name: "The Cinderforge Gate",
    region: "spires",
    x: 328,
    y: 372,
    story: "Durgan's constructs hold the only way into the cliff. Cinder-golems, an anvil sentinel, and the heat of forges that have not gone cold in centuries.",
    win: "The gate yard is clear. Durgan is waiting at the anvil beyond it. He has not struck first.",
    loot: { timber: 7, wheat: 4, iron: 6, bandages: 3 },
    gear: ["blacksteel", "ironhelm"],
    enemies: [
      { kind: "golem", name: "Cinder-golem", col: 0, row: 1, hp: 360, atk: 30, def: 13, spd: 6 },
      { kind: "golem", name: "Anvil sentinel", col: 0, row: 2, hp: 390, atk: 32, def: 14, spd: 5 },
      { kind: "hound", name: "Bellows-hound", col: 1, row: 0, hp: 220, atk: 26, def: 5, spd: 15 },
      { kind: "brute", name: "Iron-boar", col: 1, row: 3, hp: 320, atk: 28, def: 12, spd: 8 }
    ]
  });

  node({
    id: "durgan",
    name: "Durgan Cinderforge",
    region: "spires",
    x: 488,
    y: 372,
    boss: true,
    story: "Durgan Cinderforge looks up from his anvil. He is warm. He is glad of the company. He talks to the Lady when he thinks no one is listening.",
    win: "Durgan Cinderforge is dead at his forge. The last of Ro'ak's lieutenants has fallen.",
    loot: { timber: 8, wheat: 5, iron: 6, bandages: 3 },
    gear: ["durganhammer", "cinderapron", "cindercharm"],
    relics: ["mothersiron"],
    enemies: [
      { kind: "durgan", name: "Durgan Cinderforge", col: 1, row: 1, hp: 2680, atk: 70, def: 25, spd: 9, boss: true }
    ]
  });

  node({
    id: "stair",
    name: "The Cliff Stair",
    region: "spires",
    x: 648,
    y: 372,
    story: "A thousand steps climb the cliff, half open to the sea wind. Black-steel wardens and the host's lower halls stand between the forge and Mother's Hearth.",
    win: "The stair and the lower halls are taken. The Iron Door is ahead. Ro'ak is behind it.",
    loot: { timber: 8, wheat: 5, iron: 6, bandages: 3 },
    gear: ["wardenplate", "ironshoulders"],
    enemies: [
      { kind: "warden", name: "Black-steel warden", col: 0, row: 1, hp: 380, atk: 34, def: 14, spd: 9 },
      { kind: "warden", name: "Black-steel warden", col: 0, row: 2, hp: 380, atk: 34, def: 14, spd: 9 },
      { kind: "brute", name: "Black patrol", col: 1, row: 0, hp: 360, atk: 32, def: 13, spd: 10 },
      { kind: "thorn", name: "Spire-witch", col: 2, row: 1, hp: 260, atk: 30, def: 7, spd: 11 }
    ]
  });

  node({
    id: "hearthhall",
    name: "Mother's Hearth",
    region: "spires",
    x: 828,
    y: 372,
    boss: true,
    story: "Ro'ak sits the black-iron throne above the fjord. The Cinder-Hearth burns green-violet. He has been looking east for two centuries.",
    win: "Ro'ak is dead in Mother's Hearth. The Cinder-Hearth dies. The floor cracks open.",
    loot: { timber: 8, wheat: 6, iron: 6, bandages: 4 },
    gear: ["roakaxe", "kingcirclet", "pithelm"],
    relics: ["ragorpendant", "obsidian"],
    enemies: [
      { kind: "roak", name: "Ro'ak", col: 1, row: 1, hp: 2700, atk: 66, def: 25, spd: 10, boss: true }
    ]
  });

  node({
    id: "pit",
    name: "The Pit of Noctheris",
    region: "pit",
    x: 480,
    y: 372,
    boss: true,
    story: "The four climb down the broken shaft. Noctheris waits chained at the center. Ro'ak lies beside her. She knows he cannot be brought back.",
    win: "Noctheris is dead in the Pit. The Wanting Mother is gone. The march is finished.",
    loot: { timber: 4, wheat: 4, iron: 4, bandages: 4 },
    gear: ["kingsrobe", "kingcloak", "kingtabard", "blackring"],
    relics: ["brokenchain"],
    enemies: [
      { kind: "noctheris", name: "Noctheris", col: 1, row: 1, hp: 2680, atk: 64, def: 20, spd: 12, boss: true }
    ]
  });

  function beat(id, kicker, title, bg, lines) {
    Roak.story[id] = { id: id, kicker: kicker, title: title, bg: bg, lines: lines };
  }

  beat("greenwatch", "Greenwatch", "The hearth-circle", "watch", [
    { who: "", portrait: "watch", text: "Greenwatch receives the company at the open hearth-circle. The hall is woven into a great oak. Captain Aerinith does not raise his voice. He has already heard that a knight in scorched Crownhaven steel is hunting the road past the outpost." },
    { who: "Captain Aerinith", portrait: "watch", text: "You came cleanly enough. Ser Kael Sunstrike is on the forest's eastern road. He does not ambush. He announces. The Closed Path is no longer ours. Something in the deep wood has been poisoning the ground for years. We will not say the name of the one who did it. If you walk farther, take this grove-token. It will show you the approaches. Take the yew bow and the woven-bark cloak as well. The wood is harder than the hedge." },
    { who: "Runlan Skye", portrait: "runlan", text: "We will walk farther. The host that burned Fernfield came from the east. We mean to find the one who sent it." },
    { who: "Vallen Skye", portrait: "vallen", text: "If a ranger will walk with us, I will keep pace. I have wanted a name that is not only ash. The forest is a harder road than the hedge." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "Thank you for the water, and for the courtesy. If anyone here is hurt, I can see to them before we go. After that, we keep to the path you mark." }
  ]);

  beat("fringe", "The Closed Path", "No white left in the eyes", "forest", [
    { who: "", portrait: "forest", text: "The sentinels who once held this path are gone. Fallen elf wardens walk it now. Their cloaks have rotted to a wet black-green. They move too smoothly, as if something else is wearing the body." },
    { who: "Runlan Skye", portrait: "runlan", text: "They hunt in pairs and they do not stand still. Van holds the front. I take the ones who fall back. Do not chase them into the brush." },
    { who: "Vander de la Cruz", portrait: "van", text: "Faith-fire will strip that violet from their eyes for a moment. Then they fall properly. I will not enjoy it. I will do it." }
  ]);

  beat("briar", "The Briar Hollow", "A thing that should not have been", "forest", [
    { who: "", portrait: "forest", text: "In a hollow off the path, a waist-high figure of thorn, root, and pale leaf watches the company. Two violet motes serve for eyes. It laughs, and the laugh is almost a child's." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "That is not a child. Someone tried to make one out of the wood, and this is what answered. I will not leave it here to learn the road. End it cleanly. Then I will see to whoever is bleeding." },
    { who: "Vallen Skye", portrait: "vallen", text: "It is small. It is still hunting us. I can be where it darts. Father, call it. I will listen." }
  ]);

  beat("aetherion", "The Dying Glade", "Wounded in his sleep", "forest", [
    { who: "", portrait: "forest", text: "The glade beside the Cradle is torn open. Aetherion the Green lies no longer. He is a wingless wyrm, moss-green, gold eyes shot through with violet. Steam rises from his hide. He does not roar. He screams." },
    { who: "Runlan Skye", portrait: "runlan", text: "He was not made by her. He was hurt while he slept, and he cannot tell his pain from the world's. There is no parley in that sound. Van's fire is the only clean opening we will get." },
    { who: "Vander de la Cruz", portrait: "van", text: "Then I will put the Creator's light on those scales until the violet burns off in patches. The mercy is the killing blow. Greenwatch will not celebrate this. Neither will I." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "Stay where I can reach you. If he takes one of us into the broken canopy, I need the rest of you still standing." }
  ]);

  beat("cradle", "Seraphiel's Cradle", "The Whispering Knife", "forest", [
    { who: "", portrait: "forest", text: "The Heart Tree stands split at the center of the Cradle, bark fissured with violet light. Seraphiel Moonwhisper waits at its roots. Silver-pale hair. A thin circlet. Hands folded. She has dressed for this." },
    { who: "Seraphiel Moonwhisper", portrait: "seraphiel", text: "You walked through my wood to find me. I have been waiting a long time for someone to make the walk worth it. Calypsa. I remember the name. Captain Aerinith made those grove-tokens, didn't he. Tell him, if he asks, that I remembered him." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "You do not get to use my name as if we were guests. You poisoned a sleeping wyrm. You made a child out of thorns. We did not come to sit at your tree." },
    { who: "Vallen Skye", portrait: "vallen", text: "If this is a duel, then stand and have it. I did not walk this far to be spoken to like a peasant in a garden." },
    { who: "Seraphiel Moonwhisper", portrait: "seraphiel", text: "My lord will be pleased when I bring him your heads. Step past the roots, if you mean to begin." }
  ]);

  beat("aerinith", "Greenwatch", "The funeral cadence", "watch", [
    { who: "", portrait: "watch", text: "The company returns to Greenwatch with the circlet and the sealed letter. Captain Aerinith reads the letter alone. That night he sings the funeral cadence for an Elenathir Council member, the one that has not been sung in three hundred years." },
    { who: "Captain Aerinith", portrait: "watch", text: "She asked me to tell the elves that the woman who walked out of Elenathir did not walk back in. I will bury the circlet under the right tree. Greenwatch will be quieter for a week. The wood will not be saved by this. It will only stop being planted with more of her." },
    { who: "Vander de la Cruz", portrait: "van", text: "We will leave you to the song. The road east is still open. Crownhaven is burning, and the mist has come back to the moors." },
    { who: "Runlan Skye", portrait: "runlan", text: "Thank you for the path, and for the silence after. Family first. Then the road. We go on." }
  ]);

  beat("haven", "Fallen Crownhaven", "The bells with no ringers", "moors", [
    { who: "", portrait: "moors", text: "Crownhaven fell a few weeks before Fernfield burned. The Cathedral of the Sun is still on fire. The bells ring because the building is coming down. The royal hall is sacked. The throne is split by a single axe-stroke." },
    { who: "Vander de la Cruz", portrait: "van", text: "They died with prayers on their lips. Faith was not enough. I will pray here anyway. Then we cross the city and keep east. The living in the cellars need the road more than they need our grief." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "If anyone is still breathing in those cellars, we get them water and we do not linger. The carrion-things will come back as soon as we turn our backs." },
    { who: "Vallen Skye", portrait: "vallen", text: "I thought a capital would feel larger than this. It feels like Fernfield, only more of it. I want the one who did this to have a face I can reach." }
  ]);

  beat("chapel", "The Roadside Chapel", "Ser Eadric's keeping", "moors", [
    { who: "", portrait: "moors", text: "Two days east of Crownhaven, Ser Eadric of the Cathedral Guard keeps a half-collapsed chapel and a handful of survivors. Beside the ruin, a reaver-knight stands in the place he died. He draws without a word." },
    { who: "Ser Eadric", portrait: "moors", text: "If you carry the Lord Commander's sigil, I will know it. Kael was ours once. Bring me the ring from that knight when he is down, and I will tell you his name. I cried the first time. I do not cry for every one now." },
    { who: "Vallen Skye", portrait: "vallen", text: "He's at rest now. I know that is not true. The saying is older than the truth. We will still say it." },
    { who: "Runlan Skye", portrait: "runlan", text: "Van holds. I take the drowned if they rise. We do not bring the fight into Eadric's chapel." }
  ]);

  beat("moor", "The Mist Road", "Wings in the mist", "moors", [
    { who: "", portrait: "moors", text: "The mist was here before Crownhaven. It is here again. Mist-stalkers hunt the low places. Hookback elk have grown a second rack of antlers from the spine. Once, high up, a crimson shape crosses and the moor goes silent." },
    { who: "Vorthak", portrait: "vorthak", text: "Small things. Walking far. I have seen this before. They never reach the gate." },
    { who: "Runlan Skye", portrait: "runlan", text: "He is measuring us. He will come down when he is ready, not when we are. Until then, keep the company tight. Do not follow lights in the mist." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "If he strafes the road, get the wounded under the broken mile-stones. I can mend a burn. I cannot mend a company that scatters." }
  ]);

  beat("wraith", "The Refugee Column", "A letter with a name", "moors", [
    { who: "", portrait: "moors", text: "The dead of the refugee columns walk west along the Crown Road. They are going where the living went. One of them carries a sealed letter addressed to Runlan Skye, by name." },
    { who: "Runlan Skye", portrait: "runlan", text: "We could let them pass. They are going west. We are going east. If they turn on us, we lay them down. I will keep the letter. I will not read it on the road." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "Then we do this as cleanly as we can. These were people walking toward Hartwick. Some of them may have been Fernfield's. I will not leave them walking." },
    { who: "Vander de la Cruz", portrait: "van", text: "Creator keep the ones who never reached the river. We finish this, and we do not make a speech of it." }
  ]);

  beat("vorthak", "The Open Moor", "The Crimson Destroyer", "moors", [
    { who: "", portrait: "moors", text: "The mist thins at the end of the day. Vorthak comes down for the kill. He is sixty feet from snout to tail, crimson, black-horned, eyes like forge-coals ringed with violet. He was made beneath Dreadvik. He is not a native dragon." },
    { who: "Vorthak", portrait: "vorthak", text: "Your shield work is honest. This will be a clean fight. My maker. My maker's son. I was given to the work, and I am grateful." },
    { who: "Vander de la Cruz", portrait: "van", text: "Aetherion was Creator-made, and we killed him in mercy. This one was made for the dark. There is no mercy owed to a weapon that knows what it is. I stand in front." },
    { who: "Vallen Skye", portrait: "vallen", text: "Then put me where the wing comes down. I can be there. Father, call the ground. I am still listening." }
  ]);

  beat("aftervorthak", "The Demesne", "Smoke at their backs", "moors", [
    { who: "", portrait: "moors", text: "Vorthak is dead on the open moor. The third of Ro'ak's lieutenants has fallen. For four days the Cathedral's smoke has been at their backs. The day they leave the moor for the Dreadvik foothills, the smoke is gone. No one comments. They all notice." },
    { who: "Runlan Skye", portrait: "runlan", text: "Winter is ahead. The Black Spires are Ro'ak's seat. Durgan holds the gate. After that, the stair, and the hall at the top." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "We are still a family. That has to be enough for the cold. I will keep the salves close. The Homefront is a long cart-ride behind us now." }
  ]);

  beat("fjord", "Mother's Fjord", "They were villagers", "spires", [
    { who: "", portrait: "spires", text: "The Mother's Fjord is iron-grey under a winter sky. Frostbitten thralls walk the shore in the clothes they died in. Some still carry gutting-knives. The Black Spires rise from the cliff above them." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "They were villagers. They were ours, in the way any village is someone's. Lay them down. Do not let the cold make us careless." },
    { who: "Vallen Skye", portrait: "vallen", text: "I can break them cleaner with a hard blow than with a cut. Father said winter makes the dead brittle. I will remember that." },
    { who: "Runlan Skye", portrait: "runlan", text: "The gate is at the cliff's base. Durgan's work. We clear the shore, then the yard, then the dwarf." }
  ]);

  beat("gate", "The Cinderforge Gate", "Made things", "spires", [
    { who: "", portrait: "spires", text: "The Cinderforge gate glows dull orange at the base of the cliff. Cinder-golems and an anvil sentinel stand in the yard. These were not born of corruption. They were made." },
    { who: "Vander de la Cruz", portrait: "van", text: "I know a forge when I smell one. Whoever made these has been at the work longer than any of us has been alive. Break the constructs. Leave the dwarf until the yard is ours." },
    { who: "Runlan Skye", portrait: "runlan", text: "Golems are slow and hard. Van holds. Vallen and I take the hounds before they circle. Calypsa stays where the wounded can reach her." }
  ]);

  beat("durgan", "Durgan Cinderforge", "The Lady's craftsman", "spires", [
    { who: "", portrait: "spires", text: "Durgan Cinderforge stands at the inner anvil. Short, broad, white beard gone charcoal at the tips, two great hammers. His eyes are amber shot through with banked violet. He smiles, and the smile reaches his eyes." },
    { who: "Durgan Cinderforge", portrait: "durgan", text: "Aye. Come in, come in. The fire is warm. That's a fine bow. The grain is right. You brought it into her house without asking. Ah, never mind. Have a look at the floor-runes. I'm proud of those." },
    { who: "Durgan Cinderforge", portrait: "durgan", text: "Yes, Lady. Yes. I see them. They are clever. You are right to want a look at them." },
    { who: "Vander de la Cruz", portrait: "van", text: "He is not raging. That is the worst of it. He loves the work, and he loves what the work is for. We cannot leave him at this gate." },
    { who: "Runlan Skye", portrait: "runlan", text: "He will not strike first. We will. Van holds. When he heats the second hammer, the fight changes. Stay close enough for Calypsa, far enough that the forge does not take us all at once." }
  ]);

  beat("afterdurgan", "The Cinderforge", "The work unfinished", "spires", [
    { who: "", portrait: "spires", text: "Durgan dies looking past the company, at someone they cannot see. The last of Ro'ak's lieutenants has fallen. The stair up the cliff is open." },
    { who: "Durgan Cinderforge", portrait: "durgan", text: "Aye. Well done. My Lady. My Lady — I am sorry. The work is unfinished. I tried." },
    { who: "Vallen Skye", portrait: "vallen", text: "He was talking to her at the end. Not to us. I do not know what to do with that. I know the hall at the top is still waiting." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "Then we climb. I will keep everyone walking. If the wind starts howling with a voice in it, we do not stand still." }
  ]);

  beat("stair", "The Cliff Stair", "A thousand steps", "spires", [
    { who: "", portrait: "spires", text: "The Cliff Stair winds up the rock, half open to the sea. Drums sound in the lower halls. Black-steel wardens hold the landings. Above them, Mother's Hearth waits at the summit." },
    { who: "Runlan Skye", portrait: "runlan", text: "One landing at a time. Do not look down unless you must. Van takes the first warden. I take the one who hangs back." },
    { who: "Vander de la Cruz", portrait: "van", text: "My father held a door. I can hold a stair. Stay behind me until the landing is ours." },
    { who: "Vallen Skye", portrait: "vallen", text: "I want to see the hall. I want to see him. I am still going to wait for Father's call." }
  ]);

  beat("hearthhall", "Mother's Hearth", "The throne above the fjord", "spires", [
    { who: "", portrait: "spires", text: "Mother's Hearth is vast and wrong. Green-violet flame burns in the Cinder-Hearth. The far wall is open to the eastern sea. Ro'ak sits the black-iron throne, axe across his knees, Noctheris's staff planted beside him." },
    { who: "Ro'ak", portrait: "roak", text: "Mother said you would come. She has been waiting. Come up. The fire is warm. The throne is large enough for one, and I do not give it up easily. You will kneel, or you will be made to kneel. I have no preference." },
    { who: "Ro'ak", portrait: "roak", text: "My Mother does not lie. My Mother does not abandon. My Mother loves what no one else would love. You burned a road to reach me. I will give you the ending you walked for." },
    { who: "Vander de la Cruz", portrait: "van", text: "You burned Fernfield. You burned the chapel with my father and mother inside it. I did not come to kneel. I came to finish the work the Creator left me." },
    { who: "Runlan Skye", portrait: "runlan", text: "Family first. Then this. Van holds. Calypsa mends. Vallen, the right shoulder when the axe goes wide. I will put arrows where the staff winds up." },
    { who: "Vallen Skye", portrait: "vallen", text: "I hear you. I am not kneeling." }
  ]);

  beat("descent", "Mother's Hearth", "The floor opens", "spires", [
    { who: "", portrait: "spires", text: "Ro'ak falls. The Cinder-Hearth flares once and dies. The obsidian cracks. Noctheris pulls his body down through the shaft. The only way forward is down." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "We follow. I will not leave this unfinished under our feet. Hold the rope of each other's cloaks if you must. Hand over hand." },
    { who: "Runlan Skye", portrait: "runlan", text: "Quiver first. Then the climb. Vallen, stay where I can see you." },
    { who: "Vander de la Cruz", portrait: "van", text: "Creator keep the dead half-orc, if anything of him can still be kept. Then we go down. The war we thought we were fighting was the smaller one." }
  ]);

  beat("pit", "The Pit of Noctheris", "You took my son from me", "pit", [
    { who: "", portrait: "pit", text: "The four reach the stone. Binding-runes cover the curved walls, faintly violet. Noctheris waits at the center, both wrists chained to the floor she carved. Ro'ak lies beside her. She knows he is dead. She knows he cannot be brought back." },
    { who: "Noctheris", portrait: "noctheris", text: "You took my son from me." },
    { who: "", portrait: "pit", text: "She does not shout. She does not ask why. The chains at her wrists are her own work. So are the runes. She could have broken them at any time. Now she does. The iron falls. She leaves Ro'ak where he lies and turns her full attention to the four who killed him." },
    { who: "Vander de la Cruz", portrait: "van", text: "He was not yours to keep. Fernfield was not yours to burn. If you mean to stand, then stand. I will not bargain with a hunger that only accepts what is offered." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "Stay together. If she reaches for one of us, the other three pull back. I will mend whoever is still breathing. That is the whole of my prayer until this is done." },
    { who: "Runlan Skye", portrait: "runlan", text: "No speeches left. Family first. End it." }
  ]);

  beat("ending", "The road west", "What the mountains keep", "spires", [
    { who: "", portrait: "spires", text: "There is no ceremony. The party leaves the mountains. Behind them the region begins, slowly, to restore itself. Ro'ak's army withers now that he and Noctheris are both gone. The march that started in the ash of Fernfield is finished." },
    { who: "Vallen Skye", portrait: "vallen", text: "I wanted a name. I have a road behind me instead. That will have to do, until Fernfield has a harvest again." },
    { who: "Calypsa Skye", portrait: "calypsa", text: "Then we go home. The river is still good. The camp still has a fire. We kept each other. That was the work." },
    { who: "Runlan Skye", portrait: "runlan", text: "Family first. We walk west. The Homefront will still be there." },
    { who: "Vander de la Cruz", portrait: "van", text: "Creator keep the four of us on the road home, and keep the camp warm until we see it. My father held the door. We held the rest. It is enough." }
  ]);

  Roak.regionById = function (id) {
    var i;
    for (i = 0; i < Roak.regions.length; i++) if (Roak.regions[i].id === id) return Roak.regions[i];
    return Roak.regions[0];
  };

  Roak.currentRegionId = function (state) {
    var next = null;
    var i, node;
    if (Roak.nextNodeId) next = Roak.nextNodeId(state);
    if (next) {
      node = null;
      for (i = 0; i < Roak.nodes.length; i++) if (Roak.nodes[i].id === next) node = Roak.nodes[i];
      if (node && node.region) return node.region;
    }
    if (state.cleared && state.cleared.indexOf("pit") !== -1) return "pit";
    node = null;
    for (i = 0; i < Roak.nodes.length; i++) if (Roak.nodes[i].id === state.selectedNode) node = Roak.nodes[i];
    return (node && node.region) || "greenfields";
  };

  Roak.regionNodes = function (regionId) {
    return Roak.nodes.filter(function (node) { return (node.region || "greenfields") === regionId; });
  };

  Roak.gearSlot = function (id) {
    if (Roak.itemSlot) return Roak.itemSlot(id);
    var def = null;
    var i;
    for (i = 0; i < Roak.gear.length; i++) if (Roak.gear[i].id === id) def = Roak.gear[i];
    return (def && def.slot) || "mainhand";
  };

  function entry(id, name, kind, region, regionName, note, boss, lore) {
    return {
      id: id,
      name: name,
      kind: kind,
      region: region,
      regionName: regionName,
      note: note,
      boss: !!boss,
      lore: lore || null
    };
  }

  function lorePage(appearance, origin, behavior, abilities, weaknesses, encounter) {
    return {
      appearance: appearance,
      origin: origin,
      behavior: behavior,
      abilities: abilities,
      weaknesses: weaknesses,
      encounter: encounter
    };
  }

  Roak.bestiary = [
    entry("brigand", "Crown Road Brigands", "outrider", "greenfields", "The Greenfields", "Disbanded militia and hungry men on the Crown Road. They fight with mismatched steel.", false, lorePage(
      "Mixed bands of 4-8 in mismatched gear — a Crownhaven cuirass over a farmer's tunic, a hunter's bow paired with a soldier's shortsword, a captain's helm dented and resold three times. Faces are gaunt. Eyes are tired. They are not theatrical villains. They are men who decided three weeks ago that robbing travelers was easier than starving.",
      "Disbanded Valerian militia, refugees turned predator, deserters from the Crownhaven garrison who fled before the city fell. Most of them were honest men in Spring. By Autumn they will have killed a dozen travelers between them.",
      "Set up at chokepoints — bridges, fords, hedgerow bends. Demand coin or food first. Fight only if pressed, but fight to the death once committed because surrender means hanging at Hartwick. Will scatter and re-form rather than die en masse.",
      "Mundane. Bow ambush from cover, shield-and-spear front line, a captain with a real sword and real training. No magic.",
      "Morale. Drop their captain and half the band breaks. Faith-fire from Van's gauntlets terrifies them — they have never seen real holy magic.",
      "Earliest fights in the game. Recurring farmable encounter — different bands keep forming along the road."
    )),
    entry("reeve", "Fallen Reeve's Company", "reeve", "greenfields", "The Greenfields", "A village reeve who kept the oath-staff after the law broke. His company still calls him the law.", false, lorePage(
      "A larger, more organized brigand band — 10-15 strong, led by a former village reeve in a black-dyed Valerian tabard with the crown insignia cut away. He still carries his oath-staff. He still calls his men \"the company.\" He has not admitted to himself what they have become.",
      "A reeve from a small Greenfields hamlet who lost his village to a refugee swell, then to a raid, then to fire. He gathered survivors, decided the king was dead and the law was his, and now extorts caravans \"for the protection of the realm.\" He is not Noctheris-touched. He is just a man who chose wrong.",
      "Disciplined. Holds formation. Will parley before fighting and will accept tribute. If refused, fights with real coordination — shield wall, archers behind, the reeve himself in the center. Treats his men's lives as currency.",
      "Trained Valerian combat doctrine. The reeve has minor command-buff aura. No magic.",
      "The reeve himself is the lynchpin. Without him the formation collapses. Vallen can shake the company with a single straight word: he reminds the reeve who he was before the fire, who his men were, what oath he is still pretending to keep.",
      "Mid-Greenfields. A morally hard fight — these are not evil men, just broken ones."
    )),
    entry("hollow", "Hollow Farmer", "husk", "greenfields", "The Greenfields", "A farmer who listened to Noctheris's whisper and kept walking the field.", false, lorePage(
      "A man or woman in muddied homespun, walking the wrong way down a furrow at dusk. Skin sun-cured to leather. Eyes a flat grey-violet. They do not speak. They carry a sickle, a pitchfork, a threshing flail — whatever was in their hand when Noctheris's whisper reached them.",
      "The first creep of corruption westward. A farmer who lost a child to plague, a wife who lost a husband to the road, an old man who lost everything when Crownhaven burned. Noctheris's whisper found their grief. They did not bargain. They just listened, and let her in.",
      "Wanders. Attacks anything that comes within ten paces. Does not pursue beyond its field. Returns to its plot when the threat is gone. Some are seen tending crops — the wrong crops, in the wrong rows, watered with something dark.",
      "Surprising strength for a peasant. The sickle cuts deeper than it should. Bleeding wounds from a Hollow Farmer's tool resist Calypsa's healing for an hour after combat.",
      "Slow. Solitary. Faith magic dissolves the violet film over their eyes — they collapse, weeping, suddenly themselves again.",
      "First supernatural enemy in the Greenfields — the moment the threat is bigger than bandits."
    )),
    entry("crow", "Plague Crow", "hound", "greenfields", "The Greenfields", "A crow grown huge on Crownhaven dead.", false, lorePage(
      "Crow the size of a hunting hound. Feathers black-on-black with a violet sheen at the edges. Eyes milk-white. The beak is wet.",
      "Ordinary crows that fed on corpses left from the fall of Crownhaven and the burning of border villages. The corruption that ruined the bodies passed through the meat into the birds. They grew. They are still growing.",
      "Flocks of 3-6. Circle a target. Dive in pairs from opposite sides. Go for eyes and throats. Will scatter when half the flock is killed and reform an hour later.",
      "Aerial harassment — hard to hit with melee, fast enough to dodge most arrow shots. A bite carries a minor carrion-rot.",
      "Holy fire annihilates them — they go to ash mid-flight. Heavy crossbows can pin one mid-dive.",
      "Common roadside encounter. Teaches ranged and aerial threat handling."
    )),
    entry("boar", "Bog-Boar", "brute", "greenfields", "The Greenfields", "A wild boar twisted by the bogs west of Crownhaven.", false, lorePage(
      "A wild boar the size of an ox, hide caked in pale clay, tusks the length of a man's forearm. Eyes red-rimmed and intelligent in a way a pig's eyes should not be.",
      "Twisted wildlife. The bogs west of Crownhaven took the corruption first because the city's runoff drained through them. The boars drank from the wrong puddles.",
      "Solitary, territorial. Charges in straight lines, but the charge is terrifyingly fast. Will retreat to its wallow if wounded badly and re-emerge healed days later.",
      "Goring charge. Tusk slash. Thick hide reduces incoming arrow damage by half.",
      "Slow to turn. Vulnerable on the flanks. Faith fire ignites the clay caked on its hide and panics it.",
      "A tank-busting solo encounter. Teaches positioning and flanking."
    )),
    entry("hearthwraith", "Wraith of the Hearth", "husk", "greenfields", "The Greenfields", "A mother pinned to the threshold of the home she died protecting.", false, lorePage(
      "A pale, half-translucent figure of a woman in a burned apron, standing at the doorway of a ruined cottage. Her face is featureless except for the suggestion of a mouth. She does not speak. She waits.",
      "Most of these are mothers who died defending their children when Crownhaven and the border villages burned. Their souls would normally have gone to the Creator. Noctheris caught them on the way and pinned them to the threshold of the homes they died protecting. They do not know they are dead. They are still waiting for someone to come home.",
      "Stationary until approached. When the party crosses the threshold, she attacks. If driven from the door, she fades and reforms at the same doorway the next night.",
      "Cold-touch. Wail of grief. Cannot be killed by mundane weapons — only faith magic, blessed steel, or fire properly dispels her.",
      "Banishing rite — Van can speak a Creator's blessing that releases her cleanly. Killing her with raw force works but leaves a residue on the threshold that other corruption will exploit.",
      "Found in burned hamlets along the Crown Road."
    )),
    entry("whisper", "Whisper-Touched", "outrider", "greenfields", "The Greenfields", "A villager who heard Noctheris and listened.", false, lorePage(
      "Outwardly normal villagers, merchants, soldiers. The mark is in the eyes — a faint violet ring around the iris, visible only at certain angles. They wear no obvious symbol. They blend.",
      "People in the Greenfields who heard Noctheris's whisper and listened. Not yet vessels. Not yet powerful. Just receptive, and slowly becoming more so. The Mothers cultivate them as spies, informants, and sleepers.",
      "Encountered as quest-givers, travelers, supposed allies. Will betray the party at scripted moments. Combat encounters happen when the player catches them in the act.",
      "No magic of their own yet. They are dangerous through information and position.",
      "Faith magic reveals the violet ring instantly. Van can flag them across a marketplace. Once exposed, they break and run.",
      "Recurring scripted appearances that teach the player to be suspicious of friendly faces."
    )),
    entry("spider", "Cottage Spider", "hound", "greenfields", "The Greenfields", "A house spider twisted in rooms where the Mothers gathered.", false, lorePage(
      "A spider the size of a large dog, body the color of soot, legs banded with rust-red. Webs are not white — they are a thin, oily violet, and they smoke faintly when burned.",
      "Common house spiders that nested in the rafters of homes where the Mothers gathered in secret. The Mothers themselves wield no power — but their devotion drew Noctheris's attention, and her residue lingered in those rooms for years.",
      "Lairs in attics, cellars, woodsheds, barn lofts. Drops on prey from above. A nest will have 1 large mother-spider and 6-12 small juveniles. Active at dusk.",
      "Venomous bite. Web-shot. The juveniles swarm; the mother-spider flanks.",
      "Fire. Open ground. Bright light startles them.",
      "Indoor encounters during village rebuild missions and abandoned-cottage clears."
    )),
    entry("strawman", "Strawman", "husk", "greenfields", "The Greenfields", "A scarecrow that should not be moving.", false, lorePage(
      "A scarecrow that should not be moving. Sackcloth head with stitched mouth and button eyes. Body of bound straw and broomhandle. One in three has a real human jawbone sewn into its mouth.",
      "Field-wards put up to guard hidden Mother-shrines in Greenfields hamlets. The bind itself is whispered by a wandering vessel of Noctheris who passes through, speaks the rite over the strawman, and moves on.",
      "Stands utterly still in a field at noon. Walks at dusk. Will not leave the boundary of its assigned field. Will not ignore intruders. Slow but tireless.",
      "Heavy two-handed swings with a broken scythe or hoe. Immune to fear, bleed, and most morale effects. Two HP bars — the straw body, and the jawbone core that has to be destroyed after.",
      "Fire annihilates the straw stage. Holy magic severs the Noctheris-bind.",
      "Field-clearing work during the Fernfield and Hartwick rebuilds."
    )),
    entry("stray", "Hartwick Stray Pack", "hound", "greenfields", "The Greenfields", "A lean road-dog from the farms around Hartwick. Fast, and mean when the pack is thin.", false, lorePage(
      "5-10 dogs of mixed Greenfields breeds, mangy, ribs showing, eyes still mostly themselves but going. The pack leader is larger, scarred, and has begun to show the violet eye-shine.",
      "Refugee dogs and farm dogs whose owners died or abandoned them in the spring chaos. They have been surviving on corpses. The pack leader has been at it longest, and is the furthest gone.",
      "Coordinated pack hunters. Surround. Cut off retreat. The leader directs from the rear. Will retreat as a unit if reduced below half, then return that night with the same tactics and more rage.",
      "Mundane — bite, knock-down, encircle. The pack leader has a low-grade fear aura.",
      "Kill the leader and the pack scatters permanently. The dogs can be calmed with cooked meat and Calypsa's care.",
      "Outside Hartwick walls and along the Crown Road."
    )),
    entry("sludge", "Sour-Well Sludge", "husk", "greenfields", "The Greenfields", "A well-growth left by a single Noctheris rite.", false, lorePage(
      "A waist-high mass of black-violet ooze pooled at the bottom of an abandoned well or cistern. Smells of rot and old iron. Bubbles softly. Has no face, but seems to consider a person looking down at it before it moves.",
      "A water source contaminated by a single Noctheris-rite performed at the well by one of her vessels during the Spring chaos. The sludge is what has grown there since.",
      "Stationary unless the well is approached. Will climb the well wall to attack. If destroyed, the well is reclaimable; if ignored, it spreads into the village's water supply and the whole hamlet gets sick.",
      "Acid-touch. Engulf. Splits into two smaller sludges at half HP.",
      "Fire. Faith magic burns it cleanly. Salt thrown into the well before combat halves its HP.",
      "Found during well-purification work in Fernfield and Hartwick."
    )),
    entry("pilgrim", "Pilgrim-Husk", "husk", "greenfields", "The Greenfields", "A pilgrim robe walking toward Hartwick. The body between the hood and the hands is hollowed out.", false, lorePage(
      "A figure in pilgrim robes walking the Crown Road alone, hood up, head down. Carries a walking staff and a small bundle. Looks, from a distance, exactly like a faithful traveling to Hartwick for shelter. Up close: the robe is empty below the chest. The head is real. The hands are real. The body between is hollowed out.",
      "Faithful pilgrims caught and killed by a Mother-cell, then handed to a wandering Noctheris-vessel who performs the partial-raising. The husk keeps the pilgrim's face and the pilgrim's path. It does not know it is dead. It continues toward Hartwick.",
      "Walks the road in one direction only. Will not engage unless spoken to or blocked. When engaged, fights with the staff and surprising strength. Will keep trying to continue toward Hartwick even mid-combat — must be killed, not driven off.",
      "Tendril strike. Pilgrim's-voice. Resistant to bleed and crit.",
      "Faith magic — Van can sever the Noctheris-thread and lay the pilgrim properly to rest.",
      "First undead variant the party encounters. Establishes how Noctheris-necromancy looks in practice."
    )),
    entry("kael", "Ser Kael Sunstrike", "kael", "greenfields", "The Greenfields", "Lord Commander of Crownhaven, returned in scorched royal steel. Violet light sits in the joints.", true, lorePage(
      "Tall, broad-shouldered, plate-armored in the old Crownhaven steel — but the steel is wrong now. The royal sun on his breastplate is scorched black around the rim. His sword-hand gauntlet is fused at the joints, as if it was put on once and never taken off. His face is the face the party knew from the throne-room frescoes in Hartwick chapel — calm, handsome, square-jawed — except his eyes are the deep violet of Noctheris's chosen, and they do not blink as often as a man's eyes should.",
      "Ser Kael was Lord Commander of the Crownhaven Royal Guard the night the city fell. He fought to the throne-room door, was the last of the king's bodyguard to fall, and died on the marble with the king's blood already cooling beside him. Noctheris caught him at the threshold of death, kept him from the Creator, and set him aside. Then she gave him to Ro'ak as a gift. Ro'ak named him Lieutenant of the First Sword and sent him west to bleed the road before the host reached it.",
      "He has been hunting the party since Hartwick. He does not ambush. He announces. He insults the party between exchanges and tries to draw Vallen into a one-on-one duel.",
      "Single longsword, Crownhaven-forged, re-tempered black at the edge. Tight, precise footwork. Two phases: pure swordcraft first, then violet light bleeds out of the joints and the black flame of Noctheris takes the blade.",
      "Phase one: patience and pattern-reading. Phase two: faith magic — Van's sever-the-thread works on him the way it works on the pilgrim husks.",
      "The party's first lieutenant kill. Set on a stretch of the Crown Road two days past Greenwatch, where four travelers' bodies are already arranged in formal kneel."
    )),
    entry("warden", "Fallen elf warden", "warden", "forest", "The Old Forest", "A turned ranger in a wet black-green cloak. The eyes are flat violet, and the bow is soot-dark silver.", false, lorePage(
      "Once a Greenwatch-equivalent ranger from a different posting, now turned. Cloak rotted to a wet black-green. Skin pale to the point of luminescent. Eyes a flat violet, no white left. Bow still strung with what was once silver, now tarnished to soot. Moves wrong — too smooth, no body sway, like something puppeting a body it understands but does not feel.",
      "Elves who answered Seraphiel's call when she defected, or were taken later. Her gift, channeled through Noctheris's vessels, hollows them of grief and fills them with directed hunger. They are not undead. They are alive, awake, and willing.",
      "Hostile on sight. Engages at extreme range, falls back through cover, never stands still. Hunts in pairs or trios with overlapping fire lanes.",
      "Pierce-shot. Whisper-arrow. Vine-call.",
      "Open ground. Faith-fire strips the violet sheen from their eyes. Vallen's command voice does not work on them.",
      "Core fallen-elf grunt of the Old Forest."
    )),
    entry("bladesinger", "Fallen elf bladesinger", "bladesinger", "forest", "The Old Forest", "A lithe duelist in bark-scale, twin darkened moon-silver blades, still singing.", false, lorePage(
      "Lithe duelist in layered bark-scale, twin curved blades of darkened moon-silver, hair bound back, mouth open in a continuous near-silent song that does not match any breathing pattern a living throat should produce.",
      "The Bladesinger order was once Elenathir's high martial discipline. Seraphiel was one. Those who followed her brought the form with them, and Noctheris's corruption has unbound it from the discipline that kept it controlled.",
      "Closes distance fast. Engages front-line characters in duels. Will isolate one party member and try to force a one-on-one.",
      "Bladesong. Twin-strike. Step-between.",
      "Sustained pressure. Faith-fire applied to their blades briefly cuts the corruption-link.",
      "Mini-elite of the deeper forest."
    )),
    entry("verdant", "Verdant husk", "husk", "forest", "The Old Forest", "A forest dead-thing wearing leaf and rot. It walks because the wood has not finished with it.", false, lorePage(
      "A human or elven body so overgrown with moss, root, and vine that the original shape is mostly suggestion. Pale flowers bloom from eye sockets. Walks in lurching steps. Sometimes there is a faint heartbeat-pulse of violet light deep in the chest cavity.",
      "Travelers, hunters, refugees, and the rare unlucky elf who died in the corrupted forest and were not properly tended. Seraphiel's gift, soaking into the soil, claimed them. They are closer to plant than person now.",
      "Slow on open ground, fast through brush. Drawn to noise and warmth. Travels in clusters. Will burrow into the leaf-litter and ambush from underfoot.",
      "Burst of violet spores on death. Root-lash. Grow-back if killed without burning.",
      "Fire. Cleansing rites. The violet heart-pulse is a vital point.",
      "The Old Forest's hollowed foot-soldier."
    )),
    entry("briar", "The Briarchild", "briar", "forest", "The Old Forest", "A waist-high figure of thorn, root, and pale leaf. Two violet motes serve for eyes.", true, lorePage(
      "A small, almost child-shaped figure made of woven thorn, root, and pale leaf. Two glowing violet motes for eyes. Stands no higher than waist height. Laughs sometimes, in a sound that is almost a real child's laugh and not quite.",
      "Seraphiel's grief-experiment. After her fall, in the Cradle, she has tried to make a child out of the wood. The Briarchild is what she gets. She loves it. It is also a hateful thing. Both are true.",
      "Appears unpredictably in the deep forest, never near the Cradle itself. Hostile but skittish. Not directed by Seraphiel; it acts on its own corrupted impulses.",
      "Tangle. Mocking-laugh. Brier-shroud.",
      "Fire. Patience. Killing it cleanly leaves a small pile of normal wildflower seeds.",
      "A morally hard kill in the Briar Hollow. Calypsa already knows what it is."
    )),
    entry("wolf", "Corrupted wolf", "hound", "forest", "The Old Forest", "A forest wolf taken by the same hunger that took the wood.", false, lorePage(
      "Old Forest grey wolves, now lean to the point of skeletal, coats matted with violet moss-rot, mouths foaming dark. Run in packs of five to eight.",
      "Native wolves caught in the spreading corruption. Driven mad and hungry. They no longer hunt to eat — they hunt because they cannot stop.",
      "Aggressive coordinated pack tactics. Will retreat under heavy fire and return at night.",
      "Flank-bite. Pack-howl. Rabid bite.",
      "Killing the lead wolf collapses the pack. Fire breaks pack discipline.",
      "Standard recurring wildlife threat of the Old Forest."
    )),
    entry("aetherion", "Aetherion the Green", "aetherion", "forest", "The Old Forest", "The raging wyrm of the Old Forest. Mossy green scales, gold eyes shot through with violet.", true, lorePage(
      "A sinuous, serpentine forest dragon — fifty paces nose-to-tail, no wings. Mossy green scales darkening to a violet-edged sheen along the spine and crest. Eyes that were once gold are now gold shot through with violet. Steam rises from his hide. He does not roar. He screams.",
      "A Creator-made native dragon of Halig. He slept in a deep glade at the wood's green heart. Seraphiel poured her gift into his glade slowly. He woke not turned, but broken — unable to separate his own pain from the world's pain.",
      "Hostile from the first instant the party enters his glade. No parley. He rages and will not disengage. The arena degrades as he tears it apart.",
      "Greenfire breath. Serpent-coil. Canopy-snap. Scream of the Sick Wood. Rage-spasm as he loses health.",
      "Van's faith-fire is the hard counter. Vallen's command voice does not affect him.",
      "Region 2 capstone fight in the dying glade beside the Cradle. Greenwatch will want the clean throat-scale."
    )),
    entry("seraphiel", "Seraphiel Moonwhisper", "seraphiel", "forest", "The Old Forest", "The Whispering Knife. She keeps the Cradle, and the fallen elves still answer her.", true, lorePage(
      "Fallen elf. Former Elenathir Council member. Silver-pale hair. A thin circlet. She waits at the Heart Tree, hands folded, as if she had heard the party coming and dressed for the occasion.",
      "Lieutenant II of Ro'ak's host. She corrupted the Cradle, the place that crowned her. The elves of Greenwatch know this and will not speak of it.",
      "Waits for the party at the Heart Tree. She speaks first. The fight does not begin until the party makes it begin. After her household falls, she steps forward.",
      "Phase one: her household of fallen elves. Phase two: twin corrupted blades, Whisper-Step, Long-and-Short, Cadence Break. Phase three: she steps backward into the Heart Tree and is crowned.",
      "Patience against her cadence. Faith magic in the later phases. The Heart Tree shares her last stand.",
      "The true end of Region 2, fought at the Cradle after Aetherion's fall."
    )),
    entry("thornsinger", "Fallen elf thornsinger", "thorn", "forest", "The Old Forest", "A grove-keeper who still gardens, now for a wood that kills.", false, lorePage(
      "Robed caster, barefoot, hair grown long enough to drag in the moss. Hands stained dark to the elbows. Sings in a low woven voice that makes the forest answer — vines twitch, roots shift, thorns lengthen.",
      "Elenathir's grove-keepers were druidic gardeners. The fallen ones still know the work. They just garden for Seraphiel now, and the wood she wants is a wood that kills.",
      "Back-line support. Stays behind fallen-elf melee. Reshapes terrain mid-combat.",
      "Thornwall. Root-grasp. Wake-the-wood.",
      "Fire of any kind disrupts her song. Van's faith-fire is devastating. She is physically fragile.",
      "First proper terrain-shaper of the Old Forest."
    )),
    entry("drowned", "Bog-drowned", "husk", "demesne", "The Demesne", "A peat-bog dead thing, dripping black water, walking because the moor lifted it.", false, lorePage(
      "Drowned victims of the peat bogs, pulled back partway by the moor's seeped corruption. They walk in a slow, soundless line, dripping black peat-water.",
      "These are not Mother-work. The Mothers wield no magic. These are the moor itself doing what corrupted ground will now do. Some of them are Crownhaven citizens.",
      "Lie submerged. Rise when the party crosses near. Will pursue across solid ground if attacked at range, but cannot leave the wet country for long.",
      "Slow, low damage, hard to kill. Grapple-pull tries to drag a party member into the bog.",
      "Must be burned or properly laid down, not merely struck.",
      "Deep peat bogs along the road's south side, and the broken streets of Crownhaven."
    )),
    entry("mawhound", "Carrion mawhound", "hound", "demesne", "The Demesne", "A moor-mastiff grown too large on Crownhaven dead.", false, lorePage(
      "Corrupted scavenger pack-beast. Twisted mastiff-shape. Bigger than they should be.",
      "Originally common moor-mastiffs kept by Crownhaven shepherds. The strays that survived their masters have fed on what the moor has become.",
      "Hunt in packs of 3-5. Hyena cackle. Run down stragglers. Will scatter when half the pack is killed.",
      "Fast, low health, bite-and-retreat. Try to isolate one party member and surround.",
      "Vulnerable to fire.",
      "Mass graves, recent battlefields, and Crownhaven's broken streets."
    )),
    entry("cultist", "Cultist scavenger", "outrider", "demesne", "The Demesne", "A road scavenger in cult cloth, picking the moor for what the dead still carry.", false, lorePage(
      "A scavenger walking Crownhaven's broken streets. The locked locations name cultist scavengers among the carrion-things that prowl the fallen capital. No fuller appearance is written.",
      "Cultists worship the Old Gods in secret. The Mothers serve Noctheris specifically. Crownhaven now holds survivors, the dying, scavengers, and a handful of Mothers who have crept in to harvest the unclaimed.",
      "They prowl the streets of fallen Crownhaven with the carrion-things.",
      "No separate combat kit is locked for this scavenger beyond the road fight itself.",
      "No separate weakness is locked beyond ordinary steel.",
      "Fallen Crownhaven. Carrion-things and cultist scavengers hold the broken streets."
    )),
    entry("reaver", "Reaver-knight", "reaver", "demesne", "The Demesne", "A Valerian knight raised in the ruin where he died. The armor still remembers the forms.", true, lorePage(
      "A Valerian knight killed during Crownhaven's fall, returned to walk the moor. Heavy plate, sword and shield. The sword draws faint violet sparks.",
      "Each was a real knight with a name. Six to ten of these exist across the moors.",
      "Stands silent in the ruin where he died. When the party enters, draws his sword without a word and attacks. Does not speak. Does not retreat. Cannot be parleyed.",
      "Full Valerian-knight technique — guard breaks, half-swording, deliberate footwork.",
      "He does not yield. Ser Eadric will know the knight from the sigil-ring.",
      "Ruined chapels, way-stations, and broken watchtowers along the Crown Road. This march meets one at Ser Eadric's chapel."
    )),
    entry("stalker", "Mist-stalker", "stalker", "demesne", "The Demesne", "A lean mist-cat, native to the fog, hunting the low country without a sound.", false, lorePage(
      "Corrupted feline-shape, lean, near-invisible in fog.",
      "Mist-stalkers existed on the moors before Valerian came. The old Demesne tribes called them huelyn — the quiet-walkers. They are native to the mist itself.",
      "Stalks through the mist soundlessly. Strikes from flank or behind. Has learned to ambush travelers on the Crown Road.",
      "Stealth opener, then bleeding harassment. Hard to see in mist.",
      "Light, fire, or a held torch. A Greenwatch grove-token glows faintly when one is near.",
      "The mist-pooled low country, ditches, gullies, and the bottoms of the standing-stone rings."
    )),
    entry("hookback", "Hookback roamer", "brute", "demesne", "The Demesne", "A heavy moor brute, hunched and hard to put down.", false, lorePage(
      "Once highland elk — large, antlered, peaceable. Now they have grown a second hooked rack of antlers from the spine, and their eyes are clouded.",
      "The herds are the moor's wildlife corrupted by ambient mist over years. The corruption is generational now.",
      "They charge anything that moves, in formation. They do not feed; they have stopped needing to. Roam in herds of 2-4.",
      "Charge-and-trample. Heavy first hit. Hard to flank.",
      "The heart-rack between the two antler sets.",
      "Open heath, well away from the road."
    )),
    entry("wraith", "Crown Road wraith", "husk", "demesne", "The Demesne", "A road-dead thing still walking the Crown Road after the body should have stopped.", false, lorePage(
      "The dead of the refugee columns the party has been walking past. They walk west along the Crown Road in slow, silent processions.",
      "Noctheris is doing it, idly, across the whole region. She does not even direct each procession. The corruption is thick enough now that it happens on its own.",
      "They are going where the living went. They do not leave the road. If the party attacks one, the whole column turns at once.",
      "Slow, low individual damage. The danger is the number.",
      "A torch held in front of them is a thing they cannot pass. Letting them walk past is the quieter answer.",
      "The Crown Road itself, primarily at night. One of them carried a sealed letter for Runlan Skye, by name."
    )),
    entry("vorthak", "Vorthak the Crimson Destroyer", "vorthak", "demesne", "The Demesne", "The Noctheris-made dragon of the Demesne. Crimson scale, and a grounded fight that is worse.", true, lorePage(
      "A dragon created by Noctheris, not native. Crimson scale. He speaks during the fight, in a low, intelligent voice.",
      "Made by Noctheris in the deep beneath Dreadvik over two centuries of dark labor, born hers, loyal to her with full understanding. Aetherion was Creator-made. Vorthak is the opposite story.",
      "Hunts the party across the moors. At the capstone he comes down for the kill and does not retreat.",
      "Aerial phase, then a grounded fight, then an enraged last quarter when Noctheris reaches through him.",
      "Ground him. The grounded fight is worse. Faith and preparation matter more than burst.",
      "Open moor, mist thinning, end of day. Ser Eadric will take the crimson scale."
    )),
    entry("thrall", "Frostbitten thrall", "thrall", "spires", "The Black Spires", "A Dreadvik villager who died in the snow and stood up again, pale-blue and frost-cracked.", false, lorePage(
      "Once Dreadvik fjord-folk: thick wool, bone-pinned cloaks, fish-scale boots. Now pale-blue skin, frost-cracked lips, frozen flesh that did not finish thawing in death. Eyes wide and empty.",
      "When Ro'ak emerged in 499 AC, many Dreadvik people died on the shore of the Mother's Fjord. The corruption beneath the cliff has reached them since, and they have stood up again.",
      "Wander the shoreline in small clumps. Cling to the places they died. Slow, but in tight enough numbers to surround. Do not flee.",
      "Frozen-stiff melee. Brittle. Cold-blood.",
      "Fire and concussive force.",
      "First Region 4 enemy type. These were people, last winter."
    )),
    entry("patrol", "Black patrol", "brute", "spires", "The Black Spires", "A living mercenary in black-iron half-plate. Tired human eyes. Loyal because Ro'ak feeds him.", false, lorePage(
      "Armed humans in matched black-iron half-plate, hooded cloaks dyed the same deep black, longswords or crossbows. Faces visible under the hoods — gaunt, hollow-eyed, alive.",
      "The only purely human, uncorrupted enemy in Region 4. Ro'ak keeps a small standing patrol of living humans on the Cliff Stair. They know what he is. They follow anyway.",
      "Tactical, disciplined, alive. Two swords forward, two crossbows behind. They use cover. They can be reasoned with. A patrol that has lost two of four will break and run.",
      "Sword-and-crossbow discipline. Cover-use. Call for reinforcements. Morale.",
      "They are men. Steel kills them. And they bleed.",
      "The Cliff Stair and the lower approaches. The morally hardest fight in Region 4 before Durgan."
    )),
    entry("bellows", "Bellows-hound", "hound", "spires", "The Black Spires", "A dog-sized forge construct. Iron, leather, and a bellows where a hound's chest would be.", false, lorePage(
      "Dog-sized constructs of riveted iron and black leather, four-legged, no head — just a forge-bellows where the chest and head would be, opening and closing as it breathes. Eyes set in the bellows-frame, green-violet.",
      "Durgan's lighter pack-work. The hounds were experiments — small constructs that could move fast and breathe fire in coordinated bursts.",
      "Pack hunters. Circle the party, attempting to flank. One bellows-inhales; the other two close to bite.",
      "Bellows-breath. Iron-bite. Pack-coordinate.",
      "The bellows-chest is both the weapon and the weak point.",
      "The most common Cinderforge enemy by count."
    )),
    entry("golem", "Cinder-golem", "golem", "spires", "The Black Spires", "Stone slabs bound with black iron. A green-violet forge-fire sits in the chest slot.", false, lorePage(
      "A man-and-a-half tall. Stone slabs bound with black iron straps. A core of green-violet forge-fire glowing through a chest-slot. Anvil-fist hands the size of a barrel. No face.",
      "Durgan Cinderforge's work. The green-violet fire that animates them is Noctheris's, channeled through Ro'ak's nearness. Durgan smiths the body; Ro'ak lights the heart.",
      "Stand sentry at the Gate. Move slowly until engaged. They do not pursue beyond the Gate yard.",
      "Anvil-fist. Forge-flare. Brittle-death if killed without targeting the core.",
      "The core itself. Targeted strikes at the chest-slot kill the construct cleanly.",
      "First proper construct fight of Region 4."
    )),
    entry("sentinel", "Anvil sentinel", "golem", "spires", "The Black Spires", "A heavier gate-guard of the same forge-work, slower and harder to break.", false, lorePage(
      "A working anvil, sized for a dwarf-smith, with a hammer resting on it. Until the party approaches, then the anvil stands up. Four iron legs unfold. A face-plate slides open, revealing a single green-violet eye.",
      "Durgan's masterwork. A sentry that camouflages as part of the forge furniture. Only three exist in all of Region 4.",
      "Dormant unless approached. Once activated, does not leave its post-radius. Outside it, harmless.",
      "Sentinel-hammer. Anvil-slam. Iron-stance. Eye-track.",
      "The eye. Or refuse the fight and step out of the radius. The Gate Sentinel must be killed.",
      "Cinderforge Gate yard, Cliff Stair landing, and the Lower Halls."
    )),
    entry("ironboar", "Iron-boar", "brute", "spires", "The Black Spires", "A siege-engine in the shape of a boar, iron plate over a stone-and-bone frame.", false, lorePage(
      "A siege-engine in the shape of a boar — iron plates riveted over a stone-and-bone frame, tusks the length of swords. Roughly the size of a small wagon. Green-violet fire visible in the seams along the spine.",
      "Durgan's heavier work. He built them to break gates and ranks in the field. Now they guard the Gate yard.",
      "Charge in a straight line. They cannot turn while charging. Between charges they are vulnerable but slow.",
      "Iron charge. Tusk-hook. Plate-hide.",
      "Knee-joints. Stagger a knee mid-charge and the boar collapses on its own momentum.",
      "The Gate fight is partly a lane-management puzzle."
    )),
    entry("durgan", "Durgan Cinderforge", "durgan", "spires", "The Black Spires", "Ro'ak's smith. Twin hammers, a warm forge, and the last lieutenant before the cliff.", true, lorePage(
      "A broad dwarf, five feet and a hand, shoulders wider than a man's. Beard plaited into the leather of his apron with iron rings. Two great working hammers. Eyes green-violet, but warm. He smiles at the party when they enter.",
      "Dreadvik dwarf. Master smith. Lost the rest of his clan in the Hollowing. Taken in by Ro'ak and brought into Noctheris's service as Lieutenant IV — the architect and weapon-smith of the Black Spires. He calls her Mother.",
      "He greets the party. He compliments their work on the constructs. Combat begins when the party initiates. At low health he breaks for the inner forge.",
      "Twin-hammer strike. Forge-throw. In the forge phase: white-heat hammer, rack-swap, forge-heat aura, Mother's Voice.",
      "Honor. He fights one-on-many and will not call Ro'ak for help. The wounded shoulder. Breaking the Mother's Voice glyph.",
      "Cinderforge Gate, then the inner forge. The last lieutenant before the cliff."
    )),
    entry("blackwarden", "Black-steel warden", "warden", "spires", "The Black Spires", "An empty suit of black-steel plate, too tall for a man. Darkness threaded with green-violet stands inside.", false, lorePage(
      "A suit of full black-steel plate, helm closed, standing in a wall-niche of the Lower Halls. Eight feet tall — too tall for a man, too thick in the shoulders for a dwarf. No visible body within. Just darkness, threaded with green-violet.",
      "Lieutenant-prototype armor. Durgan made four. Ro'ak fielded none of them. Noctheris reached into them anyway. They woke, slowly, on their own.",
      "One Warden per niche. Activates when the party crosses its threshold. Each fights in one of four doctrines.",
      "Empty-armor. Doctrine-memory. Doctrine-set bonus.",
      "The seams: gorget, underarm, back of the knee.",
      "The Lower Halls. Four Wardens, one per doctrine."
    )),
    entry("witch", "Spire-witch", "thorn", "spires", "The Black Spires", "A late-life bargainer in black robes, pale hair, and two small violet stars for eyes.", false, lorePage(
      "A tall woman, gaunt, robed in deep black with violet beadwork running the seams. Long pale hair, unbound. Two violet stars in her eyes. Carries a curved obsidian wand and a small black bowl on a chain at her hip.",
      "Adult-bargained vessels. Each Spire-Witch was once a free mortal woman who, late in life, offered Noctheris a bargain: more magic in exchange for some closing portion of her remaining years. They are not children of Noctheris. They are not the Mothers.",
      "Patient, articulate, willing to talk. Each Witch will speak with the party before fighting, if approached calmly. If the party insists on safe passage, she fights.",
      "Hollow-bind, violet flame, or echo-step, depending on the Witch. Bargained-lifespan.",
      "Each Witch is older than she looks. The bargain ate decades. Van can sever a Spire-Witch tether.",
      "Three Spire-Witches in the Lower Halls, each in her own chamber."
    )),
    entry("roak", "Ro'ak", "roak", "spires", "The Black Spires", "The orc king on the black-iron throne. Axe in one hand, Noctheris's staff in the other.", true, lorePage(
      "Over eight feet tall. Skin the brownish-green of his father's orc-cast under his mother's human warmth. Two great tusks. Long black hair. Bloodshot eyes. Spiked black-iron plate, a long dark robe, a two-handed orc-forged axe, and Noctheris's staff.",
      "Half-orc. Son of Elena and Ra'gor. Taken into Noctheris's lair beneath Dreadvik at eight and raised by her in the dark for 242 years. He cannot be saved. What walks Mother's Hearth is what Noctheris built in place of the boy.",
      "He rises from his throne when the party crosses the dais-threshold. He talks during combat. Phase one is axe-and-staff. At half health the staff lifts from his grip. Phase two is Noctheris in him.",
      "Two-hand axe-sweep. Staff-bolt. Centuries' read. Quiet truth. In phase two the staff fights overhead.",
      "Phase one: the axe-shoulder, and the staff is hers, not his. Phase two: Noctheris does not fight like a swordsman. The staff overhead is the real threat.",
      "Mother's Hearth. The fight is not the climax. When he falls, the floor opens onto the Pit."
    )),
    entry("noctheris", "Noctheris", "noctheris", "pit", "The Pit of Noctheris", "The Wanting Mother, chained in the Pit. Violet is hers, and hers alone.", true, lorePage(
      "The four heroes descend the broken shaft. Beneath them, faint violet light reveals a circular chamber of black stone. Binding-runes cover the curved walls from floor to ceiling. At its center waits Noctheris, both wrists chained to the floor. Ro'ak lies beside her.",
      "The chains at her wrists are her own work. So are the runes surrounding them. Long before any of these mortals were born, she made this room to hide from what she had become.",
      "When the party reaches the stone, she looks at them. Her voice is low. She does not shout. She does not ask why. Now she breaks the bindings she placed upon herself. The iron chains fall from her wrists. She leaves Ro'ak where he lies and turns her full attention to the four who killed him.",
      "The remainder of her bestiary entry is still pending in the lore bible. The locked opening is the confrontation itself.",
      "No separate weakness list is locked beyond the opening confrontation.",
      "The Pit of Noctheris. The fight begins when she breaks her own chains."
    ))
  ];

  Roak.bestiaryById = function (id) {
    var i;
    for (i = 0; i < Roak.bestiary.length; i++) if (Roak.bestiary[i].id === id) return Roak.bestiary[i];
    return Roak.bestiary[0];
  };

  Roak.bestiaryFights = function (entry) {
    var fights = [];
    var i, n, e, units;
    if (!entry) return fights;
    for (i = 0; i < Roak.nodes.length; i++) {
      n = Roak.nodes[i];
      units = [];
      for (e = 0; e < (n.enemies || []).length; e++) {
        if (Roak.bestiaryIdForEnemy(n.enemies[e]) === entry.id) units.push(n.enemies[e]);
      }
      if (units.length) fights.push({ node: n, units: units });
    }
    return fights;
  };

  Roak.bestiaryIdForEnemy = function (enemy) {
    var i, entry, name, kind;
    if (!enemy) return null;
    name = enemy.name || "";
    kind = enemy.kind || "";
    if (name === "Crown Road brigand" || name === "Cultist scavenger") return name === "Cultist scavenger" ? "cultist" : "brigand";
    if (name === "Hartwick stray") return "stray";
    if (name === "Fallen reeve" || name === "Company spearman") return "reeve";
    if (name === "Pilgrim-husk") return "pilgrim";
    if (name === "Ser Kael Sunstrike") return "kael";
    if (name === "Hollow Farmer") return "hollow";
    if (name === "Plague Crow") return "crow";
    if (name === "Bog-Boar") return "boar";
    if (name === "Wraith of the Hearth") return "hearthwraith";
    if (name === "Whisper-Touched") return "whisper";
    if (name === "Cottage Spider") return "spider";
    if (name === "Strawman") return "strawman";
    if (name === "Sour-Well Sludge") return "sludge";
    for (i = 0; i < Roak.bestiary.length; i++) {
      entry = Roak.bestiary[i];
      if (entry.name === name) return entry.id;
    }
    for (i = 0; i < Roak.bestiary.length; i++) {
      entry = Roak.bestiary[i];
      if (entry.kind === kind && entry.region === "greenfields") return entry.id;
    }
    return null;
  };

  Roak.markMet = function (state, id) {
    if (!state.met) state.met = {};
    if (id) state.met[id] = true;
  };

  Roak.BESTIARY_REVEAL_ALL = true;

  Roak.metBestiary = function (state, id) {
    return !!id;
  };

  Roak.markMetEnemies = function (state, enemies) {
    var i, id;
    if (!enemies) return;
    for (i = 0; i < enemies.length; i++) {
      id = Roak.bestiaryIdForEnemy(enemies[i]);
      Roak.markMet(state, id);
    }
  };

  Roak.syncMet = function (state) {
    var i, node;
    if (!state.met) state.met = {};
    for (i = 0; i < (state.cleared || []).length; i++) {
      node = Roak.nodeById(state.cleared[i]);
      if (node) Roak.markMetEnemies(state, node.enemies);
    }
    if (state.battle && state.battle.enemies) Roak.markMetEnemies(state, state.battle.enemies);
    return state.met;
  };

  Roak.cutoutSrc = function (kind, name) {
    var v = "v=25";
    if (name === "Bellows-hound") return "art/cutouts/bellows.jpg?" + v;
    if (name === "Iron-boar") return "art/cutouts/ironboar.jpg?" + v;
    if (name === "Black patrol") return "art/cutouts/patrol.jpg?" + v;
    if (name === "Black-steel warden") return "art/cutouts/blackwarden.jpg?" + v;
    if (name === "Spire-witch") return "art/cutouts/spirewitch.jpg?" + v;
    if (name === "Anvil sentinel") return "art/cutouts/golem.jpg?" + v;
    if (kind === "runlan") return "art/cutouts/runlan.jpg?" + v;
    if (kind === "calypsa") return "art/cutouts/calypsa.jpg?" + v;
    if (kind === "vallen") return "art/cutouts/vallen.jpg?" + v;
    if (kind === "van") return "art/cutouts/van.jpg?" + v;
    if (kind === "kael") return "art/cutouts/kael.jpg?" + v;
    if (kind === "outrider" || kind === "whisper") return "art/cutouts/outrider.jpg?" + v;
    if (kind === "hound" || kind === "crow" || kind === "spider") return "art/cutouts/hound.jpg?" + v;
    if (kind === "brute" || kind === "boar") return "art/cutouts/brute.jpg?" + v;
    if (kind === "reeve") return "art/cutouts/reeve.jpg?" + v;
    if (kind === "bearer") return "art/cutouts/bearer.jpg?" + v;
    if (kind === "husk" || kind === "hollow" || kind === "strawman" || kind === "sludge" || kind === "hearthwraith") return "art/cutouts/husk.jpg?" + v;
    if (kind === "thrall") return "art/cutouts/thrall.jpg?" + v;
    if (kind === "briar") return "art/cutouts/briar.jpg?" + v;
    if (kind === "warden") return "art/cutouts/warden.jpg?" + v;
    if (kind === "bladesinger") return "art/cutouts/bladesinger.jpg?" + v;
    if (kind === "thorn") return "art/cutouts/thorn.jpg?" + v;
    if (kind === "reaver") return "art/cutouts/reaver.jpg?" + v;
    if (kind === "golem") return "art/cutouts/golem.jpg?" + v;
    if (kind === "stalker") return "art/cutouts/stalker.jpg?" + v;
    if (kind === "seraphiel") return "art/cutouts/seraphiel.jpg?" + v;
    if (kind === "aetherion") return "art/cutouts/aetherion.jpg?" + v;
    if (kind === "vorthak") return "art/cutouts/vorthak.jpg?" + v;
    if (kind === "durgan") return "art/cutouts/durgan.jpg?" + v;
    if (kind === "roak") return "art/cutouts/roak.jpg?" + v;
    if (kind === "noctheris") return "art/cutouts/noctheris.jpg?" + v;
    return "art/cutouts/follower.jpg?" + v;
  };
})();
