import * as THREE from 'three';
import { getTerrainHeight, VILLAGES } from '../world/OpenWorld.js';
import { applyInkOutline } from '../vfx/InkStyle.js';

/**
 * InkBlade — Milestone 18: 30 Unique Murim Village NPCs & Repeatable Bounty Pool
 * -------------------------------------------------------------------------------
 * 16 colorful NPCs populate Blossom-Creek Market Town (46, 78)
 * 14 colorful NPCs populate Cloud-Mist Ridge Outpost (-78, -54)
 * Total = 30 visually distinct NPC models with idle breathing, head tracking,
 * regional boss/creature rumors, repeatable bounties, and direct service menus.
 */

export const VILLAGER_BOUNTIES = [
  {
    id: 'bounty_beasts',
    title: 'WILD BEAST CULL',
    desc: 'Slay 2 wild beasts prowling the outskirts of the villages (wolves, boars, tigers, cranes, or vipers).',
    family: 'beast',
    targetCount: 2,
    inkReward: 220,
    stoneReward: 1,
    xpReward: 140,
  },
  {
    id: 'bounty_bandits',
    title: 'UNORTHODOX RAIDERS',
    desc: 'Defeat 2 rogue Murim fighters or unorthodox sect raiders threatening the trade roads.',
    family: 'human',
    targetCount: 2,
    inkReward: 240,
    stoneReward: 1,
    xpReward: 150,
  },
  {
    id: 'bounty_mythical',
    title: 'SPIRIT ANOMALY HUNT',
    desc: 'Subdue 1 restless mythical spirit creature wandering the ancient highlands or lakes.',
    family: 'mythical',
    targetCount: 1,
    inkReward: 320,
    stoneReward: 2,
    xpReward: 210,
  },
];

