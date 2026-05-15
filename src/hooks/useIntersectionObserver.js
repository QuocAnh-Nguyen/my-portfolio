import { useEffect, useState } from 'react';

const supportsIntersectionObserver =
  typeof window !== 'undefined' && 'IntersectionObserver' in window;

const useIntersectionObserver = (ref, options = {}) => {
  const { threshold = 0.1, root = null, rootMargin = '0px', triggerOnce = true } = options;
  const [isVisible, setIsVisible] = useState(() => !supportsIntersectionObserver);

  useEffect(() => {
    const element = ref?.current;
    if (!element || !supportsIntersectionObserver) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) observer.unobserve(entry.target);
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, root, rootMargin },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, threshold, root, rootMargin, triggerOnce]);

  return isVisible;
};

export default useIntersectionObserver;
