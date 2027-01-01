import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ji_cerro_orara_fog_field_vs_projected_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/projects/past-projects/peru-cerro-orara/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.strict_lower_sum_l_m2,d.reported_days_above_25*d.threshold_l_m2_day);near(d.conditional_output_l_day,d.reported_mean_l_m2_day*d.proposed_surface_m2);assert.equal(d.actual_operational_project,false);assert.equal(d.actual_delivered_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
