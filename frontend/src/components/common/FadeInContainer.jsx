import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const FadeInContainer = ({ children, delay = 0, stagger = 0.1, duration = 0.6, className, style }) => {
  const containerRef = useRef(null);

  useGSAP(() => {
    if (containerRef.current && containerRef.current.children.length > 0) {
      gsap.from(containerRef.current.children, {
        y: 30,
        opacity: 0,
        duration: duration,
        stagger: stagger,
        ease: 'power2.out',
        delay: delay
      });
    }
  }, { scope: containerRef });

  return <div ref={containerRef} className={className} style={{ display: 'flex', flexDirection: 'column', gap: '24px', ...style }}>{children}</div>;
};

export default FadeInContainer;
