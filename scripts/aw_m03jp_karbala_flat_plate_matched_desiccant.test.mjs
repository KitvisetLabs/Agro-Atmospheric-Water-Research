import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jp_karbala_flat_plate_matched_desiccant.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1063/5.0271565");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.with_plate_l_m2_day[i]/d.without_plate_l_m2_day[i]-1,d.relative_gain[i]);assert.ok(d.relative_gain[0]>d.relative_gain[1]&&d.relative_gain[1]>d.relative_gain[2]);assert.equal(d.wall_kwh,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
