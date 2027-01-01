import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lt_teitzel_wilson_pangola_pest_water_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.dpi.qld.gov.au/id/eprint/11678/1/QJAAS_31%5B1%5D_1974_pp31-32_cooper.pdf#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.contrast_setaria_minus_pangola,d.setaria_dm_kg_ha-d.pangola_dm_kg_ha);near(d.contrast_pangola_minus_cpi,d.pangola_dm_kg_ha-d.cpi8385_dm_kg_ha);assert.ok(d.contrast_setaria_minus_pangola>d.lsd5_kg_ha);assert.ok(d.contrast_pangola_minus_cpi<d.lsd5_kg_ha);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