export const VILLAGE_NPC_ROSTER = [
  // =========================================================================
  // BLOSSOM-CREEK MARKET TOWN (16 Unique NPCs around 46, 78)
  // =========================================================================
  {
    id: 'npc_elder_shen',
    name: 'ELDER SHEN WENJING',
    title: 'Blossom-Creek Village Head',
    villageId: 'blossomTown',
    role: 'elder',
    seal: '長',
    x: 46,
    z: 74.2,
    yaw: Math.PI,
    heightScale: 1.0,
    robeHex: 0x2c4b6e,
    trimHex: 0xdca83b,
    skinHex: 0xdec2a2,
    hat: 'elderBun',
    beard: true,
    prop: 'broomStaff',
    dialogue:
      'Welcome to Blossom-Creek, traveler. Between the Sakura Shrine and Moonlit Lotus Pavilion, our lanterns stay lit for honorable blades—and we pay well for cleared roads.',
    rumor: 'Lady Yuehua dances at the Moonlit Lotus Pavilion south of here. Watch her steel parasol—it hides a razor fan.',
  },
  {
    id: 'npc_smith_tie',
    name: 'MASTER FORGER TIE GANG',
    title: 'Blossom-Creek Master Blacksmith',
    villageId: 'blossomTown',
    role: 'blacksmith',
    seal: '鍛',
    x: 54.4,
    z: 74.6,
    yaw: -1.1,
    heightScale: 1.12,
    robeHex: 0x3b2620,
    trimHex: 0xe66224,
    skinHex: 0xc9a07a,
    hat: 'headband',
    beard: true,
    prop: 'hammer',
    dialogue:
      'Bring me Spirit Ink and mountain Forging Stones! Whether it is Twin Blades, a Colossal Zhanmadao, or Heavenly Demon Armor, my forge shapes steel that drinks Qi.',
    rumor: 'Scarlet Cleaver Baoshan forged his twin serrated cleavers in the Crimson Ravine southeast of town.',
  },
  {
    id: 'npc_alchemist_lin',
    name: 'APOTHECARY LIN QINGYAO',
    title: 'Murim Alchemist Physician',
    villageId: 'blossomTown',
    role: 'alchemist',
    seal: '丹',
    x: 53.6,
    z: 84.5,
    yaw: -2.2,
    heightScale: 0.96,
    robeHex: 0x1e6b54,
    trimHex: 0x8ef0c2,
    skinHex: 0xead0b6,
    hat: 'bunPin',
    prop: 'gourdSatchel',
    dialogue:
      'A warrior without pills fights half-empty! Cycle your pouch with [Z] and swallow an elixir with [C]—Juqi Dan mends wounds, while Xue-Sha Dan ignites your meridians.',
    rumor: 'My Nine-Heavens Marrow Elixir is distilled once per cycle from mountain dew. Take it to break through your mortal limits.',
  },
  {
    id: 'npc_stable_han',
    name: 'STABLEMASTER HAN FENG',
    title: 'Blossom-Creek Caravan Stables',
    villageId: 'blossomTown',
    role: 'stablemaster',
    seal: '馬',
    x: 37.8,
    z: 85.2,
    yaw: 0.9,
    heightScale: 1.06,
    robeHex: 0x6b4a2b,
    trimHex: 0xd9a846,
    skinHex: 0xd4ad88,
    hat: 'strawHat',
    prop: 'lantern',
    dialogue:
      'Crossing the 640-li Jianghu on foot wears out even iron boots! Acquire a steed here, then whistle with [G] anywhere in the wilds to summon it at a gallop.',
    rumor: 'A Jade-Antler Spirit Stag skims straight over deep river water, while the Obsidian Cloud-Qilin leaps across the sky itself.',
  },
  {
    id: 'npc_teahouse_mei',
    name: 'MADAM MEI LAN',
    title: 'Crimson Lantern Teahouse Keeper',
    villageId: 'blossomTown',
    role: 'innkeeper',
    seal: '茶',
    x: 37.2,
    z: 71.2,
    yaw: 0.65,
    heightScale: 0.94,
    robeHex: 0x9c2838,
    trimHex: 0xffc862,
    skinHex: 0xf0d6be,
    hat: 'bunPin',
    prop: 'teapot',
    dialogue:
      'Sit, breathe, and drink warm osmanthus tea. I will mend your wounds, calm your Sha-Chi, and top off your Ink Healing Gourd free of charge.',
    rumor: 'Sword Saint Qingfeng meditates atop the Orthodox Sky-Pavilion far northeast. Four floating spirit-blades orbit his shoulders.',
  },
  {
    id: 'npc_merchant_zhou',
    name: 'SILK MERCHANT ZHOU WAN',
    title: 'Jianghu General Trader',
    villageId: 'blossomTown',
    role: 'merchant',
    seal: '商',
    x: 48.2,
    z: 67.6,
    yaw: 0.1,
    heightScale: 1.0,
    robeHex: 0x52367a,
    trimHex: 0xf0c44d,
    skinHex: 0xdec0a4,
    hat: 'merchantCap',
    prop: 'merchantPack',
    dialogue:
      'Finest pills, mountain Forging Stones, and rare Jade Gourd Dew—straight off the bamboo barge! Every coin of Spirit Ink goes toward survival.',
    rumor: 'Unorthodox bandits ambush caravans near the Crimson Ravine. Elder Shen posts bounties for anyone brave enough to clear them.',
  },
  {
    id: 'npc_scholar_yan',
    name: 'SCHOLAR YAN ZIQING',
    title: 'Wandering Sword Chronicler',
    villageId: 'blossomTown',
    role: 'scholar',
    seal: '書',
    x: 42.4,
    z: 78.6,
    yaw: 1.5,
    heightScale: 1.02,
    robeHex: 0xd8d6ce,
    trimHex: 0x2c68a8,
    skinHex: 0xead0b8,
    hat: 'scholarCap',
    prop: 'scroll',
    dialogue:
      'I record every duel in the Ink Chronicle! Press [M] to inspect your 60-entry Bestiary—10 Grand Bosses and 50 distinct martial artists, beasts, and spirit creatures.',
    rumor: 'Weave [X] Martial Kicks between sword strikes to shatter enemy posture before they can counter.',
  },
  {
    id: 'npc_guard_zhao',
    name: 'CAPTAIN ZHAO LIE',
    title: 'North Gate Watch Guard',
    villageId: 'blossomTown',
    role: 'guard',
    seal: '衛',
    x: 41.2,
    z: 58.6,
    yaw: Math.PI,
    heightScale: 1.1,
    robeHex: 0x222c3c,
    trimHex: 0xc93232,
    skinHex: 0xcfa782,
    hat: 'guardHelm',
    prop: 'polearm',
    dialogue:
      'Hostile beasts and sect raiders dare not cross our lantern perimeter. Inside Blossom-Creek you are safe to forge, brew, and plan your next hunt.',
    rumor: 'Kurogane still waits in the Crimson Maple Ruins due north across the Ink-Span Bridge.',
  },
  {
    id: 'npc_guard_song',
    name: 'SENTINEL SONG HE',
    title: 'Market Gate Spearman',
    villageId: 'blossomTown',
    role: 'guard',
    seal: '槍',
    x: 46.8,
    z: 58.8,
    yaw: Math.PI,
    heightScale: 1.08,
    robeHex: 0x253242,
    trimHex: 0xdca83b,
    skinHex: 0xd8b490,
    hat: 'guardHelm',
    prop: 'polearm',
    dialogue:
      'Keep your right hand steady on Deflect! When a foe flashes cobalt-blue, a timed deflect triggers Ghoststep behind their back.',
    rumor: 'Watch the marshes east of town—Armored Marsh Tortoises and Iron-Skin Bullfrogs love those reeds.',
  },
  {
    id: 'npc_herb_su',
    name: 'HERBALIST SU YUN',
    title: 'Creekside Herb Gatherer',
    villageId: 'blossomTown',
    role: 'herbalist',
    seal: '草',
    x: 51.2,
    z: 88.2,
    yaw: -0.6,
    heightScale: 0.92,
    robeHex: 0x3a7a4a,
    trimHex: 0xe6d482,
    skinHex: 0xe8cab0,
    hat: 'strawHat',
    prop: 'herbBasket',
    dialogue:
      'Morning dew from the Emerald Bamboo Sea makes the sweetest Qingfeng Dan! Never climb a steep cliff without a Gale-Step pill in your belt.',
    rumor: 'Nine-Tailed Kitsune spirits have been spotted glowing near both the Maple Woods and Frost Ridges.',
  },
  {
    id: 'npc_calligrapher_lu',
    name: 'CALLIGRAPHER LU MO',
    title: 'Brush & Scroll Artisan',
    villageId: 'blossomTown',
    role: 'scholar',
    seal: '墨',
    x: 56.2,
    z: 79.4,
    yaw: -1.6,
    heightScale: 0.98,
    robeHex: 0x26262e,
    trimHex: 0xd93036,
    skinHex: 0xe2c4a6,
    hat: 'scholarCap',
    prop: 'scroll',
    dialogue:
      'Each boss you vanquish yields a unique Talisman Seal. Attune two at any Blacksmith to shape your fighting school!',
    rumor: 'They say the Sovereign of the Unwritten Scroll awakens at the Northern Seal Altar once all four Regional Guardians fall.',
  },
  {
    id: 'npc_baker_fang',
    name: 'BAKER FANG DAHAI',
    title: 'Steamed Bun Vendor',
    villageId: 'blossomTown',
    role: 'townsfolk',
    seal: '食',
    x: 44.6,
    z: 89.2,
    yaw: 0.15,
    heightScale: 1.04,
    robeHex: 0xc27a38,
    trimHex: 0xf4e8d2,
    skinHex: 0xd9b28c,
    hat: 'headband',
    prop: 'teapot',
    dialogue:
      'Fresh lotus-leaf buns! Even a Grandmaster cannot fight the Heavenly Demon on an empty stomach.',
    rumor: 'Sakura Mirror Lake just southwest of town is crystal clear—perfect for testing your swimming strokes.',
  },
  {
    id: 'npc_weaver_xiao',
    name: 'SILK WEAVER XIAO QING',
    title: 'Brocade Tailor',
    villageId: 'blossomTown',
    role: 'townsfolk',
    seal: '織',
    x: 56.2,
    z: 81.8,
    yaw: -1.8,
    heightScale: 0.91,
    robeHex: 0x3b8ea5,
    trimHex: 0xffb6d2,
    skinHex: 0xf0d8c2,
    hat: 'bunPin',
    prop: 'scroll',
    dialogue:
      'Every armor set changes your silhouette on the battlefield—from Azure Wind Silk to Gilded Xuan-Iron Brigandine!',
    rumor: 'Press [0] anytime to sheath your blades and fight Barehanded for +22% Qinggong running speed.',
  },
  {
    id: 'npc_fisher_lao',
    name: 'OLD FISHERMAN LAO YU',
    title: 'Jade River Angler',
    villageId: 'blossomTown',
    role: 'townsfolk',
    seal: '漁',
    x: 34.4,
    z: 78.8,
    yaw: 1.5,
    heightScale: 0.95,
    robeHex: 0x5c6874,
    trimHex: 0x9ec4d8,
    skinHex: 0xcfa884,
    hat: 'strawHat',
    beard: true,
    prop: 'broomStaff',
    dialogue:
      'I have fished the Jade River for fifty autumns. Lately the water hums with dragon-Qi flowing down from the northern cataract!',
    rumor: 'Tianlong, the Azure Jade Dragon Sovereign, coils in the Cataract Basin northwest of Kurogane’s ruins.',
  },
  {
    id: 'npc_novice_chen',
    name: 'DISCIPLE CHEN XIAO',
    title: 'Wandering Kickboxer',
    villageId: 'blossomTown',
    role: 'townsfolk',
    seal: '拳',
    x: 49.4,
    z: 79.6,
    yaw: -0.9,
    heightScale: 0.96,
    robeHex: 0xd4b27c,
    trimHex: 0xc22b2b,
    skinHex: 0xe2bfa0,
    hat: 'headband',
    prop: 'swordSheath',
    dialogue:
      'Did you try the 4-stage Martial Kick chain? Tap [X] four times for Low Sweep, Snap Kick, Roundhouse, and a ground-shaking Axe Heel Drop!',
    rumor: 'Visit the Sparring Dojo from the Title Screen if you want to test combos on a passive dummy or any of the 10 bosses.',
  },
  {
    id: 'npc_lantern_jin',
    name: 'LANTERN-MAKER JIN BAO',
    title: 'Festival Artisan',
    villageId: 'blossomTown',
    role: 'townsfolk',
    seal: '灯',
    x: 40.6,
    z: 82.6,
    yaw: 0.75,
    heightScale: 0.93,
    robeHex: 0xa84a28,
    trimHex: 0xffd25a,
    skinHex: 0xe4c4a4,
    hat: 'merchantCap',
    prop: 'lantern',
    dialogue:
      'Red paper lanterns keep night wraiths from wandering out of the Indigo Wisteria Gorge. May their warm glow guide you home!',
    rumor: 'Kageyama lurks deep inside the Wisteria Gorge far to the west. Expect mirage blink-dashes.',
  },

  // =========================================================================
  // CLOUD-MIST RIDGE OUTPOST (14 Unique NPCs around -78, -54)
  // =========================================================================
  {
    id: 'npc_elder_bai',
    name: 'MOUNTAIN ELDER BAI YUN',
    title: 'Cloud-Mist Ridge Warden',
    villageId: 'cloudMistOutpost',
    role: 'elder',
    seal: '仙',
    x: -78,
    z: -52.5,
    yaw: 0,
    heightScale: 1.02,
    robeHex: 0xded9cc,
    trimHex: 0xc4952e,
    skinHex: 0xdfc2a4,
    hat: 'elderBun',
    beard: true,
    prop: 'broomStaff',
    dialogue:
      'Cloud-Mist Outpost guards the highland crossroads between Golden Ginkgo Summit and the Obsidian Demon Altar. Rest within our stone walls, young hero.',
    rumor: 'Mo Tianxuan, Lord of the Heavenly Demon Cult, has darkened the northwestern peak. Bring Body-Tempering and Crimson Fury pills!',
  },
  {
    id: 'npc_smith_wu',
    name: 'HIGHLAND SMITH WU SHAN',
    title: 'Outpost Master Blacksmith',
    villageId: 'cloudMistOutpost',
    role: 'blacksmith',
    seal: '鉄',
    x: -76.5,
    z: -65.2,
    yaw: 0.08,
    heightScale: 1.14,
    robeHex: 0x262832,
    trimHex: 0xff8a30,
    skinHex: 0xc79e78,
    hat: 'headband',
    beard: true,
    prop: 'hammer',
    dialogue:
      'High-altitude winds fan my furnace white-hot! Step right up to temper your weapons to +5 or forge Gilded Xuan-Iron armor.',
    rumor: 'At +3 and +5 upgrade levels, your blade trail awakens with golden-crimson sovereign Qi.',
  },
  {
    id: 'npc_alchemist_gu',
    name: 'PILL SAGE GU XUAN',
    title: 'Highland Alchemy Master',
    villageId: 'cloudMistOutpost',
    role: 'alchemist',
    seal: '薬',
    x: -70.6,
    z: -46.8,
    yaw: -2.35,
    heightScale: 0.99,
    robeHex: 0x2e4a6b,
    trimHex: 0x52e8c0,
    skinHex: 0xe6c8aa,
    hat: 'scholarCap',
    beard: true,
    prop: 'gourdSatchel',
    dialogue:
      'The thin air on Cloud-Mist Ridge sharpens pill condensation. Stock up on Cui-Ti Dan for hyper-armor poise before challenging Master Zenkō or Tianlong.',
    rumor: 'You can hold up to 2 Nine-Heavens Marrow Elixirs per cycle—each grants a permanent Attribute Point and +25 Max HP.',
  },
  {
    id: 'npc_stable_lei',
    name: 'CARAVAN MASTER LEI HU',
    title: 'Highland Mount Trainer',
    villageId: 'cloudMistOutpost',
    role: 'stablemaster',
    seal: '駿',
    x: -85.2,
    z: -46.2,
    yaw: 0.85,
    heightScale: 1.09,
    robeHex: 0x543824,
    trimHex: 0xe6353b,
    skinHex: 0xd0a880,
    hat: 'hood',
    prop: 'lantern',
    dialogue:
      'Only mountain-bred mounts endure these switchbacks! Pick up a Crimson-Mane Battle Charger to trample roadside ambushers—or tame the legendary Obsidian Cloud-Qilin.',
    rumor: 'Attack with LMB or [X] while riding to unleash a flying Mounted Dismount Strike!',
  },
  {
    id: 'npc_inn_feng',
    name: 'INNKEEPER FENG ERNIANG',
    title: 'Cloud-Mist Mountain Inn',
    villageId: 'cloudMistOutpost',
    role: 'innkeeper',
    seal: '宿',
    x: -85.6,
    z: -60.2,
    yaw: 0.6,
    heightScale: 0.96,
    robeHex: 0x7a2634,
    trimHex: 0xebc264,
    skinHex: 0xecd2b8,
    hat: 'bunPin',
    prop: 'teapot',
    dialogue:
      'Warm spiced wine and hearth fire await every wayfarer! Rest here to restore full health, Sha-Chi posture, and every drop of your Ink Healing Gourd.',
    rumor: 'Ginkgo Iron Monks train along the golden terraces just west of our wall.',
  },
  {
    id: 'npc_merchant_ma',
    name: 'CARAVAN PEDDLER MA TONG',
    title: 'Crossroads Quartermaster',
    villageId: 'cloudMistOutpost',
    role: 'merchant',
    seal: '貨',
    x: -78.5,
    z: -42.6,
    yaw: Math.PI,
    heightScale: 1.01,
    robeHex: 0x7a5c2e,
    trimHex: 0xf2d06b,
    skinHex: 0xd8b28e,
    hat: 'merchantCap',
    prop: 'merchantPack',
    dialogue:
      'Need Forging Stones, Gourd Dew, or emergency Qi-Gathering Pills? My mule train just climbed up from Blossom-Creek.',
    rumor: 'Completing Villager Bounties is the fastest way to fund a Spirit Stag or Marrow Elixir.',
  },
  {
    id: 'npc_scholar_mo',
    name: 'SWORD SCHOLAR MO HAN',
    title: 'Orthodox Sect Envoy',
    villageId: 'cloudMistOutpost',
    role: 'scholar',
    seal: '剣',
    x: -71.8,
    z: -50.2,
    yaw: -1.7,
    heightScale: 1.04,
    robeHex: 0x2c6896,
    trimHex: 0xdff4ff,
    skinHex: 0xebd2ba,
    hat: 'scholarCap',
    prop: 'swordSheath',
    dialogue:
      'True swordsmanship unites stillness and lightning. Sword Saint Qingfeng’s Sky-Sword Pendant quickens every light combo and Switch-Strike.',
    rumor: 'Three Great Sect Castles are rumored to rise beyond the ridge in the coming age...',
  },
  {
    id: 'npc_instructor_qin',
    name: 'DRILLMASTER QIN TIESHOU',
    title: 'Practice Yard Instructor',
    villageId: 'cloudMistOutpost',
    role: 'scholar',
    seal: '武',
    x: -69.5,
    z: -61.8,
    yaw: -0.8,
    heightScale: 1.1,
    robeHex: 0x3c4a36,
    trimHex: 0xdca83b,
    skinHex: 0xcfa680,
    hat: 'headband',
    prop: 'broomStaff',
    dialogue:
      'Watch your footing on the timber dummies! Hold Heavy Attack or unleash Eight-Trigram Qi Palm while barehanded to blast foes backward.',
    rumor: 'Master Zenkō sits atop Golden Ginkgo Summit to the west—his staff shockwaves split granite.',
  },
  {
    id: 'npc_guard_wei',
    name: 'OUTPOST CAPTAIN WEI JIN',
    title: 'South Gate Commander',
    villageId: 'cloudMistOutpost',
    role: 'guard',
    seal: '守',
    x: -81.2,
    z: -34.2,
    yaw: 0,
    heightScale: 1.11,
    robeHex: 0x242c38,
    trimHex: 0x3b86e6,
    skinHex: 0xd2aa84,
    hat: 'guardHelm',
    prop: 'polearm',
    dialogue:
      'Halt—ah, a Wayfarer of the Ink Blade! Pass freely. No cultist or dire wolf breaches Cloud-Mist Outpost on my watch.',
    rumor: 'Obsidian Hellhounds and Blood Acolytes patrol the road northwest toward the Demon Altar.',
  },
  {
    id: 'npc_guard_luo',
    name: 'WALL WATCHER LUO YAN',
    title: 'Highland Lookout',
    villageId: 'cloudMistOutpost',
    role: 'guard',
    seal: '哨',
    x: -74.8,
    z: -34.2,
    yaw: 0,
    heightScale: 1.07,
    robeHex: 0x2a3342,
    trimHex: 0xd93036,
    skinHex: 0xdab490,
    hat: 'guardHelm',
    prop: 'polearm',
    dialogue:
      'You can climb sheer cliff faces by walking or leaping with [V] into rock walls—just mind your Sha-Chi gauge!',
    rumor: 'Storm Hawks and Moss-Back Stone Kirins nest on the high ledges north of here.',
  },
  {
    id: 'npc_herb_ye',
    name: 'FORAGER YE LING',
    title: 'Alpine Ginseng Picker',
    villageId: 'cloudMistOutpost',
    role: 'herbalist',
    seal: '参',
    x: -73.8,
    z: -44.2,
    yaw: -1.3,
    heightScale: 0.91,
    robeHex: 0x4b7844,
    trimHex: 0xffd25a,
    skinHex: 0xebd0b6,
    hat: 'strawHat',
    prop: 'herbBasket',
    dialogue:
      'Golden Ginkgo leaves hide thousand-year ginseng roots—and furious Grizzly Bears! Drink a Gale-Step Pill if you need to outrun them.',
    rumor: 'Jade Terracotta Guardians march near the Jade Dragon Cataract to the north.',
  },
  {
    id: 'npc_herb_he',
    name: 'APPRENTICE HE QIU',
    title: 'Herb Mortar Mixer',
    villageId: 'cloudMistOutpost',
    role: 'herbalist',
    seal: '研',
    x: -66.8,
    z: -48.6,
    yaw: -2.0,
    heightScale: 0.9,
    robeHex: 0x2a7a68,
    trimHex: 0xf4ebd0,
    skinHex: 0xeed4bc,
    hat: 'bunPin',
    prop: 'gourdSatchel',
    dialogue:
      'Sage Gu makes me grind cinnabar for six hours a day! Still, one Xue-Sha Dan turns a novice into a whirlwind of crimson blades.',
    rumor: 'Try pairing Crimson Fury Pill with the Blood-Cleaver Fang Talisman for devastating execution combos.',
  },
  {
    id: 'npc_scout_du',
    name: 'PATHFINDER DU FENG',
    title: 'Mountain Courier',
    villageId: 'cloudMistOutpost',
    role: 'townsfolk',
    seal: '迅',
    x: -83.4,
    z: -53.4,
    yaw: 1.4,
    heightScale: 1.0,
    robeHex: 0x425848,
    trimHex: 0xe69838,
    skinHex: 0xd4ae8a,
    hat: 'hood',
    prop: 'swordSheath',
    dialogue:
      'From Cloud-Mist Outpost you can Fast Travel back to Blossom-Creek, the Wayfarer Shrine, or any Boss Landmark via [M]!',
    rumor: 'A Lightning Xiezhi beast prowls the rocky slope southwest of the Golden Summit.',
  },
  {
    id: 'npc_monk_kong',
    name: 'PILGRIM MONK KONG MING',
    title: 'Traveling Chan Monk',
    villageId: 'cloudMistOutpost',
    role: 'townsfolk',
    seal: '禅',
    x: -74.6,
    z: -57.8,
    yaw: -0.5,
    heightScale: 1.03,
    robeHex: 0xc27824,
    trimHex: 0x8a241c,
    skinHex: 0xdfb996,
    hat: 'elderBun',
    prop: 'broomStaff',
    dialogue:
      'Amitabha. Strength without stillness snaps like dry bamboo; stillness without strength bends to every storm. Cultivate both with [K].',
    rumor: 'Even after vanquishing the Sovereign, the cycle turns anew in New Game+ with richer rewards.',
  },
];

