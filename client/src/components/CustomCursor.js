import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (dot.current) {
        dot.current.style.left = e.clientX - 4 + 'px';
        dot.current.style.top = e.clientY - 4 + 'px';
      }
      if (ring.current) {
        ring.current.style.left = e.clientX - 17.5 + 'px';
        ring.current.style.top = e.clientY - 17.5 + 'px';
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
};

export default CustomCursor;
