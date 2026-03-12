import React from 'react';
import { motion } from 'motion/react';

const NODES = [
  { id: '0A', left: '28%', top: '58%' },
  { id: '0B', left: '55%', top: '66%' },
  { id: '0C', left: '72%', top: '48%' },
];

export default function SensorNodes() {
  return (
    <div className="absolute inset-0 pointer-events-none hidden md:block z-[8]">
      <svg width="100%" height="100%" className="absolute inset-0">
        {NODES.map((node) => (
          <g key={node.id} style={{ transform: `translate(${node.left}, ${node.top})` }}>
            {/* Expanding Rings */}
            {[0, 0.8, 1.6].map((delay, i) => (
              <motion.circle
                key={i}
                r="3"
                stroke="#2DD4BF"
                strokeWidth="1"
                fill="none"
                initial={{ r: 3, opacity: 0.6 }}
                animate={{ r: 28, opacity: 0 }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: delay,
                  ease: "easeOut",
                }}
              />
            ))}
            {/* Center Dot */}
            <circle r="3" fill="#2DD4BF" />
            {/* Label */}
            <text
              y="18"
              textAnchor="middle"
              className="font-mono text-[9px] fill-[#2DD4BF] opacity-60 uppercase tracking-[0.12em]"
            >
              NODE {node.id}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