/**
 * M22: Clean Orthogonal Street Waypoints & Animated Work Stations inside the 112m x 96m Rectangular Murim Towns!
 * Zero building collisions: N-S Avenue (dx = -3.4..+3.4), E-W Market Street (dz = -3.4..+3.4),
 * Forge Frontage (dx = +12.5, dz = -7.5), Stables (dx = -13.5, dz = +8.5), Apothecary (dx = +14, dz = +8.5), Teahouse (dx = -14, dz = -8.5).
 */
function buildNpcRoutineForTown(def, cx, cz) {
  const role = def.role || 'townsfolk';
  const idHash = def.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const lane = (idHash % 3) - 1; // -1, 0, +1 lane offset inside 10m-wide streets

  // Station-bound artisans & service keepers perform active animated work loops at their storefronts!
  if (role === 'blacksmith') {
    return {
      mode: 'work',
      workType: 'hammer',
      home: [cx + 11.4, cz - 8.4],
      yaw: 0.7,
      waypoints: [],
    };
  }
  if (role === 'alchemist') {
    return {
      mode: 'work',
      workType: 'grind',
      home: [cx + 15.0, cz + 9.2],
      yaw: Math.PI,
      waypoints: [],
    };
  }
  if (role === 'stablemaster') {
    return {
      mode: 'work',
      workType: 'sweep',
      home: [cx - 15.0, cz + 9.2],
      yaw: Math.PI,
      waypoints: [],
    };
  }
  if (role === 'innkeeper') {
    return {
      mode: 'work',
      workType: 'pour',
      home: [cx - 15.0, cz - 8.8],
      yaw: 0,
      waypoints: [],
    };
  }
  if (role === 'elder') {
    return {
      mode: 'patrol',
      workType: 'gesture',
      speed: 1.55,
      home: [cx + 3.4, cz + 5.2],
      yaw: Math.PI,
      waypoints: [
        [cx + 3.4, cz + 5.2],
        [cx + 3.4, cz + 18.0],
        [cx - 3.4, cz + 18.0],
        [cx - 3.4, cz + 5.2],
      ],
    };
  }
  if (role === 'guard') {
    // Guards march purposefully along the orthogonal N-S & E-W Gate Avenues in pairs!
    const isNS = idHash % 2 === 0;
    const side = idHash % 4 < 2 ? 1 : -1;
    if (isNS) {
      return {
        mode: 'patrol',
        workType: 'salute',
        speed: 2.35,
        home: [cx + side * 3.4, cz - 38],
        yaw: 0,
        waypoints: [
          [cx + side * 3.4, cz - 42],
          [cx + side * 3.4, cz - 6],
          [cx + side * 3.4, cz + 42],
          [cx + side * 3.4, cz + 6],
        ],
      };
    }
    return {
      mode: 'patrol',
      workType: 'salute',
      speed: 2.35,
      home: [cx - 42, cz + side * 3.4],
      yaw: Math.PI * 0.5,
      waypoints: [
        [cx - 46, cz + side * 3.4],
        [cx - 6, cz + side * 3.4],
        [cx + 46, cz + side * 3.4],
        [cx + 6, cz + side * 3.4],
      ],
    };
  }
  if (role === 'martial' || def.prop === 'swordSheath') {
    // Martial instructors & wandering swordsmen practice active strikes along the East/NE courtyard!
    return {
      mode: 'work',
      workType: 'kata',
      home: [cx + 36.5, cz - 8.4],
      yaw: 0,
      waypoints: [],
    };
  }

  // Merchants, Scholars, Herbalists & Townsfolk walk multi-waypoint shopping/strolling loops along the sandy streets!
  const loopVariant = idHash % 4;
  if (loopVariant === 0) {
    // Market Street East-West Loop stopping by stalls
    const lz = lane * 2.2;
    return {
      mode: 'patrol',
      workType: 'inspect',
      speed: 1.75 + (idHash % 3) * 0.18,
      home: [cx - 26, cz + lz],
      yaw: Math.PI * 0.5,
      waypoints: [
        [cx - 32, cz + lz],
        [cx - 10, cz + lz],
        [cx + 12, cz + lz],
        [cx + 32, cz + lz],
        [cx + 12, cz - lz],
        [cx - 10, cz - lz],
      ],
    };
  }
  if (loopVariant === 1) {
    // Main Avenue North-South Stroll
    const lx = lane * 2.2;
    return {
      mode: 'patrol',
      workType: 'inspect',
      speed: 1.7 + (idHash % 3) * 0.16,
      home: [cx + lx, cz - 26],
      yaw: 0,
      waypoints: [
        [cx + lx, cz - 34],
        [cx + lx, cz - 8],
        [cx + lx, cz + 14],
        [cx + lx, cz + 34],
        [cx - lx, cz + 12],
        [cx - lx, cz - 10],
      ],
    };
  }
  if (loopVariant === 2) {
    // Crossroads Square Market Walk (stopping at all 4 stalls!)
    return {
      mode: 'patrol',
      workType: 'gesture',
      speed: 1.85,
      home: [cx - 8.5, cz - 3.6],
      yaw: Math.PI * 0.5,
      waypoints: [
        [cx - 22, cz - 3.6],
        [cx - 8, cz - 3.6],
        [cx + 8, cz - 3.6],
        [cx + 22, cz - 3.6],
        [cx + 22, cz + 3.6],
        [cx + 8, cz + 3.6],
        [cx - 8, cz + 3.6],
        [cx - 22, cz + 3.6],
      ],
    };
  }
  // L-shaped Main Avenue -> East Market Street errand loop
  return {
    mode: 'patrol',
    workType: 'inspect',
    speed: 1.9,
    home: [cx + 2.8, cz + 26],
    yaw: Math.PI,
    waypoints: [
      [cx + 2.8, cz + 30],
      [cx + 2.8, cz + 3.2],
      [cx + 28, cz + 3.2],
      [cx + 28, cz - 3.2],
      [cx - 2.8, cz - 3.2],
      [cx - 2.8, cz - 28],
      [cx - 2.8, cz + 3.2],
    ],
  };
}

