import { useEffect, useState } from 'react';
import { readCaptures } from '../features/capture/captureStore';
import type { CaptureEntry } from '../services/cacheService';

export const useCaptures = () => {
  const [captures, setCaptures] = useState<CaptureEntry[]>([]);

  const refresh = async () => {
    const data = await readCaptures();
    setCaptures(data);
  };

  useEffect(() => {
    refresh();
  }, []);

  return { captures, refresh };
};

