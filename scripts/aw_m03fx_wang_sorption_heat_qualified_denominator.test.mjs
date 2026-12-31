import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fx_wang_sorption_heat_qualified_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.energy.2018.09.106");});
test('source arithmetic and negative controls',()=>{near(d.gross_kg_day*d.heat_MJ_kg,d.conditional_MJ_day);near(d.conditional_MJ_day/3.6,d.conditional_kWh_heat_day);near(d.heat_MJ_kg/3.6,d.thermal_kWh_kg);for(let i=0;i<3;i++)near(d.thermal_kWh_kg/d.synthetic_eligible_fractions[i],d.synthetic_heat_kWh_per_eligible_kg[i]);assert.equal(d.synthetic_heat_kWh_per_eligible_kg[3],null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
