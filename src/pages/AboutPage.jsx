import React from "react";

export function AboutPage() {
  return (
    <>
      <main>
        <h1>About Sansad Showdown</h1>
        <p className="when">A free political satire fighting game</p>
        <div className="card">
          <p>
            <strong>In short:</strong>
            {" Sansad Showdown is a 3D fighting game that plays in your browser, on a phone or a laptop, with nothing to install. Pick a parody neta, step into Parliament, a protest ground or a desi street, and settle the great kursi fight with punches, kicks, grabs and over-the-top super moves."}
          </p>
        </div>
        <h2>Satire, not politics</h2>
        <p>
          {"Every fighter is a parody: a made-up name, a made-up team and moves built from jokes, slogans and headlines. The game takes no side and isn't connected to or endorsed by any person or party. Everyone gets roasted equally, and nobody gets hurt outside the ring."}
        </p>
        <h2>The fighters</h2>
        <ul>
          <li>
            <strong>MitraMan</strong>
            {" (Team Vaada): his super, Mitra Chakra, hurls a giant spinning chakra."}
          </li>
          <li>
            <strong>Yatra Boy</strong>
            {" (Team Yatra): Aloo Se Sona turns his opponent into a potato, and the potato into gold."}
          </li>
          <li>
            <strong>DeeDee</strong>
            {" (Team Dharna): Jadu Hobe stirs a bubbling pot and turns the opponent into a frog."}
          </li>
          <li>
            <strong>Tariff Taau</strong>
            {" (Team Tariff): Tariff Tsunami whips crates into a vortex and slams a giant stamp."}
          </li>
          <li>
            <strong>Dozer Dada</strong>
            {" (Team Dozer): Dozer Ka Dhamaka calls in a bulldozer."}
          </li>
          <li>
            <strong>Toll Man</strong>
            {" (Team Highway): Gaddha Blast opens a pothole under the opponent."}
          </li>
          <li>
            <strong>Sutti Babu</strong>
            {" (Team Viral): Time Is Money freezes time and sends a dragon of coins."}
          </li>
          <li>
            <strong>Rail Raja</strong>
            {" (Team Kulhad): the Rail Raja Express thunders out of a tunnel of fire."}
          </li>
          <li>
            <strong>Mbapu</strong>
            {" (Shanti Akhada): Manch Chhodo wraps the opponent in cloth and throws them across the stage."}
          </li>
          <li>
            <strong>Ghar Mantri</strong>
            {" (Team Booth): Shah-Maat turns the floor into a chessboard for a checkmate."}
          </li>
          <li>
            <strong>Fact Bhai</strong>
            {" (Team Doston): Doomscroll flattens the opponent with a giant phone."}
          </li>
          <li>
            <strong>Cycle Bhaiya</strong>
            {" (Team Cycle): Cycle Rally starts with one tiny kid's cycle, then sends a whole line of riderless bicycles."}
          </li>
          <li>
            <strong>Mass Anna</strong>
            {" (Team Whistle): Mass Entry is a slow-motion walk-in with hero wind and one punch through a film title screen."}
          </li>
          <li>
            <strong>Crorepati Chacha</strong>
            {" (Team Hot Seat, Chapter 3): Crore Ka Sawaal asks one quiz question, then sets the board on fire."}
          </li>
          <li>
            <strong>Checkmate Kid</strong>
            {" (Team Ghoda, Chapter 3): Nanaji Aa Gaye starts with three stones, then his Nanaji floats down and sends a giant knight."}
          </li>
        </ul>
        <h2>The stages</h2>
        <ul>
          <li>
            <strong>Sansad Bhavan:</strong>
            {" Parliament at sunset."}
          </li>
          <li>
            <strong>Jantar Mantar:</strong>
            {" the protest ground in New Delhi."}
          </li>
          <li>
            <strong>Desi Sadak:</strong>
            {" gali, thela aur traffic."}
          </li>
        </ul>
        <h2>Ways to play</h2>
        <ul>
          <li>
            <strong>Against the computer:</strong>
            {" easy, normal or hard, best of three rounds."}
          </li>
          <li>
            <strong>Find Match (ranked):</strong>
            {" sign in, get matched with a player near your rank, climb from Karyakarta to Kursi Samrat and onto the leaderboard."}
          </li>
          <li>
            <strong>Online with a friend:</strong>
            {" host a room, share the link or the four-letter code, and fight live."}
          </li>
          <li>
            <strong>Operation Kohinoor (Chapter 2):</strong>
            {" a story mode. Beat Missile Mama, Melodi, the Tel Tsar and the Vault Guardian for the four vault keys, then take the Kohinoor back from the Angrezi Rani. Every boss you beat becomes a fighter you can play."}
          </li>
        </ul>
        <p>The whole game is free. You can play as a guest, or sign in with Google to keep your progress safe.</p>
        <h2>Who makes it</h2>
        <p>
          {"Sansad Showdown is an independent political satire project. Ideas, bug reports and feedback are always welcome: see the "}
          <a href="/contact.html">contact page</a>
          {"."}
        </p>
        <nav className="links" aria-label="More about the game">
          <a href="/how-to-play.html">How to play</a>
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
