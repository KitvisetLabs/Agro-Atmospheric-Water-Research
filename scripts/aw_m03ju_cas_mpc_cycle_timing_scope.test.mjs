import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ju_cas_mpc_cycle_timing_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dspace.mit.edu/entities/publication/9ed8e1e1-a9d6-4344-8df9-32e60451d96e");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.max_cycle_end_difference_s/3600,d.conditional_cycle_end_difference_h);near(d.isotherm_types*d.optimization_modes,d.model_mode_grid);assert.equal(d.reported_max_efficiency_gain_pp,3);assert.equal(d.wall_kwh,null);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
