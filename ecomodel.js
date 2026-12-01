// EcoBuild ecosystem model: food webs, populations, disturbance cards, predictions.
// Used by the Ecosystem Builder (the "3 · Model" tab) and copied into every downloaded ecosystem,
// so the model also runs in the class gallery and in a VR headset.
// Everything a student sees in the model comes from the rules in sections 1 to 4. Change those to change the science.
(function ECOMODEL_FACTORY() {
  if (window.ECOMODEL && window.ECOMODEL.simulate) return;
  var M = window.ECOMODEL = {};
  M.source = '(' + ECOMODEL_FACTORY.toString() + ')();';
  M.changed = function () {};

  // ======================================================================
  // 1. FOOD GROUPS AND ORGANISM DATA
  // ======================================================================
  // Every organism belongs to a food group ("is") and eats from food groups ("eats").
  // A link appears when one organism eats a group another organism belongs to.
  var GROUPS = [
    ['G', 'Grasses & small plants', '🌾'], ['L', 'Leaves, twigs & bark', '🍃'], ['S', 'Seeds & nuts', '🌰'],
    ['F', 'Fruit, flowers & nectar', '🌸'], ['A', 'Water plants & algae', '🪷'], ['K', 'Plankton (tiny water life)', '🫧'],
    ['I', 'Insects, spiders & bugs', '🐞'], ['W', 'Worms & snails', '🪱'], ['C', 'Crabs, shrimp, squid & jellies', '🦀'],
    ['Y', 'Coral', '🪸'], ['X', 'Fish', '🐟'], ['R', 'Frogs, lizards, snakes & turtles', '🐸'], ['B', 'Birds & eggs', '🐦'],
    ['M', 'Small mammals', '🐁'], ['H', 'Large plant-eating mammals', '🦌'], ['N', 'Seals, whales & dolphins', '🦭'],
    ['P', 'Predators (hunters)', '🐺'], ['D', 'Dead plants, animals & waste', '🍂']
  ];
  var GNAME = {}; GROUPS.forEach(function (g) { GNAME[g[0]] = g; });
  // Food that is always there, even if nobody placed it: plankton drifts in with the water.
  var BACKGROUND = { K: true };

  // name: 'is/eats'.  Producers have no "eats"; decomposers eat D (dead things).
  var DIET = {
    // ---- plants and other producers ----
    'Deciduous tree': 'LS/', 'Evergreen tree': 'LS/', 'Palm tree': 'LF/', 'Cactus': 'LF/', 'Bamboo': 'L/', 'Grass': 'GS/', 'Fern': 'G/',
    'Clover': 'GF/', 'Seedling': 'G/', 'Sunflower': 'GSF/', 'Wildflower': 'GF/', 'Blossom': 'F/', 'Hibiscus': 'LF/', 'Tulip': 'GF/',
    'Hyacinth': 'GF/', 'Lotus': 'A/', 'Corn': 'GS/', 'Red oak': 'LS/', 'Sugar maple': 'LS/', 'Eastern white pine': 'LS/',
    'Christmas fern': 'G/', 'White trillium': 'GF/', 'Kapok tree': 'LF/', 'Strangler fig': 'LF/', 'Açaí palm': 'LF/', 'Philodendron': 'L/',
    'Cattleya orchid': 'F/', 'Big bluestem': 'GS/', 'Switchgrass': 'GS/', 'Purple coneflower': 'GSF/', 'Common sunflower': 'GSF/',
    'Bur oak': 'LS/', 'Saguaro': 'LF/', 'Engelmann prickly pear': 'LF/', 'Ocotillo': 'LF/', 'Creosote bush': 'L/', 'Blue palo verde': 'LS/',
    'Desert marigold': 'GF/', 'Arctic willow': 'L/', 'Arctic cottongrass': 'G/', 'Purple saxifrage': 'GF/', 'Broadleaf cattail': 'AG/',
    'Bald cypress': 'LS/', 'Pickerelweed': 'A/', 'American lotus': 'A/', 'Common duckweed': 'A/', 'Paddle weed seagrass': 'A/',
    'Lodgepole pine': 'LS/', 'Quaking aspen': 'L/', 'Big sagebrush': 'L/', 'Fireweed': 'GF/', 'Subalpine fir': 'L/', 'Engelmann spruce': 'LS/',
    'Narrowleaf cottonwood': 'L/', 'Arrowleaf balsamroot': 'GF/', 'Silvery lupine': 'GF/', 'Geyer willow': 'L/', 'Giant sequoia': 'L/',
    'Ponderosa pine': 'LS/', 'California black oak': 'LS/', 'Pacific dogwood': 'LF/', 'Greenleaf manzanita': 'LF/',
    "Leichtlin's mariposa lily": 'GF/', 'Two-needle pinyon': 'LS/', 'Utah juniper': 'LF/', 'Banana yucca': 'LF/', 'Lechuguilla': 'L/',
    'Texas madrone': 'LF/', 'Big Bend bluebonnet': 'GF/', 'Sawgrass': 'AG/', 'Red mangrove': 'AL/', 'Cabbage palm': 'LF/',
    'Fragrant water lily': 'A/', 'Eastern hemlock': 'L/', 'Tulip tree': 'LF/', 'Rosebay rhododendron': 'L/', 'Mountain laurel': 'L/',
    "Pink lady's slipper": 'F/', 'Fremont cottonwood': 'L/', 'Blackbrush': 'L/', 'Sacred datura': 'F/',
    'Reindeer lichen': 'G/', 'Biological soil crust': '/', 'Heat-loving bacteria (thermophiles)': '/',
    // ---- decomposers ----
    'Mushroom': '/D', 'Honey mushroom': '/D', 'Bacteria': '/D', 'Earthworm': 'W/D',
    // ---- land animals ----
    'Deer': 'H/GLSF', 'Bear': 'P/FSLXMH', 'Wolf': 'P/HM', 'Fox': 'P/MBRF', 'Rabbit': 'M/GL', 'Squirrel': 'M/SF', 'Hedgehog': 'M/IW',
    'Raccoon': 'M/FSIWXRB', 'Skunk': 'M/IWMF', 'Beaver': 'M/LA', 'Badger': 'P/MR', 'Mouse': 'M/SGFI', 'Bison': 'H/G', 'Camel': 'H/GL',
    'Lion': 'P/H', 'Tiger': 'P/HM', 'Leopard': 'P/HMB', 'Zebra': 'H/G', 'Giraffe': 'H/L', 'Elephant': 'H/GLF', 'Rhinoceros': 'H/GL',
    'Hippopotamus': 'H/GA', 'Kangaroo': 'H/G', 'Monkey': 'M/FLIS', 'Gorilla': 'H/LF', 'Sloth': 'M/L', 'Polar bear': 'P/NXB',
    'Penguin': 'B/XC', 'Owl': 'P/MB', 'Eagle': 'P/XMB', 'Songbird': 'B/ISF', 'Parrot': 'B/SF', 'Duck': 'B/AIWS', 'Swan': 'B/AG',
    'Flamingo': 'B/KW', 'Bat': 'M/I', 'Frog': 'R/IW', 'Snake': 'R/MBR', 'Lizard': 'R/I', 'Turtle': 'R/AIWG', 'Alligator': 'P/XRBMH',
    'Bee': 'I/F', 'Butterfly': 'I/F', 'Caterpillar': 'I/L', 'Ladybug': 'I/I', 'Ant': 'I/SFID', 'Beetle': 'I/LDG', 'Cricket': 'I/GL',
    'Spider': 'I/I', 'Scorpion': 'I/I', 'Snail': 'W/GLA',
    'White-tailed deer': 'H/GLSF', 'American black bear': 'P/FSGXM', 'Red fox': 'P/MBRF', 'Eastern gray squirrel': 'M/SF',
    'Striped skunk': 'M/IWMF', 'Wild turkey': 'B/SIFG', 'Great horned owl': 'P/MBR', 'Eastern bluebird': 'B/IF',
    'Eastern box turtle': 'R/IWFG', 'Monarch butterfly': 'I/F', 'Jaguar': 'P/HMRX', 'Brown-throated three-toed sloth': 'M/L',
    'Black spider monkey': 'M/FL', 'Scarlet macaw': 'B/SF', 'Harpy eagle': 'P/MB', 'Red-eyed tree frog': 'R/I',
    'Dyeing poison dart frog': 'R/I', 'Green anaconda': 'P/HMRBX', 'Leafcutter ant': 'I/L', 'Blue morpho butterfly': 'I/F',
    'American bison': 'H/G', 'Pronghorn': 'H/GL', 'Black-tailed prairie dog': 'M/GS', 'Coyote': 'P/MBRFH', 'Swift fox': 'P/MB',
    'American badger': 'P/MR', 'Red-tailed hawk': 'P/MRB', 'Prairie rattlesnake': 'R/MB', 'Differential grasshopper': 'I/G',
    'Gila monster': 'R/BM', 'Western diamondback rattlesnake': 'R/MB', 'Kit fox': 'P/M', 'Collared peccary (javelina)': 'H/LFS',
    'Black-tailed jackrabbit': 'M/GL', "Agassiz's desert tortoise": 'R/GLF', 'Elf owl': 'B/I', 'Lesser long-nosed bat': 'M/F',
    'Arizona bark scorpion': 'I/I', 'Desert tarantula': 'I/IR', 'Caribou': 'H/GL', 'Muskox': 'H/GL', 'Arctic wolf': 'P/HM',
    'Arctic fox': 'P/MBX', 'Arctic hare': 'M/GL', 'Brown lemming': 'M/G', 'Snowy owl': 'P/MB', 'Snow goose': 'B/GA',
    'Ringed seal': 'N/XC', 'American bullfrog': 'R/IRWX', 'Mallard': 'B/AIS', 'Trumpeter swan': 'B/A', 'North American beaver': 'M/LA',
    'North American river otter': 'P/XRC', 'Common snapping turtle': 'R/XRAW', 'American alligator': 'P/XRBMH',
    'Common garter snake': 'R/RWX', 'Northern house mosquito': 'I/F', 'Elk': 'H/GL', 'Mule deer': 'H/GL', 'Gray wolf': 'P/HM',
    'Grizzly bear': 'P/FSGHXM', 'Bald eagle': 'P/XBM', 'Mountain bluebird': 'B/I', 'Moose': 'H/LA', 'Uinta ground squirrel': 'M/GS',
    'American pika': 'M/G', 'Osprey': 'P/X', 'Mountain lion': 'P/HM', 'Western gray squirrel': 'M/S', 'Peregrine falcon': 'P/B',
    'Great gray owl': 'P/M', 'Western bluebird': 'B/IF', 'Sierra Nevada yellow-legged frog': 'R/I', 'Desert bighorn sheep': 'H/GL',
    "Abert's squirrel": 'M/SL', 'Ringtail': 'M/MF', 'Grand Canyon rattlesnake': 'R/MRB', 'Common chuckwalla': 'R/LF', 'Canyon bat': 'M/I',
    'Texas brown tarantula': 'I/I', 'Striped bark scorpion': 'I/I', 'Mexican free-tailed bat': 'M/I', 'American crocodile': 'P/XBMRC',
    'Florida panther': 'P/HM', 'American flamingo': 'B/KW', 'Green anole': 'R/I', 'Florida softshell turtle': 'R/XWI',
    'Florida apple snail': 'W/A', 'Saltmarsh mosquito': 'I/F', 'Barred owl': 'P/MRB', 'Timber rattlesnake': 'R/M',
    'Red-cheeked salamander': 'R/IW', 'Synchronous firefly': 'I/W', 'Desert cottontail': 'M/GL', 'Midget faded rattlesnake': 'R/RM',
    'Common collared lizard': 'R/IR', 'Golden eagle': 'P/MB', 'Red-spotted toad': 'R/I',
    // ---- water life ----
    'Fish': 'X/IKA', 'Tropical fish': 'X/KA', 'Pufferfish': 'X/CYW', 'Shark': 'P/XNCR', 'Whale': 'N/K', 'Dolphin': 'N/XC',
    'Octopus': 'C/CX', 'Squid': 'C/XC', 'Jellyfish': 'C/K', 'Crab': 'C/DAW', 'Lobster': 'C/CWD', 'Shrimp': 'C/KAD', 'Coral': 'Y/K',
    'Otter': 'P/CXW', 'Arctic char': 'X/IXC', 'Largemouth bass': 'X/XRI', 'Staghorn coral': 'Y/K', 'Brain coral': 'Y/K',
    'Clown anemonefish': 'X/KA', 'Blue tang': 'X/A', 'Steephead parrotfish': 'X/AY', 'Stars-and-stripes pufferfish': 'X/CYW',
    'Blacktip reef shark': 'P/XC', 'Green sea turtle': 'R/A', 'Day octopus': 'C/CX', 'Bigfin reef squid': 'C/XC',
    'Moon jellyfish': 'C/K', 'Painted spiny lobster': 'C/CWD', 'Pacific cleaner shrimp': 'C/KD', 'Bottlenose dolphin': 'N/XC',
    'Yellowstone cutthroat trout': 'X/IK', 'Snake River cutthroat trout': 'X/IK', 'Rainbow trout': 'X/IX', 'Humpback chub': 'X/IA',
    'Florida largemouth bass': 'X/XRI', 'Brook trout': 'X/IW',
    // ---- Qatar ----
    'Grey mangrove': 'AL/', 'Coastal dune grass': 'GS/', 'Desert sedge': 'G/', 'Desert broomrape': 'F/', 'Desert panic grass': 'GS/',
    'Qatar bean caper': 'LF/', 'Sea lavender': 'GF/', 'Glasswort': 'G/', 'Swollen-fruit glasswort': 'G/', 'Jointed glasswort': 'G/',
    'Seablite': 'G/', 'Desert thorn': 'LF/', 'Pearl plant': 'L/', 'Desert gourd': 'GF/', 'Narrow-leaved asphodel': 'GF/', 'Bienertia': 'G/',
    'Hawksbill sea turtle': 'R/CY', 'Socotra cormorant': 'B/X', 'Western reef heron': 'B/XC', 'Ghost crab': 'C/DCI', 'Spiny-tailed lizard': 'R/GLF',
    'Fringe-toed lizard': 'R/I', 'Dugong': 'N/A', 'Arabian oryx': 'H/GL', 'Sand gazelle (reem)': 'H/GL', 'Rüppell’s fox': 'P/RIBF',
    'Arabian red fox': 'P/MRBIF', 'Greater flamingo': 'B/KW', 'Grey heron': 'B/XRC', 'Eurasian teal': 'B/AS', 'Mangrove crab': 'C/LD',
    'Arabian pupfish': 'X/AK', 'Khor grass shrimp': 'C/KAD'
  };
  // Things that are not part of the food web (scenery and nonliving factors)
  var NOT_LIVING = /^(rock|log|nest|water source|sunlight|nest with eggs)$/i;

  // For organisms we don't know (uploads, new pictures): guess from words in the name
  var GUESS = [
    [/mushroom|fungus|fungi|mold|bacteria|microbe/, '/D'], [/worm/, 'W/D'], [/snail|slug/, 'W/GLA'],
    [/grass|sedge|reed|rush|clover|moss|lichen|fern|weed/, 'G/'], [/seagrass|algae|kelp|seaweed|duckweed|lily pad|water lily|lotus/, 'A/'],
    [/flower|daisy|lily|aster|bluebonnet|milkweed|goldenrod|rose|orchid|poppy|lupine|thistle/, 'GF/'],
    [/oak|hickory|walnut|pecan|pine|spruce|fir|cedar|juniper/, 'LS/'], [/tree|maple|elm|willow|cottonwood|aspen|birch|palm|mesquite|shrub|bush|vine|ivy|cactus|yucca|agave/, 'L/'],
    [/coral/, 'Y/K'], [/jelly|shrimp|crab|lobster|squid|octopus|krill/, 'C/KD'],
    [/shark/, 'P/XC'], [/whale|dolphin|seal|sea lion|walrus|manatee/, 'N/XC'],
    [/trout|bass|salmon|minnow|catfish|perch|carp|fish|chub|darter|sunfish|gar|eel/, 'X/IX'],
    [/hawk|eagle|falcon|kestrel|osprey|owl|vulture|kite|harrier/, 'P/MRB'],
    [/bird|sparrow|robin|jay|wren|finch|warbler|cardinal|bluebird|crow|raven|woodpecker|hummingbird|chickadee|dove|pigeon|quail|turkey|grackle|mockingbird|roadrunner/, 'B/ISF'],
    [/duck|goose|swan|heron|egret|crane|pelican|gull|ibis|stork|flamingo|loon|grebe/, 'B/AXIW'],
    [/frog|toad|salamander|newt/, 'R/IW'], [/snake|rattler|python|boa|viper|cobra|copperhead|cottonmouth/, 'R/MBR'],
    [/lizard|gecko|iguana|anole|skink|chuckwalla/, 'R/I'], [/turtle|tortoise/, 'R/AGIW'], [/alligator|crocodile|caiman/, 'P/XRBM'],
    [/butterfly|moth|bee|wasp|hornet/, 'I/F'], [/caterpillar|grasshopper|cricket|katydid|aphid|locust/, 'I/GL'],
    [/beetle|ant|termite|fly|mosquito|cicada|dragonfly|ladybug|insect|bug/, 'I/LDI'], [/spider|scorpion|tarantula|centipede/, 'I/I'],
    [/wolf|coyote|mountain lion|cougar|puma|panther|bobcat|lynx|lion|tiger|leopard|jaguar|cheetah|fox|weasel|mink|ferret|badger|wolverine|otter/, 'P/MBRH'],
    [/bear/, 'P/FSGIXM'], [/raccoon|opossum|possum|skunk|armadillo|ringtail|coati/, 'M/IWF'],
    [/mouse|mice|rat|vole|squirrel|chipmunk|gopher|prairie dog|rabbit|hare|bunny|pika|lemming|shrew|mole|hedgehog|bat|beaver|porcupine/, 'M/GSL'],
    [/deer|elk|moose|bison|buffalo|antelope|pronghorn|sheep|goat|caribou|reindeer|horse|cow|cattle|zebra|giraffe|elephant|rhino|hippo|camel|javelina|peccary|hog|pig|boar|muskox|kangaroo/, 'H/GL']
  ];
  // and from the role the student picked
  var ROLE_GUESS = { producer: 'GL/', primary: 'M/GL', secondary: 'P/MIRB', tertiary: 'P/MHBX', omnivore: 'M/GFSI', decomposer: '/D' };

  function parseDiet(code) { var p = code.split('/'); return { is: p[0].split(''), eats: (p[1] || '').split('') }; }
  function lookupDiet(name, role, category) {
    var n = String(name || '').trim();
    if (DIET[n]) return { diet: parseDiet(DIET[n]), known: true };
    var low = n.toLowerCase(), base = low.replace(/^(american|eastern|western|northern|southern|common|great|lesser|greater|giant|desert|arctic|red|black|white|gray|grey|brown|little|big)\s+/, '');
    for (var k in DIET) if (k.toLowerCase() === low || k.toLowerCase() === base) return { diet: parseDiet(DIET[k]), known: true };
    for (var i = 0; i < GUESS.length; i++) if (GUESS[i][0].test(low)) return { diet: parseDiet(GUESS[i][1]), known: false, guessed: true };
    if (role && ROLE_GUESS[role]) return { diet: parseDiet(ROLE_GUESS[role]), known: false, guessed: true };
    if (category === 'plant') return { diet: parseDiet('GL/'), known: false, guessed: true };
    return { diet: { is: [], eats: [] }, known: false, guessed: false };
  }

  // ======================================================================
  // 2. SPECIES AND THEIR STARTING RULES
  // ======================================================================
  function nice(v) { return v < 1 ? Math.max(0.1, Math.round(v * 10) / 10) : v < 10 ? Math.round(v) : v < 50 ? Math.round(v / 5) * 5 : Math.round(v / 10) * 10; }
  function speciesKey(name) { return String(name || 'unnamed').trim().toLowerCase(); }

  // Default rules for one species, from its food groups and size (height in metres)
  function defaults(sp) {
    var h = sp.h || 0.5, d = sp.diet, R = {};
    var unknown = !d.eats.length && !d.is.length && sp.known === false && !sp.guessed;
    var producer = !d.eats.length && !unknown, decomposer = d.eats.length === 1 && d.eats[0] === 'D';
    R.kind = unknown ? 'unknown' : producer ? 'plant' : decomposer ? 'decomposer' : d.eats.length ? 'animal' : 'unknown';
    if (R.kind === 'plant') {
      var water = d.is.indexOf('A') >= 0 && d.is.length <= 2;
      var band = water || h < 1.2 ? 0 : h < 4 ? 1 : 2;
      R.value = [2, 10, 40][band];           // food points one plant is worth
      R.group = [300, 60, 20][band];        // how many plants one picture stands for
      R.growth = [1.6, 0.8, 0.35][band];    // how fast it grows back each year (1 = it can double)
      R.roomX = 1.8;                         // room for this many times the starting number
    } else {
      var a = Math.min(4, Math.max(0.03, h));
      R.value = nice(Math.max(0.1, 8 * Math.pow(a, 1.5)));
      R.babies = a < 0.1 ? 6 : a < 0.3 ? 6 : a < 0.8 ? 4 : a < 1.5 ? 1.6 : 1;   // babies per pair each year, when well fed
      R.life = a < 0.1 ? 1 : a < 0.3 ? 2 : a < 0.8 ? 4 : a < 1.5 ? 6 : 8;          // years an animal usually lives
      if (R.kind === 'decomposer') R.value = 0.1;
      R.need = nice(R.value * (R.kind === 'decomposer' ? 5 : 2.5));                      // food points it must eat each year
      R.group = R.kind === 'decomposer' ? 200 : a < 0.1 ? 150 : a < 0.3 ? 24 : a < 0.8 ? 10 : a < 1.5 ? 6 : 5;
      var eatsPlants = d.eats.some(function (g) { return 'GLSFA'.indexOf(g) >= 0; }), eatsAnimals = d.eats.some(function (g) { return 'IWCYXRBMHNP'.indexOf(g) >= 0; });
      if (R.kind === 'animal' && eatsAnimals) R.group = Math.max(2, Math.round(R.group / (eatsPlants ? 2 : 4)));   // there are fewer hunters than hunted
    }
    return R;
  }

  // Build the list of species from the organisms placed in the scene.
  //   model = state.model (student changes); organisms = state.organisms
  function speciesList(organisms, model) {
    model = model || {};
    var over = model.species || {}, map = {}, list = [];
    organisms.forEach(function (o) {
      if (!o.name || NOT_LIVING.test(o.name.trim()) || o.role === 'abiotic') return;
      var key = speciesKey(o.name);
      if (!map[key]) {
        var L = lookupDiet(o.name, o.role, o.cat);
        map[key] = { key: key, name: o.name.trim(), img: o.img, h: o.h, role: o.role || '', count: 0, ids: [], known: L.known, guessed: L.guessed, baseDiet: L.diet };
        list.push(map[key]);
      }
      map[key].count++; map[key].ids.push(o.id);
      if (!map[key].role && o.role) map[key].role = o.role;
    });
    // invasive species added by a card are kept in the model too
    list.forEach(function (sp) {
      var ov = over[sp.key] || {};
      sp.diet = { is: ov.is ? ov.is.split('') : sp.baseDiet.is.slice(), eats: ov.eats != null ? ov.eats.split('') : sp.baseDiet.eats.slice() };
      sp.base = defaults(sp);
      var r = sp.rules = {};
      Object.keys(sp.base).forEach(function (k) { r[k] = sp.base[k]; });
      ['value', 'growth', 'babies', 'life', 'need'].forEach(function (k) { if (ov[k] != null && isFinite(ov[k])) r[k] = +ov[k]; });
      r.start = ov.start != null && isFinite(ov.start) ? Math.max(0, +ov.start) : Math.round(sp.base.group * sp.count);
      sp.userStart = ov.start != null && isFinite(ov.start);
      sp.add = (ov.add || []).slice(); sp.remove = (ov.remove || []).slice();
      sp.changed = Object.keys(ov).length > 0;
    });
    balanceStarts(list);
    list.forEach(function (sp) {
      var r = sp.rules, ov = over[sp.key] || {};
      r.room = ov.room != null && isFinite(ov.room) ? Math.max(1, +ov.room) : Math.max(r.kind === 'plant' ? 10 : 4, Math.round(Math.max(1, r.start) * (r.kind === 'plant' ? sp.base.roomX : sp.diet.eats.some(function (g) { return 'GLSFA'.indexOf(g) >= 0; }) ? 6 : 3)));
    });
    // Let the ecosystem settle for a while with no surprises, and start each population where it settled.
    // Species that can't survive keep their first number, so students see them struggle.
    if (list.some(function (s) { return !s.userStart; })) {
      var settle = simulate(list, { years: 25, steady: true }), end = settle.steps[settle.steps.length - 1].pop;
      list.forEach(function (sp) {
        if (sp.userStart || settle.extinct[sp.key] != null || !(end[sp.key] > 0)) return;
        sp.rules.start = Math.max(1, Math.round(end[sp.key]));
      });
    }
    return list;
  }

  // Starting numbers follow the food: a hunter starts with about as many as its food can feed.
  // (Only for species whose starting number the student hasn't typed in.)
  function balanceStarts(list) {
    var web = foodWeb(list), lv = levels(list, web), by = {};
    list.forEach(function (s) { by[s.key] = s; });
    var order = list.filter(function (s) { return s.rules.kind === 'animal'; }).sort(function (a, b) { return lv[a.key] - lv[b.key]; });
    order.forEach(function (s) {
      if (s.userStart) return;
      var supply = 0;
      web.eats[s.key].forEach(function (k) {
        var f = by[k], fr = f.rules, rate = fr.kind === 'plant' ? fr.growth * 0.5 : fr.kind === 'animal' ? Math.max(0.2, fr.babies / 2 - 1 / fr.life) * 0.5 : 0.3;
        var eaters = web.eatenBy[k].length || 1;
        supply += fr.start * fr.value * rate / eaters;
      });
      if (eatsBackground(s)) supply += s.rules.start * s.rules.need;
      if (!supply) return;
      var fits = supply / s.rules.need, most = s.base.group * s.count;
      s.rules.start = Math.max(s.count, Math.min(most, Math.round(fits * 0.6)));
    });
  }

  // Who eats whom. Returns { links: [{from: food, to: eater}], eats: {key: [food keys]}, eatenBy: {...} }
  function foodWeb(list) {
    var eats = {}, eatenBy = {}, links = [];
    list.forEach(function (s) { eats[s.key] = []; eatenBy[s.key] = []; });
    list.forEach(function (eater) {
      list.forEach(function (food) {
        if (food === eater) return;
        var on = eater.diet.eats.some(function (g) { return food.diet.is.indexOf(g) >= 0; });
        // too big to catch: a hunter can't take prey much larger than itself
        if (on && food.rules.kind === 'animal' && (food.h || 0) > 2.3 * (eater.h || 0.1)) on = false;
        if (eater.remove.indexOf(food.key) >= 0) on = false;
        if (eater.add.indexOf(food.key) >= 0) on = true;
        if (on) { eats[eater.key].push(food.key); eatenBy[food.key].push(eater.key); links.push({ from: food.key, to: eater.key }); }
      });
    });
    return { links: links, eats: eats, eatenBy: eatenBy };
  }
  function eatsDead(sp) { return sp.diet.eats.indexOf('D') >= 0; }
  function eatsBackground(sp) { return sp.diet.eats.some(function (g) { return BACKGROUND[g]; }); }

  // Trophic level from the links (1 = producer). Used for the food web picture and role check.
  function levels(list, web) {
    var lv = {}, by = {};
    list.forEach(function (s) { by[s.key] = s; lv[s.key] = s.rules.kind === 'plant' ? 1 : s.rules.kind === 'decomposer' ? 0 : 2; });
    for (var it = 0; it < 8; it++) {
      list.forEach(function (s) {
        if (s.rules.kind !== 'animal') return;
        var f = web.eats[s.key].filter(function (k) { return by[k].rules.kind !== 'decomposer'; });
        if (!f.length) return;
        var m = 0; f.forEach(function (k) { m = Math.max(m, lv[k]); });
        lv[s.key] = Math.min(5, m + 1);
      });
    }
    return lv;
  }
  function suggestedRole(sp, web, lv, by) {
    if (sp.rules.kind === 'plant') return 'producer';
    if (sp.rules.kind === 'decomposer') return 'decomposer';
    var f = web.eats[sp.key].map(function (k) { return by[k]; });
    var plants = f.some(function (x) { return x.rules.kind === 'plant'; }), animals = f.some(function (x) { return x.rules.kind === 'animal'; });
    if (!f.length) {
      var dp = sp.diet.eats.some(function (g) { return 'GLSFA'.indexOf(g) >= 0; }), da = sp.diet.eats.some(function (g) { return 'IWCYXRBMHNP'.indexOf(g) >= 0; });
      plants = dp; animals = da;
    }
    if (plants && animals) return 'omnivore';
    if (plants) return 'primary';
    if (!web.eatenBy[sp.key].some(function (k) { return by[k].rules.kind === 'animal'; }) && lv[sp.key] >= 3) return 'tertiary';
    return lv[sp.key] >= 4 ? 'tertiary' : 'secondary';
  }

  // Warnings a student sees right away while building
  function checks(list, web) {
    var out = [], by = {};
    list.forEach(function (s) { by[s.key] = s; });
    if (!list.length) return out;
    var plants = list.filter(function (s) { return s.rules.kind === 'plant'; });
    var animals = list.filter(function (s) { return s.rules.kind === 'animal'; });
    var decomp = list.filter(function (s) { return s.rules.kind === 'decomposer' || eatsDead(s); });
    list.forEach(function (s) {
      if (s.rules.kind === 'unknown') out.push({ level: 'warn', key: s.key, text: 'We don’t know what ' + s.name + ' eats. Open its rules and choose its food.' });
      else if (s.rules.kind === 'animal' && !web.eats[s.key].length && !eatsBackground(s) && !eatsDead(s))
        out.push({ level: 'bad', key: s.key, text: s.name + ' has nothing to eat here. It will starve unless you add its food.' });
      else if (s.rules.kind === 'animal' && web.eats[s.key].length === 1 && !eatsBackground(s))
        out.push({ level: 'info', key: s.key, text: s.name + ' only has one food: ' + by[web.eats[s.key][0]].name + '. If that runs out, so does ' + s.name + '.' });
    });
    if (animals.length && !plants.length && !animals.some(eatsBackground)) out.push({ level: 'bad', text: 'There are no producers (plants). Every food chain starts with a producer, so the animals will run out of food.' });
    animals.forEach(function (s) {
      var eaters = web.eatenBy[s.key].filter(function (k) { return by[k].rules.kind === 'animal'; });
      if (!eaters.length && s.diet.eats.some(function (g) { return 'GLSFA'.indexOf(g) >= 0; }) && s.diet.is.indexOf('P') < 0)
        out.push({ level: 'info', key: s.key, text: 'Nothing here hunts ' + s.name + '. Its population may grow until it runs out of food.' });
    });
    if (plants.length && !decomp.length) out.push({ level: 'info', text: 'There are no decomposers (like mushrooms, bacteria, or earthworms). Dead things will pile up, and over many years plants will get fewer nutrients from the soil.' });
    return out;
  }

  // ======================================================================
  // 3. DISTURBANCE CARDS
  // ======================================================================
  var CARDS = {
    drought:     { name: 'Drought', icon: '☀️', color: '#c98a1b', lasts: true, text: 'Very little rain. Plants grow much more slowly and there is less room for them.' },
    wildfire:    { name: 'Wildfire', icon: '🔥', color: '#c4422b', text: 'A fire burns most plants and some small animals. Plants start to grow back the next year.' },
    remove:      { name: 'Remove a species', icon: '🚫', color: '#6d4c8f', needs: 'species', text: 'People hunt, trap, or move every one of them out of the ecosystem.' },
    disease:     { name: 'Disease', icon: '🦠', color: '#3f7f72', needs: 'species', text: 'A sickness spreads. Most of one species dies.' },
    invasive:    { name: 'Invasive species', icon: '🐗', color: '#8b5a2b', needs: 'invader', text: 'A new species arrives that does not belong here and has nothing to keep it in check.' },
    subdivision: { name: 'New subdivision', icon: '🏘️', color: '#5c6670', text: 'Houses and roads are built on part of the land. There is less room for plants from now on.' },
    arrive:      { name: 'Species arrives later', icon: '🛬', color: '#2f6fa8', needs: 'species', text: 'This species is not here at the start. It arrives (or is brought back) in the year you choose.' }
  };
  var CARD_ORDER = ['drought', 'wildfire', 'remove', 'disease', 'invasive', 'subdivision', 'arrive'];
  var INVADERS = {
    hogs:  { name: 'Feral hogs', h: 0.9, code: 'H/GLSFIW', emoji: '🐗', babies: 6, life: 6, note: 'Wild pigs dig up plants and eat almost anything. They have many babies.' },
    cats:  { name: 'Feral cats', h: 0.3, code: 'P/MBRI', emoji: '🐈', babies: 5, life: 5, note: 'Pet cats gone wild hunt birds, lizards, and small mammals.' },
    python:{ name: 'Burmese python', h: 0.6, code: 'P/MBRH', emoji: '🐍', babies: 4, life: 15, note: 'Giant snakes released by pet owners. They eat mammals and birds.' },
    kudzu: { name: 'Kudzu vine', h: 1, code: 'GL/', emoji: '🌿', growth: 2.2, note: 'A fast vine that grows over other plants and takes their sunlight and space.' }
  };

  // ======================================================================
  // 4. THE SIMULATION
  // ======================================================================
  // Runs the model. Returns { years, steps: [{year, pop:{key:n}}], extinct: {key: year}, events: [...], species: list }
  //   opts: { years, cards: [{type, year, target, duration}] }
  function simulate(list, opts) {
    opts = opts || {};
    var years = Math.max(1, Math.min(100, opts.years || 20)), SUB = 4, dt = 1 / SUB;
    var cards = (opts.cards || []).slice().sort(function (a, b) { return a.year - b.year; });
    var sp = list.map(function (s) { return s; }), by = {};
    // invaders join the species list (start at 0)
    cards.forEach(function (c) {
      if (c.type !== 'invasive' || !INVADERS[c.target]) return;
      var I = INVADERS[c.target], key = 'invader:' + c.target;
      if (sp.some(function (s) { return s.key === key; })) return;
      var s = { key: key, name: I.name, emoji: I.emoji, h: I.h, count: 1, ids: [], invader: true, diet: parseDiet(I.code), add: [], remove: [] };
      s.base = defaults(s); s.rules = {}; Object.keys(s.base).forEach(function (k) { s.rules[k] = s.base[k]; });
      if (I.babies) s.rules.babies = I.babies; if (I.life) s.rules.life = I.life; if (I.growth) s.rules.growth = I.growth;
      s.rules.start = Math.round(s.base.group * (s.rules.kind === 'plant' ? 0.3 : 0.5));
      s.rules.room = Math.round(s.base.group * (s.rules.kind === 'plant' ? 4 : 15));
      sp.push(s);
    });
    sp.forEach(function (s) { by[s.key] = s; });
    var web = foodWeb(sp);
    var N = {}, start = {}, extinct = {}, gone = {}, removed = {}, events = [];
    var arriving = {};
    cards.forEach(function (c) { if (c.type === 'arrive' && by[c.target]) arriving[c.target] = c.year; });
    sp.forEach(function (s) {
      start[s.key] = s.rules.start;
      N[s.key] = (s.invader || arriving[s.key] != null) ? 0 : s.rules.start;
    });
    var dead = 0, nutrients = 1, space = 1, bgSupply = 0;
    // plankton drifting in: a steady supply, enough for the plankton-eaters you started with (and a bit more)
    sp.forEach(function (s) { if (s.rules.kind === 'animal' && eatsBackground(s)) bgSupply += s.rules.start * s.rules.need * dt * 1.6; });
    var decomp = sp.filter(function (s) { return s.rules.kind === 'decomposer' || eatsDead(s); });
    var steps = [{ t: 0, pop: copy(N), rain: 1, nutrients: 1 }];

    function copy(o) { var c = {}; for (var k in o) c[k] = o[k]; return c; }
    // a little natural variety: some years are wetter or drier (the same pattern every run, so runs can be compared)
    var wobble = [], wr = mulberry(opts.seed || 7);
    for (var y = 0; y <= years; y++) wobble.push(opts.steady ? 1 : 0.85 + wr() * 0.3);
    function rainAt(t) {
      var r = wobble[Math.floor(t)] || 1;
      cards.forEach(function (c) { if (c.type === 'drought' && t >= c.year && t < c.year + (c.duration || 3)) r = 0.3; });
      return r;
    }
    var fired = {};
    for (var step = 1; step <= years * SUB; step++) {
      var t = (step - 1) * dt, tEnd = step * dt;
      // cards that happen at the start of this year
      cards.forEach(function (c, ci) {
        if (fired[ci] || t < c.year) return;
        fired[ci] = true;
        var tgt = by[c.target];
        if (c.type === 'wildfire') {
          sp.forEach(function (s) {
            if (s.rules.kind === 'plant') { var keep = s.h > 4 ? 0.5 : 0.25; dead += N[s.key] * (1 - keep) * s.rules.value * 0.3; N[s.key] *= keep; }
            else if (s.rules.kind === 'animal' && s.h < 0.4) N[s.key] *= 0.7;
          });
          events.push({ t: t, text: 'Year ' + c.year + ': a wildfire burned most of the plants.' });
        } else if (c.type === 'remove' && tgt) { N[tgt.key] = 0; gone[tgt.key] = true; removed[tgt.key] = c.year; events.push({ t: t, text: 'Year ' + c.year + ': every ' + tgt.name + ' was removed.' }); }
        else if (c.type === 'disease' && tgt) { dead += N[tgt.key] * 0.7 * (tgt.rules.value || 1); N[tgt.key] *= 0.3; events.push({ t: t, text: 'Year ' + c.year + ': a disease killed most of the ' + tgt.name + '.' }); }
        else if (c.type === 'subdivision') { space = Math.max(0.2, space * 0.6); events.push({ t: t, text: 'Year ' + c.year + ': a new subdivision took 40% of the land.' }); }
        else if (c.type === 'invasive' && by['invader:' + c.target]) { var iv = by['invader:' + c.target]; N[iv.key] = iv.rules.start; events.push({ t: t, text: 'Year ' + c.year + ': ' + iv.name + ' arrived.' }); }
        else if (c.type === 'arrive' && tgt) { N[tgt.key] = tgt.rules.start; delete extinct[tgt.key]; events.push({ t: t, text: 'Year ' + c.year + ': ' + tgt.name + ' arrived.' }); }
        else if (c.type === 'drought') events.push({ t: t, text: 'Year ' + c.year + ': a drought began (' + (c.duration || 3) + ' years).' });
      });
      var rain = rainAt(t);

      // --- how much food each animal wants, split across its foods by how common each food is
      var demand = {}, want = {}, got = {};
      sp.forEach(function (s) {
        if (s.rules.kind === 'plant' || !N[s.key]) return;
        var d = N[s.key] * s.rules.need * dt, foods = web.eats[s.key].filter(function (k) { return N[k] > 0; });
        var parts = [], total = 0;
        foods.forEach(function (k) { var v = N[k] * by[k].rules.value; parts.push([k, v]); total += v; });
        if (eatsDead(s)) { parts.push(['dead', dead]); total += dead; }
        if (eatsBackground(s)) { var bg = bgSupply; parts.push(['bg', bg]); total += bg; }
        want[s.key] = d; got[s.key] = 0;
        if (total <= 0) return;
        parts.forEach(function (p) { if (p[1] <= 0) return; demand[p[0]] = demand[p[0]] || []; demand[p[0]].push([s.key, d * p[1] / total]); });
      });
      // --- how much of each food can actually be caught or eaten this season
      var eaten = {};
      Object.keys(demand).forEach(function (k) {
        var D = 0; demand[k].forEach(function (x) { D += x[1]; });
        var avail;
        if (k === 'bg') avail = bgSupply;
        else if (k === 'dead') avail = dead * 0.6;
        else {
          var f = by[k], refuge = f.rules.kind === 'plant' ? Math.min(N[k], f.rules.room * 0.2) : Math.min(N[k], (start[k] || N[k]) * 0.06);   // roots survive; some animals always hide
          avail = Math.max(0, N[k] - refuge) * f.rules.value * (f.rules.kind === 'plant' ? 0.45 : 0.5);
        }
        var E = D > 0 ? D * (1 - Math.exp(-avail / D)) : 0;                       // plenty of food: everyone gets its share; scarce food: they share what there is
        var frac = D > 0 ? E / D : 0;
        demand[k].forEach(function (x) { got[x[0]] += x[1] * frac; });
        eaten[k] = E;
      });
      // --- apply what was eaten
      var newN = copy(N);
      Object.keys(eaten).forEach(function (k) {
        if (k === 'bg') return;
        if (k === 'dead') { dead = Math.max(0, dead - eaten[k]); return; }
        newN[k] = Math.max(0, newN[k] - eaten[k] / by[k].rules.value);
      });
      // --- births, deaths and plant growth
      var decompHealth = 0, dh = 0;
      decomp.forEach(function (s) { dh += Math.min(1, N[s.key] / Math.max(1, start[s.key] || 1)); });
      decompHealth = decomp.length ? Math.min(1, dh / decomp.length * 1.3) : 0;
      var nTarget = 0.5 + 0.5 * decompHealth;
      nutrients += (nTarget - nutrients) * Math.min(1, 0.12 * dt * 4);
      // kudzu-like invaders crowd other plants
      var crowd = 0;
      sp.forEach(function (s) { if (s.invader && s.rules.kind === 'plant' && N[s.key] > 0) crowd = Math.min(0.75, 0.75 * N[s.key] / s.rules.room); });
      sp.forEach(function (s) {
        var k = s.key, n = newN[k], r = s.rules;
        if (gone[k]) { newN[k] = 0; return; }
        if (r.kind === 'plant') {
          var room = r.room * space * (0.25 + 0.75 * rain) * nutrients * (s.invader ? 1 : 1 - crowd);
          var g = r.growth * (0.3 + 0.7 * rain) * n * (1 - n / Math.max(1, room)) * dt;
          if (g < 0) dead += -g * r.value * 0.5;
        dead += n * r.value * 0.12 * dt;                                         // fallen leaves, stems and fruit
          newN[k] = Math.max(0, n + g);
          if (N[k] > 0 && newN[k] < 1) newN[k] = 0;
          return;
        }
        if (r.kind === 'unknown' || n <= 0) return;
        var fed = want[k] > 0 ? Math.min(1, got[k] / want[k]) : 0;
        var births = n * (r.babies / 2) * fed * fed * Math.max(0, 1 - n / (r.room * space)) * dt;   // fewer babies when there's no room (nests, dens, territory)
        var deaths = n * (1 / Math.max(0.5, r.life) + 1.2 * (1 - fed)) * dt;
        dead += deaths * r.value;
        newN[k] = Math.max(0, n + births - deaths);
        if (N[k] > 0 && newN[k] < 0.5) newN[k] = 0;
      });
      dead *= Math.pow(0.85, dt);                                               // some dead stuff washes or blows away
      sp.forEach(function (s) {
        if (N[s.key] > 0 && newN[s.key] <= 0 && extinct[s.key] == null && !gone[s.key]) {
          extinct[s.key] = +tEnd.toFixed(2);
          events.push({ t: tEnd, text: 'Year ' + Math.ceil(tEnd) + ': ' + s.name + ' disappeared from the ecosystem.', key: s.key });
        }
      });
      N = newN;
      steps.push({ t: tEnd, pop: copy(N), rain: rain, nutrients: nutrients, dead: dead });
    }
    return { years: years, sub: SUB, steps: steps, start: start, extinct: extinct, removed: removed, events: events, species: sp, web: web };
  }

  function mulberry(seed) {
    var a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  // A short, kid-friendly summary of a run
  function summarize(run) {
    var last = run.steps[run.steps.length - 1].pop, out = [];
    run.species.forEach(function (s) {
      var a = run.start[s.key] || 0, b = last[s.key] || 0;
      if (run.removed && run.removed[s.key] != null) out.push({ key: s.key, kind: 'gone', text: s.name + ' was removed in year ' + run.removed[s.key] + '.' });
      else if (run.extinct[s.key] != null) out.push({ key: s.key, kind: 'gone', text: s.name + ' disappeared in year ' + Math.ceil(run.extinct[s.key]) + '.' });
      else if (!a && b) out.push({ key: s.key, kind: 'up', text: s.name + ' arrived and grew to about ' + Math.round(b) + '.' });
      else if (a && b > a * 1.6) out.push({ key: s.key, kind: 'up', text: s.name + ' grew from ' + Math.round(a) + ' to about ' + Math.round(b) + '.' });
      else if (a && b < a * 0.5) out.push({ key: s.key, kind: 'down', text: s.name + ' dropped from ' + Math.round(a) + ' to about ' + Math.round(b) + '.' });
      else if (a) out.push({ key: s.key, kind: 'steady', text: s.name + ' stayed about the same (' + Math.round(a) + ' → ' + Math.round(b) + ').' });
    });
    return out;
  }

  M.GROUPS = GROUPS; M.GNAME = GNAME; M.DIET = DIET; M.CARDS = CARDS; M.CARD_ORDER = CARD_ORDER; M.INVADERS = INVADERS;
  M.lookupDiet = lookupDiet; M.speciesList = speciesList; M.foodWeb = foodWeb; M.levels = levels; M.suggestedRole = suggestedRole;
  M.checks = checks; M.simulate = simulate; M.summarize = summarize; M.speciesKey = speciesKey; M.defaults = defaults; M.nice = nice;
  M.eatsBackground = eatsBackground; M.eatsDead = eatsDead;

  // ======================================================================
  // 5. SHARED PIECES FOR THE BUILDER AND THE VIEWER
  // ======================================================================
  var COLORS = ['#2e7d4f', '#c0392b', '#2f6fa8', '#d68910', '#7d3c98', '#16a085', '#a04000', '#c2185b', '#5d6d7e', '#1e8449', '#2874a6', '#b7950b', '#6c3483', '#117864'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function fmt(n) { n = Math.round(n || 0); return n >= 10000 ? Math.round(n / 1000) + 'k' : String(n); }
  var ROLE_NAMES = { producer: 'Producer', primary: 'Primary consumer', secondary: 'Secondary consumer', tertiary: 'Top predator', omnivore: 'Omnivore', decomposer: 'Decomposer' };

  // Pictures for invasive species (they have no picture in the scene, so draw their emoji)
  var emojiCache = {};
  function emojiImage(e) {
    if (emojiCache[e]) return emojiCache[e];
    var c = document.createElement('canvas'); c.width = c.height = 160;
    var x = c.getContext('2d'); x.font = '128px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 80, 88);
    return (emojiCache[e] = c.toDataURL('image/png'));
  }
  function imgFor(sp, images) { return sp.invader ? emojiImage(sp.emoji || '❓') : (images && images[sp.img]) || ''; }

  var CSS = [
    '.ecom-web{background:#fff;border:1px solid #dfe3dc;border-radius:10px;padding:4px;overflow:hidden}',
    '.ecom-web svg{display:block;width:100%;height:auto}',
    '.ecom-web .node{cursor:pointer}.ecom-web .node:hover circle.ring{stroke-width:4}',
    '.ecom-note{font-size:12.5px;line-height:1.4;color:#5d6a62;margin:4px 0 8px}',
    '.ecom-checks{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}',
    '.ecom-checks li{font-size:13px;line-height:1.35;border-radius:8px;padding:7px 9px 7px 30px;position:relative;background:#eef3ea;cursor:default}',
    '.ecom-checks li[data-key]{cursor:pointer}',
    '.ecom-checks li::before{position:absolute;left:8px;top:6px}',
    '.ecom-checks li.bad{background:#fbe6e3}.ecom-checks li.bad::before{content:"⛔"}',
    '.ecom-checks li.warn{background:#fdf0d5}.ecom-checks li.warn::before{content:"⚠️"}',
    '.ecom-checks li.info::before{content:"💡"}.ecom-checks li.ok{background:#e3f2e7}.ecom-checks li.ok::before{content:"✅"}',
    '.ecom-big{width:100%;margin:14px 0 4px;padding:11px 14px;font-size:15px;font-weight:700;background:#2e7d4f;color:#fff;border-color:#2e7d4f;border-radius:10px}',
    '.ecom-big:hover{background:#276b43}',
    '.ecom-sp{border:1px solid #dfe3dc;border-radius:10px;background:#fff;margin-bottom:6px}',
    '.ecom-sp>summary{list-style:none;display:flex;align-items:center;gap:8px;padding:6px 8px;cursor:pointer}',
    '.ecom-sp>summary::-webkit-details-marker{display:none}',
    '.ecom-sp>summary img,.ecom-sp>summary .ph{width:34px;height:34px;object-fit:contain;flex:none}',
    '.ecom-sp>summary .nm{flex:1;min-width:0;font-weight:600;font-size:13.5px;line-height:1.2}',
    '.ecom-sp>summary .nm small{display:block;font-weight:500;color:#5d6a62;font-size:11.5px}',
    '.ecom-sp>summary .n{font-variant-numeric:tabular-nums;font-weight:700;font-size:13px}',
    '.ecom-sp>summary .sw{width:10px;height:10px;border-radius:50%;flex:none}',
    '.ecom-sp[open]>summary{border-bottom:1px solid #eef0ec}',
    '.ecom-sp .badge{font-size:10.5px;background:#f2c14e;color:#1e2a20;border-radius:999px;padding:1px 6px;font-weight:700}',
    '.ecom-rules{padding:8px 10px 10px;font-size:12.5px;line-height:1.4}',
    '.ecom-rules .rl{display:flex;align-items:center;gap:6px;margin:5px 0;flex-wrap:wrap}',
    '.ecom-rules input[type=number]{width:58px;font:inherit;padding:3px 6px;border:1px solid #cfd5cb;border-radius:6px}',
    '.ecom-rules .lbl{font-weight:650;margin:9px 0 3px;font-size:12px;text-transform:uppercase;letter-spacing:.5px;color:#5d6a62}',
    '.ecom-chips{display:flex;flex-wrap:wrap;gap:5px}',
    '.ecom-chip{display:inline-flex;align-items:center;gap:4px;background:#eef3ea;border:1px solid #d8e2d3;border-radius:999px;padding:2px 4px 2px 8px;font-size:12.5px}',
    '.ecom-chip img{width:18px;height:18px;object-fit:contain}',
    '.ecom-chip button{border:0;background:transparent;padding:0 4px;font-size:13px;line-height:1;color:#8a3a2f;cursor:pointer}',
    '.ecom-chip.ro{padding-right:8px}',
    '.ecom-grp{display:flex;flex-wrap:wrap;gap:4px}',
    '.ecom-grp button{font-size:12px;padding:3px 7px;border-radius:999px;background:#fff}',
    '.ecom-grp button[aria-pressed=true]{background:#2e7d4f;color:#fff;border-color:#2e7d4f}',
    '.ecom-rules select{font:inherit;font-size:12.5px;padding:3px;border-radius:6px;border:1px solid #cfd5cb;max-width:100%}',
    '.ecom-rules .why{font-size:12px;color:#5d6a62;margin:6px 0 0}',
    '.ecom-rules .reset{font-size:12px;padding:4px 9px;margin-top:8px}',
    '.ecom-challenge{background:#fff7e0;border:1px solid #f0d58a;border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.45;margin-bottom:10px}',
    '.ecom-challenge b{display:block;font-size:12px;letter-spacing:.5px;text-transform:uppercase;color:#8a6410;margin-bottom:2px}',
    '.ecom-teacher{margin-top:14px;border:1px dashed #b9c2b6;border-radius:10px;padding:8px 10px;font-size:13px;background:#fff}',
    '.ecom-teacher summary{cursor:pointer;font-weight:650}',
    '.ecom-teacher label{display:block;font-weight:600;margin:8px 0 3px;font-size:12.5px}',
    '.ecom-teacher textarea,.ecom-teacher input[type=text]{width:100%;font:inherit;padding:5px 7px;border:1px solid #cfd5cb;border-radius:6px}',
    // the run panel
    '.ecom-run{position:absolute;left:8px;right:8px;bottom:8px;height:min(470px,62%);background:#fbfaf6;border:1px solid #cfd5cb;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.3);z-index:40;display:flex;flex-direction:column;font-size:13.5px;color:#1b2620;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}',
    '.ecom-run.fixed{position:fixed;z-index:30;right:84px;height:min(420px,48%)}',
    '.ecom-run.top{top:8px;bottom:auto;height:min(400px,52%)}',
    '#stage.ecom-running #popup,#stage.ecom-running #behind,#stage.ecom-running .stage-tools{display:none!important}',
    '.ecom-run.min{height:auto}.ecom-run.min .ecom-rbody,.ecom-run.min .ecom-steps{display:none}',
    '.ecom-rhead{display:flex;align-items:center;gap:8px;padding:8px 10px 6px 14px;border-bottom:1px solid #e3e6df}',
    '.ecom-rhead h3{margin:0;font-size:15px}',
    '.ecom-rhead .yr{font-variant-numeric:tabular-nums;font-weight:700;background:#1e3a2c;color:#fff;border-radius:999px;padding:2px 10px;font-size:13px}',
    '.ecom-rhead .sp{flex:1}',
    '.ecom-run button{font:inherit;border-radius:8px;padding:6px 11px;border:1px solid #d5dad2;background:#fff;color:#1b2620;cursor:pointer}',
    '.ecom-run button:disabled{opacity:.45;cursor:default}',
    '.ecom-run button.go{background:#2e7d4f;color:#fff;border-color:#2e7d4f;font-weight:700}',
    '.ecom-run select,.ecom-run input{font:inherit}',
    '.ecom-steps{display:flex;gap:6px;padding:6px 14px;font-size:12.5px;color:#5d6a62;flex-wrap:wrap}',
    '.ecom-steps span{border-radius:999px;padding:2px 9px;background:#eef0ec}',
    '.ecom-steps span.on{background:#2e7d4f;color:#fff;font-weight:650}',
    '.ecom-rbody{flex:1;display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:10px;padding:4px 10px 10px 14px;min-height:0}',
    '.ecom-gwrap{position:relative;min-height:0;display:flex;flex-direction:column}',
    '.ecom-gwrap canvas{flex:1;width:100%;min-height:120px;background:#fff;border:1px solid #e0e4dd;border-radius:10px;touch-action:none}',
    '.ecom-gwrap canvas.sketch{cursor:crosshair}',
    '.ecom-ghint{font-size:12.5px;color:#5d6a62;margin:4px 2px 0;min-height:18px}',
    '.ecom-side{overflow:auto;min-height:0;padding-right:2px}',
    '.ecom-legend{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}',
    '.ecom-legend button{display:inline-flex;align-items:center;gap:5px;padding:3px 8px 3px 4px;border-radius:999px;font-size:12.5px}',
    '.ecom-legend button img{width:20px;height:20px;object-fit:contain}',
    '.ecom-legend button i{width:10px;height:10px;border-radius:50%;display:inline-block}',
    '.ecom-legend button b{font-variant-numeric:tabular-nums}',
    '.ecom-legend button[aria-pressed=true]{box-shadow:0 0 0 2px #2fc4f2 inset;border-color:#2fc4f2}',
    '.ecom-legend button.gone{opacity:.55;text-decoration:line-through}',
    '.ecom-ctrl{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:4px 0 10px}',
    '.ecom-ctrl label{font-size:12px;color:#5d6a62;display:flex;align-items:center;gap:4px}',
    '.ecom-h4{font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:#5d6a62;margin:10px 0 5px;font-weight:700}',
    '.ecom-cards{display:flex;flex-direction:column;gap:5px}',
    '.ecom-card{display:flex;align-items:center;gap:5px;flex-wrap:wrap;border-radius:9px;padding:5px 7px;color:#fff;font-size:12.5px}',
    '.ecom-card .t{font-weight:700;flex:1;min-width:90px}',
    '.ecom-card input{width:46px;padding:1px 4px;border-radius:5px;border:0}',
    '.ecom-card select{max-width:120px;font-size:12px;border-radius:5px;border:0;padding:1px}',
    '.ecom-card button{background:rgba(255,255,255,.2);color:#fff;border:0;padding:1px 7px}',
    '.ecom-card.locked::after{content:"🔒";font-size:12px}',
    '.ecom-addcards{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}',
    '.ecom-addcards button{font-size:12px;padding:3px 7px}',
    '.ecom-sum{margin:0;padding-left:18px;font-size:13px;line-height:1.45}',
    '.ecom-sum li.gone{color:#a3301f;font-weight:600}',
    '.ecom-fb{list-style:none;margin:6px 0 0;padding:0;font-size:13px;line-height:1.4}',
    '.ecom-run textarea{width:100%;min-height:70px;font:inherit;padding:6px 8px;border:1px solid #cfd5cb;border-radius:8px;resize:vertical}',
    '.ecom-run .goal{border-radius:8px;padding:6px 9px;font-weight:650;margin:6px 0}',
    '.ecom-run .goal.yes{background:#e3f2e7;color:#1e5c33}.ecom-run .goal.no{background:#fbe6e3;color:#8a2b1e}',
    '@media (max-width:820px){.ecom-rbody{grid-template-columns:1fr;overflow:auto}.ecom-run{height:80%}}'
  ].join('\n');
  function injectCSS() {
    if (document.getElementById('ecom-css')) return;
    var st = document.createElement('style'); st.id = 'ecom-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  // ---------- the food web picture ----------
  function webSVG(list, web, images, W) {
    W = W || 300;
    var by = {}, lv = levels(list, web), rows = {}, pos = {};
    list.forEach(function (s) { by[s.key] = s; var L = lv[s.key]; (rows[L] = rows[L] || []).push(s); });
    var ks = Object.keys(rows).map(Number).filter(function (k) { return k > 0; }).sort(function (a, b) { return a - b; });
    var rowH = 74, H = Math.max(1, ks.length) * rowH + (rows[0] ? rowH : 0) + 14;
    // producers at the bottom, top predators at the top, decomposers along the very bottom
    ks.forEach(function (L, i) {
      var r = rows[L], y = H - 14 - (rows[0] ? rowH : 0) - i * rowH - rowH / 2 + 6, n = r.length;
      r.forEach(function (s, j) { pos[s.key] = { x: (j + 0.5) * W / n, y: y + (n > 4 ? (j % 2 ? 9 : -9) : 0), r: n > 5 ? 14 : 17 }; });
    });
    if (rows[0]) rows[0].forEach(function (s, j) { pos[s.key] = { x: (j + 0.5) * W / rows[0].length, y: H - rowH / 2 - 2, r: 15 }; });
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Food web: arrows point from food to eater">' +
      '<defs><marker id="ecom-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#55625a"/></marker></defs>';
    if (rows[0]) out += '<line x1="6" x2="' + (W - 6) + '" y1="' + (H - rowH - 2) + '" y2="' + (H - rowH - 2) + '" stroke="#e3e0d4" stroke-dasharray="4 4"/>' +
      '<text x="6" y="' + (H - rowH + 10) + '" font-size="9.5" fill="#86613f" font-family="system-ui,sans-serif">Decomposers break down everything that dies</text>';
    web.links.forEach(function (l) {
      var a = pos[l.from], b = pos[l.to]; if (!a || !b) return;
      var dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
      out += '<line x1="' + (a.x + dx / d * a.r).toFixed(1) + '" y1="' + (a.y + dy / d * a.r).toFixed(1) + '" x2="' + (b.x - dx / d * (b.r + 2)).toFixed(1) + '" y2="' + (b.y - dy / d * (b.r + 2)).toFixed(1) +
        '" stroke="#55625a" stroke-width="1.4" opacity=".75" marker-end="url(#ecom-ah)"/>';
    });
    list.forEach(function (s, i) {
      var p = pos[s.key]; if (!p) return;
      var col = s.rules.kind === 'plant' ? '#3c9d4c' : s.rules.kind === 'decomposer' ? '#86613f' : s.rules.kind === 'unknown' ? '#b3382c' : '#2f6fa8';
      var im = imgFor(s, images), label = s.name.length > 13 ? s.name.slice(0, 12) + '…' : s.name;
      out += '<g class="node" data-key="' + esc(s.key) + '"><title>' + esc(s.name) + '</title>' +
        '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + p.r + '" fill="#fff"/>' +
        (im ? '<image href="' + im + '" x="' + (p.x - p.r * 0.78) + '" y="' + (p.y - p.r * 0.78) + '" width="' + p.r * 1.56 + '" height="' + p.r * 1.56 + '" preserveAspectRatio="xMidYMid meet"/>' : '') +
        '<circle class="ring" cx="' + p.x + '" cy="' + p.y + '" r="' + p.r + '" fill="none" stroke="' + col + '" stroke-width="2.5"' + (s.rules.kind === 'unknown' ? ' stroke-dasharray="3 3"' : '') + '/>' +
        '<text x="' + p.x + '" y="' + (p.y + p.r + 11) + '" text-anchor="middle" font-size="10" font-weight="600" fill="#1b2620" font-family="system-ui,sans-serif">' + esc(label) + '</text></g>';
    });
    if (!list.length) out += '<text x="' + W / 2 + '" y="' + H / 2 + '" text-anchor="middle" font-size="12" fill="#5d6a62" font-family="system-ui,sans-serif">Add plants and animals to see your food web</text>';
    return out + '</svg>';
  }

  // ---------- the population graph ----------
  //   o: { years, series: [{key, color, ref, name}], run, t (years shown), preds: {key: [..]}, ghost: {key: [..]}, active, cards }
  function drawGraph(cv, o) {
    var dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 600, H = cv.clientHeight || 260;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    var x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    graphOn(x, W, H, o);
  }
  function graphOn(x, W, H, o, big) {
    var f = big ? 2 : 1, L = 50 * f, R = 12 * f, T = 14 * f, B = 30 * f, gw = W - L - R, gh = H - T - B;
    var maxY = 3;
    function relAt(key, i) { var s = o.run.steps[i], ref = o.refs[key] || 1; return (s.pop[key] || 0) / ref; }
    if (o.run) {
      var lastI = Math.min(o.run.steps.length - 1, Math.round(o.t * o.run.sub));
      o.series.forEach(function (s) { for (var i = 0; i <= lastI; i++) maxY = Math.max(maxY, relAt(s.key, i)); });
    }
    [o.preds, o.ghost].forEach(function (P) { if (P) Object.keys(P).forEach(function (k) { (P[k] || []).forEach(function (v) { if (v != null) maxY = Math.max(maxY, v); }); }); });
    maxY = Math.min(8, Math.ceil(maxY));
    o._map = { L: L, T: T, gw: gw, gh: gh, maxY: maxY, years: o.years };
    function X(yr) { return L + gw * yr / o.years; }
    function Y(v) { return T + gh * (1 - Math.min(maxY, v) / maxY); }
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
    x.font = (11 * f) + 'px system-ui,sans-serif'; x.textBaseline = 'middle';
    for (var g = 0; g <= maxY; g++) {
      x.strokeStyle = g === 1 ? '#9fb3a5' : '#e8ebe5'; x.lineWidth = (g === 1 ? 1.6 : 1) * f; x.setLineDash(g === 1 ? [5 * f, 4 * f] : []);
      x.beginPath(); x.moveTo(L, Y(g)); x.lineTo(L + gw, Y(g)); x.stroke();
      x.fillStyle = g === 1 ? '#2e5c3f' : '#6b766e'; x.textAlign = 'right';
      x.fillText(g === 0 ? 'gone' : g === 1 ? 'start' : g + '×', L - 6 * f, Y(g));
    }
    x.setLineDash([]);
    x.textAlign = 'center'; x.textBaseline = 'top'; x.fillStyle = '#6b766e';
    var step = o.years <= 10 ? 1 : o.years <= 30 ? 5 : 10;
    for (var yr = 0; yr <= o.years; yr += step) { x.fillText(String(yr), X(yr), T + gh + 5 * f); }
    x.fillText('Years', L + gw / 2, T + gh + 17 * f);
    // event cards
    (o.cards || []).forEach(function (c) {
      var C = CARDS[c.type]; if (!C || c.year > o.years) return;
      x.strokeStyle = C.color; x.globalAlpha = 0.5; x.lineWidth = 2 * f; x.setLineDash([3 * f, 4 * f]);
      x.beginPath(); x.moveTo(X(c.year), T); x.lineTo(X(c.year), T + gh); x.stroke(); x.setLineDash([]);
      if (c.type === 'drought') { x.fillStyle = C.color; x.globalAlpha = 0.08; x.fillRect(X(c.year), T, X(Math.min(o.years, c.year + (c.duration || 3))) - X(c.year), gh); }
      x.globalAlpha = 1; x.font = (15 * f) + 'px sans-serif'; x.textBaseline = 'top'; x.fillText(C.icon, X(c.year), T + 1);
      x.font = (11 * f) + 'px system-ui,sans-serif';
    });
    function line(arr, color, dashed, width, alpha) {
      x.strokeStyle = color; x.lineWidth = width * f; x.globalAlpha = alpha; x.setLineDash(dashed ? [8 * f, 6 * f] : []); x.lineJoin = 'round'; x.lineCap = 'round';
      x.beginPath(); var on = false;
      arr.forEach(function (p) { if (p == null) { on = false; return; } if (on) x.lineTo(X(p[0]), Y(p[1])); else { x.moveTo(X(p[0]), Y(p[1])); on = true; } });
      x.stroke(); x.globalAlpha = 1; x.setLineDash([]);
    }
    function predPts(arr) { return (arr || []).map(function (v, i) { return v == null ? null : [i, v]; }); }
    o.series.forEach(function (s) { if (o.ghost && o.ghost[s.key]) line(predPts(o.ghost[s.key]), s.color, true, 2, 0.35); });
    o.series.forEach(function (s) { if (o.preds && o.preds[s.key]) line(predPts(o.preds[s.key]), s.color, true, s.key === o.active ? 4 : 3, s.key === o.active ? 0.9 : 0.55); });
    if (o.run) {
      var last = Math.min(o.run.steps.length - 1, Math.floor(o.t * o.run.sub));
      o.series.forEach(function (s) {
        var pts = [], arrived = false;
        for (var i = 0; i <= last; i++) {
          var p = o.run.steps[i].pop[s.key] || 0;
          if (p > 0) arrived = true;
          pts.push(arrived || !s.late ? [o.run.steps[i].t, relAt(s.key, i)] : null);
        }
        line(pts, s.color, false, s.key === o.active ? 4.5 : 3.2, 1);
        var lp = pts[pts.length - 1];
        if (lp) { x.fillStyle = s.color; x.beginPath(); x.arc(X(lp[0]), Y(lp[1]), 4 * f, 0, 7); x.fill(); }
      });
      if (o.t < o.years) { x.strokeStyle = '#1e3a2c'; x.lineWidth = 1.5 * f; x.beginPath(); x.moveTo(X(o.t), T); x.lineTo(X(o.t), T + gh); x.stroke(); }
    }
    x.strokeStyle = '#9aa59c'; x.lineWidth = 1 * f; x.strokeRect(L, T, gw, gh);
    if (o.empty) { x.fillStyle = '#5d6a62'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = (13 * f) + 'px system-ui,sans-serif'; x.fillText(o.empty, L + gw / 2, T + gh / 2); }
  }

  // ---------- populations shown in the scene ----------
  // Each picture you placed is one "anchor". As a population grows, copies appear near its anchors;
  // as it shrinks, copies (and then the anchors themselves) shrink away.
  function ScenePop(scene, list, getEl, env) {
    this.scene = scene; this.items = []; this.list = list;
    var THREE = AFRAME.THREE, rand = (function (a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })(12345);
    var budget = 260, self = this;
    list.forEach(function (sp) {
      var anchors = sp.ids.map(getEl).filter(Boolean), g = { sp: sp, ents: [] };
      anchors.forEach(function (a) { g.ents.push({ el: a, s: 1, target: 1, anchor: true }); });
      var src = anchors[0] && anchors[0].getAttribute('eco-sprite');
      if (!src && sp.invader) {
        var key = 'invader:' + sp.key; if (ECO.images) ECO.images[key] = emojiImage(sp.emoji || '❓');
        src = { key: key, h: Math.max(0.4, sp.h || 0.6), aspect: 1, elev: 0 };
      }
      var per = sp.invader ? 24 : Math.min(40, Math.max(0, anchors.length * 3));
      per = Math.min(per, budget); budget -= per;
      for (var i = 0; src && i < per; i++) {
        var base = anchors.length ? anchors[Math.floor(rand() * anchors.length)].object3D.position : new THREE.Vector3((rand() - 0.5) * 16, 0, -4 - rand() * 10);
        var ang = rand() * Math.PI * 2, rad = (1.2 + rand() * 3.2) * Math.max(1, Math.min(3, (src.h || 1) * 0.5));
        var px = base.x + Math.cos(ang) * rad, pz = base.z + Math.sin(ang) * rad;
        if (ECO.clampXZ && env) { var c = ECO.clampXZ(env, px, pz); px = c[0]; pz = c[1]; }
        var e = document.createElement('a-entity');
        e.setAttribute('position', { x: px, y: 0, z: pz });
        e.setAttribute('eco-sprite', { key: src.key, h: src.h * (0.8 + rand() * 0.35), aspect: src.aspect, flip: rand() < 0.5, elev: src.elev || 0, role: '', showRole: false, label: '', showLabel: false, bob: !!(src.elev > 0.3) });
        e.object3D.scale.set(0.001, 0.001, 0.001); e.object3D.visible = false;
        scene.appendChild(e);
        g.ents.push({ el: e, s: 0, target: 0, clone: true });
      }
      self.items.push(g);
    });
    this._raf = null; this._loop = this.loop.bind(this); this._loop();
  }
  ScenePop.prototype.show = function (pop, refs) {
    this.items.forEach(function (g) {
      var sp = g.sp, ref = refs[sp.key] || 1, anchors = g.ents.filter(function (e) { return e.anchor; }).length || 1;
      var want = Math.round(anchors * (pop[sp.key] || 0) / ref);
      if ((pop[sp.key] || 0) > 0 && want < 1) want = 1;
      want = Math.min(g.ents.length, want);
      g.ents.forEach(function (e, i) { e.target = i < want ? 1 : 0; });
    });
  };
  ScenePop.prototype.loop = function () {
    var done = true;
    this.items.forEach(function (g) {
      g.ents.forEach(function (e) {
        if (Math.abs(e.s - e.target) < 0.01) { e.s = e.target; } else { e.s += (e.target - e.s) * 0.18; done = false; }
        var o = e.el.object3D, s = Math.max(0.001, e.s);
        o.scale.set(s, s, s); o.visible = e.s > 0.02;
      });
    });
    this._raf = requestAnimationFrame(this._loop);
  };
  ScenePop.prototype.destroy = function () {
    cancelAnimationFrame(this._raf);
    this.items.forEach(function (g) {
      g.ents.forEach(function (e) {
        if (e.clone) { if (e.el.parentNode) e.el.parentNode.removeChild(e.el); }
        else { e.el.object3D.scale.set(1, 1, 1); e.el.object3D.visible = true; }
      });
    });
    this.items = [];
  };

  // Replace stand-in targets in cards ("top" = the top predator) with a real species
  function resolveCards(list, cards) {
    var web = foodWeb(list), lv = levels(list, web);
    var animals = list.filter(function (s) { return s.rules.kind === 'animal'; }).sort(function (a, b) { return lv[b.key] - lv[a.key] || b.h - a.h; });
    var herb = list.filter(function (s) { return s.rules.kind === 'animal' && lv[s.key] === 2; }).sort(function (a, b) { return b.rules.start - a.rules.start; });
    return (cards || []).map(function (c) {
      var d = {}; for (var k in c) d[k] = c[k];
      if (d.target === 'top') d.target = animals[0] ? animals[0].key : '';
      if (d.target === 'herbivore') d.target = herb[0] ? herb[0].key : '';
      return d;
    }).filter(function (c) { return CARDS[c.type] && (CARDS[c.type].needs !== 'species' || list.some(function (s) { return s.key === c.target; })); });
  }

  // Did the prediction match? Compares the direction at the last year the student drew.
  function trend(v) { return v > 1.3 ? 'up' : v < 0.7 ? (v < 0.05 ? 'gone' : 'down') : 'same'; }
  var TREND_WORDS = { up: 'go up', down: 'go down', same: 'stay about the same', gone: 'disappear' };
  function feedback(run, series, preds, refs) {
    var out = [];
    series.forEach(function (s) {
      var p = preds && preds[s.key]; if (!p) return;
      var lastI = -1; p.forEach(function (v, i) { if (v != null) lastI = i; });
      if (lastI < 1) return;
      var step = run.steps[Math.min(run.steps.length - 1, lastI * run.sub)], actual = (step.pop[s.key] || 0) / (refs[s.key] || 1);
      var a = trend(p[lastI]), b = trend(actual), match = a === b || (a === 'down' && b === 'gone') || (a === 'gone' && b === 'down' && actual < 0.3);
      out.push({ ok: match, text: (match ? '✔ ' : '✘ ') + 'You predicted ' + s.name + ' would ' + TREND_WORDS[a] + ' by year ' + lastI + '. ' +
        (match ? 'It did.' : 'It ' + (b === 'same' ? 'stayed about the same' : b === 'gone' ? 'disappeared' : 'went ' + b) + '.') });
    });
    return out;
  }

  // ---------- the run panel (used in the builder and in the viewer) ----------
  //   opts: { host, fixed, title, images, getList(), getEl(id), env, scene, model (object to read/write: cards, predictions, years, explain, challenge),
  //           mode: 'build' | 'view' | 'break', onSave(), lockedCards, ghost, onClose }
  function RunPanel(opts) {
    injectCSS();
    var P = this; P.o = opts; P.t = 0; P.playing = false; P.run = null; P.speed = 1;
    var m = opts.model;
    m.cards = m.cards || []; m.predictions = m.predictions || {}; m.years = m.years || 20;
    var root = P.root = el('div', 'ecom-run' + (opts.fixed ? ' fixed' : '') + (opts.top ? ' top' : ''));
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Model run');
    root.innerHTML =
      '<div class="ecom-rhead"><h3>' + esc(opts.title || 'Run the model') + '</h3><span class="yr">Year 0</span><span class="sp"></span>' +
      '<label class="small" style="font-size:12px;color:#5d6a62">Run for <select data-a="years">' + [10, 20, 30, 50].map(function (y) { return '<option value="' + y + '">' + y + ' years</option>'; }).join('') + '</select></label>' +
      '<button data-a="min" title="Shrink or grow this panel">▾</button><button data-a="close" aria-label="Close">✕</button></div>' +
      '<div class="ecom-steps"><span data-s="1">1 · Predict</span><span data-s="2">2 · Run</span><span data-s="3">3 · Explain</span></div>' +
      '<div class="ecom-rbody"><div class="ecom-gwrap"><canvas aria-label="Population graph"></canvas><div class="ecom-ghint"></div></div>' +
      '<div class="ecom-side">' +
      '<div class="ecom-legend"></div>' +
      '<div class="ecom-ctrl"><button class="go" data-a="play">▶ Run</button><button data-a="reset">↺ Start over</button><button data-a="clear">✏️ Erase my sketch</button>' +
      '<label>Speed <input type="range" min="0.5" max="4" step="0.5" value="1" data-a="speed" style="width:70px"></label></div>' +
      '<div class="ecom-h4">What happens? <span style="text-transform:none;letter-spacing:0;font-weight:500">(disturbance cards)</span></div>' +
      '<div class="ecom-cards"></div><div class="ecom-addcards"></div>' +
      '<div class="ecom-results"></div>' +
      '</div></div>';
    (opts.host || document.body).appendChild(root);
    P.cv = root.querySelector('canvas'); P.hint = root.querySelector('.ecom-ghint');
    var yrSel = root.querySelector('[data-a=years]');
    if (m.challenge && m.challenge.years) { m.years = m.challenge.years; yrSel.disabled = true; }
    yrSel.value = String(m.years);
    if (!yrSel.value) { yrSel.value = '20'; m.years = 20; }
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) P.action(b.dataset.a, b, e); });
    root.addEventListener('change', function (e) { var a = e.target.dataset.a; if (a) P.change(a, e.target); });
    root.addEventListener('input', function (e) { if (e.target.dataset.a === 'speed') P.speed = +e.target.value; });
    // sketching a prediction
    var drawing = false, lastYr = null;
    function yrVal(e) {
      var r = P.cv.getBoundingClientRect(), mp = P.go && P.go._map; if (!mp) return null;
      var px = e.clientX - r.left, py = e.clientY - r.top;
      var yr = Math.round((px - mp.L) / mp.gw * mp.years), v = (1 - (py - mp.T) / mp.gh) * mp.maxY;
      if (yr < 0 || yr > mp.years) return null;
      return [yr, Math.max(0, Math.min(mp.maxY, v))];
    }
    function put(p) {
      var arr = m.predictions[P.active] = m.predictions[P.active] || [];
      if (lastYr != null && Math.abs(p[0] - lastYr) > 1) {
        var a = arr[lastYr], s = p[0] > lastYr ? 1 : -1;
        for (var y = lastYr + s; y !== p[0]; y += s) arr[y] = a + (p[1] - a) * (y - lastYr) / (p[0] - lastYr);
      }
      arr[p[0]] = p[1]; lastYr = p[0];
    }
    P.cv.addEventListener('pointerdown', function (e) {
      if (P.playing || !P.active || P.o.noSketch) return;
      var p = yrVal(e); if (!p) return;
      drawing = true; lastYr = null; P.cv.setPointerCapture(e.pointerId);
      if (P.run && P.t > 0) { P.t = 0; P.run = null; P.renderResults(); P.showScene(); }
      put(p); P.draw(); e.preventDefault();
    });
    P.cv.addEventListener('pointermove', function (e) { if (!drawing) return; var p = yrVal(e); if (p) { put(p); P.draw(); } });
    function end() { if (drawing) { drawing = false; P.save(); P.step(); } }
    P.cv.addEventListener('pointerup', end); P.cv.addEventListener('pointercancel', end);
    P._resize = function () { P.draw(); }; window.addEventListener('resize', P._resize);
    P.refresh();
  }
  RunPanel.prototype.save = function () { if (this.o.onSave) this.o.onSave(); };
  RunPanel.prototype.refresh = function () {
    // re-read the species (rules may have changed) and rebuild everything except the run
    var P = this, m = P.o.model;
    P.list = P.o.getList();
    P.cards = resolveCards(P.list, (P.o.lockedCards || []).concat(m.cards));
    var sim = simulate(P.list, { years: m.years, cards: P.cards });
    P.preview = sim;
    P.series = sim.species.map(function (s, i) { return { key: s.key, name: s.name, color: COLORS[i % COLORS.length], sp: s, late: !sim.start[s.key] || sim.steps[0].pop[s.key] === 0 }; });
    P.refs = {}; sim.species.forEach(function (s) { P.refs[s.key] = s.rules.start || 1; });
    if (!P.active || !P.series.some(function (s) { return s.key === P.active; })) P.active = P.series.length ? P.series[0].key : null;
    P.renderLegend(); P.renderCards(); P.renderResults(); P.step(); P.draw();
    if (P.scenePop) { P.scenePop.destroy(); P.scenePop = null; }
    P.showScene();
  };
  RunPanel.prototype.showScene = function () {
    var P = this;
    if (!P.o.scene) return;
    if (!P.scenePop) P.scenePop = new ScenePop(P.o.scene, P.preview.species, P.o.getEl, P.o.env);
    var R = P.run || P.preview, pop = R.steps[Math.max(0, Math.min(R.steps.length - 1, Math.round(P.t * R.sub)))].pop;
    P.scenePop.show(pop, P.refs);
  };
  RunPanel.prototype.step = function () {
    var P = this, s = P.root.querySelectorAll('[data-s]'), m = P.o.model, k = 1;
    var hasPred = Object.keys(m.predictions || {}).some(function (k) { return (m.predictions[k] || []).some(function (v) { return v != null; }); });
    if (P.run && P.t >= P.run.years) k = 3; else if (P.playing || (P.run && P.t > 0)) k = 2; else k = 1;
    s.forEach(function (n) { n.classList.toggle('on', +n.dataset.s === k); });
    var act = P.series.filter(function (x) { return x.key === P.active; })[0];
    P.hint.textContent = P.o.noSketch ? '' : k === 1 ? (act ? (hasPred ? 'Draw lines for other organisms too (pick one above), or press Run.' : 'Predict first: pick an organism on the right, then draw on the graph what you think its population will do.') + ' Dashed lines are predictions.' : '') :
      k === 2 ? 'Watch the graph and the scene. Each line shows a population compared to where it started.' : 'Compare the solid lines (what happened) with your dashed lines (what you predicted).';
  };
  RunPanel.prototype.renderLegend = function () {
    var P = this, box = P.root.querySelector('.ecom-legend'), run = P.run || P.preview;
    var i = Math.max(0, Math.min(run.steps.length - 1, Math.round(P.t * run.sub))), pop = run.steps[i].pop;
    box.innerHTML = P.series.map(function (s) {
      var im = imgFor(s.sp, P.o.images()), n = pop[s.key] || 0, gone = P.run && run.extinct[s.key] != null && n <= 0;
      return '<button data-a="pick" data-key="' + esc(s.key) + '" aria-pressed="' + (s.key === P.active) + '" class="' + (gone ? 'gone' : '') + '" title="Pick to draw your prediction for ' + esc(s.name) + '">' +
        '<i style="background:' + s.color + '"></i>' + (im ? '<img alt="" src="' + im + '">' : '') + esc(s.name) + ' <b>' + fmt(n) + '</b></button>';
    }).join('') || '<p class="ecom-note">Add organisms to your ecosystem first.</p>';
  };
  RunPanel.prototype.renderCards = function () {
    var P = this, m = P.o.model, box = P.root.querySelector('.ecom-cards'), add = P.root.querySelector('.ecom-addcards');
    var locked = (P.o.lockedCards || []).map(function (c) { return { c: c, locked: true }; }), mine = m.cards.map(function (c, i) { return { c: c, i: i }; });
    var animals = P.list;
    function targetSel(c, i, dis) {
      var C = CARDS[c.type];
      if (C.needs === 'species') {
        var opts = (c.target === 'top' ? '<option value="top">the top predator</option>' : '') + (c.target === 'herbivore' ? '<option value="herbivore">the most common plant-eater</option>' : '') +
          animals.map(function (s) { return '<option value="' + esc(s.key) + '"' + (s.key === c.target ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('');
        return '<select data-a="ctarget" data-i="' + i + '"' + (dis ? ' disabled' : '') + '>' + (c.target ? '' : '<option value="">pick one…</option>') + opts + '</select>';
      }
      if (C.needs === 'invader') return '<select data-a="ctarget" data-i="' + i + '"' + (dis ? ' disabled' : '') + '>' + Object.keys(INVADERS).map(function (k) { return '<option value="' + k + '"' + (k === c.target ? ' selected' : '') + '>' + esc(INVADERS[k].name) + '</option>'; }).join('') + '</select>';
      return '';
    }
    box.innerHTML = locked.concat(mine).map(function (it) {
      var c = it.c, C = CARDS[c.type]; if (!C) return '';
      var dis = !!it.locked, i = dis ? -1 : it.i;
      return '<div class="ecom-card' + (dis ? ' locked' : '') + '" style="background:' + C.color + '" title="' + esc(C.text) + '"><span class="t">' + C.icon + ' ' + esc(C.name) + '</span>' +
        targetSel(c, i, dis) + ' year <input type="number" min="0" max="49" value="' + c.year + '" data-a="cyear" data-i="' + i + '"' + (dis ? ' disabled' : '') + '>' +
        (c.type === 'drought' ? ' for <input type="number" min="1" max="10" value="' + (c.duration || 3) + '" data-a="cdur" data-i="' + i + '"' + (dis ? ' disabled' : '') + '> yrs' : '') +
        (dis ? '' : '<button data-a="cdel" data-i="' + i + '" aria-label="Remove card">✕</button>') + '</div>';
    }).join('') || '<p class="ecom-note" style="margin:0">No surprises yet. Add a card to see how your ecosystem handles it.</p>';
    add.innerHTML = CARD_ORDER.map(function (k) { return '<button data-a="cadd" data-type="' + k + '" title="' + esc(CARDS[k].text) + '">' + CARDS[k].icon + ' ' + esc(CARDS[k].name) + '</button>'; }).join('');
  };
  RunPanel.prototype.renderResults = function () {
    var P = this, box = P.root.querySelector('.ecom-results'), m = P.o.model;
    if (!P.run || P.t < P.run.years) {
      box.innerHTML = m.challenge ? '<div class="ecom-h4">Challenge</div><p class="ecom-note" style="margin:0">' + esc(m.challenge.text || '') + '</p>' : '';
      return;
    }
    var sum = summarize(P.run), fb = feedback(P.run, P.series, m.predictions, P.refs), html = '';
    if (m.challenge) {
      var lost = P.run.species.filter(function (s) { return !s.invader && P.run.extinct[s.key] != null; });
      var need = m.challenge.goal === 'n' ? Math.max(0, +m.challenge.n || 0) : 0, ok = lost.length <= need;
      html += '<div class="goal ' + (ok ? 'yes' : 'no') + '">' + (ok ? '🏆 Challenge met! ' : 'Not yet. ') +
        (lost.length ? lost.length + ' species disappeared' + (need ? ' (the goal allows ' + need + ')' : '') + '.' : 'No species disappeared.') + '</div>';
    }
    html += '<div class="ecom-h4">What happened</div><ul class="ecom-sum">' + sum.map(function (s) { return '<li class="' + s.kind + '">' + esc(s.text) + '</li>'; }).join('') + '</ul>';
    if (fb.length) html += '<div class="ecom-h4">Your predictions</div><ul class="ecom-fb">' + fb.map(function (f) { return '<li>' + esc(f.text) + '</li>'; }).join('') + '</ul>';
    html += '<div class="ecom-h4">Explain</div><textarea data-a="explain" placeholder="What happened, and why? Use the food web: who eats whom, and what changed?">' + esc(m.explain || '') + '</textarea>';
    if (P.o.extraResults) html += P.o.extraResults();
    box.innerHTML = html;
    var ta = box.querySelector('textarea');
    if (ta) ta.addEventListener('input', function () { m.explain = ta.value; P.save(); });
    if (P.o.afterResults) P.o.afterResults(box, P);
  };
  RunPanel.prototype.draw = function () {
    var P = this, m = P.o.model;
    P.go = { years: m.years, series: P.series, refs: P.refs, run: P.run, t: P.t, preds: m.predictions, ghost: P.o.ghost, active: P.active, cards: P.cards,
      empty: P.series.length ? '' : 'Add organisms to your ecosystem first' };
    drawGraph(P.cv, P.go);
    P.root.querySelector('.yr').textContent = 'Year ' + Math.floor(P.t + 1e-6);
    if (P.o.onDraw) P.o.onDraw(P);
  };
  RunPanel.prototype.play = function () {
    var P = this, m = P.o.model;
    if (!P.series.length) return;
    if (!P.run || P.t >= P.run.years) { P.refresh(); P.run = simulate(P.list, { years: m.years, cards: P.cards }); P.t = 0; P.renderResults(); }
    P.playing = true; P.step(); P.btn();
    var last = performance.now();
    function frame(now) {
      if (!P.playing) return;
      var dt = Math.max(0, Math.min(0.1, (now - last) / 1000)); last = Math.max(last, now);
      P.t = Math.min(P.run.years, P.t + dt * P.speed * 1.25);
      P.draw(); P.renderLegend(); P.showScene();
      if (P.t >= P.run.years) { P.playing = false; P.btn(); P.step(); P.renderResults(); P.renderLegend(); if (P.o.onFinish) P.o.onFinish(P); return; }
      P._raf = requestAnimationFrame(frame);
    }
    P._raf = requestAnimationFrame(frame);
  };
  RunPanel.prototype.pause = function () { this.playing = false; cancelAnimationFrame(this._raf); this.btn(); this.step(); };
  RunPanel.prototype.btn = function () {
    var b = this.root.querySelector('[data-a=play]');
    b.textContent = this.playing ? '⏸ Pause' : (this.run && this.t > 0 && this.t < this.run.years ? '▶ Keep going' : this.run && this.t >= this.run.years ? '▶ Run again' : '▶ Run');
  };
  RunPanel.prototype.action = function (a, b) {
    var P = this, m = P.o.model;
    if (a === 'play') { if (P.playing) P.pause(); else P.play(); }
    else if (a === 'reset') { P.pause(); P.run = null; P.t = 0; P.refresh(); P.btn(); }
    else if (a === 'clear') { if (P.active && m.predictions[P.active]) { delete m.predictions[P.active]; P.save(); P.draw(); P.step(); } }
    else if (a === 'pick') { P.active = b.dataset.key; P.renderLegend(); P.draw(); P.step(); }
    else if (a === 'close') { P.close(); }
    else if (a === 'min') { var mn = P.root.classList.toggle('min'); b.textContent = mn ? '▴' : '▾'; if (!mn) setTimeout(function () { P.draw(); }, 0); }
    else if (a === 'cadd') {
      var t = b.dataset.type, C = CARDS[t], c = { type: t, year: 5 };
      if (t === 'drought') c.duration = 3;
      if (C.needs === 'invader') c.target = 'hogs';
      if (C.needs === 'species') {
        var web = foodWeb(P.list), lv = levels(P.list, web), an = P.list.filter(function (s) { return s.rules.kind === 'animal'; }).sort(function (x, y) { return lv[y.key] - lv[x.key]; });
        c.target = t === 'remove' && an[0] ? an[0].key : t === 'arrive' && an[0] ? an[0].key : '';
        if (t === 'arrive') c.year = 10;
      }
      m.cards.push(c); P.save(); P.run = null; P.t = 0; P.refresh(); P.btn();
    }
    else if (a === 'cdel') { m.cards.splice(+b.dataset.i, 1); P.save(); P.run = null; P.t = 0; P.refresh(); P.btn(); }
  };
  RunPanel.prototype.change = function (a, t) {
    var P = this, m = P.o.model, i = +t.dataset.i;
    if (a === 'years') { m.years = +t.value; }
    else if (a === 'cyear' && m.cards[i]) m.cards[i].year = Math.max(0, Math.min(49, Math.round(+t.value || 0)));
    else if (a === 'cdur' && m.cards[i]) m.cards[i].duration = Math.max(1, Math.min(10, Math.round(+t.value || 1)));
    else if (a === 'ctarget' && m.cards[i]) m.cards[i].target = t.value;
    else return;
    P.save(); P.pause(); P.run = null; P.t = 0; P.refresh(); P.btn();
  };
  RunPanel.prototype.close = function () {
    var P = this; P.pause();
    if (P.scenePop) { P.scenePop.destroy(); P.scenePop = null; }
    window.removeEventListener('resize', P._resize);
    if (P.root.parentNode) P.root.parentNode.removeChild(P.root);
    if (P.o.onClose) P.o.onClose();
  };
  // A picture of the graph (for reports)
  RunPanel.prototype.snapshot = function () {
    var c = document.createElement('canvas'); c.width = 1400; c.height = 640;
    var o = {}; for (var k in this.go) o[k] = this.go[k];
    graphOn(c.getContext('2d'), 1400, 640, o, true);
    return c.toDataURL('image/png');
  };

  M.webSVG = webSVG; M.RunPanel = RunPanel; M.ScenePop = ScenePop; M.resolveCards = resolveCards; M.injectCSS = injectCSS; M.COLORS = COLORS;
  M.esc = esc; M.imgFor = imgFor; M.ROLE_NAMES = ROLE_NAMES;

  // ======================================================================
  // 6. THE BUILDER'S "3 · MODEL" TAB
  // ======================================================================
  function readChallenge() {
    try {
      var q = new URLSearchParams(location.search).get('challenge');
      if (!q) return null;
      var c = JSON.parse(decodeURIComponent(escape(atob(q.replace(/-/g, '+').replace(/_/g, '/')))));
      return c && typeof c === 'object' ? c : null;
    } catch (e) { return null; }
  }
  function challengeLink(c) {
    var b = btoa(unescape(encodeURIComponent(JSON.stringify(c)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return location.href.split('?')[0].split('#')[0] + '?challenge=' + b;
  }
  function challengeText(c) {
    if (c.text) return c.text;
    var parts = (c.cards || []).map(function (k) {
      var C = CARDS[k.type], who = k.target === 'top' ? ' (the top predator)' : k.target === 'herbivore' ? ' (the most common plant-eater)' : k.type === 'invasive' && INVADERS[k.target] ? ': ' + INVADERS[k.target].name : '';
      return C.name.toLowerCase() + who + ' in year ' + k.year;
    });
    return 'Your ecosystem has to last ' + (c.years || 20) + ' years' + (parts.length ? ' with ' + parts.join(', ') : '') + '.';
  }

  M.mountBuilder = function (B) {
    injectCSS();
    var $ = function (s) { return document.querySelector(s); };
    var tabs = $('.tabs'), left = $('#left');
    if (!tabs || !left || $('#pane-model')) return;
    var tab = el('button', '', '3 · Model'); tab.setAttribute('role', 'tab'); tab.setAttribute('aria-selected', 'false'); tab.dataset.tab = 'model';
    tabs.appendChild(tab);
    tabs.querySelectorAll('button').forEach(function (b) { b.style.padding = '12px 4px'; b.style.fontSize = '13px'; });
    var pane = el('div', 'pane'); pane.id = 'pane-model'; left.appendChild(pane);
    tab.addEventListener('click', function () {
      document.querySelectorAll('.tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === tab); });
      document.querySelectorAll('.pane').forEach(function (p) { p.classList.toggle('on', p === pane); });
      render();
    });
    var openKey = null, panel = null, renderT = null, selfSave = false;
    function save() { selfSave = true; try { B.save(); } finally { selfSave = false; } }

    function model() { var st = B.state(); if (!st.model) st.model = {}; var m = st.model; m.species = m.species || {}; m.cards = m.cards || []; m.predictions = m.predictions || {}; return m; }
    var ch = readChallenge();
    function applyChallenge() {
      if (!ch) return;
      var m = model();
      if (JSON.stringify(m.challenge || null) !== JSON.stringify(ch)) { m.challenge = ch; m.years = ch.years || 20; save(); }
    }
    function list() {
      var st = B.state();
      return speciesList(st.organisms, model());
    }
    function over(key) { var m = model(); return (m.species[key] = m.species[key] || {}); }
    function tidy(key) { var m = model(); if (m.species[key] && !Object.keys(m.species[key]).length) delete m.species[key]; }

    function render() {
      if (!pane.classList.contains('on')) return;
      var st = B.state(), m = model(), L = list(), web = foodWeb(L), by = {}, lv = levels(L, web);
      L.forEach(function (s) { by[s.key] = s; });
      var warns = checks(L, web);
      // role check: what the student picked vs what the food web says
      L.forEach(function (s) {
        var sug = suggestedRole(s, web, lv, by), mine = s.role;
        if (mine && mine !== 'abiotic' && sug && mine !== sug && !(mine === 'tertiary' && sug === 'secondary' && !web.eatenBy[s.key].length))
          warns.push({ level: 'info', key: s.key, text: 'You marked ' + s.name + ' as a ' + (ROLE_NAMES[mine] || mine).toLowerCase() + '. Based on what it eats here, the model calls it a ' + ROLE_NAMES[sug].toLowerCase() + '. Who is right?' });
      });
      var html = '';
      if (m.challenge) html += '<div class="ecom-challenge"><b>🏆 Challenge from your teacher</b>' + esc(challengeText(m.challenge)) +
        '<br><span style="color:#6b5410">Goal: ' + (m.challenge.goal === 'n' ? 'no more than ' + (+m.challenge.n || 0) + ' species disappear' : 'no species disappears') + '.</span></div>';
      html += '<h2>Your food web</h2><p class="ecom-note">Built from the organisms you placed. Arrows point from food to eater, the way energy flows. Click one to see its rules.</p>' +
        '<div class="ecom-web">' + webSVG(L, web, st.images, 298) + '</div>';
      html += '<h2>Check your food web</h2><ul class="ecom-checks">' + (warns.length ? warns.map(function (w) {
        return '<li class="' + w.level + '"' + (w.key ? ' data-key="' + esc(w.key) + '"' : '') + '>' + esc(w.text) + '</li>';
      }).join('') : L.length ? '<li class="ok">Every animal has food, and every food chain starts with a producer.</li>' : '<li class="info">Add plants and animals in <b>2 · Organisms</b>.</li>') + '</ul>';
      html += '<button class="ecom-big" data-a="run">▶ Predict and run the model</button>';
      html += '<h2>Populations and rules</h2><p class="ecom-note">Each picture you place stands for a group. Open one to see the rules the model uses, and change any rule you disagree with.</p>';
      html += L.map(function (s, i) { return speciesHTML(s, web, lv, by, i); }).join('') || '<p class="ecom-note">Nothing yet.</p>';
      html += teacherHTML(m);
      pane.innerHTML = html;
    }

    function chipsFor(keys, by, removable, of) {
      return keys.map(function (k) {
        var s = by[k]; if (!s) return '';
        return '<span class="ecom-chip' + (removable ? '' : ' ro') + '">' + (imgFor(s, B.state().images) ? '<img alt="" src="' + imgFor(s, B.state().images) + '">' : '') + esc(s.name) +
          (removable ? '<button data-a="unlink" data-key="' + esc(of) + '" data-food="' + esc(k) + '" title="' + esc(by[of].name) + ' does not eat this">✕</button>' : '') + '</span>';
      }).join('');
    }
    function num(key, field, val, step, min) {
      return '<input type="number" data-a="rule" data-key="' + esc(key) + '" data-f="' + field + '" value="' + (+(+val).toFixed(2)) + '" step="' + (step || 1) + '" min="' + (min == null ? 0 : min) + '">';
    }
    function speciesHTML(s, web, lv, by, i) {
      var r = s.rules, st = B.state(), im = imgFor(s, st.images), sug = suggestedRole(s, web, lv, by);
      var h = '<details class="ecom-sp" data-key="' + esc(s.key) + '"' + (openKey === s.key ? ' open' : '') + '><summary>' +
        '<span class="sw" style="background:' + COLORS[i % COLORS.length] + '"></span>' + (im ? '<img alt="" src="' + im + '">' : '<span class="ph"></span>') +
        '<span class="nm">' + esc(s.name) + '<small>' + (r.kind === 'unknown' ? 'Food unknown' : ROLE_NAMES[sug] || '') + (s.count > 1 ? ' · ' + s.count + ' pictures' : '') + '</small></span>' +
        (s.changed ? '<span class="badge" title="You changed a rule">edited</span>' : '') + '<span class="n" title="Starting number">' + fmt(r.start) + '</span></summary><div class="ecom-rules">';
      h += '<div class="rl">Start with ' + num(s.key, 'start', r.start, 1, 0) + (r.kind === 'plant' ? (r.value >= 10 ? ' plants' : ' plants') : '') + '</div>';
      if (r.kind === 'plant') {
        h += '<div class="rl">Each year it can grow back ' + num(s.key, 'growth', r.growth, 0.1, 0) + ' <span class="why">(1 = can double)</span></div>' +
          '<div class="rl">There’s room for ' + num(s.key, 'room', r.room, 1, 1) + ' of them</div>' +
          '<div class="rl">One is worth ' + num(s.key, 'value', r.value, 0.5, 0.1) + ' food points</div>' +
          '<div class="lbl">What it gives to animals</div>' + groupButtons(s, 'is', 'GLSFA');
      } else {
        h += '<div class="rl">Each one needs ' + num(s.key, 'need', r.need, 0.5, 0.1) + ' food points a year</div>';
        if (r.kind !== 'decomposer') h += '<div class="rl">One is worth ' + num(s.key, 'value', r.value, 0.5, 0.1) + ' food points to whatever eats it</div>';
        h += '<div class="rl">A pair has ' + num(s.key, 'babies', r.babies, 0.5, 0) + ' babies a year when well fed</div>' +
          '<div class="rl">It usually lives ' + num(s.key, 'life', r.life, 1, 0.5) + ' years</div>' +
          '<div class="rl">There’s room for ' + num(s.key, 'room', r.room, 1, 1) + ' <span class="why">(space, dens, nests)</span></div>';
        if (r.kind === 'decomposer') h += '<p class="why">Decomposers eat dead plants, dead animals, and waste. They return nutrients to the soil so plants can keep growing.</p>';
        else {
          h += '<div class="lbl">Eats here</div><div class="ecom-chips">' + (chipsFor(web.eats[s.key], by, true, s.key) || '<span class="why">Nothing here yet.</span>') + '</div>';
          var others = Object.keys(by).filter(function (k) { return k !== s.key && web.eats[s.key].indexOf(k) < 0; });
          if (others.length) h += '<div class="rl"><select data-a="link" data-key="' + esc(s.key) + '"><option value="">+ It also eats…</option>' + others.map(function (k) { return '<option value="' + esc(k) + '">' + esc(by[k].name) + '</option>'; }).join('') + '</select></div>';
          h += '<div class="lbl">Kinds of food it eats</div>' + groupButtons(s, 'eats', 'GLSFAKIWCYXRBMHNPD');
        }
      }
      var eaters = web.eatenBy[s.key].filter(function (k) { return by[k].rules.kind !== 'decomposer'; });
      h += '<div class="lbl">Eaten by here</div><div class="ecom-chips">' + (chipsFor(eaters, by, false) || '<span class="why">Nothing here eats it.</span>') + '</div>';
      if (r.kind !== 'plant' && r.kind !== 'decomposer') h += '<div class="lbl">It belongs to</div>' + groupButtons(s, 'is', 'IWCYXRBMHNP');
      if (!s.known && r.kind !== 'unknown') h += '<p class="why">EcoBuild guessed this organism’s food from its name. Check that it’s right.</p>';
      if (s.changed) h += '<button class="reset" data-a="resetsp" data-key="' + esc(s.key) + '">↺ Use EcoBuild’s rules again</button>';
      return h + '</div></details>';
    }
    function groupButtons(s, field, letters) {
      var have = s.diet[field];
      return '<div class="ecom-grp">' + letters.split('').map(function (g) {
        var G = GNAME[g]; return '<button data-a="grp" data-key="' + esc(s.key) + '" data-f="' + field + '" data-g="' + g + '" aria-pressed="' + (have.indexOf(g) >= 0) + '" title="' + esc(G[1]) + '">' + G[2] + ' ' + esc(G[1]) + '</button>';
      }).join('') + '</div>';
    }
    function teacherHTML(m) {
      var c = m.challengeDraft || { years: 20, cards: [{ type: 'drought', year: 5, duration: 3 }], goal: 'all', n: 1, text: '' };
      return '<details class="ecom-teacher"' + (m._teacherOpen ? ' open' : '') + '><summary>For teachers: make a challenge link</summary>' +
        '<p class="ecom-note">Students who open your link get this challenge in their Model tab. The surprises are locked, and the model tells them if they met the goal.</p>' +
        '<label>Years</label><select data-a="tyears">' + [10, 20, 30, 50].map(function (y) { return '<option' + (y === c.years ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select>' +
        '<label>Surprises</label>' + c.cards.map(function (k, i) {
          return '<div class="rl" style="display:flex;gap:4px;align-items:center;margin:3px 0;flex-wrap:wrap"><select data-a="ttype" data-i="' + i + '">' +
            ['drought', 'wildfire', 'remove', 'disease', 'invasive', 'subdivision'].map(function (t) { return '<option value="' + t + '"' + (t === k.type ? ' selected' : '') + '>' + CARDS[t].icon + ' ' + CARDS[t].name + '</option>'; }).join('') + '</select>' +
            (k.type === 'remove' || k.type === 'disease' ? '<select data-a="ttarget" data-i="' + i + '"><option value="top"' + (k.target === 'top' ? ' selected' : '') + '>top predator</option><option value="herbivore"' + (k.target === 'herbivore' ? ' selected' : '') + '>main plant-eater</option></select>' : '') +
            (k.type === 'invasive' ? '<select data-a="ttarget" data-i="' + i + '">' + Object.keys(INVADERS).map(function (v) { return '<option value="' + v + '"' + (k.target === v ? ' selected' : '') + '>' + INVADERS[v].name + '</option>'; }).join('') + '</select>' : '') +
            ' yr <input type="number" style="width:50px" min="0" max="49" value="' + k.year + '" data-a="tyear" data-i="' + i + '"><button data-a="tdel" data-i="' + i + '" style="padding:2px 7px">✕</button></div>';
        }).join('') + '<button data-a="tadd" style="font-size:12px;padding:3px 8px">+ Add a surprise</button>' +
        '<label>Goal</label><select data-a="tgoal"><option value="all"' + (c.goal !== 'n' ? ' selected' : '') + '>No species disappears</option><option value="n"' + (c.goal === 'n' ? ' selected' : '') + '>Lose no more than…</option></select>' +
        (c.goal === 'n' ? ' <input type="number" min="0" style="width:56px" value="' + (c.n || 1) + '" data-a="tn"> species' : '') +
        '<label>Instructions <span class="muted">(optional; leave blank to use the summary below)</span></label><textarea rows="2" data-a="ttext" placeholder="e.g. Build a Big Bend food web that can survive a drought.">' + esc(c.text || '') + '</textarea>' +
        '<p class="ecom-note" style="margin-top:6px"><b>Students will see:</b> ' + esc(challengeText(c)) + '</p>' +
        '<button data-a="tcopy" class="ecom-big" style="margin-top:6px;font-size:13px;padding:8px">Copy challenge link</button></details>';
    }

    // ---- events ----
    pane.addEventListener('click', function (e) {
      var node = e.target.closest('.node'), li = e.target.closest('.ecom-checks li[data-key]');
      if (node || li) {
        openKey = (node || li).dataset.key; render();
        var d = pane.querySelector('details.ecom-sp[data-key="' + CSS_esc(openKey) + '"]'); if (d) d.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.dataset.a, m = model(), key = b.dataset.key;
      if (a === 'run') openPanel();
      else if (a === 'unlink') {
        var o = over(key), food = b.dataset.food;
        o.add = (o.add || []).filter(function (k) { return k !== food; }); if (!o.add.length) delete o.add;
        o.remove = (o.remove || []).concat([food]); changed();
      } else if (a === 'grp') {
        var s = list().filter(function (x) { return x.key === key; })[0]; if (!s) return;
        var f = b.dataset.f, g = b.dataset.g, cur = s.diet[f].slice(), i = cur.indexOf(g);
        if (i >= 0) cur.splice(i, 1); else cur.push(g);
        var ov = over(key); ov[f] = cur.join('');
        if (ov[f] === s.baseDiet[f].join('')) delete ov[f];
        tidy(key); changed();
      } else if (a === 'resetsp') { delete m.species[key]; changed(); }
      else if (a === 'tadd') { draft().cards.push({ type: 'wildfire', year: 10 }); m._teacherOpen = true; save(); render(); }
      else if (a === 'tdel') { draft().cards.splice(+b.dataset.i, 1); save(); render(); }
      else if (a === 'tcopy') {
        var c = JSON.parse(JSON.stringify(draft())); if (!c.text) delete c.text; if (c.goal !== 'n') delete c.n;
        var link = challengeLink(c);
        (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(function () { B.toast('Challenge link copied. Paste it into D2L or an email for your students.'); })
          .catch(function () { window.prompt('Copy this challenge link:', link); });
      }
    });
    pane.addEventListener('toggle', function (e) {
      var d = e.target; if (!d.classList || !d.classList.contains('ecom-sp')) return;
      if (d.open) { openKey = d.dataset.key; pane.querySelectorAll('details.ecom-sp[open]').forEach(function (x) { if (x !== d) x.open = false; }); }
      else if (openKey === d.dataset.key) openKey = null;
    }, true);
    pane.addEventListener('toggle', function (e) { if (e.target.classList && e.target.classList.contains('ecom-teacher')) model()._teacherOpen = e.target.open; }, true);
    pane.addEventListener('change', function (e) {
      var t = e.target, a = t.dataset.a, key = t.dataset.key, m = model();
      if (a === 'rule') {
        var v = parseFloat(t.value); if (!isFinite(v)) return;
        over(key)[t.dataset.f] = Math.max(+t.min || 0, v); changed();
      } else if (a === 'link' && t.value) {
        var o = over(key); o.remove = (o.remove || []).filter(function (k) { return k !== t.value; }); if (!o.remove.length) delete o.remove;
        o.add = (o.add || []).concat([t.value]); changed();
      } else if (a === 'tyears') { draft().years = +t.value; save(); render(); }
      else if (a === 'ttype') { var c = draft().cards[+t.dataset.i]; c.type = t.value; c.target = t.value === 'invasive' ? 'hogs' : (t.value === 'remove' || t.value === 'disease') ? 'top' : undefined; if (t.value === 'drought') c.duration = 3; save(); render(); }
      else if (a === 'ttarget') { draft().cards[+t.dataset.i].target = t.value; save(); render(); }
      else if (a === 'tyear') { draft().cards[+t.dataset.i].year = Math.max(0, Math.min(49, Math.round(+t.value || 0))); save(); render(); }
      else if (a === 'tgoal') { draft().goal = t.value; save(); render(); }
      else if (a === 'tn') { draft().n = Math.max(0, Math.round(+t.value || 0)); save(); render(); }
      else if (a === 'ttext') { draft().text = t.value; save(); render(); }
    });
    function draft() { var m = model(); return (m.challengeDraft = m.challengeDraft || { years: 20, cards: [{ type: 'drought', year: 5, duration: 3 }], goal: 'all', n: 1, text: '' }); }
    function CSS_esc(s) { return String(s).replace(/["\\]/g, '\\$&'); }
    function changed() { save(); render(); if (panel) panel.refresh(); }

    function openPanel() {
      if (panel) { panel.root.classList.remove('min'); return; }
      var stage = $('#stage'), st = B.state(), m = model();
      stage.classList.add('ecom-running');
      panel = new RunPanel({
        host: stage, top: true, title: 'Run the model', scene: B.scene, env: st.env, model: m,
        images: function () { return B.state().images; },
        getList: list, getEl: B.entity,
        lockedCards: m.challenge ? m.challenge.cards || [] : [],
        onSave: function () { save(); },
        onClose: function () { panel = null; stage.classList.remove('ecom-running'); },
        onFinish: function (P) {
          m.lastRun = { at: new Date().toISOString(), years: P.run.years, cards: P.cards,
            result: P.run.species.map(function (s) { return { name: s.name, start: Math.round(P.run.start[s.key] || 0), end: Math.round(P.run.steps[P.run.steps.length - 1].pop[s.key] || 0), gone: P.run.extinct[s.key] != null ? Math.ceil(P.run.extinct[s.key]) : null }; }) };
          save();
        }
      });
    }

    // Re-draw when the ecosystem changes (organisms added, renamed, moved...)
    M.changed = function () {
      if (selfSave) return;
      clearTimeout(renderT);
      renderT = setTimeout(function () {
        applyChallenge();
        // organisms changed: the population display must be rebuilt
        if (panel && !panel.playing) panel.refresh();
        var active = document.activeElement;
        if (active && pane.contains(active) && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT')) return;
        render();
      }, 250);
    };
    applyChallenge();
    if (ch) { setTimeout(function () { tab.click(); B.toast('Your teacher sent a challenge. It’s in the Model tab.'); }, 600); }
  };

  // ======================================================================
  // 7. THE VIEWER (exported ecosystems and the class gallery)
  // ======================================================================
  M.mountViewer = function (data, scene) {
    injectCSS();
    var orgs = (data.organisms || []).map(function (o) { return o; }), saved = data.model || {};
    function list() { return speciesList(orgs, saved); }
    var L0 = list();
    if (L0.filter(function (s) { return s.rules.kind !== 'unknown'; }).length < 2) return;
    var hud = document.getElementById('hud'); if (!hud) return;
    var bRun = el('button', '', '📈 Run the model'), bBreak = el('button', '', '💥 Break it');
    bRun.title = 'See how the populations change over the years'; bBreak.title = 'Add surprises like a drought or an invasive species, and explain why the ecosystem collapsed or held';
    hud.appendChild(bRun); hud.appendChild(bBreak);
    var panel = null, mode = null, getEl = function (id) { return scene.querySelector('[data-id="' + String(id).replace(/["\\]/g, '\\$&') + '"]'); };
    var tester = '';

    function open(which) {
      if (panel) { var same = mode === which; panel.close(); if (same) return; }
      mode = which;
      var guide = document.getElementById('guide'); if (guide) guide.classList.remove('open');
      var m = which === 'run'
        ? { cards: JSON.parse(JSON.stringify(saved.cards || [])), predictions: {}, years: saved.years || 20, challenge: saved.challenge || null, explain: '' }
        : { cards: [], predictions: {}, years: 20, explain: '' };
      var ghost = which === 'run' && saved.predictions && Object.keys(saved.predictions).length ? saved.predictions : null;
      panel = new RunPanel({
        host: document.body, fixed: true, scene: scene, env: data.env, model: m, ghost: ghost,
        title: which === 'run' ? 'Run the model' : '💥 Break this ecosystem',
        images: function () { return ECO.images; }, getList: list, getEl: getEl,
        lockedCards: which === 'run' && saved.challenge ? saved.challenge.cards || [] : [],
        onClose: function () { panel = null; mode = null; drawBoard(); },
        onDraw: function () { drawBoard(); },
        extraResults: function () {
          var h = '';
          if (which === 'run' && saved.explain) h += '<div class="ecom-h4">The builder’s explanation</div><p class="ecom-note" style="white-space:pre-wrap;margin:0">' + esc(saved.explain) + '</p>';
          if (which === 'break') h += '<div class="ecom-h4">Your report</div><input type="text" data-r="name" placeholder="Your name" value="' + esc(tester) + '" style="width:100%;padding:5px 7px;border:1px solid #cfd5cb;border-radius:6px;margin-bottom:6px">' +
            '<button class="go" data-r="report" style="width:100%">⬇ Download my report</button><p class="ecom-note">Turn in the report file where your teacher asks (for example, in D2L).</p>';
          return h;
        },
        afterResults: function (box, P) {
          var nm = box.querySelector('[data-r=name]'), rb = box.querySelector('[data-r=report]');
          if (nm) nm.addEventListener('input', function () { tester = nm.value; });
          if (rb) rb.addEventListener('click', function () { report(P); });
        }
      });
      if (which === 'break') panel.hint.textContent = 'Add one or more surprise cards on the right, predict what will happen, then press Run.';
      setTimeout(function () { panel && panel.draw(); }, 30);
    }
    bRun.addEventListener('click', function () { open('run'); });
    bBreak.addEventListener('click', function () { open('break'); });

    function report(P) {
      var m = P.o.model, sum = summarize(P.run), fb = feedback(P.run, P.series, m.predictions, P.refs);
      var cards = P.cards.map(function (c) {
        var C = CARDS[c.type], who = c.type === 'invasive' ? (INVADERS[c.target] || {}).name : (P.run.species.filter(function (s) { return s.key === c.target; })[0] || {}).name;
        return C.icon + ' ' + C.name + (who ? ': ' + who : '') + ' (year ' + c.year + (c.type === 'drought' ? ', ' + (c.duration || 3) + ' years' : '') + ')';
      });
      var html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Ecosystem stress test: ' + esc(data.title || 'ecosystem') + '</title>' +
        '<style>body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;max-width:860px;margin:30px auto;padding:0 18px;color:#1b2620;line-height:1.5}h1{margin:0 0 4px}h2{font-size:15px;text-transform:uppercase;letter-spacing:.6px;color:#5d6a62;margin:24px 0 6px}img{width:100%;border:1px solid #dfe3dc;border-radius:10px}.meta{color:#5d6a62}.box{background:#f4f6f1;border-radius:10px;padding:12px 16px;white-space:pre-wrap}li.gone{color:#a3301f;font-weight:600}</style></head><body>' +
        '<h1>Ecosystem stress test</h1><p class="meta">Tested by <b>' + esc(tester || '(no name)') + '</b> · ' + new Date().toLocaleDateString() + '<br>Ecosystem: <b>' + esc(data.title || 'Untitled') + '</b>' + (data.author ? ' by ' + esc(data.author) : '') + '</p>' +
        '<h2>Surprises I added</h2><ul>' + (cards.length ? cards.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') : '<li>None</li>') + '</ul>' +
        '<h2>Populations over ' + P.run.years + ' years</h2><img alt="Population graph" src="' + P.snapshot() + '"><p class="meta">Solid lines show what happened. Dashed lines show my predictions. Each line compares a population to where it started.</p>' +
        '<h2>What happened</h2><ul>' + sum.map(function (s) { return '<li class="' + s.kind + '">' + esc(s.text) + '</li>'; }).join('') + '</ul>' +
        (fb.length ? '<h2>My predictions</h2><ul>' + fb.map(function (f) { return '<li>' + esc(f.text) + '</li>'; }).join('') + '</ul>' : '') +
        '<h2>Why I think the ecosystem ' + (Object.keys(P.run.extinct).length ? 'changed' : 'held') + '</h2><div class="box">' + esc(m.explain || '(no explanation written)') + '</div>' +
        '<p class="meta" style="margin-top:30px">Made with EcoBuild.</p></body></html>';
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      a.download = 'stress-test-' + String(data.title || 'ecosystem').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40) + (tester ? '-' + tester.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30) : '') + '.html';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }

    // ---------- in the headset: a floating board with the graph, plus a few big buttons ----------
    var THREE = AFRAME.THREE, board = null, toggle = null;
    function canvasPlane(W, H, w, clickable) {
      var c = document.createElement('canvas'); c.width = W; c.height = H;
      var tex = ECO.canvasTex(c), mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w * H / W), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false }));
      var e = document.createElement('a-entity'); e.setObject3D('mesh', mesh);
      if (clickable) e.classList.add('clickable');
      return { el: e, x: c.getContext('2d'), tex: tex, W: W, H: H };
    }
    var BTN = [['play', '▶ Run'], ['drought', '☀️ Drought'], ['remove', '🚫 Remove top predator'], ['wildfire', '🔥 Wildfire'], ['reset', '↺ Start over']];
    function ensurePanel() { if (!panel) open('run'); if (panel) panel.root.classList.add('min'); return panel; }
    function vrAction(k) {
      var P = ensurePanel(); if (!P) return;
      var m = P.o.model;
      if (k === 'play') { if (P.playing) P.pause(); else P.play(); }
      else if (k === 'reset') { m.cards = []; P.action('reset'); }
      else {
        var i = -1; m.cards.forEach(function (c, j) { if (c.type === k) i = j; });
        if (i >= 0) m.cards.splice(i, 1);
        else m.cards.push(k === 'drought' ? { type: 'drought', year: 5, duration: 3 } : k === 'remove' ? { type: 'remove', target: 'top', year: 5 } : { type: 'wildfire', year: 5 });
        P.pause(); P.run = null; P.t = 0; P.refresh(); P.btn();
      }
      drawBoard();
    }
    function buildBoard() {
      board = { root: document.createElement('a-entity'), btns: {} };
      board.graph = canvasPlane(1400, 760, 2.1, false);
      board.root.appendChild(board.graph.el);
      BTN.forEach(function (b, i) {
        var p = canvasPlane(440, 120, 0.38, true);
        p.el.object3D.position.set(-0.84 + i * 0.42, -0.96, 0.01);
        p.el.addEventListener('click', function () { vrAction(b[0]); });
        p.el.addEventListener('raycaster-intersected', function () { p.hover = true; drawBoard(); });
        p.el.addEventListener('raycaster-intersected-cleared', function () { p.hover = false; drawBoard(); });
        board.btns[b[0]] = p; board.root.appendChild(p.el);
      });
      board.root.object3D.visible = false;
      scene.appendChild(board.root);
    }
    function placeBoard() {
      var cam = scene.camera; if (!cam || !board) return;
      var p = new THREE.Vector3(), d = new THREE.Vector3(); cam.getWorldPosition(p); cam.getWorldDirection(d); d.y = 0;
      if (d.lengthSq() < 1e-4) d.set(0, 0, -1); d.normalize();
      board.root.object3D.position.set(p.x + d.x * 2.4, Math.max(1.3, p.y + 0.15), p.z + d.z * 2.4);
      board.root.object3D.rotation.set(0, Math.atan2(-d.x, -d.z), 0);
    }
    function drawBoard() {
      if (!board || !board.root.object3D.visible) return;
      var g = board.graph, x = g.x, W = g.W, H = g.H, P = panel;
      x.clearRect(0, 0, W, H);
      x.fillStyle = 'rgba(251,250,246,0.97)'; ECO.rr(x, 4, 4, W - 8, H - 8, 30); x.fill(); x.lineWidth = 5; x.strokeStyle = '#1e3a2c'; x.stroke();
      x.fillStyle = '#1b2620'; x.font = '700 40px ' + ECO.FONT; x.textAlign = 'left'; x.textBaseline = 'middle';
      x.fillText('Populations over time', 34, 50);
      if (P && P.go) {
        x.textAlign = 'right'; x.fillText('Year ' + Math.floor(P.t + 1e-6), W - 34, 50);
        x.save(); x.translate(20, 86); graphOn(x, 960, 640, P.go, true); x.restore();
        // legend
        var run = P.run || P.preview, i = Math.min(run.steps.length - 1, Math.round(P.t * run.sub)), pop = run.steps[i].pop;
        x.textAlign = 'left'; x.font = '600 30px ' + ECO.FONT;
        P.series.slice(0, 13).forEach(function (s, k) {
          var y = 112 + k * 46; x.fillStyle = s.color; x.beginPath(); x.arc(1012, y, 11, 0, 7); x.fill();
          x.fillStyle = (pop[s.key] || 0) > 0 ? '#1b2620' : '#a3301f';
          var nm = s.name.length > 15 ? s.name.slice(0, 14) + '…' : s.name; x.fillText(nm + '  ' + fmt(pop[s.key]), 1032, y + 1);
        });
        if (P.cards.length) { x.font = '500 26px ' + ECO.FONT; x.fillStyle = '#5d6a62'; x.fillText(P.cards.map(function (c) { return CARDS[c.type].icon + ' yr ' + c.year; }).join('   '), 34, H - 30); }
      } else { x.font = '500 32px ' + ECO.FONT; x.textAlign = 'center'; x.fillStyle = '#5d6a62'; x.fillText('Press ▶ Run to start the model', W / 2, H / 2); }
      g.tex.needsUpdate = true;
      var cards = P ? P.o.model.cards : [];
      BTN.forEach(function (b) {
        var p = board.btns[b[0]], bx = p.x, on = b[0] !== 'play' && b[0] !== 'reset' && cards.some(function (c) { return c.type === b[0]; });
        var label = b[0] === 'play' && P && P.playing ? '⏸ Pause' : b[1];
        bx.clearRect(0, 0, p.W, p.H);
        bx.fillStyle = on ? '#2e7d4f' : p.hover ? 'rgba(40,40,40,0.92)' : 'rgba(0,0,0,0.66)'; ECO.rr(bx, 6, 6, p.W - 12, p.H - 12, 26); bx.fill();
        bx.lineWidth = p.hover ? 8 : 4; bx.strokeStyle = '#fff'; bx.stroke();
        bx.fillStyle = '#fff'; bx.font = '700 ' + (label.length > 14 ? 30 : 40) + 'px ' + ECO.FONT; bx.textAlign = 'center'; bx.textBaseline = 'middle'; bx.fillText(label, p.W / 2, p.H / 2 + 2);
        p.tex.needsUpdate = true;
      });
    }
    function setupVR() {
      var cam = document.getElementById('cam'); if (!cam) return;
      buildBoard();
      toggle = canvasPlane(340, 110, 0.11, true);
      var P0 = new THREE.Vector3(0.36, -0.22, -0.6);
      toggle.el.object3D.position.copy(P0);
      toggle.el.object3D.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(), P0, new THREE.Vector3(0, 1, 0)));
      toggle.el.object3D.visible = false; toggle.mesh = toggle.el.getObject3D('mesh');
      cam.appendChild(toggle.el);
      setTimeout(function () { var m = toggle.el.getObject3D('mesh'); if (m) { m.renderOrder = 1002; m.material.depthTest = false; } }, 0);
      function drawToggle() {
        var x = toggle.x; x.clearRect(0, 0, 340, 110);
        x.fillStyle = board.root.object3D.visible ? '#2e7d4f' : 'rgba(0,0,0,0.6)'; ECO.rr(x, 6, 6, 328, 98, 22); x.fill();
        x.lineWidth = 5; x.strokeStyle = '#fff'; x.stroke(); x.fillStyle = '#fff'; x.font = '700 42px ' + ECO.FONT; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText('📈 Model', 170, 57); toggle.tex.needsUpdate = true;
      }
      toggle.el.addEventListener('click', function () {
        var on = !board.root.object3D.visible;
        board.root.object3D.visible = on;
        if (on) { placeBoard(); ensurePanel(); }
        drawToggle(); drawBoard(); setTimeout(function () { ECOV.refreshRays(scene); }, 30);
      });
      scene.addEventListener('enter-vr', function () { toggle.el.object3D.visible = true; drawToggle(); setTimeout(function () { ECOV.refreshRays(scene); }, 60); });
      scene.addEventListener('exit-vr', function () { toggle.el.object3D.visible = false; board.root.object3D.visible = false; setTimeout(function () { ECOV.refreshRays(scene); }, 60); });
    }
    if (window.ECOV) setupVR();
  };
})();
