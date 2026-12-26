/**
 * Structured educational profiles for all 10 core animals across Discovery Cards,
 * Feeding Activity, Wild/Domestic Classification, and Knowledge Quiz.
 */
export const ANIMAL_PROFILES = [
  {
    id: 'lion',
    name: 'Lion',
    emoji: '🦁',
    badgeColor: '#F59E0B',
    habitat: 'Grassland',
    home: 'Rocky Den',
    classification: 'wild',
    classificationLabel: 'Wild Animal',
    classificationExplanation:
      'Lions are wild animals that live freely in nature, hunt their own food, and do not depend on people.',
    food: 'Meat',
    foodProp: 'meat',
    foodCorrect: 'Meat',
    foodDistractors: ['Grass & hay', 'Nuts & seeds'],
    foodFact: 'Lions are carnivores—that means they eat meat to stay strong and fast!',
    foodExplanation: 'Lions eat meat because they are meat-eating hunters of the grasslands.',
    funFact: 'Lions live in family groups called prides, and their roar can be heard miles away!',
    cameraDistance: 4.9,
    cameraHeight: 1.65,
    targetY: 0.72,
  },
  {
    id: 'camel',
    name: 'Camel',
    emoji: '🐪',
    badgeColor: '#EA580C',
    habitat: 'Desert',
    home: 'No fixed shelter (roams deserts)',
    classification: 'domestic',
    classificationLabel: 'Domestic Animal',
    classificationExplanation:
      'Most camels are domestic animals cared for by people across deserts, though rare wild camels also live in remote areas.',
    food: 'Plants',
    foodProp: 'plants',
    foodCorrect: 'Desert plants & grasses',
    foodDistractors: ['Fish & squid', 'Meat'],
    foodFact: 'Camels have tough mouths that can chew thorny desert plants easily.',
    foodExplanation: 'Camels eat desert plants, leaves, and dry grasses to get both food and moisture.',
    funFact: 'A camel’s hump stores fat for energy so it can travel far across hot sand!',
    cameraDistance: 5.35,
    cameraHeight: 1.85,
    targetY: 0.84,
  },
  {
    id: 'dolphin',
    name: 'Dolphin',
    emoji: '🐬',
    badgeColor: '#0EA5E9',
    habitat: 'Ocean',
    home: 'Open ocean waters',
    classification: 'wild',
    classificationLabel: 'Wild Animal',
    classificationExplanation:
      'Dolphins are wild marine animals that swim freely in oceans and hunt fish on their own.',
    food: 'Fish and other marine animals',
    foodProp: 'fish',
    foodCorrect: 'Fish & marine animals',
    foodDistractors: ['Leaves & grass', 'Nuts & berries'],
    foodFact: 'Dolphins use sound clicks (echolocation) to find fish underwater.',
    foodExplanation: 'Dolphins eat fish, squid, and other small marine animals they catch in the ocean.',
    funFact: 'Dolphins breathe air through a blowhole on top of their heads and sleep with half their brain awake!',
    cameraDistance: 4.85,
    cameraHeight: 1.6,
    targetY: 0.74,
  },
  {
    id: 'polar-bear',
    name: 'Polar Bear',
    emoji: '🐻‍❄️',
    badgeColor: '#0284C7',
    habitat: 'Arctic',
    home: 'Snowy ice & winter snow dens',
    classification: 'wild',
    classificationLabel: 'Wild Animal',
    classificationExplanation:
      'Polar bears are wild animals made to survive in the freezing Arctic without human care.',
    food: 'Mainly seals',
    foodProp: 'fish',
    foodCorrect: 'Mainly seals',
    foodDistractors: ['Tropical fruits', 'Grass & hay'],
    foodFact: 'Polar bears rely on thick sea ice to hunt seals in the icy ocean.',
    foodExplanation: 'Polar bears eat mainly seals, which give them the energy to stay warm in freezing weather.',
    funFact: 'Polar bears have wide furry paws that act like snowshoes and help them swim!',
    cameraDistance: 4.9,
    cameraHeight: 1.65,
    targetY: 0.72,
  },
  {
    id: 'monkey',
    name: 'Monkey',
    emoji: '🐒',
    badgeColor: '#16A34A',
    habitat: 'Tropical Forest',
    home: 'Forest tree canopy',
    classification: 'wild',
    classificationLabel: 'Wild Animal',
    classificationExplanation:
      'Monkeys are wild animals that live freely in forests and find their own food in the trees.',
    food: 'Fruits and varied forest foods',
    foodProp: 'fruit',
    foodCorrect: 'Fruits & varied forest foods',
    foodDistractors: ['Mainly seals', 'Dry hay bales'],
    foodFact: 'Different monkey species eat fruits, leaves, seeds, flowers, and even insects!',
    foodExplanation:
      'Monkeys eat fruits, leaves, seeds, and small insects depending on their species and forest home.',
    funFact: 'Many monkeys use their long tails for balance when leaping from branch to branch!',
    cameraDistance: 4.9,
    cameraHeight: 1.65,
    targetY: 0.74,
  },
  {
    id: 'elephant',
    name: 'Elephant',
    emoji: '🐘',
    badgeColor: '#64748B',
    habitat: 'African Savanna',
    home: 'No fixed home (travels in herds)',
    classification: 'wild',
    classificationLabel: 'Wild Animal',
    classificationExplanation:
      'Elephants are wild animals that travel freely in herds across grasslands and forests—even though some work with humans, they are not a domesticated species.',
    food: 'Grass, leaves and vegetation',
    foodProp: 'plants',
    foodCorrect: 'Grass, leaves & vegetation',
    foodDistractors: ['Meat', 'Fish & squid'],
    foodFact: 'An adult elephant can spend up to 16 hours a day eating plants!',
    foodExplanation:
      'Elephants eat grass, tree leaves, bark, and fruits using their strong trunks to reach food.',
    funFact: 'Elephants travel in caring family herds and use their trunks to greet friends and drink water!',
    cameraDistance: 5.2,
    cameraHeight: 1.75,
    targetY: 0.78,
  },
  {
    id: 'fox',
    name: 'Fox',
    emoji: '🦊',
    badgeColor: '#EA580C',
    habitat: 'Forest',
    home: 'Den',
    classification: 'wild',
    classificationLabel: 'Wild Animal',
    classificationExplanation:
      'Foxes are wild animals that hunt, forage, and raise their young inside woodland dens on their own.',
    food: 'Small animals, insects and fruits',
    foodProp: 'mixed-forest',
    foodCorrect: 'Small animals, insects & fruits',
    foodDistractors: ['Hay & straw', 'Ocean seaweed'],
    foodFact: 'Foxes are omnivores, meaning they eat both small animals and plant foods like berries!',
    foodExplanation:
      'Foxes eat a varied diet of small animals, insects, and forest fruits like berries.',
    funFact: 'A fox wraps its big fluffy tail around its nose like a warm scarf while sleeping!',
    cameraDistance: 4.65,
    cameraHeight: 1.6,
    targetY: 0.66,
  },
  {
    id: 'horse',
    name: 'Horse',
    emoji: '🐴',
    badgeColor: '#B45309',
    habitat: 'Grassland',
    home: 'Stable',
    classification: 'domestic',
    classificationLabel: 'Domestic Animal',
    classificationExplanation:
      'Horses are domestic animals cared for by people in stables and farms, though some wild and feral horse herds also live outdoors.',
    food: 'Grass and hay',
    foodProp: 'plants',
    foodCorrect: 'Grass & hay',
    foodDistractors: ['Meat', 'Fish & seals'],
    foodFact: 'Horses have flat teeth made for grinding fresh grass and dried hay.',
    foodExplanation: 'Horses eat grass and hay, which give them energy for walking and running.',
    funFact: 'Horses can sleep both standing up and lying down inside a quiet stable!',
    cameraDistance: 5.2,
    cameraHeight: 1.78,
    targetY: 0.8,
  },
  {
    id: 'cow',
    name: 'Cow',
    emoji: '🐄',
    badgeColor: '#4D7C0F',
    habitat: 'Grassland / Farm',
    home: 'Cowshed',
    classification: 'domestic',
    classificationLabel: 'Domestic Animal',
    classificationExplanation:
      'Cows are domestic animals raised and cared for by farmers in green pastures and cowsheds.',
    food: 'Grass and other vegetation',
    foodProp: 'plants',
    foodCorrect: 'Grass & other vegetation',
    foodDistractors: ['Meat', 'Nuts & acorns'],
    foodFact: 'Cows chew their grass slowly and have a special stomach with four compartments!',
    foodExplanation: 'Cows eat grass, clover, and other farm vegetation to stay healthy and strong.',
    funFact: 'Farmers provide shady cowsheds so cows stay cool on sunny days and dry in the rain!',
    cameraDistance: 4.95,
    cameraHeight: 1.68,
    targetY: 0.72,
  },
  {
    id: 'squirrel',
    name: 'Squirrel',
    emoji: '🐿️',
    badgeColor: '#C2410C',
    habitat: 'Forest',
    home: 'Tree nest (Drey)',
    classification: 'wild',
    classificationLabel: 'Wild Animal',
    classificationExplanation:
      'Squirrels are wild animals that gather nuts and build leafy tree nests on their own in woods and parks.',
    food: 'Nuts, seeds and varied foods',
    foodProp: 'nuts',
    foodCorrect: 'Nuts, seeds & varied foods',
    foodDistractors: ['Mainly seals', 'Hay bales'],
    foodFact: 'Squirrels bury extra acorns and nuts to save food for chilly winter days!',
    foodExplanation:
      'Squirrels eat nuts, acorns, and seeds, along with berries, tree buds, and occasional insects.',
    funFact: 'A squirrel’s leafy round nest high in the branches is called a drey!',
    cameraDistance: 4.45,
    cameraHeight: 1.55,
    targetY: 0.6,
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'habitat-explorer',
    title: 'Habitat Explorer',
    emoji: '🌍',
    description: 'Complete Explore Animal Habitats',
  },
  {
    id: 'animal-home-expert',
    title: 'Animal Home Expert',
    emoji: '🏡',
    description: "Complete Find the Animal's Home",
  },
  {
    id: 'food-detective',
    title: 'Food Detective',
    emoji: '🍎',
    description: 'Complete What Does This Animal Eat?',
  },
  {
    id: 'wildlife-expert',
    title: 'Wildlife Expert',
    emoji: '🌿',
    description: 'Complete Wild or Domestic?',
  },
  {
    id: 'quiz-whiz',
    title: 'Quiz Whiz',
    emoji: '🧠',
    description: 'Complete the Animal Knowledge Quiz',
  },
  {
    id: 'animal-champion',
    title: 'Animal Champion',
    emoji: '🏆',
    description: 'Complete all five activities!',
  },
];

