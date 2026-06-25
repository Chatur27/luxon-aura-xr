"use client";

import dynamic from "next/dynamic";
import {
  ArrowRight,
  BatteryCharging,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  Download,
  Eye,
  Focus,
  Gauge,
  Headphones,
  Layers3,
  Moon,
  PackageCheck,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { Component, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { AuraPalette, AuraScene } from "./xr-scene";

const XRScene = dynamic(() => import("./xr-scene"), {
  ssr: false,
  loading: () => null,
});

type XRStatus = "checking" | "loading" | "ready" | "restoring" | "unsupported" | "error";
type TransitionPhase = "idle" | "exiting" | "entering";

class SceneErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type Finish = AuraPalette & { name: string; price: number };
type Storage = { label: string; price: number };
type Accessory = { id: string; label: string; detail: string; price: number };

const finishes: Finish[] = [
  { name: "Midnight", accent: "#2d21ff", glow: "#846fff", metal: "#50536a", price: 1490 },
  { name: "Solar", accent: "#ff5b24", glow: "#ff9a57", metal: "#80614e", price: 1540 },
  { name: "Pulse", accent: "#ff147f", glow: "#ff62b5", metal: "#6d5369", price: 1590 },
];

const storages: Storage[] = [
  { label: "256 GB", price: 0 },
  { label: "512 GB", price: 180 },
  { label: "1 TB", price: 360 },
];

const accessories: Accessory[] = [
  { id: "halo", label: "Halo Strap", detail: "Counterbalanced all-day fit", price: 120 },
  { id: "case", label: "Travel Shell", detail: "Impact-resistant carry case", price: 85 },
  { id: "audio", label: "Spatial Pods", detail: "Low-latency personal audio", price: 190 },
];

const sceneCopy: Record<AuraScene, { index: string; eyebrow: string; title: string; accent: string; body: string }> = {
  overview: {
    index: "01",
    eyebrow: "Adaptive spatial interface",
    title: "A new layer",
    accent: "of presence.",
    body: "AURA XR is a fictional spatial-computing visor designed as a premium product-launch experience—where industrial design, motion and configuration become one interface.",
  },
  anatomy: {
    index: "02",
    eyebrow: "Exploded engineering view",
    title: "Precision",
    accent: "made visible.",
    body: "Move beyond the surface. Explore the optical core, adaptive audio, modular battery and balanced titanium shell as the system separates into its essential layers.",
  },
  configure: {
    index: "03",
    eyebrow: "Live product configurator",
    title: "Make it",
    accent: "distinctly yours.",
    body: "Select finish, optical mode, storage, fit and accessories. The product, interface and price update together—without leaving the scene.",
  },
  reserve: {
    index: "04",
    eyebrow: "Configuration review",
    title: "Your AURA",
    accent: "is ready.",
    body: "Review the complete build, save the specification and reserve a private demonstration. No checkout is performed—this is a portfolio concept experience.",
  },
};

const sceneOrder: AuraScene[] = ["overview", "anatomy", "configure", "reserve"];

const subscribeToHydration = () => () => undefined;
const getClientHydrationSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

export function AuraExperience() {
  const [scene, setScene] = useState<AuraScene>("overview");
  const [finishIndex, setFinishIndex] = useState(0);
  const [opticalMode, setOpticalMode] = useState("Flow");
  const [storageIndex, setStorageIndex] = useState(0);
  const [fit, setFit] = useState("Standard");
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [toast, setToast] = useState("");
  const [reserveOpen, setReserveOpen] = useState(false);
  const [xrStatus, setXrStatus] = useState<XRStatus>("checking");
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);
  const [sceneInstance, setSceneInstance] = useState(0);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>("idle");
  const hasMounted = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot,
  );
  const transitionTimers = useRef<number[]>([]);

  const finish = finishes[finishIndex];
  const storage = storages[storageIndex];
  const copy = sceneCopy[scene];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const canvas = document.createElement("canvas");
      const available = Boolean(
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"),
      );
      setWebglAvailable(available);
      setXrStatus(available ? "loading" : "unsupported");
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    return () => {
      transitionTimers.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const price = useMemo(() => {
    const extras = selectedAccessories.reduce((sum, id) => sum + (accessories.find((item) => item.id === id)?.price ?? 0), 0);
    return finish.price + storage.price + extras;
  }, [finish.price, selectedAccessories, storage.price]);

  const palette = useMemo<AuraPalette>(
    () => ({ accent: finish.accent, glow: finish.glow, metal: finish.metal }),
    [finish],
  );

  const summary = useMemo(
    () => [
      `Finish: ${finish.name}`,
      `Optics: ${opticalMode}`,
      `Storage: ${storage.label}`,
      `Fit: ${fit}`,
      `Accessories: ${selectedAccessories.length ? selectedAccessories.map((id) => accessories.find((item) => item.id === id)?.label).join(", ") : "None"}`,
      `Estimated price: US $${price.toLocaleString()}`,
    ].join("\n"),
    [finish.name, fit, opticalMode, price, selectedAccessories, storage.label],
  );

  const navigateToScene = useCallback((nextScene: AuraScene) => {
    if (nextScene === scene || transitionPhase !== "idle") return;

    transitionTimers.current.forEach((timer) => window.clearTimeout(timer));
    transitionTimers.current = [];

    if (reducedMotion) {
      setScene(nextScene);
      return;
    }

    setTransitionPhase("exiting");
    const swapTimer = window.setTimeout(() => {
      setScene(nextScene);
      setTransitionPhase("entering");

      const settleTimer = window.setTimeout(() => {
        setTransitionPhase("idle");
      }, 430);
      transitionTimers.current.push(settleTimer);
    }, 150);

    transitionTimers.current.push(swapTimer);
  }, [reducedMotion, scene, transitionPhase]);

  const moveScene = (direction: 1 | -1) => {
    const index = sceneOrder.indexOf(scene);
    const next = Math.min(sceneOrder.length - 1, Math.max(0, index + direction));
    navigateToScene(sceneOrder[next]);
  };

  const markSceneReady = useCallback(() => {
    setXrStatus("ready");
  }, []);

  const markSceneRestoring = useCallback(() => {
    setXrStatus("restoring");
  }, []);

  const markSceneError = useCallback(() => {
    setXrStatus("error");
  }, []);

  const retryScene = useCallback(() => {
    setXrStatus("loading");
    setSceneInstance((value) => value + 1);
  }, []);

  const toggleAccessory = (id: string) => {
    setSelectedAccessories((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const copyConfiguration = async () => {
    try {
      await navigator.clipboard.writeText(`LUXON AURA XR\n${summary}`);
      setToast("Configuration copied");
    } catch {
      setToast("Copy unavailable in this browser");
    }
  };

  const downloadSpecification = () => {
    const blob = new Blob([
      "LUXON AURA XR — CONCEPT SPECIFICATION\n\n",
      `${summary}\n\n`,
      "Portfolio concept only. No purchase or reservation is processed.\n",
    ], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "aura-xr-configuration.txt";
    anchor.click();
    URL.revokeObjectURL(url);
    setToast("Specification downloaded");
  };

  const resetConfiguration = () => {
    setFinishIndex(0);
    setOpticalMode("Flow");
    setStorageIndex(0);
    setFit("Standard");
    setSelectedAccessories([]);
    setToast("Configuration reset");
  };

  const transitionClass = transitionPhase === "exiting"
    ? "is-exiting"
    : transitionPhase === "entering"
      ? "is-entering"
      : "";

  const xrMessage = xrStatus === "restoring"
    ? { title: "Restoring spatial engine", detail: "Reconnecting the graphics context" }
    : xrStatus === "unsupported"
      ? { title: "Static product preview", detail: "Interactive WebGL is unavailable in this browser" }
      : xrStatus === "error"
        ? { title: "3D preview paused", detail: "The scene could not be initialised" }
        : { title: "Initialising AURA XR", detail: "Preparing the live product model" };

  return (
    <main className={`experience-shell scene-${scene}`} data-scene={scene} style={{ "--accent": finish.glow, "--accent-deep": finish.accent } as React.CSSProperties}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-field" />

      <header className="topbar">
        <button className="brand" onClick={() => navigateToScene("overview")} aria-label="LUXON AURA home">
          <span className="brand-mark">LX</span>
          <span className="brand-copy"><strong>LUXON</strong><small>AURA XR</small></span>
        </button>

        <nav className="scene-nav" aria-label="Product experience chapters">
          {sceneOrder.map((item, index) => (
            <button key={item} className={scene === item ? "active" : ""} onClick={() => navigateToScene(item)}>
              <span>0{index + 1}</span>{item}
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <button className="icon-button" onClick={copyConfiguration} aria-label="Share configuration"><Share2 size={16} /></button>
          <button className="reserve-button" onClick={() => navigateToScene("reserve")}>Reserve demo <ArrowRight size={15} /></button>
        </div>
      </header>

      <section className="experience-grid" aria-live="polite" aria-busy={transitionPhase !== "idle"}>
        <div className={`story-column scene-transition ${transitionClass}`}>
          <div className="scene-index"><span>{copy.index}</span><i /></div>
          <p className="eyebrow"><Sparkles size={14} /> {copy.eyebrow}</p>
          <h1>{copy.title}<br /><em>{copy.accent}</em></h1>
          <p className="lede">{copy.body}</p>

          {scene === "overview" && (
            <div className="story-actions">
              <button className="primary-button" onClick={() => navigateToScene("anatomy")}>Explore the system <ArrowRight size={16} /></button>
              <button className="text-button" onClick={() => setPlaying((value) => !value)}>
                {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "Pause motion" : "Play motion"}
              </button>
            </div>
          )}

          {scene === "anatomy" && (
            <div className="anatomy-list">
              <article><span>01</span><div><strong>Prism optical core</strong><small>Micro-OLED clarity with adaptive dimming</small></div></article>
              <article><span>02</span><div><strong>Spatial audio array</strong><small>Directional sound without visual isolation</small></div></article>
              <article><span>03</span><div><strong>Modular power cell</strong><small>Balanced weight and rapid magnetic swap</small></div></article>
            </div>
          )}

          {scene === "configure" && (
            <div className="price-lockup">
              <span>Configured price</span>
              <strong>US ${price.toLocaleString()}</strong>
              <small>Concept pricing · taxes not included</small>
            </div>
          )}

          {scene === "reserve" && (
            <div className="reserve-actions">
              <button className="primary-button" onClick={() => setReserveOpen(true)}>Reserve private demo <ArrowRight size={16} /></button>
              <button className="text-button" onClick={downloadSpecification}><Download size={15} /> Download specification</button>
            </div>
          )}
        </div>

        <div className="product-stage">
          <div className="stage-halo" />
          <div className="stage-label"><span>PRODUCT / AURA XR</span><strong>{finish.name} · {opticalMode}</strong></div>

          <div className={`xr-canvas-shell ${xrStatus === "ready" ? "is-ready" : ""}`}>
            {webglAvailable && (
              <SceneErrorBoundary key={sceneInstance} onError={markSceneError}>
                <XRScene
                  palette={palette}
                  scene={scene}
                  active={playing && !reducedMotion}
                  onReady={markSceneReady}
                  onContextLost={markSceneRestoring}
                />
              </SceneErrorBoundary>
            )}
          </div>

          <div
            className={`scene-loading scene-loading-overlay ${xrStatus === "ready" ? "is-hidden" : ""} is-${xrStatus}`}
            role="status"
            aria-live="polite"
            aria-hidden={xrStatus === "ready"}
          >
            <div className="loader-visor" aria-hidden="true"><i /><span /><b /></div>
            <div className="scene-loading-copy">
              <strong>{xrMessage.title}</strong>
              <small>{xrMessage.detail}</small>
            </div>
            {xrStatus === "error" && <button className="scene-retry" onClick={retryScene}>Retry 3D preview</button>}
          </div>

          {scene === "anatomy" && (
            <div key={scene} className="hotspot-layer scene-overlay-enter" aria-hidden="true">
              <div className="hotspot hotspot-optics"><i /><span>Optical core</span></div>
              <div className="hotspot hotspot-audio"><i /><span>Spatial audio</span></div>
              <div className="hotspot hotspot-power"><i /><span>Power cell</span></div>
            </div>
          )}

          <div className="stage-controls">
            <button onClick={() => moveScene(-1)} disabled={hasMounted && scene === "overview"} aria-label="Previous chapter"><ChevronLeft size={16} /></button>
            <div><span>{copy.index}</span><i><b style={{ width: `${((sceneOrder.indexOf(scene) + 1) / sceneOrder.length) * 100}%` }} /></i><small>04</small></div>
            <button onClick={() => moveScene(1)} disabled={hasMounted && scene === "reserve"} aria-label="Next chapter"><ChevronRight size={16} /></button>
          </div>
        </div>

        <aside className={`control-panel scene-transition ${transitionClass}`}>
          {scene === "overview" && <OverviewPanel />}
          {scene === "anatomy" && <AnatomyPanel />}
          {scene === "configure" && (
            <ConfigurePanel
              finishIndex={finishIndex}
              setFinishIndex={setFinishIndex}
              opticalMode={opticalMode}
              setOpticalMode={setOpticalMode}
              storageIndex={storageIndex}
              setStorageIndex={setStorageIndex}
              fit={fit}
              setFit={setFit}
              selectedAccessories={selectedAccessories}
              toggleAccessory={toggleAccessory}
              price={price}
              resetConfiguration={resetConfiguration}
              next={() => navigateToScene("reserve")}
            />
          )}
          {scene === "reserve" && (
            <ReviewPanel
              finish={finish.name}
              opticalMode={opticalMode}
              storage={storage.label}
              fit={fit}
              selectedAccessories={selectedAccessories}
              price={price}
              copyConfiguration={copyConfiguration}
              downloadSpecification={downloadSpecification}
              edit={() => navigateToScene("configure")}
            />
          )}
        </aside>
      </section>

      <footer className="system-strip">
        <article><Eye size={18} /><div><small>Vision</small><strong>128° field</strong></div></article>
        <article><Gauge size={18} /><div><small>Refresh</small><strong>120 Hz adaptive</strong></div></article>
        <article><BatteryCharging size={18} /><div><small>Runtime</small><strong>8.5 hours</strong></div></article>
        <article><Cpu size={18} /><div><small>Compute</small><strong>Neural X2</strong></div></article>
        <p>Fictional product · portfolio experience</p>
      </footer>

      {toast && <div className="toast"><Check size={15} /> {toast}</div>}

      {reserveOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setReserveOpen(false)}>
          <section className="reserve-modal" role="dialog" aria-modal="true" aria-labelledby="reserve-title">
            <button className="modal-close" onClick={() => setReserveOpen(false)} aria-label="Close"><X size={18} /></button>
            <span className="modal-icon"><PackageCheck size={24} /></span>
            <p className="eyebrow">Private preview request</p>
            <h2 id="reserve-title">Your AURA is staged.</h2>
            <p>This portfolio demonstration does not submit personal data or process a reservation. Your selected configuration is ready to copy or download.</p>
            <div className="modal-summary">
              <span>{finish.name}</span><span>{opticalMode}</span><span>{storage.label}</span><span>{fit} fit</span>
              <strong>US ${price.toLocaleString()}</strong>
            </div>
            <div className="modal-actions">
              <button className="primary-button" onClick={() => { copyConfiguration(); setReserveOpen(false); }}><Copy size={15} /> Copy configuration</button>
              <button className="secondary-button" onClick={() => { downloadSpecification(); setReserveOpen(false); }}><Download size={15} /> Download</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

function OverviewPanel() {
  return (
    <div className="panel-content">
      <div className="panel-heading"><span>System overview</span><strong>AURA / 01</strong></div>
      <div className="feature-stack">
        <article><span><Focus size={18} /></span><div><strong>Adaptive optics</strong><small>Focus-aware clarity that responds to context.</small></div></article>
        <article><span><Headphones size={18} /></span><div><strong>Open spatial audio</strong><small>Immersive sound without closing out the room.</small></div></article>
        <article><span><Zap size={18} /></span><div><strong>Low-friction control</strong><small>Gaze, gesture and voice in one interaction layer.</small></div></article>
      </div>
      <div className="availability"><i /><span><strong>Concept edition 01</strong><small>Private previews · Q4 2026</small></span></div>
    </div>
  );
}

function AnatomyPanel() {
  return (
    <div className="panel-content">
      <div className="panel-heading"><span>Component map</span><strong>EXPLODED</strong></div>
      <div className="metric-grid">
        <article><Layers3 size={18} /><strong>7</strong><small>modular layers</small></article>
        <article><ShieldCheck size={18} /><strong>480 g</strong><small>balanced mass</small></article>
        <article><Radio size={18} /><strong>12 ms</strong><small>motion latency</small></article>
        <article><BatteryCharging size={18} /><strong>72 Wh</strong><small>power system</small></article>
      </div>
      <div className="engineering-note">
        <span>Design principle</span>
        <p>Every component is positioned around the centre of gravity to reduce facial pressure during extended sessions.</p>
      </div>
    </div>
  );
}

type ConfigurePanelProps = {
  finishIndex: number;
  setFinishIndex: (index: number) => void;
  opticalMode: string;
  setOpticalMode: (mode: string) => void;
  storageIndex: number;
  setStorageIndex: (index: number) => void;
  fit: string;
  setFit: (fit: string) => void;
  selectedAccessories: string[];
  toggleAccessory: (id: string) => void;
  price: number;
  resetConfiguration: () => void;
  next: () => void;
};

function ConfigurePanel(props: ConfigurePanelProps) {
  return (
    <div className="panel-content configure-content">
      <div className="panel-heading"><span>Configure</span><button onClick={props.resetConfiguration}><RotateCcw size={13} /> Reset</button></div>

      <OptionBlock label="Finish">
        <div className="finish-options">
          {finishes.map((item, index) => (
            <button key={item.name} className={props.finishIndex === index ? "active" : ""} onClick={() => props.setFinishIndex(index)}>
              <i style={{ "--swatch": item.glow } as React.CSSProperties} /><span>{item.name}</span>
            </button>
          ))}
        </div>
      </OptionBlock>

      <OptionBlock label="Optical mode">
        <div className="segmented">
          {[{ label: "Focus", icon: Focus }, { label: "Flow", icon: Sun }, { label: "Night", icon: Moon }].map(({ label, icon: Icon }) => (
            <button key={label} className={props.opticalMode === label ? "active" : ""} onClick={() => props.setOpticalMode(label)}><Icon size={13} /> {label}</button>
          ))}
        </div>
      </OptionBlock>

      <OptionBlock label="Storage">
        <div className="storage-options">
          {storages.map((item, index) => (
            <button key={item.label} className={props.storageIndex === index ? "active" : ""} onClick={() => props.setStorageIndex(index)}>
              <strong>{item.label}</strong><small>{item.price ? `+ $${item.price}` : "Included"}</small>
            </button>
          ))}
        </div>
      </OptionBlock>

      <OptionBlock label="Fit">
        <div className="segmented two">
          {["Standard", "Wide"].map((item) => <button key={item} className={props.fit === item ? "active" : ""} onClick={() => props.setFit(item)}>{item}</button>)}
        </div>
      </OptionBlock>

      <details className="accessory-details">
        <summary>Accessories <span>{props.selectedAccessories.length} selected</span></summary>
        <div className="accessory-list">
          {accessories.map((item) => (
            <button key={item.id} className={props.selectedAccessories.includes(item.id) ? "active" : ""} onClick={() => props.toggleAccessory(item.id)}>
              <span className="check-box">{props.selectedAccessories.includes(item.id) && <Check size={12} />}</span>
              <span><strong>{item.label}</strong><small>{item.detail}</small></span>
              <b>+${item.price}</b>
            </button>
          ))}
        </div>
      </details>

      <div className="panel-total"><span>Total</span><strong>US ${props.price.toLocaleString()}</strong></div>
      <button className="panel-primary" onClick={props.next}>Review build <ArrowRight size={15} /></button>
    </div>
  );
}

function OptionBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return <section className="option-block"><small>{label}</small>{children}</section>;
}

type ReviewPanelProps = {
  finish: string;
  opticalMode: string;
  storage: string;
  fit: string;
  selectedAccessories: string[];
  price: number;
  copyConfiguration: () => void;
  downloadSpecification: () => void;
  edit: () => void;
};

function ReviewPanel(props: ReviewPanelProps) {
  const rows = [
    ["Finish", props.finish],
    ["Optical mode", props.opticalMode],
    ["Storage", props.storage],
    ["Fit", props.fit],
    ["Accessories", props.selectedAccessories.length ? `${props.selectedAccessories.length} selected` : "None"],
  ];

  return (
    <div className="panel-content review-content">
      <div className="panel-heading"><span>Build summary</span><button onClick={props.edit}>Edit</button></div>
      <div className="review-product"><span>AURA XR</span><strong>{props.finish} Edition</strong><small>Concept configuration / 01</small></div>
      <dl className="review-list">
        {rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className="review-total"><span>Estimated total</span><strong>US ${props.price.toLocaleString()}</strong><small>Portfolio concept pricing</small></div>
      <div className="review-tools">
        <button onClick={props.copyConfiguration}><Copy size={14} /> Copy</button>
        <button onClick={props.downloadSpecification}><Download size={14} /> Download</button>
      </div>
      <div className="assurance"><ShieldCheck size={17} /><p><strong>No payment collected</strong><small>This experience is a fictional product demonstration.</small></p></div>
    </div>
  );
}
