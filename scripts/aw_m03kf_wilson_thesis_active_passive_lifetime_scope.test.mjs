import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kf_wilson_thesis_active_passive_lifetime_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dspace.mit.edu/entities/publication/22d69ce3-ff54-41b5-a1f0-aaf76d9757d1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.active_daily_output_strict_lower_l*1000/24,d.conditional_equal_hour_average_lower_ml_h);assert.equal(d.strict_lower,true);assert.equal(d.source_reports_sorbent_degradation_mitigation,true);assert.equal(d.source_scope_active_passive_separate,true);assert.equal(d.passive_field_output_l,null);assert.equal(d.quantified_lifetime_cycles,null);assert.equal(d.actual_active_energy_kwh_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
