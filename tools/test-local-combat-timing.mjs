import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { parse } from "@babel/parser";
import { LOCAL_FIGHTERS } from "../src/engine/rules/local-lineup.js";
import { loadEngine } from "./headless-engine.mjs";

test("every local fighter has a single active moveset and valid collision timings",()=>{
 const original=readFileSync(new URL("../src/engine/runtime/06-move-clips-and-hit-timing.js",import.meta.url),"utf8");
 const ast=parse(original,{sourceType:"module"});
 const vars=ast.program.body.flatMap(n=>n.declarations??[]);
 for(const id of ["fighterMoveClips","fighterHitTimings","Qm","th"]) {
   assert.equal(vars.filter(d=>d.id.name===id).length,1,id+" must not be redeclared");
 }
 const {fighterMoveClips:clips,Qm:hits,th:playback}=loadEngine(["fighterMoveClips","Qm","th"]);
 const base=loadEngine(["Qm"],"runtime/06-move-clips-and-hit-timing.js").Qm;
 for (const id of LOCAL_FIGHTERS){
   assert.ok(clips[id]?.strikes?.jab,id+" is missing a jab clip");
   assert.ok(playback[id]?.strikes?.kick,id+" is missing a kick clip");
   for(const key of ["jab","cross","kick","uppercut","lowJab","sweep","airPunch","airKick"]){
     assert.ok(hits[id]?.[key]?.slice(0,3).every(Number.isFinite),id+" is missing "+key+" timings");
   }
 }
 for(const id of LOCAL_FIGHTERS.filter(id=>id!=="shade")) {
   assert.strictEqual(playback[id],clips[id]);
   // A kit may change which clip plays and when it lands, never what the hit can touch.
   for(const [move,[reach,height,time]] of Object.entries(hits[id])) {
     assert.deepEqual([reach,height],(base[id]??base.dhruv_singer)[move].slice(0,2),id+" "+move);
     const s=playback[id].strikes[move];
     assert.ok(s.start<time && time<s.end && s.hit===time,id+" "+move+" lands inside its clip");
   }
 }
});
