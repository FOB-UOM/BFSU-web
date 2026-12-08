// Pure math helpers for smooth 3D parallax, layered depth, and cursor illumination.
// Used inside requestAnimationFrame without React state churn.

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const lerp = (current, target, factor) => current + (target - current) * factor;

/**
 * Normalize a pointer coordinate relative to an element's bounding rect.
 * - nx, ny: [-1, 1] centered offsets for 3D tilt and parallax layers
 * - px, py: [0, 100] percentages for cursor-following metallic illumination
 */
export const normalizePointer = (clientX, clientY, rect) => {
    if (!rect || rect.width <= 0 || rect.height <= 0) {
        return { nx: 0, ny: 0, px: 50, py: 42 };
    }
    const rx = clamp((clientX - rect.left) / rect.width, 0, 1);
    const ry = clamp((clientY - rect.top) / rect.height, 0, 1);
    return {
        nx: (rx - 0.5) * 2,
        ny: (ry - 0.5) * 2,
        px: rx * 100,
        py: ry * 100,
    };
};

/**
 * Compute independent depth transforms from normalized coordinates [-1, 1].
 * Keeps perspective tilt subtle so typography and countdown digits stay crisp.
 */
export const computeParallaxFrame = (nx, ny) => {
    const cx = clamp(nx, -1, 1);
    const cy = clamp(ny, -1, 1);
    return {
        tiltX: Number((-cy * 5.2).toFixed(3)),
        tiltY: Number((cx * 5.2).toFixed(3)),
        bgX: Number((cx * -6.5).toFixed(2)),
        bgY: Number((cy * -5.5).toFixed(2)),
        orbitX: Number((cx * 8.5).toFixed(2)),
        orbitY: Number((cy * 7.5).toFixed(2)),
        fgX: Number((cx * 15).toFixed(2)),
        fgY: Number((cy * 11.5).toFixed(2)),
        countdownX: Number((cx * 4).toFixed(2)),
        countdownY: Number((cy * 3).toFixed(2)),
        sheenAngle: Number((122 + cx * 28 - cy * 16).toFixed(1)),
    };
};