export class VillageNPC {
  constructor(def) {
    this.def = def;
    this.id = def.id;
    this.name = def.name;
    this.title = def.title;
    this.role = def.role;
    this.villageId = def.villageId;
    this.animTime = Math.random() * 10;

    // M22: Place NPCs cleanly onto rectangular town avenues/stations with active daily routines!
    const village = VILLAGES.find((v) => v.id === def.villageId);
    const cx = village ? village.x : def.x;
    const cz = village ? village.z : def.z;
    this.routine = buildNpcRoutineForTown(def, cx, cz);

    const startX = this.routine.home[0];
    const startZ = this.routine.home[1];
    this.baseYaw = this.routine.yaw ?? def.yaw ?? 0;
    this.currentYaw = this.baseYaw;
    this.waypointIdx = 0;
    this.pauseTimer = this.routine.mode === 'patrol' ? Math.random() * 2.4 : 0;
    this.isWalking = false;

    const y = getTerrainHeight(startX, startZ);
    this.position = new THREE.Vector3(startX, y, startZ);

    this.root = new THREE.Group();
    this.root.position.copy(this.position);
    this.root.rotation.y = this.baseYaw;

    this.leftArmPivot = null;
    this.rightArmPivot = null;
    this.leftLegPivot = null;
    this.rightLegPivot = null;

    this._buildVisualRig(def);
    applyInkOutline(this.root, { thickness: 0.018 });
  }

