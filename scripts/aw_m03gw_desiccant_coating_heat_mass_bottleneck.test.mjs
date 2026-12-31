import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gw_desiccant_coating_heat_mass_bottleneck.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.ijheatmasstransfer.2015.08.097");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_mass_min[0],d.synthetic_baseline_mass_min/d.mass_factor[1]);near(d.synthetic_mass_min[1],d.synthetic_baseline_mass_min/d.mass_factor[0]);near(d.synthetic_heat_min[0],d.synthetic_baseline_mass_min/d.heat_factor[1]);near(d.synthetic_heat_min[1],d.synthetic_baseline_mass_min/d.heat_factor[0]);assert.ok(d.synthetic_mass_min[0]>d.synthetic_heat_min[1]);assert.equal(d.actual_cycle_minutes,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
