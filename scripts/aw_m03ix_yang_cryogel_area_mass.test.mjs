import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ix_yang_cryogel_area_mass.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adfm.202520072?af=R");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.uptake_60rh_g_g/d.uptake_30rh_g_g,d.uptake_ratio);near(d.reported_area_l_m2_day/d.reported_mass_l_kg_day,d.conditional_kg_m2);assert.equal(d.actual_loading,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
