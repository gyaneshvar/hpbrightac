import React from 'react';
import { motion } from 'framer-motion';

const offsets = {
  up: { x: 0, y: 36 },
  down: { x: 0, y: -36 },
  left: { x: 36, y: 0 },
  right: { x: -36, y: 0 },
  none: { x: 0, y: 0 },
};

const Reveal = ({ children, delay = 0, duration = 0.7, direction = 'up', className = '' }) => (
  <motion.div
    initial={{ opacity: 0, ...offsets[direction] }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration, delay, ease: [0.21, 0.55, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default Reveal;
