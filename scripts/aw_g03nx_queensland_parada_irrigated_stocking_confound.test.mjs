import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nx_queensland_parada_irrigated_stocking_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.dpi.qld.gov.au/id/eprint/10390/1/Annual%20Reports_QDPI_1974-1975.pdf#page=17");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.calving_pct.forEach((v,i)=>near(v[0]-v[1],d.conditional_pp_drop[i]));near(d.carcass_kg_ha[1]-d.carcass_kg_ha[0],246);assert.ok(d.n_kg_ha[0]!==d.n_kg_ha[1]);assert.equal(d.actual_crop_kg_ha,null);assert.equal(d.actual_irrigation_l_ha,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
