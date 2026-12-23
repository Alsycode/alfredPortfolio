export const EASE = [0.22, 1, 0.36, 1];

export const viewportOnce = { once: true, amount: 0.25 };

// Content is always visible: the "hidden" states only offset position, never
// opacity, so if the in-view observer never fires nothing stays invisible.
export const fadeUp = {
  hidden: { y: 16 },
  show: { y: 0, transition: { duration: 0.3, ease: EASE } },
};

export const fadeIn = {
  hidden: {},
  show: {},
};

export const slideLeft = {
  hidden: { x: -16 },
  show: { x: 0, transition: { duration: 0.3, ease: EASE } },
};

export const stagger = (staggerChildren = 0.09, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

// Brackets "draw" by scaling their two arms out from the corner.
export const drawArm = (axis) => ({
  hidden: { [axis === "x" ? "scaleX" : "scaleY"]: 0 },
  show: {
    [axis === "x" ? "scaleX" : "scaleY"]: 1,
    transition: { duration: 0.55, ease: EASE },
  },
});
