import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import NavigationControls from './NavigationControls';

export default function SlideContainer({ slides }) {
  const [current, setCurrent] = useState(0);

  const goNext = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
  };

  const goPrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [current, slides.length]);

  const CurrentSlide = slides[current];

  return (
    <div className="slide-container">
      <AnimatePresence mode="wait">
        <CurrentSlide key={current} />
      </AnimatePresence>
      <NavigationControls
        current={current}
        total={slides.length}
        onNext={goNext}
        onPrev={goPrev}
      />
    </div>
  );
}
