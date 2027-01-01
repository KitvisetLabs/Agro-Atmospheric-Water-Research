import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ik_rajendren_cooling_service_condensate_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://irepository.uniten.edu.my/entities/publication/14621276-cc30-4bd8-bd2d-04c6b89540c0/full");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.day_peak_l_h/d.night_peak_l_h,d.day_night_ratio);near(d.day_night_ratio-1,.1923076923076923);assert.equal(d.bod_conformity,false);assert.equal(d.energy_boundary,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
