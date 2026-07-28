import React, { useEffect, useState, useRef } from "react";
import { animate } from "motion/react";

interface AnimatedCounterProps {
  value: number;
  formatter?: (v: number) => string;
}

export default function AnimatedCounter({ value, formatter }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  const formatFn = formatter || ((v: number) => v.toLocaleString());

  useEffect(() => {
    const fromValue = prevValueRef.current;
    const toValue = value;
    
    const controls = animate(fromValue, toValue, {
      duration: 0.4,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(latest);
      }
    });

    prevValueRef.current = value;
    return () => controls.stop();
  }, [value]);

  return <span>{formatFn(Math.round(displayValue))}</span>;
}
