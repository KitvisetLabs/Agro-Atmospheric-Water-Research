import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bd_fog_wetting_drainage_scope.json',import.meta.url),'utf8'));
test('hysteresis distinct from contact angle',()=>{const d=read();assert(d.cu.adv-d.cu.rec===50);assert(d.modified.adv-d.modified.rec===17);assert(Math.abs((50-17)/50-.66)<1e-9)});test('drain factor not total volume multiplier',()=>{const d=read();assert(d.modified.rate/d.steelRate<d.drainFactorModVsSteel);assert(d.modified.rate/d.cu.rate<d.drainFactorModVsCu)});test('no measured field conversion',()=>{const d=read();assert(d.actualFieldUptime===null&&d.actualWaterQuality===null)})
