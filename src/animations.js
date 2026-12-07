export const fadeUp = {
  initial: { opacity: 0, y: 14, scale: 0.99 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.99 },
  transition: { duration: 0.22, ease: 'easeOut' },
};

export const cardSpring = {
  whileHover: { y: -3, transition: { duration: 0.16 } },
  whileTap: { scale: 0.98 },
};