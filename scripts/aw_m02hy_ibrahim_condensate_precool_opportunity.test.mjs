import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hy_ibrahim_condensate_precool_opportunity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.applthermaleng.2016.09.042");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((1-d.compressor_power_reduction)*(1+d.COP_increase),1.139946);assert.ok(d.COP_increase!==d.second_law_increase);assert.equal(d.actual_wall_energy,null);assert.equal(d.net_recovered_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
