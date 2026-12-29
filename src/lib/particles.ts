/** Particle / N-body helpers for the instruments particle lab. */

export type ParticleMode = "central" | "pairwise";

export type Particle = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  mass: number;
};

export type ParticleConfig = {
  count: number;
  mode: ParticleMode;
  gravity: number;
  soft: number;
  damping: number;
  dt: number;
  pairwiseCap: number;
};

export const PARTICLE_PRESETS: {
  id: string;
  label: string;
  blurb: string;
  config: ParticleConfig;
}[] = [
  {
    id: "orbit-swarm",
    label: "Orbit swarm",
    blurb: "Central gravity — disk of orbiting points.",
    config: {
      count: 180,
      mode: "central",
      gravity: 80,
      soft: 0.4,
      damping: 0,
      dt: 0.016,
      pairwiseCap: 0,
    },
  },
  {
    id: "cluster",
    label: "Cluster",
    blurb: "Pairwise gravity — clumping with softening.",
    config: {
      count: 80,
      mode: "pairwise",
      gravity: 12,
      soft: 5,
      damping: 0.0005,
      dt: 0.016,
      pairwiseCap: 80,
    },
  },
  {
    id: "drift",
    label: "Drift field",
    blurb: "Weak central field + damping — calm instrument view.",
    config: {
      count: 220,
      mode: "central",
      gravity: 25,
      soft: 0.8,
      damping: 0.0002,
      dt: 0.016,
      pairwiseCap: 0,
    },
  },
];

export function spawnParticles(config: ParticleConfig): Particle[] {
  const n = Math.max(1, Math.min(400, config.count));
  const particles: Particle[] = [];
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 + Math.random() * 0.2;
    const radius = 4 + Math.random() * 10;
    // Near-circular orbital speed for a = g / r² — scaled to 0.6 so clusters
    // stay bound under pairwise gravity and orbits precess inward gently
    // instead of flying off on escape trajectories.
    const speed = Math.sqrt(config.gravity / Math.max(radius, 0.5)) * 0.6 * (0.92 + Math.random() * 0.13);
    particles.push({
      x: Math.cos(angle) * radius,
      y: (Math.random() - 0.5) * 2,
      z: Math.sin(angle) * radius,
      vx: -Math.sin(angle) * speed,
      vy: (Math.random() - 0.5) * 0.1,
      vz: Math.cos(angle) * speed,
      mass: 1 + Math.random(),
    });
  }
  return particles;
}

export function stepParticles(particles: Particle[], config: ParticleConfig) {
  const { gravity, soft, damping, dt, mode, pairwiseCap } = config;
  const n = particles.length;

  if (mode === "central") {
    for (let i = 0; i < n; i++) {
      const p = particles[i]!;
      const r2 = p.x * p.x + p.y * p.y + p.z * p.z + soft * soft;
      const r = Math.sqrt(r2);
      const k = -gravity / (r2 * r);
      p.vx += k * p.x * dt;
      p.vy += k * p.y * dt;
      p.vz += k * p.z * dt;
      const damp = 1 - damping;
      p.vx *= damp;
      p.vy *= damp;
      p.vz *= damp;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
    }
    confine(particles);
    return;
  }

  const cap = Math.min(n, pairwiseCap || n, 120);
  for (let i = 0; i < n; i++) {
    const p = particles[i]!;
    let ax = 0;
    let ay = 0;
    let az = 0;
    for (let j = 0; j < cap; j++) {
      if (i === j) continue;
      const q = particles[j]!;
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const dz = q.z - p.z;
      const r2 = dx * dx + dy * dy + dz * dz + soft * soft;
      const r = Math.sqrt(r2);
      const k = (gravity * q.mass) / (r2 * r);
      ax += k * dx;
      ay += k * dy;
      az += k * dz;
    }
    const damp = 1 - damping;
    p.vx = (p.vx + ax * dt) * damp;
    p.vy = (p.vy + ay * dt) * damp;
    p.vz = (p.vz + az * dt) * damp;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.z += p.vz * dt;
  }
  confine(particles);
}

/**
 * Containment field at the view edge: keeps the lab readable indefinitely —
 * close-encounter ejections and runaway resonances bounce back off an
 * inelastic cylindrical wall instead of drifting out of frame forever.
 */
const BOUND_R = 14;

function confine(particles: Particle[]) {
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]!;
    const r2 = p.x * p.x + p.z * p.z;
    if (r2 <= BOUND_R * BOUND_R) continue;
    const r = Math.sqrt(r2);
    const nx = p.x / r;
    const nz = p.z / r;
    p.x = nx * BOUND_R;
    p.z = nz * BOUND_R;
    const vr = p.vx * nx + p.vz * nz;
    if (vr > 0) {
      p.vx -= 1.5 * vr * nx;
      p.vz -= 1.5 * vr * nz;
    }
  }
}

export function totalKinetic(particles: Particle[]) {
  let e = 0;
  for (const p of particles) {
    e += 0.5 * p.mass * (p.vx * p.vx + p.vy * p.vy + p.vz * p.vz);
  }
  return e;
}

export async function detectWebGpu(): Promise<boolean> {
  if (typeof navigator === "undefined" || !("gpu" in navigator)) return false;
  try {
    const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }).gpu;
    if (!gpu) return false;
    const adapter = await gpu.requestAdapter();
    return Boolean(adapter);
  } catch {
    return false;
  }
}
