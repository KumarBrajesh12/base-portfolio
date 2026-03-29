'use client';

import { useEffect } from 'react';
import { useRecentVisits, Visit } from '@/hooks/useRecentVisits';

export default function VisitTracker({ visit }: { visit: Omit<Visit, 'timestamp'> }) {
  const { addVisit } = useRecentVisits();

  useEffect(() => {
    addVisit(visit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
