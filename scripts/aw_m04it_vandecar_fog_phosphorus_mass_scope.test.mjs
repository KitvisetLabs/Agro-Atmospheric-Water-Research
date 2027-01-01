import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04it_vandecar_fog_phosphorus_mass_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/2015JG002942");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.fog_total_p_mg_l.forEach((v,i)=>near(d.conditional_p_g[i],v*d.hypothetical_volume_l/1000));d.estimated_max_fog_p_kg_ha_yr.forEach((v,i)=>near(d.conditional_ratio[i],v/d.reported_throughfall_stemflow_p_kg_ha_yr[i]));assert.equal(d.actual_treated_sample,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
