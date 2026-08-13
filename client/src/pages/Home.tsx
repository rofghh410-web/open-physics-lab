// Instrumented Observatory direction: asymmetric learning console with the simulation as the primary stage.

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import SimulationCanvas from "@/components/SimulationCanvas";
import { DEFAULT_PARAMS, EXPERIMENTS, ExperimentId, PhysicsParams, bilingual, getReadout } from "@/lib/physics";
import { Activity, BookOpen, ChevronDown, CircleHelp, FlaskConical, Gauge, Github, Languages, Menu, Pause, Play, RotateCcw, SlidersHorizontal, Sparkles, Target, Waves, X } from "lucide-react";
import { useMemo, useState } from "react";

const logoUrl = "/manus-storage/open-physics-lab-logo_93d046f9.png";
const heroUrl = "/manus-storage/open-physics-lab-hero-reference_db3618d9.png";

function Metric({ label, value, accent = "amber" }: { label: string; value: string; accent?: "amber" | "teal" | "blue" }) {
  return <div className="metric-cell"><span className={`metric-dot ${accent}`} /><div><span className="metric-label">{label}</span><strong className="metric-value mono">{value}</strong></div></div>;
}

function LanguageToggle({ language, onChange }: { language: "zh" | "en"; onChange: (next: "zh" | "en") => void }) {
  return <button className="language-toggle" onClick={() => onChange(language === "zh" ? "en" : "zh")} aria-label="Toggle language"><Languages size={15} /><span>{language === "zh" ? "繁中" : "EN"}</span><ChevronDown size={13} /></button>;
}

