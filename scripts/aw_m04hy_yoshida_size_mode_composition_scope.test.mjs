import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hy_yoshida_size_mode_composition_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.14934/chikyukagaku.41.165");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.lwc_modes_um[1]/d.lwc_modes_um[0],3.9285714285714284);near(d.center_peak_um/d.edge_peak_um,2.1470588235294117);assert.equal(100-d.sea_salt_ion_pct-d.nss_sulfate_pct,25);assert.equal(d.actual_tank_chemistry,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
