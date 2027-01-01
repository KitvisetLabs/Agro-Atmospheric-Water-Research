import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01im_yang_simulated_fog_area_and_input_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1038/s41598-017-09108-1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.side_mm/1000)**2,d.area_m2);near(d.wedge_mg_h/1e6/d.area_m2,d.wedge_kg_m2_h);near(d.round_mg_h/1e6/d.area_m2,d.round_kg_m2_h);near(d.wedge_mg_h/d.round_mg_h,d.ratio);near(d.wedge_mg_h/1000/d.humidifier_nominal_ml_h,d.nominal_ratio);assert.equal(d.matched_supplied_fog_fraction,null);assert.equal(d.actual_wall_kwh_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
