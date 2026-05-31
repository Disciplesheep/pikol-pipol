import { type ReactNode, useRef, useState, useEffect, memo } from 'react';

interface Props<T> {
  items:            T[];
  renderItem:       (item: T, index: number) => ReactNode;
  estimatedHeight?: number;
  overscan?:        number;
  keyExtractor:     (item: T, index: number) => string;
}

function VirtualListInner<T>({
  items, renderItem, estimatedHeight = 100, overscan = 5, keyExtractor,
}: Props<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleRange, setVisibleRange] = useState({
    start: 0,
    end: Math.min(20, items.length),
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      () => {
        const bounds = container.getBoundingClientRect();
        const start  = Math.max(
          0,
          Math.floor((window.scrollY - bounds.top) / estimatedHeight) - overscan,
        );
        const end = Math.min(
          items.length,
          start + Math.ceil(window.innerHeight / estimatedHeight) + overscan * 2,
        );
        setVisibleRange({ start, end });
      },
      { rootMargin: `${overscan * estimatedHeight}px 0px` },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [items.length, estimatedHeight, overscan]);

  const topPad    = visibleRange.start * estimatedHeight;
  const bottomPad = Math.max(0, (items.length - visibleRange.end) * estimatedHeight);
  const visible   = items.slice(visibleRange.start, visibleRange.end);

  return (
    <div ref={containerRef}>
      {topPad > 0 && <div style={{ height: topPad }} aria-hidden="true"/>}
      {visible.map((item, i) => (
        <div key={keyExtractor(item, visibleRange.start + i)}>
          {renderItem(item, visibleRange.start + i)}
        </div>
      ))}
      {bottomPad > 0 && <div style={{ height: bottomPad }} aria-hidden="true"/>}
    </div>
  );
}

export const VirtualList = memo(VirtualListInner) as typeof VirtualListInner;
