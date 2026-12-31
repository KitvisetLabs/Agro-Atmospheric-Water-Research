import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ei_clermont_dauphin_rice_drought_salinity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.fcr.2010.06.009");});
test('source arithmetic and negative controls',()=>{assert.equal(d.field_counts.reduce((a,b)=>a+b,0),d.field_seasons);near(1-d.drought_loss,d.remaining[0]);near(1-d.salinity_loss,d.remaining[1]);near(16+19/60,d.study_coordinates[0]);near(102+38/60,d.study_coordinates[1]);assert.equal(d.unique_fields,null);assert.equal(d.actual_water_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
