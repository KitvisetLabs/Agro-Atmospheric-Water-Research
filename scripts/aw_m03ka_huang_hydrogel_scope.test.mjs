import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ka_huang_hydrogel_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.seppur.2026.138745");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sorption_g_g[1]/d.sorption_g_g[0],3.11/1.26);near(d.evap_enthalpy_j_g/3600,.4268055555555556);near(100-d.release_pct,21.4)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
