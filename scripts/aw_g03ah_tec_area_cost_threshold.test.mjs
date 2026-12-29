import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ah_tec_area_cost_threshold.json',import.meta.url),'utf8'));
test('measured area versus output ratios',()=>{const d=read();assert(Math.abs(d.largeArea/d.smallArea-951/641)<1e-9);assert(d.largeRate/d.smallRate===19/16);assert(d.largeArea/d.smallArea>d.largeRate/d.smallRate)});test('conditional fixed-to-area threshold',()=>{const d=read();const r=d.largeArea/d.smallArea,y=d.largeRate/d.smallRate;assert(Math.abs((r-y)/(y-1)-3037/1923)<1e-9);const cost=c=>(c+r)/(c+1)/y;assert(cost(1)>1&&cost(2)<1)});test('no actual cost or accepted yield',()=>{const d=read();assert(d.actualFixedCost===null&&d.actualAreaCost===null&&d.actualAccepted===null)})
