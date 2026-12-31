import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03iz_luh_hwalien_fresh_cut_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.moa.gov.tw/redirect_files.php?file_name=vAtQWGEqualWGEqualbqrMluIwPmwPp1yFBz&link=H0KDfU8eocdJwgguyw4l7w9IHro4Lzebf3qIO8QWGEqualWGEqualSy2CPfwoEIlKDfcdK6aMjPwSkZ7QoZu679mh6MugyzbKWGPlusHL#page=29");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.green_kg_ha/d.cuts,32900);near(d.green_kg_ha-d.para_green_kg_ha,10500);assert.equal(d.dry_matter,null);assert.equal(d.irrigation_depth,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
