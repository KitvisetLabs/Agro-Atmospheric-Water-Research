import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bf_monolithic_kinetics_scope.json',import.meta.url),'utf8'));
test('time constant comparison',()=>{const d=read();assert(Math.abs(Math.log(2)/d.ldfK30/60-52.273)<.01);assert(Math.abs(Math.log(2)/d.ldfK70/60-26.740)<.01)});test('conditional 45min entire sorption interval',()=>{const d=read();const a=1-Math.exp(-d.ldfK30*2700),b=1-Math.exp(-d.ldfK70*2700);assert(a>.44&&a<.46);assert(b>.68&&b<.70)});test('different stage and source value',()=>{const d=read();assert(d.comparatorAbstract!==d.comparatorHighlight);assert(d.actualAdsorptionTime===null&&d.actualCycleLiquid===null)})
