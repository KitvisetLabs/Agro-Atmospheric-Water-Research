import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01iv_azad_pet_profile_mass.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://fileserver-az.core.ac.uk/download/pdf/304639390.pdf#page=116");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.profile2_ug/d.profile7_ug,d.ratio_p2_p7);near(d.profile2_ug/d.profile3_ug,d.ratio_p2_p3);near(d.profile2_ug*60/d.duration_min,d.p2_conditional_ug_h);assert.equal(d.drain_mass,null);assert.equal(d.field_rate,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
