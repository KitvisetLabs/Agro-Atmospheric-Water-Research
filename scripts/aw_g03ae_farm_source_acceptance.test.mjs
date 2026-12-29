import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ae_farm_source_acceptance.json',import.meta.url),'utf8'));
test('Frechet bound for volume rather than count',()=>{const d=read();assert(Math.max(0,d.atmosphericOnlyL+d.qualityPassL-d.totalL)===d.overlapLowerL);assert(Math.min(d.atmosphericOnlyL,d.qualityPassL)===d.overlapUpperL)});test('attaining lower and upper joint volumes',()=>{const lo=[50,20,30,0],hi=[70,0,10,20];for(const r of [lo,hi]){assert(r.reduce((a,b)=>a+b,0)===100);assert(r[0]+r[1]===70&&r[0]+r[2]===80)};assert(lo[0]===50&&hi[0]===70)});test('cost bounds not actual ranking',()=>{const d=read();assert(d.relativeCostBound[0]===100/70&&d.relativeCostBound[1]===2);assert(d.actualJoint===null&&d.status==='synthetic')});
