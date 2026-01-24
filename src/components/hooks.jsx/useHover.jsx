import { useRef, useState, useEffect } from 'react';

export default function useHover() {
  const [isHovering, setIsHovering] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (element) {
      const handleMouseEnter = () => setIsHovering(true);
      const handleMouseLeave = () => setIsHovering(false);

      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);

  return [ref, isHovering];
}