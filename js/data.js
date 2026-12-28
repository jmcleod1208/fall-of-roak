var Roak = {
  W: 960,
  H: 540,
  CARAVAN_MS: 60000,
  BUILD_MS: 7000,
  RECOVER_FAST: 16000,
  RECOVER_SLOW: 28000,
  STORE_CAP: 48,
  CALYPSA_S: 75,
  SAVE: "roak-campaign-1"
};

Roak.colors = {
  ash: "#8A8578",
  char: "#2E2A26",
  soot: "#4A3F33",
  wheat: "#C9A84C",
  ochre: "#A67B3C",
  slate: "#5E7376",
  bone: "#D8CFBA",
  rust: "#7E3B2C",
  flame: "#F2B435",
  timber: "#CDB892",
  timberDark: "#8D7048",
  moss: "#5A6844",
  mossDeep: "#3C4632",
  skin: "#C4A07A",
  skinDeep: "#A07858",
  hair: "#3A2C24",
  green: "#3E5340",
  greenLit: "#5E7350",
  mail: "#8E9492",
  steel: "#C5C8C4",
  water: "#8AA0A2",
  violet: "#6E5A8A",
  ink: "#1A1714"
};

Roak.buildings = [
  {
    id: "hearth",
    name: "Hearth hall",
    cost: { timber: 4, wheat: 1 },
    blurb: "Fresh pale timber on a blackened frame, and one warm window. The four will not leave the ash while the people who stayed still sleep in the open.",
    bonus: "+12 health in battle. Timber while it stands. Followers may be asked to join."
  },
  {
    id: "herb",
    name: "Herb shed",
    cost: { timber: 3, wheat: 2 },
    blurb: "A low shed for leaves and clean cloth. The Homefront keeps bandages here. Calypsa still makes the smaller salves herself.",
    bonus: "Large healing items: bandages. Calypsa's mending is a little surer."
  },
  {
    id: "smith",
    name: "Smithy",
    cost: { timber: 3, iron: 2 },
    blurb: "Forge-glow in the ash. Van's old trade, kept by whoever can still hold a hammer. Gear can be made here. It cannot be improved after it is made.",
    bonus: "+4 attack in battle. Slow iron. Craft basic gear. Salvage ruined follower gear."
  },
  {
    id: "granary",
    name: "Granary",
    cost: { timber: 3, wheat: 3 },
    blurb: "Sacks off the damp ground. The eastern fields are still ripening. If the rebuild holds, Fernfield may yet have a harvest.",
    bonus: "Slow wheat. Recruitment costs one less wheat."
  }
];

Roak.sites = [
  {
    id: "fernfield",
    name: "Fernfield",
    scene: "fernfieldIso",
    work: "First rebuild project. The Skye family's home village.",
    how: "Fernfield is open from the start. Raise the four foundations.",
    buildings: ["hearth", "herb", "smith", "granary"]
  },
  {
    id: "hartwick",
    name: "Hartwick",
    scene: "hartwickIso",
    work: "The town was not burned. The work is expansion and reinforcement as it fills with refugees.",
    how: "Hartwick opens early, once the hearth hall stands.",
    buildings: ["chapel", "market", "hiring", "stores"]
  },
  {
    id: "crownhaven",
    name: "Crownhaven",
    scene: "crownhavenIso",
    work: "The largest rebuild of the campaign. The fallen capital is still burning.",
    how: "Crownhaven opens when the company arrives at the fallen capital.",
    buildings: ["cathedral", "hall", "havenstores", "streets"]
  }
];

