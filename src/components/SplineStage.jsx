import { Component, Suspense, lazy, useState } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

class SplineErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Hybrid 3D Stage:
 * - Renders an interactive @splinetool/react-spline scene when a Spline scene URL
 *   (prop `sceneUrl` or `VITE_SPLINE_HERO_URL`) is provided and reachable.
 * - Seamlessly falls back to the palette-matched Three.js Signal Core (`data-scene`)
 *   and static `.webp` still so the stage is always crisp, fast, and interactive.
 */
export default function SplineStage({
  sceneUrl = import.meta.env.VITE_SPLINE_HERO_URL || "",
  dataScene = "home",
  stillSrc,
  className = "",
  lazyImg = false,
}) {
  const [splineFailed, setSplineFailed] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const hasSpline = Boolean(sceneUrl) && !splineFailed;

  const threeFallback = (
    <div className={`scene-slot ${className}`.trim()} data-scene={dataScene} aria-hidden="true">
      <img
        className="still"
        src={stillSrc}
        alt=""
        loading={lazyImg ? "lazy" : undefined}
        fetchPriority={lazyImg ? undefined : "high"}
      />
    </div>
  );

  if (!hasSpline) {
    return threeFallback;
  }

  return (
    <div className={`scene-slot spline-stage ${splineLoaded ? "ready" : ""} ${className}`.trim()} aria-hidden="true">
      <img
        className="still"
        src={stillSrc}
        alt=""
        loading={lazyImg ? "lazy" : undefined}
        fetchPriority={lazyImg ? undefined : "high"}
      />
      <SplineErrorBoundary fallback={threeFallback}>
        <Suspense fallback={null}>
          <Spline
            scene={sceneUrl}
            onLoad={() => setSplineLoaded(true)}
            onError={() => setSplineFailed(true)}
          />
        </Suspense>
      </SplineErrorBoundary>
    </div>
  );
}
