import { ANIMAL_PROFILES, computeStarsForScore } from './animalEncyclopedia';

export const POINTS_FIRST_TRY = 20;
export const POINTS_RETRY = 10;

export const HABITATS = {
  grassland: {
    id: 'grassland',
    name: 'Grassland',
    emoji: '🌾',
    tagline: 'Wide sunny plains & tall grass',
    cardBg: '#FEF7D6',
    cardBorder: '#EAB308',
    accent: '#CA8A04',
    pillBg: '#FEF08A',
  },
  desert: {
    id: 'desert',
    name: 'Desert',
    emoji: '🏜️',
    tagline: 'Warm sandy dunes & bright sun',
    cardBg: '#FFEDD5',
    cardBorder: '#F97316',
    accent: '#EA580C',
    pillBg: '#FED7AA',
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean',
    emoji: '🌊',
    tagline: 'Deep blue water & gentle waves',
    cardBg: '#E0F2FE',
    cardBorder: '#0EA5E9',
    accent: '#0284C7',
    pillBg: '#BAE6FD',
  },
  arctic: {
    id: 'arctic',
    name: 'Arctic',
    emoji: '❄️',
    tagline: 'Snowy icebergs & chilly air',
    cardBg: '#EEF7FF',
    cardBorder: '#38BDF8',
    accent: '#0369A1',
    pillBg: '#E0F2FE',
  },
  'tropical-forest': {
    id: 'tropical-forest',
    name: 'Tropical Forest',
    emoji: '🌴',
    tagline: 'Tall green trees & leafy vines',
    cardBg: '#DCFCE7',
    cardBorder: '#22C55E',
    accent: '#15803D',
    pillBg: '#BBF7D0',
  },
  'african-savanna': {
    id: 'african-savanna',
    name: 'African Savanna',
    emoji: '🌅',
    tagline: 'Open grassy plains with trees & water',
    cardBg: '#FEF3C7',
    cardBorder: '#D97706',
    accent: '#B45309',
    pillBg: '#FDE68A',
  },
  forest: {
    id: 'forest',
    name: 'Forest',
    emoji: '🌲',
    tagline: 'Shady leafy trees & woodland trails',
    cardBg: '#DCFCE7',
    cardBorder: '#16A34A',
    accent: '#15803D',
    pillBg: '#BBF7D0',
  },
  'grassland-farm': {
    id: 'grassland-farm',
    name: 'Grassland / Farm',
    emoji: '🚜',
    tagline: 'Green pasture fields & fenced meadows',
    cardBg: '#ECFCCB',
    cardBorder: '#65A30D',
    accent: '#4D7C0F',
    pillBg: '#D9F99D',
  },
};

