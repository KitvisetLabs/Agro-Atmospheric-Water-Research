import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04if_herckes_radiation_fog_ions.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://asu.elsevierpure.com/en/publications/air-pollution-processing-by-radiation-fogs/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.median_nh4_microN/d.median_no3_microN,d.ratio_of_medians);near(d.median_nh4_microN*18.039/1000,d.conditional_nh4_mg_l);near(d.median_no3_microN*62.0049/1000,d.conditional_no3_mg_l);assert.equal(d.actual_acceptability,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
