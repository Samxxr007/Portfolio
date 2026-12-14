# Workstation fallback frames

The poster, rotation sheet and opening sheet are transparent WebP renders of
`src/components/scene/OrbitalCore.jsx` with the same geometry, screen and lighting.
They are not separate laptop designs. The poster is shown while the WebGL chunk
loads. If WebGL is unavailable, the two sprite sheets show the same model's
rotation and opening as scroll progresses. Reduced-motion mode shows the poster.

Frame dimensions: 640×480, six columns per sheet; rotation: 24 frames; opening: 12 frames.
