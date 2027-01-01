import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jx_wang_semiopen_cycle_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.energy.2017.07.106");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sorption_kg[0]/d.sorption_kg[2],1.176);near(d.sorption_kg[0]/d.sorbent_kg,0.3602941176470588);near(d.sorption_kg[0]*d.reported_kwh_kg,14.7);assert.equal(d.desorption_kg[2],0)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
