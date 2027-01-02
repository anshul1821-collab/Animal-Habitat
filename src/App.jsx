import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import HomeScreen from './components/ui/HomeScreen';
import ActivitiesScreen from './components/ui/ActivitiesScreen';
import ProgressDashboardScreen from './components/ui/ProgressDashboardScreen';
import HomesIntroScreen from './components/ui/HomesIntroScreen';
import DiscoveryScreen from './components/ui/DiscoveryScreen';
import HowToPlayModal from './components/ui/HowToPlayModal';
import AnimalPickerModal from './components/ui/AnimalPickerModal';
import AchievementsModal from './components/ui/AchievementsModal';
import GameHUD from './components/ui/GameHUD';
import CompletionScreen from './components/ui/CompletionScreen';
import ChampionScreen from './components/ui/ChampionScreen';
import SceneTransition from './components/ui/SceneTransition';
import {
  ANIMAL_PROFILES,
  KNOWN_ANIMAL_IDS,
  computeUnifiedProgressStats,
  computeUnlockedAchievements,
} from './data/animalEncyclopedia';
import {
  createClassificationRoundQuestions,
  createFoodRoundQuestions,
  createHomeRoundQuestions,
  createKnowledgeQuizQuestions,
  createRoundQuestions,
  POINTS_FIRST_TRY,
  POINTS_RETRY,
} from './data/animalsData';
import {
  getSoundMuted,
  playClickSound,
  playCorrectSound,
  playVictorySound,
  playWrongSound,
  setSoundMuted,
} from './utils/soundEffects';

const AnimalStage = lazy(() => import('./components/scene/AnimalStage'));

const STORAGE_KEY = 'animals_habitats_progress_v1';

const ACTIVITY_TITLES = {
  habitats: 'Explore Animal Habitats',
  homes: "Find the Animal's Home",
  food: 'What Does This Animal Eat?',
  classification: 'Wild or Domestic?',
  quiz: 'Animal Knowledge Quiz',
};

function uniqueIds(list) {
  return Array.isArray(list) ? Array.from(new Set(list.filter(Boolean))) : [];
}

function sanitizeScoreMap(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const cleaned = {};
  Object.entries(raw).forEach(([k, v]) => {
    const num = Number(v);
    if (k && Number.isFinite(num) && num > 0) {
      cleaned[k] = num;
    }
  });
  return cleaned;
}

function sanitizeBoolMap(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const cleaned = {};
  Object.entries(raw).forEach(([k, v]) => {
    if (k && typeof v === 'boolean') {
      cleaned[k] = v;
    }
  });
  return cleaned;
}

function createEmptyProgress() {
  return {
    habitatsCompleted: false,
    habitatsBestScore: 0,
    habitatsCompletedIds: [],
    homesUnlocked: true,
    homesCompleted: false,
    homesBestScore: 0,
    homesCompletedIds: [],
    foodCompleted: false,
    foodBestScore: 0,
    foodCompletedIds: [],
    classificationCompleted: false,
    classificationBestScore: 0,
    classificationCompletedIds: [],
    discoveryViewedIds: [],
    discoveryCompleted: false,
    quizCompleted: false,
    quizBestScore: 0,
    quizCorrectIds: [],
    inProgressScores: {
      habitats: {},
      homes: {},
      food: {},
      classification: {},
    },
    inProgressFirstTry: {
      habitats: {},
      homes: {},
      food: {},
      classification: {},
    },
  };
}

function loadProgress() {
  const empty = createEmptyProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    const discoveryViewedIds = uniqueIds(parsed.discoveryViewedIds);
    return {
      ...empty,
      habitatsCompleted: Boolean(parsed.habitatsCompleted),
      habitatsBestScore: Number(parsed.habitatsBestScore) || 0,
      habitatsCompletedIds: uniqueIds(parsed.habitatsCompletedIds),
      homesUnlocked: true,
      homesCompleted: Boolean(parsed.homesCompleted),
      homesBestScore: Number(parsed.homesBestScore) || 0,
      homesCompletedIds: uniqueIds(parsed.homesCompletedIds),
      foodCompleted: Boolean(parsed.foodCompleted),
      foodBestScore: Number(parsed.foodBestScore) || 0,
      foodCompletedIds: uniqueIds(parsed.foodCompletedIds),
      classificationCompleted: Boolean(parsed.classificationCompleted),
      classificationBestScore: Number(parsed.classificationBestScore) || 0,
      classificationCompletedIds: uniqueIds(parsed.classificationCompletedIds),
      discoveryViewedIds,
      discoveryCompleted:
        Boolean(parsed.discoveryCompleted) || discoveryViewedIds.length >= KNOWN_ANIMAL_IDS.length,
      quizCompleted: Boolean(parsed.quizCompleted),
      quizBestScore: Number(parsed.quizBestScore) || 0,
      quizCorrectIds: uniqueIds(parsed.quizCorrectIds),
      inProgressScores: {
        habitats: sanitizeScoreMap(parsed.inProgressScores?.habitats),
        homes: sanitizeScoreMap(parsed.inProgressScores?.homes),
        food: sanitizeScoreMap(parsed.inProgressScores?.food),
        classification: sanitizeScoreMap(parsed.inProgressScores?.classification),
      },
      inProgressFirstTry: {
        habitats: sanitizeBoolMap(parsed.inProgressFirstTry?.habitats),
        homes: sanitizeBoolMap(parsed.inProgressFirstTry?.homes),
        food: sanitizeBoolMap(parsed.inProgressFirstTry?.food),
        classification: sanitizeBoolMap(parsed.inProgressFirstTry?.classification),
      },
    };
  } catch {
    return empty;
  }
}

