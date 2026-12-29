import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ag_kenya_event_overlap.json',import.meta.url),'utf8'));
test('event margins imply bounds',()=>{const d=read();assert(Math.max(0,d.eventHigh+d.eventLow-d.nights)===148);assert(Math.min(d.eventHigh,d.eventLow)===250);assert(d.nights-d.eventHigh===102)});test('attaining distinct coverage with same margins',()=>{const r=[[148,115,102,0],[250,13,0,102]];for(const x of r){assert(x.reduce((a,b)=>a+b,0)===365);assert(x[0]+x[1]===263&&x[0]+x[2]===250)};assert(r[0][3]===0&&r[1][3]===102)});test('counts do not quantify delivered volume',()=>{const d=read();assert(d.actualJoint===null&&d.actualAcceptedVolume===null&&d.actualStorage===null)})
