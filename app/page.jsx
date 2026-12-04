import Game from "./play";
import { Mark } from "./marks";

export default function Home() {
  return (
    <>
      <a className="skip" href="#game">Skip to the game</a>
      <main id="top">
        <section className="hero" data-enter aria-labelledby="hero-title" style={{ "--h": 1 }}>
          <div className="wrap field">
            <div className="introduction">
              <p className="eyebrow"><span aria-hidden="true" /> Tic-tac-toe · 2 players</p>
              <h1 id="hero-title" data-enter-whole>Moth <em>&amp;</em><br />Ember</h1>
              <p className="lead hero__lead">Pick a side and pass the screen. Three in a row takes the round.</p>
              <div className="artwork hero__media" data-enter-media data-visual data-moment="cursor-spotlight" data-moment-opts='{"rest":[0.5,0.48],"radius":220,"grid":false}'>
                <div className="specimen">
                  <span className="orbital" aria-hidden="true" />
                  <span className="art-spark art-spark--large" aria-hidden="true" />
                  <span className="art-spark art-spark--small" aria-hidden="true" />
                  <img src="/actias-luna.webp" alt="Hand-colored illustration of a luna moth" width="960" height="882" data-source="Wikimedia Commons" data-subject="luna moth" />
                </div>
              </div>
            </div>
            <Game />
          </div>
        </section>
      </main>
      <footer className="wrap credits">
        <span><Mark kind="moth" /> Moth &amp; Ember</span>
        <a className="link" href="https://commons.wikimedia.org/wiki/File:ActiasLuna.jpg">Illustration by R. P. Nodder, 1815</a>
      </footer>
    </>
  );
}
