import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gc_talaat_conical_area_range_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.renene.2017.12.050");});
test('source arithmetic and negative controls',()=>{near(d.reported_kg_m2_day[1]/d.reported_kg_m2_day[0],d.conditional_high_low_ratio);for(let i=0;i<2;i++){near(Math.min(d.reported_kg_m2_day[i],d.synthetic_service_kg_m2_day),d.synthetic_served[i]);near(1/d.synthetic_served[i],d.synthetic_cost_per_eligible_kg[i]);}assert.equal(d.actual_aperture_area,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
