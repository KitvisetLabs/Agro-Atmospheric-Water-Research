import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ff_sulong_sealed_chamber_water_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.47772/IJRISS.2026.100800844");});
test('source arithmetic and negative controls',()=>{near(d.orientation_ml[0]/d.orientation_ml[1]-1,d.orientation_gain);near(d.yield_ml[1]/d.yield_ml[0]-1,d.flow_gain);near(d.night_day_ml[0]/d.night_day_ml[1]-1,d.night_gain);assert.equal(d.wall_energy,null);assert.equal(d.net_air_origin,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
