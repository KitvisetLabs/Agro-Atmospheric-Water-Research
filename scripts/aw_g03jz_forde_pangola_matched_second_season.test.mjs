import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jz_forde_pangola_matched_second_season.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1080/00288233.1976.10426759");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.second_irrigated_kg_dm_ha-d.second_unirrigated_kg_dm_ha,1270);near(d.second_irrigated_kg_dm_ha/d.second_unirrigated_kg_dm_ha,1.0694368507381082);near(d.dec_mar_rain_mm[1]/d.dec_mar_rain_mm[0],.6164383561643836);assert.equal(d.second_irrigation_significant,false);assert.equal(d.actual_irrigation_volume_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
