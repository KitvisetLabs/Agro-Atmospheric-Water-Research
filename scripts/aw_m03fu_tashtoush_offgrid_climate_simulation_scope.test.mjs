import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fu_tashtoush_offgrid_climate_simulation_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0048969723064318");});
test('source arithmetic and negative controls',()=>{near(d.modeled_yield_L_day_coastal/d.modeled_yield_L_day_desert,20/9);near(1/d.modeled_kg_kWh[0],1/3.248);near(d.modeled_yield_L_day_coastal/d.modeled_kg_kWh[0],100/3.248);near(d.modeled_yield_L_day_desert/d.modeled_kg_kWh[2],45/1.871);assert.equal(d.actual_wall_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
