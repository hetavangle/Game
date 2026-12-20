import React from "react";

export function LegalNotice() {
  return (
    <>
      <div id="legal" role="alertdialog" aria-modal="true" aria-labelledby="legal-title">
        <div className="legal-card">
          <h2 id="legal-title">DISCLAIMER</h2>
          <div className="legal-scroll" tabIndex={0}>
            <p className="legal-hi">
              PCCE Showdown is a lighthearted, fictional game created purely for entertainment and friendly humor.
            </p>
            <ul>
              <li>
                All characters, dialogues, moves, and scenarios are exaggerated and satirical in nature, and are not intended to represent real-life facts, statements, or intentions.
              </li>
              <li>
                Nothing in this game is meant to offend, criticize, or harm any individual or group. Please enjoy it in good spirit and do not take it to heart.
              </li>
              <li>
                This is an unofficial, fan-made campus project and is not affiliated with, endorsed by, or officially connected to PCCE or any organization.
              </li>
              <li>
                The game features fictional, cartoon-style combat. Please do not imitate it in real life.
              </li>
              <li>
                For feedback, concerns, or removal requests, please contact the creator of this game.
              </li>
            </ul>
            <p className="legal-agree">
              By clicking Continue, you acknowledge that this game is strictly fictional and made for entertainment purposes only.
            </p>
          </div>
          <button id="legal-ok" type="button" className="ready">I UNDERSTAND · CONTINUE</button>
        </div>
      </div>
    </>
  );
}
