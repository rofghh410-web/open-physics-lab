# Open Physics Lab

> **把看不見的力，變成可觀測。**
>
> **Make invisible forces observable.**

Open Physics Lab 是一個以 React、Three.js 與 React Three Fiber 建構的**雙語 3D 物理教學實驗室**。它把軌道、拋體、碰撞與電場等抽象概念放入一個可操作的科學儀器工作台，讓學習者透過改變參數、觀察向量、追蹤量測值與重複實驗，建立比靜態公式更穩固的物理直覺。

Open Physics Lab is a **bilingual 3D physics teaching laboratory** built with React, Three.js, and React Three Fiber. It turns abstract concepts such as orbits, projectiles, collisions, and electric fields into an inspectable scientific instrument: change a parameter, observe the vectors, read the measurements, and repeat the experiment.

## Current release

The current public alpha is a polished browser experience with four connected lessons. The visual solver layer is intentionally deterministic and readable so it can serve as a teaching reference while the numerical core evolves toward higher-fidelity integrators, constraints, collision manifolds, and validated datasets.

| 實驗 | Lesson | 可觀測量 | Governing idea |
| --- | --- | --- | --- |
| 軌道與引力 | Orbit & Gravity | 軌道半徑、切向速度、重力加速度 | `F = G · m₁m₂ / r²` |
| 拋體運動 | Projectile Motion | 高度、水平速度、垂直速度 | `y = y₀ + v₀t − ½gt²` |
| 動量與碰撞 | Momentum & Collision | 左右球速度、能量保留 | `p = mv` |
| 電場與向量 | Fields & Vectors | 探針位置、局部場強、電位差 | `E = k · q / r²` |

## Why this project exists

物理學的困難往往不是記住公式，而是理解公式如何改變一個正在運動的世界。Open Physics Lab 將「模型、變數、圖形、量測、文字說明」放在同一個視野內，讓每次拖動滑桿都能對應到可追蹤的因果變化。介面同時提供繁體中文與英文，方便個人學習、雙語課堂與開源教材協作。

The project is designed for learners, educators, and contributors who want the equations to move. It keeps the model, variables, visualization, measurement, and explanation in one view, so every slider change has a visible consequence.

## Architecture

The implementation is split into three deliberately small layers. `client/src/lib/physics.ts` owns the shared experiment vocabulary, parameter schema, deterministic model functions, and bilingual labels. `client/src/components/SimulationCanvas.tsx` owns the 3D scene graph, cameras, lighting, vectors, trails, and experiment-specific visual objects. `client/src/pages/Home.tsx` composes the instrument console, navigation, lesson note, measurement well, and controls. This boundary keeps the teaching UI readable while allowing the solver layer to be replaced or extended without redesigning the entire interface.

| Layer | Location | Responsibility |
| --- | --- | --- |
| Teaching model | `client/src/lib/physics.ts` | Parameters, equations, readouts, lesson metadata |
| 3D scene | `client/src/components/SimulationCanvas.tsx` | Canvas, camera, lighting, vectors, trails, objects |
| Learning console | `client/src/pages/Home.tsx` | Bilingual UI, navigation, controls, timeline, lesson prompt |
| Visual system | `client/src/index.css` | Instrumented Observatory design tokens and responsive layout |

## Run locally

```bash
pnpm install
pnpm dev
```

The development server opens a Vite preview. For a production build:

```bash
pnpm check
pnpm build
```

The project uses a static frontend scaffold and does not require a database or secret API key for the current release. The generated 3D visual assets are referenced through the project asset lifecycle so the repository itself remains light.

## Controls

選擇左側實驗後，可以在中央畫布中拖曳視角；右側量測工作台的滑桿會即時改變模型參數。時間軸提供暫停、重置與狀態觀察。語言按鈕可在繁體中文與英文之間切換。

Choose a lesson from the left rail, orbit the camera in the central viewport, and change parameters from the measurement well. The timeline provides pause and reset controls, while the language control switches between Traditional Chinese and English.

## Roadmap

The next engineering steps are intentionally explicit. First, the current deterministic teaching functions can be moved behind a solver interface with fixed and adaptive timestep options. Next, the project can add validated numerical test fixtures, constraint resolution, continuous collision detection, and exportable experiment traces. Finally, educators can contribute lesson manifests, assessment prompts, and localized explanations without editing the scene engine.

| 方向 | 目標 |
| --- | --- |
| Solver core | Integrator abstraction, stable timestep policy, energy/momentum diagnostics |
| Contact mechanics | Continuous collision detection, contact constraints, friction models |
| Curriculum | Lesson manifests, guided questions, checkpoints, teacher mode |
| Reproducibility | Seeded experiments, trace export, deterministic regression fixtures |
| Accessibility | Keyboard-first controls, reduced motion, improved screen-reader descriptions |

## Contributing

請先閱讀 [`CONTRIBUTING.md`](./CONTRIBUTING.md)。歡迎提交教學情境、物理模型、雙語翻譯、可及性修正與效能改善。每個新的物理模型都應說明假設、單位、輸入範圍、數值方法與可驗證的預期結果。

Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) before opening a pull request. Contributions are welcome across lesson design, physics models, bilingual translation, accessibility, and performance. Every new model should document its assumptions, units, input range, numerical method, and a testable expected result.

## License

Released under the [MIT License](./LICENSE). The repository is public by design so the teaching material, interface vocabulary, and solver architecture can be inspected, reused, and improved by the community.

## References

The project uses open web standards and the following official software documentation:

1. [React documentation](https://react.dev/)
2. [Three.js documentation](https://threejs.org/docs/)
3. [React Three Fiber documentation](https://r3f.docs.pmnd.rs/)
