import { useLayoutEffect } from 'react';

export function useBodyScrollLock(locked: boolean): void {
  useLayoutEffect(() => {
    if (locked) {
      const scrollBarWidth =
        window.innerWidth - document.documentElement.clientWidth;

      const originalOverflow = document.body.style.overflow;

      document.body.style.overflow = 'hidden';

      if (scrollBarWidth > 0) {
        document.body.style.setProperty('--modal-padding', `${scrollBarWidth}px`);
      }

      document.body.classList.add('modal-open');

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.removeProperty('--modal-padding');
        document.body.classList.remove('modal-open');
      };
    }
  }, [locked]);
}

