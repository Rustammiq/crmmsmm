
import { useState, useEffect } from "react";

interface CounterAnimationProps {
  target: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

const CounterAnimation = ({ target, duration = 2000, suffix = "", className = "" }: CounterAnimationProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutProgress = 1 - Math.pow(1 - progress, 3); // Ease-out cubic
      
      setCount(Math.floor(target * easeOutProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [target, duration]);

  return (
    <span className={className}>
      {count}{suffix}
    </span>
  );
};

export default CounterAnimation;
