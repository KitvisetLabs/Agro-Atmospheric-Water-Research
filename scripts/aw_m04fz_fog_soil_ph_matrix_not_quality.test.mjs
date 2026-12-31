import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fz_fog_soil_ph_matrix_not_quality.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://reference-global.com/article/10.3402/tellusb.v57i5.16566?tab=abstract");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_mean_ph-d.soil_ph,d.ph_difference);near(10**(-d.fog_mean_ph),d.activity_proxy_fog);near(10**(-d.soil_ph),d.activity_proxy_soil);near(d.activity_proxy_soil/d.activity_proxy_fog,d.activity_proxy_ratio);assert.equal(d.actual_fog_total_acidity,null);assert.equal(d.actual_soil_fog_mixing_ph,null);assert.equal(d.actual_qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