export function computeUnlockedAchievements(progress = {}) {
  const unlocked = [];
  if (progress.habitatsCompleted) unlocked.push('habitat-explorer');
  if (progress.homesCompleted) unlocked.push('animal-home-expert');
  if (progress.foodCompleted) unlocked.push('food-detective');
  if (progress.classificationCompleted) unlocked.push('wildlife-expert');
  if (progress.quizCompleted) unlocked.push('quiz-whiz');
  if (
    progress.habitatsCompleted &&
    progress.homesCompleted &&
    progress.foodCompleted &&
    progress.classificationCompleted &&
    progress.quizCompleted
  ) {
    unlocked.push('animal-champion');
  }
  return unlocked;
}

export const ACTIVITY_CATALOG = [
  {
    id: 'habitats',
    title: 'Explore Animal Habitats',
    shortTitle: 'Habitats',
    preview: '🦁 🌍 🏜️',
    description: 'Match all 10 animals to their natural environments across the globe.',
    targetCount: 10,
    maxScore: 200,
    maxStars: 3,
    themeClass: 'hub-habitats',
    badgeId: 'habitat-explorer',
  },
  {
    id: 'homes',
    title: "Find the Animal's Home",
    shortTitle: 'Animal Homes',
    preview: '🐶 🏡 🕳️',
    description: 'See 10 animals enter rocky dens, woodland burrows, nests, and herds!',
    targetCount: 10,
    maxScore: 200,
    maxStars: 3,
    themeClass: 'hub-homes',
    badgeId: 'animal-home-expert',
  },
  {
    id: 'food',
    title: 'What Does This Animal Eat?',
    shortTitle: 'What They Eat',
    preview: '🍎 🐟 🌿',
    description: 'Feed each of the 10 animals its natural diet with live 3D food props.',
    targetCount: 10,
    maxScore: 200,
    maxStars: 3,
    themeClass: 'hub-food',
    badgeId: 'food-detective',
  },
  {
    id: 'classification',
    title: 'Wild or Domestic?',
    shortTitle: 'Wild or Domestic?',
    preview: '🦊 🌿 🐄',
    description: 'Learn which animals roam wild in nature and which are cared for by people.',
    targetCount: 10,
    maxScore: 200,
    maxStars: 3,
    themeClass: 'hub-class',
    badgeId: 'wildlife-expert',
  },
  {
    id: 'discover',
    title: 'Animal Discovery Cards',
    shortTitle: 'Discovery Cards',
    preview: '📚 🔍 🐘',
    description: 'Explore rotatable 3D previews, shelters, diets, and fun facts for all 10 animals.',
    targetCount: 10,
    maxScore: 0,
    maxStars: 0,
    themeClass: 'hub-discover',
    badgeId: null,
  },
  {
    id: 'quiz',
    title: 'Animal Knowledge Quiz',
    shortTitle: 'Knowledge Quiz',
    preview: '🧠 ⚡ 🏆',
    description: 'Take a 10-question challenge mixing habitats, homes, diets, and animal IDs!',
    targetCount: 10,
    maxScore: 200,
    maxStars: 3,
    themeClass: 'hub-quiz',
    badgeId: 'quiz-whiz',
  },
];

