import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gv_condensate_evaporated_vs_retained_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.egyr.2026.109037");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1-1/d.peak_cop_factor,d.conditional_peak_energy_saving);near(1-1/d.average_comparison_cop_factor,d.conditional_average_energy_saving);for(let i=0;i<3;i++)near(d.synthetic_collected_l-d.synthetic_pad_evap_l[i],d.synthetic_remaining_l[i]);assert.equal(d.actual_retained_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
