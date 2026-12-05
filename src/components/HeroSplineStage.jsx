import { Component, Suspense, lazy, useState } from "react";
import SceneFallback from "./scene/SceneFallback";

const Spline = lazy(() => import("@splinetool/react-spline"));
const PortfolioCanvas = lazy(() => import("./scene/PortfolioCanvas"));

class StageErrorBoundary extends Component {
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
 * Hybrid Spline + Three.js Hero Stage:
 * - Renders an interactive @splinetool/react-spline scene when `sceneUrl` or
 *   `VITE_SPLINE_HERO_URL` is configured.
 * - Falls back seamlessly to the custom Three.js PortfolioCanvas (spinning
 *   workstation + orbital ring) and CSS SceneFallback.
 */
export default function HeroSplineStage({
  sceneUrl = import.meta.env.VITE_SPLINE_HERO_URL || "",
  shouldLoadScene,
  reducedMotion,
  scrollProgressRef,
  className = "h-full w-full",
}) {
  const [splineFailed, setSplineFailed] = useState(false);

  const threeFallback =
    shouldLoadScene && !reducedMotion ? (
      <Suspense fallback={<SceneFallback className={className} />}>
        <PortfolioCanvas scrollProgressRef={scrollProgressRef} className={className} />
      </Suspense>
    ) : (
      <SceneFallback className={className} />
    );

  if (!sceneUrl || splineFailed || reducedMotion) {
    return threeFallback;
  }

  return (
    <StageErrorBoundary fallback={threeFallback}>
      <Suspense fallback={threeFallback}>
        <div className={`spline-hero-wrap ${className}`.trim()}>
          <Spline scene={sceneUrl} onError={() => setSplineFailed(true)} />
        </div>
      </Suspense>
    </StageErrorBoundary>
  );
}
