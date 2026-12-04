import Game from "./play";
import { Mark } from "./marks";

export default function Home() {
  return (
    <main id="top">
      <section className="hero" data-enter aria-labelledby="hero-title" style={{ "--h": 1 }}>
        <div className="wrap hero-layout">
          <div className="field hero-text">
            <div className="introduction">
              <a className="skip" href="#game">Skip to the game</a>
              <h1 id="hero-title" data-enter-whole>
                <span className="eyebrow">Tic-tac-toe · 2 players</span>
                Moth <em>&amp;</em><br />Ember
              </h1>
              <p className="lead hero__lead">Pick a side and pass the screen. Three in a row takes the round.</p>
              <div className="artwork hero__media" data-enter-media data-visual data-moment="cursor-spotlight" data-moment-opts='{"rest":[0.5,0.48],"radius":220,"grid":false}'>
                <div className="specimen">
                  <img
                    src="/actias-luna.webp"
                    srcSet="/actias-luna-192.webp 192w, /actias-luna-480.webp 480w, /actias-luna.webp 960w"
                    sizes="(max-width: 740px) 72px, (max-width: 1279px) 28vw, 390px"
                    alt="Hand-colored illustration of a luna moth"
                    width="960"
                    height="882"
                    data-source="Wikimedia Commons"
                    data-subject="luna moth"
                  />
                </div>
              </div>
            </div>
            <Game />
          </div>
          <footer className="credits">
            <span><Mark kind="moth" /> Moth &amp; Ember</span>
            <a className="link" href="https://commons.wikimedia.org/wiki/File:ActiasLuna.jpg">Illustration by R. P. Nodder, 1815</a>
          </footer>
        </div>
      </section>
    </main>
  );
}
