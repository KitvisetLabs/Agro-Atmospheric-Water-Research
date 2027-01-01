import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jy_alkeyyam_model_energy_flow_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/er.6888");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.production_l_h[0]*1000/(3600*d.air_mass_kg_s[0]),13370/5760);near(d.production_l_h[1]*1000/(3600*d.air_mass_kg_s[1]),20120/10080);near(d.production_l_h[2]*1000/(3600*d.air_mass_kg_s[2]),26280/13680);near(d.electrical_wh_l_range[0]/1000,.225)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
