import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ey_inbar_chemistry_denominator_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2073-4441/12/10/2940");});
test('source arithmetic and negative controls',()=>{near(d.nickel_exceedances/d.total_samples,7/64);near(d.nickel_max_ug_L/1000,.677);assert.equal(d.benzo_ug_L.filter(x=>x>d.historic_IL_benzo_threshold_ug_L).length,1);near(1/d.SVOC_samples,.04);assert.equal(d.total_samples-d.SVOC_samples,39);assert.equal(d.total_samples-d.pH_samples,17);assert.equal(d.qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
