import React, { useEffect, useState } from 'react';

export default function LightningFlash() {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    function flash() {
      setOpacity(0.5);
      setTimeout(() => setOpacity(0), 70);
      setTimeout(() => setOpacity(0.3), 140);
      setTimeout(() => setOpacity(0), 260);
    }

    function scheduleLightning() {
      const delay = 10000 + Math.random() * 16000;
      const timeoutId = setTimeout(() => {
        flash();
        scheduleLightning();
      }, delay);
      return timeoutId;
    }

    const initialTimeout = scheduleLightning();
    return () => clearTimeout(initialTimeout);
  }, []);

  return (
    <div
      className="absolute inset-0 pointer-events-none z-[7] transition-colors duration-75"
      style={{ backgroundColor: `rgba(200, 240, 255, ${opacity})` }}
    />
  );
}
