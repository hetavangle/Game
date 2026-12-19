import React from "react";

export function DeleteAccountPage() {
  return (
    <>
      <main>
        <h1>Delete your account</h1>
        <p className="when">FightKaro (Sansad Showdown) · Last updated 9 December 2026</p>
        <div className="card">
          <p>
            <strong>In short:</strong>
            {" you can delete your account yourself, inside the game, at any time. It is removed from our server straight away. Playing as a guest needs no account at all."}
          </p>
        </div>
        <h2>How to delete it</h2>
        <ol>
          <li>
            {"Open FightKaro (the Android app, or "}
            <a href="/">fightkaro.com</a>
            {" in a browser)."}
          </li>
          <li>Sign in with the same Google account you used before, if you're not signed in already.</li>
          <li>
            {"Tap "}
            <strong>⚙️ Settings</strong>
            {" in the top corner and open "}
            <strong>General</strong>
            {"."}
          </li>
          <li>
            {"At the bottom, tap "}
            <strong>Delete account</strong>
            {", then "}
            <strong>Yes, delete it</strong>
            {"."}
          </li>
        </ol>
        <p>
          {"Uninstalling the app does not delete your account. Use the in-game delete option, or contact the operator of this deployment if you need help."}
        </p>
        <h2>What is deleted, straight away</h2>
        <ul>
          <li>Your account: its random account ID, your first name and your saved game progress.</li>
          <li>Your username and avatar.</li>
          <li>Your ranked rating, wins and losses, your match history and your place on the leaderboard.</li>
          <li>Your coins, Super Styles and style choices.</li>
        </ul>
        <h2>What is kept, and for how long</h2>
        <ul>
          <li>
            <strong>Payment records</strong>
            {" of coin packs bought on the website: kept as long as the law requires for payment and tax records. They don't keep your game data."}
          </li>
          <li>
            <strong>Other players' match history</strong>
            {" still shows the username you had when you played them, until those rows are cleared automatically after 180 days."}
          </li>
          <li>
            <strong>Unused accounts:</strong>
            {" the account record (your first name and saved progress) is deleted automatically 400 days after you last used it."}
          </li>
          <li>
            {"Game data saved on your own device stays there until you clear the app's data (Android: Settings → Apps → FightKaro → Storage → Clear data)."}
          </li>
        </ul>
        <p>
          {"More about what we keep and why is on the "}
          <a href="/privacy.html">Privacy page</a>
          {"."}
        </p>
        <nav className="links" aria-label="More about the game">
          <a href="/about.html">About</a>
          <a href="/privacy.html">Privacy</a>
          <a href="/faq.html">FAQ</a>
          <a href="/contact.html">Contact</a>
        </nav>
        <a className="back" href="/">← Back to the game</a>
      </main>
    </>
  );
}