Roak.siteBuildings = [
  {
    id: "chapel",
    name: "Old Chapel",
    site: "hartwick",
    cost: { timber: 4, wheat: 2 },
    blurb: "The nave is overcrowded with refugees. Reinforcement gives the grieving a roof and the wounded a dry floor.",
    bonus: "Slow bandages. The Homefront's large healing is a little surer."
  },
  {
    id: "market",
    name: "Market Square",
    site: "hartwick",
    cost: { timber: 4, wheat: 2 },
    blurb: "Hartwick's market square is twice the size of Fernfield's. Trade keeps moving while the town holds refugees.",
    bonus: "Slow wheat and timber."
  },
  {
    id: "hiring",
    name: "Hiring yard",
    site: "hartwick",
    cost: { timber: 3, iron: 2 },
    blurb: "Hires and resupply for the road east pass through Hartwick.",
    bonus: "Recruitment costs one less timber."
  },
  {
    id: "stores",
    name: "Merchant warehouses",
    site: "hartwick",
    cost: { timber: 3, wheat: 2, iron: 1 },
    blurb: "Merchant warehouses on the Crystal Waters keep bandages and stores off the damp ground.",
    bonus: "Slow bandages. Caravan stores sit safer."
  },
  {
    id: "cathedral",
    name: "Cathedral of the Sun",
    site: "crownhaven",
    cost: { timber: 6, iron: 3 },
    blurb: "The cathedral is still burning. Repair gives the capital a standing house of the Creator again.",
    bonus: "+8 health in battle."
  },
  {
    id: "hall",
    name: "Royal hall",
    site: "crownhaven",
    cost: { timber: 6, iron: 4 },
    blurb: "The royal hall was sacked. Raising it again is the long work of the back half of the campaign.",
    bonus: "+3 attack in battle."
  },
  {
    id: "havenstores",
    name: "Crown Granaries",
    site: "crownhaven",
    cost: { timber: 5, iron: 3 },
    blurb: "The Crown Granaries are still burning. Once they are held, iron and timber can be kept for the long rebuild.",
    bonus: "Slow iron."
  },
  {
    id: "streets",
    name: "Broken streets",
    site: "crownhaven",
    cost: { timber: 5, wheat: 2 },
    blurb: "The streets are broken and the outer walls are breached. The capital has to be livable before it can be a kingdom again.",
    bonus: "Slow timber."
  }
];

Roak.heroes = [
  {
    id: "runlan",
    name: "Runlan Skye",
    role: "Damage",
    kit: "Longbow and hunting dagger. The tactician. Every third shot is aimed.",
    hp: 112,
    atk: 25,
    def: 6,
    spd: 13,
    str: 14,
    agi: 18,
    sta: 13,
    int: 10,
    spi: 11,
    healPower: 0
  },
  {
    id: "calypsa",
    name: "Calypsa Skye",
    role: "Healer",
    kit: "Sword, round shield, and herb-craft. Mends whoever is worst hurt. If everyone is whole, she strikes to keep them safe.",
    hp: 124,
    atk: 12,
    def: 13,
    spd: 10,
    str: 11,
    agi: 12,
    sta: 16,
    int: 17,
    spi: 18,
    heal: 28,
    healPower: 12
  },
  {
    id: "vallen",
    name: "Vallen Skye",
    role: "Damage",
    kit: "Short sword, dagger, and short bow. Fast. Strikes where the line is thin.",
    hp: 118,
    atk: 22,
    def: 8,
    spd: 16,
    str: 13,
    agi: 20,
    sta: 12,
    int: 9,
    spi: 10,
    healPower: 0
  },
  {
    id: "van",
    name: "Vander de la Cruz",
    role: "Tank",
    kit: "Mace and the Creator's shield. Holds the front. Holy fire when the prayer is ready. He can ease pain. He does not replace Calypsa.",
    hp: 186,
    atk: 16,
    def: 18,
    spd: 8,
    str: 20,
    agi: 8,
    sta: 22,
    int: 11,
    spi: 15,
    smite: 36,
    mend: 8,
    healPower: 4
  }
];

Roak.followerPool = [
  {
    pool: "spear",
    name: "Spear",
    role: "Tank",
    kit: "A Fernfield spear. Stands forward and takes blows that get past Van.",
    hp: 122,
    atk: 13,
    def: 12,
    spd: 7,
    str: 16,
    agi: 8,
    sta: 16,
    int: 6,
    spi: 8,
    healPower: 0
  },
  {
    pool: "bow",
    name: "Bow",
    role: "Damage",
    kit: "A hunting bow. Every third shot is aimed.",
    hp: 76,
    atk: 18,
    def: 3,
    spd: 12,
    str: 10,
    agi: 16,
    sta: 9,
    int: 7,
    spi: 8,
    aimed: true,
    healPower: 0
  },
  {
    pool: "herb",
    name: "Herb hand",
    role: "Healer",
    kit: "Mends the worst hurt, less surely than Calypsa.",
    hp: 72,
    atk: 7,
    def: 4,
    spd: 9,
    str: 7,
    agi: 9,
    sta: 10,
    int: 14,
    spi: 15,
    heal: 16,
    healPower: 6
  },
  {
    pool: "ward",
    name: "Ward",
    role: "Support",
    kit: "A short blessing, and a steady strike with it.",
    hp: 88,
    atk: 11,
    def: 6,
    spd: 8,
    str: 12,
    agi: 8,
    sta: 12,
    int: 11,
    spi: 14,
    smite: 18,
    mend: 6,
    healPower: 3
  }
];

