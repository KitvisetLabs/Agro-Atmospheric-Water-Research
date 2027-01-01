import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kb_straub_sampling_and_chemistry_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04KB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosenv.2011.11.014");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.radiation_fog+d.other_events,d.events);near(d.radiation_fog/d.events,d.radiation_fraction);near(d.mean_sample_ml/d.mean_duration_h,d.ratio_of_means_ml_h);assert.equal(d.doc_sample_count,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
