import React from "react";

export function ContactPage() {
  return (
    <>
      <main>
        <h1>Contact</h1>
        <p className="when">Sansad Showdown</p>
        <div className="card">
          <p>
            <strong>Contact details are being updated.</strong>
            {" You can manage your account from the in-game settings."}
          </p>
        </div>
        <h2>What to write about</h2>
        <ul>
          <li>
            <strong>Bugs:</strong>
            {" tell us what happened, which fighter and stage you were on, and your phone or browser. A screenshot helps a lot."}
          </li>
          <li>
            <strong>Ideas and feedback:</strong>
            {" new fighters, moves, stages or modes you'd like to see."}
          </li>
          <li>
            <strong>Your account:</strong>
            {" you can delete your account yourself from the 👤 button in the game. If that doesn't work, email us from any address with your in-game username and we'll remove it."}
          </li>
          <li>
            <strong>Business, press and partnerships:</strong>
            {" sponsorships, collaborations and media enquiries."}
          </li>
          <li>
            <strong>Copies of the game:</strong>
            {" if you find Sansad Showdown on another website, let us know. The official game is only at "}
            <a href="/">fightkaro.com</a>
            {"."}
          </li>
        </ul>
        <p>We read everything and usually reply within a few days.</p>
        <nav className="links" aria-label="More about the game">
          <a href="/about.html">About</a>
          <a href="/how-to-play.html">How to play</a>
          <a href="/fighters.html">Fighters</a>
          <a href="/faq.html">FAQ</a>
          <a href="/privacy.html">Privacy</a>
        </nav>
        <a className="back" href="/">← Play the game</a>
      </main>
    </>
  );
}
