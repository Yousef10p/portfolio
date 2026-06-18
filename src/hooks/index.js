import { useState, useEffect } from 'react';

export function useTypingEffect(words, speed = 100, pause = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);       // pause AFTER full word typed
  const [isPausedBefore, setIsPausedBefore] = useState(false); // pause BEFORE typing next word

  useEffect(() => {
    if (!words || words.length === 0) return;

    const currentWord = words[wordIndex];

    // Pause after word is fully typed — then start deleting
    if (isPaused) {
      const timer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pause);
      return () => clearTimeout(timer);
    }

    // Pause after deletion is done — then start typing next word
    if (isPausedBefore) {
      const timer = setTimeout(() => {
        setIsPausedBefore(false);
      }, 400);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        setDisplayText(currentWord.slice(0, displayText.length + 1));
        if (displayText.length + 1 === currentWord.length) {
          setIsPaused(true);
        }
      } else {
        // Deleting
        setDisplayText(currentWord.slice(0, displayText.length - 1));
        if (displayText.length === 1) {
          // About to become empty — switch word and pause before typing
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
          setIsPausedBefore(true);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex, isPaused, isPausedBefore, words, speed, pause]);

  return displayText;
}

export function useScrollSpy(sectionIds) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
}

export function useScrollVisibility(threshold = 400) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > threshold);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isVisible;
}
