import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04iu_adzuhata_fog_ion_selection_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.5188/ijsmer.9.23");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_selected_fraction,d.fog_selected/d.fog_total);near(d.rain_selected_fraction,d.rain_selected/d.rain_total);near(d.fog_excluded,d.fog_total-d.fog_selected);near(d.rain_excluded,d.rain_total-d.rain_selected);assert.equal(d.actual_safety_pass,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
