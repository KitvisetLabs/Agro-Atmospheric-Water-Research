import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jf_zulfikar_tec_time_denominator_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.its.ac.id/69003/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.voltage_v*d.current_a,d.nominal_dc_w);near(d.nominal_dc_w-d.reported_w,d.power_residual_w);near(d.reported_w*d.illustrative_hours[0]/d.reported_ml,d.conditional_sec_kwh_l[0]);near(d.reported_w*d.illustrative_hours[1]/d.reported_ml,d.conditional_sec_kwh_l[1]);assert.equal(d.actual_run_hours,null);assert.equal(d.actual_sec,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
