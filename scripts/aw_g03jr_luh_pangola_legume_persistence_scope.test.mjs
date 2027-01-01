import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jr_luh_pangola_legume_persistence_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.moa.gov.tw/redirect_files.php?file_name=vAtQWGEqualWGEqualbqrMluIwPmwPp1yFBz&link=H0KDfU8eocdJwgguyw4l7w9IHro4Lzebf3qIO8QWGEqualWGEqualSy2CPfwoEIlKDfcdK6aMjPwSkZ7QoZu679mh6MugyzbKWGPlusHL#page=31");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.mixed_cp_kg_ha/d.pangola_cp_kg_ha-1,d.cp_gain);near(d.mixed_dm_kg_ha/d.pangola_dm_kg_ha-1,d.dm_change);near(d.mixed_legume_fraction_pct_fourth/d.mixed_legume_fraction_pct_first,d.legume_ratio);assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
