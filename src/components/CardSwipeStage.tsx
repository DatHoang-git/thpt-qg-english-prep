import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent,
} from 'react';

const CardInteractiveContext = createContext<boolean>(true);

export function useCardInteractive(): boolean {
  return useContext(CardInteractiveContext);
}

interface CardSwipeStageProps {
  cardKey: string;
  index: number;
  hasStack?: boolean;
  onSwipePrev?: () => void;
  onSwipeNext?: () => void;
  children: ReactNode;
}

interface Snapshot {
  key: string;
  index: number;
  node: ReactNode;
}

interface TransitionState {
  id: number;
  direction: 'next' | 'prev';
  exitingNode: ReactNode;
}

const SWIPE_DURATION_MS = 320;

export function CardSwipeStage({
  cardKey,
  index,
  hasStack = true,
  onSwipePrev,
  onSwipeNext,
  children,
}: CardSwipeStageProps) {
  const latestRef = useRef<Snapshot>({ key: cardKey, index, node: children });
  const seqRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(
    null,
  );
  const [transition, setTransition] = useState<TransitionState | null>(null);

  useLayoutEffect(() => {
    const prev = latestRef.current;
    if (prev.key !== cardKey) {
      const direction: 'next' | 'prev' = index < prev.index ? 'prev' : 'next';
      seqRef.current += 1;
      setTransition({
        id: seqRef.current,
        direction,
        exitingNode: prev.node,
      });
    }
    latestRef.current = { key: cardKey, index, node: children };
  }, [cardKey, index, children]);

  useEffect(() => {
    if (!transition) return;
    const timer = window.setTimeout(() => {
      setTransition((current) =>
        current && current.id === transition.id ? null : current,
      );
    }, SWIPE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [transition]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
    };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || event.changedTouches.length !== 1) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const elapsed = Date.now() - start.time;

    if (elapsed > 650) return;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

    if (dx < 0) {
      onSwipeNext?.();
    } else {
      onSwipePrev?.();
    }
  };

  const liveAnimClass = transition
    ? transition.direction === 'next'
      ? 'animate-card-in-next z-10'
      : 'animate-card-in-prev z-20'
    : 'z-10';

  const exitAnimClass = transition
    ? transition.direction === 'next'
      ? 'animate-card-out-left z-20'
      : 'animate-card-out-right z-10'
    : '';

  return (
    <div
      className="relative overflow-x-clip pb-2"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {hasStack && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 bottom-0 h-5 rounded-b-2xl border border-[#E7E5E4]/70 bg-stone-100/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2.5 bottom-1 h-5 rounded-b-2xl border border-[#E7E5E4]/90 bg-white/85 shadow-[0_2px_6px_-2px_rgba(28,25,23,0.06)]"
          />
        </>
      )}

      <div className="relative">
        <div key={cardKey} className={`relative ${liveAnimClass}`}>
          <CardInteractiveContext.Provider value={true}>
            {children}
          </CardInteractiveContext.Provider>
        </div>

        {transition && (
          <div
            key={`exit-${transition.id}`}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 select-none ${exitAnimClass}`}
          >
            <CardInteractiveContext.Provider value={false}>
              {transition.exitingNode}
            </CardInteractiveContext.Provider>
          </div>
        )}
      </div>
    </div>
  );
}
