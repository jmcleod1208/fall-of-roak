var Roak = {
  W: 960,
  H: 540,
  CARAVAN_MS: 20000,
  BUILD_MS: 7000,
  RECOVER_FAST: 16000,
  RECOVER_SLOW: 28000,
  STORE_CAP: 30,
  CALYPSA_S: 75,
  SAVE: "roak-greenfields-painterly-1"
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
    blurb: "Fresh pale timber on a blackened frame, and one warm window. The four will not leave until this stands. Salvage crews bring timber home, and the party marches with a little more endurance.",
    bonus: "+12 health in battle. Timber while it stands. Followers may be asked to join."
  },
  {
    id: "herb",
    name: "Herb shed",
    cost: { timber: 3, wheat: 2 },
    blurb: "A low shed for leaves and clean cloth. The camp keeps bandages here for the caravan to carry east.",
    bonus: "Slow bandages at the Homefront. Calypsa's mending is a little surer."
  },
  {
    id: "smith",
    name: "Smithy",
    cost: { timber: 3, iron: 2 },
    blurb: "Forge-glow in the ash. The edges are new, which in this camp is a kind of mercy. Iron comes in slowly. Ruined follower gear can be broken down here.",
    bonus: "+4 attack in battle. Slow iron. Salvage ruined gear."
  },
  {
    id: "granary",
    name: "Granary",
    cost: { timber: 3, wheat: 3 },
    blurb: "Sacks off the damp ground. After the first stores are spent, wheat keeps arriving. A fed camp can spare people for the road.",
    bonus: "Slow wheat. Recruitment costs one less wheat."
  }
];

Roak.heroes = [
  {
    id: "vallen",
    name: "Vallen Skye",
    role: "Tank",
    kit: "Sword and shield. Most enemy blows look for him.",
    hp: 172,
    atk: 18,
    def: 17,
    spd: 8
  },
  {
    id: "runlan",
    name: "Runlan Skye",
    role: "Damage",
    kit: "Longbow. Every third shot is aimed.",
    hp: 108,
    atk: 25,
    def: 5,
    spd: 13
  },
  {
    id: "calypsa",
    name: "Calypsa Skye",
    role: "Healer",
    kit: "Water-mage and support. Mends whoever is worst hurt. If everyone is whole, she strikes.",
    hp: 100,
    atk: 11,
    def: 6,
    spd: 11,
    heal: 30
  },
  {
    id: "van",
    name: "Van de la Cruz",
    role: "Support",
    kit: "Faith-fire on one foe, and a little mending with the same breath.",
    hp: 128,
    atk: 16,
    def: 10,
    spd: 10,
    smite: 36,
    mend: 12
  }
];

Roak.followerPool = [
  {
    pool: "spear",
    name: "Spear",
    role: "Tank",
    kit: "A Fernfield spear. Stands forward and takes blows that get past Vallen.",
    hp: 122,
    atk: 13,
    def: 12,
    spd: 7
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
    aimed: true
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
    heal: 16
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
    smite: 18,
    mend: 6
  }
];

Roak.recruitCost = { timber: 1, wheat: 2 };

Roak.gear = [
  { id: "blade", name: "Fernfield blade", atk: 3, def: 0 },
  { id: "mail", name: "Patched mail", atk: 0, def: 3 },
  { id: "bow", name: "Hedge bow", atk: 4, def: 0 },
  { id: "sun", name: "Sunstrike longsword", atk: 6, def: 1 }
];

