import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bh_sweihan_field_autonomous.json',import.meta.url),'utf8'));
test('field average not annual design',()=>{const d=read();assert(d.waterDailyApprox/d.annualTarget===.8);assert(d.observationWeeks===2);assert(d.actualAnnualWater===null)});test('conditional gross solar area and unpaired efficiency ratio',()=>{const d=read();assert(d.nominalPVT+d.nominalThermal+d.nominalPV===119);assert(Math.abs(d.waterDailyApprox/119-80/119)<1e-9);assert(Math.abs(d.pvSystemEfficiency[0]/d.pvFieldEfficiency[1]-5/7)<1e-9)});test('power range is not integrated energy',()=>{const d=read();assert(d.actualDailyKwh===null);assert(d.operatingKW[0]*24===120&&d.operatingKW[1]*24===264)})
