import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jx_almarzooqi_cooling_sec_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.21741/9781644904176-90");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1+d.relative_increase_pct/100,2.247);near(d.reported_sec_kj_kg/3600,.2602777777777778);near(d.diurnal_mass_kg_per_half_hour[0]*2,.56);near(d.diurnal_mass_kg_per_half_hour[1]*2,1.9)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
