import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01et_huo_hybrid_origin_scope.json',import.meta.url),'utf8'));
test('AW-M01ET source identity',()=>{assert.equal(d.id,'AW-M01ET');assert.equal(d.source,'https://doi.org/10.3390/en19020468');});
test('AW-M01ET arithmetic and adverse',()=>{assert.ok(Math.abs(d.modeled_components_kg_h.reduce((a,b)=>a+b)-d.modeled_total_kg_h)<1e-10);assert.ok(Math.abs(d.modeled_total_kg_h-d.modeled_saline_evaporation_kg_h-d.conditional_net_air_balance_kg_h)<1e-10);assert.equal(d.actual_atmospheric_water,null);});
test('AW-M01ET evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
