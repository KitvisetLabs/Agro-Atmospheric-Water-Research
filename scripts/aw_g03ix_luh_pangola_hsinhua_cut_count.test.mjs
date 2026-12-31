import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ix_luh_pangola_hsinhua_cut_count.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.moa.gov.tw/redirect_files.php?file_name=vAtQWGEqualWGEqualbqrMluIwPmwPp1yFBz&link=H0KDfU8eocdJwgguyw4l7w9IHro4Lzebf3qIO8QWGEqualWGEqualSy2CPfwoEIlKDfcdK6aMjPwSkZ7Qo679mh6MugyzbKWGPlusHL#page=29");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.year_DM_kg_ha[0]+d.year_DM_kg_ha[1])/2,21198.5);near(d.year_DM_kg_ha[0]/d.cuts[0],6018.5);near(d.year_DM_kg_ha[1]/d.cuts[1],3664.6);assert.equal(d.actual_irrigation_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