export const ANIMALS = [
  {
    id: 'lion',
    name: 'Lion',
    emoji: '🦁',
    correctHabitat: 'grassland',
    distractorHabitat: 'ocean',
    hint: 'Hint: Lions love warm, sunny open fields with tall golden grass—not deep water!',
    fact: 'Lions live in family groups called prides.',
    successMessage:
      'Roar-some! Lions live in sunny Grasslands—their golden fur blends in with tall grass, and wide plains give them space to run.',
    badgeColor: '#F59E0B',
    cameraDistance: 4.9,
    cameraHeight: 1.65,
    targetY: 0.72,
  },
  {
    id: 'camel',
    name: 'Camel',
    emoji: '🐪',
    correctHabitat: 'desert',
    distractorHabitat: 'arctic',
    hint: 'Hint: Camels have wide cushioned feet for walking on hot sand—not freezing ice!',
    fact: 'Camels can go for days without drinking water.',
    successMessage:
      'Super job! Camels live in dry, sandy Deserts—their humps store energy, and wide cushioned feet help them walk on soft sand.',
    badgeColor: '#EA580C',
    cameraDistance: 5.35,
    cameraHeight: 1.85,
    targetY: 0.84,
  },
  {
    id: 'dolphin',
    name: 'Dolphin',
    emoji: '🐬',
    correctHabitat: 'ocean',
    distractorHabitat: 'desert',
    hint: 'Hint: Dolphins have sleek fins and love swimming and leaping in blue water!',
    fact: 'Dolphins breathe air through a blowhole on top of their heads.',
    successMessage:
      'Splash-tastic! Dolphins live in the deep blue Ocean—their smooth bodies and strong tail fins help them swim and leap through waves.',
    badgeColor: '#0EA5E9',
    cameraDistance: 4.85,
    cameraHeight: 1.6,
    targetY: 0.74,
  },
  {
    id: 'polar-bear',
    name: 'Polar Bear',
    emoji: '🐻‍❄️',
    correctHabitat: 'arctic',
    distractorHabitat: 'tropical-forest',
    hint: 'Hint: Polar bears have thick warm fur made for snow and ice—not hot jungles!',
    fact: 'Polar bears have wide paws that act like snowshoes on ice.',
    successMessage:
      'Cool! Polar Bears live in the snowy Arctic—their thick white fur keeps them warm on ice and blends in with snow.',
    badgeColor: '#0284C7',
    cameraDistance: 4.9,
    cameraHeight: 1.65,
    targetY: 0.72,
  },
  {
    id: 'monkey',
    name: 'Monkey',
    emoji: '🐒',
    correctHabitat: 'tropical-forest',
    distractorHabitat: 'ocean',
    hint: 'Hint: Monkeys love climbing tall trees and swinging from leafy branches!',
    fact: 'Many monkeys use their long tails to balance high in the trees.',
    successMessage:
      'Amazing! Monkeys live in lush Tropical Forests—their long arms and curly tails help them climb and swing through tall trees.',
    badgeColor: '#16A34A',
    cameraDistance: 4.9,
    cameraHeight: 1.65,
    targetY: 0.74,
  },
  {
    id: 'elephant',
    name: 'Elephant',
    emoji: '🐘',
    correctHabitat: 'african-savanna',
    distractorHabitat: 'arctic',
    hint: 'Hint: Elephants love warm open grasslands with trees and watering holes—not snow!',
    fact: 'Elephants use their long trunks to drink water and greet friends.',
    successMessage:
      'Wonderful! Elephants live on the African Savanna where open grass, shady trees, and watering holes help herds thrive.',
    badgeColor: '#64748B',
    cameraDistance: 5.2,
    cameraHeight: 1.75,
    targetY: 0.78,
  },
  {
    id: 'fox',
    name: 'Fox',
    emoji: '🦊',
    correctHabitat: 'forest',
    distractorHabitat: 'ocean',
    hint: 'Hint: Foxes hide among leafy trees and bushes in quiet woods—not deep seas!',
    fact: 'A fox uses its big fluffy tail like a warm blanket in winter.',
    successMessage:
      'Clever! Foxes live in leafy Forests where trees, bushes, and soft soil give them places to hunt and shelter.',
    badgeColor: '#EA580C',
    cameraDistance: 4.65,
    cameraHeight: 1.6,
    targetY: 0.66,
  },
  {
    id: 'horse',
    name: 'Horse',
    emoji: '🐴',
    correctHabitat: 'grassland',
    distractorHabitat: 'arctic',
    hint: 'Hint: Horses love running fast across wide green grassy fields—not frozen icebergs!',
    fact: 'Horses have strong hooves built for galloping on open grass.',
    successMessage:
      'Gallop-great! Horses live in open Grasslands where fresh grass grows and there is plenty of space to run.',
    badgeColor: '#B45309',
    cameraDistance: 5.2,
    cameraHeight: 1.78,
    targetY: 0.8,
  },
  {
    id: 'cow',
    name: 'Cow',
    emoji: '🐄',
    correctHabitat: 'grassland-farm',
    distractorHabitat: 'desert',
    hint: 'Hint: Cows eat fresh green grass on farms and meadows—not dry sandy dunes!',
    fact: 'Cows spend hours each day munching sweet grass in pastures.',
    successMessage:
      'Moo-velous! Cows live on Grassland Farms where green pastures give them plenty of fresh grass to eat.',
    badgeColor: '#4D7C0F',
    cameraDistance: 4.95,
    cameraHeight: 1.68,
    targetY: 0.72,
  },
  {
    id: 'squirrel',
    name: 'Squirrel',
    emoji: '🐿️',
    correctHabitat: 'forest',
    distractorHabitat: 'desert',
    hint: 'Hint: Squirrels climb tall trees to gather acorns and nuts—not sandy deserts!',
    fact: 'Squirrels bury acorns in forest soil to save food for later.',
    successMessage:
      'Nut-tastic! Squirrels live in Forests full of tall trees that give them acorns, branches to leap on, and safe shelter.',
    badgeColor: '#C2410C',
    cameraDistance: 4.45,
    cameraHeight: 1.55,
    targetY: 0.6,
  },
];