Roak.nodes = [
  {
    id: "ash",
    name: "Ash Lane",
    x: 168,
    y: 372,
    story: "Outriders of the Host are picking through what the fire did not take. They are not many. They are between the camp and the hedges.",
    win: "Ash Lane is quiet. The hedges are next, and they are already torn.",
    loot: { timber: 3, wheat: 2, iron: 1, bandages: 0 },
    gear: "blade",
    enemies: [
      { kind: "outrider", name: "Host outrider", col: 0, row: 1, hp: 150, atk: 14, def: 4, spd: 9 },
      { kind: "outrider", name: "Host outrider", col: 0, row: 2, hp: 150, atk: 14, def: 4, spd: 10 },
      { kind: "hound", name: "Outrider hound", col: 1, row: 1, hp: 96, atk: 12, def: 2, spd: 14 }
    ]
  },
  {
    id: "hedge",
    name: "Hedge Break",
    x: 318,
    y: 372,
    story: "Something heavy pushed through the hedge and did not bother to hide the hole. A spearman waits with the hounds.",
    win: "The hedge stands open. Farther on, someone is already carrying scorched colors.",
    loot: { timber: 4, wheat: 3, iron: 1, bandages: 1 },
    gear: "mail",
    enemies: [
      { kind: "brute", name: "Host spearman", col: 0, row: 1, hp: 340, atk: 30, def: 12, spd: 6 },
      { kind: "outrider", name: "Host outrider", col: 1, row: 0, hp: 210, atk: 24, def: 6, spd: 10 },
      { kind: "hound", name: "Outrider hound", col: 0, row: 2, hp: 168, atk: 22, def: 2, spd: 14 },
      { kind: "hound", name: "Outrider hound", col: 1, row: 3, hp: 168, atk: 22, def: 3, spd: 13 }
    ]
  },
  {
    id: "approach",
    name: "Crown Road",
    x: 478,
    y: 372,
    story: "A mark-bearer walks with a cold light in one old wound. This is not the scorched knight the road fears. It is the rumor of him.",
    win: "The Crown Road is held. Greenwatch is still ahead, and the rumor has a name now.",
    loot: { timber: 5, wheat: 4, iron: 2, bandages: 1 },
    gear: "bow",
    enemies: [
      { kind: "bearer", name: "Mark-bearer", col: 0, row: 1, hp: 320, atk: 30, def: 8, spd: 11 },
      { kind: "outrider", name: "Host outrider", col: 1, row: 0, hp: 214, atk: 24, def: 6, spd: 10 },
      { kind: "outrider", name: "Host outrider", col: 1, row: 2, hp: 214, atk: 24, def: 6, spd: 9 },
      { kind: "hound", name: "Outrider hound", col: 0, row: 3, hp: 164, atk: 21, def: 3, spd: 14 }
    ]
  },
  {
    id: "watch",
    name: "Road to Greenwatch",
    x: 648,
    y: 372,
    story: "The hedges give way to older trees. Greenwatch is a courtesy at the forest's edge, and the road before it is not empty.",
    win: "The road to Greenwatch is open. Past the outpost, the Crown Road keeps going, and someone is waiting on it.",
    loot: { timber: 4, wheat: 3, iron: 2, bandages: 2 },
    enemies: [
      { kind: "brute", name: "Host spearman", col: 0, row: 1, hp: 360, atk: 31, def: 13, spd: 6 },
      { kind: "bearer", name: "Mark-bearer", col: 1, row: 2, hp: 280, atk: 28, def: 8, spd: 11 },
      { kind: "outrider", name: "Host outrider", col: 0, row: 0, hp: 220, atk: 25, def: 6, spd: 10 },
      { kind: "hound", name: "Outrider hound", col: 1, row: 3, hp: 170, atk: 22, def: 3, spd: 14 }
    ]
  },
  {
    id: "kael",
    name: "Past Greenwatch",
    x: 828,
    y: 372,
    boss: true,
    story: "On the road past Greenwatch a knight in scorched royal steel is waiting. He does not hide. He announces himself.",
    win: "Ser Kael Sunstrike is dead on the road past Greenwatch. The Greenfields still have a long grief in them, but this stretch of the march is finished.",
    loot: { timber: 6, wheat: 4, iron: 3, bandages: 2 },
    gear: "sun",
    enemies: [
      { kind: "kael", name: "Ser Kael Sunstrike", col: 1, row: 1, hp: 1020, atk: 42, def: 18, spd: 12, boss: true },
      { kind: "outrider", name: "Host outrider", col: 0, row: 0, hp: 220, atk: 24, def: 6, spd: 10 },
      { kind: "outrider", name: "Host outrider", col: 0, row: 3, hp: 220, atk: 24, def: 6, spd: 9 }
    ]
  }
];

