import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fp_fog_four_site_dilution.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://aaqr.org/articles/aaqr-15-03-simts-0154.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.site_altitude_m[3]-d.site_altitude_m[0],2814);near(10**(d.pH_bounds[1]-d.pH_bounds[0]),d.conditional_activity_ratio);assert.equal(d.site_altitude_m.length,d.sites);assert.equal(d.qualified_batch,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