export const MAX_SCORE = ANIMALS.length * POINTS_FIRST_TRY;

/**
 * Generates the 10-question round with balanced randomized left/right option ordering.
 */
export function createRoundQuestions() {
  return ANIMALS.map((animal, idx) => {
    const correctFirst = Math.random() < 0.5 ? idx % 2 === 0 : idx % 2 === 1;
    const optionIds = correctFirst
      ? [animal.correctHabitat, animal.distractorHabitat]
      : [animal.distractorHabitat, animal.correctHabitat];

    return {
      ...animal,
      options: optionIds.map((id) => HABITATS[id]),
    };
  });
}

/* ================= ACTIVITY 2: FIND THE ANIMAL'S HOME ================= */

export const HOMES = {
  den: {
    id: 'den',
    name: 'Den',
    emoji: '🪨',
    cardBg: '#F1F5F9',
    cardBorder: '#64748B',
    accent: '#475569',
  },
  burrow: {
    id: 'burrow',
    name: 'Burrow',
    emoji: '🕳️',
    cardBg: '#FEF3C7',
    cardBorder: '#D97706',
    accent: '#B45309',
  },
  nest: {
    id: 'nest',
    name: 'Nest',
    emoji: '🪺',
    cardBg: '#DCFCE7',
    cardBorder: '#22C55E',
    accent: '#15803D',
  },
  beehive: {
    id: 'beehive',
    name: 'Beehive',
    emoji: '🍯',
    cardBg: '#FEF9C3',
    cardBorder: '#EAB308',
    accent: '#CA8A04',
  },
  kennel: {
    id: 'kennel',
    name: 'Kennel',
    emoji: '🏠',
    cardBg: '#FFEDD5',
    cardBorder: '#F97316',
    accent: '#EA580C',
  },
  'no-fixed-home': {
    id: 'no-fixed-home',
    name: 'No Fixed Home',
    emoji: '🐾',
    cardBg: '#E0F2FE',
    cardBorder: '#0284C7',
    accent: '#0369A1',
  },
  stable: {
    id: 'stable',
    name: 'Stable',
    emoji: '🛖',
    cardBg: '#FEF3C7',
    cardBorder: '#B45309',
    accent: '#92400E',
  },
  cowshed: {
    id: 'cowshed',
    name: 'Cowshed',
    emoji: '🏡',
    cardBg: '#ECFCCB',
    cardBorder: '#65A30D',
    accent: '#4D7C0F',
  },
  'tree-nest': {
    id: 'tree-nest',
    name: 'Tree Nest (Drey)',
    emoji: '🌰',
    cardBg: '#DCFCE7',
    cardBorder: '#16A34A',
    accent: '#15803D',
  },
};