Roak.plots = [
  { x: 48, y: 240, w: 192, h: 172 },
  { x: 272, y: 252, w: 180, h: 160 },
  { x: 500, y: 240, w: 196, h: 172 },
  { x: 728, y: 256, w: 192, h: 156 }
];

Roak.story = {
  fall: {
    id: "fall",
    kicker: "Spring 500 AC",
    title: "The morning after",
    bg: "fernfield",
    lines: [
      { who: "", portrait: "fernfield", text: "Fernfield burned in the spring of 500 AC. The Crystal Waters still ran clean past the black timber. The wheat beyond the ruin was still ripening. No one had come back for it." },
      { who: "Vallen Skye", portrait: "vallen", text: "We were not in the lanes when it started. By the time we came back, the chapel was a column of smoke, and the market square was ash. What is left of Fernfield is a camp on the west edge of the Greenfields." },
      { who: "Runlan Skye", portrait: "runlan", text: "The Host did not stay to finish the fields. They went east. If we stay here and only bury what we can, the road will fill with worse than outriders." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "Then we keep the living first. A fire. Clean water. Cloth for the hurt. The river is still good. That is more than the fire left us." },
      { who: "Van de la Cruz", portrait: "van", text: "The chapel is gone. The work is not. We raise what we can for the people who remain, and then we walk east. The Creator's light is scarce. We will carry what we can of it." }
    ]
  },
  camp: {
    id: "camp",
    kicker: "The Homefront",
    title: "A camp in the ash",
    bg: "camp",
    lines: [
      { who: "", portrait: "camp", text: "The survivors who did not go downriver are camped among the black foundations. Four plots. Four kinds of work. Nothing here is pretty. The first pale timber against the char will be enough to start." },
      { who: "Vallen Skye", portrait: "vallen", text: "The hearth hall first. I will not take anyone east while the camp still sleeps in the open. After that, the rest of the march can be earned." }
    ]
  },
  hearth: {
    id: "hearth",
    kicker: "The Homefront",
    title: "One warm window",
    bg: "camp",
    lines: [
      { who: "", portrait: "camp", text: "The hearth hall stands. Fresh wood on a burned frame. Smoke from a chimney that was not there yesterday. It is a small thing. It is also a refusal." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "People will sleep nearer the fire now. If anyone from the camp wants to walk with us, this is where they will ask." },
      { who: "Van de la Cruz", portrait: "van", text: "A rebuilt hearth is not Fernfield. It is the first stone of it. We can leave the camp in someone's keeping and take the road." }
    ]
  },
  march: {
    id: "march",
    kicker: "The march east",
    title: "The camp keeps the fire",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "The company takes the east road. The Homefront stays behind with the fire, the stores, and the work of putting Fernfield's people back under a roof. What the road yields will come home by caravan. Nothing on that cart is hunted." },
      { who: "Runlan Skye", portrait: "runlan", text: "Ash Lane first. Then the hedges. After that the Crown Road, and Greenwatch beyond it. I will not pretend the far end of this region is empty." },
      { who: "Vallen Skye", portrait: "vallen", text: "We set the company before any fight. After that, the battle is already decided by what we brought. Stay close. Watch the front." }
    ]
  },
  ash: {
    id: "ash",
    kicker: "Ash Lane",
    title: "What the fire left",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "Outriders of the Host are picking through the burned lane. They are not many. They are still between the camp and the hedges, and they have already decided the dead have no further use for timber." },
      { who: "Vallen Skye", portrait: "vallen", text: "This is not a legend. It is a first fight. Put me where the blows will come. Then we see whether the plan holds." }
    ]
  },
  hedge: {
    id: "hedge",
    kicker: "Hedge Break",
    title: "The torn hedge",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "Something heavy pushed through the hedge and did not bother to hide the hole. A spearman waits there with the hounds. The Greenfields used to keep animals out with these rows. They are not keeping anything out now." },
      { who: "Runlan Skye", portrait: "runlan", text: "Hounds first if they break the line. The spearman will not hurry. We should not either, until the company is set." }
    ]
  },
  approach: {
    id: "approach",
    kicker: "Crown Road",
    title: "A rumor with a wound",
    bg: "road",
    lines: [
      { who: "", portrait: "road", text: "A mark-bearer walks the Crown Road with a cold light in one old wound. The light is violet. In this country that color is not a banner and not a blessing. It is Noctheris, showing through." },
      { who: "Van de la Cruz", portrait: "van", text: "This is not the scorched knight people have started to name. It is the rumor of him, walking ahead of the worse thing. We put it down, and we keep the true light small and warm." }
    ]
  },
  watch: {
    id: "watch",
    kicker: "Road to Greenwatch",
    title: "Where the fields end",
    bg: "watch",
    lines: [
      { who: "", portrait: "watch", text: "The hedges give way to older trees. Greenwatch stands on the western fringe of the Old Forest, where the elves still receive travelers with the old courtesy. The road before it is held by the Host." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "If we reach the outpost, we will hear what the forest already knows. First we have to get there with the company still standing." },
      { who: "Runlan Skye", portrait: "runlan", text: "Greenwatch is not the end of the Greenfields march. It is the last courtesy before the road past it. Keep your eyes on the trees, and on the steel." }
    ]
  },
  kael: {
    id: "kael",
    kicker: "Past Greenwatch",
    title: "Scorched royal steel",
    bg: "kael",
    lines: [
      { who: "", portrait: "kael", text: "On the road past Greenwatch a knight is waiting. The armor was once Crownhaven silver. The royal sun on the breastplate is scorched black around the rim. He does not ambush. He announces." },
      { who: "Ser Kael Sunstrike", portrait: "kael", text: "Yield, and I will make it quick. It is the kindest thing I can offer. You wear Greenfields green. I knew this country, once." },
      { who: "Vallen Skye", portrait: "vallen", text: "Ser Kael Sunstrike. Lord Commander of Crownhaven, returned in that steel. We did not come this far to kneel on his road." },
      { who: "Van de la Cruz", portrait: "van", text: "Look at the light in his eyes. That violet is not his. If the man is still in there, the mercy is still the killing blow. Noctheris does not give her chosen back." }
    ]
  },
  after: {
    id: "after",
    kicker: "The Greenfields",
    title: "The road past the outpost",
    bg: "watch",
    lines: [
      { who: "", portrait: "watch", text: "Ser Kael Sunstrike is dead on the road past Greenwatch. The first of Ro'ak's lieutenants has fallen. The others are still east: Seraphiel, Vorthak, Durgan. This march has only finished its first region." },
      { who: "Vallen Skye", portrait: "vallen", text: "We take his steel home if the camp can use the story of it. Then we see to the living. Fernfield is still ash. The Homefront is still the work." },
      { who: "Calypsa Skye", portrait: "calypsa", text: "The river is behind us. The forest is ahead. For tonight, we are still a company, and the camp still has a fire." }
    ]
  }
};