  _buildVisualRig(d) {
    // M21/M22: Match Player Heroic Height (~1.22x) with Articulated Limbs for Active Daily Routines!
    const sc = (d.heightScale || 1.0) * 1.22;
    this.bodyGroup = new THREE.Group();
    this.bodyGroup.scale.setScalar(sc);
    this.root.add(this.bodyGroup);

    const robeMat = new THREE.MeshStandardMaterial({
      color: d.robeHex,
      roughness: 0.72,
      metalness: 0.08,
    });
    robeMat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `vec3 vDir = normalize(vViewPosition);
         float rim = pow(1.0 - max(dot(normalize(normal), vDir), 0.0), 3.0);
         gl_FragColor.rgb += vec3(0.22, 0.24, 0.28) * rim * 0.45;
         #include <dithering_fragment>`
      );
    };
    const trimMat = new THREE.MeshStandardMaterial({ color: d.trimHex, roughness: 0.48, metalness: 0.26 });
    const skinMat = new THREE.MeshStandardMaterial({ color: d.skinHex, roughness: 0.62 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1b1e26, roughness: 0.82 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x624024, roughness: 0.8 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x9aa4b2, roughness: 0.34, metalness: 0.78 });

    // Articulated Hip Leg Pivots (boots, calves & flared pleated hakama trouser legs!)
    [-1, 1].forEach((side) => {
      const legPivot = new THREE.Group();
      legPivot.position.set(side * 0.125, 0.78, 0);

      const hakamaLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.155, 0.44, 8), robeMat);
      hakamaLeg.position.y = -0.2;
      hakamaLeg.castShadow = true;
      const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.056, 0.36, 8), darkMat);
      calf.position.y = -0.5;
      calf.castShadow = true;
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.22), darkMat);
      boot.position.set(0, -0.72, 0.03);
      boot.castShadow = true;

      legPivot.add(hakamaLeg, calf, boot);
      this.bodyGroup.add(legPivot);
      if (side < 0) this.leftLegPivot = legPivot;
      else this.rightLegPivot = legPivot;
    });

    // Front & back pleated hakama skirt panels over pelvis
    const lowerSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.31, 0.42, 10), robeMat);
    lowerSkirt.scale.set(1.08, 1.0, 0.84);
    lowerSkirt.position.y = 0.7;
    lowerSkirt.castShadow = true;
    this.bodyGroup.add(lowerSkirt);

    // Layered Waist Sash (Obi) + hanging knot ribbons
    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.235, 0.15, 10), trimMat);
    sash.scale.set(1.08, 1.0, 0.86);
    sash.position.y = 0.89;
    this.bodyGroup.add(sash);
    [-0.08, 0.08].forEach((tx, idx) => {
      const tassel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.025), trimMat);
      tassel.position.set(tx, 0.72, 0.19);
      tassel.rotation.z = idx === 0 ? 0.12 : -0.12;
      this.bodyGroup.add(tassel);
    });

    // Sculpted V-Tapered Haori Upper Chest & Crossed Collar Lapels
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.19, 0.58, 10), robeMat);
    torso.scale.set(1.12, 1.0, 0.84);
    torso.position.y = 1.21;
    torso.castShadow = true;
    this.bodyGroup.add(torso);

    [-1, 1].forEach((side) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.42, 0.035), trimMat);
      lapel.position.set(side * 0.075, 1.24, 0.195);
      lapel.rotation.z = side * 0.28;
      this.bodyGroup.add(lapel);
    });

    // Articulated Shoulder Pivots (Deltoids, Upper Arms, Forearm Bracers & Hands)
    [-1, 1].forEach((side) => {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * 0.31, 1.42, 0);

      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 7), robeMat);
      shoulder.scale.set(1.1, 0.9, 1.0);
      shoulder.castShadow = true;

      const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.3, 8), robeMat);
      upperArm.position.set(side * 0.02, -0.17, 0.02);
      upperArm.rotation.z = side * 0.1;
      upperArm.castShadow = true;

      const bracer = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.058, 0.26, 8), darkMat);
      bracer.position.set(side * 0.04, -0.39, 0.08);
      bracer.rotation.x = -0.32;
      bracer.castShadow = true;

      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.015, 6, 12), trimMat);
      cuff.rotation.x = Math.PI * 0.5;
      cuff.position.set(side * 0.04, -0.3, 0.05);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.056, 7, 7), skinMat);
      hand.position.set(side * 0.05, -0.52, 0.14);

      armPivot.add(shoulder, upperArm, bracer, cuff, hand);
      this.bodyGroup.add(armPivot);
      if (side < 0) this.leftArmPivot = armPivot;
      else this.rightArmPivot = armPivot;
    });

    // Neck + Articulated Head Group with Eyes & Expressive Eyebrows
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.08, 0.12, 8), skinMat);
    neck.position.y = 1.52;
    this.bodyGroup.add(neck);

    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 1.56, 0);
    this.bodyGroup.add(this.headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 10, 10), skinMat);
    head.position.y = 0.09;
    head.castShadow = true;
    this.headGroup.add(head);

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x14161e });
    const browMat = new THREE.MeshBasicMaterial({ color: d.role === 'elder' ? 0xdad6ce : 0x1c1a18 });
    [-1, 1].forEach((side) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), eyeMat);
      eye.position.set(side * 0.052, 0.095, 0.142);
      eye.userData.skipInkOutline = true;
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.014, 0.016), browMat);
      brow.position.set(side * 0.052, 0.132, 0.142);
      brow.rotation.z = -side * 0.12;
      brow.userData.skipInkOutline = true;
      this.headGroup.add(eye, brow);
    });

    // Optional Elder / Blacksmith beard
    if (d.beard) {
      const beardMat = new THREE.MeshStandardMaterial({
        color: d.role === 'elder' ? 0xe8e4dc : 0x262426,
        roughness: 0.85,
      });
      const beard = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 6), beardMat);
      beard.position.set(0, -0.05, 0.11);
      beard.rotation.x = Math.PI;
      this.headGroup.add(beard);
    }

    // Varied Headgear / Hairstyles
    if (d.hat === 'strawHat') {
      const brim = new THREE.Mesh(
        new THREE.ConeGeometry(0.42, 0.18, 12),
        new THREE.MeshStandardMaterial({ color: 0xc9a864, roughness: 0.85 })
      );
      brim.position.y = 0.24;
      this.headGroup.add(brim);
    } else if (d.hat === 'scholarCap') {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.24), darkMat);
      cap.position.y = 0.24;
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.26), trimMat);
      band.position.y = 0.19;
      this.headGroup.add(cap, band);
    } else if (d.hat === 'guardHelm') {
      const helm = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.22, 10), metalMat);
      helm.position.y = 0.23;
      const plume = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 6), trimMat);
      plume.position.y = 0.38;
      this.headGroup.add(helm, plume);
    } else if (d.hat === 'merchantCap') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), trimMat);
      cap.position.y = 0.11;
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), darkMat);
      knot.position.y = 0.29;
      this.headGroup.add(cap, knot);
    } else if (d.hat === 'bunPin') {
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.165, 9, 8), darkMat);
      hair.position.set(0, 0.12, -0.02);
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), darkMat);
      bun.position.set(0, 0.27, -0.04);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.32, 6), trimMat);
      pin.rotation.z = Math.PI * 0.45;
      pin.position.set(0, 0.27, -0.04);
      this.headGroup.add(hair, bun, pin);
    } else if (d.hat === 'hood') {
      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.34, 8), robeMat);
      hood.position.set(0, 0.2, -0.04);
      hood.rotation.x = -0.22;
      this.headGroup.add(hood);
    } else if (d.hat === 'headband') {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.022, 6, 14), trimMat);
      band.rotation.x = Math.PI * 0.5;
      band.position.y = 0.15;
      this.headGroup.add(band);
    } else {
      // elderBun
      const bun = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 8, 8),
        new THREE.MeshStandardMaterial({ color: d.role === 'elder' ? 0xdcd8d0 : 0x222228 })
      );
      bun.position.set(0, 0.26, -0.02);
      this.headGroup.add(bun);
    }

    // Role-Specific Handheld / Back Props
    if (d.prop === 'hammer') {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.62, 6), woodMat);
      shaft.position.set(0.34, 1.05, 0.22);
      shaft.rotation.x = 0.6;
      const headM = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.24), metalMat);
      headM.position.set(0.34, 1.3, 0.38);
      this.bodyGroup.add(shaft, headM);
    } else if (d.prop === 'polearm') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 2.25, 6), woodMat);
      pole.position.set(0.38, 1.12, 0.14);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.36, 4), metalMat);
      tip.position.set(0.38, 2.38, 0.14);
      this.bodyGroup.add(pole, tip);
    } else if (d.prop === 'broomStaff') {
      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 1.85, 6), woodMat);
      staff.position.set(0.38, 0.92, 0.12);
      staff.rotation.z = -0.06;
      this.bodyGroup.add(staff);
    } else if (d.prop === 'gourdSatchel') {
      const gourd = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0x36b888, roughness: 0.45 })
      );
      gourd.position.set(-0.26, 0.85, 0.12);
      gourd.scale.set(0.85, 1.3, 0.85);
      this.bodyGroup.add(gourd);
    } else if (d.prop === 'herbBasket') {
      const basket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.18, 0.46, 8),
        new THREE.MeshStandardMaterial({ color: 0xb88c4a, roughness: 0.88 })
      );
      basket.position.set(0, 1.18, -0.28);
      const herbs = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.18, 0),
        new THREE.MeshStandardMaterial({ color: 0x3ca856, roughness: 0.8 })
      );
      herbs.position.set(0, 1.46, -0.28);
      this.bodyGroup.add(basket, herbs);
    } else if (d.prop === 'merchantPack') {
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.28), woodMat);
      pack.position.set(0, 1.18, -0.28);
      this.bodyGroup.add(pack);
    } else if (d.prop === 'scroll') {
      const scroll = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.44, 8),
        new THREE.MeshStandardMaterial({ color: 0xf2e8d4, roughness: 0.7 })
      );
      scroll.position.set(0.3, 0.98, 0.22);
      scroll.rotation.z = 0.45;
      this.bodyGroup.add(scroll);
    } else if (d.prop === 'lantern') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.85, 6), woodMat);
      pole.position.set(0.36, 1.18, 0.2);
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffc666 })
      );
      orb.position.set(0.36, 1.54, 0.34);
      orb.userData.skipInkOutline = true;
      this.bodyGroup.add(pole, orb);
    } else if (d.prop === 'teapot') {
      const pot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), trimMat);
      pot.position.set(0.28, 0.94, 0.24);
      this.bodyGroup.add(pot);
    } else if (d.prop === 'swordSheath') {
      const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.022, 0.96, 6), darkMat);
      sheath.position.set(-0.24, 0.88, -0.05);
      sheath.rotation.x = 0.65;
      this.bodyGroup.add(sheath);
    }

    // Subtle floating service emblem above key interactive vendors
    if (['blacksmith', 'alchemist', 'merchant', 'stablemaster', 'innkeeper', 'elder'].includes(d.role)) {
      const markerCol =
        d.role === 'blacksmith'
          ? 0xff7838
          : d.role === 'alchemist'
            ? 0x38e09e
            : d.role === 'stablemaster'
              ? 0xf0c248
              : d.role === 'innkeeper'
                ? 0xff6b88
                : d.role === 'merchant'
                  ? 0xa87cff
                  : 0xf4d464;
      this.serviceOrb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.13, 0),
        new THREE.MeshBasicMaterial({ color: markerCol, transparent: true, opacity: 0.9 })
      );
      this.serviceOrb.position.set(0, 2.25, 0);
      this.serviceOrb.userData.skipInkOutline = true;
      this.bodyGroup.add(this.serviceOrb);
    }
  }

  update(dt, playerPos) {
    this.animTime += dt;

    // Distance cull distant towns so 30 active NPCs cost ~0ms when exploring far away!
    let distToPlayerSq = Infinity;
    let dxP = 0;
    let dzP = 0;
    if (playerPos) {
      dxP = playerPos.x - this.position.x;
      dzP = playerPos.z - this.position.z;
      distToPlayerSq = dxP * dxP + dzP * dzP;
    }
    if (distToPlayerSq > 165 * 165) return;

    const playerClose = distToPlayerSq < 4.5 * 4.5;
    let targetYaw = this.baseYaw;
    this.isWalking = false;

    // 1. Multi-Waypoint Street Patrol / Shopping / Guard Loop (pauses cleanly when player talks!)
    if (this.routine && this.routine.mode === 'patrol' && this.routine.waypoints.length >= 2) {
      if (playerClose) {
        targetYaw = Math.atan2(dxP, dzP);
      } else if (this.pauseTimer > 0) {
        this.pauseTimer = Math.max(0, this.pauseTimer - dt);
        targetYaw = this.currentYaw;
      } else {
        const wp = this.routine.waypoints[this.waypointIdx % this.routine.waypoints.length];
        const dx = wp[0] - this.position.x;
        const dz = wp[1] - this.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.75) {
          this.waypointIdx = (this.waypointIdx + 1) % this.routine.waypoints.length;
          // Pause briefly at market stalls / intersections to inspect, bow or gesture!
          this.pauseTimer = this.role === 'guard' ? 1.0 + (this.waypointIdx % 2) * 0.6 : 2.1 + (this.waypointIdx % 3) * 0.7;
          targetYaw = this.currentYaw;
        } else {
          const spd = this.routine.speed || 1.8;
          this.position.x += (dx / dist) * spd * dt;
          this.position.z += (dz / dist) * spd * dt;
          this.position.y = getTerrainHeight(this.position.x, this.position.z);
          this.root.position.copy(this.position);
          targetYaw = Math.atan2(dx, dz);
          this.isWalking = true;
        }
      }
    } else if (distToPlayerSq < 8.0 * 8.0) {
      targetYaw = Math.atan2(dxP, dzP);
    }

    // Smooth yaw turn
    let diff = targetYaw - this.currentYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.currentYaw += diff * Math.min(1, dt * 6.0);
    this.root.rotation.y = this.currentYaw;

    // 2. Articulated Walk Stride vs Active Station Work Loop Animations!
    const t = this.animTime;
    if (this.isWalking) {
      const stride = Math.sin(t * 6.8);
      this.bodyGroup.position.y = Math.abs(stride) * 0.045;
      this.bodyGroup.rotation.z = stride * 0.035;
      if (this.leftLegPivot) this.leftLegPivot.rotation.x = stride * 0.42;
      if (this.rightLegPivot) this.rightLegPivot.rotation.x = -stride * 0.42;
      if (this.leftArmPivot) this.leftArmPivot.rotation.x = -stride * 0.34;
      if (this.rightArmPivot) this.rightArmPivot.rotation.x = stride * 0.34;
      if (this.headGroup) this.headGroup.rotation.y = Math.sin(t * 1.4) * 0.14;
    } else {
      // Reset legs smoothly to standing stance
      if (this.leftLegPivot) this.leftLegPivot.rotation.x *= Math.exp(-10 * dt);
      if (this.rightLegPivot) this.rightLegPivot.rotation.x *= Math.exp(-10 * dt);
      this.bodyGroup.position.y = Math.sin(t * 2.2) * 0.02;

      const wt = this.routine ? this.routine.workType : 'inspect';
      if (playerClose) {
        // Polite greeting nod / attentive posture when player approaches to speak!
        this.bodyGroup.rotation.z = 0;
        if (this.rightArmPivot) this.rightArmPivot.rotation.x = -0.35 + Math.sin(t * 2.4) * 0.06;
        if (this.leftArmPivot) this.leftArmPivot.rotation.x = -0.22;
        if (this.headGroup) this.headGroup.rotation.x = Math.sin(t * 2.0) * 0.06;
      } else if (wt === 'hammer') {
        // Master Blacksmith rhythmic anvil hammering strike!
        const strike = Math.pow(Math.max(0, Math.sin(t * 4.6)), 3);
        if (this.rightArmPivot) this.rightArmPivot.rotation.x = -1.45 + strike * 1.65;
        if (this.leftArmPivot) this.leftArmPivot.rotation.x = -0.55;
        this.bodyGroup.rotation.x = strike * 0.12;
      } else if (wt === 'grind') {
        // Apothecary rhythmic herb grinding & elixir mixing
        if (this.rightArmPivot) {
          this.rightArmPivot.rotation.x = -0.78 + Math.sin(t * 5.2) * 0.18;
          this.rightArmPivot.rotation.z = Math.cos(t * 5.2) * 0.14;
        }
        if (this.leftArmPivot) this.leftArmPivot.rotation.x = -0.68;
      } else if (wt === 'kata') {
        // Martial Instructor demonstrating rhythmic open-palm & punch forms!
        const wave = Math.sin(t * 3.8);
        if (this.rightArmPivot) this.rightArmPivot.rotation.x = -0.8 + wave * 0.72;
        if (this.leftArmPivot) this.leftArmPivot.rotation.x = -0.8 - wave * 0.72;
        this.bodyGroup.rotation.y = wave * 0.22;
      } else if (wt === 'sweep' || wt === 'pour') {
        // Stablemaster sweeping hay / Innkeeper pouring tea
        const sw = Math.sin(t * 3.2);
        if (this.rightArmPivot) this.rightArmPivot.rotation.x = -0.65 + sw * 0.28;
        if (this.leftArmPivot) this.leftArmPivot.rotation.x = -0.5 - sw * 0.22;
        this.bodyGroup.rotation.z = sw * 0.04;
      } else {
        // Inspecting stalls / greeting & gesturing along the street
        const g = Math.sin(t * 2.6);
        if (this.rightArmPivot) this.rightArmPivot.rotation.x = -0.4 + Math.max(0, g) * 0.35;
        if (this.leftArmPivot) this.leftArmPivot.rotation.x = -0.15;
        if (this.headGroup) this.headGroup.rotation.y = Math.sin(t * 1.7) * 0.24;
      }
    }

    if (this.serviceOrb) {
      this.serviceOrb.position.y = 2.25 + Math.sin(t * 2.8) * 0.08;
      this.serviceOrb.rotation.y += dt * 1.8;
    }
  }
}