export const HOME_ANIMALS = [
  {
    id: 'lion',
    name: 'Lion',
    emoji: '🦁',
    correctHome: 'den',
    distractorHomes: ['nest', 'kennel'],
    hint: 'Hint: Wild lions rest inside cool, shady shelters made of rocks—not in trees or yards!',
    fact: 'Lions often rest in rocky shade for much of the hot afternoon.',
    successMessage: 'Lions rest in rocky dens to stay cool in the shade and keep their cubs safe.',
    badgeColor: '#F59E0B',
    environment: 'grassy-rocks',
    cameraDistance: 5.1,
    cameraHeight: 1.72,
    solvedCameraDistance: 6.1,
    solvedCameraHeight: 1.88,
    targetY: 0.72,
  },
  {
    id: 'rabbit',
    name: 'Rabbit',
    emoji: '🐇',
    correctHome: 'burrow',
    distractorHomes: ['nest', 'beehive'],
    hint: 'Hint: Rabbits have strong paws for digging cozy tunnels down under the grass!',
    fact: 'Connected rabbit burrows underground are called a warren.',
    successMessage: 'Rabbits dig burrows underground to stay safe and protect their babies.',
    badgeColor: '#EC4899',
    environment: 'grassy-meadow',
    cameraDistance: 4.5,
    cameraHeight: 1.55,
    solvedCameraDistance: 5.65,
    solvedCameraHeight: 1.72,
    targetY: 0.56,
  },
  {
    id: 'bird',
    name: 'Bird',
    emoji: '🐦',
    correctHome: 'nest',
    distractorHomes: ['burrow', 'kennel'],
    hint: 'Hint: Birds gather soft twigs and leaves high up on tree branches!',
    fact: 'Birds use their beaks like little tools to weave twigs into bowls.',
    successMessage: 'Birds weave nests from twigs and leaves to keep their eggs warm and safe.',
    badgeColor: '#0EA5E9',
    environment: 'sunny-garden',
    cameraDistance: 4.45,
    cameraHeight: 1.55,
    solvedCameraDistance: 5.65,
    solvedCameraHeight: 1.85,
    targetY: 0.68,
  },
  {
    id: 'bee',
    name: 'Bee',
    emoji: '🐝',
    correctHome: 'beehive',
    distractorHomes: ['den', 'nest'],
    hint: 'Hint: Bees work together to make golden honeycombs inside a hanging home!',
    fact: 'Honeybees shape beeswax into six-sided hexagons for storing honey.',
    successMessage: 'Bees build beehives with honeycombs to store sweet honey and protect their colony.',
    badgeColor: '#EAB308',
    environment: 'flower-meadow',
    cameraDistance: 4.35,
    cameraHeight: 1.55,
    solvedCameraDistance: 5.55,
    solvedCameraHeight: 1.82,
    targetY: 0.68,
  },
  {
    id: 'dog',
    name: 'Dog',
    emoji: '🐶',
    correctHome: 'kennel',
    distractorHomes: ['burrow', 'den'],
    hint: 'Hint: Friendly pet dogs sleep in a small wooden house made just for them!',
    fact: 'A good kennel keeps a dog dry in rain and cozy at night.',
    successMessage: 'Dogs sleep in cozy wooden kennels to stay warm, dry, and safe outdoors.',
    badgeColor: '#EA580C',
    environment: 'backyard-lawn',
    cameraDistance: 4.65,
    cameraHeight: 1.58,
    solvedCameraDistance: 5.85,
    solvedCameraHeight: 1.8,
    targetY: 0.62,
  },
  {
    id: 'elephant',
    name: 'Elephant',
    emoji: '🐘',
    correctHome: 'no-fixed-home',
    distractorHomes: ['kennel', 'nest'],
    hint: 'Hint: Elephants are huge travelers! They wander in herds instead of building one house.',
    fact: 'Elephants walk miles together every day to find fresh plants and water.',
    successMessage: 'Elephants travel in herds and do not build permanent homes.',
    badgeColor: '#64748B',
    environment: 'savanna-water',
    cameraDistance: 5.2,
    cameraHeight: 1.75,
    solvedCameraDistance: 6.0,
    solvedCameraHeight: 1.9,
    targetY: 0.78,
  },
  {
    id: 'fox',
    name: 'Fox',
    emoji: '🦊',
    correctHome: 'den',
    distractorHomes: ['beehive', 'stable'],
    hint: 'Hint: Forest foxes tuck themselves into cozy sheltered holes in the woods!',
    fact: 'Young baby foxes are called kits or cubs and grow up inside the den.',
    successMessage: 'Foxes use dens for shelter and raising their young.',
    badgeColor: '#EA580C',
    environment: 'forest-woods',
    cameraDistance: 4.65,
    cameraHeight: 1.6,
    solvedCameraDistance: 5.85,
    solvedCameraHeight: 1.82,
    targetY: 0.64,
  },
  {
    id: 'horse',
    name: 'Horse',
    emoji: '🐴',
    correctHome: 'stable',
    distractorHomes: ['burrow', 'nest'],
    hint: 'Hint: People build roomy wooden stalls with soft straw beds for pet and farm horses!',
    fact: 'Horses can nap while standing up or lying down in a quiet stable.',
    successMessage: 'Domestic horses often live in stables provided by people.',
    badgeColor: '#B45309',
    environment: 'green-fields',
    cameraDistance: 5.25,
    cameraHeight: 1.78,
    solvedCameraDistance: 6.3,
    solvedCameraHeight: 1.98,
    targetY: 0.8,
  },
  {
    id: 'cow',
    name: 'Cow',
    emoji: '🐄',
    correctHome: 'cowshed',
    distractorHomes: ['den', 'tree-nest'],
    hint: 'Hint: On farms, cows walk into a wide roofed farm shelter built specially for them!',
    fact: 'Cows stay cool and dry inside airy sheds on hot or rainy days.',
    successMessage: 'Farmers provide cows with shelters called cowsheds.',
    badgeColor: '#4D7C0F',
    environment: 'farm-pasture',
    cameraDistance: 4.95,
    cameraHeight: 1.68,
    solvedCameraDistance: 6.1,
    solvedCameraHeight: 1.9,
    targetY: 0.72,
  },
  {
    id: 'squirrel',
    name: 'Squirrel',
    emoji: '🐿️',
    correctHome: 'tree-nest',
    distractorHomes: ['kennel', 'burrow'],
    hint: 'Hint: Squirrels climb high up into forest branches and weave leafy balls!',
    fact: 'A squirrel’s leafy nest is called a drey and keeps it snug high in the tree.',
    successMessage: 'Squirrels often make nests using leaves and twigs.',
    badgeColor: '#C2410C',
    environment: 'forest-woods',
    cameraDistance: 4.45,
    cameraHeight: 1.55,
    solvedCameraDistance: 5.75,
    solvedCameraHeight: 1.92,
    targetY: 0.62,
  },
];

