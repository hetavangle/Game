/* Recovered game source. Shared bindings follow files.json order. */
import { chooseAttack as Km, attackDuration as qm } from "./attack-rules.js";
var Jm = {
    jab: [.2, .56, .95],
    cross: [.1, .37, .8],
    uppercut: [.15, .47, 1.2],
    palm: [1, 1.4, 2],
    lowjab: [.55, .9, 1.5],
    kick: [.25, .67, 1.4],
    highkick: [.25, .73, 1.5],
    roundhouse: [.5, 1, 1.9],
    spinback: [.3, .9, 1.9],
    flyingkick: [0, .37, 1.4],
    hurricane: [.46, .92, 1.8],
    sweep: [.35, .87, 1.6],
    sweep360: [.6, 1.3, 2.2],
    crescent: [.9, 1.33, 1.9],
    butterfly: [1.45, 1.97, 2.5],
    jabelbow: [.6, 1, 1.6],
    frontkick: [.55, .97, 1.5],
    jabcross: [.3, .67, 1.2],
    flipkick: [.75, 1.33, 2],
    snapkick2: [.3, .63, 1.2],
    thaiknee: [.3, .63, 1.2],
    elbowhead: [.4, .77, 1.3],
    stomp: [.5, .93, 1.5],
    hook: [.3, .63, 1.2],
    headbutt: [.45, .87, 1.5],
    dropkick: [.9, 1.4, 2.2],
    thrustkick: [.6, 1.03, 1.6],
    elbowupper: [.35, .7, 1.3],
    kneeupper: [1.3, 1.63, 2.2],
    mmaround: [.4, .83, 1.4],
    spinback2: [1.3, 1.83, 2.4],
    quadpunch: [.2, .5, 1.4],
    sidekick: [.3, .7, 1.3],
    eightpunch: [.9, 1.67, 2.45],
    spinflip: [1.3, 1.93, 2.6],
    twirl: [.85, 1.3, 1.95],
    longhook: [.25, .63, 1.2],
    pushkick: [.8, 1.27, 1.8],
    bodypunch: [.5, .9, 1.5],
    k_jab: [.1, .4, .9],
    k_jabcross: [.3, .7, 1.25],
    k_snapkick: [.8, 1.23, 1.8],
    k_flipupper: [2.2, 2.64, 3.2],
    k_roundhouse: [.55, 1, 1.6],
    k_spinback: [1.3, 1.83, 2.45],
    k_kneekick: [.45, .83, 1.35],
    k_sweep: [.4, .87, 1.5],
    k_flyknee: [1.15, 1.57, 2.15],
    k_alt2: [.3, .73, 1.3],
    k_longjab: [.15, .5, 1],
    k_alt1: [.25, .63, 1.15],
    m_bodyjab: [.05, .37, .85],
    m_bodyjab2: [.1, .43, .95],
    m_bencao: [.3, .67, 1.2],
    m_meialua: [.4, .83, 1.4],
    m_martelo: [.05, .43, 1],
    m_martelochau: [.8, 1.23, 1.85],
    m_pontera: [.3, .7, 1.25],
    m_chapeu: [.65, 1.1, 1.75],
    m_alt2: [1.5, 1.93, 2.5],
    m_martelo3: [.45, .87, 1.45],
    m_bodyjablong: [.3, .67, 1.2],
    m_alt1: [.3, .67, 1.2],
    g_jab: [.1, .43, .95],
    g_cross: [.3, .67, 1.2],
    g_sidekick: [.3, .67, 1.25],
    g_bigupper: [.1, .47, 1.05],
    g_spinkick: [.45, .9, 1.5],
    g_elbowstep: [.25, .63, 1.2],
    g_bodyjab: [.1, .47, 1],
    g_bodyhook: [.6, 1, 1.55],
    g_fourpunch: [.25, .63, 1.35],
    g_alt2: [.2, .6, 1.2],
    g_leadhook: [.1, .47, 1],
    g_elbow: [.15, .53, 1.1],
    g_jabcross: [.3, .67, 1.2],
    q_jab: [.05, .37, .85],
    q_hook: [.1, .43, .9],
    q_palmcombo: [1, 1.4, 2],
    q_bodyhook: [.5, .9, 1.45],
    q_sweep360: [.3, .67, 1.3],
    q_bodyjab: [.1, .47, .95],
    q_backsweep: [.25, .63, 1.2],
    q_frontsweep: [.45, .87, 1.45],
    q_solar: [.35, .73, 1.35],
    q_midjab: [.15, .5, 1],
    q_lowkick: [.2, .6, 1.15],
    q_alt1: [.1, .47, 1],
    q_midhook: [.15, .5, 1.05],
    bxjab: [.3, .53, .7],
    bxcross: [0, .2, .55],
    bxbody: [0, .22, .6],
    bxflurry: [.1, .93, 1.2],
    bigfront: [.3, .88, 1.35],
    spinkick: [.05, .9, 1.45],
    sbupper: [.05, .25, .55],
    sbcombo: [.05, .25, 1.05],
    spartankick: [.1, .62, 1.25],
    highkick2: [.15, .6, 1.4],
    flyingfist: [.05, .98, 1.45]
  };
