import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04is_novak_fog_nitrogen_deposition_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jhazmat.2026.141757");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.ok(d.horizontal_water_scenarios_pct.includes(d.preferred_scenario_pct));d.horizontal_inorganic_n_share_pct.forEach((x,i)=>near(d.conditional_horizontal_to_vertical_n_ratio[i],x/(100-x)));assert.equal(d.actual_water_concentration_mg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