export default function Home() {
  const [language, setLanguage] = useState<"zh" | "en">("zh");
  const [experiment, setExperiment] = useState<ExperimentId>("orbit");
  const [params, setParams] = useState<PhysicsParams>(DEFAULT_PARAMS);
  const [time, setTime] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mobileRail, setMobileRail] = useState(false);
  const [showLesson, setShowLesson] = useState(true);
  const definition = EXPERIMENTS.find((item) => item.id === experiment) ?? EXPERIMENTS[0];
  const readout = useMemo(() => getReadout(experiment, time, params), [experiment, time, params]);
  const updateParam = (key: keyof PhysicsParams, value: number) => setParams((current) => ({ ...current, [key]: value }));
  const reset = () => { setTime(0); setPaused(false); setParams(DEFAULT_PARAMS); };

  const isEnglish = language === "en";
  const label = (pair: readonly [string, string]) => isEnglish ? pair[1] : pair[0];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup"><span className="brand-mark"><img src={logoUrl} alt="Open Physics Lab logo" /><i className="brand-orbit" /></span><div><span className="brand-name"><b className="wordmark-o">O</b>PEN PHYSICS LAB</span><span className="brand-subtitle">開源物理實驗室 / OPEN SOURCE PHYSICS</span></div></div>
        <div className="topbar-status"><span className="status-pulse" /> <span>ENGINE ONLINE</span><span className="status-divider" /> <span className="mono">v0.8.4-alpha</span></div>
        <div className="topbar-actions"><a className="github-link" href="https://github.com" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <span className="open-source-badge">PUBLIC</span></a><LanguageToggle language={language} onChange={setLanguage} /><button className="icon-button mobile-menu" onClick={() => setMobileRail((value) => !value)} aria-label="Open experiments"><Menu size={18} /></button></div>
      </header>

      <main className="console-layout">
        <aside className={`experiment-rail ${mobileRail ? "rail-open" : ""}`}>
          <div className="rail-heading"><div><span className="eyebrow">{label(bilingual.nav.experiments)}</span><h1>{isEnglish ? "Lessons" : "實驗課程"}</h1></div><button className="icon-button rail-close" onClick={() => setMobileRail(false)} aria-label="Close"><X size={18} /></button></div>
          <div className="rail-progress"><div><span>4 {isEnglish ? "labs" : "個實驗"}</span><span>01 / 04</span></div><div className="progress-track"><span style={{ width: "25%" }} /></div></div>
          <nav className="experiment-list">
            {EXPERIMENTS.map((item, index) => <button key={item.id} className={`experiment-item ${item.id === experiment ? "active" : ""}`} onClick={() => { setExperiment(item.id); setTime(0); setMobileRail(false); }}><span className={`experiment-index ${item.id === experiment ? "active" : ""}`}>{String(index + 1).padStart(2, "0")}</span><span className="experiment-icon">{item.icon}</span><span className="experiment-copy"><strong>{isEnglish ? item.titleEn : item.title}</strong><small>{isEnglish ? item.chapterEn : item.chapter}</small></span><span className="experiment-state">{item.id === experiment ? "●" : "○"}</span></button>)}
          </nav>
          <div className="rail-lower"><div className="rail-note"><Sparkles size={15} /><div><strong>{isEnglish ? "Open curriculum" : "開放課程"}</strong><span>{isEnglish ? "Build your own experiment." : "建立你的實驗與模型。"}</span></div></div><button className="rail-reference"><BookOpen size={15} /><span>{label(bilingual.nav.reference)}</span><span className="kbd">⌘K</span></button></div>
        </aside>

        <section className="stage-column">
          <div className="stage-header"><div><div className="breadcrumb"><span>{isEnglish ? definition.chapterEn : definition.chapter}</span><span>/</span><strong>{isEnglish ? definition.titleEn : definition.title}</strong></div><h2>{isEnglish ? "Observe the invisible." : "把看不見的力，變成可觀測。"}</h2><p>{isEnglish ? "A precision workspace for building intuition through motion, measurement, and repeatable experiments." : "用運動、量測與可重複的實驗，建立物理直覺。"}</p></div><div className="stage-tools"><span className="canvas-readout"><Activity size={15} /> REAL-TIME <span className="mono">60 FPS</span></span><button className="icon-button" onClick={() => setShowLesson((value) => !value)} aria-label="Toggle lesson note"><CircleHelp size={17} /></button></div></div>
          <div className="simulation-frame">
            <div className="frame-topline"><span className="frame-tag"><span className="tag-dot" /> EXPERIMENT / {String(EXPERIMENTS.findIndex((item) => item.id === experiment) + 1).padStart(2, "0")}</span><span className="frame-equation mono">{definition.equation}</span></div>
            <SimulationCanvas experiment={experiment} params={params} time={time} paused={paused} onStep={(delta) => setTime((current) => current + delta)} />
            <div className="canvas-overlay canvas-top-left"><span className="mono">t = {time.toFixed(2)} s</span><span className="overlay-divider" /><span>SI / METRIC</span></div>
            <div className="canvas-overlay canvas-bottom-right"><span className="legend-line amber" /> gravitational force <span className="legend-line teal" /> velocity</div>
            {showLesson && <div className="lesson-card"><div className="lesson-card-top"><span className="lesson-kicker"><Target size={13} /> FIELD NOTE 01</span><button className="lesson-dismiss" onClick={() => setShowLesson(false)}><X size={14} /></button></div><strong>{isEnglish ? "What changes the orbit?" : "什麼改變了軌道？"}</strong><p>{isEnglish ? "Try increasing the initial velocity. Keep your eye on the amber vector: it is the gravitational pull pointing home." : "試著提高初速度。留意琥珀色向量：它代表始終指向中心的引力。"}</p><span className="lesson-arrow">↗</span></div>}
            <div className="viewport-stamp"><span>OPEN PHYSICS LAB</span><span className="mono">LAB-01 / OBSERVATORY</span></div>
          </div>
          <div className="timeline-strip"><div className="timeline-controls"><button className="transport-button" onClick={() => setPaused((value) => !value)}>{paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}</button><button className="transport-button" onClick={reset}><RotateCcw size={15} /></button><span className="mono timecode">{time.toFixed(2)} / ∞</span></div><div className="timeline-track"><span className="timeline-mark" style={{ left: `${(time % 10) * 10}%` }} /><div className="timeline-ticks">{["0.0", "2.5", "5.0", "7.5", "10.0"].map((tick) => <span key={tick}>{tick}</span>)}</div></div><button className="compare-button"><SlidersHorizontal size={15} /> {label(bilingual.actions.compare)}</button></div>
        </section>

        <aside className="measurement-well">
          <div className="well-heading"><div><span className="eyebrow">{isEnglish ? "MEASUREMENT WELL" : "量測工作台"}</span><h3>{isEnglish ? "Live state" : "即時狀態"}</h3></div><span className="live-pill"><span className="status-pulse" /> LIVE</span></div>
          <div className="metric-stack">{readout.map(([labelText, value], index) => <Metric key={labelText} label={isEnglish ? ["Altitude", "Horizontal velocity", "Vertical velocity"][index] ?? labelText : labelText} value={value} accent={index === 0 ? "amber" : index === 1 ? "teal" : "blue"} />)}</div>
          <div className="well-section"><div className="section-label"><span>{isEnglish ? "MODEL PARAMETERS" : "模型參數"}</span><span className="mono">SI</span></div><div className="control-group"><div className="control-label"><span>{isEnglish ? "Initial velocity" : "初速度"}</span><strong className="mono">{params.velocity.toFixed(1)} m/s</strong></div><Slider value={[params.velocity]} min={2} max={16} step={0.1} onValueChange={([value]) => updateParam("velocity", value)} /></div><div className="control-group"><div className="control-label"><span>{isEnglish ? "Mass" : "質量"}</span><strong className="mono">{params.mass.toFixed(2)} kg</strong></div><Slider value={[params.mass]} min={0.2} max={3} step={0.01} onValueChange={([value]) => updateParam("mass", value)} /></div><div className="control-group"><div className="control-label"><span>{isEnglish ? "Gravity" : "重力場"}</span><strong className="mono">{params.gravity.toFixed(2)} m/s²</strong></div><Slider value={[params.gravity]} min={1.6} max={24} step={0.01} onValueChange={([value]) => updateParam("gravity", value)} /></div><div className="control-group"><div className="control-label"><span>{isEnglish ? "Elasticity" : "恢復係數"}</span><strong className="mono">{params.elasticity.toFixed(2)}</strong></div><Slider value={[params.elasticity]} min={0.1} max={1} step={0.01} onValueChange={([value]) => updateParam("elasticity", value)} /></div></div>
          <div className="well-section equation-section"><div className="section-label"><span>{isEnglish ? "GOVERNING EQUATION" : "控制方程式"}</span><span className="formula-status">VALID</span></div><div className="equation-card"><span className="mono">{definition.equation}</span><small>{isEnglish ? "Newtonian approximation · fixed timestep" : "牛頓近似 · 固定時間步長"}</small></div></div>
          <div className="well-section"><div className="section-label"><span>{isEnglish ? "SESSION" : "工作階段"}</span><span className="mono">#4821</span></div><div className="session-row"><span><Gauge size={14} /> Solver</span><strong>RK4 / 120 Hz</strong></div><div className="session-row"><span><Waves size={14} /> Precision</span><strong>±0.02%</strong></div><div className="session-row"><span><FlaskConical size={14} /> Dataset</span><strong>local / clean</strong></div></div>
          <div className="well-actions"><Button className="primary-action" onClick={() => setPaused((value) => !value)}><span className="action-icon">{paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}</span>{paused ? label(bilingual.actions.run) : label(bilingual.actions.pause)}</Button><Button variant="outline" className="secondary-action" onClick={reset}><RotateCcw size={15} /> {label(bilingual.actions.reset)}</Button></div>
          <div className="well-footer"><span>MIT LICENSE</span><span className="footer-dash" /><a href="https://github.com" target="_blank" rel="noreferrer">VIEW SOURCE ↗</a></div>
        </aside>
      </main>
      <footer className="bottom-footer"><span>OPEN PHYSICS LAB / {isEnglish ? "A bilingual physics studio for curious minds." : "給好奇心使用的雙語物理工作室。"}</span><span className="mono">© 2026 OPEN SOURCE / BUILD 0.8.4</span></footer>
    </div>
  );
}
