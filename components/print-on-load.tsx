'use client';

import { useEffect } from 'react';

/**
 * Opens the browser print dialog once the receipt is painted, so the buyer can
 * save it as a single-page PDF straight from the order confirmation. Waits for
 * the logo to load first, otherwise the printed sheet can come out without it.
 */
export function PrintOnLoad() {
  useEffect(() => {
    const startedAt = Date.now();

    const tryPrint = () => {
      const imagesLoading = Array.from(document.images).some((img) => !img.complete);
      if (!imagesLoading || Date.now() - startedAt > 2500) {
        window.print();
        return;
      }
      setTimeout(tryPrint, 150);
    };

    const timer = setTimeout(tryPrint, 300);
    return () => clearTimeout(timer);
  }, []);

  return null;
}
