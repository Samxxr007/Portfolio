// Custom Bodymovin/Lottie JSON animations tuned to the Orbital Archive palette:
// Signal Orange (#FF4F2B) -> [1, 0.31, 0.169, 1]
// Ink Black (#151515)     -> [0.082, 0.082, 0.082, 1]
// Warm Ivory (#F5F1E8)    -> [0.961, 0.945, 0.91, 1]
// Soft Stone (#D8D4CC)    -> [0.847, 0.831, 0.8, 1]

export const signalPulseLottie = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 90,
  w: 64,
  h: 64,
  nm: "SignalPulse",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "OuterRing",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [85], e: [0], i: { x: [0.4], y: [1] }, o: { x: [0.2], y: [0] } },
            { t: 75, s: [0] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [35, 35, 100], e: [120, 120, 100], i: { x: [0.22], y: [1] }, o: { x: [0.2], y: [0] } },
            { t: 75, s: [120, 120, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [44, 44] },
          nm: "Ring",
        },
        {
          ty: "st",
          c: { a: 0, k: [1, 0.31, 0.169, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2.5 },
          lc: 2,
          lj: 2,
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "CoreDot",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [92, 92, 100], e: [112, 112, 100] },
            { t: 45, s: [112, 112, 100], e: [92, 92, 100] },
            { t: 90, s: [92, 92, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [14, 14] },
          nm: "Dot",
        },
        {
          ty: "fl",
          c: { a: 0, k: [1, 0.31, 0.169, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
  ],
};

export const orbitalCompassLottie = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 120,
  w: 80,
  h: 80,
  nm: "OrbitalCompass",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "OrbitArc",
      sr: 1,
      ks: {
        o: { a: 0, k: 90 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 120, s: [360] },
          ],
        },
        p: { a: 0, k: [40, 40, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [58, 58] },
          nm: "Circle",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.961, 0.945, 0.91, 1] },
          o: { a: 0, k: 45 },
          w: { a: 0, k: 1.5 },
          d: [
            { n: "d", nm: "dash", v: { a: 0, k: 6 } },
            { n: "g", nm: "gap", v: { a: 0, k: 6 } },
          ],
          nm: "DashedStroke",
        },
      ],
      ip: 0,
      op: 120,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "InnerDiamond",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [360], e: [0] },
            { t: 120, s: [0] },
          ],
        },
        p: { a: 0, k: [40, 40, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "rc",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [24, 24] },
          r: { a: 0, k: 3 },
          nm: "Square",
        },
        {
          ty: "st",
          c: { a: 0, k: [1, 0.31, 0.169, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2 },
          nm: "OrangeStroke",
        },
      ],
      ip: 0,
      op: 120,
      st: 0,
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: "CenterNode",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [40, 40, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [7, 7] },
          nm: "Dot",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.961, 0.945, 0.91, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 120,
      st: 0,
    },
  ],
};

export const scrollWaveLottie = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 90,
  w: 48,
  h: 48,
  nm: "ScrollWave",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Track",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [24, 24, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "rc",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [22, 36] },
          r: { a: 0, k: 11 },
          nm: "Pill",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.847, 0.831, 0.8, 1] },
          o: { a: 0, k: 75 },
          w: { a: 0, k: 1.8 },
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Bead",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [100], e: [100] },
            { t: 55, s: [100], e: [0] },
            { t: 80, s: [0] },
          ],
        },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [24, 15, 0], e: [24, 31, 0], i: { x: 0.4, y: 1 }, o: { x: 0.3, y: 0 } },
            { t: 65, s: [24, 31, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [6, 6] },
          nm: "Dot",
        },
        {
          ty: "fl",
          c: { a: 0, k: [1, 0.31, 0.169, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
  ],
};
