import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cv_six_day_machine_threshold_sweep.json',import.meta.url),'utf8'));
test('AW-M02CV control 1',()=>{assert.equal(d.records.length,12);assert.ok(d.records.every(x=>x.dew_C.length===24&&x.radiation_numeric.length===24&&new Set(x.time).size===24&&/^[a-f0-9]{64}$/.test(x.sha256)));assert.equal(d.sweep.length,9);for(const v of d.sweep){for(const s of ['era5','power']){const days=d.records.filter(x=>x.source===s).map(x=>x.dew_C.filter((z,i)=>z>v.t&&x.radiation_numeric[i]>v.r).length);assert.deepEqual(days,v[s].days);assert.equal(days.reduce((a,b)=>a+b,0),v[s].joint);assert.equal(v[s].valid,144)}};});
test('AW-M02CV control 2',()=>{const z=d.sweep.find(x=>x.t===20&&x.r===300);assert.equal(z.era5.joint,30);assert.equal(z.power.joint,21);assert.equal(d.april_readback.raw_hashes_same,false);assert.equal(d.april_readback.era5_same_selected_arrays,true);assert.equal(d.april_readback.power_same_selected_arrays,true);});
test('AW-M02CV control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_physical_time_match,null);assert.equal(d.actual_machine_operating_hours,null);assert.equal(d.actual_accepted_yield,null);});
