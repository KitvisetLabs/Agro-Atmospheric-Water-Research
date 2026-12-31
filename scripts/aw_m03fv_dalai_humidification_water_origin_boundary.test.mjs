import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fv_dalai_humidification_water_origin_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S1876610217300802");});
test('source arithmetic and negative controls',()=>{assert.equal(d.source_loops.length,4);assert.deepEqual(d.synthetic_dirty_water_net_depletion_L.map(v=>d.synthetic_gross_condensed_L-v-d.synthetic_other_net_changes_L),[10,6,0]);assert.ok(d.synthetic_gross_condensed_L-11<0);assert.equal(d.source_net_ambient_water,null);assert.equal(d.actual_wall_SEC,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
