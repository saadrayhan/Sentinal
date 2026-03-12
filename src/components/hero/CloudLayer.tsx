import React from 'react';
import { motion } from 'motion/react';

export default function CloudLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none z-[4] overflow-hidden opacity-30">
      <motion.div
        className="absolute top-[-10%] left-[-20%] w-[140%] h-[60%] bg-no-repeat bg-contain"
        style={{
          backgroundImage: `url("https://picsum.photos/seed/clouds/1920/1080?blur=10")`,
          filter: 'brightness(0.5) contrast(1.2) grayscale(1)',
          mixBlendMode: 'screen'
        }}
        animate={{
          x: ['-5%', '5%', '-5%'],
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-[10%] right-[-20%] w-[140%] h-[60%] bg-no-repeat bg-contain"
        style={{
          backgroundImage: `url("https://picsum.photos/seed/stormy/1920/1080?blur=10")`,
          filter: 'brightness(0.3) contrast(1.5) grayscale(1)',
          mixBlendMode: 'overlay'
        }}
        animate={{
          x: ['5%', '-5%', '5%'],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}
