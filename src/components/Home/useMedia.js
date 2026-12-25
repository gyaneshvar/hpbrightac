import { useSyncExternalStore } from 'react';
import { useReducedMotion } from 'framer-motion';

export const useMedia = (query) =>
  useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
  );

export const useStaticScene = () => {
  const reducedMotion = useReducedMotion();
  const shortScreen = useMedia('(max-height: 559px) and (orientation: landscape)');
  return reducedMotion || shortScreen;
};
