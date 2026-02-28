import { useEffect, useState } from 'react';

export function useStaggeredAnimation(
  isVisible: boolean,
  itemCount: number,
  staggerDelay = 80
) {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (!isVisible) {
      setVisibleItems(new Set());
      return;
    }

    const timeouts: ReturnType<typeof setTimeout>[] = [];

    for (let i = 0; i < itemCount; i++) {
      const timeout = setTimeout(() => {
        setVisibleItems((prev) => new Set([...prev, i]));
      }, i * staggerDelay);
      timeouts.push(timeout);
    }

    return () => timeouts.forEach(clearTimeout);
  }, [isVisible, itemCount, staggerDelay]);

  return visibleItems;
}