function buildQuestionsForActivity(act) {
  if (act === 'homes') return createHomeRoundQuestions();
  if (act === 'food') return createFoodRoundQuestions();
  if (act === 'classification') return createClassificationRoundQuestions();
  if (act === 'quiz') return createKnowledgeQuizQuestions();
  return createRoundQuestions();
}

function getCompletedIdsForActivity(progress, act) {
  if (act === 'homes') return progress.homesCompletedIds;
  if (act === 'food') return progress.foodCompletedIds;
  if (act === 'classification') return progress.classificationCompletedIds;
  if (act === 'habitats') return progress.habitatsCompletedIds;
  return [];
}

const VALID_PLAY_ACTIVITIES = new Set(['habitats', 'homes', 'food', 'classification', 'quiz']);

function buildHashForState(scr, act, discIdx) {
  if (scr === 'activities') return '#activities';
  if (scr === 'progress') return '#progress';
  if (scr === 'homes-intro') return '#homes-intro';
  if (scr === 'discover') return `#discover/${discIdx}`;
  if (scr === 'play') return `#play/${act}`;
  if (scr === 'complete') return `#complete/${act}`;
  if (scr === 'champion') return '#champion';
  return '#home';
}

function parseHashRoute(rawHash = '') {
  const cleaned = String(rawHash || '').replace(/^#/, '').trim();
  if (!cleaned || cleaned === 'home') return { screen: 'home' };
  const [part, sub] = cleaned.split('/');
  if (part === 'activities') return { screen: 'activities' };
  if (part === 'progress') return { screen: 'progress' };
  if (part === 'homes-intro') return { screen: 'homes-intro' };
  if (part === 'champion') return { screen: 'champion' };
  if (part === 'discover') {
    const idx = Number.parseInt(sub, 10);
    return {
      screen: 'discover',
      discoveryIndex: Number.isFinite(idx)
        ? Math.max(0, Math.min(ANIMAL_PROFILES.length - 1, idx))
        : 0,
    };
  }
  if (part === 'play' && VALID_PLAY_ACTIVITIES.has(sub)) {
    return { screen: 'play', activity: sub };
  }
  if (part === 'complete') return { screen: 'activities' };
  return { screen: 'home' };
}

export default function App() {
  const initialRoute = useMemo(() => {
    if (typeof window === 'undefined' || !window.location.hash) return { screen: 'home' };
    return parseHashRoute(window.location.hash);
  }, []);

  // 'home' | 'activities' | 'progress' | 'homes-intro' | 'discover' | 'play' | 'complete' | 'champion'
  const [screen, setScreen] = useState(() =>
    initialRoute.screen === 'complete' ? 'activities' : initialRoute.screen
  );
  const [activity, setActivity] = useState(() => initialRoute.activity || 'habitats');
  const [discoveryIndex, setDiscoveryIndex] = useState(() => initialRoute.discoveryIndex || 0);
  const [showHelp, setShowHelp] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [pickerActivity, setPickerActivity] = useState(null);
  const [muted, setMuted] = useState(() => getSoundMuted());

  const [progress, setProgress] = useState(() => loadProgress());
  const [justUnlockedHomes, setJustUnlockedHomes] = useState(false);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState([]);
  const [lastChampionRound, setLastChampionRound] = useState(null);
  const [transitionType, setTransitionType] = useState(null);
  const [mapHoveredId, setMapHoveredId] = useState(null);
  const [mapPreviewId, setMapPreviewId] = useState(null);
  const mapAnchorsRef = useRef({});

  const [questions, setQuestions] = useState(() => createRoundQuestions());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxReachedIndex, setMaxReachedIndex] = useState(0);
  const [roundPoints, setRoundPoints] = useState({});
  const [roundFirstTry, setRoundFirstTry] = useState({});
  const [selectedWrongIds, setSelectedWrongIds] = useState([]);
  const [isSolved, setIsSolved] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [animalMood, setAnimalMood] = useState('idle');

  const encourageTimerRef = useRef(null);
  const transitionSwapRef = useRef(null);
  const transitionEndRef = useRef(null);
  const advancingRef = useRef(false);
  const poppedHashRef = useRef(null);
  const applyHashNavRef = useRef(null);

  const stats = useMemo(() => computeUnifiedProgressStats(progress), [progress]);
  const unlockedAchievements = stats.unlockedAchievementIds;

  const score = useMemo(
    () => Object.values(roundPoints).reduce((sum, pts) => sum + pts, 0),
    [roundPoints]
  );

  const firstTryCount = useMemo(
    () => Object.values(roundFirstTry).filter(Boolean).length,
    [roundFirstTry]
  );

  const clearTimers = useCallback((includeTransition = true) => {
    if (encourageTimerRef.current) {
      clearTimeout(encourageTimerRef.current);
      encourageTimerRef.current = null;
    }
    if (includeTransition) {
      if (transitionSwapRef.current) {
        clearTimeout(transitionSwapRef.current);
        transitionSwapRef.current = null;
      }
      if (transitionEndRef.current) {
        clearTimeout(transitionEndRef.current);
        transitionEndRef.current = null;
      }
      setTransitionType(null);
    }
  }, []);

  const runWithTransition = useCallback((type, applyFn) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !type) {
      applyFn();
      return;
    }
    if (transitionSwapRef.current) clearTimeout(transitionSwapRef.current);
    if (transitionEndRef.current) clearTimeout(transitionEndRef.current);
    setTransitionType(type);
    transitionSwapRef.current = setTimeout(() => {
      applyFn();
      transitionSwapRef.current = null;
    }, 240);
    transitionEndRef.current = setTimeout(() => {
      setTransitionType(null);
      transitionEndRef.current = null;
    }, 620);
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Storage may be unavailable in restricted environments
    }
  }, [progress]);

  // Automatically record discovered animals while exploring Discovery Cards
  const discoveryAnimal = ANIMAL_PROFILES[discoveryIndex] || ANIMAL_PROFILES[0];
  useEffect(() => {
    if (screen !== 'discover' || !discoveryAnimal) return;
    setProgress((prev) => {
      if (prev.discoveryViewedIds.includes(discoveryAnimal.id)) {
        return prev;
      }
      const nextViewed = uniqueIds([...prev.discoveryViewedIds, discoveryAnimal.id]);
      return {
        ...prev,
        discoveryViewedIds: nextViewed,
        discoveryCompleted: prev.discoveryCompleted || nextViewed.length >= KNOWN_ANIMAL_IDS.length,
      };
    });
  }, [screen, discoveryAnimal]);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) {
      playClickSound();
    }
  };

  const resetRound = useCallback(
    (nextActivity, startIdx = null, { resume = false, keepTransition = false } = {}) => {
      clearTimers(!keepTransition);
      advancingRef.current = false;
      const nextQuestions = buildQuestionsForActivity(nextActivity);
      const completedIds = getCompletedIdsForActivity(progress, nextActivity);

      let resolvedStartIdx = typeof startIdx === 'number' ? startIdx : 0;
      let initialPoints = {};
      let initialFirstTry = {};

      if (resume && nextActivity !== 'quiz' && completedIds.length > 0 && completedIds.length < nextQuestions.length) {
        if (typeof startIdx !== 'number') {
          const firstUnfinished = nextQuestions.findIndex((q) => !completedIds.includes(q.id));
          resolvedStartIdx = firstUnfinished >= 0 ? firstUnfinished : 0;
        }
        const savedScores = progress.inProgressScores?.[nextActivity] || {};
        const savedFirst = progress.inProgressFirstTry?.[nextActivity] || {};
        completedIds.forEach((id) => {
          if (savedScores[id] > 0) {
            initialPoints[id] = savedScores[id];
          }
          if (typeof savedFirst[id] === 'boolean') {
            initialFirstTry[id] = savedFirst[id];
          }
        });
      } else if (!resume && nextActivity !== 'quiz') {
        setProgress((prev) => ({
          ...prev,
          inProgressScores: {
            ...prev.inProgressScores,
            [nextActivity]: {},
          },
          inProgressFirstTry: {
            ...prev.inProgressFirstTry,
            [nextActivity]: {},
          },
        }));
      }

      setActivity(nextActivity);
      setQuestions(nextQuestions);
      setCurrentIndex(resolvedStartIdx);
      setMaxReachedIndex(resolvedStartIdx);
      setRoundPoints(initialPoints);
      setRoundFirstTry(initialFirstTry);
      setSelectedWrongIds([]);
      setIsSolved(false);
      setEarnedPoints(0);
      setAnimalMood('idle');
      setShowHelp(false);
      setShowBadges(false);
      setPickerActivity(null);
      setNewlyUnlockedBadges([]);
    },
    [clearTimers, progress]
  );

  const openHomesIntro = () => {
    clearTimers();
    advancingRef.current = false;
    playClickSound();
    const go = () => {
      setActivity('homes');
      setAnimalMood('idle');
      setShowHelp(false);
      setShowBadges(false);
      setPickerActivity(null);
      setScreen('homes-intro');
    };
    if (screen === 'activities') {
      runWithTransition('leaves', go);
    } else {
      go();
    }
  };

  const startActivity = (nextActivity, resumeUnfinished = false) => {
    playClickSound();
    if (nextActivity === 'discover') {
      openDiscovery();
      return;
    }
    if (nextActivity === 'homes' && screen !== 'homes-intro' && !resumeUnfinished && !progress.homesCompleted) {
      openHomesIntro();
      return;
    }
    const go = () => {
      resetRound(nextActivity, null, { resume: Boolean(resumeUnfinished), keepTransition: true });
      setScreen('play');
    };
    if (screen === 'activities') {
      runWithTransition('leaves', go);
    } else {
      go();
    }
  };

  const openActivities = () => {
    clearTimers();
    advancingRef.current = false;
    playClickSound();
    const go = () => {
      setShowHelp(false);
      setShowBadges(false);
      setPickerActivity(null);
      setScreen('activities');
    };
    if (screen === 'home') {
      runWithTransition('cloud', go);
    } else {
      go();
    }
  };

  const openProgress = () => {
    clearTimers();
    advancingRef.current = false;
    playClickSound();
    setShowHelp(false);
    setShowBadges(false);
    setPickerActivity(null);
    setScreen('progress');
  };

  const openChampion = () => {
    clearTimers();
    advancingRef.current = false;
    playClickSound();
    setShowHelp(false);
    setShowBadges(false);
    setPickerActivity(null);
    setLastChampionRound(null);
    setScreen('champion');
  };

  const openDiscovery = (explicitIndex = null) => {
    clearTimers();
    advancingRef.current = false;
    playClickSound();
    const go = () => {
      setShowHelp(false);
      setShowBadges(false);
      setPickerActivity(null);

      if (typeof explicitIndex === 'number' && explicitIndex >= 0 && explicitIndex < ANIMAL_PROFILES.length) {
        setDiscoveryIndex(explicitIndex);
      } else {
        const nextUnviewed = ANIMAL_PROFILES.findIndex((p) => !progress.discoveryViewedIds.includes(p.id));
        setDiscoveryIndex(nextUnviewed >= 0 ? nextUnviewed : 0);
      }
      setScreen('discover');
    };
    if (screen === 'activities') {
      runWithTransition('leaves', go);
    } else {
      go();
    }
  };

  const handlePlayRecommended = () => {
    const rec = stats.recommendedActivityId;
    const entry = stats.perActivity[rec];
    startActivity(rec, Boolean(entry?.inProgress));
  };

  const handleGoHome = () => {
    clearTimers();
    advancingRef.current = false;
    playClickSound();
    setActivity('habitats');
    setAnimalMood('idle');
    setPickerActivity(null);
    setScreen('home');
  };

  const handleResetProgress = () => {
    clearTimers();
    advancingRef.current = false;
    playClickSound();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
    setProgress(createEmptyProgress());
    setLastChampionRound(null);
    setNewlyUnlockedBadges([]);
    setJustUnlockedHomes(false);
    setRoundPoints({});
    setRoundFirstTry({});
    setSelectedWrongIds([]);
    setIsSolved(false);
    setScreen('home');
  };

  const handleJumpToAnimal = (targetIdx) => {
    if (targetIdx < 0 || targetIdx >= questions.length) return;
    clearTimers();
    advancingRef.current = false;
    playClickSound();
    setCurrentIndex(targetIdx);
    setMaxReachedIndex((prev) => Math.max(prev, targetIdx));
    setSelectedWrongIds([]);
    setIsSolved(false);
    setEarnedPoints(0);
    setAnimalMood('idle');
    setPickerActivity(null);
  };

  const handleSelectFromPicker = (targetIdx) => {
    playClickSound();
    if (screen === 'play' && pickerActivity === activity) {
      handleJumpToAnimal(targetIdx);
    } else {
      const targetAct = pickerActivity || activity;
      resetRound(targetAct, targetIdx, { resume: true });
      setScreen('play');
    }
  };

  const currentQuestion = questions[currentIndex] || null;

  const handleSelectOption = (optionId) => {
    if (screen !== 'play' || !currentQuestion || isSolved) return;

    const correctId =
      activity === 'homes'
        ? currentQuestion.correctHome
        : activity === 'habitats'
        ? currentQuestion.correctHabitat
        : currentQuestion.correctOptionId;

    if (optionId === correctId) {
      clearTimers();
      const firstTry = selectedWrongIds.length === 0;
      const pts = firstTry ? POINTS_FIRST_TRY : POINTS_RETRY;
      const qKey = currentQuestion.quizId || currentQuestion.id;
      const animalId = currentQuestion.id;

      setIsSolved(true);
      setEarnedPoints(pts);
      setRoundPoints((prev) => ({
        ...prev,
        [qKey]: Math.max(prev[qKey] || 0, pts),
      }));
      setRoundFirstTry((prev) => ({
        ...prev,
        [qKey]: prev[qKey] !== undefined ? prev[qKey] : firstTry,
      }));

      setProgress((prev) => {
        if (activity === 'quiz') {
          return {
            ...prev,
            quizCorrectIds: uniqueIds([...prev.quizCorrectIds, qKey]),
          };
        }

        const nextScores = {
          ...prev.inProgressScores,
          [activity]: {
            ...(prev.inProgressScores?.[activity] || {}),
            [animalId]: Math.max(prev.inProgressScores?.[activity]?.[animalId] || 0, pts),
          },
        };
        const prevFirstVal = prev.inProgressFirstTry?.[activity]?.[animalId];
        const nextFirst = {
          ...prev.inProgressFirstTry,
          [activity]: {
            ...(prev.inProgressFirstTry?.[activity] || {}),
            [animalId]: prevFirstVal !== undefined ? prevFirstVal : firstTry,
          },
        };

        if (activity === 'homes') {
          return {
            ...prev,
            homesCompletedIds: uniqueIds([...prev.homesCompletedIds, animalId]),
            inProgressScores: nextScores,
            inProgressFirstTry: nextFirst,
          };
        }
        if (activity === 'food') {
          return {
            ...prev,
            foodCompletedIds: uniqueIds([...prev.foodCompletedIds, animalId]),
            inProgressScores: nextScores,
            inProgressFirstTry: nextFirst,
          };
        }
        if (activity === 'classification') {
          return {
            ...prev,
            classificationCompletedIds: uniqueIds([...prev.classificationCompletedIds, animalId]),
            inProgressScores: nextScores,
            inProgressFirstTry: nextFirst,
          };
        }
        return {
          ...prev,
          habitatsCompletedIds: uniqueIds([...prev.habitatsCompletedIds, animalId]),
          inProgressScores: nextScores,
          inProgressFirstTry: nextFirst,
        };
      });

      setAnimalMood('happy');
      playCorrectSound();
    } else if (!selectedWrongIds.includes(optionId)) {
      setSelectedWrongIds((prev) => [...prev, optionId]);
      setAnimalMood('encourage');
      playWrongSound();

      clearTimers();
      encourageTimerRef.current = setTimeout(() => {
        setAnimalMood('idle');
      }, 1100);
    }
  };

  const handleNextAnimal = () => {
    if (screen !== 'play' || !isSolved || advancingRef.current) return;
    advancingRef.current = true;
    clearTimers();
    playClickSound();

    if (currentIndex + 1 < questions.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setMaxReachedIndex((prev) => Math.max(prev, nextIdx));
      setSelectedWrongIds([]);
      setIsSolved(false);
      setEarnedPoints(0);
      setAnimalMood('idle');
      advancingRef.current = false;
    } else {
      setAnimalMood('idle');
      const prevBadges = computeUnlockedAchievements(progress);
      let nextProgress = {
        ...progress,
        inProgressScores: {
          ...progress.inProgressScores,
          ...(activity !== 'quiz' ? { [activity]: {} } : {}),
        },
        inProgressFirstTry: {
          ...progress.inProgressFirstTry,
          ...(activity !== 'quiz' ? { [activity]: {} } : {}),
        },
      };
      let firstUnlock = false;

      if (activity === 'habitats') {
        firstUnlock = !progress.homesUnlocked;
        nextProgress = {
          ...nextProgress,
          habitatsCompleted: true,
          habitatsBestScore: Math.max(prevProgressScore(progress.habitatsBestScore), score),
          homesUnlocked: true,
        };
      } else if (activity === 'homes') {
        nextProgress = {
          ...nextProgress,
          homesCompleted: true,
          homesBestScore: Math.max(prevProgressScore(progress.homesBestScore), score),
        };
      } else if (activity === 'food') {
        nextProgress = {
          ...nextProgress,
          foodCompleted: true,
          foodBestScore: Math.max(prevProgressScore(progress.foodBestScore), score),
        };
      } else if (activity === 'classification') {
        nextProgress = {
          ...nextProgress,
          classificationCompleted: true,
          classificationBestScore: Math.max(prevProgressScore(progress.classificationBestScore), score),
        };
      } else if (activity === 'quiz') {
        nextProgress = {
          ...nextProgress,
          quizCompleted: true,
          quizBestScore: Math.max(prevProgressScore(progress.quizBestScore), score),
        };
      }

      const nextBadges = computeUnlockedAchievements(nextProgress);
      const earnedBadgesNow = nextBadges.filter((id) => !prevBadges.includes(id));

      setJustUnlockedHomes(firstUnlock);
      setNewlyUnlockedBadges(earnedBadgesNow);
      setProgress(nextProgress);

      if (earnedBadgesNow.includes('animal-champion')) {
        setLastChampionRound({
          label: ACTIVITY_TITLES[activity] || activity,
          score,
          maxScore: questions.length * POINTS_FIRST_TRY,
          firstTryCount,
          totalCount: questions.length,
        });
        setScreen('champion');
      } else {
        setScreen('complete');
      }
      playVictorySound();
    }
  };

  const discoveryAnimalWithHabitat = useMemo(() => {
    const map = {
      lion: 'grassland',
      camel: 'desert',
      dolphin: 'ocean',
      'polar-bear': 'arctic',
      monkey: 'tropical-forest',
      elephant: 'african-savanna',
      fox: 'forest',
      horse: 'grassland',
      cow: 'grassland-farm',
      squirrel: 'forest',
    };
    return {
      ...discoveryAnimal,
      correctHabitat: map[discoveryAnimal.id] || 'grassland',
    };
  }, [discoveryAnimal]);

  let stageAnimal = null;
  let stageActivity = activity;
  let stageSolved = isSolved;

  if (screen === 'discover') {
    stageAnimal = discoveryAnimalWithHabitat;
    stageActivity = 'habitats';
    stageSolved = true;
  } else if (screen === 'play') {
    stageAnimal = currentQuestion;
    stageSolved = isSolved;
  }

  let skyClass = '';
  if (screen === 'discover') {
    skyClass = `sky-${discoveryAnimalWithHabitat.correctHabitat}`;
  } else if (screen === 'play' && isSolved && currentQuestion) {
    if (activity === 'habitats') {
      skyClass = `sky-${currentQuestion.correctHabitat}`;
    } else if (currentQuestion.environment === 'savanna-water') {
      skyClass = 'sky-african-savanna';
    } else if (currentQuestion.environment === 'forest-woods') {
      skyClass = 'sky-forest';
    } else {
      skyClass = 'sky-grassland';
    }
  }

  const activeCompletedIds = getCompletedIdsForActivity(progress, activity);

  // Sync URL hash for refresh restoration & browser Back/Forward navigation
  const applyHashNavigation = useCallback(
    (rawHash, isInitial = false) => {
      const route = parseHashRoute(rawHash);
      clearTimers();
      advancingRef.current = false;
      setShowHelp(false);
      setShowBadges(false);
      setPickerActivity(null);

      if (route.screen === 'champion') {
        const nextScreen = stats.isChampion ? 'champion' : 'home';
        poppedHashRef.current = nextScreen === 'champion' ? '#champion' : null;
        setScreen(nextScreen);
        return;
      }

      if (route.screen === 'homes-intro') {
        if (stats.homesUnlocked) {
          poppedHashRef.current = '#homes-intro';
          setActivity('homes');
          setScreen('homes-intro');
        } else {
          poppedHashRef.current = null;
          setScreen('activities');
        }
        return;
      }

      if (route.screen === 'play') {
        const targetAct = route.activity;
        if (targetAct === 'homes' && !stats.homesUnlocked) {
          poppedHashRef.current = null;
          setScreen('activities');
          return;
        }
        const entry = stats.perActivity[targetAct];
        if (targetAct === 'homes' && !entry?.inProgress && !progress.homesCompleted && isInitial) {
          poppedHashRef.current = null;
          setActivity('homes');
          setScreen('homes-intro');
          return;
        }
        poppedHashRef.current = `#play/${targetAct}`;
        resetRound(targetAct, null, { resume: Boolean(entry?.inProgress) });
        setScreen('play');
        return;
      }

      if (route.screen === 'discover') {
        poppedHashRef.current = `#discover/${route.discoveryIndex}`;
        setDiscoveryIndex(route.discoveryIndex);
        setScreen('discover');
        return;
      }

      poppedHashRef.current = buildHashForState(route.screen, activity, discoveryIndex);
      setScreen(route.screen);
    },
    [
      activity,
      clearTimers,
      discoveryIndex,
      progress.homesCompleted,
      resetRound,
      stats.homesUnlocked,
      stats.isChampion,
      stats.perActivity,
    ]
  );

  applyHashNavRef.current = applyHashNavigation;

  const initialHashAppliedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (!initialHashAppliedRef.current) {
      initialHashAppliedRef.current = true;
      if (window.location.hash) {
        applyHashNavRef.current?.(window.location.hash, true);
      } else {
        try {
          poppedHashRef.current = '#home';
          window.history.replaceState(null, '', '#home');
        } catch {
          // Ignore restricted history API
        }
      }
    }

    const handlePopState = () => {
      applyHashNavRef.current?.(window.location.hash, false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetHash = buildHashForState(screen, activity, discoveryIndex);
    if (poppedHashRef.current === targetHash) {
      poppedHashRef.current = null;
      return;
    }
    poppedHashRef.current = null;
    if (window.location.hash !== targetHash) {
      try {
        window.history.pushState(null, '', targetHash);
      } catch {
        // Ignore restricted history API
      }
    }
  }, [screen, activity, discoveryIndex]);

  useEffect(() => {
    if (screen !== 'activities') {
      setMapHoveredId(null);
      setMapPreviewId(null);
    }
  }, [screen]);

  const handleMapSelect = useCallback((id) => {
    playClickSound();
    setMapPreviewId(id);
  }, []);

  return (
    <main className={`app-shell ${skyClass}`}>
      <Suspense fallback={<div className="stage-loading-backdrop" aria-hidden="true" />}>
        <AnimalStage
          mode={screen}
          activity={stageActivity}
          animal={stageAnimal}
          mood={screen === 'discover' ? 'idle' : animalMood}
          solved={stageSolved}
          mapStats={stats}
          mapHoveredId={mapHoveredId}
          onMapHover={setMapHoveredId}
          onMapSelect={handleMapSelect}
          mapAnchorsRef={mapAnchorsRef}
        />
      </Suspense>

      {screen === 'home' && (
        <HomeScreen
          stats={stats}
          onPlayRecommended={handlePlayRecommended}
          onOpenActivities={openActivities}
          onPlayHabitats={(resume) => startActivity('habitats', resume)}
          onPlayHomes={(resume) =>
            resume ? startActivity('homes', true) : openHomesIntro()
          }
          onPlayFood={(resume) => startActivity('food', resume)}
          onPlayClassification={(resume) => startActivity('classification', resume)}
          onPlayQuiz={() => startActivity('quiz')}
          onOpenDiscovery={() => openDiscovery()}
          onOpenProgress={openProgress}
          onOpenChampion={openChampion}
          onOpenBadges={() => {
            playClickSound();
            setShowBadges(true);
          }}
          onOpenHelp={() => {
            playClickSound();
            setShowHelp(true);
          }}
          muted={muted}
          onToggleMute={handleToggleMute}
          progress={progress}
          unlockedAchievements={unlockedAchievements}
        />
      )}

      {screen === 'activities' && (
        <ActivitiesScreen
          stats={stats}
          hoveredId={mapHoveredId}
          onHoverId={setMapHoveredId}
          previewId={mapPreviewId}
          onSetPreviewId={setMapPreviewId}
          anchorsRef={mapAnchorsRef}
          onStartActivity={(actId, resume) => startActivity(actId, resume)}
          onOpenDiscovery={() => openDiscovery()}
          onOpenPicker={(actId) => {
            playClickSound();
            setPickerActivity(actId);
          }}
          onOpenProgress={openProgress}
          onOpenBadges={() => {
            playClickSound();
            setShowBadges(true);
          }}
          onOpenHelp={() => {
            playClickSound();
            setShowHelp(true);
          }}
          onGoHome={handleGoHome}
          muted={muted}
          onToggleMute={handleToggleMute}
        />
      )}

      {screen === 'progress' && (
        <ProgressDashboardScreen
          stats={stats}
          onStartActivity={(actId, resume) => startActivity(actId, resume)}
          onOpenDiscovery={(idx) => openDiscovery(idx)}
          onOpenChampion={openChampion}
          onOpenBadges={() => {
            playClickSound();
            setShowBadges(true);
          }}
          onOpenActivities={openActivities}
          onGoHome={handleGoHome}
          onResetProgress={handleResetProgress}
          muted={muted}
          onToggleMute={handleToggleMute}
        />
      )}

      {screen === 'homes-intro' && (
        <HomesIntroScreen
          onStart={() => startActivity('homes', false)}
          onBack={handleGoHome}
          onOpenActivities={openActivities}
          onOpenPicker={() => {
            playClickSound();
            setPickerActivity('homes');
          }}
          completedCount={progress.homesCompletedIds.length}
          muted={muted}
          onToggleMute={handleToggleMute}
        />
      )}

      {screen === 'discover' && (
        <DiscoveryScreen
          selectedIndex={discoveryIndex}
          viewedIds={stats.discoveryViewedIds}
          onSelectIndex={(idx) => {
            playClickSound();
            setDiscoveryIndex(idx);
          }}
          onOpenActivities={openActivities}
          onOpenProgress={openProgress}
          onBack={handleGoHome}
          muted={muted}
          onToggleMute={handleToggleMute}
        />
      )}

      {screen === 'play' && currentQuestion && (
        <GameHUD
          activity={activity}
          questions={questions}
          question={currentQuestion}
          currentIndex={currentIndex}
          maxReachedIndex={maxReachedIndex}
          totalCount={questions.length}
          score={score}
          completedIds={activeCompletedIds}
          selectedWrongIds={selectedWrongIds}
          isSolved={isSolved}
          earnedPoints={earnedPoints}
          muted={muted}
          onToggleMute={handleToggleMute}
          onGoHome={handleGoHome}
          onOpenActivities={openActivities}
          onSelectOption={handleSelectOption}
          onJumpToAnimal={handleJumpToAnimal}
          onOpenPicker={() => {
            playClickSound();
            setPickerActivity(activity);
          }}
          onNext={handleNextAnimal}
        />
      )}

      {screen === 'complete' && (
        <CompletionScreen
          activity={activity}
          score={score}
          firstTryCount={firstTryCount}
          totalCount={questions.length}
          muted={muted}
          onToggleMute={handleToggleMute}
          onPlayAgain={() => startActivity(activity, false)}
          onGoHome={handleGoHome}
          onOpenActivities={openActivities}
          onOpenProgress={openProgress}
          onOpenChampion={openChampion}
          isChampion={stats.isChampion}
          onStartHomes={activity === 'habitats' ? openHomesIntro : undefined}
          onOpenPicker={
            activity !== 'quiz'
              ? () => {
                  playClickSound();
                  setPickerActivity(activity);
                }
              : undefined
          }
          justUnlockedHomes={justUnlockedHomes}
          newlyUnlockedBadges={newlyUnlockedBadges}
        />
      )}

      {screen === 'champion' && (
        <ChampionScreen
          stats={stats}
          lastRound={lastChampionRound}
          muted={muted}
          onToggleMute={handleToggleMute}
          onOpenProgress={openProgress}
          onOpenActivities={openActivities}
          onOpenBadges={() => {
            playClickSound();
            setShowBadges(true);
          }}
          onReplayQuiz={() => startActivity('quiz', false)}
          onGoHome={handleGoHome}
        />
      )}

      <HowToPlayModal
        open={showHelp}
        onClose={() => {
          playClickSound();
          setShowHelp(false);
        }}
      />

      <AchievementsModal
        open={showBadges}
        unlockedIds={unlockedAchievements}
        isChampion={stats.isChampion}
        onOpenChampion={openChampion}
        onClose={() => {
          playClickSound();
          setShowBadges(false);
        }}
      />

      <AnimalPickerModal
        open={Boolean(pickerActivity)}
        activity={pickerActivity || activity}
        completedIds={getCompletedIdsForActivity(progress, pickerActivity || activity)}
        currentAnimalId={screen === 'play' ? currentQuestion?.id : null}
        onSelectAnimal={handleSelectFromPicker}
        onClose={() => {
          playClickSound();
          setPickerActivity(null);
        }}
      />

      <SceneTransition type={transitionType} />
    </main>
  );
}

function prevProgressScore(val) {
  return Number(val) || 0;
}