Roak.recruitCost = { timber: 1, wheat: 2 };

Roak.gear = [
  { id: "blade", name: "Dented Valerian blade", slot: "weapon", tier: "early", atk: 3, def: 0, skill: "edge", craft: { iron: 2 } },
  { id: "mail", name: "Leather armor", slot: "armor", tier: "early", atk: 0, def: 3, craft: { timber: 2, iron: 1 } },
  { id: "bow", name: "Hunter's bow", slot: "weapon", tier: "early", atk: 4, def: 0, skill: "aim", craft: { timber: 2 } },
  { id: "shield", name: "Company shield", slot: "armor", tier: "early", atk: 0, def: 4 },
  { id: "staff", name: "Pilgrim's staff", slot: "weapon", tier: "early", atk: 2, def: 1, skill: "mend" },
  { id: "sun", name: "Sunstrike Longsword", slot: "weapon", tier: "early", atk: 6, def: 1, skill: "faith" }
];

Roak.relics = [
  { id: "sigil", name: "Lord Commander's Sigil", note: "The Crownhaven royal sun, scorched. A turn-in token for later roads." },
  { id: "oath", name: "Folded oath-scroll", note: "Kael's original commission. Vallen keeps it." },
  { id: "ember", name: "Black-flame ember", note: "A minor reagent from the lieutenant's fall. Kept, not worn." },
  { id: "reevestaff", name: "Reeve's oath-staff", note: "The staff he still carried after he cut the crown from his tabard. Kept, not worn." },
  { id: "soulglass", name: "Soul-glass shard", note: "A fragment of the pilgrim's soul, kept for later chapel work." }
];

