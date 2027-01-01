import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ji_kallenberger_bulk_cycle_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.nature.com/articles/s42004-018-0028-9.pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.bulk_density_g_cm3*1000*d.one_cycle_uptake_g_g,d.conditional_kg_m3);near(d.bulk_density_g_cm3*1000*d.repeated_uptake_wt_fraction,d.conditional_repeated_kg_m3);near(d.hydration_hold_h+d.desorption_hold_h+d.equilibration_h,d.minimum_h_before_ramps);assert.equal(d.actual_liquid_kg,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
