import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ej_perret_sam_chuk_supply_scale.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1684/agr.2013.0660");});
test('source arithmetic and negative controls',()=>{near(d.system_efficiency/d.farm_efficiency,d.conditional_conveyance);d.yield_kg_ha.forEach((v,i)=>{near(v/d.farm_wp_kg_m3[i],d.implied_farm_m3_ha[i]);near(v/d.system_wp_kg_m3[i],d.implied_system_m3_ha[i]);near(v/d.farm_wp_kg_m3[i]*160,d.conditional_farm_L_rai[i]);});assert.equal(d.actual_crop_deficit_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
