import test from 'node:test';
import assert from 'node:assert/strict';
import {chooseAttack,attackDuration} from '../src/engine/rules/attack-rules.js';

test('input rules preserve grab and crouch precedence',()=>{
  for(const input of ['punch','kick','grab'])for(const crouching of [false,true])for(const pressingForward of [false,true]){
    const expected=input==='grab'?'grab':crouching?(input==='punch'?'lowJab':'sweep'):
      pressingForward?(input==='punch'?'special1':'special2'):input==='punch'?'jab':'kick';
    assert.equal(chooseAttack(input,crouching,pressingForward),expected);
  }
  assert(Math.abs(attackDuration({startup:.14,active:.12,recovery:.28})-.54)<1e-12);
});
