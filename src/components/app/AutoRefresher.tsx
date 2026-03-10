'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function AutoRefresher({ interval = 5000 }: { interval?: number }) {
  const router = useRouter();

  useEffect(() => {
    const refreshInterval = setInterval(() => {
      router.refresh();
    }, interval);

    return () => clearInterval(refreshInterval);
  }, [router, interval]);

  return null; // This component doesn't render anything
}
