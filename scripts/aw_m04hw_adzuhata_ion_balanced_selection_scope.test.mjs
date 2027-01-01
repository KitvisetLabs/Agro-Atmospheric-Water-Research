import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hw_adzuhata_ion_balanced_selection_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2116/analsci.17.71");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_factor_n/d.fog_total,.6210526315789474);near(d.rain_factor_n/d.rain_total,1/3);near(d.mokkodake_fog_h_ueq_l/d.mokkodake_rain_h_ueq_l,5.115942028985507);assert.equal(d.qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
