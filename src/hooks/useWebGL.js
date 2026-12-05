import { useState } from "react";

export function useWebGL() {
    const [isSupported] = useState(() => {
        if (typeof window === "undefined") return true;
        try {
            const canvas = document.createElement("canvas");
            const gl = canvas.getContext("webgl2");
            if (!gl) return false;
            gl.getExtension("WEBGL_lose_context")?.loseContext();
            return true;
        } catch {
            return false;
        }
    });

    return isSupported;
}

