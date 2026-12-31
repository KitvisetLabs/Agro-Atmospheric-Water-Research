import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fm_joshi_heatsink_area_relative_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.egypro.2017.03.085");});
test('source arithmetic and negative controls',()=>{near(d.module_count*d.module_side_m**2,d.nominal_module_face_m2);near(d.internal_sink_area_m2/d.nominal_module_face_m2,d.conditional_area_ratio);near(d.sink_m/d.channel_m,d.conditional_length_ratio);near(1+d.reported_gain_fraction,d.relative_output_ratio);assert.equal(d.actual_absolute_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
