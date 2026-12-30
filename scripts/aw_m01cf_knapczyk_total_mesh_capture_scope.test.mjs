import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01cf_knapczyk_total_mesh_capture_scope.json',import.meta.url),'utf8'));
test('AW-M01CF source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M01CF calculated boundaries',()=>{assert.ok(d.derived_ratios.every(x=>x>1.6&&x<2));assert.ok(d.hybrid_mg_cm2_h*d.hypothetical_hybrid_fraction<d.tpu_mg_cm2_h*d.hypothetical_tpu_fraction);assert.equal(d.actual_drained_only,null);});
test('AW-M01CF no acceptance promotion',()=>{assert.equal(d.accepted,null);});