Roak.nodes = [
  {
    id: "ash",
    name: "Ash Lane",
    region: "greenfields",
    x: 168,
    y: 372,
    story: "Crown Road brigands are picking through what the fire did not take. They were honest men in the spring. They are hungry now, and they have already decided the dead have no further use for timber.",
    win: "Ash Lane is quiet. The hedges are next, and they are already torn.",
    loot: { timber: 3, wheat: 2, iron: 1, bandages: 0 },
    gear: ["blade", "leathercap"],
    enemies: [
      { kind: "outrider", name: "Crown Road brigand", col: 0, row: 1, hp: 196, atk: 22, def: 5, spd: 9, captain: true },
      { kind: "outrider", name: "Crown Road brigand", col: 0, row: 2, hp: 196, atk: 22, def: 5, spd: 10 },
      { kind: "hound", name: "Hartwick stray", col: 1, row: 1, hp: 124, atk: 18, def: 3, spd: 14, leader: true }
    ]
  },
  {
    id: "hedge",
    name: "Hedge Break",
    region: "greenfields",
    x: 318,
    y: 372,
    story: "A fallen reeve's company holds the torn hedge. He still calls his men the company. He still talks as if the law were his.",
    win: "The hedge stands open. The fields beyond it are already walking the wrong way.",
    loot: { timber: 4, wheat: 3, iron: 1, bandages: 1 },
    gear: ["shield", "oakbuckler"],
    relics: ["reevestaff"],
    enemies: [
      { kind: "reeve", name: "Fallen reeve", col: 0, row: 1, hp: 340, atk: 30, def: 12, spd: 6 },
      { kind: "outrider", name: "Company spearman", col: 1, row: 0, hp: 210, atk: 24, def: 6, spd: 10 },
      { kind: "hound", name: "Hartwick stray", col: 0, row: 2, hp: 168, atk: 22, def: 2, spd: 14, leader: true },
      { kind: "hound", name: "Hartwick stray", col: 1, row: 3, hp: 168, atk: 22, def: 3, spd: 13 }
    ]
  },
  {
    id: "fields",
    name: "Wrong Furrows",
    region: "greenfields",
    x: 398,
    y: 372,
    story: "The fields past the hedge are still planted, and the rows are wrong. A Hollow Farmer walks a furrow at dusk with a sickle in hand. A scarecrow that should not be moving stands at the field's edge.",
    win: "The wrong furrows are quiet. Farther on, Hartwick's wells and cottages still need clearing.",
    loot: { timber: 4, wheat: 5, iron: 1, bandages: 1 },
    gear: ["roadboots", "trousers"],
    enemies: [
      { kind: "hollow", name: "Hollow Farmer", col: 0, row: 1, hp: 248, atk: 28, def: 6, spd: 6 },
      { kind: "hollow", name: "Hollow Farmer", col: 1, row: 2, hp: 236, atk: 27, def: 5, spd: 6 },
      { kind: "strawman", name: "Strawman", col: 0, row: 3, hp: 290, atk: 32, def: 8, spd: 5 }
    ]
  },
  {
    id: "hartwick",
    name: "Hartwick wells",
    region: "greenfields",
    x: 478,
    y: 372,
    story: "Hartwick has not been attacked. The smoke is on the western horizon, not in the streets. The wells, the abandoned cottages, and the warehouse lanes are another matter. A Whisper-Touched walks those lanes as if they belonged there.",
    win: "Hartwick's wells and cottages are held. The Crown Road still runs east toward Greenwatch.",
    loot: { timber: 5, wheat: 3, iron: 2, bandages: 2 },
    gear: ["homespun", "gloves"],
    enemies: [
      { kind: "whisper", name: "Whisper-Touched", col: 1, row: 0, hp: 148, atk: 16, def: 3, spd: 11 },
      { kind: "spider", name: "Cottage Spider", col: 0, row: 1, hp: 210, atk: 22, def: 5, spd: 13 },
      { kind: "spider", name: "Cottage Spider", col: 1, row: 3, hp: 96, atk: 14, def: 2, spd: 15 },
      { kind: "sludge", name: "Sour-Well Sludge", col: 0, row: 2, hp: 310, atk: 24, def: 10, spd: 5 },
      { kind: "hearthwraith", name: "Wraith of the Hearth", col: 1, row: 1, hp: 250, atk: 26, def: 4, spd: 8 }
    ]
  },
  {
    id: "approach",
    name: "Crown Road",
    region: "greenfields",
    x: 558,
    y: 372,
    story: "A pilgrim walks the Crown Road toward Hartwick with his hood up. From a distance he looks faithful. Up close, the robe is empty below the chest. Plague crows circle the burned verge.",
    win: "The Crown Road is held. Greenwatch is still ahead, and the dead have started walking it.",
    loot: { timber: 5, wheat: 4, iron: 2, bandages: 1 },
    gear: ["staff", "stonecord"],
    relics: ["soulglass"],
    enemies: [
      { kind: "husk", name: "Pilgrim-husk", col: 0, row: 1, hp: 300, atk: 28, def: 8, spd: 11 },
      { kind: "crow", name: "Plague Crow", col: 1, row: 0, hp: 108, atk: 18, def: 2, spd: 16 },
      { kind: "crow", name: "Plague Crow", col: 1, row: 2, hp: 108, atk: 18, def: 2, spd: 15 },
      { kind: "crow", name: "Plague Crow", col: 0, row: 3, hp: 104, atk: 17, def: 2, spd: 16 }
    ]
  },
  {
    id: "watch",
    name: "Road to Greenwatch",
    region: "greenfields",
    x: 648,
    y: 372,
    story: "The hedges give way to older trees. Greenwatch is the elves' courtesy at the forest's edge, and the road before it is held by what the fallen kingdom left behind. A bog-boar the size of an ox stands in the clay.",
    win: "The road to Greenwatch is open. Captain Aerinith will receive the company. Past the outpost, someone is waiting.",
    loot: { timber: 4, wheat: 3, iron: 2, bandages: 2 },
    gear: ["mail", "bracers"],
    enemies: [
      { kind: "boar", name: "Bog-Boar", col: 0, row: 1, hp: 430, atk: 34, def: 14, spd: 8 },
      { kind: "outrider", name: "Crown Road brigand", col: 1, row: 0, hp: 210, atk: 24, def: 6, spd: 10 },
      { kind: "hound", name: "Hartwick stray", col: 1, row: 3, hp: 160, atk: 21, def: 3, spd: 14, leader: true }
    ]
  },
  {
    id: "greenwatch",
    name: "Greenwatch",
    region: "greenfields",
    x: 738,
    y: 372,
    storyOnly: true,
    story: "Greenwatch receives the company at the open hearth-circle. Captain Aerinith has already heard that a knight in scorched Crownhaven steel is hunting the road past the outpost.",
    win: "Greenwatch has received the company. The road past the outpost is still ahead.",
    loot: { timber: 0, wheat: 0, iron: 0, bandages: 0 },
    enemies: []
  },
  {
    id: "kael",
    name: "Past Greenwatch",
    region: "greenfields",
    x: 828,
    y: 372,
    boss: true,
    story: "Two days past Greenwatch, on a stretch of the Crown Road, a knight in scorched Crownhaven steel is waiting. He does not hide. He announces himself.",
    win: "Ser Kael Sunstrike is dead on the road past Greenwatch. The first of Ro'ak's lieutenants has fallen.",
    loot: { timber: 6, wheat: 4, iron: 3, bandages: 2 },
    gear: ["sun", "copperband", "hidemantle"],
    relics: ["sigil", "oath", "ember"],
    enemies: [
      { kind: "kael", name: "Ser Kael Sunstrike", col: 1, row: 1, hp: 1020, atk: 42, def: 18, spd: 12, boss: true },
      { kind: "outrider", name: "Crown Road brigand", col: 0, row: 0, hp: 220, atk: 24, def: 6, spd: 10 },
      { kind: "outrider", name: "Crown Road brigand", col: 0, row: 3, hp: 220, atk: 24, def: 6, spd: 9 }
    ]
  }
];

