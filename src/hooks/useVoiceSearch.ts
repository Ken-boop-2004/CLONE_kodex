import { useState } from 'react';

// JS-only stub: keeps the UI contract but does not perform real voice recognition.
export const useVoiceSearch = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);

  const start = async () => {
    setIsListening(true);
    setError('Voice search is not available on this build.');
    setTimeout(() => {
      setIsListening(false);
    }, 800);
  };

  const stop = async () => {
    setIsListening(false);
  };

  return {
    isListening,
    transcript,
    error,
    start,
    stop,
  };
};

