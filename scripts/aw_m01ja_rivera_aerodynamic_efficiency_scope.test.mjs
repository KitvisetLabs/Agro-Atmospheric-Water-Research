import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ja_rivera_aerodynamic_efficiency_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosres.2011.08.005");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ace_max-d.ace_min,d.absolute_spread);near((d.ace_max-d.ace_min)/d.ace_min,d.relative_spread);near(d.incident_kg_example*d.ace_min,d.conditional_aero_kg_bounds[0]);near(d.incident_kg_example*d.ace_max,d.conditional_aero_kg_bounds[1]);assert.equal(d.tank_water_kg,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
