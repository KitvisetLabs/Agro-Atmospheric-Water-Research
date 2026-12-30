import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cw_six_day_timestamp_shift_scope.json',import.meta.url),'utf8'));
test('AW-M02CW control 1',()=>{let tally=(a,b)=>a.filter((x,i)=>x>20&&b[i]>300).length;for(const s of ['era5','power']){const r=d.records.filter(x=>x.source===s);assert.equal(r.length,6);assert.equal(r.reduce((a,x)=>a+tally(x.dew,x.radiation),0),d.aggregate[s].label);assert.equal(r.reduce((a,x)=>a+tally(x.dew.slice(0,23),x.radiation.slice(1)),0),d.aggregate[s].shifted)};});
test('AW-M02CW control 2',()=>{assert.equal(d.aggregate.era5.shifted_n,138);assert.equal(d.aggregate.power.label_n,144);assert.equal(d.per_day.find(x=>x.day==='2025-04-15'&&x.source==='era5').shifted.joint,6);});
test('AW-M02CW control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_physical_time_alignment,null);assert.equal(d.actual_machine_operation,null);assert.equal(d.actual_yield,null);});
