// Strike id, clip, displayed name, contact (s), end (s), reach, height, hand opening.
export const shadeMoves=Object.fromEntries([
  ['jab','flicker','Flicker',.105,.32,.74,1.41,0],
  ['cross','blind_side','Blind Side',.12,.38,.77,1.32,0],
  ['kick','piston_heel','Piston Heel',.165,.49,.94,1.13,0],
  ['uppercut','moonrise','Moonrise',.18,.56,.69,1.39,0],
  ['roundhouse','halo_kick','Halo Kick',.208,.66,.99,1.48,0],
  ['finisher','breaker_heel','Breaker Heel',.19,.6,1.05,1.06,0],
  ['lowJab','underpass','Underpass',.11,.35,.75,.88,0],
  ['sweep','ankle_reap','Ankle Reap',.2,.67,.94,.24,0],
  ['special1','razor_elbow','Razor Elbow',.236,.68,.71,1.39,0],
  ['special2','vault_knee','Vault Knee',.265,.73,.74,1.29,0],
  ['airPunch','dive_hammer','Dive Hammer',.088,.33,.73,1.12,0],
  ['airKick','falling_star','Falling Star',.133,.43,.93,.65,0],
  ['grab','vice_grip','Vice Grip',.12,.47,.74,1.21,1]
].map(([id,clip,name,contact,end,reach,height,open])=>[id,{clip,name,contact,end,reach,height,open}]))
