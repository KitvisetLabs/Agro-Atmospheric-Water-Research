import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gm_fluidized_regeneration_temperature_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.renene.2005.01.001");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.regeneration_C+273.15,363.15);near(d.synthetic_sink_C+273.15,298.15);near(1-(d.synthetic_sink_C+273.15)/(d.regeneration_C+273.15),.1789893983202534);assert.equal(d.bed_incline_deg,45);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
