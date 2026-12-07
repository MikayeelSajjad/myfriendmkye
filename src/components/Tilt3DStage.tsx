"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

interface Tilt3DStageProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
  showGlare?: boolean;
  floatAnimation?: boolean;
}

/**
 * Interactive 3D perspective stage supporting mouse hover and mobile touch tilt,
 * smooth spring physics, and dynamic holographic foil glare.
 */
export function Tilt3DStage({
  children,
  className = "",
  maxTilt = 14,
  glareColor = "rgba(56, 189, 248, 0.28)",
  showGlare = true,
  floatAnimation = true,
}: Tilt3DStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  const smoothX = useSpring(rawX, { stiffness: 220, damping: 22, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 22, mass: 0.6 });

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);

  const glareX = useTransform(smoothX, [0, 1], [15, 85]);
  const glareY = useTransform(smoothY, [0, 1], [15, 85]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, ${glareColor} 0%, transparent 62%)`;

  const updateTiltFromClient = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    rawX.set(nx);
    rawY.set(ny);
  };

  const resetTilt = () => {
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => updateTiltFromClient(e.clientX, e.clientY)}
      onPointerLeave={resetTilt}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updateTiltFromClient(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchEnd={resetTilt}
      className={`perspective-1000 ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={
          floatAnimation
            ? {
                y: [0, -6, 0],
                rotateZ: [-0.6, 0.6, -0.6],
              }
            : undefined
        }
        transition={
          floatAnimation
            ? {
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : undefined
        }
        className="preserve-3d relative"
      >
        {children}

        {showGlare && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{
              background: glareBg,
              transform: "translateZ(40px)",
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

interface Tilt3DLayerProps {
  children: React.ReactNode;
  depth?: number;
  className?: string;
}

/** Places child content on a distinct Z-plane inside a Tilt3DStage. */
export function Tilt3DLayer({
  children,
  depth = 20,
  className = "",
}: Tilt3DLayerProps) {
  return (
    <div
      className={className}
      style={{
        transform: `translateZ(${depth}px)`,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}
