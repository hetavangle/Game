import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { parse } from "@babel/parser";
import { LOCAL_FIGHTERS } from "../src/engine/rules/local-lineup.js";

test("every local fighter has a single active moveset and valid collision timings",()=>{
 const original=readFileSync(new URL("../src/engine/runtime/06-move-clips-and-hit-timing.js",import.meta.url),"utf8");
 const ast=parse(original,{sourceType:"module"});
 const vars=ast.program.body.flatMap(n=>n.declarations??[]);
 for(const id of ["fighterMoveClips","fighterHitTimings","Qm","th"]) {
   assert.equal(vars.filter(d=>d.id.name===id).length,1,id+" must not be redeclared");
 }
 const start=ast.program.body.find(n=>n.type==="ImportDeclaration").end;
 const {clips,hits,playback}=new Function("xa","ja",original.slice(start)+"\nreturn {clips:fighterMoveClips,hits:Qm,playback:th};")([],()=>null);
 for (const id of LOCAL_FIGHTERS){
   assert.ok(clips[id]?.strikes?.jab,id+" is missing a jab clip");
   assert.ok(playback[id]?.strikes?.kick,id+" is missing a kick clip");
   for(const key of ["jab","cross","kick","uppercut","lowJab","sweep","airPunch","airKick"]){
     assert.ok(hits[id]?.[key]?.slice(0,3).every(Number.isFinite),id+" is missing "+key+" timings");
   }
 }
 for(const id of ["nikhil","sarthak","ayush","rishi","akash","taksh","shishir","hrushikesh","shaurya","siddhant","dhiraj"]) {
   assert.strictEqual(hits[id],hits.dhruv_singer);
   assert.strictEqual(playback[id],clips[id]);
 }
});
