/**
 * Production roster: hide the stock fighters and keep every locally added
 * custom fighter (Deepam..Dhruv and anything later inserted into `r`).
 * Local dev hosts keep the full stock roster for testing.
 *
 * Stock IDs come from `deepamBaseRoster` (the rooms chunk's enabled base
 * list). Custom fighters are added to `r` via `r.splice(...)`, so removing
 * base IDs at runtime keeps future custom additions automatically visible.
 */
export function addProductionRoster(main,html,one){
  const localMarker = "document.documentElement.classList.add('dev-stages');";
  if(html.split(localMarker).length!==2) throw Error('Missing local host marker');
  html=one(html,
    '// Reveal the stage picker only on localhost / LAN dev hosts; never on the deployed site.',
    '// Localhost / LAN dev hosts get the stage picker and the full stock roster; production hides both.'
  );
  html=one(html,localMarker,"document.documentElement.classList.add('dev-stages', 'dev-roster');");
  html=one(html,
    '      body.online [data-stage="pcce"] { display:none }',
    '      /* Production roster shows only custom fighters (Deepam..Dhruv and later additions). */\n'+
    '      html:not(.dev-roster) #cs-roster .cs-later { display:none }\n'+
    '      /* Production hides dev-only UI controls: help, daily, install, styles, sign-in and the new-look chip. */\n'+
    '      html:not(.dev-roster) #cs-help-btn,\n'+
    '      html:not(.dev-roster) #daily-btn,\n'+
    '      html:not(.dev-roster) #select-install,\n'+
    '      html:not(.dev-roster) #coin-btn,\n'+
    '      html:not(.dev-roster) #account-btn,\n'+
    '      html:not(.dev-roster) #title-signin,\n'+
    '      html:not(.dev-roster) .style-chip { display:none !important }\n'+
    '      body.online [data-stage="pcce"] { display:none }'
  );

  // Build the production-filtered selection/daily/default pool right after the
  // custom splices, keeping the order Deepam..Dhruv (and future additions).
  main=one(main,
    ');import{$ as c,',
    ');const __fkProd=!document.documentElement.classList.contains(`dev-roster`);'+
    'if(__fkProd)for(let __i=r.length-1;__i>=0;--__i)deepamBaseRoster.includes(r[__i])&&r.splice(__i,1);'+
    'import{$ as c,'
  );

  // Keep the stock fallback pair only in local dev; production falls back to
  // the next custom fighter instead of modi/rahul.
  main=one(main,
    'var so=e=>e===`modi`?`rahul`:`modi`,',
    'var so=e=>{if(__fkProd&&r.length){let t=r.indexOf(e);return r[(t+1+r.length)%r.length]}return e===`modi`?`rahul`:`modi`},'
  );

  // Default 1P/CPU picks become the first two custom fighters in production.
  main=one(main,
    'var Rk=`title`,Y=`modi`,zk=so(Y),',
    'var Rk=`title`,Y=__fkProd?r[0]??`modi`:`modi`,zk=so(Y),'
  );
  main=one(main,
    'function WA(){Z&&Ta(Y)&&!kA.canPlayAs(Y).ok&&(Y=`modi`),',
    'function WA(){Z&&Ta(Y)&&!kA.canPlayAs(Y).ok&&(Y=__fkProd?r[0]??`modi`:`modi`),'
  );
  main=one(main,
    'kA.isUnlocked(Y)||(Y=`modi`);let e=vA();',
    'kA.isUnlocked(Y)||(Y=__fkProd?r[0]??`modi`:`modi`);let e=vA();'
  );

  // Arrow-key navigation must not append stock bosses/chapter-3 extras in production.
  main=one(main,
    'n=[...r,...xa.filter(e=>kA.isUnlocked(e))],i=[...MA(),...xa.filter(e=>kA.canFight(e).ok)];',
    'n=[...r,...(__fkProd?[]:xa.filter(e=>kA.isUnlocked(e)))],i=[...MA(),...(__fkProd?[]:xa.filter(e=>kA.canFight(e).ok))];'
  );

  // Preload/prewarm the actual initial pair (stock modi/rahul locally, first two customs in production).
  const preload='[`modi`,`rahul`].filter(e=>r.includes(e))';
  if(main.split(preload).length!==3) throw Error('Expected two initial preload lists');
  main=main.replaceAll(preload,'[Y,zk].filter(e=>r.includes(e))');

  return {main,html};
}