function U(e, t) {
  let [n, r, i] = Jm[e.replace(/_m$/, ``)];
  return {
    clip: e,
    start: n,
    hit: r,
    end: i,
    open: t
  };
}
var Ym = [2.9, 5.9],
  fighterMoveClips = {
    modi: {
      stance: `guardbounce`,
      getup: Ym,
      strikes: {
        jab: U(`palm`, 1),
        cross: U(`jabelbow`),
        kick: U(`frontkick`),
        uppercut: U(`uppercut`),
        roundhouse: U(`crescent`),
        finisher: U(`butterfly`),
        lowJab: U(`lowjab`),
        sweep: U(`sweep360`),
        special1: U(`palm`, 1),
        special2: U(`flyingkick`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `finisher`
        }
      },
      combos: [{
        name: `Mann Ki Baat Palm`,
        inputs: `J, J, J`
      }, {
        name: `Lamba Bhashan Butterfly`,
        inputs: `J, J, K`
      }, {
        name: `Sunehre Din Crescent`,
        inputs: `J, K, K  or  K, K`
      }]
    },
    rahul: {
      stance: `guardbounce`,
      pace: 1.3,
      getup: Ym,
      strikes: {
        jab: U(`jabcross`),
        cross: U(`jab_m`),
        kick: U(`kick_m`),
        uppercut: U(`uppercut_m`),
        roundhouse: U(`highkick_m`),
        finisher: U(`hurricane_m`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360_m`),
        special1: U(`uppercut`),
        special2: U(`flipkick`),
        airPunch: U(`jab`),
        airKick: U(`highkick`),
        grab: U(`palm_m`, 1)
      },
      chains: {
        cross: {
          punch: `uppercut`,
          kick: `special2`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Bharat Jodo Uppercut`,
        inputs: `J, J, J`
      }, {
        name: `Yatra Flip Kick`,
        inputs: `J, J, K`
      }, {
        name: `Khata-Khat Hurricane`,
        inputs: `K, K`
      }]
    },
    didi: {
      stance: `stance`,
      pace: 1.35,
      getup: Ym,
      strikes: {
        jab: U(`palm_m`, 1),
        cross: U(`palm`, 1),
        kick: U(`snapkick2`),
        uppercut: U(`uppercut`, 1),
        roundhouse: U(`roundhouse_m`),
        finisher: U(`thaiknee`),
        lowJab: U(`lowjab`, 1),
        sweep: U(`stomp`),
        special1: U(`elbowhead`),
        special2: U(`kick_m`),
        airPunch: U(`cross_m`, 1),
        airKick: U(`kick_m`),
        grab: U(`palm_m`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `finisher`
        },
        lowJab: {
          punch: `special1`,
          kick: `sweep`
        }
      },
      combos: [{
        name: `Khela Hobe Elbow`,
        inputs: `J, J, J  or  ↓J, J`
      }, {
        name: `Didi Ka Ghutna`,
        inputs: `J, J, K`
      }, {
        name: `Thappad-Thappad Stomp`,
        inputs: `↓J, K`
      }]
    },
    trump: {
      stance: `stance`,
      pace: .7,
      getup: Ym,
      strikes: {
        jab: U(`cross_m`),
        cross: U(`hook`),
        kick: U(`kick_m`),
        uppercut: U(`uppercut`),
        roundhouse: U(`spinback`),
        finisher: U(`palm`, 1),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep`),
        special1: U(`headbutt`),
        special2: U(`dropkick`),
        airPunch: U(`cross`),
        airKick: U(`kick_m`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `special2`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Huge Headbutt`,
        inputs: `J, J, J`
      }, {
        name: `Dropkick Deal`,
        inputs: `J, J, K`
      }, {
        name: `Tremendous Shove`,
        inputs: `K, K`
      }]
    },
    yogi: {
      stance: `guardbounce`,
      pace: .65,
      getup: Ym,
      strikes: {
        jab: U(`cross`),
        cross: U(`cross_m`),
        kick: U(`thrustkick`),
        uppercut: U(`elbowupper`),
        roundhouse: U(`roundhouse`),
        finisher: U(`spinback`),
        lowJab: U(`lowjab`),
        sweep: U(`sweep360_m`),
        special1: U(`kneeupper`),
        special2: U(`roundhouse_m`),
        airPunch: U(`jab_m`),
        airKick: U(`highkick_m`),
        grab: U(`cross`, 1)
      },
      chains: {
        cross: {
          punch: `uppercut`,
          kick: `special1`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Bulldozer Elbow`,
        inputs: `J, J, J`
      }, {
        name: `Akhada Knee`,
        inputs: `J, J, K`
      }, {
        name: `Ram Kick Spinback`,
        inputs: `K, K`
      }]
    },
    ravi: {
      stance: `stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm_m`, 1),
        kick: U(`highkick`),
        uppercut: U(`uppercut`),
        roundhouse: U(`twirl`),
        finisher: U(`spinflip`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`eightpunch`),
        special2: U(`hurricane`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Aath Mukke Dhishoom`,
        inputs: `J, J, J`
      }, {
        name: `Hero Twirl`,
        inputs: `J, J, K`
      }, {
        name: `Climax Flip Kick`,
        inputs: `K, K`
      }, {
        name: `Hurricane Entry`,
        inputs: `→K`
      }]
    },
    lalu: {
      stance: `guardbounce`,
      pace: .85,
      getup: Ym,
      strikes: {
        jab: U(`cross_m`),
        cross: U(`longhook`),
        kick: U(`pushkick`),
        uppercut: U(`uppercut_m`),
        roundhouse: U(`spinback`),
        finisher: U(`spinback_m`),
        lowJab: U(`bodypunch`),
        sweep: U(`sweep`),
        special1: U(`palm_m`, 1),
        special2: U(`roundhouse`),
        airPunch: U(`jab`),
        airKick: U(`kick_m`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `uppercut`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Lathi Charge Uppercut`,
        inputs: `J, J, J`
      }, {
        name: `Gaadi Spin Kick`,
        inputs: `J, J, K`
      }, {
        name: `Dhakka Push-Spin`,
        inputs: `K, K`
      }]
    },
    nitin: {
      stance: `guardbounce`,
      getup: Ym,
      strikes: {
        jab: U(`jab_m`),
        cross: U(`cross_m`),
        kick: U(`mmaround`),
        uppercut: U(`uppercut`),
        roundhouse: U(`spinback_m`),
        finisher: U(`spinback2`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`quadpunch`),
        special2: U(`sidekick`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`jab_m`)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `finisher`
        },
        kick: {
          kick: `special2`
        }
      },
      combos: [{
        name: `Four-Lane Punches`,
        inputs: `J, J, J`
      }, {
        name: `Expressway Spin Kick`,
        inputs: `J, J, K`
      }, {
        name: `Toll Barrier Kick`,
        inputs: `K, K`
      }]
    },
    putin: {
      stance: `stance`,
      pace: .8,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm`, 1),
        kick: U(`pushkick`),
        uppercut: U(`elbowupper`),
        roundhouse: U(`sidekick`),
        finisher: U(`kneeupper`),
        lowJab: U(`bodypunch`),
        sweep: U(`sweep`),
        special1: U(`palm_m`, 1),
        special2: U(`thrustkick`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `finisher`
        },
        kick: {
          kick: `special2`
        }
      },
      combos: [{
        name: `Bear Hug Palms`,
        inputs: `J, J, J`
      }, {
        name: `Clinch Knee`,
        inputs: `J, J, K`
      }, {
        name: `Horseback Kick`,
        inputs: `K, K`
      }, {
        name: `Ippon Throw`,
        inputs: `I (grab)`
      }]
    },
    kim_jong_un: {
      stance: `k_stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`k_jab`),
        cross: U(`k_jabcross`),
        kick: U(`k_snapkick`),
        uppercut: U(`k_flipupper`),
        roundhouse: U(`k_roundhouse`),
        finisher: U(`k_spinback`),
        lowJab: U(`k_kneekick`),
        sweep: U(`k_sweep`),
        special1: U(`k_flyknee`),
        special2: U(`k_alt2`),
        airPunch: U(`k_longjab`),
        airKick: U(`k_alt1`),
        grab: U(`k_longjab`, 1)
      },
      chains: {
        cross: {
          punch: `uppercut`,
          kick: `special1`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Supreme Flip Uppercut`,
        inputs: `J, J, J`
      }, {
        name: `Juche Knee-Punch`,
        inputs: `J, J, K`
      }, {
        name: `Rocket Spin Kick`,
        inputs: `K, K`
      }]
    },
    melodi: {
      stance: `m_ginga`,
      getup: Ym,
      strikes: {
        jab: U(`m_bodyjab`),
        cross: U(`m_bodyjab2`),
        kick: U(`m_bencao`),
        uppercut: U(`m_meialua`),
        roundhouse: U(`m_martelo`),
        finisher: U(`m_martelochau`),
        lowJab: U(`m_pontera`),
        sweep: U(`m_chapeu`),
        special1: U(`m_alt2`),
        special2: U(`m_martelo3`),
        airPunch: U(`m_bodyjablong`),
        airKick: U(`m_alt1`),
        grab: U(`m_bodyjab`, 1)
      },
      chains: {
        cross: {
          punch: `special2`,
          kick: `finisher`
        },
        kick: {
          kick: `special1`
        }
      },
      combos: [{
        name: `Martelo Melody`,
        inputs: `J, J, J`
      }, {
        name: `Viral Ground Hammer`,
        inputs: `J, J, K`
      }, {
        name: `Ciao Queixada`,
        inputs: `K, K`
      }]
    },
    hitler: {
      stance: `g_stance`,
      pace: .9,
      getup: Ym,
      strikes: {
        jab: U(`g_jab`),
        cross: U(`g_cross`),
        kick: U(`g_sidekick`),
        uppercut: U(`g_bigupper`),
        roundhouse: U(`g_spinkick`),
        finisher: U(`g_elbowstep`),
        lowJab: U(`g_bodyjab`),
        sweep: U(`g_bodyhook`),
        special1: U(`g_fourpunch`),
        special2: U(`g_alt2`),
        airPunch: U(`g_leadhook`),
        airKick: U(`g_elbow`),
        grab: U(`g_jabcross`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `special2`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Four-Fist Lockdown`,
        inputs: `J, J, J`
      }, {
        name: `Cross Elbow Crash`,
        inputs: `J, J, K`
      }, {
        name: `Vault Kick To Elbow`,
        inputs: `K, K`
      }]
    },
    queen_elizabeth: {
      stance: `q_stance`,
      pace: .8,
      getup: Ym,
      strikes: {
        jab: U(`q_jab`),
        cross: U(`q_hook`),
        kick: U(`q_lowkick`),
        uppercut: U(`q_palmcombo`, 1),
        roundhouse: U(`q_bodyhook`),
        finisher: U(`q_sweep360`),
        lowJab: U(`q_bodyjab`),
        sweep: U(`q_backsweep`),
        special1: U(`q_frontsweep`),
        special2: U(`q_solar`),
        airPunch: U(`q_midjab`),
        airKick: U(`q_midhook`),
        grab: U(`q_alt1`, 1)
      },
      chains: {
        cross: {
          punch: `uppercut`,
          kick: `special1`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Royal Palm Decree`,
        inputs: `J, J, J`
      }, {
        name: `Crown Sweep`,
        inputs: `J, J, K`
      }, {
        name: `Jubilee Spin Sweep`,
        inputs: `K, K`
      }]
    },
    amit: {
      stance: `rhguard`,
      pace: .9,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`elbowhead`),
        kick: U(`pushkick`),
        uppercut: U(`elbowupper`),
        roundhouse: U(`roundhouse`),
        finisher: U(`spinkick`),
        lowJab: U(`sbupper`),
        sweep: U(`sweep360`),
        special1: U(`sbcombo`),
        special2: U(`sidekick`),
        airPunch: U(`cross`),
        airKick: U(`sidekick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          kick: `special2`
        },
        lowJab: {
          punch: `special1`
        }
      },
      combos: [{
        name: `Masterstroke Elbow`,
        inputs: `J, J, J`
      }, {
        name: `Border Seal Kick`,
        inputs: `J, J, K`
      }, {
        name: `Saam Daam Dand Bhed`,
        inputs: `↓J, J`
      }]
    },
    dhruv: {
      stance: `bxguard`,
      getup: Ym,
      strikes: {
        jab: U(`bxjab`),
        cross: U(`bxcross`),
        kick: U(`bigfront`),
        uppercut: U(`uppercut`),
        roundhouse: U(`crescent`),
        finisher: U(`flipkick`),
        lowJab: U(`bxbody`),
        sweep: U(`sweep`),
        special1: U(`bxflurry`),
        special2: U(`flyingkick`),
        airPunch: U(`bxjab`),
        airKick: U(`highkick`),
        grab: U(`bxcross`)
      },
      chains: {
        kick: {
          kick: `special2`
        },
        lowJab: {
          punch: `special1`
        }
      },
      combos: [{
        name: `Flip The Narrative`,
        inputs: `J, J, K`
      }, {
        name: `Viral Flying Kick`,
        inputs: `K, K  or  J, K, K`
      }, {
        name: `Bullet Points`,
        inputs: `↓J, J`
      }]
    },
    akhilesh: {
      stance: `guardbounce`,
      pace: .85,
      getup: Ym,
      strikes: {
        jab: U(`jab_m`),
        cross: U(`longhook`),
        kick: U(`frontkick`),
        uppercut: U(`elbowupper`),
        roundhouse: U(`mmaround`),
        finisher: U(`dropkick`),
        lowJab: U(`bodypunch`),
        sweep: U(`sweep`),
        special1: U(`headbutt`),
        special2: U(`thrustkick`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`cross`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `special2`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Akhada Takkar`,
        inputs: `J, J, J`
      }, {
        name: `Rally Thrust Kick`,
        inputs: `J, J, K`
      }, {
        name: `Double-Pedal Dropkick`,
        inputs: `K, K`
      }]
    },
    vijay: {
      stance: `stance`,
      getup: Ym,
      strikes: {
        jab: U(`jabcross_m`),
        cross: U(`hook`),
        kick: U(`snapkick2`),
        uppercut: U(`uppercut`),
        roundhouse: U(`crescent_m`),
        finisher: U(`butterfly`),
        lowJab: U(`lowjab`),
        sweep: U(`q_sweep360`),
        special1: U(`quadpunch`),
        special2: U(`hurricane_m`),
        airPunch: U(`jab`),
        airKick: U(`highkick`),
        grab: U(`hook`, 1)
      },
      chains: {
        cross: {
          punch: `special1`
        },
        kick: {
          kick: `special2`
        }
      },
      combos: [{
        name: `Housefull Flurry`,
        inputs: `J, J, J`
      }, {
        name: `Climax Butterfly`,
        inputs: `J, J, K`
      }, {
        name: `Blockbuster Hurricane`,
        inputs: `K, K`
      }]
    },
    amitabh: {
      stance: `stance`,
      pace: .9,
      getup: Ym,
      strikes: {
        jab: U(`g_jab`),
        cross: U(`g_cross`),
        kick: U(`pushkick`),
        uppercut: U(`g_bigupper`),
        roundhouse: U(`k_roundhouse`),
        finisher: U(`g_fourpunch`),
        lowJab: U(`q_bodyhook`),
        sweep: U(`k_sweep`),
        special1: U(`longhook_m`),
        special2: U(`k_spinback`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`g_cross`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `special2`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Angry Haymaker`,
        inputs: `J, J, J`
      }, {
        name: `Jackpot Spin Kick`,
        inputs: `J, J, K`
      }, {
        name: `Dhishoom Dhishoom`,
        inputs: `K, K`
      }]
    },
    samay: {
      stance: `guardbounce`,
      pace: 1.05,
      getup: Ym,
      strikes: {
        jab: U(`q_jab`),
        cross: U(`k_jabcross`),
        kick: U(`spartankick`),
        uppercut: U(`sbupper`),
        roundhouse: U(`highkick2`),
        finisher: U(`q_palmcombo`),
        lowJab: U(`m_bodyjab`),
        sweep: U(`q_frontsweep`),
        special1: U(`k_flipupper`),
        special2: U(`flyingfist`),
        airPunch: U(`jab`),
        airKick: U(`highkick`),
        grab: U(`k_jabcross`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `special2`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Ghoda Flip`,
        inputs: `J, J, J`
      }, {
        name: `Rapid-Chess Kick`,
        inputs: `J, J, K`
      }, {
        name: `Blitz Barrage`,
        inputs: `K, K`
      }]
    },
    deepam_schoolboy: {
      stance: `stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm_m`, 1),
        kick: U(`pushkick`),
        uppercut: U(`g_bigupper`),
        roundhouse: U(`twirl`),
        finisher: U(`spinflip`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`eightpunch`),
        special2: U(`hurricane`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Rapid Roll Call`,
        inputs: `J, J, J`
      }, {
        name: `Hallway Spin`,
        inputs: `J, J, K`
      }, {
        name: `Final Bell Flip`,
        inputs: `K, K`
      }, {
        name: `Recess Rush`,
        inputs: `→K`
      }]
    },
    shade: {
      "stance": "stance",
      "pace": 1,
      "getup": [2.9, 5.9],
      "strikes": {
        "jab": {
          "clip": "flicker",
          "start": 0,
          "hit": 0.105,
          "end": 0.32,
          "open": 0
        },
        "cross": {
          "clip": "blind_side",
          "start": 0,
          "hit": 0.12,
          "end": 0.38,
          "open": 0
        },
        "kick": {
          "clip": "piston_heel",
          "start": 0,
          "hit": 0.165,
          "end": 0.49,
          "open": 0
        },
        "uppercut": {
          "clip": "moonrise",
          "start": 0,
          "hit": 0.18,
          "end": 0.56,
          "open": 0
        },
        "roundhouse": {
          "clip": "halo_kick",
          "start": 0,
          "hit": 0.208,
          "end": 0.66,
          "open": 0
        },
        "finisher": {
          "clip": "breaker_heel",
          "start": 0,
          "hit": 0.19,
          "end": 0.6,
          "open": 0
        },
        "lowJab": {
          "clip": "underpass",
          "start": 0,
          "hit": 0.11,
          "end": 0.35,
          "open": 0
        },
        "sweep": {
          "clip": "ankle_reap",
          "start": 0,
          "hit": 0.2,
          "end": 0.67,
          "open": 0
        },
        "special1": {
          "clip": "razor_elbow",
          "start": 0,
          "hit": 0.236,
          "end": 0.68,
          "open": 0
        },
        "special2": {
          "clip": "vault_knee",
          "start": 0,
          "hit": 0.265,
          "end": 0.73,
          "open": 0
        },
        "airPunch": {
          "clip": "dive_hammer",
          "start": 0,
          "hit": 0.088,
          "end": 0.33,
          "open": 0
        },
        "airKick": {
          "clip": "falling_star",
          "start": 0,
          "hit": 0.133,
          "end": 0.43,
          "open": 0
        },
        "grab": {
          "clip": "vice_grip",
          "start": 0,
          "hit": 0.12,
          "end": 0.47,
          "open": 1
        }
      },
      "chains": {
        "cross": {
          "punch": "special1",
          "kick": "roundhouse"
        },
        "kick": {
          "kick": "finisher"
        }
      },
      "combos": [{
        "name": "Razor Elbow",
        "inputs": "J, J, J"
      }, {
        "name": "Halo Kick",
        "inputs": "J, J, K"
      }, {
        "name": "Breaker Heel",
        "inputs": "K, K"
      }, {
        "name": "Vault Knee",
        "inputs": "→K"
      }]
    },
    hetav: {
      stance: `stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm_m`, 1),
        kick: U(`g_bigupper`),
        uppercut: U(`g_bigupper`),
        roundhouse: U(`twirl`),
        finisher: U(`spinflip`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`eightpunch`),
        special2: U(`hurricane`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Phone Flash`,
        inputs: `J, J, J`
      }, {
        name: `Flip Screen`,
        inputs: `J, J, K`
      }, {
        name: `Headline Kick`,
        inputs: `K, K`
      }, {
        name: `Refresh Combo`,
        inputs: `→K`
      }]
    },
    kenneth: {
      stance: `stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm_m`, 1),
        kick: U(`highkick`),
        uppercut: U(`uppercut`),
        roundhouse: U(`twirl`),
        finisher: U(`spinflip`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`eightpunch`),
        special2: U(`hurricane`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Aath Mukke Dhishoom`,
        inputs: `J, J, J`
      }, {
        name: `Hero Twirl`,
        inputs: `J, J, K`
      }, {
        name: `Climax Flip Kick`,
        inputs: `K, K`
      }, {
        name: `Hurricane Entry`,
        inputs: `→K`
      }]
    },
    abhishek: {
      stance: `stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm_m`, 1),
        kick: U(`highkick`),
        uppercut: U(`uppercut`),
        roundhouse: U(`twirl`),
        finisher: U(`spinflip`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`eightpunch`),
        special2: U(`hurricane`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Aath Mukke Dhishoom`,
        inputs: `J, J, J`
      }, {
        name: `Hero Twirl`,
        inputs: `J, J, K`
      }, {
        name: `Climax Flip Kick`,
        inputs: `K, K`
      }, {
        name: `Hurricane Entry`,
        inputs: `→K`
      }]
    },
    aryan: {
      stance: `stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm_m`, 1),
        kick: U(`highkick`),
        uppercut: U(`uppercut`),
        roundhouse: U(`twirl`),
        finisher: U(`spinflip`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`eightpunch`),
        special2: U(`hurricane`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Aath Mukke Dhishoom`,
        inputs: `J, J, J`
      }, {
        name: `Hero Twirl`,
        inputs: `J, J, K`
      }, {
        name: `Climax Flip Kick`,
        inputs: `K, K`
      }, {
        name: `Hurricane Entry`,
        inputs: `→K`
      }]
    },
    tushar: {
      stance: `stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm_m`, 1),
        kick: U(`highkick`),
        uppercut: U(`uppercut`),
        roundhouse: U(`twirl`),
        finisher: U(`spinflip`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`eightpunch`),
        special2: U(`hurricane`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Aath Mukke Dhishoom`,
        inputs: `J, J, J`
      }, {
        name: `Hero Twirl`,
        inputs: `J, J, K`
      }, {
        name: `Climax Flip Kick`,
        inputs: `K, K`
      }, {
        name: `Hurricane Entry`,
        inputs: `→K`
      }]
    },
    dwayne: {
      stance: `stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm_m`, 1),
        kick: U(`highkick`),
        uppercut: U(`uppercut`),
        roundhouse: U(`twirl`),
        finisher: U(`spinflip`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`eightpunch`),
        special2: U(`hurricane`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Aath Mukke Dhishoom`,
        inputs: `J, J, J`
      }, {
        name: `Hero Twirl`,
        inputs: `J, J, K`
      }, {
        name: `Climax Flip Kick`,
        inputs: `K, K`
      }, {
        name: `Hurricane Entry`,
        inputs: `→K`
      }]
    },
    dhruv_singer: {
      stance: `stance`,
      pace: 1.1,
      getup: Ym,
      strikes: {
        jab: U(`jab`),
        cross: U(`palm_m`, 1),
        kick: U(`highkick`),
        uppercut: U(`uppercut`),
        roundhouse: U(`twirl`),
        finisher: U(`spinflip`),
        lowJab: U(`lowjab_m`),
        sweep: U(`sweep360`),
        special1: U(`eightpunch`),
        special2: U(`hurricane`),
        airPunch: U(`cross`),
        airKick: U(`kick`),
        grab: U(`palm`, 1)
      },
      chains: {
        cross: {
          punch: `special1`,
          kick: `roundhouse`
        },
        kick: {
          kick: `finisher`
        }
      },
      combos: [{
        name: `Aath Mukke Dhishoom`,
        inputs: `J, J, J`
      }, {
        name: `Hero Twirl`,
        inputs: `J, J, K`
      }, {
        name: `Climax Flip Kick`,
        inputs: `K, K`
      }, {
        name: `Hurricane Entry`,
        inputs: `→K`
      }]
    }
  },
  fighterHitTimings = {
    modi: {
      jab: [.72, 1.57, 1.41],
      cross: [.59, 1.53, .97],
      kick: [.94, .93, 1.16],
      uppercut: [.67, 1.32, .46],
      roundhouse: [1.05, 1.33, 1.34],
      finisher: [.58, .96, 2.26],
      lowJab: [.44, .99, .82],
      sweep: [1, .77, 1.34],
      special1: [.72, 1.57, 1.41],
      special2: [.94, 1.62, .44],
      airPunch: [.75, 1.34, .37],
      airKick: [.75, 1.34, .66]
    },
    rahul: {
      jab: [.67, 1.08, .67],
      cross: [.77, 1.39, .57],
      kick: [.89, 1.34, .62],
      uppercut: [.56, 1.46, 1.02],
      roundhouse: [.85, 1.5, .56],
      finisher: [1.06, 1.16, .87],
      lowJab: [.45, 1.2, .89],
      sweep: [.97, .81, 1.44],
      special1: [.67, 1.31, .46],
      special2: [.92, 1.18, 1.32],
      airPunch: [.64, 1.39, .57],
      airKick: [.93, 1.54, .69]
    },
    didi: {
      jab: [.58, 1.37, 1.77],
      cross: [.61, 1.32, 1.41],
      kick: [.75, .83, .67],
      uppercut: [.57, 1.11, .46],
      roundhouse: [.79, 1.15, 1.07],
      finisher: [.33, 1, .84],
      lowJab: [.38, .83, .82],
      sweep: [.5, .1, .71],
      special1: [.49, 1.1, .74],
      special2: [.75, 1.13, .62],
      airPunch: [.55, 1.14, .34],
      airKick: [.75, 1.13, .62]
    },
    trump: {
      jab: [.64, 1.4, .34],
      cross: [.48, 1.16, .77],
      kick: [1.08, 1.39, .66],
      uppercut: [.6, 1.34, .46],
      roundhouse: [1, 1.68, .94],
      finisher: [.62, 1.68, 1.41],
      lowJab: [.43, 1.29, .92],
      sweep: [.92, .09, .89],
      special1: [.48, 1.32, .82],
      special2: [.88, 1.35, 1.37],
      airPunch: [.68, 1.39, .37],
      airKick: [1.08, 1.39, .66]
    },
    yogi: {
      jab: [.74, 1.2, .34],
      cross: [.65, 1.2, .34],
      kick: [.77, .91, 1.04],
      uppercut: [.61, 1.31, .62],
      roundhouse: [.95, 1.1, .97],
      finisher: [.86, 1.4, .91],
      lowJab: [.42, .98, .86],
      sweep: [.94, .79, 1.44],
      special1: [.39, .46, 1.34],
      special2: [.9, 1.33, 1.07],
      airPunch: [.78, 1.23, .57],
      airKick: [.83, 1.46, .56]
    },
    nitin: {
      jab: [.89, 1.39, .54],
      cross: [.84, 1.25, .34],
      kick: [1.02, 1.57, .77],
      uppercut: [.77, 1.19, .46],
      roundhouse: [.84, 1.42, 1.04],
      finisher: [1.12, 1.38, 1.84],
      lowJab: [.6, 1.09, .89],
      sweep: [1.09, .67, 1.34],
      special1: [.73, 1.46, 1.17],
      special2: [.97, 1.29, .71],
      airPunch: [.9, 1.25, .34],
      airKick: [.78, 1.27, .69]
    },
    ravi: {
      jab: [.73, 1.28, .57],
      cross: [.72, 1.49, 1.77],
      kick: [.82, 1.38, .76],
      uppercut: [.72, 1.07, .46],
      roundhouse: [.92, .61, 1.69],
      finisher: [.91, 1.26, 1.94],
      lowJab: [.53, 1.07, .92],
      sweep: [.94, .57, 1.34],
      special1: [.69, 1.18, 1.64],
      special2: [.75, 1.41, .5],
      airPunch: [.82, 1.13, .37],
      airKick: [.67, .95, .32]
    },
    lalu: {
      jab: [.76, 1.02, .34],
      cross: [.73, 1.11, .59],
      kick: [.86, .93, 1.27],
      uppercut: [.64, 1.28, .99],
      roundhouse: [.76, 1.43, .94],
      finisher: [.73, 1.36, 1.04],
      lowJab: [.6, .54, 1.04],
      sweep: [.75, .12, .89],
      special1: [.75, 1.38, 1.77],
      special2: [.92, .83, .94],
      airPunch: [.74, 1.17, .57],
      airKick: [.84, 1.18, .66]
    },
    mbapu: {
      jab: [.78, 1.42, .61],
      cross: [.85, 1.3, .37],
      kick: [.8, 1.24, .69],
      uppercut: [.72, 1.22, .49],
      roundhouse: [1.04, 1.05, 1.01],
      finisher: [1, 1.5, .97],
      lowJab: [.48, 1, .89],
      sweep: [.75, .03, .92],
      special1: [.79, 1.65, 1.44],
      special2: [.95, 1.57, .47],
      airPunch: [.85, 1.3, .37],
      airKick: [1.1, 1.14, 1.44]
    },
    putin: {
      jab: [.75, 1.37, .57],
      cross: [.77, 1.59, 1.41],
      kick: [.97, 1, 1.27],
      uppercut: [.68, 1.46, .62],
      roundhouse: [.94, 1.32, .71],
      finisher: [.39, .47, 1.34],
      lowJab: [.6, .55, 1.21],
      sweep: [.8, .08, .89],
      special1: [.75, 1.6, 1.77],
      special2: [.89, .99, 1.04],
      airPunch: [.83, 1.25, .37],
      airKick: [.8, 1.28, .69]
    },
    kim_jong_un: {
      jab: [.75, 1.52, .41],
      cross: [.77, 1.36, .44],
      kick: [.98, .7, .91],
      uppercut: [.8, 1.09, 2.67],
      roundhouse: [1.04, .93, .96],
      finisher: [1.05, 1.34, 1.81],
      lowJab: [.6, .9, .79],
      sweep: [.82, .17, .87],
      special1: [.91, 2.01, 1.29],
      special2: [.97, 1.46, .71],
      airPunch: [.81, 1.42, .49],
      airKick: [.81, .96, .76]
    },
    melodi: {
      jab: [.52, .95, .36],
      cross: [.65, 1.07, .41],
      kick: [.85, 1.34, .67],
      uppercut: [1, 1.16, .87],
      roundhouse: [.87, 1.42, .42],
      finisher: [.9, 1.23, 1.17],
      lowJab: [.81, 1.05, .67],
      sweep: [.75, 1.31, 1.49],
      special1: [.91, .99, 2.17],
      special2: [.92, 1.3, .86],
      airPunch: [.66, .96, .41],
      airKick: [.91, 1.42, .51]
    },
    hitler: {
      jab: [.76, .91, .41],
      cross: [.84, .92, .67],
      kick: [.77, .69, .97],
      uppercut: [.73, 1.26, .47],
      roundhouse: [.93, 1.53, .92],
      finisher: [.62, 1.07, .62],
      lowJab: [.69, .82, .47],
      sweep: [.61, .51, .97],
      special1: [.83, 1.48, .62],
      special2: [.56, 1.35, .74],
      airPunch: [.7, 1.32, .44],
      airKick: [.58, 1.2, .36]
    },
    queen_elizabeth: {
      jab: [.68, 1.51, .36],
      cross: [.6, 1.4, .34],
      kick: [.88, .46, .61],
      uppercut: [.78, 1.7, 1.41],
      roundhouse: [.52, .9, .84],
      finisher: [.66, .05, 1.01],
      lowJab: [.71, 1.1, .44],
      sweep: [.7, .03, 1.02],
      special1: [.73, .03, .89],
      special2: [.93, 1.1, .72],
      airPunch: [.72, .93, .49],
      airKick: [.86, 1.43, .46]
    },
    amit: {
      jab: [.8, 1.25, .57],
      cross: [.63, 1.21, .74],
      kick: [.91, .9, 1.27],
      uppercut: [.69, 1.34, .62],
      roundhouse: [1, .98, .97],
      finisher: [.98, .8, .89],
      lowJab: [.66, 1.06, .19],
      sweep: [1.04, .64, 1.34],
      special1: [.83, 1.24, .46],
      special2: [.91, 1.21, .71],
      airPunch: [.82, 1.13, .34],
      airKick: [.91, 1.21, .71]
    },
    dhruv: {
      jab: [.62, 1.33, .51],
      cross: [.81, 1.27, .21],
      kick: [.89, .96, .87],
      uppercut: [.66, 1.19, .46],
      roundhouse: [1.09, 1.41, 1.34],
      finisher: [1.01, 1.23, 1.32],
      lowJab: [.65, 1.19, .27],
      sweep: [.81, .09, .89],
      special1: [.69, 1.39, .44],
      special2: [.99, 1.68, .44],
      airPunch: [.62, 1.33, .51],
      airKick: [1.02, 1.6, .69]
    },
    akhilesh: {
      jab: [.71, 1.29, .57],
      cross: [.64, 1.26, .59],
      kick: [.88, .92, 1.16],
      uppercut: [.57, 1.39, .62],
      roundhouse: [1.01, 1.5, .77],
      finisher: [.78, 1.17, 1.37],
      lowJab: [.5, .64, 1.07],
      sweep: [.74, .05, .89],
      special1: [.45, 1.22, .82],
      special2: [.88, .99, 1.04],
      airPunch: [.71, 1.21, .34],
      airKick: [.77, 1.22, .69]
    },
    vijay: {
      jab: [.66, .95, .64],
      cross: [.53, 1.04, .74],
      kick: [.93, 1.08, .67],
      uppercut: [.74, 1.15, .46],
      roundhouse: [1.05, 1.24, 1.31],
      finisher: [.63, .95, 2.26],
      lowJab: [.46, .95, .86],
      sweep: [.81, .09, 1.01],
      special1: [.69, 1.35, .51],
      special2: [1.13, 1.23, 1.33],
      airPunch: [.82, 1.36, .57],
      airKick: [1.06, 1.58, .69]
    },
    amitabh: {
      jab: [.74, 1.19, .41],
      cross: [.88, 1.22, .67],
      kick: [1.02, 1.03, 1.27],
      uppercut: [.75, 1.09, .44],
      roundhouse: [1.09, 1.03, .96],
      finisher: [.75, 1.79, .62],
      lowJab: [.53, 1.03, .84],
      sweep: [.83, .16, .87],
      special1: [.84, 1.58, .66],
      special2: [1.15, 1.45, 1.84],
      airPunch: [.9, 1.4, .37],
      airKick: [.84, 1.36, .69]
    },
    samay: {
      jab: [.69, 1.51, .36],
      cross: [.79, 1.4, .44],
      kick: [.91, 1.09, .74],
      uppercut: [.74, 1.23, .19],
      roundhouse: [.9, 1.74, .59],
      finisher: [.84, 1.7, 1.41],
      lowJab: [.66, 1.14, .36],
      sweep: [.84, .08, .89],
      special1: [.81, 1.53, 2.94],
      special2: [.89, 1.76, .99],
      airPunch: [.82, 1.47, .57],
      airKick: [1.05, 1.56, .69]
    },
    deepam_schoolboy: {
      jab: [.73, 1.28, .57],
      cross: [.72, 1.49, 1.77],
      kick: [1.02, 1.03, 1.27],
      uppercut: [.75, 1.09, .44],
      roundhouse: [.92, .61, 1.69],
      finisher: [.91, 1.26, 1.94],
      lowJab: [.53, 1.07, .92],
      sweep: [.94, .57, 1.34],
      special1: [.69, 1.18, 1.64],
      special2: [.75, 1.41, .5],
      airPunch: [.82, 1.13, .37],
      airKick: [.67, .95, .32]
    },
    shade: {
      "jab": [0.74, 1.41, 0.105],
      "cross": [0.77, 1.32, 0.12],
      "kick": [0.94, 1.13, 0.165],
      "uppercut": [0.69, 1.39, 0.18],
      "roundhouse": [0.99, 1.48, 0.208],
      "finisher": [1.05, 1.06, 0.19],
      "lowJab": [0.75, 0.88, 0.11],
      "sweep": [0.94, 0.24, 0.2],
      "special1": [0.71, 1.39, 0.236],
      "special2": [0.74, 1.29, 0.265],
      "airPunch": [0.73, 1.12, 0.088],
      "airKick": [0.93, 0.65, 0.133]
    },
    hetav: {
      jab: [.73, 1.28, .57],
      cross: [.72, 1.49, 1.77],
      kick: [.75, 1.09, .44],
      uppercut: [.75, 1.09, .44],
      roundhouse: [.92, .61, 1.69],
      finisher: [.91, 1.26, 1.94],
      lowJab: [.53, 1.07, .92],
      sweep: [.94, .57, 1.34],
      special1: [.69, 1.18, 1.64],
      special2: [.75, 1.41, .5],
      airPunch: [.82, 1.13, .37],
      airKick: [.67, .95, .32]
    },
    kenneth: {
      jab: [.73, 1.28, .57],
      cross: [.72, 1.49, 1.77],
      kick: [.82, 1.38, .76],
      uppercut: [.72, 1.07, .46],
      roundhouse: [.92, .61, 1.69],
      finisher: [.91, 1.26, 1.94],
      lowJab: [.53, 1.07, .92],
      sweep: [.94, .57, 1.34],
      special1: [.69, 1.18, 1.64],
      special2: [.75, 1.41, .5],
      airPunch: [.82, 1.13, .37],
      airKick: [.67, .95, .32]
    },
    abhishek: {
      jab: [.73, 1.28, .57],
      cross: [.72, 1.49, 1.77],
      kick: [.82, 1.38, .76],
      uppercut: [.72, 1.07, .46],
      roundhouse: [.92, .61, 1.69],
      finisher: [.91, 1.26, 1.94],
      lowJab: [.53, 1.07, .92],
      sweep: [.94, .57, 1.34],
      special1: [.69, 1.18, 1.64],
      special2: [.75, 1.41, .5],
      airPunch: [.82, 1.13, .37],
      airKick: [.67, .95, .32]
    },
    aryan: {
      jab: [.73, 1.28, .57],
      cross: [.72, 1.49, 1.77],
      kick: [.82, 1.38, .76],
      uppercut: [.72, 1.07, .46],
      roundhouse: [.92, .61, 1.69],
      finisher: [.91, 1.26, 1.94],
      lowJab: [.53, 1.07, .92],
      sweep: [.94, .57, 1.34],
      special1: [.69, 1.18, 1.64],
      special2: [.75, 1.41, .5],
      airPunch: [.82, 1.13, .37],
      airKick: [.67, .95, .32]
    },
    tushar: {
      jab: [.73, 1.28, .57],
      cross: [.72, 1.49, 1.77],
      kick: [.82, 1.38, .76],
      uppercut: [.72, 1.07, .46],
      roundhouse: [.92, .61, 1.69],
      finisher: [.91, 1.26, 1.94],
      lowJab: [.53, 1.07, .92],
      sweep: [.94, .57, 1.34],
      special1: [.69, 1.18, 1.64],
      special2: [.75, 1.41, .5],
      airPunch: [.82, 1.13, .37],
      airKick: [.67, .95, .32]
    },
    dwayne: {
      jab: [.73, 1.28, .57],
      cross: [.72, 1.49, 1.77],
      kick: [.82, 1.38, .76],
      uppercut: [.72, 1.07, .46],
      roundhouse: [.92, .61, 1.69],
      finisher: [.91, 1.26, 1.94],
      lowJab: [.53, 1.07, .92],
      sweep: [.94, .57, 1.34],
      special1: [.69, 1.18, 1.64],
      special2: [.75, 1.41, .5],
      airPunch: [.82, 1.13, .37],
      airKick: [.67, .95, .32]
    },
    dhruv_singer: {
      jab: [.73, 1.28, .57],
      cross: [.72, 1.49, 1.77],
      kick: [.82, 1.38, .76],
      uppercut: [.72, 1.07, .46],
      roundhouse: [.92, .61, 1.69],
      finisher: [.91, 1.26, 1.94],
      lowJab: [.53, 1.07, .92],
      sweep: [.94, .57, 1.34],
      special1: [.69, 1.18, 1.64],
      special2: [.75, 1.41, .5],
      airPunch: [.82, 1.13, .37],
      airKick: [.67, .95, .32]
    }
  },
  Qm = {
    ...fighterHitTimings,
    ...Object.fromEntries(xa.map(e => [e, fighterHitTimings[e] ?? fighterHitTimings[ja(e)] ?? {}]))
  },
  $m = {
    hp: 2,
    power: 1.15,
    super: .4,
    regen: 2,
    regenDelay: 3,
    budgetShare: .25,
    budgetSeconds: 15
  },
  eh = .5,
  th = {
    mbapu: {
      strikes: {
        jab: {
          clip: `jab`,
          start: .2,
          hit: .56,
          end: .95
        },
        cross: {
          clip: `cross`,
          start: .1,
          hit: .37,
          end: .8
        },
        uppercut: {
          clip: `uppercut`,
          start: .15,
          hit: .47,
          end: 1.2
        },
        special1: {
          clip: `palm`,
          start: 1,
          hit: 1.4,
          end: 2
        },
        lowJab: {
          clip: `lowjab`,
          start: .55,
          hit: .9,
          end: 1.5
        },
        kick: {
          clip: `kick`,
          start: .25,
          hit: .63,
          end: 1.4
        },
        roundhouse: {
          clip: `roundhouse`,
          start: .5,
          hit: 1,
          end: 1.9
        },
        finisher: {
          clip: `spinback`,
          start: .3,
          hit: .9,
          end: 1.9
        },
        special2: {
          clip: `flyingkick`,
          start: 0,
          hit: .37,
          end: 1.4
        },
        sweep: {
          clip: `sweep`,
          start: .35,
          hit: .87,
          end: 1.6
        },
        grab: {
          clip: `throw`,
          start: .7,
          hit: 1.2,
          end: 1.6
        },
        airPunch: {
          clip: `cross`,
          start: .1,
          hit: .37,
          end: .8
        },
        airKick: {
          clip: `hurricane`,
          start: .3,
          hit: .8,
          end: 1.8
        }
      },
      stance: `stance`,
      getup: [2.4, 4.9]
    },
    ...fighterMoveClips
  };

// These fighters use the same retargeted clip library as Dhruv.
// Register the clip set and the actual collision timings together.
for (const id of ["sarthak", "nikhil", "ayush", "rishi", "akash", "taksh", "shishir", "hrushikesh", "shaurya", "siddhant", "dhiraj"]) {
  fighterMoveClips[id] = th[id] = fighterMoveClips.dhruv_singer;
  fighterHitTimings[id] = Qm[id] = fighterHitTimings.dhruv_singer;
}
