# Contributing to Open Physics Lab

## 中文

Open Physics Lab 是公開的雙語物理教學專案。歡迎提交新實驗、數值方法、教學說明、翻譯、可及性改善與效能修正。請先建立 issue 描述問題或提案，再以小而可驗證的 pull request 開始。

新的物理模型需要清楚記錄假設、座標系、單位、參數範圍與數值方法。若模型是教學近似，請直接寫出近似條件；若模型是視覺示意，請不要把它描述為高精度工程結果。任何新增互動都應支援重置、暫停、鍵盤焦點與 reduced-motion 設定。

```bash
pnpm install
pnpm check
pnpm build
```

## English

Open Physics Lab is a public bilingual physics education project. Contributions are welcome across experiments, numerical methods, lesson writing, translation, accessibility, and performance. Please open an issue before a substantial change and keep pull requests small enough to review and verify.

New physics models should document assumptions, coordinate systems, units, input ranges, and numerical methods. If a model is a teaching approximation, state the approximation explicitly. If a model is visual only, do not describe it as an engineering-grade result. New interactions should preserve reset, pause, keyboard focus, and reduced-motion behavior.

Before opening a pull request, run:

```bash
pnpm install
pnpm check
pnpm build
```

## Pull request checklist

| Check | Requirement |
| --- | --- |
| Model notes | Assumptions and units are documented |
| Bilingual copy | Traditional Chinese and English labels remain aligned |
| Interaction | Reset and pause paths are still available |
| Accessibility | Focus, contrast, and reduced motion are considered |
| Validation | `pnpm check` and `pnpm build` both pass |
