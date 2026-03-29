import { useState, useEffect } from 'react';

export interface Visit {
  slug: string;
  title: string;
  category: string;
  description: string;
  timestamp: number;
}

export function useRecentVisits() {
  const [visits, setVisits] = useState<Visit[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('recent_visits');
      if (stored) {
        setVisits(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse recent visits', e);
    }
  }, []);

  const addVisit = (visit: Omit<Visit, 'timestamp'>) => {
    try {
      const stored = localStorage.getItem('recent_visits');
      let currentVisits: Visit[] = stored ? JSON.parse(stored) : [];

      // Remove if already exists to move it to the front
      currentVisits = currentVisits.filter((v) => v.slug !== visit.slug);

      currentVisits.unshift({
        ...visit,
        timestamp: Date.now(),
      });

      // Keep only last 12
      if (currentVisits.length > 12) {
        currentVisits = currentVisits.slice(0, 12);
      }

      localStorage.setItem('recent_visits', JSON.stringify(currentVisits));
      setVisits(currentVisits);
    } catch (e) {
      console.error('Failed to save recent visit', e);
    }
  };

  return { visits, addVisit };
}
