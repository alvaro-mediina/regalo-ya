import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Hero({ onExplore }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-kicker">
          <Sparkles size={16} /> Para cada ocasión
        </p>
        <h1>
          Te olvidaste?
          <br />
          Nosotros no<span>.</span>
        </h1>
        <p className="hero-description">El regalo justo, justo a tiempo.</p>
        <button className="button button-light" onClick={onExplore}>
          Explorar regalos <ArrowUpRight size={18} />
        </button>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="gift-shadow" />
        <div className="gift-illustration">
          <div className="gift-bow">
            <span />
            <span />
          </div>
          <div className="gift-lid">
            <div />
          </div>
          <div className="gift-body">
            <div className="gift-ribbon" />
          </div>
        </div>
        <Sparkles className="sparkle sparkle-one" size={32} strokeWidth={1.5} />
        <Sparkles className="sparkle sparkle-two" size={22} strokeWidth={1.5} />
      </div>
    </section>
  );
}
