export const FEEL_CONFIGS = {
  balanced: { K: 95, lag: 0.04 },
  snappy: { K: 145, lag: 0.025 },
  gentle: { K: 65, lag: 0.055 },
};

export const CLASSIC_PHONE = {
  ax: 0.3,
  ay: 22,
  sx: 0.32,
  sy: 22,
  sr: 0.76,
  ex: 0.55,
  d: 4,
};

export const CLASSIC_DESKTOP = {
  ax: 0.4,
  ay: 36,
  sx: 0.125,
  sy: 58,
  sr: 0.76,
  ex: 0.38,
  d: 5,
};

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function mod(n, m) {
  return ((n % m) + m) % m;
}

export function wrapN(v, N) {
  return mod(v, N);
}

/**
 * Wraps angle into (-Math.PI, Math.PI].
 */
export function wrapSignedPi(angle) {
  const tau = Math.PI * 2;
  let a = mod(angle + Math.PI, tau) - Math.PI;
  if (a <= -Math.PI) a += tau;
  return a;
}

/**
 * Shortest signed delta around a loop of size n.
 */
export function shortestDelta(currentIndex, targetIndex, n) {
  let d = mod(targetIndex - currentIndex, n);
  if (d > n / 2) d -= n;
  return d;
}

export function computeBodyCount(n) {
  return n * Math.ceil(8 / n);
}

export function computeModelHeight(mode, H, isMobile) {
  if (mode === 'ring') {
    return Math.max(200, Math.round((H - 34 - 18) / 1.08));
  }
  const ay = isMobile ? 24 : 36;
  return Math.max(200, Math.round(H - ay - 18));
}

export function computeHeroAnchor(mode, W, isMobile) {
  if (mode === 'ring') {
    return { hx: 0.5 * W, hy: 34, fs: 1.08 };
  }
  if (isMobile) {
    return { hx: 0.3 * W, hy: 22, fs: 1 };
  }
  return { hx: 0.4 * W, hy: 36, fs: 1 };
}

export function computeUnit(mode, W, isMobile) {
  if (mode === 'ring') {
    return Math.max(isMobile ? 90 : 120, 0.3 * W);
  }
  const cfg = isMobile ? CLASSIC_PHONE : CLASSIC_DESKTOP;
  return Math.max(isMobile ? 90 : 120, W * cfg.sx * 1.6);
}

export function isOffscreen(x, w, scale, W) {
  const half = (w * scale) / 2;
  return x + half < -4 || x - half > W + 4;
}

/**
 * Computes ring-mode pose for body index `a` at continuous position `cur`.
 */
export function computeRingPose(a, cur, N, W, H, isMobile, fs, isStill, depthBlur = true) {
  const cx = 0.5 * W;
  const R = (isMobile ? 0.72 : 0.62) * W;
  const P = (isMobile ? 1.9 : 1.65) * W;
  const floor = H - 34;
  const horizon = 0.36 * H;
  const step = (Math.PI * 2) / N;

  const phi = wrapSignedPi((a - cur) * step);
  const cosPhi = Math.cos(phi);
  const sinPhi = Math.sin(phi);
  const zDepth = R * (1 - cosPhi);
  const persp = P / (P + zDepth);
  const sl = Math.abs(phi) / step;
  const scale = persp * (1 + (fs - 1) * clamp(1 - sl, 0, 1));
  const x = cx + R * sinPhi * persp;
  const feet = horizon + (floor - horizon) * persp;
  const bottom = H - feet;
  const blur = depthBlur ? (sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5)) : 0;
  let opacity = clamp((cosPhi + 0.55) / 0.3, 0, 1);
  if (isStill && sl < 0.02) {
    opacity = 0;
  }
  const z = Math.round(scale * 1000);

  return { x, bottom, scale, opacity, blur, z, sl, phi };
}

/**
 * Computes signed ring rank in (-N/2, N/2] for accessibility and click routing.
 */
export function computeRingRank(a, target, N) {
  const step = (Math.PI * 2) / N;
  const phi = wrapSignedPi((a - Math.round(target)) * step);
  return Math.round(phi / step);
}

/**
 * Advances the critically-damped ring spring with 3 sub-steps.
 */
export function stepRingSpring(cur, vel, target, dt, K, C) {
  const h = dt / 3;
  let c = cur;
  let v = vel;
  for (let i = 0; i < 3; i++) {
    const acc = -K * (c - target) - C * v;
    v += acc * h;
    c += v * h;
  }
  const settled = Math.abs(c - target) <= 0.0005 && Math.abs(v) <= 0.0005;
  if (settled) {
    return { cur: target, vel: 0, settled: true };
  }
  return { cur: c, vel: v, settled: false };
}

