import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jj_aman_coastal_tec_peak_rate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.unhas.ac.id/id/eprint/32244/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.hypothetical_hours.forEach((v,i)=>near(d.conditional_l[i],v*d.reported_ml_h/1000));assert.equal(d.observed_day_l,null);assert.equal(d.actual_wall_energy_kwh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