Roak.plots = [
  { cx: 480, cy: 214, w: 186, h: 96 },
  { cx: 366, cy: 284, w: 186, h: 96 },
  { cx: 594, cy: 284, w: 186, h: 96 },
  { cx: 480, cy: 354, w: 186, h: 96 }
];

Roak.story = {
  fall: {
    id: "fall",
    kicker: "Spring 500 AC",
    title: "The morning after",
    bg: "fernfield",
    lines: [
      { who: "", portrait: "fernfield", text: "Fernfield burned in the spring of 500 AC. The Crystal Waters still ran clean past the black timber. The western mill-wheel still turned. The stone bridge still stood. The market square was ash, and the well in its center was still good. The chapel of the Creator was burned to its stone foundations. The Skye cottage at the eastern hedgerow was partly standing, and Calypsa's herb garden was trampled and still alive. The wheat beyond the ruin was still ripening. Most of the living had already gone downriver toward Hartwick. Runlan, Calypsa, Vallen, and Van came back to a column of smoke. They had been out of the lanes when it started: the hunt, the river, the eastern hedgerow." },
      { who: "Vander de la Cruz", portrait: "van", text: "The chapel was already burning when I reached it. My father held the door. My mother held it with him. I was too late for them, and I will not pretend otherwise. They died doing the work the Creator gave them. I will do mine." },
      { who: "Runlan Skye", portrait: "runlan", text: "We were not in the lanes. That is the only reason we are standing here. The host went east. If we stay and only bury what we can, the road fills with worse than hungry men. Family first. Then the road." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "Then we keep whoever is still breathing. A fire. Clean water. Cloth for the hurt. The river is still good. The herb garden is trampled, and it is still alive. That is more than the fire meant to leave us." },
      { who: "Vallen Skye", portrait: "vallen", text: "I keep seeing the market square as it was. Then I look again, and it is ash. I want a name that is not only this morning. Father says wanting is not the same as being ready. I am still going east." }
    ]
  },
  camp: {
    id: "camp",
    kicker: "The Homefront",
    title: "A camp in the ash",
    bg: "camp",
    lines: [
      { who: "", portrait: "camp", text: "A few survivors did not go downriver. They are camped among Fernfield's black foundations, between the burned chapel, the ash of the market square, and the half-burnt mill. Four plots. Four kinds of work. Nothing here is pretty. The first pale timber against the char will be enough to start." },
      { who: "Runlan Skye", portrait: "runlan", text: "Hearth hall first. I will not take Calypsa, Vallen, or Van east while these people still sleep in the open. After that, the march can be earned." },
      { who: "Vander de la Cruz", portrait: "van", text: "Put me on the heavy work. I have held a hammer longer than I have held a shield. A roof is a kind of prayer. We can say the rest on the road." }
    ]
  },
  hearth: {
    id: "hearth",
    kicker: "The Homefront",
    title: "One warm window",
    bg: "camp",
    lines: [
      { who: "", portrait: "camp", text: "The hearth hall stands. Fresh wood on a burned frame. Smoke from a chimney that was not there yesterday. It is a small thing. It is also a refusal to let the fire be the last word." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "People will sleep nearer the warmth now. If anyone from the camp wants to walk with us, this is where they will ask. I will know which of them can keep a wound clean." },
      { who: "Vallen Skye", portrait: "vallen", text: "It is not the Fernfield we left. It is still the first stone. I can leave it in someone's keeping, if the four of us are the ones who go." }
    ]
  },
  hartwickVisit: {
    id: "hartwickVisit",
    kicker: "Hartwick",
    title: "Downriver, the town still holds",
    bg: "camp",
    lines: [
      { who: "", portrait: "camp", text: "Hartwick is the market town downriver. It has not been attacked. Refugee tents clog the back streets. The well-lines are long. Prices are high. The chapel bells ring at every hour. Fernfield's living came here after the fire. The Homefront can reinforce the old chapel, the market square, the hiring yard, and the stores." },
      { who: "Vander de la Cruz", portrait: "van", text: "My parents were married in that chapel. I was born here. The town is holding, and it is tired. If we put a roof and a dry floor back into the work, Hartwick can keep the living while we walk east." },
      { who: "Runlan Skye", portrait: "runlan", text: "We do not stay. We reinforce what we can, then the road. Family first. Then the march." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "If anyone here is hurt, I can see to them. After that, the company still has to clear the wells and the cottages before the water turns." }
    ]
  },
  march: {
    id: "march",
    kicker: "The march east",
    title: "The camp keeps the fire",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "The company takes the east road. The Homefront stays behind with the fire, the stores, and the work of putting a roof back over Fernfield's ash. What the road yields comes home by caravan. Nothing on that cart is hunted." },
      { who: "Runlan Skye", portrait: "runlan", text: "Ash Lane first. Then the hedge. After that the fields, Hartwick's wells, the Crown Road, and Greenwatch beyond it. I will not pretend the far end of this country is empty. We set the company before any fight. After that, the plan has to hold." },
      { who: "Vander de la Cruz", portrait: "van", text: "I stand in front. That is the whole of my part until the Creator asks for more. Stay close to Calypsa. Watch Vallen. He is quick, and quick men forget the line." },
      { who: "Vallen Skye", portrait: "vallen", text: "I heard that. I will be where the line is thin, not where Van is already standing. Father, call the ground. I will listen." }
    ]
  },
  ash: {
    id: "ash",
    kicker: "Ash Lane",
    title: "What the fire left",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "Crown Road brigands are picking through the burned lane. Mixed gear. Tired eyes. They asked for food first, once. They are past asking. A stray dog watches from the ditch, ribs showing, collar still on." },
      { who: "Runlan Skye", portrait: "runlan", text: "They are not a legend. They are hungry men who chose the easier cruelty. Van holds the front. Vallen, take the dog if it breaks the line. A clean shot is a kindness. So is ending this before it becomes a habit." },
      { who: "Vallen Skye", portrait: "vallen", text: "Then put me where they will try to slip past him. I can be there before they finish the thought." }
    ]
  },
  hedge: {
    id: "hedge",
    kicker: "Hedge Break",
    title: "The torn hedge",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "Something heavy pushed through the hedge and did not bother to hide the hole. A fallen reeve waits there with his company. He wears a black-dyed tabard with the crown cut away. He still carries his oath-staff. He still calls them soldiers." },
      { who: "Vallen Skye", portrait: "vallen", text: "I know that face. He used to collect the hamlet tithe and complain about the weather. He is not one of Noctheris's made things. He is a man who decided the king was dead and the law was his. Reeve. You knew these men before the fire. You knew the oath you are still pretending to keep." },
      { who: "Runlan Skye", portrait: "runlan", text: "If that word does not shake them, we break the company. The reeve is the lynchpin. Van holds. Calypsa stays where the wounded can reach her. We do not hurry until the ground is set." }
    ]
  },
  fields: {
    id: "fields",
    kicker: "Wrong Furrows",
    title: "The first wrong thing",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "The fields past the hedge are still planted. The rows are wrong. A farmer walks a furrow at dusk the wrong way, sickle in hand, eyes a flat grey-violet. At the field's edge a scarecrow stands utterly still. It should not be able to stand like that." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "That is not hunger. That is someone who listened, and let her in. The sickle will cut deeper than a peasant's arm should. I can bind the wound. I may not be able to close it cleanly." },
      { who: "Vander de la Cruz", portrait: "van", text: "Faith will take the film from those eyes. If the Creator is still in them, they will fall as themselves. I will not enjoy it. I will do it." },
      { who: "Runlan Skye", portrait: "runlan", text: "They do not leave the field. The scarecrow will not leave it either. Van holds. We finish the ground, then we go on to Hartwick's wells." }
    ]
  },
  hartwick: {
    id: "hartwick",
    kicker: "Hartwick",
    title: "The town that still has bread",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "Hartwick has not been attacked. The smoke is on the western horizon, not in the streets. There is still bread. The chapel bells ring at every hour because someone is always grieving someone. The wells, the abandoned cottages, and the warehouse lanes are another matter." },
      { who: "Vander de la Cruz", portrait: "van", text: "My parents were married in that chapel. I was born in this town. I will not leave a well poisoned, or a mother waiting in a burned doorway, while Hartwick still holds Fernfield's living." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "If the water goes, the whole town gets sick. We clear the well. We clear the cottage. Then I will see to whoever is still bleeding." },
      { who: "Vallen Skye", portrait: "vallen", text: "Someone in those lanes looks ordinary. Father, if the eyes are wrong, call it. I can be there before they finish the thought." }
    ]
  },
  approach: {
    id: "approach",
    kicker: "Crown Road",
    title: "A pilgrim who should be dead",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "A pilgrim walks the Crown Road alone, hood up, staff in hand, still headed toward Hartwick. From a distance he looks like any faithful soul looking for shelter. Up close, the robe is empty below the chest. He does not know he is dead. Above the burned verge, plague crows the size of hunting hounds circle." },
      { who: "Vander de la Cruz", portrait: "van", text: "That is not a man walking. That is a thread Noctheris left in a stolen body. I can cut it. The mercy is to lay him down properly, not to let him keep walking toward a town that would take him in." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "Then we do it cleanly. I will not have him reach Hartwick wearing a dead man's face. After that, I will see to whoever is still bleeding." }
    ]
  },
  watch: {
    id: "watch",
    kicker: "Road to Greenwatch",
    title: "Where the fields end",
    bg: "watch",
    lines: [
      { who: "", portrait: "watch", text: "The hedges give way to older trees. Greenwatch stands on the western fringe of the Old Forest, built into the living wood. The elves still receive travelers with the old courtesy. The road before the outpost is not empty. A bog-boar the size of an ox stands in the pale clay." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "If we reach the hearth-circle, Captain Aerinith will tell us what the forest already knows. First we have to get there with the company still standing." },
      { who: "Runlan Skye", portrait: "runlan", text: "Greenwatch is not the end of this march. It is the last courtesy before the road past it. I have heard Ser Kael Sunstrike's name since I was a boy. If he is hunting this road, we will know it soon enough." },
      { who: "Vallen Skye", portrait: "vallen", text: "Then we arrive as a company, not as four people who survived a fire. I want him to see that much, if he is waiting." }
    ]
  },
  kael: {
    id: "kael",
    kicker: "Past Greenwatch",
    title: "Scorched royal steel",
    bg: "kael",
    lines: [
      { who: "", portrait: "kael", text: "Two days past Greenwatch, four travelers' bodies have been arranged in a formal kneel. At the head of the road a knight is waiting. The armor was once Crownhaven silver. The royal sun on the breastplate is scorched black around the rim. He does not ambush. He announces." },
      { who: "Ser Kael Sunstrike", portrait: "kael", text: "Yield, and I will make it quick. It is the kindest thing I can offer. You wear Greenfields green. I knew a man from there once." },
      { who: "Vander de la Cruz", portrait: "van", text: "Ser Kael Sunstrike. Lord Commander of Crownhaven, returned in that steel. Look at the light in his eyes. That violet is not his. He was a good man. What stands here is what was done to him." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "I saw him once at a tournament, years ago, when the colors were still clean. That is not the man in front of us now." },
      { who: "Vallen Skye", portrait: "vallen", text: "We did not come this far to kneel on his road. If the man is still in there, I am sorry for him. I am not sorry enough to lay down the sword." },
      { who: "Vander de la Cruz", portrait: "van", text: "Then hear me, Kael, if any of you can. The mercy is the killing blow. Noctheris does not give her chosen back. I will stand in front of my family, and I will finish what your captors started." }
    ]
  },
  after: {
    id: "after",
    kicker: "The Greenfields",
    title: "The road past the outpost",
    bg: "watch",
    lines: [
      { who: "", portrait: "watch", text: "Ser Kael Sunstrike is dead on the road past Greenwatch. The first of Ro'ak's lieutenants has fallen. The others are still east: Seraphiel Moonwhisper, Vorthak the Crimson Destroyer, Durgan Cinderforge. This march has only finished its first country." },
      { who: "Vallen Skye", portrait: "vallen", text: "I have his oath-scroll. I do not know yet what to do with a dead man's commission. I know I will keep it. He asked us to yield. We did not. I will remember that the next time a road looks empty." },
      { who: "Runlan Skye", portrait: "runlan", text: "We take the useful steel with us. The sigil stays with us. Then we see to the living. Fernfield is still ash. The Homefront is still the work." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "The river is behind us. The forest is ahead. For tonight, we are still a family, and the camp still has a fire. That is enough to begin again in the morning." },
      { who: "Vander de la Cruz", portrait: "van", text: "He was my mirror, if the dark had taken me instead. I will pray for the man he was. I will not pray for the thing that wore him. Creator keep the four of us on the road, and keep the camp warm behind us." }
    ]
  }
};