/**
 * Advances a single body in classic mode (follow target `g` + spring `x`, `v`, wrap trips).
 */
export function stepClassicBody(body, goal, dt, dragging, K, C, lag, N) {
  let { x, v, g, from, tripping, lastGoal } = body;

  if (lastGoal !== null && Math.abs(goal - lastGoal) > N / 2) {
    tripping = true;
    from = x;
  }
  lastGoal = goal;

  const tau = dragging ? 0.016 : tripping ? 0.1 : 0.03 + lag * Math.min(goal, 4);
  g += (goal - g) * (1 - Math.exp(-dt / tau));

  const h = dt / 3;
  for (let i = 0; i < 3; i++) {
    const acc = -K * (x - g) - C * v;
    v += acc * h;
    x += v * h;
  }

  if (tripping && Math.abs(x - goal) < 0.02) {
    tripping = false;
  }

  const settled =
    !tripping &&
    Math.abs(x - goal) <= 0.0006 &&
    Math.abs(g - goal) <= 0.0006 &&
    Math.abs(v) <= 0.0006;

  if (settled) {
    x = goal;
    g = goal;
    v = 0;
  }

  return { x, v, g, from, tripping, lastGoal, settled };
}

/**
 * Computes classic-mode pose for a body.
 */
export function computeClassicPose(x, from, goal, tripping, W, isMobile, isStill, depthBlur = true) {
  const cfg = isMobile ? CLASSIC_PHONE : CLASSIC_DESKTOP;
  let k = x;
  let e = -1;

  if (tripping && goal !== from) {
    const u = clamp(Math.abs(x - from) / Math.abs(goal - from), 0, 1);
    if (goal > from) {
      // Trip forward: exit past camera, then re-enter from back
      if (u < 0.5) {
        e = 2 * u * 1.4;
      } else {
        k = goal + 2 * (1 - u);
      }
    } else {
      // Trip backward: slide back, then enter from camera side
      if (u < 0.5) {
        k = from + 2 * u;
      } else {
        e = 2 * (1 - u) * 1.4;
      }
    }
  } else if (k < 0) {
    e = Math.min(-k, 1.4);
  }

  if (e >= 0) {
    const px = W * (cfg.ax - cfg.ex * e);
    const bottom = cfg.ay - 22 * e;
    const scale = 1 + 0.14 * e;
    const opacity = Math.max(0, 1 - 1.05 * e);
    const blur = depthBlur ? 4 * Math.min(e, 1) : 0;
    const z = 1100;
    return { x: px, bottom, scale, opacity, blur, z, k, e };
  }

  const px = W * (cfg.ax + cfg.sx * k);
  const bottom = cfg.ay + cfg.sy * k;
  const scale = Math.pow(cfg.sr, k);
  let opacity =
    k <= cfg.d - 1
      ? 1 - 0.13 * k
      : Math.max(0, (1 - 0.13 * (cfg.d - 1)) * (cfg.d - k));
  const blur = depthBlur ? Math.min(0.9 * k, 3.2) : 0;
  const z = 1000 - Math.round(10 * k);

  if (isStill && Math.abs(k) < 0.02) {
    opacity = 0;
  }

  return { x: px, bottom, scale, opacity: clamp(opacity, 0, 1), blur, z, k, e };
}

/**
 * Finds the matching variant for the selected option values array.
 */
export function findMatchingVariant(variants, values) {
  return (
    variants.find(
      (v) =>
        v.o.length === values.length &&
        v.o.every((opt, idx) => opt === values[idx])
    ) || null
  );
}

/**
 * Determines whether a specific option value at optionIndex is available
 * given the other currently selected option values.
 */
export function isOptionValueAvailable(variants, currentValues, optionIndex, candidateValue) {
  return variants.some((v) => {
    if (!v.a) return false;
    if (v.o[optionIndex] !== candidateValue) return false;
    for (let i = 0; i < currentValues.length; i++) {
      if (i === optionIndex) continue;
      if (currentValues[i] != null && v.o[i] !== currentValues[i]) return false;
    }
    return true;
  });
}

/**
 * Scans RGBA pixel buffer from bottom row upward to find the last row
 * with any pixel having alpha > 40, returning clamped foot offset fraction [0, 0.4].
 */
export function detectFeetOffsetFromPixels(data, width, height) {
  if (!data || width <= 0 || height <= 0) return 0;
  let lastRow = -1;
  for (let y = height - 1; y >= 0; y--) {
    const rowStart = y * width * 4;
    for (let x = 0; x < width; x++) {
      if (data[rowStart + x * 4 + 3] > 40) {
        lastRow = y;
        break;
      }
    }
    if (lastRow !== -1) break;
  }
  if (lastRow === -1) return 0;
  return clamp((height - 1 - lastRow) / height, 0, 0.4);
}
