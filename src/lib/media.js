import { useCallback, useSyncExternalStore } from 'react';

// Media query jako stan Reacta. `serverValue` trafia do HTML generowanego przy budowaniu
// (tam nie ma okna przeglądarki), a po wczytaniu strony podmienia się na prawdziwą wartość.
export const useMediaQuery = (query, serverValue = false) => {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    [query]
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => serverValue);
};
