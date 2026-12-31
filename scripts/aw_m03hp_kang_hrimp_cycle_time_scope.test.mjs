import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hp_kang_hrimp_cycle_time_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/42334482/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_bound_water_g*d.released_fraction,d.conditional_release_g);near(d.synthetic_bound_water_g-d.conditional_release_g,d.conditional_unreleased_g);for(let i=0;i<2;i++)near(1440/(d.equilibrium_minutes[i]+d.release_min),d.conditional_serial_cycles[i]);assert.ok(d.conditional_serial_cycles[0]>d.conditional_serial_cycles[1]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
