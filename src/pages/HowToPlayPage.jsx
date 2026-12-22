import React from "react";

export function HowToPlayPage() {
  return (
    <>
      <main>
        <h1>How to Play</h1>
        <p className="when">Sansad Showdown · keyboard on a laptop, touch controls on a phone</p>
        <div className="card">
          <p>
            <strong>The goal:</strong>
            {" empty your opponent's health bar before they empty yours. A match is best of three rounds. Land hits to fill your SHAKTI meter, and when it's full, fire your super move."}
          </p>
        </div>
        <h2>Getting into a fight</h2>
        <ul>
          <li>
            {"Tap or click the title screen, then pick "}
            <strong>PLAY AS</strong>
            {" (your fighter) and "}
            <strong>FIGHT AGAINST</strong>
            {" (the computer's fighter)."}
          </li>
          <li>
            {"Choose a stage and a difficulty (easy, normal or hard), then press "}
            <strong>FIGHT</strong>
            {"."}
          </li>
          <li>
            {"On a keyboard: "}
            <kbd>←</kbd>
            {"/"}
            <kbd>→</kbd>
            {" picks your fighter, "}
            <kbd>↑</kbd>
            {"/"}
            <kbd>↓</kbd>
            {" the computer's, "}
            <kbd>T</kbd>
            {" changes the stage, "}
            <kbd>1</kbd>
            {"/"}
            <kbd>2</kbd>
            {"/"}
            <kbd>3</kbd>
            {" sets the difficulty and "}
            <kbd>Enter</kbd>
            {" starts."}
          </li>
          <li>
            {"Want a story? Press "}
            <strong>CHAPTERS</strong>
            {" to play six campus chapters in order. Each win is saved in your browser."}
          </li>
        </ul>
        <h2>Keyboard controls</h2>
        <table>
          <tr>
            <th>Move</th>
            <td>
              <kbd>A</kbd>
              {"/"}
              <kbd>D</kbd>
              {" or "}
              <kbd>←</kbd>
              {"/"}
              <kbd>→</kbd>
            </td>
          </tr>
          <tr>
            <th>Jump</th>
            <td>
              <kbd>W</kbd>
              {" or "}
              <kbd>↑</kbd>
            </td>
          </tr>
          <tr>
            <th>Crouch</th>
            <td>
              <kbd>S</kbd>
              {" or "}
              <kbd>↓</kbd>
            </td>
          </tr>
          <tr>
            <th>Block</th>
            <td>Hold back (away from your opponent)</td>
          </tr>
          <tr>
            <th>Punch</th>
            <td>
              <kbd>J</kbd>
            </td>
          </tr>
          <tr>
            <th>Kick</th>
            <td>
              <kbd>K</kbd>
            </td>
          </tr>
          <tr>
            <th>Grab</th>
            <td>
              <kbd>I</kbd>
              {", or "}
              <kbd>J</kbd>
              {" + "}
              <kbd>K</kbd>
              {" together"}
            </td>
          </tr>
          <tr>
            <th>Super</th>
            <td>
              <kbd>L</kbd>
              {" or "}
              <kbd>Space</kbd>
              {", when SHAKTI is full"}
            </td>
          </tr>
          <tr>
            <th>Pause</th>
            <td>
              <kbd>Esc</kbd>
            </td>
          </tr>
          <tr>
            <th>Music / sound</th>
            <td>
              <kbd>M</kbd>
              {" turns the music on or off, "}
              <kbd>N</kbd>
              {" mutes everything"}
            </td>
          </tr>
        </table>
        <h2>Touch controls</h2>
        <ul>
          <li>
            <strong>The stick</strong>
            {" (left side) moves you. Push up to jump, down to crouch, and hold away from your opponent to block."}
          </li>
          <li>
            <strong>The buttons</strong>
            {" (right side) are PUNCH, KICK, GRAB and SUPER. SUPER lights up when your SHAKTI meter is full."}
          </li>
          <li>Turn your phone sideways: the game plays in landscape.</li>
          <li>
            {"Want the buttons somewhere else? "}
            <strong>⚙️ Settings → Controls → Customise</strong>
            {" lets you drag the joystick, PUNCH, KICK, GRAB, SUPER and BUDGET wherever your thumbs like, make each one bigger or smaller, and make them more see-through."}
          </li>
        </ul>
        <h2>Specials and combos</h2>
        <ul>
          <li>
            <strong>Specials:</strong>
            {" forward + punch, forward + kick, and down + kick for a sweep that knocks the opponent off their feet."}
          </li>
          <li>
            <strong>Combos:</strong>
            {" punch, punch, punch · punch, punch, kick · punch, kick, kick · kick, kick. On a keyboard you can also chain down + punch into another punch or a kick."}
          </li>
          <li>Every fighter names their moves: watch for the callouts as you land them.</li>
        </ul>
        <h2>Super moves and blocking</h2>
        <ul>
          <li>Each fighter has their own super, a short cinematic attack that does big damage.</li>
          <li>
            <strong>Supers can be blocked.</strong>
            {" If you're holding back on the ground when your opponent fires a super, it does nothing. Timing a block is the best defence against a full SHAKTI meter."}
          </li>
          <li>
            {"Some bosses have their own defences. The Tel Tsar's S-400 radar can intercept an incoming super once per round: when you play as him, press SUPER while the opponent's super is on its way."}
          </li>
        </ul>
        <h2>Find Match (ranked)</h2>
        <ul>
          <li>
            {"Ranked is for players signed in with Google (tap 👤 Sign in). Then, on the fighter select screen, press "}
            <strong>⚔️ FIND MATCH</strong>
            {". The game finds a player near your rank and region, usually within seconds."}
          </li>
          <li>
            {"When a match is found, press "}
            <strong>ACCEPT</strong>
            {" within 12 seconds. Then you have 20 seconds to pick your fighter; the stage is drawn by lot."}
          </li>
          <li>Wins raise your rank and losses lower it, from Karyakarta up to Kursi Samrat.</li>
          <li>
            {"Leaving a ranked fight counts as a loss. Declining a match, or leaving before the fight, means a one-minute wait before you can search again."}
          </li>
          <li>
            {"Your first few matches move your rank a lot, so you quickly reach your level. Playing the same opponent again the same day counts less from the 3rd match, and from the 5th it's friendly."}
          </li>
          <li>
            {"After a ranked fight, both players can press "}
            <strong>↻ REMATCH</strong>
            {" to go again straight away."}
          </li>
          <li>
            {"Tap your name in the top corner to open your "}
            <strong>Profile</strong>
            {": your rank and stats, every match you've played ("}
            <strong>Match history</strong>
            {") and the best players ("}
            <strong>🏆 Leaderboard</strong>
            {"). Tap any player there to see their profile."}
          </li>
        </ul>
        <h2>Aaj ka Mudda (daily challenge)</h2>
        <ul>
          <li>
            {"Every day there's a new fight against the CPU with a twist: half health, double damage, no supers, one round only and more. Tap "}
            <strong>📰 AAJ KA MUDDA</strong>
            {" on the fighter select screen."}
          </li>
          <li>
            {"The fighters are picked for you, and everyone gets the same challenge that day. A new one comes at midnight, India time."}
          </li>
          <li>Tries are unlimited. Win once in a day to keep your 🔥 streak going; miss a whole day and it starts again.</li>
        </ul>
        <h2>Playing online with a friend</h2>
        <ul>
          <li>
            {"On the fighter select screen, press "}
            <strong>🌐 PLAY WITH A FRIEND</strong>
            {", then "}
            <strong>HOST A ROOM</strong>
            {"."}
          </li>
          <li>Send your friend the link on WhatsApp, or tell them the four-letter room code to type in.</li>
          <li>
            {"Both of you pick a fighter, and the match starts. For the least lag, play on the same Wi-Fi or a strong connection."}
          </li>
        </ul>
        <h2>Operation Kohinoor (Chapter 2)</h2>
        <ul>
          <li>
            {"A story of five boss fights. Beat Missile Mama, Melodi, the Tel Tsar and the Vault Guardian to collect the four vault keys."}
          </li>
          <li>Then face the Angrezi Rani and bring the Kohinoor home.</li>
          <li>Every boss you beat becomes playable, against the computer and in online rooms with friends.</li>
        </ul>
        <h2>Install it as an app</h2>
        <ul>
          <li>
            {"Tap "}
            <strong>📲 INSTALL APP</strong>
            {" on the fighter select screen, under 📰 AAJ KA MUDDA. It's free, opens full screen from your home screen with no browser bar, and updates by itself."}
          </li>
          <li>
            {"On Android, your browser asks \"Install app?\": tap "}
            <strong>Install</strong>
            {". On iPhone, tap "}
            <strong>Share</strong>
            {", then "}
            <strong>Add to Home Screen</strong>
            {"."}
          </li>
          <li>
            {"On iPhone the app starts with its own fresh save: sign in with Google inside the app to get back the progress saved to your account."}
          </li>
        </ul>
        <h2>Tips</h2>
        <ul>
          <li>Save your super for when your opponent isn't blocking, such as right after they attack.</li>
          <li>Grabs beat a player who blocks too much.</li>
          <li>The sweep is great against a jumping, aggressive opponent.</li>
        </ul>
        <nav className="links" aria-label="More about the game">
          <a href="/about.html">About</a>
          <a href="/fighters.html">Fighters</a>
          <a href="/faq.html">FAQ</a>
          <a href="/privacy.html">Privacy</a>
          <a href="/contact.html">Contact</a>
        </nav>
        <a className="back" href="/">← Play the game</a>
      </main>
    </>
  );
}
