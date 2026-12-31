import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ge_desiccant_transfer_not_recovery.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0960-1481(01)00176-8");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_concentration_bounds[1]/d.reported_concentration_bounds[0],2.5);d.regeneration_fixture_kg.forEach((v,i)=>near(v*d.capture_fixture_fraction[i],d.collected_fixture_kg[i]));assert.ok(d.regeneration_fixture_kg[0]>d.regeneration_fixture_kg[1]&&d.collected_fixture_kg[0]<d.collected_fixture_kg[1]);assert.equal(d.actual_collected_kg,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
