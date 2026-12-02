import { useState } from "react";

function RelayBoard({ active }) {
  return (
    <div className="bench-stage" aria-hidden="true">
      <div className="relay-board">
        <div className="board-traces" />
        <i className="board-hole h1" /><i className="board-hole h2" />
        <i className="board-hole h3" /><i className="board-hole h4" />
        <div className="board-header" />
        <div className="board-chip"><small>ESPRESSIF</small><b>ESP32</b><i /></div>
        <div className="board-coil"><small>SWITCH MODULE</small><b>RELAY</b><span>CH—01</span></div>
        <div className="board-terminals"><i /><i /><i /></div>
        <div className="board-led" data-active={active} />
        <div className="board-sign">VOXRELAY / SAG</div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [active, setActive] = useState(false);
  return (
    <section className="bench" id="home" aria-labelledby="bench-title">
      <div className="bench-inner">
        <div className="bench-copy">
          <p className="bench-label">Software engineer · Chennai, India</p>
          <h1 id="bench-title">Sameer<br />Ahmed G<span>.</span></h1>
          <p className="bench-bio">I build mobile apps and the systems behind them. At Truck Hai, that means software for drivers. On my desk, it means turning a voice command into a relay click.</p>
          <a className="bench-cta" href="#projects">Explore my work <span>↓</span></a>
        </div>
        <figure className="bench-figure" data-active={active}>
          <div className="bench-caption"><span>From my workbench</span><span>ESP32 / BT</span></div>
          <RelayBoard active={active} />
          <figcaption><div><small>Interactive model</small><strong>VoxRelay</strong></div>
            <button type="button" aria-label="Switch model relay" aria-pressed={active} onClick={() => setActive(!active)}>
              <i />Relay {active ? "on" : "off"}
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
