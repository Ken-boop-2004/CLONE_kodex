import { getProgressionState, updateProgressionState } from '../../services/cacheService';

const biomeBadgeMap: Record<string, string> = {
  urban: 'City Explorer',
  rural: 'Trailblazer',
  water: 'Tide Rider',
  forest: 'Mystic Grove',
  mountain: 'Peak Hunter',
};

export const awardEncounter = async (biome: keyof typeof biomeBadgeMap) => {
  await updateProgressionState((current) => {
    const badge = biomeBadgeMap[biome];
    const hasBadge = current.badges.includes(badge);
    return {
      ...current,
      points: current.points + 25,
      badges: hasBadge ? current.badges : [...current.badges, badge],
    };
  });
};

export const awardDailyChallenge = async () => {
  await updateProgressionState((current) => {
    const today = new Date().setHours(0, 0, 0, 0);
    if (current.dailyChallengeCompletedAt === today) {
      return current;
    }
    return {
      ...current,
      points: current.points + 75,
      dailyChallengeCompletedAt: today,
    };
  });
};

export const getProgress = () => getProgressionState();

