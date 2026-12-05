import { useEffect, useRef } from "react";
import { Lottie } from "lottie-react";

/**
 * Renders a palette-matched Lottie vector animation that automatically
 * pauses when reduced-motion / still mode is active.
 */
export default function LottieMark({ animationData, still = false, className = "", loop = true }) {
  const lottieRef = useRef(null);

  useEffect(() => {
    const instance = lottieRef.current;
    if (!instance) return;
    if (still) {
      if (typeof instance.goToAndStop === "function") instance.goToAndStop(0, true);
      else if (typeof instance.pause === "function") instance.pause();
    } else if (typeof instance.play === "function") {
      instance.play();
    }
  }, [still]);

  return (
    <span className={`lottie-mark ${className}`.trim()} aria-hidden="true">
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={loop}
        autoplay={!still}
      />
    </span>
  );
}
