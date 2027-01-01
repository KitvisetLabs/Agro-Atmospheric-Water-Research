import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ld_laredo_pangola_regrowth_event.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1079/BJN19750021");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.plot_m2*d.irrigation_equivalent_mm,d.conditional_plot_l);near(d.irrigation_equivalent_mm*1600,d.conditional_rai_l);assert.ok(d.other_regrowth_days.every(v=>v>d.pangola_regrowth_days));assert.equal(d.actual_total_irrigation,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