export const TOTAL_ACTIVITIES_COUNT = ACTIVITY_CATALOG.length; // 6 learning activities
export const TOTAL_MAX_STARS = 15; // 5 scored activities * 3 stars
export const TOTAL_QUESTIONS_COUNT = 50; // 5 scored activities * 10 questions
export const KNOWN_ANIMAL_IDS = ANIMAL_PROFILES.map((a) => a.id);

function uniqueKnownAnimalIds(ids) {
  if (!Array.isArray(ids)) return [];
  const valid = new Set(KNOWN_ANIMAL_IDS);
  return Array.from(new Set(ids.filter((id) => valid.has(id))));
}

function uniqueStringIds(ids) {
  if (!Array.isArray(ids)) return [];
  return Array.from(new Set(ids.filter((id) => typeof id === 'string' && id.length > 0)));
}

/**
 * Single shared star rating calculation used across CompletionScreen, Progress Dashboard,
 * HomeScreen, and ActivitiesScreen.
 */
export function computeStarsForScore(score, maxScore = 200) {
  if (!maxScore || maxScore <= 0) return 0;
  const pct = (score / maxScore) * 100;
  if (pct >= 90) return 3;
  if (pct >= 60) return 2;
  return 1;
}

/**
 * Computes consistent, duplicate-free aggregate statistics from persisted progress.
 */