export const HOMES_MAX_SCORE = HOME_ANIMALS.length * POINTS_FIRST_TRY;

function shuffleThree(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates the 10-question round for Find the Animal's Home with 3 shuffled home options.
 */
export function createHomeRoundQuestions() {
  return HOME_ANIMALS.map((animal) => {
    const optionIds = shuffleThree([animal.correctHome, ...animal.distractorHomes]);
    return {
      ...animal,
      questionText: `Where does the ${animal.name.toLowerCase()} live?`,
      options: optionIds.map((id) => HOMES[id]),
    };
  });
}

export function calculateCompletionSummary(score, activity = 'habitats', maxScore = MAX_SCORE) {
  const stars = computeStarsForScore(score, maxScore);

  if (activity === 'food') {
    if (stars === 3) {
      return {
        stars,
        headline: 'Super Food Detective!',
        subtext: 'You matched all 10 animals to their natural diets!',
      };
    }
    if (stars === 2) {
      return {
        stars,
        headline: 'Great Meal Finder!',
        subtext: 'Awesome work learning what different animals eat in nature!',
      };
    }
    return {
      stars,
      headline: 'Nice Try, Detective!',
      subtext: 'You fed all 10 animals! Play again to earn all 3 stars!',
    };
  }

  if (activity === 'classification') {
    if (stars === 3) {
      return {
        stars,
        headline: 'Wildlife Classifier Pro!',
        subtext: 'You know which animals roam wild and which are cared for by people!',
      };
    }
    if (stars === 2) {
      return {
        stars,
        headline: 'Smart Animal Spotter!',
        subtext: 'Great job telling wild and domestic animals apart!',
      };
    }
    return {
      stars,
      headline: 'Good Effort, Explorer!',
      subtext: 'You checked all 10 animals! Play again to earn all 3 stars!',
    };
  }

  if (activity === 'quiz') {
    if (stars === 3) {
      return {
        stars,
        headline: 'Animal Knowledge Champion!',
        subtext: 'Incredible! You mastered habitats, homes, diets, and classifications!',
      };
    }
    if (stars === 2) {
      return {
        stars,
        headline: 'Brilliant Animal Scholar!',
        subtext: 'Awesome score across all five animal science topics!',
      };
    }
    return {
      stars,
      headline: 'Quiz Complete!',
      subtext: 'Nice job finishing the Knowledge Quiz—replay anytime to boost your score!',
    };
  }

  if (activity === 'homes') {
    if (stars === 3) {
      return {
        stars,
        headline: 'Animal Home Master!',
        subtext: 'You helped all 10 animals find their cozy shelters like a superstar!',
      };
    }
    if (stars === 2) {
      return {
        stars,
        headline: 'Great Home Finder!',
        subtext: 'Awesome job discovering where all 10 animals rest and stay safe!',
      };
    }
    return {
      stars,
      headline: 'Good Try, Explorer!',
      subtext: 'You finished all 10 animals! Play again to earn all 3 stars!',
    };
  }

  if (stars === 3) {
    return {
      stars,
      headline: 'Habitat Superstar!',
      subtext: 'You matched all 10 animals to their natural homes like a true explorer!',
    };
  }
  if (stars === 2) {
    return {
      stars,
      headline: 'Great Nature Explorer!',
      subtext: 'Awesome work learning where all 10 animals live around the world!',
    };
  }
  return {
    stars,
    headline: 'Nice Try, Explorer!',
    subtext: 'You finished all 10 animals! Play again to earn all 3 stars!',
  };
}

/* ================= ACTIVITY 3: WHAT DOES THIS ANIMAL EAT? ================= */

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const FOOD_OPTION_STYLES = {
  Meat: { emoji: '🍖', cardBg: '#FEE2E2', cardBorder: '#EF4444', accent: '#B91C1C' },
  'Desert plants & grasses': { emoji: '🌿', cardBg: '#FEF3C7', cardBorder: '#F59E0B', accent: '#B45309' },
  'Fish & marine animals': { emoji: '🐟', cardBg: '#E0F2FE', cardBorder: '#0EA5E9', accent: '#0369A1' },
  'Mainly seals': { emoji: '🦭', cardBg: '#E0F2FE', cardBorder: '#38BDF8', accent: '#0369A1' },
  'Fruits & varied forest foods': { emoji: '🍌', cardBg: '#FEF9C3', cardBorder: '#EAB308', accent: '#A16207' },
  'Grass, leaves & vegetation': { emoji: '🌿', cardBg: '#DCFCE7', cardBorder: '#22C55E', accent: '#15803D' },
  'Small animals, insects & fruits': { emoji: '🫐', cardBg: '#FFEDD5', cardBorder: '#F97316', accent: '#C2410C' },
  'Grass & hay': { emoji: '🌾', cardBg: '#FEF7D6', cardBorder: '#EAB308', accent: '#CA8A04' },
  'Grass & other vegetation': { emoji: '🍀', cardBg: '#ECFCCB', cardBorder: '#65A30D', accent: '#4D7C0F' },
  'Nuts, seeds & varied foods': { emoji: '🌰', cardBg: '#FFEDD5', cardBorder: '#D97706', accent: '#9A3412' },
};

function buildFoodOption(label) {
  const style = FOOD_OPTION_STYLES[label];
  if (style) return { id: label, name: label, ...style };
  const lower = label.toLowerCase();
  let emoji = '🍽️';
  if (lower.includes('fish') || lower.includes('seal')) emoji = '🐟';
  else if (lower.includes('fruit') || lower.includes('berr')) emoji = '🍎';
  else if (lower.includes('nut') || lower.includes('acorn')) emoji = '🌰';
  else if (lower.includes('hay') || lower.includes('grass') || lower.includes('leaf') || lower.includes('leaves')) emoji = '🌿';
  else if (lower.includes('meat')) emoji = '🍖';
  else if (lower.includes('seaweed')) emoji = '🪸';
  return {
    id: label,
    name: label,
    emoji,
    cardBg: '#F8FAFC',
    cardBorder: '#94A3B8',
    accent: '#475569',
  };
}

export const FOOD_MAX_SCORE = ANIMAL_PROFILES.length * POINTS_FIRST_TRY;

export function createFoodRoundQuestions() {
  return ANIMAL_PROFILES.map((profile) => {
    const optionLabels = shuffleArray([profile.foodCorrect, ...profile.foodDistractors]);
    return {
      ...profile,
      questionText: 'What does this animal eat?',
      correctOptionId: profile.foodCorrect,
      hint: `Hint: Think about ${profile.name.toLowerCase()}s in the ${profile.habitat.toLowerCase()}!`,
      fact: profile.foodFact,
      successMessage: profile.foodExplanation,
      options: optionLabels.map(buildFoodOption),
    };
  });
}

/* ================= ACTIVITY 4: WILD OR DOMESTIC? ================= */

export const CLASSIFICATION_OPTIONS = [
  {
    id: 'wild',
    name: 'Wild Animal',
    emoji: '🌿',
    cardBg: '#DCFCE7',
    cardBorder: '#22C55E',
    accent: '#15803D',
  },
  {
    id: 'domestic',
    name: 'Domestic Animal',
    emoji: '🏡',
    cardBg: '#FEF3C7',
    cardBorder: '#F59E0B',
    accent: '#B45309',
  },
];

export const CLASSIFICATION_MAX_SCORE = ANIMAL_PROFILES.length * POINTS_FIRST_TRY;

export function createClassificationRoundQuestions() {
  return ANIMAL_PROFILES.map((profile) => ({
    ...profile,
    questionText: 'Is this a wild animal or a domestic animal?',
    correctOptionId: profile.classification,
    hint: 'Hint: Domestic animals are raised and cared for by people, while wild animals live freely in nature!',
    fact: profile.funFact,
    successMessage: profile.classificationExplanation,
    options: CLASSIFICATION_OPTIONS,
  }));
}

/* ================= ACTIVITY 5: ANIMAL KNOWLEDGE QUIZ ================= */

export const QUIZ_LENGTH = 10;
export const QUIZ_MAX_SCORE = QUIZ_LENGTH * POINTS_FIRST_TRY;

function buildQuizOption(id, name, emoji, idx) {
  const palettes = [
    { cardBg: '#E0F2FE', cardBorder: '#0EA5E9', accent: '#0369A1' },
    { cardBg: '#DCFCE7', cardBorder: '#22C55E', accent: '#15803D' },
    { cardBg: '#FEF3C7', cardBorder: '#F59E0B', accent: '#B45309' },
  ];
  return { id, name, emoji, ...palettes[idx % palettes.length] };
}

/**
 * Generates a randomized 10-question quiz combining identification, habitats,
 * homes, food, and wild/domestic classification, with 3 choices per question.
 */
export function createKnowledgeQuizQuestions() {
  const pool = [];

  // 1. Habitat questions
  const habA = ANIMALS[1]; // Camel -> Desert
  const habB = ANIMALS[3]; // Polar Bear -> Arctic
  pool.push({
    ...habA,
    quizId: 'quiz-hab-camel',
    category: 'Habitats',
    questionText: `Which natural habitat is home to the ${habA.name}?`,
    correctOptionId: 'Desert',
    hint: habA.hint,
    successMessage: habA.successMessage,
    options: shuffleArray([
      buildQuizOption('Desert', 'Desert', '🏜️', 0),
      buildQuizOption('Arctic', 'Arctic', '❄️', 1),
      buildQuizOption('Ocean', 'Ocean', '🌊', 2),
    ]),
  });
  pool.push({
    ...habB,
    quizId: 'quiz-hab-polar-bear',
    category: 'Habitats',
    questionText: `Where does the ${habB.name} live in nature?`,
    correctOptionId: 'Arctic',
    hint: habB.hint,
    successMessage: habB.successMessage,
    options: shuffleArray([
      buildQuizOption('Arctic', 'Arctic', '❄️', 0),
      buildQuizOption('Desert', 'Desert', '🏜️', 1),
      buildQuizOption('Tropical Forest', 'Tropical Forest', '🌴', 2),
    ]),
  });

  // 2. Animal Home questions
  const homeA = HOME_ANIMALS.find((a) => a.id === 'elephant');
  const homeB = HOME_ANIMALS.find((a) => a.id === 'squirrel');
  pool.push({
    ...homeA,
    quizId: 'quiz-home-elephant',
    category: 'Animal Homes',
    questionText: 'What kind of home does an elephant have?',
    correctOptionId: 'No fixed home (travels in herds)',
    hint: homeA.hint,
    successMessage: homeA.successMessage,
    options: shuffleArray([
      buildQuizOption('No fixed home (travels in herds)', 'No fixed home', '🐾', 0),
      buildQuizOption('Stable', 'Stable', '🛖', 1),
      buildQuizOption('Tree Nest', 'Tree Nest', '🌰', 2),
    ]),
  });
  pool.push({
    ...homeB,
    quizId: 'quiz-home-squirrel',
    category: 'Animal Homes',
    questionText: 'Where does a squirrel build its cozy drey?',
    correctOptionId: 'High in a tree',
    hint: homeB.hint,
    successMessage: homeB.successMessage,
    options: shuffleArray([
      buildQuizOption('High in a tree', 'High in a tree', '🌲', 0),
      buildQuizOption('Under the ocean', 'Under the ocean', '🌊', 1),
      buildQuizOption('In a cowshed', 'In a cowshed', '🏡', 2),
    ]),
  });

  // 3. Food questions
  const foodA = ANIMAL_PROFILES.find((p) => p.id === 'lion');
  const foodB = ANIMAL_PROFILES.find((p) => p.id === 'dolphin');
  pool.push({
    ...foodA,
    quizId: 'quiz-food-lion',
    category: 'Animal Food',
    questionText: 'What food does the Lion eat to stay strong?',
    correctOptionId: foodA.foodCorrect,
    hint: 'Hint: Lions are carnivores that hunt on the savanna!',
    fact: foodA.foodFact,
    successMessage: foodA.foodExplanation,
    options: shuffleArray([foodA.foodCorrect, ...foodA.foodDistractors]).map(buildFoodOption),
  });
  pool.push({
    ...foodB,
    quizId: 'quiz-food-dolphin',
    category: 'Animal Food',
    questionText: 'What does a Dolphin hunt in the Ocean?',
    correctOptionId: foodB.foodCorrect,
    hint: 'Hint: Dolphins swim fast underwater to catch ocean creatures!',
    fact: foodB.foodFact,
    successMessage: foodB.foodExplanation,
    options: shuffleArray([foodB.foodCorrect, ...foodB.foodDistractors]).map(buildFoodOption),
  });

  // 4. Wild or Domestic questions
  const clsA = ANIMAL_PROFILES.find((p) => p.id === 'cow');
  const clsB = ANIMAL_PROFILES.find((p) => p.id === 'fox');
  pool.push({
    ...clsA,
    quizId: 'quiz-class-cow',
    category: 'Wild vs Domestic',
    questionText: 'Which best describes a Cow?',
    correctOptionId: 'Domestic animal cared for on farms',
    hint: 'Hint: Farmers build cowsheds and care for cows!',
    successMessage: clsA.classificationExplanation,
    options: shuffleArray([
      buildQuizOption('Domestic animal cared for on farms', 'Domestic on farms', '🏡', 0),
      buildQuizOption('Wild ocean swimmer', 'Wild ocean swimmer', '🌊', 1),
      buildQuizOption('Wild desert hunter', 'Wild desert hunter', '🏜️', 2),
    ]),
  });
  pool.push({
    ...clsB,
    quizId: 'quiz-class-fox',
    category: 'Wild vs Domestic',
    questionText: 'Is the Fox wild or domestic?',
    correctOptionId: 'Wild animal living in forests',
    hint: 'Hint: Foxes hunt and dig woodland dens without human care!',
    successMessage: clsB.classificationExplanation,
    options: shuffleArray([
      buildQuizOption('Wild animal living in forests', 'Wild forest animal', '🌿', 0),
      buildQuizOption('Domestic house pet', 'Domestic house pet', '🏠', 1),
      buildQuizOption('Domestic farm bird', 'Domestic farm bird', '🚜', 2),
    ]),
  });

  // 5. Animal Identification questions (looking closely at the 3D animal!)
  const idA = ANIMAL_PROFILES.find((p) => p.id === 'monkey');
  const idB = ANIMAL_PROFILES.find((p) => p.id === 'horse');
  pool.push({
    ...idA,
    quizId: 'quiz-id-monkey',
    category: 'Animal ID',
    questionText: 'Look at this 3D animal! Which one has a long curly tail for swinging in trees?',
    correctOptionId: 'Monkey',
    hint: 'Hint: Look at its brown fur, playful ears, and long curly tail!',
    successMessage: 'That is the Monkey! Monkeys live in tropical forests and love fruits.',
    options: shuffleArray([
      buildQuizOption('Monkey', 'Monkey', '🐒', 0),
      buildQuizOption('Camel', 'Camel', '🐪', 1),
      buildQuizOption('Cow', 'Cow', '🐄', 2),
    ]),
  });
  pool.push({
    ...idB,
    quizId: 'quiz-id-horse',
    category: 'Animal ID',
    questionText: 'Which animal in the 3D scene gallops on hooves and sleeps in a stable?',
    correctOptionId: 'Horse',
    hint: 'Hint: Look at its flowing mane and strong hooves!',
    successMessage: 'That is the Horse! Domestic horses live in stables and eat grass and hay.',
    options: shuffleArray([
      buildQuizOption('Horse', 'Horse', '🐴', 0),
      buildQuizOption('Fox', 'Fox', '🦊', 1),
      buildQuizOption('Dolphin', 'Dolphin', '🐬', 2),
    ]),
  });

  return shuffleArray(pool);
}

