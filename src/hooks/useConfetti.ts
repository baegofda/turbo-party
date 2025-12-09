import { useState, useEffect } from "react";
import { CONFETTI_CONFIG } from "../constants/partyInfo";

interface UseConfettiReturn {
  showConfetti: boolean;
  triggerConfetti: () => void;
}

export const useConfetti = (): UseConfettiReturn => {
  const [showConfetti, setShowConfetti] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, CONFETTI_CONFIG.initialDuration);

    return () => clearTimeout(timer);
  }, []);

  const triggerConfetti = (): void => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), CONFETTI_CONFIG.clickDuration);
  };

  return { showConfetti, triggerConfetti };
};


