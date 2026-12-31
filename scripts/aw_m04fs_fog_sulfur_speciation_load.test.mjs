import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fs_fog_sulfur_speciation_load.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.5194/acp-16-437-2016");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.S_IV_uM/(d.sulfate_uM+d.S_IV_uM),2.36/732.36);near(d.sulfate_uM*96.06/1000,70.1238);near(d.nitrate_uM*62/1000,78.12);near(d.ammonium_uM*18.04/1000,40.0488);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
