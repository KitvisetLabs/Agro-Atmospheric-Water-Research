import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hl_napolitano_fog_isotope_missingness.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosenv.2026.122209");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.carbon_isotope_measured/d.collected_samples,17/19);near(d.event3_insufficient/d.event3_collected,.4);near(d.delta13C_per_mille[1]-d.delta13C_per_mille[0],2.9);near(d.event_means.reduce((a,b)=>a+b,0)/4,-25.55);assert.equal(d.pathogen_dose,null);assert.equal(d.volume_weights,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