export function computeUnifiedProgressStats(rawProgress = {}) {
  const progress = rawProgress || {};
  const habitatsIds = uniqueKnownAnimalIds(progress.habitatsCompletedIds);
  const homesIds = uniqueKnownAnimalIds(progress.homesCompletedIds);
  const foodIds = uniqueKnownAnimalIds(progress.foodCompletedIds);
  const classificationIds = uniqueKnownAnimalIds(progress.classificationCompletedIds);
  const discoveryViewedIds = uniqueKnownAnimalIds(progress.discoveryViewedIds);

  const rawQuizCorrectIds = uniqueStringIds(progress.quizCorrectIds);
  const quizCorrectCount =
    rawQuizCorrectIds.length > 0
      ? Math.min(10, rawQuizCorrectIds.length)
      : progress.quizCompleted
      ? Math.min(10, Math.round((Number(progress.quizBestScore) || 0) / 20))
      : 0;

  const discoveredIds = Array.from(
    new Set([
      ...habitatsIds,
      ...homesIds,
      ...foodIds,
      ...classificationIds,
      ...discoveryViewedIds,
    ])
  );

  const discoveryCompleted =
    Boolean(progress.discoveryCompleted) || discoveryViewedIds.length >= KNOWN_ANIMAL_IDS.length;

  const habitatsBestScore = Number(progress.habitatsBestScore) || 0;
  const homesBestScore = Number(progress.homesBestScore) || 0;
  const foodBestScore = Number(progress.foodBestScore) || 0;
  const classificationBestScore = Number(progress.classificationBestScore) || 0;
  const quizBestScore = Number(progress.quizBestScore) || 0;

  const starsByActivity = {
    habitats: progress.habitatsCompleted ? computeStarsForScore(habitatsBestScore, 200) : 0,
    homes: progress.homesCompleted ? computeStarsForScore(homesBestScore, 200) : 0,
    food: progress.foodCompleted ? computeStarsForScore(foodBestScore, 200) : 0,
    classification: progress.classificationCompleted
      ? computeStarsForScore(classificationBestScore, 200)
      : 0,
    quiz: progress.quizCompleted ? computeStarsForScore(quizBestScore, 200) : 0,
  };

  const totalStarsEarned =
    starsByActivity.habitats +
    starsByActivity.homes +
    starsByActivity.food +
    starsByActivity.classification +
    starsByActivity.quiz;

  const questionsCorrectCount =
    habitatsIds.length +
    homesIds.length +
    foodIds.length +
    classificationIds.length +
    quizCorrectCount;

  const unlockedAchievementIds = computeUnlockedAchievements(progress);
  const isChampion = unlockedAchievementIds.includes('animal-champion');

  const homesUnlocked = Boolean(progress.homesUnlocked || progress.habitatsCompleted);

  const buildScoredEntry = (id, completed, locked, doneIds, bestScore, stars) => {
    const doneCount = completed ? 10 : doneIds.length;
    const inProgress = !locked && !completed && doneIds.length > 0;
    return {
      id,
      completed: Boolean(completed),
      locked: Boolean(locked),
      inProgress,
      doneCount,
      targetCount: 10,
      bestScore,
      stars,
      ctaLabel: locked
        ? '🔒 Locked'
        : completed
        ? '🔄 Replay'
        : inProgress
        ? `▶ Continue (${doneIds.length}/10)`
        : id === 'quiz'
        ? '⚡ Start Quiz'
        : '▶ Play',
    };
  };

  const perActivity = {
    habitats: buildScoredEntry(
      'habitats',
      progress.habitatsCompleted,
      false,
      habitatsIds,
      habitatsBestScore,
      starsByActivity.habitats
    ),
    homes: buildScoredEntry(
      'homes',
      progress.homesCompleted,
      !homesUnlocked,
      homesIds,
      homesBestScore,
      starsByActivity.homes
    ),
    food: buildScoredEntry(
      'food',
      progress.foodCompleted,
      false,
      foodIds,
      foodBestScore,
      starsByActivity.food
    ),
    classification: buildScoredEntry(
      'classification',
      progress.classificationCompleted,
      false,
      classificationIds,
      classificationBestScore,
      starsByActivity.classification
    ),
    discover: {
      id: 'discover',
      completed: discoveryCompleted,
      locked: false,
      inProgress: !discoveryCompleted && discoveryViewedIds.length > 0,
      doneCount: discoveryViewedIds.length,
      targetCount: 10,
      bestScore: 0,
      stars: 0,
      ctaLabel: discoveryCompleted
        ? '🔄 Review Cards'
        : discoveryViewedIds.length > 0
        ? `▶ Continue (${discoveryViewedIds.length}/10)`
        : '👀 Explore',
    },
    quiz: {
      id: 'quiz',
      completed: Boolean(progress.quizCompleted),
      locked: false,
      inProgress: false,
      doneCount: progress.quizCompleted ? 10 : quizCorrectCount,
      targetCount: 10,
      bestScore: quizBestScore,
      stars: starsByActivity.quiz,
      ctaLabel: progress.quizCompleted ? '🔄 Replay Quiz' : '⚡ Start Quiz',
    },
  };

  const activitiesCompletedCount = ACTIVITY_CATALOG.filter((a) => perActivity[a.id].completed).length;

  const fractionSum =
    (perActivity.habitats.completed ? 1 : habitatsIds.length / 10) +
    (perActivity.homes.completed ? 1 : homesIds.length / 10) +
    (perActivity.food.completed ? 1 : foodIds.length / 10) +
    (perActivity.classification.completed ? 1 : classificationIds.length / 10) +
    (perActivity.discover.completed ? 1 : discoveryViewedIds.length / 10) +
    (perActivity.quiz.completed ? 1 : quizCorrectCount / 10);

  const overallPercent = Math.round((fractionSum / TOTAL_ACTIVITIES_COUNT) * 100);

  // Recommend either an active in-progress activity or the next uncompleted activity
  const priorityOrder = ['habitats', 'homes', 'food', 'classification', 'discover', 'quiz'];
  const inProgressFirst = priorityOrder.find((id) => perActivity[id].inProgress);
  const uncompletedNext = priorityOrder.find(
    (id) => !perActivity[id].locked && !perActivity[id].completed
  );
  const recommendedActivityId = inProgressFirst || uncompletedNext || 'habitats';

  return {
    homesUnlocked,
    discoveredIds,
    animalsDiscoveredCount: discoveredIds.length,
    discoveryViewedIds,
    discoveryCompleted,
    questionsCorrectCount,
    totalQuestionsCount: TOTAL_QUESTIONS_COUNT,
    starsByActivity,
    totalStarsEarned,
    totalMaxStars: TOTAL_MAX_STARS,
    unlockedAchievementIds,
    achievementsUnlockedCount: unlockedAchievementIds.length,
    totalAchievementsCount: ACHIEVEMENTS.length,
    isChampion,
    allSixCompleted: activitiesCompletedCount === TOTAL_ACTIVITIES_COUNT,
    activitiesCompletedCount,
    totalActivitiesCount: TOTAL_ACTIVITIES_COUNT,
    overallPercent,
    perActivity,
    recommendedActivityId,
  };
}
