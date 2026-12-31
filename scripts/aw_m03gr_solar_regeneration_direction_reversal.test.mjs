import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gr_solar_regeneration_direction_reversal.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0960148106000656");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.aperture_m2/d.receiver_m2,3);near(d.high_air_kg_s*3600,d.high_kg_h);near(d.low_air_kg_s*3600,d.low_kg_h);near(d.high_kg_h/d.low_kg_h,10);near(d.threshold_w_m2*d.aperture_m2,d.threshold_incident_w);assert.equal(d.actual_desorbed_liquid,null);assert.equal(d.actual_energy_in,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