Roak.createState = function () {
  return {
    screen: "home",
    resources: { timber: 7, wheat: 6, iron: 2, bandages: 1, salves: 0 },
    partyBandages: 0,
    partySalves: 0,
    acc: { timber: 0, wheat: 0, iron: 0, bandages: 0, salves: 0 },
    plots: [
      { kind: null, phase: "empty" },
      { kind: null, phase: "empty" },
      { kind: null, phase: "empty" },
      { kind: null, phase: "empty" }
    ],
    selectedPlot: 0,
    selectedSite: "fernfield",
    sitePlots: {
      hartwick: [
        { kind: null, phase: "empty" },
        { kind: null, phase: "empty" },
        { kind: null, phase: "empty" },
        { kind: null, phase: "empty" }
      ],
      crownhaven: [
        { kind: null, phase: "empty" },
        { kind: null, phase: "empty" },
        { kind: null, phase: "empty" },
        { kind: null, phase: "empty" }
      ]
    },
    partyAway: false,
    cleared: [],
    selectedNode: "ash",
    formation: {
      van: { c: 0, r: 1 },
      vallen: { c: 1, r: 2 },
      runlan: { c: 3, r: 1 },
      calypsa: { c: 3, r: 2 }
    },
    selectedUnit: "van",
    bagSlots: [],
    revivePacked: false,
    farming: null,
    caravan: null,
    cache: { timber: 0, wheat: 0, iron: 0, bandages: 0, salves: 0 },
    recoveringUntil: 0,
    followers: [],
    gear: [],
    relics: [],
    salvage: [],
    nextUid: 1,
    battle: null,
    pendingFarm: false,
    story: { id: "fall", line: 0 },
    seen: {},
    met: {},
    chronicle: [
      { text: "Fernfield is ash. Most of the living went downriver toward Hartwick. The four came back to smoke in the spring of 500 AC." },
      { text: "Raise a hearth hall. Then send Runlan, Calypsa, Vallen, and Van east." }
    ]
  };
};
