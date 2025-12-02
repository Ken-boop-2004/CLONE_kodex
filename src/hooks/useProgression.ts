import { useEffect, useState } from 'react';
import { getProgress } from '../features/progression/progressionService';
import type { ProgressionState } from '../services/cacheService';

export const useProgression = () => {
  const [progression, setProgression] = useState<ProgressionState>({
    points: 0,
    badges: [],
  });

  const refresh = async () => {
    const state = await getProgress();
    setProgression(state);
  };

  useEffect(() => {
    refresh();
  }, []);

  return { progression, refresh };
};

