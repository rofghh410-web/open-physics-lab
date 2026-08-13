// Instrumented Observatory direction: deterministic, inspectable physics helpers for the shared lesson vocabulary.

export type ExperimentId = "orbit" | "projectile" | "collision" | "fields";

export type ExperimentDefinition = {
  id: ExperimentId;
  icon: string;
  title: string;
  titleEn: string;
  chapter: string;
  chapterEn: string;
  summary: string;
  equation: string;
  accent: string;
};

export const EXPERIMENTS: ExperimentDefinition[] = [
  {
    id: "orbit",
    icon: "◉",
    title: "軌道與引力",
    titleEn: "Orbit & Gravity",
    chapter: "第一章／經典力學",
    chapterEn: "Chapter 01 / Classical Mechanics",
    summary: "改變質量與初速度，觀察萬有引力如何雕刻軌跡。",
    equation: "F = G · m₁m₂ / r²",
    accent: "amber",
  },
  {
    id: "projectile",
    icon: "↗",
    title: "拋體運動",
    titleEn: "Projectile Motion",
    chapter: "第二章／運動學",
    chapterEn: "Chapter 02 / Kinematics",
    summary: "拆解水平與垂直分量，找到落點與飛行時間。",
    equation: "y = y₀ + v₀t − ½gt²",
    accent: "teal",
  },
  {
    id: "collision",
    icon: "↔",
    title: "動量與碰撞",
    titleEn: "Momentum & Collision",
    chapter: "第三章／守恆定律",
    chapterEn: "Chapter 03 / Conservation Laws",
    summary: "追蹤碰撞前後的動量交換與恢復係數。",
    equation: "p = mv · Σpᵢ = Σp𝒇",
    accent: "blue",
  },
  {
    id: "fields",
    icon: "✣",
    title: "電場與向量",
    titleEn: "Fields & Vectors",
    chapter: "第四章／電磁學",
    chapterEn: "Chapter 04 / Electromagnetism",
    summary: "以探針穿越場線，建立局部向量與位能的直覺。",
    equation: "E = k · q / r²",
    accent: "violet",
  },
];

export type PhysicsParams = {
  mass: number;
  velocity: number;
  angle: number;
  gravity: number;
  elasticity: number;
};

export const DEFAULT_PARAMS: PhysicsParams = {
  mass: 1.2,
  velocity: 8.4,
  angle: 42,
  gravity: 9.81,
  elasticity: 0.82,
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function getOrbitPosition(time: number, params: PhysicsParams) {
  const radius = 2.7 + params.mass * 0.08;
  const angularVelocity = 0.42 + params.velocity * 0.015;
  const phase = time * angularVelocity;
  return {
    x: Math.cos(phase) * radius,
    y: Math.sin(phase) * radius * 0.7,
    z: Math.sin(phase) * radius * 0.65,
    radius,
    speed: radius * angularVelocity,
  };
}

export function getProjectilePosition(time: number, params: PhysicsParams) {
  const angle = (params.angle * Math.PI) / 180;
  const vx = params.velocity * Math.cos(angle);
  const vy = params.velocity * Math.sin(angle);
  const t = time % Math.max(1.8, (2 * vy) / params.gravity + 0.2);
  return {
    x: -4.5 + vx * t * 0.48,
    y: Math.max(-0.8, -0.8 + vy * t * 0.48 - 0.5 * params.gravity * t * t * 0.12),
    z: 0,
    vx,
    vy: vy - params.gravity * t,
    flightTime: Math.max(1.8, (2 * vy) / params.gravity + 0.2),
  };
}

export function getCollisionPositions(time: number, params: PhysicsParams) {
  const cycle = (time % 3.8) / 3.8;
  const smooth = cycle < 0.5 ? cycle * 2 : 2 - cycle * 2;
  const separation = 4.3 - smooth * 3.6;
  const impulse = 4.2 + params.velocity * 0.15;
  return {
    left: -separation / 2,
    right: separation / 2,
    leftSpeed: cycle < 0.5 ? impulse : impulse * params.elasticity,
    rightSpeed: cycle < 0.5 ? -impulse * 0.4 : impulse * 0.38,
    energy: clamp(100 * (0.72 + params.elasticity * 0.22), 0, 100),
  };
}

export function getFieldProbe(time: number, params: PhysicsParams) {
  const probeX = Math.sin(time * 0.65) * 2.2;
  const probeZ = Math.cos(time * 0.65) * 1.2;
  const distance = Math.sqrt((probeX + 1.1) ** 2 + probeZ ** 2);
  return {
    x: probeX,
    y: 0.2 + Math.sin(time * 0.8) * 0.2,
    z: probeZ,
    field: 1.8 / Math.max(distance * distance, 0.25),
  };
}

export function getReadout(experiment: ExperimentId, time: number, params: PhysicsParams) {
  if (experiment === "projectile") {
    const position = getProjectilePosition(time, params);
    return [
      ["高度", `${Math.max(0, position.y + 0.8).toFixed(2)} m`],
      ["水平速度", `${position.vx.toFixed(2)} m/s`],
      ["垂直速度", `${position.vy.toFixed(2)} m/s`],
    ];
  }
  if (experiment === "collision") {
    const position = getCollisionPositions(time, params);
    return [
      ["左球速度", `${position.leftSpeed.toFixed(2)} m/s`],
      ["右球速度", `${position.rightSpeed.toFixed(2)} m/s`],
      ["能量保留", `${position.energy.toFixed(1)} %`],
    ];
  }
  if (experiment === "fields") {
    const probe = getFieldProbe(time, params);
    return [
      ["探針位置", `${probe.x.toFixed(2)} m`],
      ["局部場強", `${probe.field.toFixed(3)} N/C`],
      ["電位差", `${(probe.field * 1.7).toFixed(2)} V`],
    ];
  }
  const orbit = getOrbitPosition(time, params);
  return [
    ["軌道半徑", `${orbit.radius.toFixed(2)} m`],
    ["切向速度", `${orbit.speed.toFixed(2)} m/s`],
    ["重力加速度", `${(params.gravity / orbit.radius).toFixed(2)} m/s²`],
  ];
}

export const bilingual = {
  nav: {
    experiments: ["實驗目錄", "Experiments"],
    learn: ["學習路徑", "Learning Path"],
    reference: ["公式參考", "Reference"],
    language: ["語言", "Language"],
  },
  actions: {
    run: ["開始模擬", "Run simulation"],
    pause: ["暫停", "Pause"],
    reset: ["重置實驗", "Reset experiment"],
    compare: ["比較狀態", "Compare states"],
  },
} as const;
