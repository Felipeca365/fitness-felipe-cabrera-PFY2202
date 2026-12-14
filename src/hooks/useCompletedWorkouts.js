import { useCallback, useEffect, useState } from 'react';

export const STORAGE_KEY = 'fitness.completed';

function readStorage() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

// Guarda en localStorage los entrenamientos que el usuario marcó como completados
export function useCompletedWorkouts() {
  const [completed, setCompleted] = useState(readStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  const toggle = useCallback((id) => {
    setCompleted((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]
    );
  }, []);

  return { completed, toggle };
}
