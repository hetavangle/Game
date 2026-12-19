import React from "react";

export function LegalNotice() {
  return (
    <>
      <div id="legal" role="alertdialog" aria-modal="true" aria-labelledby="legal-title">
        <div className="legal-card">
          <h2 id="legal-title">SATIRE NOTICE · व्यंग्य सूचना</h2>
          <div className="legal-scroll" tabIndex={0}>
            <p className="legal-hi">
              {"यह एक व्यंग्यात्मक खेल है। इसमें दिखाए गए पात्र, संवाद और घटनाएं मनोरंजन, हास्य और सामाजिक टिप्पणी के उद्देश्य से काल्पनिक एवं अतिरंजित रूप में प्रस्तुत किए गए हैं। इन्हें वास्तविक घटनाओं या तथ्यों के रूप में न लें।"}
            </p>
            <p>
              {"PCCE SHOWDOWN is an unofficial campus edition of SANSAD SHOWDOWN / FIGHTKARO, a political satire and parody game created for entertainment, humour and social commentary. It is intended as an expression of creative freedom under Article 19(1)(a) of the Constitution of India, subject to applicable laws."}
            </p>
            <ul>
              <li>
                {"All fictional dialogues, scenarios and headlines are satirical interpretations. They are not intended to represent factual statements or allegations."}
              </li>
              <li>
                {"This game is independently created and is not affiliated with, endorsed, sponsored by or connected to any political leader, political party, government body or news organisation."}
              </li>
              <li>
                {"The game does not intend to promote hatred, discriminate against any religion or community, or influence any election."}
              </li>
              <li>
                {"The game contains fictional cartoon-style fighting and exaggerated violence. Please do not imitate it in real life."}
              </li>
              <li>
                {"Any resemblance to real persons or events is used in a satirical context and should not be interpreted as a factual representation."}
              </li>
              <li>For complaints, concerns or removal requests, please contact the operator of this deployment.</li>
            </ul>
            <p className="legal-agree">
              {"By continuing, you acknowledge that this is a work of political satire and parody."}
            </p>
            <hr />
            <h3>व्यंग्य सूचना</h3>
            <p>
              {"यह खेल मनोरंजन और सामाजिक टिप्पणी के उद्देश्य से बनाया गया एक राजनीतिक व्यंग्य और पैरोडी है। इसमें दिखाए गए संवाद, परिस्थितियां और घटनाएं काल्पनिक एवं अतिरंजित हैं।"}
            </p>
            <p>
              {"सभी पात्रों के चित्रण और संवाद व्यंग्यात्मक हैं। इन्हें वास्तविक तथ्य या आरोप न समझें। यह खेल किसी राजनीतिक दल, नेता या सरकारी संस्था से संबद्ध नहीं है।"}
            </p>
            <p>
              {"इस खेल का उद्देश्य किसी भी प्रकार की नफरत फैलाना, किसी धर्म या समुदाय के साथ भेदभाव करना या किसी चुनाव को प्रभावित करना नहीं है।"}
            </p>
            <p>इसमें काल्पनिक कार्टून हिंसा और अतिरंजित लड़ाई दिखाई गई है। कृपया इसकी नकल वास्तविक जीवन में न करें।</p>
            <p>
              {"वास्तविक व्यक्तियों या घटनाओं से कोई भी समानता व्यंग्य के संदर्भ में है और इसे वास्तविक तथ्यों के रूप में न समझें।"}
            </p>
            <p>शिकायत, आपत्ति या सामग्री हटाने के अनुरोध के लिए हमसे संपर्क करें: the operator of this deployment.</p>
            <p className="legal-agree">आगे बढ़ने का अर्थ है कि आप समझते हैं कि यह एक व्यंग्यात्मक खेल है।</p>
          </div>
          <button id="legal-ok" type="button" className="ready">I UNDERSTAND · CONTINUE</button>
        </div>
      </div>
    </>
  );
}
