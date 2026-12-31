import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03go_fluidized_energy_factor_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.apenergy.2015.06.041");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_energy_factor_kg_kWh/(1+d.reported_improvement_fraction),.24732142857142858);near(1/d.reported_energy_factor_kg_kWh,1.8050541516245486);near(1-d.single_tube_pressure_drop_reduction_fraction,.701);assert.equal(d.periodic_half_cycle_min,40);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
