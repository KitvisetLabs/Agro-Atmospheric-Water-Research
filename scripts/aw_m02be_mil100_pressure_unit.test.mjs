import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02be_mil100_pressure_unit.json',import.meta.url),'utf8'));
test('literal pressure mismatch',()=>{const d=read();assert(d.bodyPressureBar*1000/d.captionPressureMbar===1000);assert(d.captionPressureMbar===d.conclusionPressureMbar)});test('different washing area and porosity',()=>{const d=read();assert(Math.abs(d.wash15.area/d.washW2.area-871/1162)<1e-9);assert(Math.abs(d.wash15.pore/d.washW2.pore-257/377)<1e-9)});test('no actual yield or silently corrected unit',()=>{const d=read();assert(d.confirmedPressure===null&&d.actualCollected===null);assert(d.waterUptakeMassPercent/100===.475)})
