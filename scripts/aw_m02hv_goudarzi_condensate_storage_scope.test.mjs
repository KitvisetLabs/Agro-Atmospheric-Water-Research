import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hv_goudarzi_condensate_storage_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.applthermaleng.2026.131291");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.lab_stored_kJ/3600,.0452875);near(1000*d.model_saving_pct/100,446);near(1000*(1-d.model_saving_pct/100),554);assert.equal(d.actual_facility_saving,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
