import { addCapture, CaptureEntry, getCaptures } from '../../services/cacheService';
import { updateProgressionState } from '../../services/cacheService';

export const saveCapture = async (capture: Omit<CaptureEntry, 'id' | 'capturedAt'>) => {
  const entry: CaptureEntry = {
    ...capture,
    id: `${capture.pokemonName}-${Date.now()}`,
    capturedAt: Date.now(),
  };
  await addCapture(entry);
  await updateProgressionState((current) => ({
    ...current,
    points: current.points + 50,
    badges: current.badges.includes('Snapper') ? current.badges : [...current.badges, 'Snapper'],
  }));
  return entry;
};

export const readCaptures = () => getCaptures();