Roak.createState = function () {
  return {
    screen: "home",
    resources: { timber: 7, wheat: 6, iron: 2, bandages: 1 },
    partyBandages: 0,
    acc: { timber: 0, wheat: 0, iron: 0, bandages: 0 },
    plots: [
      { kind: null, phase: "empty" },
      { kind: null, phase: "empty" },
      { kind: null, phase: "empty" },
      { kind: null, phase: "empty" }
    ],
    selectedPlot: 0,
    partyAway: false,
    cleared: [],
    selectedNode: "ash",
    formation: {
      vallen: { c: 0, r: 1 },
      van: { c: 0, r: 2 },
      runlan: { c: 3, r: 1 },
      calypsa: { c: 3, r: 2 }
    },
    selectedUnit: "vallen",
    revivePacked: false,
    caravan: null,
    cache: { timber: 0, wheat: 0, iron: 0, bandages: 0 },
    recoveringUntil: 0,
    followers: [],
    gear: [],
    salvage: [],
    nextUid: 1,
    battle: null,
    pendingFarm: false,
    story: { id: "fall", line: 0 },
    seen: {},
    chronicle: [
      { text: "Fernfield is ash. What is left of its people is camped on the west edge of the Greenfields, in the spring of 500 AC." },
      { text: "Raise a hearth hall. Then send Vallen, Runlan, Calypsa, and Van east." }
    ]
  };
};
